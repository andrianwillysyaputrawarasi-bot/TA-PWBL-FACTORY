import {
  Body,
  Controller,
  Get,
  Header,
  HttpCode,
  HttpStatus,
  Logger,
  Param,
  Post,
  Query,
  Req,
  Res,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { AuthService } from './auth.service.js';
import {
  isValidOAuthProvider,
  OAUTH_STATE_COOKIE_NAME,
  OAUTH_STATE_MAX_AGE_SECONDS,
  parseCookies,
  serializeCookie,
  SESSION_COOKIE_NAME,
  SESSION_MAX_AGE_SECONDS,
  type OAuthProvider,
} from './auth.utils.js';

function readString(body: unknown, key: string): string {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return '';
  }
  const value = (body as Record<string, unknown>)[key];
  return typeof value === 'string' ? value : '';
}

@Controller('api/auth')
export class AuthController {
  private readonly logger = new Logger(AuthController.name);

  constructor(private readonly authService: AuthService) {}

  private getFrontendUrl(): string {
    return (process.env.FRONTEND_URL ?? 'http://localhost:3000').replace(
      /\/$/,
      '',
    );
  }

  private getOAuthRedirectUri(provider: OAuthProvider): string {
    const base = (
      process.env.OAUTH_REDIRECT_BASE_URL ?? this.getFrontendUrl()
    ).replace(/\/$/, '');
    return `${base}/api/auth/oauth/${provider}/callback`;
  }

  private isSecureCookie(forceSecure = false): boolean {
    if (forceSecure) return true;
    if (process.env.COOKIE_SECURE === 'true') return true;
    if (process.env.COOKIE_SECURE === 'false') return false;
    return process.env.NODE_ENV === 'production';
  }

  private buildSessionCookie(token: string, maxAge = SESSION_MAX_AGE_SECONDS) {
    return serializeCookie(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: this.isSecureCookie(),
      path: '/',
      maxAge,
    });
  }

  private buildStateCookie(
    provider: OAuthProvider,
    value: string,
    maxAge = OAUTH_STATE_MAX_AGE_SECONDS,
  ) {
    const isApple = provider === 'apple';
    return serializeCookie(OAUTH_STATE_COOKIE_NAME, value, {
      httpOnly: true,
      sameSite: isApple ? 'none' : 'lax',
      secure: this.isSecureCookie(isApple),
      path: '/',
      maxAge,
    });
  }

  private setNoStore(res: Response) {
    res.setHeader('Cache-Control', 'no-store');
  }

  private redirectWithError(res: Response, message: string) {
    return res.redirect(
      `${this.getFrontendUrl()}/?auth_error=${encodeURIComponent(message)}`,
    );
  }

  @Post('register')
  async register(
    @Body() body: unknown,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { user, token } = await this.authService.register({
      name: readString(body, 'name'),
      email: readString(body, 'email'),
      password: readString(body, 'password'),
    });

    this.setNoStore(res);
    res.setHeader('Set-Cookie', this.buildSessionCookie(token));
    return { message: 'Akun berhasil dibuat.', user };
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(
    @Body() body: unknown,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { user, token } = await this.authService.login({
      email: readString(body, 'email'),
      password: readString(body, 'password'),
    });

    this.setNoStore(res);
    res.setHeader('Set-Cookie', this.buildSessionCookie(token));
    return { message: 'Login berhasil.', user };
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  logout(@Res({ passthrough: true }) res: Response) {
    this.setNoStore(res);
    res.setHeader('Set-Cookie', this.buildSessionCookie('', 0));
    return { message: 'Logout berhasil.' };
  }

  @Get('me')
  async me(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    this.setNoStore(res);
    const cookies = parseCookies(req.headers.cookie);
    const rawToken = cookies[SESSION_COOKIE_NAME];
    const user = await this.authService.getUserFromSessionToken(rawToken);

    if (!user) {
      if (rawToken) {
        res.setHeader('Set-Cookie', this.buildSessionCookie('', 0));
      }
      res.status(HttpStatus.UNAUTHORIZED);
      return { user: null };
    }

    return { user };
  }

  @Get('oauth/:provider')
  startOAuth(
    @Param('provider') providerRaw: string,
    @Query('mode') mode: string | undefined,
    @Res() res: Response,
  ) {
    this.setNoStore(res);

    if (!isValidOAuthProvider(providerRaw)) {
      return res
        .status(HttpStatus.BAD_REQUEST)
        .json({ message: 'Provider OAuth tidak valid.' });
    }

    const redirectUri = this.getOAuthRedirectUri(providerRaw);
    const result = this.authService.buildOAuthAuthorization(
      providerRaw,
      redirectUri,
    );

    if ('missingEnv' in result) {
      const label = providerRaw.charAt(0).toUpperCase() + providerRaw.slice(1);
      const message = `Login ${label} belum dikonfigurasi di api/.env (${result.missingEnv.join(', ')}). Gunakan "Opsi lainnya" untuk masuk dengan email.`;
      if (mode === 'url') {
        return res.status(HttpStatus.SERVICE_UNAVAILABLE).json({ message });
      }
      return this.redirectWithError(res, message);
    }

    res.setHeader('Set-Cookie', this.buildStateCookie(providerRaw, result.state));

    if (mode === 'url') {
      return res.status(HttpStatus.OK).json({ url: result.url });
    }

    return res.redirect(result.url);
  }

  @Get('oauth/:provider/callback')
  async handleOAuthGetCallback(
    @Param('provider') providerRaw: string,
    @Query('code') code: string | undefined,
    @Query('state') state: string | undefined,
    @Query('error') oauthError: string | undefined,
    @Req() req: Request,
    @Res() res: Response,
  ) {
    return this.processOAuthCallback(providerRaw, req, res, {
      code: typeof code === 'string' ? code : null,
      state: typeof state === 'string' ? state : null,
      oauthError: typeof oauthError === 'string' ? oauthError : null,
    });
  }

  @Post('oauth/:provider/callback')
  async handleOAuthPostCallback(
    @Param('provider') providerRaw: string,
    @Body() body: unknown,
    @Req() req: Request,
    @Res() res: Response,
  ) {
    return this.processOAuthCallback(providerRaw, req, res, {
      code: readString(body, 'code') || null,
      state: readString(body, 'state') || null,
      oauthError: readString(body, 'error') || null,
      appleUserJson: readString(body, 'user') || null,
    });
  }

  private async processOAuthCallback(
    providerRaw: string,
    req: Request,
    res: Response,
    params: {
      code: string | null;
      state: string | null;
      oauthError: string | null;
      appleUserJson?: string | null;
    },
  ) {
    this.setNoStore(res);

    if (!isValidOAuthProvider(providerRaw)) {
      return this.redirectWithError(res, 'Provider OAuth tidak valid.');
    }

    const clearState = this.buildStateCookie(providerRaw, '', 0);

    if (params.oauthError) {
      res.setHeader('Set-Cookie', clearState);
      return this.redirectWithError(res, 'Login dibatalkan oleh pengguna.');
    }

    try {
      const cookies = parseCookies(req.headers.cookie);
      const outcome = await this.authService.completeOAuthCallback({
        provider: providerRaw,
        code: params.code,
        state: params.state,
        cookieState: cookies[OAUTH_STATE_COOKIE_NAME] ?? '',
        redirectUri: this.getOAuthRedirectUri(providerRaw),
        appleUserJson: params.appleUserJson,
      });

      if (!outcome.ok) {
        res.setHeader('Set-Cookie', clearState);
        return this.redirectWithError(res, outcome.message);
      }

      res.setHeader('Set-Cookie', [
        clearState,
        this.buildSessionCookie(outcome.token),
      ]);
      return res.redirect(`${this.getFrontendUrl()}/`);
    } catch (error) {
      this.logger.error(
        `OAuth callback gagal untuk provider "${providerRaw}"`,
        error instanceof Error ? error.stack : String(error),
      );
      res.setHeader('Set-Cookie', clearState);
      return this.redirectWithError(
        res,
        'Terjadi gangguan saat memproses login sosial.',
      );
    }
  }

  @Post('forgot-password')
  @HttpCode(HttpStatus.OK)
  @Header('Cache-Control', 'no-store')
  forgotPassword(@Body() body: unknown) {
    return this.authService.forgotPassword(readString(body, 'email'));
  }

  @Post('reset-password')
  @HttpCode(HttpStatus.OK)
  async resetPassword(
    @Body() body: unknown,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.authService.resetPassword(
      readString(body, 'token'),
      readString(body, 'password'),
    );

    this.setNoStore(res);
    res.setHeader('Set-Cookie', this.buildSessionCookie('', 0));
    return result;
  }
}