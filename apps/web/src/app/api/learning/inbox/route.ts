import { NextRequest, NextResponse } from 'next/server';
import { parentFor, validOrigin } from '@/src/lib/access';
import { pool } from '@/src/lib/pool';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  if (!validOrigin(request)) {
    return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
  }

  const parentId = await parentFor(request);
  const { searchParams } = new URL(request.url);
  const childId = searchParams.get('childId');

  // Fallback sample exam fixture nếu chưa có DB hoặc bé chưa được giao đề thi nào
  async function getSampleExam() {
    try {
      const fixturePath = join(process.cwd(), '../../docs/phases/phase-02-admin-platform/fixtures/grade1-sample-exam.json');
      const raw = await readFile(fixturePath, 'utf8');
      const data = JSON.parse(raw);
      return [{
        assignmentId: 'sample_asgn_01',
        examId: data.fixtureId,
        titleVi: data.titleVi,
        descriptionVi: data.schoolProvenance,
        gradeLevel: data.gradeLevel,
        status: 'unread',
        rewardConfig: data.rewardConfig,
        items: data.items.map((it: any) => ({
          order: it.order,
          mechanicType: it.mechanicType,
          questionPromptVi: it.nenePromptVi || it.rawQuestionVi,
          cognitiveLevel: it.cognitiveLevel,
          cognitiveLabelVi: it.cognitiveLabelVi,
          gameplayPayload: it.gameplayData,
          deterministicValidation: it.deterministicValidation
        }))
      }];
    } catch (e) {
      console.warn('Could not read sample fixture, fallback empty:', e);
      return [];
    }
  }

  if (!pool || !childId) {
    const sample = await getSampleExam();
    return NextResponse.json({ exams: sample });
  }

  try {
    // 1. Truy vấn các bài thi được giao cho bé
    const assignmentsRes = await pool.query(
      `SELECT 
         a.assignment_id,
         a.child_id,
         a.status AS assignment_status,
         a.started_at,
         a.completed_at,
         e.exam_id,
         e.title_vi,
         e.description_vi,
         e.grade_level,
         v.exam_version_id,
         v.version_number,
         v.reward_config
       FROM game_exam_assignments a
       JOIN game_exam_dispatches d ON a.dispatch_id = d.dispatch_id
       JOIN game_exam_versions v ON a.exam_version_id = v.exam_version_id
       JOIN game_exams e ON v.exam_id = e.exam_id
       WHERE a.child_id = $1
       ORDER BY a.created_at DESC;`,
      [childId]
    );

    if (assignmentsRes.rows.length === 0) {
      const sample = await getSampleExam();
      return NextResponse.json({ exams: sample });
    }

    const examsList = [];

    for (const row of assignmentsRes.rows) {
      // 2. Lấy danh sách câu hỏi cho từng exam version
      const itemsRes = await pool.query(
        `SELECT 
           i.order_index,
           bv.blueprint_id,
           bv.version_id,
           bv.name_vi,
           bv.question_prompt_vi,
           bv.cognitive_level,
           bv.cognitive_label_vi,
           b.mechanic_type,
           bv.gameplay_payload,
           bv.deterministic_validation
         FROM game_exam_items i
         JOIN game_blueprint_versions bv ON i.blueprint_version_id = bv.version_id
         JOIN game_blueprints b ON bv.blueprint_id = b.blueprint_id
         WHERE i.exam_version_id = $1
         ORDER BY i.order_index ASC;`,
        [row.exam_version_id]
      );

      const rewardConfig = typeof row.reward_config === 'string'
        ? JSON.parse(row.reward_config)
        : row.reward_config;

      examsList.push({
        assignmentId: row.assignment_id,
        examId: row.exam_id,
        titleVi: row.title_vi,
        descriptionVi: row.description_vi,
        gradeLevel: row.grade_level,
        status: row.assignment_status,
        rewardConfig,
        items: itemsRes.rows.map((it) => ({
          order: it.order_index,
          blueprintId: it.blueprint_id,
          mechanicType: it.mechanic_type,
          questionPromptVi: it.question_prompt_vi,
          cognitiveLevel: it.cognitive_level,
          cognitiveLabelVi: it.cognitive_label_vi,
          gameplayPayload: typeof it.gameplay_payload === 'string' ? JSON.parse(it.gameplay_payload) : it.gameplay_payload,
          deterministicValidation: typeof it.deterministic_validation === 'string' ? JSON.parse(it.deterministic_validation) : it.deterministic_validation
        }))
      });
    }

    return NextResponse.json({ exams: examsList });
  } catch (error) {
    console.error('Error fetching child inbox exams:', error);
    const sample = await getSampleExam();
    return NextResponse.json({ exams: sample });
  }
}
