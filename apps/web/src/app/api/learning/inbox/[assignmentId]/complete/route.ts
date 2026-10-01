import { NextRequest, NextResponse } from 'next/server';
import { parentFor, validOrigin } from '@/src/lib/access';
import { completeAssignment, ExamAccessError, validExamId } from '@/src/lib/exam-store';

export const dynamic = 'force-dynamic';
export async function POST(request: NextRequest, { params }: { params: { assignmentId: string } }) {
  if (!validOrigin(request)) return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
  try {
    const parentId = await parentFor(request);
    if (!parentId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const body = await request.json().catch(() => null);
    if (!validExamId(body?.childId) || !validExamId(params.assignmentId))
      return NextResponse.json({ error: 'Invalid completion request' }, { status: 400 });
    return NextResponse.json(await completeAssignment(parentId, body.childId, params.assignmentId),
      { headers: { 'Cache-Control': 'private, no-store' } });
  } catch (error) {
    return NextResponse.json({ error: error instanceof ExamAccessError ? error.message : 'Completion unavailable' },
      { status: error instanceof ExamAccessError ? error.status : 503 });
  }
}
