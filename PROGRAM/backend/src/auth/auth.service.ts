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