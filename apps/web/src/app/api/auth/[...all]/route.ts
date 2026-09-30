/**
 * Route Handler: /api/auth/[...all]
 * Tích hợp Better Auth với Google OAuth & Dev Fallback Mode
 */

import { NextRequest, NextResponse } from 'next/server';
import { auth, isAuthConfigured, DEV_MOCK_SESSION } from '@/src/lib/auth';

export async function GET(request: NextRequest, { params }: { params: { all: string[] } }) {
  const path = params.all?.join('/') || '';

  // Khi đã cấu hình credentials thật
  if (isAuthConfigured() && auth) {
    return auth.handler(request);
  }

  // Chế độ Dev Fallback (khi chưa cấu hình .env)
  if (path === 'session' || path === 'get-session') {
    return NextResponse.json({
      authenticated: true,
      mode: 'mock_dev',
      message: 'Running in Dev Fallback mode (No .env credentials required)',
      ...DEV_MOCK_SESSION
    });
  }

  if (path === 'sign-in' || path === 'callback/google') {
    return NextResponse.json({
      success: true,
      mode: 'mock_dev',
      message: 'Đăng nhập Google thành công (Chế độ Dev Mock)',
      session: DEV_MOCK_SESSION
    });
  }

  if (path === 'sign-out') {
    return NextResponse.json({
      success: true,
      message: 'Đã đăng xuất'
    });
  }

  return NextResponse.json({
    status: 'ready',
    mode: 'mock_dev',
    configured: false,
    path,
    message: 'Better Auth endpoint sẵn sàng. Điền credentials vào .env khi triển khai thật.'
  });
}

export async function POST(request: NextRequest, { params }: { params: { all: string[] } }) {
  const path = params.all?.join('/') || '';

  if (isAuthConfigured() && auth) {
    return auth.handler(request);
  }

  return NextResponse.json({
    success: true,
    mode: 'mock_dev',
    action: path,
    message: 'Thao tác xác thực giả lập thành công (Dev Mode)',
    session: DEV_MOCK_SESSION
  });
}
