import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession, adminDenied, recordAdminAudit } from '@/src/lib/admin-auth';
import { validOrigin } from '@/src/lib/access';
import { pool } from '@/src/lib/pool';
import { compileContent } from '@/src/lib/content';
import { createHash } from 'node:crypto';

export const dynamic = 'force-dynamic';

export async function POST(
  request: NextRequest,
  { params }: { params: { jobId: string } }
) {
  if (!validOrigin(request)) {
    return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
  }
  const s = await getAdminSession(request);
  if (!s || !pool) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const denied = await adminDenied(s, 'publish');
  if (denied) return denied;

  const c = await pool.connect();
  try {
    await c.query('BEGIN');
    const j = await c.query(
      'SELECT status FROM admin_ingestion_jobs WHERE job_id=$1 FOR UPDATE',
      [params.jobId]
    );
    if (!j.rowCount || j.rows[0].status !== 'ready_for_review') {
      throw new Error('Tác vụ không trong trạng thái rà soát');
    }

    const qs = await c.query(
      "SELECT * FROM admin_ingestion_questions WHERE job_id=$1 AND disposition='pending' FOR UPDATE",
      [params.jobId]
    );

    let approvedCount = 0;
    const approvedIds: string[] = [];

    for (const q of qs.rows) {
      const payload = q.extracted_payload || {};
      const mechanic = q.suggested_mechanic;
      const level = q.suggested_cognitive_level || 1;

      if (!mechanic || !payload.gameplayData || Object.keys(payload.gameplayData).length === 0) {
        continue;
      }

      const nenePromptVi = payload.nenePromptVi || q.raw_question_vi || '';
      let validation: Record<string, unknown> = { isValid: false };
      try {
        const compiled = compileContent('ocr', mechanic, payload.gameplayData, nenePromptVi);
        validation = compiled.blueprint.deterministicValidation;
      } catch {
        continue;
      }

      if (validation.isValid !== true) {
        continue;
      }

      let blueprintId = q.blueprint_id;
      if (!blueprintId) {
        blueprintId =
          'ocr_' +
          createHash('sha256')
            .update(q.question_id + ':' + mechanic)
            .digest('hex')
            .slice(0, 24);
      }

      const regionId = payload.regionId || 'number_forest';
      await c.query(
        `INSERT INTO game_blueprints(blueprint_id,region_id,mechanic_type,source_type)
         VALUES($1,$2,$3,'ocr_ingested')
         ON CONFLICT(blueprint_id) DO UPDATE SET region_id=$2,mechanic_type=$3`,
        [blueprintId, regionId, mechanic]
      );

      const versionId = blueprintId + '_v1';
      await c.query(
        `INSERT INTO game_blueprint_versions(
           version_id,blueprint_id,version_number,cognitive_level,cognitive_label_vi,
           symbol,target_skill_id,topic,topic_number,name_vi,question_prompt_vi,
           gameplay_payload,deterministic_validation,star_thresholds
         ) VALUES($1,$2,1,$3,$4,$5,$6,'',$7,$8,$9,$10,$11,$12)
         ON CONFLICT(version_id) DO NOTHING`,
        [
          versionId,
          blueprintId,
          level,
          ['', 'Chiếc lá', 'Cành cây', 'Ngôi sao'][level],
          ['', 'leaf', 'branch', 'star'][level],
          payload.targetSkillId || 'unmapped',
          payload.topicNumber || 1,
          q.raw_question_vi,
          nenePromptVi,
          payload.gameplayData,
          validation,
          { threeStarTimeSec: 60, maxMistakesForThreeStars: 0 },
        ]
      );

      await c.query(
        `UPDATE game_blueprints SET active_version_id=$2,lifecycle_status='published',updated_at=now() WHERE blueprint_id=$1`,
        [blueprintId, versionId]
      );

      await c.query(
        `UPDATE admin_ingestion_questions SET disposition='approved',blueprint_id=$2,validation_result=$3 WHERE question_id=$1`,
        [q.question_id, blueprintId, validation]
      );

      approvedCount++;
      approvedIds.push(q.question_id);
    }

    await c.query('COMMIT');
    await recordAdminAudit(
      s.userId,
      'BATCH_APPROVE_QUESTIONS',
      'ingestion_job',
      params.jobId,
      { approvedCount, approvedIds }
    );

    return NextResponse.json({
      success: true,
      approvedCount,
      approvedIds,
    });
  } catch (e) {
    await c.query('ROLLBACK');
    return NextResponse.json(
      { error: (e as Error).message },
      { status: 409 }
    );
  } finally {
    c.release();
  }
}
