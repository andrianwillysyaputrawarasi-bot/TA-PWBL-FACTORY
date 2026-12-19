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

  async upsertOAuthUser(input: {
    provider: OAuthProvider;
    providerAccountId: string;
    email: string;
    name?: string;
  }): Promise<UserRecord> {
    const normalizedEmail = input.email.trim().toLowerCase();
    const prismaProvider = TO_PRISMA_PROVIDER[input.provider];
    const trimmedName = input.name?.trim();

    return this.prisma.$transaction(async (tx) => {
      const byProvider = await tx.oAuthAccount.findUnique({
        where: {
          provider_providerAccountId: {
            provider: prismaProvider,
            providerAccountId: input.providerAccountId,
          },
        },
        include: {
          user: { include: { oauthAccounts: true } },
        },
      });

      if (byProvider) {
        if (!byProvider.user.fullName && trimmedName) {
          const updated = await tx.user.update({
            where: { id: byProvider.user.id },
            data: { fullName: trimmedName },
            include: { oauthAccounts: true },
          });
          return this.toUserRecord(updated);
        }
        return this.toUserRecord(byProvider.user);
      }

      const byEmail = await tx.user.findUnique({
        where: { email: normalizedEmail },
        include: { oauthAccounts: true },
      });

      if (byEmail) {
        await tx.oAuthAccount.upsert({
          where: {
            userId_provider: {
              userId: byEmail.id,
              provider: prismaProvider,
            },
          },
          create: {
            userId: byEmail.id,
            provider: prismaProvider,
            providerAccountId: input.providerAccountId,
          },
          update: {
            providerAccountId: input.providerAccountId,
          },
        });

        const updated =
          !byEmail.fullName && trimmedName
            ? await tx.user.update({
                where: { id: byEmail.id },
                data: { fullName: trimmedName },
                include: { oauthAccounts: true },
              })
            : await tx.user.findUniqueOrThrow({
                where: { id: byEmail.id },
                include: { oauthAccounts: true },
              });

        return this.toUserRecord(updated);
      }

      const fallbackName = normalizedEmail.split('@')[0] || 'Pelanggan';
      const created = await tx.user.create({
        data: {
          fullName: trimmedName || fallbackName,
          email: normalizedEmail,
          passwordHash: null,
          oauthAccounts: {
            create: {
              provider: prismaProvider,
              providerAccountId: input.providerAccountId,
            },
          },
        },
        include: { oauthAccounts: true },
      });

      return this.toUserRecord(created);
    });
  }

  async updatePassword(
    userId: string,
    newPasswordHash: string,
  ): Promise<boolean> {
    const result = await this.prisma.user.updateMany({
      where: { id: userId },
      data: { passwordHash: newPasswordHash },
    });
    return result.count > 0;
  }

  async createPasswordResetToken(userId: string): Promise<{
    rawToken: string;
    expiresAt: number;
  }> {
    const now = new Date();
    const rawToken = generateResetToken();
    const expiresAtDate = new Date(now.getTime() + 1000 * 60 * 15); // 15 menit

    await this.prisma.$transaction([
      this.prisma.passwordResetToken.deleteMany({
        where: {
          OR: [{ userId }, { expiresAt: { lte: now } }],
        },
      }),
      this.prisma.passwordResetToken.create({
        data: {
          userId,
          tokenHash: hashResetToken(rawToken),
          expiresAt: expiresAtDate,
        },
      }),
    ]);

    return { rawToken, expiresAt: expiresAtDate.getTime() };
  }

  async consumePasswordResetToken(rawToken: string): Promise<string | null> {
    const tokenHash = hashResetToken(rawToken);
    const now = new Date();

    return this.prisma.$transaction(async (tx) => {
      const record = await tx.passwordResetToken.findUnique({
        where: { tokenHash },
      });
      if (!record || record.usedAt !== null || record.expiresAt <= now) {
        return null;
      }

      const claimed = await tx.passwordResetToken.updateMany({
        where: {
          id: record.id,
          usedAt: null,
          expiresAt: { gt: now },
        },
        data: { usedAt: now },
      });

      if (claimed.count === 0) return null;
      return record.userId;
    });
  }
}