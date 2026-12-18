import {
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthStoreService, type UserRecord } from './auth-store.service.js';
import {
  createAppleClientSecret,
  createOAuthStateToken,
  createSessionToken,
  hashPassword,
  verifyOAuthStateToken,
  verifyPassword,
  verifySessionToken,
  type OAuthProvider,
} from './auth.utils.js';

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  role: 'USER' | 'ADMIN';
}

interface NormalizedOAuthProfile {
  provider: OAuthProvider;
  providerAccountId: string;
  email: string;
  name?: string;
}

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(private readonly store: AuthStoreService) {}

  toPublicUser(user: UserRecord): PublicUser {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };
  }

  private issueSession(user: UserRecord): { user: PublicUser; token: string } {
    const token = createSessionToken({
      sub: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });
    return { user: this.toPublicUser(user), token };
  }

  async register(input: { name: string; email: string; password: string }) {
    const name = input.name.trim();
    const email = input.email.trim().toLowerCase();
    const password = input.password;

    if (name.length < 2) {
      throw new BadRequestException('Nama lengkap minimal 2 karakter.');
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new BadRequestException('Format email tidak valid.');
    }
    if (password.length < 8) {
      throw new BadRequestException('Kata sandi minimal 8 karakter.');
    }
    if (await this.store.findByEmail(email)) {
      throw new ConflictException('Email sudah terdaftar. Silakan masuk.');
    }

    try {
      const user = await this.store.createUser({
        name,
        email,
        passwordHash: hashPassword(password),
      });
      return this.issueSession(user);
    } catch (err) {
      if (
        typeof err === 'object' &&
        err !== null &&
        'code' in err &&
        err.code === 'P2002'
      ) {
        throw new ConflictException('Email sudah terdaftar. Silakan masuk.');
      }
      throw err;
    }
  }

  async login(input: { email: string; password: string }) {
    const email = input.email.trim().toLowerCase();
    const password = input.password;

    if (!email || !password) {
      throw new BadRequestException('Email dan kata sandi wajib diisi.');
    }

    const user = await this.store.findByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Email atau kata sandi tidak sesuai.');
    }

    if (!user.passwordHash) {
      throw new UnauthorizedException(
        'Akun ini terdaftar lewat login sosial (Google/Apple/Facebook). Silakan masuk lewat tombol sosial tersebut atau atur kata sandi lewat Lupa Kata Sandi.',
      );
    }

    if (!verifyPassword(password, user.passwordHash)) {
      throw new UnauthorizedException('Email atau kata sandi tidak sesuai.');
    }

    return this.issueSession(user);
  }

  async getUserFromSessionToken(token?: string): Promise<PublicUser | null> {
    if (!token) return null;
    const session = verifySessionToken(token);
    if (!session) return null;
    const user = await this.store.findById(session.sub);
    return user ? this.toPublicUser(user) : null;
  }

  buildOAuthAuthorization(
    provider: OAuthProvider,
    redirectUri: string,
  ): { url: string; state: string } | { missingEnv: string[] } {
    const state = createOAuthStateToken(provider);

    if (provider === 'google') {
      const clientId = process.env.GOOGLE_CLIENT_ID;
      const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
      if (!clientId || !clientSecret) {
        return { missingEnv: ['GOOGLE_CLIENT_ID', 'GOOGLE_CLIENT_SECRET'] };
      }
      const params = new URLSearchParams({
        client_id: clientId,
        redirect_uri: redirectUri,
        response_type: 'code',
        scope: 'openid email profile',
        state,
        prompt: 'select_account',
      });
      return {
        url: `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`,
        state,
      };
    }

    if (provider === 'facebook') {
      const clientId = process.env.FACEBOOK_CLIENT_ID;
      const clientSecret = process.env.FACEBOOK_CLIENT_SECRET;
      if (!clientId || !clientSecret) {
        return { missingEnv: ['FACEBOOK_CLIENT_ID', 'FACEBOOK_CLIENT_SECRET'] };
      }
      const params = new URLSearchParams({
        client_id: clientId,
        redirect_uri: redirectUri,
        response_type: 'code',
        scope: 'email,public_profile',
        state,
      });
      return {
        url: `https://www.facebook.com/dialog/oauth?${params.toString()}`,
        state,
      };
    }

    const clientId = process.env.APPLE_CLIENT_ID;
    const teamId = process.env.APPLE_TEAM_ID;
    const keyId = process.env.APPLE_KEY_ID;
    const privateKey = process.env.APPLE_PRIVATE_KEY;
    if (!clientId || !teamId || !keyId || !privateKey) {
      return {
        missingEnv: [
          'APPLE_CLIENT_ID',
          'APPLE_TEAM_ID',
          'APPLE_KEY_ID',
          'APPLE_PRIVATE_KEY',
        ],
      };
    }
    const params = new URLSearchParams({
      client_id: clientId,
      redirect_uri: redirectUri,
      response_type: 'code',
      response_mode: 'form_post',
      scope: 'name email',
      state,
    });
    return {
      url: `https://appleid.apple.com/auth/authorize?${params.toString()}`,
      state,
    };
  }

  async completeOAuthCallback(input: {
    provider: OAuthProvider;
    code: string | null;
    state: string | null;
    cookieState: string;
    redirectUri: string;
    appleUserJson?: string | null;
  }): Promise<{ ok: true; token: string } | { ok: false; message: string }> {
    if (
      !input.code ||
      !input.state ||
      !input.cookieState ||
      input.state !== input.cookieState ||
      !verifyOAuthStateToken(input.state, input.provider)
    ) {
      return {
        ok: false,
        message:
          'Sesi verifikasi OAuth tidak valid atau sudah kedaluwarsa. Silakan ulangi.',
      };
    }

    const profile =
      input.provider === 'google'
        ? await this.exchangeGoogle(input.code, input.redirectUri)
        : input.provider === 'facebook'
          ? await this.exchangeFacebook(input.code, input.redirectUri)
          : await this.exchangeApple(
              input.code,
              input.redirectUri,
              input.appleUserJson,
            );

    if (!profile) {
      return {
        ok: false,
        message:
          'Gagal mengambil profil email terverifikasi dari penyedia login.',
      };
    }

    const user = await this.store.upsertOAuthUser(profile);
    const { token } = this.issueSession(user);
    return { ok: true, token };
  }

  async forgotPassword(emailRaw: string) {
    const email = emailRaw.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new BadRequestException('Masukkan alamat email yang valid.');
    }

    const user = await this.store.findByEmail(email);
    let devResetToken: string | undefined;

    if (user) {
      const { rawToken, expiresAt } = await this.store.createPasswordResetToken(
        user.id,
      );
      if (process.env.NODE_ENV !== 'production') {
        devResetToken = rawToken;
        this.logger.log(
          `[Dev] Reset token untuk ${user.email} (s.d. ${new Date(expiresAt).toISOString()}): ${rawToken}`,
        );
      }
      // Di production, kirim tautan reset lewat layanan email (SMTP / Resend) di sini
    }

    return {
      message:
        'Jika email terdaftar, instruksi reset kata sandi telah dikirim (berlaku 15 menit).',
      ...(devResetToken ? { devResetToken } : {}),
    };
  }

  async resetPassword(tokenRaw: string, password: string) {
    const token = tokenRaw.trim();
    if (!token) {
      throw new BadRequestException('Token reset kata sandi wajib diisi.');
    }
    if (password.length < 8) {
      throw new BadRequestException('Kata sandi baru minimal 8 karakter.');
    }

    const userId = await this.store.consumePasswordResetToken(token);
    if (!userId) {
      throw new BadRequestException(
        'Token tidak valid atau sudah kedaluwarsa.',
      );
    }

    const updated = await this.store.updatePassword(
      userId,
      hashPassword(password),
    );
    if (!updated) {
      throw new NotFoundException('Akun tidak ditemukan.');
    }

    return {
      message:
        'Kata sandi berhasil diperbarui. Silakan masuk dengan kata sandi baru.',
    };
  }

  private async exchangeGoogle(
    code: string,
    redirectUri: string,
  ): Promise<NormalizedOAuthProfile | null> {
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: process.env.GOOGLE_CLIENT_ID ?? '',
        client_secret: process.env.GOOGLE_CLIENT_SECRET ?? '',
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
      }),
    });
    if (!tokenRes.ok) return null;

    const tokenData = (await tokenRes.json()) as { access_token?: string };
    if (!tokenData.access_token) return null;

    const profileRes = await fetch(
      'https://openidconnect.googleapis.com/v1/userinfo',
      { headers: { Authorization: `Bearer ${tokenData.access_token}` } },
    );
    if (!profileRes.ok) return null;

    const profile = (await profileRes.json()) as {
      sub?: string;
      email?: string;
      email_verified?: boolean;
      name?: string;
    };
    if (!profile.sub || !profile.email || profile.email_verified === false) {
      return null;
    }

    return {
      provider: 'google',
      providerAccountId: profile.sub,
      email: profile.email,
      name: profile.name,
    };
  }

  private async exchangeFacebook(
    code: string,
    redirectUri: string,
  ): Promise<NormalizedOAuthProfile | null> {
    const tokenParams = new URLSearchParams({
      client_id: process.env.FACEBOOK_CLIENT_ID ?? '',
      client_secret: process.env.FACEBOOK_CLIENT_SECRET ?? '',
      redirect_uri: redirectUri,
      code,
    });

    const tokenRes = await fetch(
      `https://graph.facebook.com/oauth/access_token?${tokenParams.toString()}`,
    );
    if (!tokenRes.ok) return null;

    const tokenData = (await tokenRes.json()) as { access_token?: string };
    if (!tokenData.access_token) return null;

    const profileRes = await fetch(
      'https://graph.facebook.com/me?fields=id,name,email',
      { headers: { Authorization: `Bearer ${tokenData.access_token}` } },
    );
    if (!profileRes.ok) return null;

    const profile = (await profileRes.json()) as {
      id?: string;
      name?: string;
      email?: string;
    };
    if (!profile.id || !profile.email) return null;

    return {
      provider: 'facebook',
      providerAccountId: profile.id,
      email: profile.email,
      name: profile.name,
    };
  }

  private async exchangeApple(
    code: string,
    redirectUri: string,
    rawUserJson?: string | null,
  ): Promise<NormalizedOAuthProfile | null> {
    const clientId = process.env.APPLE_CLIENT_ID ?? '';
    const clientSecret = createAppleClientSecret();

    const tokenRes = await fetch('https://appleid.apple.com/auth/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        code,
        grant_type: 'authorization_code',
        redirect_uri: redirectUri,
      }),
    });
    if (!tokenRes.ok) return null;

    const tokenData = (await tokenRes.json()) as { id_token?: string };
    if (!tokenData.id_token) return null;

    const parts = tokenData.id_token.split('.');
    if (parts.length !== 3) return null;

    const claims = JSON.parse(
      Buffer.from(parts[1], 'base64url').toString('utf8'),
    ) as {
      iss?: string;
      aud?: string;
      exp?: number;
      sub?: string;
      email?: string;
    };

    if (
      claims.iss !== 'https://appleid.apple.com' ||
      claims.aud !== clientId ||
      !claims.exp ||
      claims.exp < Math.floor(Date.now() / 1000) ||
      !claims.sub ||
      !claims.email
    ) {
      return null;
    }

    let displayName: string | undefined;
    if (rawUserJson) {
      try {
        const parsed = JSON.parse(rawUserJson) as {
          name?: { firstName?: string; lastName?: string };
        };
        const combined = [parsed.name?.firstName, parsed.name?.lastName]
          .filter(
            (part): part is string =>
              typeof part === 'string' && part.trim().length > 0,
          )
          .join(' ');
        if (combined) displayName = combined;
      } catch {
        // Apple hanya mengirim nama saat otorisasi pertama
      }
    }

    return {
      provider: 'apple',
      providerAccountId: claims.sub,
      email: claims.email,
      name: displayName,
    };
  }
}