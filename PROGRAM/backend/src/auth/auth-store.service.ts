import { Injectable } from '@nestjs/common';
import {
  OAuthProvider as PrismaOAuthProvider,
  type OAuthAccount as PrismaOAuthAccount,
  type User as PrismaUser,
} from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
import {
  generateResetToken,
  hashResetToken,
  type OAuthProvider,
} from './auth.utils.js';

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  passwordHash: string | null;
  oauthProviders: Partial<Record<OAuthProvider, string>>;
  role: 'USER' | 'ADMIN';
  createdAt: string;
}

type PrismaUserWithOAuth = PrismaUser & {
  oauthAccounts: PrismaOAuthAccount[];
};

const TO_PRISMA_PROVIDER: Record<OAuthProvider, PrismaOAuthProvider> = {
  google: PrismaOAuthProvider.GOOGLE,
  facebook: PrismaOAuthProvider.FACEBOOK,
  apple: PrismaOAuthProvider.APPLE,
};

const FROM_PRISMA_PROVIDER: Record<PrismaOAuthProvider, OAuthProvider> = {
  [PrismaOAuthProvider.GOOGLE]: 'google',
  [PrismaOAuthProvider.FACEBOOK]: 'facebook',
  [PrismaOAuthProvider.APPLE]: 'apple',
};

@Injectable()
export class AuthStoreService {
  constructor(private readonly prisma: PrismaService) {}

  private toUserRecord(user: PrismaUserWithOAuth): UserRecord {
    const oauthProviders: Partial<Record<OAuthProvider, string>> = {};
    for (const account of user.oauthAccounts) {
      const key = FROM_PRISMA_PROVIDER[account.provider];
      oauthProviders[key] = account.providerAccountId;
    }

    return {
      id: user.id,
      name: user.fullName,
      email: user.email,
      passwordHash: user.passwordHash,
      oauthProviders,
      // Menjaga kompatibilitas dengan PublicUser ('USER' | 'ADMIN') di auth.service.ts
      role: user.role === 'ADMIN' ? 'ADMIN' : 'USER',
      createdAt: user.createdAt.toISOString(),
    };
  }

  async findByEmail(email: string): Promise<UserRecord | undefined> {
    const normalized = email.trim().toLowerCase();
    const user = await this.prisma.user.findUnique({
      where: { email: normalized },
      include: { oauthAccounts: true },
    });
    return user ? this.toUserRecord(user) : undefined;
  }

  async findById(id: string): Promise<UserRecord | undefined> {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: { oauthAccounts: true },
    });
    return user ? this.toUserRecord(user) : undefined;
  }

  async createUser(input: {
    name: string;
    email: string;
    passwordHash: string;
  }): Promise<UserRecord> {
    const user = await this.prisma.user.create({
      data: {
        fullName: input.name.trim(),
        email: input.email.trim().toLowerCase(),
        passwordHash: input.passwordHash,
        // role otomatis memakai default schema.prisma (CUSTOMER)
      },
      include: { oauthAccounts: true },
    });
    return this.toUserRecord(user);
  }