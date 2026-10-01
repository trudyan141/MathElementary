import { NextRequest, NextResponse } from 'next/server';
import { pool } from '@/src/lib/pool';

export async function POST(request: NextRequest) {
  // Chỉ cho phép chạy ở môi trường Development hoặc Localhost để bảo mật
  const isDev = process.env.NODE_ENV !== 'production' || 
    request.headers.get('host')?.includes('localhost') || 
    request.headers.get('host')?.includes('127.0.0.1');

  if (!isDev) {
    return NextResponse.json(
      { error: 'Dev login is only allowed in local development.' },
      { status: 403 }
    );
  }

  const devUser = {
    userId: 'dev-admin-trudyan141',
    email: 'trudyan141@gmail.com',
    name: 'trudyan141 (Quản Trị Viên)',
    role: 'admin',
    mfaEnabled: false
  };

  // Đảm bảo ghi nhận vào bảng admin_memberships trong database
  if (pool) {
    try {
      await pool.query(
        `INSERT INTO admin_memberships (user_id, role, mfa_enabled)
         VALUES ($1, 'admin', false)
         ON CONFLICT (user_id) DO UPDATE SET role = 'admin'`,
        [devUser.userId]
      );
    } catch (e) {
      console.warn('[DevLogin] DB seed error (non-fatal):', e);
    }
  }

  const response = NextResponse.json({
    success: true,
    message: 'Đăng nhập thành công với quyền Admin Dev',
    admin: devUser
  });

  // Ghi session cookie dev
  response.cookies.set('math_admin_dev_session', JSON.stringify(devUser), {
    path: '/',
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 86400 * 7 // 7 ngày
  });

  return response;
}
