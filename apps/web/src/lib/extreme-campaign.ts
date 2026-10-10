import {publishedGameplayPolicy} from '../../../../packages/shared-types/src/gameplay-policy';
import {additionBlueprintForVersion,ADDITION_LEVELS,LEGACY_ADDITION_LEVELS,ILLUSTRATED_V2_ADDITION_LEVELS} from '../../../../packages/shared-types/src/addition-island';
import {pool} from './pool';
import {compileVersion} from './content';
import {ORDERED_PLACEMENTS_CTE} from './game-placement';
/** Resolve a published, placed Grade 1 revision and its map rank; unknown/unpublished content fails closed. */
export async function publishedMapLevel(levelId:string,versionId:unknown){
  if(/^av_\d{3}$/.test(levelId)&&(versionId===null||typeof versionId==='string'&&/^addition-illustrated-v[23]:/.test(versionId))){
    if(versionId!==undefined&&versionId!==null&&typeof versionId!=='string')return;
    const level=versionId===null?additionBlueprintForVersion(levelId):versionId?additionBlueprintForVersion(levelId,String(versionId)):ADDITION_LEVELS.find(l=>l.levelId===levelId);
    if(!level)return;
    const catalog=level.contentVersionId?.startsWith('addition-illustrated-v2:')?ILLUSTRATED_V2_ADDITION_LEVELS:level.contentVersionId?.startsWith('addition-illustrated-v3:')?ADDITION_LEVELS:LEGACY_ADDITION_LEVELS;
    return {level,prerequisites:level.prerequisites||catalog.filter(l=>l.order<level.order).map(l=>l.levelId),difficultyRank:level.order,isBoss:level.isBoss===true};
  }
  if(!pool||versionId!==undefined&&versionId!==null&&(typeof versionId!=='string'||!versionId||versionId.length>200))return;
  const rows=await pool.query(`WITH ${ORDERED_PLACEMENTS_CTE}
    SELECT v.*,b.mechanic_type,b.region_id,p.display_order,p.is_boss
    FROM ordered_placements p JOIN game_blueprints b ON b.blueprint_id=p.blueprint_id
    JOIN game_blueprint_versions v ON v.blueprint_id=b.blueprint_id AND v.version_id=COALESCE($2::text,b.active_version_id)
    WHERE b.blueprint_id=$1 AND p.region_id IN ('number_forest','addition_village','subtraction_river','shape_city','measurement_mountain')
      AND b.lifecycle_status='published' AND v.grade_level=1
    ORDER BY p.display_order LIMIT 1`,[levelId,versionId??null]);
  const row=rows.rows[0];if(!row)return;
  let level;
  try{level=compileVersion(row).blueprint;level.campaignConfig=publishedGameplayPolicy(level.campaignConfig,Boolean(row.is_boss));}catch{return;}
  Object.assign(level,{levelId:row.blueprint_id,worldId:row.region_id,order:row.display_order,contentVersionId:row.version_id,starThresholds:row.star_thresholds,isBoss:Boolean(row.is_boss)});
  level.difficultyRank=row.display_order;
  const before=await pool.query(`WITH ${ORDERED_PLACEMENTS_CTE}
    SELECT p.blueprint_id FROM ordered_placements p JOIN game_blueprints b ON b.blueprint_id=p.blueprint_id
    JOIN game_blueprint_versions v ON v.version_id=b.active_version_id
    WHERE p.region_id=$1 AND p.display_order<$2 AND b.lifecycle_status='published' AND v.grade_level=1`,[row.region_id,row.display_order]);
  return {level,prerequisites:before.rows.map(r=>r.blueprint_id as string),difficultyRank:row.display_order,isBoss:Boolean(row.is_boss)};
}

/** Backward-compatible name used by older callers. */
export const extremeCampaign=publishedMapLevel;
