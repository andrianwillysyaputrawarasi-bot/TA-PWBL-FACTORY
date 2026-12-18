import * as crypto from 'crypto';

export const SESSION_COOKIE_NAME = 'lampungtrans_session';
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 hari

export const OAUTH_STATE_COOKIE_NAME = 'lampungtrans_oauth_state';
export const OAUTH_STATE_MAX_AGE_SECONDS = 60 * 10; // 10 menit

export type OAuthProvider = 'google' | 'facebook' | 'apple';

export interface SessionPayload {
  sub: string;
  email: string;
  name: string;
  role: 'USER' | 'ADMIN';
  exp: number;
}

export interface OAuthStatePayload {
  nonce: string;
  provider: OAuthProvider;
  exp: number;
}

export interface CookieOptions {
  httpOnly?: boolean;
  sameSite?: 'lax' | 'strict' | 'none';
  secure?: boolean;
  path?: string;
  maxAge?: number;
}