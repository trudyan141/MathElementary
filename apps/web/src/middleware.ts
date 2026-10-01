import { NextRequest, NextResponse } from 'next/server';
import { allowedOrigin, configuredOrigins } from './lib/origin-policy';

export function middleware(request: NextRequest) {
  const origin = request.headers.get('origin');
  const voicePath = request.nextUrl.pathname.startsWith('/api/voice') || request.nextUrl.pathname.startsWith('/api/admin/voice-settings');
  if (voicePath && origin && origin !== new URL(request.url).origin && !configuredOrigins().includes(origin))
    return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
  if (!allowedOrigin(origin, request.url)) return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
  const response = request.method === 'OPTIONS' ? new NextResponse(null, { status: 204 }) : NextResponse.next();
  response.headers.set('Cache-Control', 'private, no-store');
  if (origin) {
    response.headers.set('Access-Control-Allow-Origin', origin);
    response.headers.set('Access-Control-Allow-Credentials', 'true');
    response.headers.set('Vary', 'Origin');
    response.headers.set('Access-Control-Allow-Methods', 'GET, HEAD, POST, PUT, PATCH, DELETE, OPTIONS');
    response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With, Idempotency-Key, If-None-Match');
    response.headers.set('Access-Control-Expose-Headers', 'ETag, X-Voice-Provider, X-Voice-Id, X-Voice-Revision');
    response.headers.set('Access-Control-Max-Age', '600');
  }
  return response;
}
export const config = { matcher: '/api/:path*' };
