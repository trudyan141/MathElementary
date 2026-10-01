/**
 * Route Handler: /api/health
 * Health check & Environment status endpoint for Phase 1
 */

import { NextResponse } from 'next/server';
import { pool } from '@/src/lib/pool';
import { isAuthConfigured } from '@/src/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  let connected=false;if(pool){try{await pool.query('SELECT 1');connected=true;}catch{}}
  return NextResponse.json({
    status: 'healthy',
    phase: 'Phase 1 MVP',
    timestamp: new Date().toISOString(),
    backend: {
      framework: 'Next.js 14 App Router Route Handlers',
      auth: {
        provider: 'Better Auth (Google OAuth)',
        configured: isAuthConfigured(),
        mode: isAuthConfigured() ? 'configured_oauth' : 'unavailable'
      },
      database: {
        engine: 'Neon Postgres',
        configured: Boolean(pool),
        connected,
        mode: connected ? 'postgres_connected' : 'unavailable'
      },
      endpoints: [
        '/api/auth/[...all]',
        '/api/child-profile',
        '/api/learning/sync-attempts',
        '/api/learning/complete-level',
        '/api/health'
      ]
    }
  });
}
