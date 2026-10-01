import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '../../../../lib/admin-auth';
import { validOrigin } from '../../../../lib/access';

export const dynamic = 'force-dynamic';
export async function GET(request: NextRequest) {
  if (!validOrigin(request)) {
    return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
  }

  const session = await getAdminSession(request);
  if (!session) {
    return NextResponse.json({ authenticated: false, admin: null }, { status: 200 });
  }

  return NextResponse.json({
    authenticated: true,
    admin: {
      userId: session.userId,
      email: session.email,
      name: session.name,
      role: session.role,
      mfaEnabled: session.mfaEnabled
    }
  });
}
