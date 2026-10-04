import type { Pool } from 'pg';
import { ADDITION_LEVELS } from '../../../../packages/shared-types/src/addition-island';
import { compileContent,contentHash } from './content';
const same=(a:unknown,b:unknown):boolean=>contentHash({value:a})===contentHash({value:b});
/** Founder opened Addition Village; repair the legacy region flag once published content exists. */
export async function ensureAdditionRegionOpen(db:Pick<Pool,'query'>){
 return db.query(`UPDATE game_region_catalogs SET is_active=true
  WHERE region_id='addition_village' AND grade_level=1 AND is_active=false
  AND EXISTS(SELECT 1 FROM game_blueprints b JOIN game_level_placements p ON p.blueprint_id=b.blueprint_id
   WHERE b.region_id='addition_village' AND p.region_id='addition_village' AND b.lifecycle_status='published')`);
}
/** One-time migration of the Founder-tested catalog into published Admin revisions.
 * Only promote unchanged drafts created by the previous importer. Never overwrite author edits. */
export async function ensureAdditionAdminCatalog(db:Pick<Pool,'connect'|'query'>){
 await ensureAdditionRegionOpen(db);
 const existing=await db.query('SELECT blueprint_id,lifecycle_status FROM game_blueprints WHERE blueprint_id=ANY($1::text[])',[ADDITION_LEVELS.map(l=>l.levelId)]);
 if(existing.rows.length===ADDITION_LEVELS.length&&existing.rows.every(row=>row.lifecycle_status!=='draft'))return [] as string[];
 const client=await db.connect(),synced:string[]=[];
 try{
  await client.query('BEGIN');
  await client.query("SELECT pg_advisory_xact_lock(hashtext('addition-admin-catalog-v3'))");
  await client.query('LOCK TABLE game_level_placements IN SHARE ROW EXCLUSIVE MODE');
  await client.query(`INSERT INTO game_region_catalogs(region_id,name_vi,total_core_levels,is_active,order_index,grade_level)
   VALUES('addition_village','Làng Phép Cộng',12,true,2,1) ON CONFLICT(region_id) DO UPDATE SET is_active=true`);
  for(const level of ADDITION_LEVELS){
   const versionId=`${level.levelId}_cms_import_v3`;
   const inserted=await client.query(`INSERT INTO game_blueprints(blueprint_id,region_id,mechanic_type,lifecycle_status,active_version_id,source_type)
    VALUES($1,'addition_village',$2,'published',$3,'prebuilt_sgk') ON CONFLICT(blueprint_id) DO NOTHING RETURNING blueprint_id`,[level.levelId,level.mechanicType,versionId]);
   let provision=Boolean(inserted.rowCount);
   if(provision){
    const compiled=compileContent(level.levelId,level.mechanicType,level.gameplayData,level.questionPromptVi,level.nameVi);
    await client.query(`INSERT INTO game_blueprint_versions(version_id,blueprint_id,version_number,grade_level,cognitive_level,cognitive_label_vi,symbol,target_skill_id,topic,topic_number,name_vi,question_prompt_vi,gameplay_payload,deterministic_validation,star_thresholds,campaign_config)
     VALUES($1,$2,1,1,$3,$4,$5,$6,$7,$8,$9,$10,$11::jsonb,$12::jsonb,$13::jsonb,$14::jsonb)`,
     [versionId,level.levelId,level.cognitiveLevel,level.cognitiveLabelVi,level.symbol,level.targetSkillId,level.topic,level.topicNumber,level.nameVi,level.questionPromptVi,JSON.stringify(level.gameplayData),JSON.stringify({answers:Object.fromEntries(compiled.questions.map(q=>[q.id,q.expected])),isValid:true}),JSON.stringify(level.starThresholds),JSON.stringify(level.campaignConfig||{})]);
   }else{
    const old=await client.query(`SELECT b.lifecycle_status,b.active_version_id,b.source_type,v.gameplay_payload,v.name_vi,v.question_prompt_vi,v.campaign_config FROM game_blueprints b JOIN game_blueprint_versions v ON v.version_id=b.active_version_id WHERE b.blueprint_id=$1 FOR UPDATE OF b`,[level.levelId]);
    const row=old.rows[0];
    // JSONB key order is arbitrary: compare payload through the deterministic compiler.
    const equalPayload=row&&same(row.gameplay_payload,level.gameplayData);
    if(row?.lifecycle_status==='draft'&&row.active_version_id===versionId&&row.source_type==='prebuilt_sgk'&&equalPayload&&row.name_vi===level.nameVi&&row.question_prompt_vi===level.questionPromptVi&&same(row.campaign_config,level.campaignConfig||{})){
     await client.query("UPDATE game_blueprints SET lifecycle_status='published',updated_at=now() WHERE blueprint_id=$1",[level.levelId]);provision=true;
    }
   }
   if(!provision)continue;
   await client.query(`INSERT INTO game_level_placements(placement_id,region_id,order_index,blueprint_id,is_boss,prerequisite_placement_id)
    SELECT $1,'addition_village',CASE WHEN EXISTS(SELECT 1 FROM game_level_placements WHERE region_id='addition_village' AND order_index=$2)
     THEN COALESCE((SELECT max(order_index)+1 FROM game_level_placements WHERE region_id='addition_village'),1) ELSE $2 END,$3,$4,
     (SELECT placement_id FROM game_level_placements WHERE blueprint_id=$5 AND region_id='addition_village' LIMIT 1)
    WHERE NOT EXISTS(SELECT 1 FROM game_level_placements WHERE blueprint_id=$3 AND region_id='addition_village') ON CONFLICT(placement_id) DO NOTHING`,
    [`pl_${level.levelId}`,level.order,level.levelId,level.isBoss===true,ADDITION_LEVELS.find(l=>l.order===level.order-1)?.levelId||null]);
   await client.query(`INSERT INTO game_curriculum_nodes(node_id,region_id,grade_level,topic_number,topic_name_vi,target_skill_id,skill_name_vi,is_verified)
    SELECT $1,'addition_village',1,$2,$3,$4,'Luyện tập phép cộng trong phạm vi 20',false
    WHERE NOT EXISTS(SELECT 1 FROM game_curriculum_nodes WHERE region_id='addition_village' AND grade_level=1 AND target_skill_id=$4 AND topic_number=$2)
    ON CONFLICT(node_id) DO NOTHING`,[`curr_addition_import_${level.targetSkillId}_${level.topicNumber}`,level.topicNumber,level.topic,level.targetSkillId]);
   synced.push(level.levelId);
  }
  await client.query('COMMIT');return synced;
 }catch(error){await client.query('ROLLBACK');throw error;}finally{client.release();}
}
