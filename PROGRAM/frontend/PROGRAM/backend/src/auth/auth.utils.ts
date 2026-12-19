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

export function isValidOAuthProvider(value: string): value is OAuthProvider {
  return value === 'google' || value === 'facebook' || value === 'apple';
}

export function parseCookies(cookieHeader?: string): Record<string, string> {
  const cookies: Record<string, string> = {};
  if (!cookieHeader) return cookies;

  for (const part of cookieHeader.split(';')) {
    const eqIndex = part.indexOf('=');
    if (eqIndex === -1) continue;
    const key = part.slice(0, eqIndex).trim();
    const rawValue = part.slice(eqIndex + 1).trim();
    if (!key) continue;
    try {
      cookies[key] = decodeURIComponent(rawValue);
    } catch {
      cookies[key] = rawValue;
    }
  }
  return cookies;
}

export function serializeCookie(
  name: string,
  value: string,
  options: CookieOptions = {},
): string {
  const segments = [`${name}=${encodeURIComponent(value)}`];
  segments.push(`Path=${options.path ?? '/'}`);
  if (typeof options.maxAge === 'number') {
    segments.push(`Max-Age=${options.maxAge}`);
  }
  if (options.httpOnly) {
    segments.push('HttpOnly');
  }
  if (options.sameSite) {
    const label =
      options.sameSite.charAt(0).toUpperCase() + options.sameSite.slice(1);
    segments.push(`SameSite=${label}`);
  }
  if (options.secure) {
    segments.push('Secure');
  }
  return segments.join('; ');
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derivedKey = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derivedKey}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;

  const derived = crypto.scryptSync(password, salt, 64);
  const storedBuf = Buffer.from(keyHex, 'hex');
  if (derived.length !== storedBuf.length) return false;

  return crypto.timingSafeEqual(derived, storedBuf);
}

export function generateResetToken(): string {
  return crypto.randomBytes(32).toString('base64url');
}

export function hashResetToken(rawToken: string): string {
  return crypto.createHash('sha256').update(rawToken).digest('hex');
}

export function createSessionToken(user: Omit<SessionPayload, 'exp'>): string {
  const payload: SessionPayload = {
    ...user,
    exp: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE_SECONDS,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString(
    'base64url',
  );
  return `${encodedPayload}.${signToken(encodedPayload)}`;
}

export function verifySessionToken(token: string): SessionPayload | null {
  return verifySignedPayload<SessionPayload>(token);
}

export function createOAuthStateToken(provider: OAuthProvider): string {
  const payload: OAuthStatePayload = {
    nonce: crypto.randomBytes(16).toString('base64url'),
    provider,
    exp: Math.floor(Date.now() / 1000) + OAUTH_STATE_MAX_AGE_SECONDS,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString(
    'base64url',
  );
  return `${encodedPayload}.${signToken(encodedPayload)}`;
}

export function verifyOAuthStateToken(
  token: string,
  expectedProvider: OAuthProvider,
): boolean {
  const payload = verifySignedPayload<OAuthStatePayload>(token);
  return payload !== null && payload.provider === expectedProvider;
}

export function createAppleClientSecret(): string {
  const teamId = process.env.APPLE_TEAM_ID ?? '';
  const keyId = process.env.APPLE_KEY_ID ?? '';
  const clientId = process.env.APPLE_CLIENT_ID ?? '';
  const rawPrivateKey = (process.env.APPLE_PRIVATE_KEY ?? '').replace(
    /\\n/g,
    '\n',
  );

  const now = Math.floor(Date.now() / 1000);
  const header = Buffer.from(
    JSON.stringify({ alg: 'ES256', kid: keyId }),
    'utf8',
  ).toString('base64url');
  const payload = Buffer.from(
    JSON.stringify({
      iss: teamId,
      iat: now,
      exp: now + 60 * 5,
      aud: 'https://appleid.apple.com',
      sub: clientId,
    }),
    'utf8',
  ).toString('base64url');

  const signingInput = `${header}.${payload}`;
  const signer = crypto.createSign('SHA256');
  signer.update(signingInput);
  signer.end();
  const signature = signer
    .sign({ key: rawPrivateKey, dsaEncoding: 'ieee-p1363' })
    .toString('base64url');

  return `${signingInput}.${signature}`;
}