import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession, recordAdminAudit } from '@/src/lib/admin-auth';
import { pool } from '@/src/lib/pool';
import { validOrigin } from '@/src/lib/access';

export const dynamic = 'force-dynamic';

export async function PATCH(
  request: NextRequest,
  { params }: { params: { jobId: string; questionId: string } }
) {
  if (!validOrigin(request)) {
    return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
  }

  const session = await getAdminSession(request);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized Admin Access' }, { status: 401 });
  }

  if (!pool) {
    return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });
  }

  const { jobId, questionId } = params;

  try {
    const body = await request.json();
    const {
      disposition,
      rawQuestionVi,
      suggestedMechanic,
      suggestedCognitiveLevel,
      extractedPayload,
      validationResult
    } = body;

    const allowedDispositions = ['pending', 'approved', 'approved_hidden', 'discarded'];
    if (disposition && !allowedDispositions.includes(disposition)) {
      return NextResponse.json({ error: 'Invalid disposition value' }, { status: 400 });
    }

    // Lấy bản ghi hiện tại
    const currentRes = await pool.query(
      `SELECT * FROM admin_ingestion_questions WHERE question_id = $1 AND job_id = $2`,
      [questionId, jobId]
    );

    if (currentRes.rows.length === 0) {
      return NextResponse.json({ error: 'Question not found' }, { status: 404 });
    }

    const current = currentRes.rows[0];

    const nextDisposition = disposition !== undefined ? disposition : current.disposition;
    const nextRawQuestion = rawQuestionVi !== undefined ? rawQuestionVi : current.raw_question_vi;
    const nextMechanic = suggestedMechanic !== undefined ? suggestedMechanic : current.suggested_mechanic;
    const nextCognitiveLevel = suggestedCognitiveLevel !== undefined ? suggestedCognitiveLevel : current.suggested_cognitive_level;
    const nextPayload = extractedPayload !== undefined ? JSON.stringify(extractedPayload) : current.extracted_payload;
    const nextValidation = validationResult !== undefined ? JSON.stringify(validationResult) : current.validation_result;

    await pool.query(
      `UPDATE admin_ingestion_questions
       SET disposition = $1,
           raw_question_vi = $2,
           suggested_mechanic = $3,
           suggested_cognitive_level = $4,
           extracted_payload = $5,
           validation_result = $6
       WHERE question_id = $7 AND job_id = $8`,
      [
        nextDisposition,
        nextRawQuestion,
        nextMechanic,
        nextCognitiveLevel,
        nextPayload,
        nextValidation,
        questionId,
        jobId
      ]
    );

    // Ghi audit log
    await recordAdminAudit(
      session.userId,
      'UPDATE_INGESTION_QUESTION',
      'ingestion_question',
      questionId,
      {
        jobId,
        previousDisposition: current.disposition,
        newDisposition: nextDisposition
      }
    );

    return NextResponse.json({
      success: true,
      questionId,
      disposition: nextDisposition
    });
  } catch (error) {
    console.error('Error updating question:', error);
    return NextResponse.json({ error: 'Failed to update question' }, { status: 500 });
  }
}
