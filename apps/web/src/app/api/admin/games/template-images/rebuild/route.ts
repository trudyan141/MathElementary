import {randomUUID} from 'node:crypto';
import {NextRequest,NextResponse} from 'next/server';
import {galleryRevision} from '@/src/lib/template-gallery-revision';
import {getAdminSession} from '@/src/lib/admin-auth';
import {validOrigin} from '@/src/lib/access';
import {galleryCatalogRevision} from '@/src/lib/template-gallery-catalog';
import {galleryStorageMode,readGalleryBatch,writeGalleryBatch} from '@/src/lib/template-image-storage';
import {GAME_TEMPLATES} from '@/src/lib/game-builder';
import {CONTENT_RUNTIME_REVISION} from '../../../../../../../../../packages/shared-types/src/content-runtime';
export const dynamic='force-dynamic';
export const runtime='nodejs';
export async function POST(request:NextRequest){
 const headers={'Cache-Control':'no-store'};
 if(!validOrigin(request))return NextResponse.json({error:'Invalid origin'},{status:403,headers});
 if(!await getAdminSession(request))return NextResponse.json({error:'Unauthorized Admin Access'},{status:401,headers});
 if(galleryStorageMode()==='unavailable')return NextResponse.json({error:'Kho R2 chưa được cấu hình để lưu batch ảnh.'},{status:503,headers});
 try{
  const visualRevision=galleryRevision(),previous=await readGalleryBatch(visualRevision),catalogRevision=galleryCatalogRevision();
  const batch={id:randomUUID(),previousGeneration:previous?.catalogRevision===catalogRevision?previous.id:'auto',catalogRevision,createdAt:new Date().toISOString()};
  await writeGalleryBatch(visualRevision,batch);
  return NextResponse.json({batchId:batch.id,visualRevision,runtimeRevision:CONTENT_RUNTIME_REVISION,pending:GAME_TEMPLATES.map(t=>t.id),total:GAME_TEMPLATES.length},{status:202,headers});
 }catch{return NextResponse.json({error:'Chưa tạo được batch ảnh. Hãy thử lại.'},{status:503,headers});}
}
