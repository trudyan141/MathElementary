import { createHash,randomUUID } from 'node:crypto';
import { pool } from './pool';
import { MAX_DOCUMENT_BYTES,readDocument,uploadUrl,validateBytes } from './document-storage';
export const sha256=(bytes:Uint8Array)=>createHash('sha256').update(bytes).digest('hex');
export const DOCUMENT_TYPES:Record<string,string>={'application/pdf':'pdf','image/png':'png','image/jpeg':'jpg','application/vnd.openxmlformats-officedocument.wordprocessingml.document':'docx'};
export async function createUpload(userId:string,b:any){
 if(!pool)throw Error('DATABASE_UNAVAILABLE');if(!Object.hasOwn(DOCUMENT_TYPES,b.type)||typeof b.filename!=='string'||!b.filename.length||b.filename.length>200||!Number.isInteger(b.size)||b.size<1||b.size>MAX_DOCUMENT_BYTES||!/^[a-f0-9]{64}$/.test(b.sha256))throw Error('INVALID_UPLOAD');
 const jobId='job_'+randomUUID(),key=`phase2/${jobId}/source.${DOCUMENT_TYPES[b.type]}`;
 const url=await uploadUrl(key,b.type);const c=await pool.connect();try{await c.query('BEGIN');await c.query(`INSERT INTO admin_ingestion_jobs(job_id,user_id,original_filename,file_type,status,source_r2_key,cleanup_status,source_sha256,source_size,upload_expires_at) VALUES($1,$2,$3,$4,'uploading',$5,'retained',$6,$7,now()+interval '5 minutes')`,[jobId,userId,b.filename,b.type,key,b.sha256,b.size]);await c.query(`INSERT INTO admin_source_objects(object_key,job_id,kind,sha256) VALUES($1,$2,'source',$3)`,[key,jobId,b.sha256]);await c.query('COMMIT');return {jobId,uploadUrl:url,expiresIn:300};}catch(e){await c.query('ROLLBACK');throw e;}finally{c.release();}
}
export async function confirmUpload(userId:string,jobId:string,model?:string){
 if(!pool)throw Error('DATABASE_UNAVAILABLE');const c=await pool.connect();try{await c.query('BEGIN');const r=await c.query('SELECT * FROM admin_ingestion_jobs WHERE job_id=$1 AND user_id=$2 FOR UPDATE',[jobId,userId]);const job=r.rows[0];if(!job)throw Error('UPLOAD_UNAVAILABLE');if(job.status!=='uploading'){await c.query('COMMIT');return {jobId,status:job.status};}
 const source=await readDocument(job.source_r2_key);validateBytes(source.bytes,job.file_type);if(source.bytes.length!==job.source_size||sha256(source.bytes)!==job.source_sha256)throw Error('UPLOAD_CHECKSUM_MISMATCH');
 await c.query(`UPDATE admin_ingestion_jobs SET status='queued',updated_at=now() WHERE job_id=$1`,[jobId]);await c.query(`INSERT INTO admin_job_outbox(task_id,task_type,payload,idempotency_key) VALUES($1,'ocr',$2,$3) ON CONFLICT(idempotency_key) DO NOTHING`,[randomUUID(),JSON.stringify({jobId,...(model?{model}:{})}),'ocr:'+jobId]);await c.query('COMMIT');return {jobId,status:'queued'};
 }catch(e){await c.query('ROLLBACK');throw e;}finally{c.release();}
}
