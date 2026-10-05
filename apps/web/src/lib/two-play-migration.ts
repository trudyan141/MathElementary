import {createHash,randomUUID} from 'node:crypto';
import type {Pool,PoolClient} from 'pg';
import {compileVersion,requirePublishable} from './content';
import {normalizeGameplayPolicy} from '../../../../packages/shared-types/src/gameplay-policy';

type DB=Pick<PoolClient,'query'>;
async function currentRows(db:DB){return (await db.query(`SELECT v.*,b.region_id,b.mechanic_type,b.lifecycle_status,b.source_type,
  EXISTS(SELECT 1 FROM game_level_placements p WHERE p.blueprint_id=b.blueprint_id AND p.is_boss) AS is_boss
  FROM game_blueprints b JOIN game_blueprint_versions v ON v.version_id=b.active_version_id
  WHERE b.lifecycle_status='published' AND b.region_id IN ('number_forest','addition_village') AND v.grade_level=1
  AND EXISTS(SELECT 1 FROM game_level_placements p WHERE p.blueprint_id=b.blueprint_id AND p.region_id=b.region_id)
  ORDER BY b.region_id,b.blueprint_id`)).rows;}
function inspection(rows:any[]){
 const games=rows.map(row=>({levelId:row.blueprint_id,versionId:row.version_id,regionId:row.region_id,nameVi:row.name_vi,
  isBoss:row.is_boss,plays:row.is_boss?row.campaign_config?.playsRequired??1:row.campaign_config?.playsRequired??3,
  change:!row.is_boss&&(row.campaign_config?.playsRequired??3)===3}));
 return {fingerprint:createHash('sha256').update(JSON.stringify(games)).digest('hex'),games,changes:games.filter(g=>g.change).length};
}
export async function inspectTwoPlayMigration(db:DB){return inspection(await currentRows(db));}
/** Policy-only immutable revisions; keep policy version 2 and every verified run/reward key. */
export async function applyTwoPlayMigration(db:Pool,expectedFingerprint:string){
 const client=await db.connect();try{
  await client.query('BEGIN');
  await client.query('LOCK TABLE game_blueprints,game_blueprint_versions,game_level_placements IN SHARE ROW EXCLUSIVE MODE');
  const rows=await currentRows(client),audit=inspection(rows);
  if(audit.fingerprint!==expectedFingerprint)throw Error('Catalog đã đổi. Kiểm tra lại trước khi cập nhật.');
  const updates=[] as {levelId:string;oldVersionId:string;versionId:string;regionId:string}[];
  for(const row of rows){
   if(row.is_boss||(row.campaign_config?.playsRequired??3)!==3)continue;
   const policy=normalizeGameplayPolicy({...row.campaign_config,playsRequired:2});
   const before=compileVersion(row),after=compileVersion({...row,campaign_config:policy});
   if(JSON.stringify(before.questions)!==JSON.stringify(after.questions)||JSON.stringify(before.blueprint.gameplayData)!==JSON.stringify(after.blueprint.gameplayData))throw Error('Payload/đáp án không còn parity: '+row.blueprint_id);
   const versionId=row.blueprint_id+'_two_plays_'+randomUUID();
   await client.query(`INSERT INTO game_blueprint_versions(version_id,blueprint_id,version_number,grade_level,cognitive_level,cognitive_label_vi,symbol,target_skill_id,topic,topic_number,name_vi,question_prompt_vi,gameplay_payload,deterministic_validation,star_thresholds,audio_prompt_vi,checksum,campaign_config)
    SELECT $2,blueprint_id,(SELECT max(version_number)+1 FROM game_blueprint_versions WHERE blueprint_id=$3),grade_level,cognitive_level,cognitive_label_vi,symbol,target_skill_id,topic,topic_number,name_vi,question_prompt_vi,gameplay_payload,deterministic_validation,star_thresholds,audio_prompt_vi,NULL,$4::jsonb
    FROM game_blueprint_versions WHERE version_id=$1`,[row.version_id,versionId,row.blueprint_id,JSON.stringify(policy)]);
   await requirePublishable(client,versionId);
   await client.query('UPDATE game_blueprints SET active_version_id=$2,updated_at=now() WHERE blueprint_id=$1 AND active_version_id=$3',[row.blueprint_id,versionId,row.version_id]);
   updates.push({levelId:row.blueprint_id,oldVersionId:row.version_id,versionId,regionId:row.region_id});
  }
  await client.query('COMMIT');return {updates,...inspection(await currentRows(db))};
 }catch(error){await client.query('ROLLBACK');throw error;}finally{client.release();}
}
