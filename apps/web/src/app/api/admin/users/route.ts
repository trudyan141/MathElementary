import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/src/lib/admin-auth';
import { pool } from '@/src/lib/pool';
import { validOrigin } from '@/src/lib/access';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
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

  try {
    // 1. Lấy danh sách tài khoản gia đình kèm profiles bé
    const profilesRes = await pool.query(
      `SELECT 
         p.child_id,
         p.parent_id,
         p.profile,
         p.updated_at,
         COUNT(a.event_id) AS total_attempts,
         MAX(a.happened_at) AS last_played_at
       FROM game_child_profiles p
       LEFT JOIN game_attempts a ON p.child_id = a.child_id
       GROUP BY p.child_id, p.parent_id, p.profile, p.updated_at
       ORDER BY p.updated_at DESC;`
    );

    // 2. Nhóm theo parent_id (tài khoản gia đình)
    const familiesMap = new Map<string, {
      parentId: string;
      profiles: Array<{
        childId: string;
        name: string;
        avatarId: string;
        acorns: number;
        stars: number;
        completedLevelsCount: number;
        totalAttempts: number;
        lastPlayedAt: string | null;
        updatedAt: string;
      }>;
    }>();

    for (const row of profilesRes.rows) {
      const prof = typeof row.profile === 'string' ? JSON.parse(row.profile) : row.profile;
      const childData = {
        childId: row.child_id,
        name: prof?.name || 'Bé',
        avatarId: prof?.chosenAvatarId || 'hero_boy_yellow',
        acorns: Number(prof?.acorns) || 0,
        stars: Number(prof?.stars) || 0,
        completedLevelsCount: Array.isArray(prof?.completedLevels) ? prof.completedLevels.length : 0,
        totalAttempts: Number(row.total_attempts) || 0,
        lastPlayedAt: row.last_played_at ? new Date(Number(row.last_played_at)).toISOString() : null,
        updatedAt: row.updated_at
      };

      if (!familiesMap.has(row.parent_id)) {
        familiesMap.set(row.parent_id, {
          parentId: row.parent_id,
          profiles: []
        });
      }
      familiesMap.get(row.parent_id)!.profiles.push(childData);
    }

    const families = Array.from(familiesMap.values());

    return NextResponse.json({
      families,
      totalChildren: profilesRes.rows.length,
      totalFamilies: families.length
    });
  } catch (error) {
    console.error('Error fetching learners:', error);
    return NextResponse.json({ error: 'Failed to fetch learners data' }, { status: 500 });
  }
}
