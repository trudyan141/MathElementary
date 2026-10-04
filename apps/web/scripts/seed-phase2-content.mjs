import { readFile } from 'node:fs/promises';
import './env.mjs';
import { Pool } from 'pg';

if (!process.env.DATABASE_URL) {
  console.log('Skipping seed-phase2-content: DATABASE_URL is not configured.');
  process.exit(0);
}

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

const CANONICAL_REGIONS = [
  { id: 'number_forest', nameVi: 'Rừng Số Học', totalLevels: 18, isActive: true, order: 1 },
  { id: 'addition_village', nameVi: 'Làng Phép Cộng', totalLevels: 12, isActive: false, order: 2 },
  { id: 'subtraction_river', nameVi: 'Dòng Sông Phép Trừ', totalLevels: 12, isActive: false, order: 3 },
  { id: 'shape_city', nameVi: 'Thành Phố Hình Khối', totalLevels: 10, isActive: false, order: 4 },
  { id: 'measurement_mountain', nameVi: 'Đỉnh Núi Đo Lường', totalLevels: 10, isActive: false, order: 5 },
  { id: 'time_castle', nameVi: 'Lâu Đài Thời Gian', totalLevels: 10, isActive: false, order: 6 }
];

async function seedPhase2() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    console.log('🌲 Seeding Phase 2 Canonical Regions...');

    for (const region of CANONICAL_REGIONS) {
      await client.query(
        `INSERT INTO game_region_catalogs (region_id, name_vi, total_core_levels, is_active, order_index)
         VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (region_id) DO UPDATE SET
           name_vi = EXCLUDED.name_vi,
           total_core_levels = EXCLUDED.total_core_levels,
           order_index = EXCLUDED.order_index;`,
        [region.id, region.nameVi, region.totalLevels, region.isActive, region.order]
      );
    }

    console.log('📖 Reading Phase 1 Seed Levels (docs/seed-levels-phase1.json)...');
    const rawSeed = await readFile(new URL('../../../docs/seed-levels-phase1.json', import.meta.url), 'utf8');
    const seedData = JSON.parse(rawSeed);

    // Temporarily move every Forest placement out of the unique order range.
    // Canonical entries are then rewritten at 1..18; Admin entries retain their prior relative order after them.
    const canonicalPlacementIds = seedData.levels.map(lvl => `pl_${lvl.levelId}`);
    const canonicalLastOrder = Math.max(...seedData.levels.map(lvl => lvl.order));
    await client.query(`WITH ranked AS (
      SELECT placement_id, ROW_NUMBER() OVER (ORDER BY order_index, placement_id)::int AS ordinal
      FROM game_level_placements WHERE region_id='number_forest'
    ) UPDATE game_level_placements p SET order_index=-(1000000+ranked.ordinal)
      FROM ranked WHERE p.placement_id=ranked.placement_id`);

    for (const lvl of seedData.levels) {
      const versionId = `${lvl.levelId}_v1`;
      const placementId = `pl_${lvl.levelId}`;
      const isBoss = lvl.levelId === 'nf_010';
      const prevOrder = lvl.order - 1;
      const prevLvl = prevOrder > 0 ? seedData.levels.find(l => l.order === prevOrder) : null;
      const prereqPlacementId = prevLvl ? `pl_${prevLvl.levelId}` : null;

      // 1. Insert Blueprint
      await client.query(
        `INSERT INTO game_blueprints (blueprint_id, region_id, mechanic_type, lifecycle_status, active_version_id, source_type)
         VALUES ($1, $2, $3, 'published', $4, 'prebuilt_sgk')
         ON CONFLICT (blueprint_id) DO UPDATE SET
           region_id = EXCLUDED.region_id,
           mechanic_type = EXCLUDED.mechanic_type,
           active_version_id = EXCLUDED.active_version_id,
           source_type = EXCLUDED.source_type;`,
        [lvl.levelId, lvl.worldId, lvl.mechanicType, versionId]
      );

      // 2. Insert Blueprint Version 1
      await client.query(
        `INSERT INTO game_blueprint_versions (
           version_id, blueprint_id, version_number, cognitive_level, cognitive_label_vi,
           symbol, target_skill_id, topic, topic_number, name_vi, question_prompt_vi,
           gameplay_payload, deterministic_validation, star_thresholds, campaign_config
         ) VALUES ($1, $2, 1, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
         ON CONFLICT (blueprint_id, version_number) DO UPDATE SET
           cognitive_level = EXCLUDED.cognitive_level,
           cognitive_label_vi = EXCLUDED.cognitive_label_vi,
           symbol = EXCLUDED.symbol,
           target_skill_id = EXCLUDED.target_skill_id,
           topic = EXCLUDED.topic,
           topic_number = EXCLUDED.topic_number,
           name_vi = EXCLUDED.name_vi,
           question_prompt_vi = EXCLUDED.question_prompt_vi,
           gameplay_payload = EXCLUDED.gameplay_payload,
           deterministic_validation = EXCLUDED.deterministic_validation,
           star_thresholds = EXCLUDED.star_thresholds,
           campaign_config = EXCLUDED.campaign_config;`,
        [
          versionId, lvl.levelId, lvl.cognitiveLevel, lvl.cognitiveLabelVi,
          lvl.symbol, lvl.targetSkillId, lvl.topic, lvl.topicNumber, lvl.nameVi,
          lvl.questionPromptVi, JSON.stringify(lvl.gameplayData),
          JSON.stringify(lvl.deterministicValidation), JSON.stringify(lvl.starThresholds), JSON.stringify(lvl.campaignConfig || {})
        ]
      );

      // 3. Insert Level Placement on Number Forest path
      await client.query(
        `INSERT INTO game_level_placements (
           placement_id, region_id, order_index, blueprint_id, is_boss, prerequisite_placement_id
         ) VALUES ($1, $2, $3, $4, $5, $6)
         ON CONFLICT (placement_id) DO UPDATE SET
           order_index = EXCLUDED.order_index,
           region_id = EXCLUDED.region_id,
           blueprint_id = EXCLUDED.blueprint_id,
           is_boss = EXCLUDED.is_boss,
           prerequisite_placement_id = EXCLUDED.prerequisite_placement_id;`,
        [placementId, lvl.worldId, lvl.order, lvl.levelId, isBoss, prereqPlacementId]
      );
    }

    await client.query(`WITH ranked_admin AS (
      SELECT placement_id, ROW_NUMBER() OVER (ORDER BY order_index DESC, placement_id)::int AS ordinal
      FROM game_level_placements
      WHERE region_id='number_forest' AND placement_id <> ALL($1::text[])
    ) UPDATE game_level_placements p SET order_index=$2+ranked_admin.ordinal
      FROM ranked_admin WHERE p.placement_id=ranked_admin.placement_id`, [canonicalPlacementIds, canonicalLastOrder]);
    await client.query(`UPDATE game_region_catalogs SET total_core_levels=(
      SELECT count(*)::int FROM game_level_placements WHERE region_id='number_forest'
    ) WHERE region_id='number_forest'`);

    console.log('🌱 Seeding SGK Grade 1 Curriculum Skill Nodes...');
    const CURRICULUM_NODES = [
      { id: 'curr_nf_01', regionId: 'number_forest', topicNumber: 1, topicNameVi: 'Chủ đề 1: Các số từ 0 đến 10', targetSkillId: 'count_0_5', skillNameVi: 'Nhận biết & đếm các số từ 0 đến 5' },
      { id: 'curr_nf_02', regionId: 'number_forest', topicNumber: 1, topicNameVi: 'Chủ đề 1: Các số từ 0 đến 10', targetSkillId: 'count_6_10', skillNameVi: 'Nhận biết & đếm các số từ 6 đến 10' },
      { id: 'curr_nf_03', regionId: 'number_forest', topicNumber: 2, topicNameVi: 'Chủ đề 2: Làm quen với hình phẳng', targetSkillId: 'identify_flat_shapes', skillNameVi: 'Nhận biết hình tròn, tam giác, vuông, chữ nhật' },
      { id: 'curr_nf_04', regionId: 'number_forest', topicNumber: 1, topicNameVi: 'Chủ đề 1: Các số từ 0 đến 10', targetSkillId: 'compare_quantities_visual', skillNameVi: 'So sánh số lượng nhiều hơn, ít hơn, bằng nhau' },
      { id: 'curr_nf_05', regionId: 'number_forest', topicNumber: 3, topicNameVi: 'Chủ đề 3: Phép cộng trong phạm vi 10', targetSkillId: 'addition_concept_combine', skillNameVi: 'Khái niệm phép cộng: Hợp nhất / gộp đồ vật' },
      { id: 'curr_nf_06', regionId: 'number_forest', topicNumber: 4, topicNameVi: 'Chủ đề 4: Phép trừ trong phạm vi 10', targetSkillId: 'subtraction_concept_remove', skillNameVi: 'Khái niệm phép trừ: Tách / bớt đồ vật' },
      { id: 'curr_nf_07', regionId: 'number_forest', topicNumber: 1, topicNameVi: 'Chủ đề 1: Các số từ 0 đến 10', targetSkillId: 'compare_signs', skillNameVi: 'So sánh số bằng các dấu >, <, =' },
      { id: 'curr_nf_08', regionId: 'number_forest', topicNumber: 1, topicNameVi: 'Chủ đề 1: Các số từ 0 đến 10', targetSkillId: 'number_sequence_missing', skillNameVi: 'Thứ tự dãy số tự nhiên & điền số còn thiếu' },
      { id: 'curr_nf_09', regionId: 'number_forest', topicNumber: 5, topicNameVi: 'Chủ đề 5: Giải toán có lời văn cơ bản', targetSkillId: 'word_problem_reasoning', skillNameVi: 'Đọc hiểu tình huống và chọn phép tính phù hợp' },
      { id: 'curr_nf_10', regionId: 'number_forest', topicNumber: 5, topicNameVi: 'Chủ đề 5: Ôn tập học kỳ 1', targetSkillId: 'forest_boss_mastery', skillNameVi: 'Tổng hợp năng lực số học & tư duy logic cơ bản' },
      { id: 'curr_av_01', regionId: 'addition_village', topicNumber: 3, topicNameVi: 'Chủ đề 3: Phép cộng trong phạm vi 10', targetSkillId: 'add_within_10_drill', skillNameVi: 'Bảng cộng và tính nhẩm trong phạm vi 10' },
      { id: 'curr_sr_01', regionId: 'subtraction_river', topicNumber: 4, topicNameVi: 'Chủ đề 4: Phép trừ trong phạm vi 10', targetSkillId: 'sub_within_10_drill', skillNameVi: 'Bảng trừ và tính nhẩm trong phạm vi 10' },
      { id: 'curr_sc_01', regionId: 'shape_city', topicNumber: 6, topicNameVi: 'Chủ đề 6: Hình khối & Định hướng không gian', targetSkillId: 'spatial_orientation', skillNameVi: 'Vị trí trên - dưới, trước - sau, trái - phải' },
      { id: 'curr_mm_01', regionId: 'measurement_mountain', topicNumber: 7, topicNameVi: 'Chủ đề 7: Đo lường cơ bản', targetSkillId: 'length_centimeter', skillNameVi: 'Ước lượng và đo độ dài bằng xăng-ti-mét (cm)' },
      { id: 'curr_tc_01', regionId: 'time_castle', topicNumber: 8, topicNameVi: 'Chủ đề 8: Thời gian & Đời sống', targetSkillId: 'clock_hours', skillNameVi: 'Xem đồng hồ kim chỉ giờ đúng & các ngày trong tuần' }
    ];

    for (const node of CURRICULUM_NODES) {
      await client.query(
        `INSERT INTO game_curriculum_nodes (
           node_id, region_id, grade_level, topic_number, topic_name_vi,
           target_skill_id, skill_name_vi, is_verified
         ) VALUES ($1, $2, 1, $3, $4, $5, $6, true)
         ON CONFLICT (node_id) DO UPDATE SET
           region_id = EXCLUDED.region_id,
           topic_number = EXCLUDED.topic_number,
           topic_name_vi = EXCLUDED.topic_name_vi,
           target_skill_id = EXCLUDED.target_skill_id,
           skill_name_vi = EXCLUDED.skill_name_vi,
           is_verified = EXCLUDED.is_verified;`,
        [node.id, node.regionId, node.topicNumber, node.topicNameVi, node.targetSkillId, node.skillNameVi]
      );
    }

    await client.query('COMMIT');
    console.log('✅ Phase 2 content seeded successfully into PostgreSQL!');
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('❌ Phase 2 seed failed:', error);
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
}

seedPhase2().catch(err => {
  console.error(err);
  process.exit(1);
});
