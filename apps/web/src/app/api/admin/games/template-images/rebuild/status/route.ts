import {NextRequest,NextResponse} from 'next/server';
import {galleryRevision} from '@/src/lib/template-gallery-revision';
import {getAdminSession} from '@/src/lib/admin-auth';
import {validOrigin} from '@/src/lib/access';
import {galleryCatalogRevision,galleryKey} from '@/src/lib/template-gallery-catalog';
import {galleryFiles,readGalleryBatch,galleryRepairFiles} from '@/src/lib/template-image-storage';
import {GAME_TEMPLATES} from '@/src/lib/game-builder';
import {templateBlueprint} from '@/src/lib/game-template-presentation';
import {CONTENT_RUNTIME_REVISION} from '../../../../../../../../../../packages/shared-types/src/content-runtime';
export const dynamic='force-dynamic';
export const runtime='nodejs';
export async function GET(request:NextRequest){
 const headers={'Cache-Control':'no-store'};
 if(!validOrigin(request))return NextResponse.json({error:'Invalid origin'},{status:403,headers});
 if(!await getAdminSession(request))return NextResponse.json({error:'Unauthorized Admin Access'},{status:401,headers});
 try{
  const visualRevision=galleryRevision(),batch=await readGalleryBatch(visualRevision),expected=request.nextUrl.searchParams.get('batchId');
  if(!batch)return NextResponse.json({status:'idle'},{headers});
  if((expected&&expected!==batch.id)||batch.catalogRevision!==galleryCatalogRevision())return NextResponse.json({status:'superseded',batchId:batch.id},{headers});
  const files=await galleryFiles(visualRevision,batch.id),repairs=await galleryRepairFiles(visualRevision,batch.id);
  const pending=GAME_TEMPLATES.filter(t=>!files.has(galleryKey(JSON.stringify(templateBlueprint(t))))&&!repairs.has(galleryKey(JSON.stringify(templateBlueprint(t))))).map(t=>t.id);
  const total=GAME_TEMPLATES.length,completed=total-pending.length;
  return NextResponse.json({batchId:batch.id,status:pending.length?'running':'completed',total,completed,pending,visualRevision,runtimeRevision:CONTENT_RUNTIME_REVISION},{headers});
 }catch{return NextResponse.json({error:'Chưa xác nhận được trạng thái lưu ảnh trên server.'},{status:503,headers});}
}
