import { ORDERED_PLACEMENTS_CTE } from '@/src/lib/game-placement';
import { NextRequest, NextResponse } from 'next/server';
import { pool } from '../../../../lib/pool';
import { validOrigin } from '../../../../lib/access';
import { readFile } from 'node:fs/promises';
import { ADDITION_LEVELS } from '../../../../../../../packages/shared-types/src/addition-island';

/**
 * GET /api/learning/catalog?regionId=number_forest
 * Cung cấp danh mục các màn chơi đã xuất bản ('published') của một vùng đất
 * để Game Client Phaser 4.2.1 nạp động con đường Level Path.
 */
export const dynamic = 'force-dynamic';
export async function GET(request: NextRequest) {
  if (!validOrigin(request)) {
    return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const regionId = searchParams.get('regionId') || 'number_forest';

  // 1. Nếu có kết nối PostgreSQL, truy vấn trực tiếp từ bảng game_blueprints & placements
  if (pool) {
    try {
      const query = `
        WITH ${ORDERED_PLACEMENTS_CTE}
        SELECT 
          p.display_order AS "order",
          p.is_boss AS "isBoss",
          p.prerequisite_placement_id AS "prerequisiteId",
          b.blueprint_id AS "levelId",
          b.region_id AS "worldId",
          b.mechanic_type AS "mechanicType",
          b.lifecycle_status AS "status",
          v.version_number AS "version",
          v.version_id AS "contentVersionId",
          v.name_vi AS "nameVi",
          v.cognitive_level AS "cognitiveLevel",
          v.cognitive_label_vi AS "cognitiveLabelVi",
          v.symbol AS "symbol",
          v.topic AS "topic",
          v.topic_number AS "topicNumber",
          v.target_skill_id AS "targetSkillId",
          v.question_prompt_vi AS "questionPromptVi",
          v.gameplay_payload AS "gameplayData",
          v.deterministic_validation AS "deterministicValidation",
          v.star_thresholds AS "starThresholds",
          v.campaign_config AS "campaignConfig",
          p.display_order AS "difficultyRank"
        FROM ordered_placements p
        JOIN game_blueprints b ON p.blueprint_id = b.blueprint_id
        JOIN game_blueprint_versions v ON b.active_version_id = v.version_id
        WHERE p.region_id = $1 AND b.lifecycle_status = 'published' AND v.grade_level=1
        ORDER BY p.display_order ASC;
      `;

      const result = await pool.query(query, [regionId]);

      if (result.rows.length > 0) {
        return NextResponse.json({
          regionId,
          totalLevels: result.rows.length,
          source: 'database',
          levels: result.rows
        });
      }
    } catch (error) {
      console.warn('[CatalogAPI] Database query failed, falling back to seed file:', error);
    }
  }

  // 2. Fallback nếu DB trống hoặc chưa migrate: Đọc từ docs/seed-levels-phase1.json cho vùng number_forest
  try {
    if (regionId === 'addition_village') {
      return NextResponse.json({
        regionId, totalLevels: ADDITION_LEVELS.length, source: 'addition_seed_fallback',
        levels: ADDITION_LEVELS.map((lvl, index) => ({
          order: lvl.order, isBoss: lvl.isBoss === true, levelId: lvl.levelId, worldId: lvl.worldId,
          mechanicType: lvl.mechanicType, status: 'published', version: 1, nameVi: lvl.nameVi,
          cognitiveLevel: lvl.cognitiveLevel, cognitiveLabelVi: lvl.cognitiveLabelVi, symbol: lvl.symbol,
          topic: lvl.topic, topicNumber: lvl.topicNumber, targetSkillId: lvl.targetSkillId,
          questionPromptVi: lvl.questionPromptVi, gameplayData: lvl.gameplayData,
          deterministicValidation: lvl.deterministicValidation, starThresholds: lvl.starThresholds,
          campaignConfig: lvl.campaignConfig, difficultyRank: lvl.order,
        }))
      });
    }
    if (regionId === 'number_forest') {
      const { join } = await import('node:path');
      let seedData: { levels: any[] } = { levels: [] };
      try {
        const primaryPath = join(process.cwd(), '../../docs/seed-levels-phase1.json');
        const fallbackPath = join(process.cwd(), 'docs/seed-levels-phase1.json');
        let rawSeed = '';
        try {
          rawSeed = await readFile(primaryPath, 'utf8');
        } catch {
          rawSeed = await readFile(fallbackPath, 'utf8');
        }
        seedData = JSON.parse(rawSeed);
      } catch (err) {
        console.warn('[CatalogAPI] Could not read seed file, returning empty catalog:', err);
      }

      return NextResponse.json({
        regionId,
        totalLevels: seedData.levels.length,
        source: 'seed_fallback',
        levels: seedData.levels.map((lvl: any) => ({
          order: lvl.order,
          isBoss: lvl.levelId === 'nf_010',
          levelId: lvl.levelId,
          worldId: lvl.worldId,
          mechanicType: lvl.mechanicType,
          status: 'published',
          version: 1,
          nameVi: lvl.nameVi,
          cognitiveLevel: lvl.cognitiveLevel,
          cognitiveLabelVi: lvl.cognitiveLabelVi,
          symbol: lvl.symbol,
          topic: lvl.topic,
          topicNumber: lvl.topicNumber,
          targetSkillId: lvl.targetSkillId,
          questionPromptVi: lvl.questionPromptVi,
          gameplayData: lvl.gameplayData,
          deterministicValidation: lvl.deterministicValidation,
          starThresholds: lvl.starThresholds,
          campaignConfig: lvl.campaignConfig,
          difficultyRank:lvl.order
        }))
      });
    }

    return NextResponse.json({
      regionId,
      totalLevels: 0,
      source: 'database',
      levels: []
    });
  } catch (error) {
    console.error('[CatalogAPI] Fallback read failed:', error);
    return NextResponse.json({ error: 'Failed to load catalog' }, { status: 500 });
  }
}
