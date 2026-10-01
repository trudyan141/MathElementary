import { allowedOrigin } from './origin-policy';
import type { NextRequest } from 'next/server';
import { auth } from './auth';
export async function parentFor(request: NextRequest): Promise<string | null> {
  if (!auth) return null;
  const session = await auth.api.getSession({ headers: request.headers });
  return session?.user?.id || null;
}
export function validOrigin(request: NextRequest) {
  const origin = request.headers.get('origin');
  return allowedOrigin(origin, request.url);
}
