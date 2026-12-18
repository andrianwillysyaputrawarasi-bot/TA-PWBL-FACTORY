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