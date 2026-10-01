import type { NextRequest } from 'next/server';
import { auth } from './auth';
export async function parentFor(request: NextRequest): Promise<string | null> {
  if (!auth) return null;
  const session = await auth.api.getSession({ headers: request.headers });
  return session?.user?.id || null;
}
export function validOrigin(request: NextRequest) {
  const origin = request.headers.get('origin');
  return !origin || [new URL(request.url).origin, ...(process.env.GAME_ORIGIN || 'http://localhost:5174').split(',')].includes(origin);
}
