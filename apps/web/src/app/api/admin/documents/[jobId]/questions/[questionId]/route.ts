import {NextRequest,NextResponse} from 'next/server';
import {getAdminSession,adminDenied,recordAdminAudit} from '@/src/lib/admin-auth';
import {validOrigin} from '@/src/lib/access';
import {pool} from '@/src/lib/pool';
import {compileContent,requirePublishable,contentHash} from '@/src/lib/content';
import {createHash} from 'node:crypto';
export const dynamic='force-dynamic';
export async function PATCH(request:NextRequest,{params}:{params:{jobId:string;questionId:string}}){
 if(!validOrigin(request))return NextResponse.json({error:'Invalid origin'},{status:403});const s=await getAdminSession(request);if(!s||!pool)return NextResponse.json({error:'Unauthorized'},{status:401});
 const b=await request.json().catch(()=>null);if(!b||!['pending','approved','approved_hidden','discarded'].includes(b.disposition))return NextResponse.json({error:'Invalid disposition'},{status:400});
 const denied=await adminDenied(s,['approved','approved_hidden','discarded'].includes(b.disposition)?'publish':'author');if(denied)return denied;
 const c=await pool.connect();try{await c.query('BEGIN');const j=await c.query('SELECT status FROM admin_ingestion_jobs WHERE job_id=$1 FOR UPDATE',[params.jobId]);if(j.rows[0]?.status!=='ready_for_review')throw Error('Job not editable');
 const qs=await c.query('SELECT * FROM admin_ingestion_questions WHERE job_id=$1 AND question_id=$2 FOR UPDATE',[params.jobId,params.questionId]);const q=qs.rows[0];if(!q)throw Error('Question unavailable');
 let blueprintId=q.blueprint_id,versionId:string|undefined;
 if(b.disposition!=='discarded'){
  const sourcePayload=b.extractedPayload||q.extracted_payload;
  const payload={...sourcePayload,targetSkillId:sourcePayload.targetSkillId||'unmapped',topicNumber:sourcePayload.topicNumber??0,topic:sourcePayload.topic||''};const mechanic=b.suggestedMechanic||q.suggested_mechanic,level=b.suggestedCognitiveLevel??q.suggested_cognitive_level;
  if(![1,2,3].includes(level)||typeof payload.nenePromptVi!=='string'||payload.nenePromptVi.length>600||typeof payload.targetSkillId!=='string'||!Number.isInteger(payload.topicNumber))throw Error('Chọn mức độ và lời dẫn tối đa 600 ký tự; tham chiếu SGK nếu có phải hợp lệ');
  const compiled=compileContent('ocr',mechanic,payload.gameplayData,payload.nenePromptVi);
  if(blueprintId){const previous=await c.query('SELECT mechanic_type FROM game_blueprints WHERE blueprint_id=$1',[blueprintId]);if(previous.rows[0]?.mechanic_type!==mechanic)blueprintId=undefined;}
  if(!blueprintId)blueprintId='ocr_'+createHash('sha256').update(params.questionId+':'+mechanic).digest('hex').slice(0,24);
  let regionId=b.regionId||payload.regionId;
  if(!regionId&&payload.targetSkillId){
    const nodeRow=await c.query('SELECT region_id FROM game_curriculum_nodes WHERE target_skill_id=$1 LIMIT 1',[payload.targetSkillId]);
    if(nodeRow.rows[0]?.region_id)regionId=nodeRow.rows[0].region_id;
  }
  regionId||='number_forest';
  await c.query(`INSERT INTO game_blueprints(blueprint_id,region_id,mechanic_type,source_type) VALUES($1,$2,$3,'ocr_ingested') ON CONFLICT(blueprint_id) DO UPDATE SET region_id=$2,mechanic_type=$3`,[blueprintId,regionId,mechanic]);
  const game=await c.query('SELECT * FROM game_blueprints WHERE blueprint_id=$1 FOR UPDATE',[blueprintId]);
  if(game.rows[0].mechanic_type!==mechanic&&game.rows[0].active_version_id)throw Error('Mechanic thay đổi: cần tạo câu hỏi mới');
  const old=await c.query('SELECT * FROM game_blueprint_versions WHERE version_id=$1',[game.rows[0].active_version_id]);const v=old.rows[0];
  const nextPayload=compiled.blueprint.gameplayData;const changed=!v||contentHash(v.gameplay_payload)!==contentHash(nextPayload)||v.question_prompt_vi!==payload.nenePromptVi||v.target_skill_id!==payload.targetSkillId||v.topic_number!==payload.topicNumber||v.topic!==(payload.topic||'')||v.cognitive_level!==level||v.name_vi!==(b.rawQuestionVi||q.raw_question_vi);
  if(changed){const n=await c.query('SELECT COALESCE(max(version_number),0)+1 AS n FROM game_blueprint_versions WHERE blueprint_id=$1',[blueprintId]);versionId=blueprintId+'_v'+n.rows[0].n;
   await c.query(`INSERT INTO game_blueprint_versions(version_id,blueprint_id,version_number,cognitive_level,cognitive_label_vi,symbol,target_skill_id,topic,topic_number,name_vi,question_prompt_vi,gameplay_payload,deterministic_validation,star_thresholds) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)`,[versionId,blueprintId,n.rows[0].n,level,['','Chiếc lá','Cành cây','Ngôi sao'][level],['','leaf','branch','star'][level],payload.targetSkillId,payload.topic||'',payload.topicNumber,b.rawQuestionVi||q.raw_question_vi,payload.nenePromptVi,nextPayload,compiled.blueprint.deterministicValidation,{threeStarTimeSec:60,maxMistakesForThreeStars:0}]);
   await c.query('UPDATE game_blueprints SET active_version_id=$2,lifecycle_status=\'draft\',updated_at=now() WHERE blueprint_id=$1',[blueprintId,versionId]);
  }else versionId=v.version_id;
  if(['approved','approved_hidden'].includes(b.disposition))await requirePublishable(c,versionId!);
  await c.query('UPDATE admin_ingestion_questions SET suggested_mechanic=$2,suggested_cognitive_level=$3,extracted_payload=$4,validation_result=$5,blueprint_id=$6 WHERE question_id=$1',[params.questionId,mechanic,level,{...payload,gameplayData:nextPayload},compiled.blueprint.deterministicValidation,blueprintId]);
 }
 await c.query('UPDATE admin_ingestion_questions SET disposition=$2,raw_question_vi=$3 WHERE question_id=$1',[params.questionId,b.disposition,b.rawQuestionVi??q.raw_question_vi]);await c.query('COMMIT');await recordAdminAudit(s.userId,'REVIEW_QUESTION','ingestion_question',params.questionId,{disposition:b.disposition,versionId});return NextResponse.json({success:true,blueprintId,versionId});
 }catch(e){await c.query('ROLLBACK');return NextResponse.json({error:(e as Error).message},{status:409});}finally{c.release();}
}
