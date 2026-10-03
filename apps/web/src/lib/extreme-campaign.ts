import {pool} from './pool';
import {compileVersion} from './content';
import {ORDERED_PLACEMENTS_CTE} from './game-placement';
/** Fail closed for hidden/deleted, unplaced, stale or non-Grade-1 content. */
export async function extremeCampaign(levelId:string,versionId:unknown){
  if(!pool||typeof versionId!=='string'||!versionId||versionId.length>200)return;
  const rows=await pool.query(`WITH ${ORDERED_PLACEMENTS_CTE}
    SELECT v.*,b.mechanic_type,b.region_id,p.display_order
    FROM ordered_placements p JOIN game_blueprints b ON b.blueprint_id=p.blueprint_id
    JOIN game_blueprint_versions v ON v.version_id=b.active_version_id
    WHERE b.blueprint_id=$1 AND v.version_id=$2 AND b.mechanic_type IN ('select_extreme','count_composite','count_by_category','count_life_shapes','match_groups','match_picture_sum')
      AND b.lifecycle_status='published' AND v.grade_level=1
    ORDER BY p.display_order LIMIT 1`,[levelId,versionId]);
  const row=rows.rows[0];if(!row)return;
  const level=compileVersion(row).blueprint;level.contentVersionId=row.version_id;
  const before=await pool.query(`WITH ${ORDERED_PLACEMENTS_CTE}
    SELECT p.blueprint_id FROM ordered_placements p JOIN game_blueprints b ON b.blueprint_id=p.blueprint_id
    JOIN game_blueprint_versions v ON v.version_id=b.active_version_id
    WHERE p.region_id=$1 AND p.display_order<$2 AND b.lifecycle_status='published' AND v.grade_level=1`,[row.region_id,row.display_order]);
  return {level,prerequisites:before.rows.map(r=>r.blueprint_id as string)};
}
