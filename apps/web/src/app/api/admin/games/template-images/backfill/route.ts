import {NextRequest,NextResponse} from 'next/server';
import {getAdminSession} from '@/src/lib/admin-auth';
import {validOrigin} from '@/src/lib/access';
import {importLegacyGallery} from '@/src/lib/template-gallery-library';
import {GalleryStoreError} from '@/src/lib/template-gallery-store';
export const dynamic='force-dynamic';export const runtime='nodejs';
/** Optional operator dry-run before first index load; never captures or deletes images. */
export async function POST(request:NextRequest){
 const headers={'Cache-Control':'no-store'};
 if(!validOrigin(request))return NextResponse.json({code:'ADMIN_ACCESS_DENIED',error:'Invalid origin'},{status:403,headers});
 if(!await getAdminSession(request))return NextResponse.json({code:'ADMIN_AUTH_REQUIRED',error:'Unauthorized Admin Access'},{status:401,headers});
 let body:any;try{body=await request.json();}catch{return NextResponse.json({code:'GALLERY_BACKFILL_INVALID',error:'JSON không hợp lệ.'},{status:400,headers});}
 if(!['dry-run','apply'].includes(body?.mode))return NextResponse.json({code:'GALLERY_BACKFILL_INVALID',error:'Chọn dry-run hoặc apply.'},{status:400,headers});
 try{return NextResponse.json(await importLegacyGallery(body.mode==='dry-run',true),{headers});}
 catch(error){return NextResponse.json({code:error instanceof GalleryStoreError?error.code:'GALLERY_BACKFILL_FAILED',error:error instanceof GalleryStoreError?error.message:'Không nhận diện được ảnh legacy; giữ nguyên toàn bộ file.'},{status:503,headers});}
}
