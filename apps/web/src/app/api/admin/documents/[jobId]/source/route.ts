import {NextRequest,NextResponse} from 'next/server';
import {getAdminSession} from '@/src/lib/admin-auth';
import {validOrigin} from '@/src/lib/access';
import {pool} from '@/src/lib/pool';
import {readDocument} from '@/src/lib/document-storage';
export const dynamic='force-dynamic';
export async function GET(request:NextRequest,{params}:{params:{jobId:string}}){
 if(!validOrigin(request)||!await getAdminSession(request))return NextResponse.json({error:'Unauthorized'},{status:403});if(!pool)return NextResponse.json({error:'Unavailable'},{status:503});
 const r=await pool.query(`SELECT o.object_key,j.file_type FROM admin_source_objects o JOIN admin_ingestion_jobs j ON j.job_id=o.job_id WHERE o.job_id=$1 AND o.verified_absent_at IS NULL AND j.status NOT IN('finalized','cancelled') ORDER BY CASE WHEN o.kind='rendered' THEN 0 ELSE 1 END LIMIT 1`,[params.jobId]);if(!r.rowCount)return NextResponse.json({error:'Source unavailable'},{status:410});
 try{const source=await readDocument(r.rows[0].object_key);return new NextResponse(source.bytes as BodyInit,{headers:{'Content-Type':r.rows[0].object_key.endsWith('.pdf')?'application/pdf':r.rows[0].file_type,'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Content-Security-Policy':"sandbox"}});}catch{return NextResponse.json({error:'Source unavailable'},{status:503});}
}
