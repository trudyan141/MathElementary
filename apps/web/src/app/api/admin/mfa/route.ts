import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

/**
 * Endpoint xác thực MFA đã được bãi bỏ theo chỉ đạo của Founder ngày 02/10/2026.
 */
export async function GET() {
  return NextResponse.json({
    enrolled: false,
    fresh: true,
    disabled: true,
    message: 'Cơ chế OTP/MFA nội bộ đã được bãi bỏ. Quyền truy cập được xác thực qua Google OAuth.'
  });
}

export async function POST() {
  return NextResponse.json({
    success: true,
    disabled: true,
    message: 'Cơ chế OTP/MFA nội bộ đã được bãi bỏ.'
  });
}
