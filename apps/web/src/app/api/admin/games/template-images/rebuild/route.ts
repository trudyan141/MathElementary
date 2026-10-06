import {NextRequest,NextResponse} from 'next/server';
import {getAdminSession} from '@/src/lib/admin-auth';
import {validOrigin} from '@/src/lib/access';
import {galleryStorageMode} from '@/src/lib/template-image-storage';
import {startLibraryJob} from '@/src/lib/template-gallery-library';
import {GalleryStoreError} from '@/src/lib/template-gallery-store';
export const dynamic='force-dynamic';export const runtime='nodejs';
export async function POST(request:NextRequest){
 const headers={'Cache-Control':'no-store'};
 if(!validOrigin(request))return NextResponse.json({code:'ADMIN_ACCESS_DENIED',error:'Invalid origin'},{status:403,headers});
 if(!await getAdminSession(request))return NextResponse.json({code:'ADMIN_AUTH_REQUIRED',error:'Unauthorized Admin Access'},{status:401,headers});
 if(galleryStorageMode()==='unavailable')return NextResponse.json({code:'GALLERY_STORAGE_UNAVAILABLE',error:'Kho ảnh chưa được cấu hình.'},{status:503,headers});
 let body:any;try{body=await request.json();}catch{return NextResponse.json({code:'GALLERY_JOB_INVALID',error:'JSON không hợp lệ.'},{status:400,headers});}
 const mode=body?.mode||'all';if(!['all','changed','repair','resume'].includes(mode))return NextResponse.json({code:'GALLERY_JOB_INVALID',error:'Mode không hợp lệ.'},{status:400,headers});
 if(body.failedIds!==undefined&&(!Array.isArray(body.failedIds)||body.failedIds.length>1000||body.failedIds.some((id:unknown)=>typeof id!=='string'||id.length>100)))return NextResponse.json({code:'GALLERY_JOB_INVALID',error:'Danh sách ảnh lỗi không hợp lệ.'},{status:400,headers});
 try{return NextResponse.json(await startLibraryJob(mode,body.id,body.failedIds),{status:202,headers});}
 catch(error){return NextResponse.json({code:error instanceof GalleryStoreError?error.code:'GALLERY_JOB_CREATE_FAILED',error:error instanceof GalleryStoreError?error.message:'Không tạo được job ảnh.'},{status:503,headers});}
}
