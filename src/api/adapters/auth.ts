import { z } from 'zod';
import { asRecord, isRecord, pickString } from './common';
import type { AuthUser } from '@/store/authStore';

export interface AuthTokensNormalized {
  accessToken: string;
  refreshToken: string | null;
  user: AuthUser;
}

const AuthTokenShape = z
  .object({
    accessToken: z.string().optional(),
    token: z.string().optional(),
  })
  .passthrough();

export function normalizeAuthTokens(raw: unknown): AuthTokensNormalized {
  const rec = asRecord(raw);
  AuthTokenShape.safeParse(rec);

  const accessToken = pickString(rec, [
    'accessToken',
    'token',
    'jwtToken',
    'jwt',
    'authToken',
  ]);
  const refreshTokenRaw = pickString(rec, ['refreshToken', 'refresh_token']);
  const userObj = isRecord(rec.user)
    ? rec.user
    : isRecord(rec.User)
      ? rec.User
      : isRecord(rec.profile)
        ? rec.profile
        : rec;

  const user: AuthUser = {
    id: pickString(userObj, ['id', 'userId', 'ownerId'], 'owner-1'),
    name: pickString(userObj, ['fullName', 'name', 'displayName', 'userName', 'username'], 'Chairman'),
    username: pickString(userObj, ['username', 'userName', 'email'], 'owner@olivepublications.in'),
    email: pickString(userObj, ['email', 'emailAddress'], ''),
    role: pickString(userObj, ['role', 'userRole', 'designation'], 'Owner / Chairman'),
  };

  return {
    accessToken,
    refreshToken: refreshTokenRaw || null,
    user,
  };
}
