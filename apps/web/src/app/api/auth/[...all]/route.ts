import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/src/lib/auth';
import { validOrigin } from '@/src/lib/access';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export async function GET(request: NextRequest) {
 if (!auth) return NextResponse.json({success:false,error:'Family sign-in unavailable; offline play remains available'},{status:503});
 return auth.handler(request);
}
export async function POST(request: NextRequest) {
 if (!validOrigin(request)) return NextResponse.json({success:false},{status:403});
 return GET(request);
}
