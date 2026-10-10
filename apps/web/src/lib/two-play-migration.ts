import {randomUUID} from 'node:crypto';
import {isDeepStrictEqual} from 'node:util';
import type {Pool,PoolClient} from 'pg';
import {compileVersion,contentHash} from './content';
import {publishedGameplayPolicy} from '../../../../packages/shared-types/src/gameplay-policy';

type DB=Pick<PoolClient,'query'>;
async function currentRows(db:DB){return (await db.query(`SELECT v.*,b.region_id,b.mechanic_type,b.lifecycle_status,b.source_type,
  (b.mechanic_type='boss_review' OR (v.campaign_config->'boss' IS NOT NULL AND v.campaign_config->'boss'<>'null'::jsonb)
    OR EXISTS(SELECT 1 FROM game_level_placements p WHERE p.blueprint_id=b.blueprint_id AND p.is_boss)) AS is_boss
  FROM game_blueprints b JOIN game_blueprint_versions v ON v.version_id=b.active_version_id
  WHERE b.lifecycle_status='published' AND v.grade_level=1
  AND EXISTS(SELECT 1 FROM game_level_placements p WHERE p.blueprint_id=b.blueprint_id AND p.region_id=b.region_id)
  ORDER BY b.region_id,b.blueprint_id`)).rows;}

function plays(row:any){return row.campaign_config?.playsRequired??(row.is_boss?1:3);}
function needsChange(row:any){return !row.is_boss&&plays(row)!==2;}
/** Inherit publication only for this server-built policy edit of an active, published station. */
function twoPlayPolicy(row:any){
 if(row.lifecycle_status!=='published'||row.grade_level!==1||!needsChange(row))throw Error('Không phải trạm thường đã xuất bản cần đổi lượt.');
 const raw=row.campaign_config;
 if(raw!==null&&raw!==undefined&&(typeof raw!=='object'||Array.isArray(raw)))throw Error('Cấu hình lượt chơi không hợp lệ.');
 if(!Number.isInteger(plays(row))||plays(row)<1||plays(row)>10)throw Error('Số lượt hiện hành không hợp lệ.');
 if(raw?.version!==undefined&&raw.version!==2)throw Error('Policy version khác 2; cần đối chiếu ledger trước khi chuyển.');
 // Materialize legacy defaults, retaining every existing field, including future extensions.
 const before=publishedGameplayPolicy(raw),policy={...before,...raw,playsRequired:2};
 const {playsRequired:oldPlays,...oldPolicy}=before;
 const {playsRequired:newPlays,...newPolicy}=publishedGameplayPolicy(policy);
 if(!isDeepStrictEqual(oldPolicy,newPolicy))throw Error('Cấu hình ngoài số lượt bị thay đổi.');
 const previous=compileVersion(row),next=compileVersion({...row,campaign_config:policy});
 const {campaignConfig:oldCampaign,...oldBlueprint}=previous.blueprint;
 const {campaignConfig:newCampaign,...newBlueprint}=next.blueprint;
 if(!isDeepStrictEqual(previous.questions,next.questions)||!isDeepStrictEqual(oldBlueprint,newBlueprint))throw Error('Đề bài/đáp án không còn parity.');
 return policy;
}
function inspection(rows:any[]){
 const games=rows.map(row=>{
  let blocker:string|undefined;
  if(needsChange(row))try{twoPlayPolicy(row);}catch(error){blocker=(error as Error).message;}
  return {levelId:row.blueprint_id,versionId:row.version_id,regionId:row.region_id,nameVi:row.name_vi,
   isBoss:Boolean(row.is_boss),plays:plays(row),change:needsChange(row),...(blocker?{blocker}:{})};
 });
 return {fingerprint:contentHash({rows}),games,changes:games.filter(g=>g.change).length,blockers:games.filter(g=>g.blocker).length};
}
export async function inspectTwoPlayMigration(db:DB){return inspection(await currentRows(db));}
/** No new lesson is approved here: clone only the active published lesson and its policy. */
export async function applyTwoPlayMigration(db:Pool,expectedFingerprint:string){
 const client=await db.connect();try{
  await client.query('BEGIN');
  await client.query('LOCK TABLE game_blueprints,game_blueprint_versions,game_level_placements IN SHARE ROW EXCLUSIVE MODE');
  const rows=await currentRows(client),audit=inspection(rows);
  if(audit.fingerprint!==expectedFingerprint)throw Error('Catalog đã đổi. Bấm Kiểm tra lại trước khi cập nhật.');
  const blocked=audit.games.filter(g=>g.blocker);
  if(blocked.length)throw Error('Chưa đổi trạm nào. '+blocked.map(g=>`${g.levelId} (${g.versionId}): ${g.blocker}`).join('; '));
  const updates=[] as {levelId:string;oldVersionId:string;versionId:string;regionId:string}[];
  for(const row of rows){
   if(!needsChange(row))continue;
   const policy=twoPlayPolicy(row),versionId=row.blueprint_id+'_two_plays_'+randomUUID();
   // SELECT the immutable source; the request cannot supply curriculum, payload or rewards.
   await client.query(`INSERT INTO game_blueprint_versions(version_id,blueprint_id,version_number,grade_level,cognitive_level,cognitive_label_vi,symbol,target_skill_id,topic,topic_number,name_vi,question_prompt_vi,gameplay_payload,deterministic_validation,star_thresholds,audio_prompt_vi,checksum,campaign_config)
    SELECT $2,blueprint_id,(SELECT max(version_number)+1 FROM game_blueprint_versions WHERE blueprint_id=$3),grade_level,cognitive_level,cognitive_label_vi,symbol,target_skill_id,topic,topic_number,name_vi,question_prompt_vi,gameplay_payload,deterministic_validation,star_thresholds,audio_prompt_vi,NULL,$4::jsonb
    FROM game_blueprint_versions WHERE version_id=$1`,[row.version_id,versionId,row.blueprint_id,JSON.stringify(policy)]);
   const changed=await client.query('UPDATE game_blueprints SET active_version_id=$2,updated_at=now() WHERE blueprint_id=$1 AND active_version_id=$3',[row.blueprint_id,versionId,row.version_id]);
   if(changed.rowCount!==1)throw Error('Revision đã đổi: '+row.blueprint_id+'. Bấm Kiểm tra lại.');
   updates.push({levelId:row.blueprint_id,oldVersionId:row.version_id,versionId,regionId:row.region_id});
  }
  // Confirm inside the transaction, avoiding a post-commit read failure reported as rollback.
  const result={updates,...inspection(await currentRows(client))};
  await client.query('COMMIT');return result;
 }catch(error){await client.query('ROLLBACK');throw error;}finally{client.release();}
}
