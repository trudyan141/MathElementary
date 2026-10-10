import { createHash } from 'node:crypto';
import type { PoolClient } from 'pg';
import { compileContent, CONTENT_RUNTIME_REVISION, scoreContent } from '../../../../packages/shared-types/src/content-runtime';
export { compileContent, CONTENT_RUNTIME_REVISION, scoreContent };
export {questionAccepts} from '../../../../packages/shared-types/src/content-runtime';
function stable(value:any):string{if(Array.isArray(value))return '['+value.map(stable).join(',')+']';if(value&&typeof value==='object')return '{'+Object.keys(value).sort().map(k=>JSON.stringify(k)+':'+stable(value[k])).join(',')+'}';return JSON.stringify(value);}
export function contentHash(row:Record<string,unknown>){return createHash('sha256').update(stable(row)).digest('hex');}
export async function loadVersion(c:Pick<PoolClient,'query'>,versionId:string){const r=await c.query(`SELECT v.*,b.mechanic_type,b.region_id,b.source_type,b.lifecycle_status FROM game_blueprint_versions v JOIN game_blueprints b ON b.blueprint_id=v.blueprint_id WHERE v.version_id=$1`,[versionId]);if(!r.rowCount)throw Error('Version unavailable');return r.rows[0];}
export function compileVersion(row:any){const compiled=compileContent(row.blueprint_id,row.mechanic_type,row.gameplay_payload,row.question_prompt_vi,row.name_vi);Object.assign(compiled.blueprint,{worldId:row.region_id||compiled.blueprint.worldId,gradeLevel:row.grade_level??compiled.blueprint.gradeLevel,contentVersionId:row.version_id??compiled.blueprint.contentVersionId,cognitiveLevel:row.cognitive_level,targetSkillId:row.target_skill_id,topic:row.topic,topicNumber:row.topic_number,campaignConfig:row.campaign_config||row.campaignConfig});return compiled;}
export async function requirePublishable(c:Pick<PoolClient,'query'>,versionId:string){
 const row=await loadVersion(c,versionId);compileVersion(row);
 // SGK mapping/verification is optional reference metadata, never a publication gate.
 // Mathematical compilation and exact-revision preview acceptance remain required.
 if(row.source_type==='prebuilt_sgk'||row.lifecycle_status==='published')return;
 const proof=await c.query(`SELECT 1 FROM admin_preview_sessions WHERE version_id=$1 AND content_hash=$2 AND runtime_revision=$3 AND accepted_at IS NOT NULL`,[versionId,contentHash(row),CONTENT_RUNTIME_REVISION]);
 if(!proof.rowCount)throw Error('Cần chơi thử và chấp nhận đúng phiên bản/runtime trước khi xuất bản');
}
