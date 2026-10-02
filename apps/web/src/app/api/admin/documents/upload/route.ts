import {createUpload,confirmUpload} from '@/src/lib/document-jobs';
import { workerTick } from '@/src/lib/document-worker';
import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession, adminDenied, recordAdminAudit } from '@/src/lib/admin-auth';
import { pool } from '@/src/lib/pool';
import { validOrigin } from '@/src/lib/access';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  if (!validOrigin(request)) {
    return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
  }

  const session = await getAdminSession(request);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized Admin Access' }, { status: 401 });
  }
  const denied = await adminDenied(session, 'author');
  if (denied) return denied;


  if (!pool) {
    return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });
  }

  try {
    const contentType = request.headers.get('content-type') || '';
    let originalFilename = 'grade1-sample-exam.json';
    let fileType = 'application/json';
    let isSyntheticFixture = false;

    if (contentType.includes('application/json')) {
      const jsonBody = await request.json();
      if(jsonBody.action==='intent')return NextResponse.json(await createUpload(session.userId,jsonBody),{status:201});
      if(jsonBody.action==='confirm') {
        const model = typeof jsonBody.model === 'string' && /^[a-zA-Z0-9._-]+$/.test(jsonBody.model) ? jsonBody.model : undefined;
        const confirmResult = await confirmUpload(session.userId, jsonBody.jobId, model);
        void workerTick(pool).catch((err) => console.error('[OCR-AutoTrigger] Error processing job:', err));
        return NextResponse.json(confirmResult);
      }
      if(jsonBody.useFixture!==true)return NextResponse.json({error:'Use signed upload intent for real files'},{status:400});
      isSyntheticFixture = true;
      if (jsonBody.filename) originalFilename = jsonBody.filename;
    } else { return NextResponse.json({error:'Use signed upload intent'},{status:400}); }

    // Đọc bộ câu hỏi mẫu từ fixtures nếu là synthetic hoặc file thử nghiệm
    const fixturePath = join(process.cwd(), '../../docs/phases/phase-02-admin-platform/fixtures/grade1-sample-exam.json');
    let fixtureItems: Array<{
      order: number;
      pageIndex: number;
      boundingBox: Record<string, unknown>;
      rawQuestionVi: string;
      confidenceScore: number;
      cognitiveLevel: number;
      mechanicType: string;
      nenePromptVi: string;
      gameplayData: Record<string, unknown>;
      deterministicValidation: Record<string, unknown>;
    }> = [];

    try {
      const fixtureRaw = await readFile(fixturePath, 'utf8');
      const fixtureData = JSON.parse(fixtureRaw);
      fixtureItems = fixtureData.items || [];
    } catch (e) {
      console.warn('Could not load sample fixture, using fallback items:', e);
      fixtureItems = [
        {
          order: 1,
          pageIndex: 0,
          boundingBox: { x: 50, y: 100, width: 800, height: 200 },
          rawQuestionVi: 'Câu 1: Bé hãy đếm xem trên cây có bao nhiêu quả táo đỏ?',
          confidenceScore: 0.98,
          cognitiveLevel: 1,
          mechanicType: 'tap_count',
          nenePromptVi: 'Bé hãy chạm đếm các quả táo đỏ nhé!',
          gameplayData: { targetCount: 5, objectType: 'apple_red' },
          deterministicValidation: { isValid: true, calculation: '1+1+1+1+1=5' }
        }
      ];
    }

    const jobId = `job_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const avgConfidence = fixtureItems.reduce((acc, it) => acc + (it.confidenceScore || 0.95), 0) / (fixtureItems.length || 1);

    // 1. Tạo Job
    await pool.query(
      `INSERT INTO admin_ingestion_jobs (
         job_id, user_id, original_filename, file_type, status,
         source_r2_key, page_count, confidence_avg, cleanup_status, synthetic
       ) VALUES ($1, $2, $3, $4, 'ready_for_review', $5, $6, $7, 'not_applicable', true);`,
      [
        jobId,
        session.userId,
        originalFilename,
        fileType,
        null,
        1,
        Number(avgConfidence.toFixed(3))
      ]
    );

    // 2. Chèn các câu hỏi bóc tách
    for (const item of fixtureItems) {
      const questionId = `q_${jobId}_${item.order}`;
      await pool.query(
        `INSERT INTO admin_ingestion_questions (
           question_id, job_id, page_index, bounding_box, raw_question_vi,
           confidence_score, suggested_mechanic, suggested_cognitive_level,
           extracted_payload, validation_result, disposition
         ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, 'pending');`,
        [
          questionId,
          jobId,
          item.pageIndex || 0,
          JSON.stringify(item.boundingBox || {}),
          item.rawQuestionVi,
          item.confidenceScore || 0.95,
          item.mechanicType,
          item.cognitiveLevel || 1,
          JSON.stringify({
            nenePromptVi: item.nenePromptVi,
            gameplayData: item.gameplayData
          }),
          JSON.stringify(item.deterministicValidation || { isValid: true })
        ]
      );
    }

    // 3. Ghi audit log
    await recordAdminAudit(
      session.userId,
      'INGEST_DOCUMENT_UPLOAD',
      'ingestion_job',
      jobId,
      {
        filename: originalFilename,
        questionCount: fixtureItems.length,
        isSynthetic: isSyntheticFixture
      }
    );

    return NextResponse.json({
      success: true,
      jobId,
      status: 'ready_for_review',
      totalQuestions: fixtureItems.length,
      confidenceAvg: avgConfidence
    });
  } catch (error) {
    console.error('Error processing document upload:', error);
    return NextResponse.json({ error: 'Failed to upload and process document' }, { status: 500 });
  }
}
