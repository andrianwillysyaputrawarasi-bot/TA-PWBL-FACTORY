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