/**
 * Math for Kids — Better Auth Setup with Dev Fallback
 * 
 * Căn cứ: MASTER_PLAN.md (§8.2, §8.3)
 * Hỗ trợ Google OAuth 1-chạm cho Phụ huynh.
 * Khi chưa có GOOGLE_CLIENT_ID / BETTER_AUTH_SECRET thực tế trong .env,
 * Auth handler cung cấp phiên làm việc giả lập an toàn để tiếp tục thử nghiệm Game Client.
 */

import { betterAuth } from 'better-auth';

export const isAuthConfigured = (): boolean => {
  return Boolean(
    process.env.BETTER_AUTH_SECRET &&
    process.env.GOOGLE_CLIENT_ID &&
    process.env.GOOGLE_CLIENT_SECRET
  );
};

let authInstance: any = null;

if (isAuthConfigured()) {
  try {
    authInstance = betterAuth({
      secret: process.env.BETTER_AUTH_SECRET!,
      baseURL: process.env.BETTER_AUTH_URL || 'http://localhost:3000',
      socialProviders: {
        google: {
          clientId: process.env.GOOGLE_CLIENT_ID!,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        },
      },
    });
  } catch (error) {
    console.warn('[BetterAuth] Could not initialize full auth instance, falling back to mock mode:', error);
  }
}

export const auth = authInstance;

export interface MockSession {
  user: {
    id: string;
    name: string;
    email: string;
    image?: string;
  };
  session: {
    id: string;
    userId: string;
    expiresAt: string;
  };
}

export const DEV_MOCK_SESSION: MockSession = {
  user: {
    id: 'usr_parent_demo',
    name: 'Phụ huynh Bé Bo',
    email: 'parent.demo@mathforkids.vn',
    image: '',
  },
  session: {
    id: 'sess_mock_token_123',
    userId: 'usr_parent_demo',
    expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
  }
};
