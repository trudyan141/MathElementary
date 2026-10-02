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
 if(b.action==='start'){try{const row=await loadVersion(pool,b.versionId);if(row.blueprint_id!==params.id)throw Error('Version mismatch');const compiled=compileVersion(row),hash=contentHash(row),sessionId=randomUUID(),gameOrigin=configuredOrigins()[0];if(!/^https?:\/\//.test(gameOrigin))throw Error('Configure GAME_ORIGIN');const previewToken=issuePreviewTicket({sessionId,userId:s.userId,sessionHash:s.sessionHash,versionId:b.versionId,contentHash:hash,runtimeRevision:CONTENT_RUNTIME_REVISION,expiresAt:Date.now()+30*60_000});return NextResponse.json({sessionId,previewToken,versionId:b.versionId,contentHash:hash,runtimeRevision:CONTENT_RUNTIME_REVISION,blueprint:compiled.blueprint,gameOrigin},{headers:{'Cache-Control':'no-store'}});}catch(e){return NextResponse.json({error:(e as Error).message},{status:409});}}
 const c=await pool.connect();try{
  await c.query('BEGIN');const row=await loadVersion(c,b?.versionId);if(row.blueprint_id!==params.id)throw Error('Version mismatch');
  const compiled=compileVersion(row),hash=contentHash(row);
  if(b.action==='accept'){
   const ticket=verifyPreviewTicket(b.previewToken);
   if(ticket.sessionId!==b.sessionId||ticket.userId!==s.userId||ticket.sessionHash!==s.sessionHash||ticket.versionId!==b.versionId||ticket.contentHash!==hash||ticket.runtimeRevision!==CONTENT_RUNTIME_REVISION||b.runtimeRevision!==CONTENT_RUNTIME_REVISION)throw Error('Preview expired or version changed');
   if(!scoreContent(compiled,b.answers))throw Error('Preview response chưa đúng');
   await c.query(`INSERT INTO admin_preview_sessions(session_id,user_id,session_hash,version_id,content_hash,runtime_revision,expires_at,accepted_at) VALUES($1,$2,$3,$4,$5,$6,$7,now()) ON CONFLICT(session_id) DO UPDATE SET accepted_at=now()`,[ticket.sessionId,s.userId,s.sessionHash,b.versionId,hash,CONTENT_RUNTIME_REVISION,new Date(ticket.expiresAt).toISOString()]);await c.query('COMMIT');await recordAdminAudit(s.userId,'ACCEPT_PREVIEW','game_version',b.versionId,{hash,runtime:CONTENT_RUNTIME_REVISION});return NextResponse.json({success:true});
  }
 }catch(e){await c.query('ROLLBACK');return NextResponse.json({error:(e as Error).message},{status:409});}finally{c.release();}
}
