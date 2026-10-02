import {NextRequest,NextResponse} from 'next/server';
import {parentFor,validOrigin} from '@/src/lib/access';
import {examRun,ExamAccessError,validExamId} from '@/src/lib/exam-store';
export const dynamic='force-dynamic';
async function handle(request:NextRequest,assignmentId:string){
 if(!validOrigin(request))return NextResponse.json({error:'Invalid origin'},{status:403});
 try{const parent=await parentFor(request);if(!parent)return NextResponse.json({error:'Unauthorized'},{status:401});
 const body=request.method==='GET'?{action:'read',childId:request.nextUrl.searchParams.get('childId')}:await request.json();
 if(!validExamId(body.childId)||!validExamId(assignmentId)||!['read','start','answer'].includes(body.action))throw new ExamAccessError(400,'Invalid request');
 return NextResponse.json(await examRun(parent,body.childId,assignmentId,body),{headers:{'Cache-Control':'private, no-store'}});
 }catch(e){return NextResponse.json({error:e instanceof ExamAccessError?e.message:'Exam run unavailable'},{status:e instanceof ExamAccessError?e.status:503});}
}
export const GET=(r:NextRequest,{params}:{params:{assignmentId:string}})=>handle(r,params.assignmentId);
export const POST=GET;
