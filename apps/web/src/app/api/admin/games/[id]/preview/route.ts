import {validatePublishedBossPreview} from '../../../../../../../../../packages/shared-types/src/boss-preview';
import { NextRequest,NextResponse } from 'next/server';
import { randomUUID } from 'node:crypto';
import { getAdminSession,adminDenied,recordAdminAudit } from '@/src/lib/admin-auth';
import { validOrigin } from '@/src/lib/access';
import { pool } from '@/src/lib/pool';
import { loadVersion,compileVersion,contentHash,scoreContent,CONTENT_RUNTIME_REVISION } from '@/src/lib/content';
import { issuePreviewTicket,verifyPreviewTicket } from '@/src/lib/admin-preview-token';
import { configuredOrigins } from '@/src/lib/origin-policy';
export const dynamic='force-dynamic';
export async function POST(request:NextRequest,{params}:{params:{id:string}}){
 if(!validOrigin(request))return NextResponse.json({error:'Invalid origin'},{status:403});
 const s=await getAdminSession(request);if(!s||!pool)return NextResponse.json({error:'Unauthorized'},{status:401});
 const b=await request.json().catch(()=>null);if(!b||!['start','accept'].includes(b.action)||typeof b.versionId!=='string')return NextResponse.json({error:'Invalid preview action'},{status:400});
 const denied=await adminDenied(s,b.action==='start'?'read':'author');if(denied)return denied;
 if(b.action==='start'){try{const row=await loadVersion(pool,b.versionId);if(row.blueprint_id!==params.id)throw Error('Version mismatch');const compiled=compileVersion(row),hash=contentHash(row),sessionId=randomUUID(),gameOrigin=configuredOrigins()[0];if(!/^https?:\/\//.test(gameOrigin))throw Error('Configure GAME_ORIGIN');const previewToken=issuePreviewTicket({sessionId,userId:s.userId,sessionHash:s.sessionHash,versionId:b.versionId,contentHash:hash,runtimeRevision:CONTENT_RUNTIME_REVISION,expiresAt:Date.now()+30*60_000});let authoringReviewPool:any[]|undefined;
 if(['shape_city','measurement_mountain','time_castle'].includes(row.region_id)&&row.lifecycle_status==='draft'&&compiled.blueprint.gameplayData.bossSelection==='published_region'){
  const sources=await pool.query(`SELECT v.*,b.mechanic_type,b.region_id,b.source_type,b.lifecycle_status,p.order_index FROM game_blueprints b JOIN game_blueprint_versions v ON v.version_id=b.active_version_id JOIN game_level_placements p ON p.blueprint_id=b.blueprint_id AND p.region_id=b.region_id WHERE b.region_id=$1 AND v.grade_level=$2 AND b.lifecycle_status IN ('draft','published') AND p.is_boss=false ORDER BY p.order_index`,[row.region_id,row.grade_level]);
  const eligible=sources.rows.flatMap(source=>{try{const child=compileVersion(source),profiles=compiled.blueprint.gameplayData.bossSourceProfiles;return child.questions.length===1&&(!Array.isArray(profiles)||profiles.includes(child.blueprint.gameplayData.profile))?[{...child.blueprint,order:source.order_index,isBoss:false,status:source.lifecycle_status}]:[];}catch{return [];}});
  if(eligible.filter(child=>child.status==='published').length<10)authoringReviewPool=eligible;
 }
 return NextResponse.json({sessionId,previewToken,versionId:b.versionId,contentHash:hash,runtimeRevision:CONTENT_RUNTIME_REVISION,blueprint:compiled.blueprint,gameOrigin,authoringReviewPool,authoringReviewOnly:Boolean(authoringReviewPool)},{headers:{'Cache-Control':'no-store'}});}catch(e){return NextResponse.json({error:(e as Error).message},{status:409});}}
 const c=await pool.connect();try{
  await c.query('BEGIN');const row=await loadVersion(c,b?.versionId);if(row.blueprint_id!==params.id)throw Error('Version mismatch');
  const compiled=compileVersion(row),hash=contentHash(row);
  if(b.action==='accept'){
   const ticket=verifyPreviewTicket(b.previewToken);
   if(ticket.sessionId!==b.sessionId||ticket.userId!==s.userId||ticket.sessionHash!==s.sessionHash||ticket.versionId!==b.versionId||ticket.contentHash!==hash||ticket.runtimeRevision!==CONTENT_RUNTIME_REVISION||b.runtimeRevision!==CONTENT_RUNTIME_REVISION)throw Error('Preview expired or version changed');
   if(compiled.blueprint.mechanicType==='review_manifest'&&compiled.blueprint.gameplayData.bossSelection==='published_region'){
    await validatePublishedBossPreview(compiled.blueprint,b.bossRounds,b.answers,async versionId=>{
     const source=await c.query(`SELECT v.*,b.mechanic_type,b.region_id,b.source_type,b.lifecycle_status
       FROM game_blueprint_versions v JOIN game_blueprints b ON b.blueprint_id=v.blueprint_id
       WHERE v.version_id=$1 AND b.active_version_id=v.version_id AND b.lifecycle_status='published'
       AND EXISTS(SELECT 1 FROM game_level_placements p WHERE p.blueprint_id=b.blueprint_id AND p.region_id=b.region_id AND p.is_boss=false)`,[versionId]);
     if(!source.rowCount)throw Error('Game nguồn đã thay đổi hoặc chưa xuất bản. Hãy chơi thử boss lại.');
     return compileVersion(source.rows[0]).blueprint;
    });
   }else if(!scoreContent(compiled,b.answers))throw Error('Preview response chưa đúng');
   await c.query(`INSERT INTO admin_preview_sessions(session_id,user_id,session_hash,version_id,content_hash,runtime_revision,expires_at,accepted_at) VALUES($1,$2,$3,$4,$5,$6,$7,now()) ON CONFLICT(session_id) DO UPDATE SET accepted_at=now()`,[ticket.sessionId,s.userId,s.sessionHash,b.versionId,hash,CONTENT_RUNTIME_REVISION,new Date(ticket.expiresAt).toISOString()]);await c.query('COMMIT');await recordAdminAudit(s.userId,'ACCEPT_PREVIEW','game_version',b.versionId,{hash,runtime:CONTENT_RUNTIME_REVISION});return NextResponse.json({success:true});
  }
 }catch(e){await c.query('ROLLBACK');return NextResponse.json({error:(e as Error).message},{status:409});}finally{c.release();}
}
