import { NextRequest, NextResponse } from 'next/server';
import { parentFor, validOrigin } from '@/src/lib/access';
import { pool } from '@/src/lib/pool';

export const dynamic = 'force-dynamic';

export async function POST(
  request: NextRequest,
  { params }: { params: { assignmentId: string } }
) {
  if (!validOrigin(request)) {
    return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
  }

  const parentId = await parentFor(request);
  const { assignmentId } = params;

  if (!pool) {
    return NextResponse.json({ success: true, message: 'Simulated completion (offline/local)' });
  }

  try {
    const body = await request.json().catch(() => ({}));
    const { childId } = body;

    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      // 1. Cập nhật assignment status
      const assignRes = await client.query(
        `UPDATE game_exam_assignments
         SET status = 'completed', completed_at = now()
         WHERE assignment_id = $1
         RETURNING child_id, exam_version_id;`,
        [assignmentId]
      );

      const targetChildId = childId || (assignRes.rows.length > 0 ? assignRes.rows[0].child_id : null);

      if (targetChildId) {
        // 2. Lấy thông tin thưởng từ exam_version
        const versionRes = await client.query(
          `SELECT v.reward_config, e.title_vi
           FROM game_exam_assignments a
           JOIN game_exam_versions v ON a.exam_version_id = v.exam_version_id
           JOIN game_exams e ON v.exam_id = e.exam_id
           WHERE a.assignment_id = $1`,
          [assignmentId]
        );

        const rewardConfig = versionRes.rows[0]?.reward_config || {
          completionStars: 3,
          completionAcorns: 50
        };

        const starsToAdd = Number(rewardConfig.completionStars) || 3;
        const acornsToAdd = Number(rewardConfig.completionAcorns) || 50;

        // 3. Cập nhật hồ sơ bé
        const profileRes = await client.query(
          `SELECT profile FROM game_child_profiles WHERE child_id = $1`,
          [targetChildId]
        );

        if (profileRes.rows.length > 0) {
          const prof = typeof profileRes.rows[0].profile === 'string'
            ? JSON.parse(profileRes.rows[0].profile)
            : profileRes.rows[0].profile;

          prof.stars = (Number(prof.stars) || 0) + starsToAdd;
          prof.acorns = (Number(prof.acorns) || 0) + acornsToAdd;

          await client.query(
            `UPDATE game_child_profiles
             SET profile = $1, updated_at = now()
             WHERE child_id = $2`,
            [JSON.stringify(prof), targetChildId]
          );
        }

        // 4. Ghi nhận quest reward
        await client.query(
          `INSERT INTO game_quest_rewards (child_id, quest_id, run_id)
           VALUES ($1, $2, $3)
           ON CONFLICT (child_id, quest_id) DO NOTHING`,
          [targetChildId, `exam_${assignmentId}`, `run_${Date.now()}`]
        );
      }

      await client.query('COMMIT');

      return NextResponse.json({
        success: true,
        assignmentId,
        status: 'completed'
      });
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  } catch (error) {
    console.error('Error completing exam assignment:', error);
    return NextResponse.json({ error: 'Failed to complete exam assignment' }, { status: 500 });
  }
}
