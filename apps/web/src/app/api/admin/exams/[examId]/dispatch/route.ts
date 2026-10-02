import {NextRequest,NextResponse} from 'next/server';
import {randomUUID} from 'node:crypto';
import {getAdminSession,adminDenied} from '@/src/lib/admin-auth';
import {pool} from '@/src/lib/pool';
import {validOrigin} from '@/src/lib/access';
import {contentHash,requirePublishable} from '@/src/lib/content';
export const dynamic='force-dynamic';
export async function POST(request:NextRequest,{params}:{params:{examId:string}}){
 if(!validOrigin(request))return NextResponse.json({error:'Invalid origin'},{status:403});const s=await getAdminSession(request);if(!s||!pool)return NextResponse.json({error:'Unauthorized'},{status:401});const denied=await adminDenied(s,'dispatch');if(denied)return denied;
 const b=await request.json().catch(()=>null);if(!b||!['all','selected'].includes(b.audienceType)||typeof b.dispatchKey!=='string'||!/^[a-zA-Z0-9_-]{8,100}$/.test(b.dispatchKey))return NextResponse.json({error:'Invalid audience/idempotency key'},{status:400});
 const ids=b.audienceType==='selected'?b.selectedChildIds:[];if(!Array.isArray(ids)||ids.length>500||ids.some(v=>typeof v!=='string'||v.length>200)||b.audienceType==='selected'&&!ids.length)return NextResponse.json({error:'Invalid recipients'},{status:400});const recipients=[...new Set(ids)].sort();const hash=contentHash({examId:params.examId,audience:b.audienceType,recipients});
 const c=await pool.connect();try{await c.query('BEGIN');const exams=await c.query('SELECT * FROM game_exams WHERE exam_id=$1 FOR UPDATE',[params.examId]);const e=exams.rows[0];if(!e||e.status!=='published'||!e.active_version_id)throw Error('Published exam required');
 const previous=await c.query('SELECT * FROM game_exam_dispatches WHERE dispatch_key=$1',[b.dispatchKey]);if(previous.rowCount){const d=previous.rows[0];if(d.request_hash!==hash||d.exam_version_id!==e.active_version_id)throw Error('Dispatch key conflict');const n=await c.query('SELECT count(*)::int AS n FROM game_exam_assignments WHERE dispatch_id=$1',[d.dispatch_id]);await c.query('COMMIT');return NextResponse.json({success:true,dispatchId:d.dispatch_id,assignedCount:n.rows[0].n,replayed:true});}
 const questions=await c.query('SELECT blueprint_version_id FROM game_exam_items WHERE exam_version_id=$1 ORDER BY order_index',[e.active_version_id]);if(!questions.rowCount)throw Error('Empty exam');for(const q of questions.rows)await requirePublishable(c,q.blueprint_version_id);
 const children=await c.query(`SELECT child_id FROM game_child_profiles WHERE parent_id!='usr_parent_demo' ${b.audienceType==='selected'?'AND child_id=ANY($1::text[])':''} ORDER BY child_id FOR SHARE`,b.audienceType==='selected'?[recipients]:[]);if(b.audienceType==='selected'&&children.rowCount!==recipients.length)throw Error('Recipient unavailable');
 const dispatchId='dispatch_'+randomUUID();await c.query('INSERT INTO game_exam_dispatches(dispatch_id,exam_version_id,dispatch_key,audience_type,request_hash) VALUES($1,$2,$3,$4,$5)',[dispatchId,e.active_version_id,b.dispatchKey,b.audienceType,hash]);
 for(const child of children.rows)await c.query('INSERT INTO game_exam_assignments(assignment_id,dispatch_id,child_id,exam_version_id) VALUES($1,$2,$3,$4)',[randomUUID(),dispatchId,child.child_id,e.active_version_id]);
 await c.query(`INSERT INTO admin_audit_logs(log_id,user_id,action,target_type,target_id,details) VALUES($1,$2,'DISPATCH_EXAM','exam_dispatch',$3,$4)`,[randomUUID(),s.userId,dispatchId,{audience:b.audienceType,recipients:children.rowCount}]);await c.query('COMMIT');return NextResponse.json({success:true,dispatchId,assignedCount:children.rowCount});
 }catch(e){await c.query('ROLLBACK');return NextResponse.json({error:(e as Error).message},{status:409});}finally{c.release();}
}
