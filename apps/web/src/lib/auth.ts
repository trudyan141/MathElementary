/**
 * Math for Kids — Better Auth with persistent Postgres sessions
 * 
 * Căn cứ: MASTER_PLAN.md (§8.2, §8.3)
 * Hỗ trợ Google OAuth 1-chạm cho Phụ huynh.
 * Unconfigured auth remains unavailable; guest play stays local in the game.
 */

import { betterAuth } from 'better-auth';
import { pool } from './pool';
import { configuredOrigins } from './origin-policy';

export const isAuthConfigured = (): boolean => {
  return Boolean(
    process.env.BETTER_AUTH_SECRET &&
    process.env.GOOGLE_CLIENT_ID &&
    process.env.GOOGLE_CLIENT_SECRET && pool
  );
};

let authInstance: any = null;

if (isAuthConfigured()) {
  try {
    authInstance = betterAuth({
      secret: process.env.BETTER_AUTH_SECRET!,
      database: pool!,
      baseURL: {
        allowedHosts: [
          'math-lands.vercel.app',
          'admin-math-lands.vercel.app',
          'localhost:3000',
          'localhost:5174',
          '*.vercel.app',
        ],
        fallback: process.env.BETTER_AUTH_URL || 'http://localhost:3000',
      },
      trustedOrigins: [
        ...configuredOrigins(),
        'https://admin-math-lands.vercel.app',
        'https://math-lands.vercel.app',
        'http://localhost:3000',
        'http://localhost:5174',
      ],
      advanced: {
        trustedProxyHeaders: true,
        defaultCookieAttributes: {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
        },
      },
      socialProviders: {
        google: {
          clientId: process.env.GOOGLE_CLIENT_ID!,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        },
      },
    });
  } catch (error) {
    console.warn('[BetterAuth] Initialization failed; authentication is unavailable.');
  }
}

export const auth = authInstance;
