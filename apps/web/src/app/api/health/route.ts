/**
 * Route Handler: /api/health
 * Health check & Environment status endpoint for Phase 1
 */

import { NextResponse } from 'next/server';
import { isDatabaseConfigured } from '@/src/lib/db';
import { isAuthConfigured } from '@/src/lib/auth';

export async function GET() {
  return NextResponse.json({
    status: 'healthy',
    phase: 'Phase 1 MVP',
    timestamp: new Date().toISOString(),
    backend: {
      framework: 'Next.js 14 App Router Route Handlers',
      auth: {
        provider: 'Better Auth (Google OAuth)',
        configured: isAuthConfigured(),
        mode: isAuthConfigured() ? 'production_oauth' : 'dev_mock_mode'
      },
      database: {
        engine: 'Neon Postgres',
        configured: isDatabaseConfigured(),
        mode: isDatabaseConfigured() ? 'neon_postgres_connected' : 'in_memory_dev_fallback'
      },
      endpoints: [
        '/api/auth/[...all]',
        '/api/child-profile',
        '/api/learning/sync-attempts',
        '/api/health'
      ]
    }
  });
}
