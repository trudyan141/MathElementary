import {pool} from './pool';
import {compileVersion} from './content';
import {ORDERED_PLACEMENTS_CTE} from './game-placement';
/** Resolve a published, placed Grade 1 revision and its map rank; unknown/unpublished content fails closed. */
export async function publishedMapLevel(levelId:string,versionId:unknown){
  if(!pool||versionId!==undefined&&versionId!==null&&(typeof versionId!=='string'||!versionId||versionId.length>200))return;
  const rows=await pool.query(`WITH ${ORDERED_PLACEMENTS_CTE}
    SELECT v.*,b.mechanic_type,b.region_id,p.display_order,p.is_boss
    FROM ordered_placements p JOIN game_blueprints b ON b.blueprint_id=p.blueprint_id
    JOIN game_blueprint_versions v ON v.blueprint_id=b.blueprint_id AND v.version_id=COALESCE($2::text,b.active_version_id)
    WHERE b.blueprint_id=$1 AND p.region_id='number_forest'
      AND b.lifecycle_status='published' AND v.grade_level=1
    ORDER BY p.display_order LIMIT 1`,[levelId,versionId??null]);
  const row=rows.rows[0];if(!row)return;
  let level;
  try{level=compileVersion(row).blueprint;}catch{return;}
  level.contentVersionId=row.version_id;
  level.difficultyRank=row.display_order;
  const before=await pool.query(`WITH ${ORDERED_PLACEMENTS_CTE}
    SELECT p.blueprint_id FROM ordered_placements p JOIN game_blueprints b ON b.blueprint_id=p.blueprint_id
    JOIN game_blueprint_versions v ON v.version_id=b.active_version_id
    WHERE p.region_id=$1 AND p.display_order<$2 AND b.lifecycle_status='published' AND v.grade_level=1`,[row.region_id,row.display_order]);
  return {level,prerequisites:before.rows.map(r=>r.blueprint_id as string),difficultyRank:row.display_order,isBoss:Boolean(row.is_boss)};
}

/** Backward-compatible name used by older callers. */
export const extremeCampaign=publishedMapLevel;
