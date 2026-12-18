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