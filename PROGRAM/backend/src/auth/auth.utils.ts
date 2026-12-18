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

function getSessionSecret(): string {
  const secret = process.env.AUTH_SECRET;
  if (secret && secret.length >= 16) {
    return secret;
  }
  if (process.env.NODE_ENV === 'production') {
    throw new Error('AUTH_SECRET wajib diset di api/.env (minimal 16 karakter).');
  }
  return 'dev-only-lampungtrans-secret-key-2026';
}

function signToken(encodedPayload: string): string {
  return crypto
    .createHmac('sha256', getSessionSecret())
    .update(encodedPayload)
    .digest('base64url');
}

function verifySignedPayload<T extends { exp: number }>(token: string): T | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encodedPayload, signature] = parts;
  if (!encodedPayload || !signature) return null;

  try {
    const expectedSig = signToken(encodedPayload);
    const sigBuf = Buffer.from(signature);
    const expectedBuf = Buffer.from(expectedSig);
    if (sigBuf.length !== expectedBuf.length) return null;
    if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

    const decoded = JSON.parse(
      Buffer.from(encodedPayload, 'base64url').toString('utf8'),
    ) as T;

    if (!decoded.exp || decoded.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }

    return decoded;
  } catch {
    return null;
  }
}