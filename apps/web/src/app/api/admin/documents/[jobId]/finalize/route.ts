import {NextRequest,NextResponse} from 'next/server';
import {randomUUID} from 'node:crypto';
import {getAdminSession,adminDenied} from '@/src/lib/admin-auth';
import {pool} from '@/src/lib/pool';
import {validOrigin} from '@/src/lib/access';
import {requirePublishable} from '@/src/lib/content';
export const dynamic='force-dynamic';
export async function POST(request:NextRequest,{params}:{params:{jobId:string}}){
 if(!validOrigin(request))return NextResponse.json({error:'Invalid origin'},{status:403});const s=await getAdminSession(request);if(!s||!pool)return NextResponse.json({error:'Unauthorized'},{status:401});const denied=await adminDenied(s,'publish');if(denied)return denied;
 const c=await pool.connect();try{await c.query('BEGIN');const jobs=await c.query('SELECT * FROM admin_ingestion_jobs WHERE job_id=$1 FOR UPDATE',[params.jobId]);const j=jobs.rows[0];if(!j)throw Error('Job unavailable');if(!['ready_for_review','finalized'].includes(j.status))throw Error('Job not ready');
 const qs=await c.query('SELECT * FROM admin_ingestion_questions WHERE job_id=$1 ORDER BY question_id FOR UPDATE',[params.jobId]);if(!qs.rowCount||qs.rows.some(q=>q.disposition==='pending'))throw Error('Tất cả câu cần được duyệt hoặc loại');
 const created:string[]=[];
 if(j.status!=='finalized')for(const q of qs.rows){if(q.disposition==='discarded')continue;if(!q.blueprint_id)throw Error('Missing reviewed revision');const game=await c.query('SELECT active_version_id FROM game_blueprints WHERE blueprint_id=$1 FOR UPDATE',[q.blueprint_id]);if(!game.rowCount)throw Error('Missing blueprint');await requirePublishable(c,game.rows[0].active_version_id);await c.query('UPDATE game_blueprints SET lifecycle_status=$2,updated_at=now() WHERE blueprint_id=$1',[q.blueprint_id,q.disposition==='approved'?'published':'hidden']);created.push(q.blueprint_id);}
 const evidence=await c.query('SELECT count(*)::int AS total,count(*) FILTER(WHERE verified_absent_at IS NULL)::int AS remaining FROM admin_source_objects WHERE job_id=$1',[params.jobId]);
 const cleanup=j.synthetic?'not_applicable':j.cleanup_status==='purged'&&evidence.rows[0].total>0&&evidence.rows[0].remaining===0?'purged':'pending';
 await c.query(`UPDATE admin_ingestion_jobs SET status='finalized',cleanup_status=$2,updated_at=now() WHERE job_id=$1`,[params.jobId,cleanup]);
 if(!j.synthetic&&cleanup!=='purged')await c.query(`INSERT INTO admin_job_outbox(task_id,task_type,payload,idempotency_key) VALUES($1,'purge',$2,$3) ON CONFLICT(idempotency_key) DO UPDATE SET status=CASE WHEN admin_job_outbox.status='failed' THEN 'queued' ELSE admin_job_outbox.status END,retry_count=CASE WHEN admin_job_outbox.status='failed' THEN 0 ELSE admin_job_outbox.retry_count END,next_attempt_at=now()`,[randomUUID(),JSON.stringify({jobId:params.jobId}),'purge:'+params.jobId]);
 await c.query(`INSERT INTO admin_audit_logs(log_id,user_id,action,target_type,target_id,details) VALUES($1,$2,'FINALIZE_DOCUMENT','ingestion_job',$3,$4)`,[randomUUID(),s.userId,params.jobId,{cleanupStatus:cleanup,blueprints:created}]);await c.query('COMMIT');return NextResponse.json({success:true,status:'finalized',cleanupStatus:cleanup,createdBlueprintsCount:created.length,blueprints:created});
 }catch(e){await c.query('ROLLBACK');return NextResponse.json({error:(e as Error).message},{status:409});}finally{c.release();}
}
