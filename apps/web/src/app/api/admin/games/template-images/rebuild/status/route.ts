import {NextRequest,NextResponse} from 'next/server';
import {getAdminSession} from '@/src/lib/admin-auth';
import {validOrigin} from '@/src/lib/access';
import {readGalleryState,GalleryStoreError} from '@/src/lib/template-gallery-store';
import {jobStatus,confirmedJobStatus,failLibraryTarget} from '@/src/lib/template-gallery-library';
export const dynamic='force-dynamic';export const runtime='nodejs';
const headers={'Cache-Control':'no-store'};
export async function GET(request:NextRequest){
 if(!validOrigin(request))return NextResponse.json({code:'ADMIN_ACCESS_DENIED',error:'Invalid origin'},{status:403,headers});
 if(!await getAdminSession(request))return NextResponse.json({code:'ADMIN_AUTH_REQUIRED',error:'Unauthorized Admin Access'},{status:401,headers});
 try{return NextResponse.json(await confirmedJobStatus(request.nextUrl.searchParams.get('batchId')||undefined),{headers});}
 catch(error){return NextResponse.json({code:error instanceof GalleryStoreError?error.code:'GALLERY_JOB_STATUS_FAILED',error:error instanceof GalleryStoreError?error.message:'Chưa kiểm được trạng thái job.'},{status:503,headers});}
}
export async function POST(request:NextRequest){
 if(!validOrigin(request))return NextResponse.json({code:'ADMIN_ACCESS_DENIED',error:'Invalid origin'},{status:403,headers});
 if(!await getAdminSession(request))return NextResponse.json({code:'ADMIN_AUTH_REQUIRED',error:'Unauthorized Admin Access'},{status:401,headers});
 try{const body=await request.json();if(typeof body.batchId!=='string'||typeof body.id!=='string'||typeof body.error?.code!=='string'||typeof body.error?.message!=='string'||typeof body.error?.stage!=='string')return NextResponse.json({code:'GALLERY_FAILURE_INVALID',error:'Thông tin lỗi không hợp lệ.'},{status:400,headers});
  await failLibraryTarget(body.batchId,body.id,body.error);return NextResponse.json(jobStatus(await readGalleryState(),body.batchId),{headers});
 }catch{return NextResponse.json({code:'GALLERY_FAILURE_SAVE_FAILED',error:'Không lưu được trạng thái lỗi; giữ job để thử lại.'},{status:503,headers});}
}
