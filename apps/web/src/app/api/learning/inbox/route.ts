import { NextRequest, NextResponse } from 'next/server';
import { parentFor, validOrigin } from '@/src/lib/access';
import { ExamAccessError, readInbox, validExamId } from '@/src/lib/exam-store';

export const dynamic = 'force-dynamic';
export async function GET(request: NextRequest) {
  if (!validOrigin(request)) return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
  try {
    const parentId = await parentFor(request);
    if (!parentId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const childId = request.nextUrl.searchParams.get('childId');
    if (!validExamId(childId)) return NextResponse.json({ error: 'childId required' }, { status: 400 });
    return NextResponse.json({ exams: await readInbox(parentId, childId) }, { headers: { 'Cache-Control': 'private, no-store' } });
  } catch (error) {
    return NextResponse.json({ error: error instanceof ExamAccessError ? error.message : 'Inbox unavailable' },
      { status: error instanceof ExamAccessError ? error.status : 503 });
  }
}
