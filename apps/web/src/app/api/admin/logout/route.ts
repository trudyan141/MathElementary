import { NextRequest, NextResponse } from 'next/server';

export async function POST(_request: NextRequest) {
  const response = NextResponse.json({ success: true, message: 'Đã đăng xuất' });
  
  // Xóa cookie dev session
  response.cookies.set('math_admin_dev_session', '', {
    path: '/',
    maxAge: 0,
    httpOnly: true
  });

  return response;
}
