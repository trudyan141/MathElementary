import {randomUUID} from 'node:crypto';
import {NextRequest,NextResponse} from 'next/server';
import {galleryRevision} from '@/src/lib/template-gallery-revision';
import {getAdminSession} from '@/src/lib/admin-auth';
import {validOrigin} from '@/src/lib/access';
import {GAME_TEMPLATES} from '@/src/lib/game-builder';
import {templateBlueprint} from '@/src/lib/game-template-presentation';
import {decodeGalleryImage,galleryFiles,galleryStorageMode,galleryStorageLocation,loadGalleryImage,saveGalleryImage,readGalleryBatch,validGalleryGeneration,galleryRepairFiles,galleryRepairs,writeGalleryRepair} from '@/src/lib/template-image-storage';
import {galleryKey,galleryCatalogRevision,galleryImageUrl} from '@/src/lib/template-gallery-catalog';
import {CONTENT_RUNTIME_REVISION} from '../../../../../../../../packages/shared-types/src/content-runtime';

export const dynamic='force-dynamic';
export const runtime='nodejs';
const revision=galleryRevision;
const keyFor=galleryKey;
const headers={'Cache-Control':'no-store'};
const denied=()=>NextResponse.json({error:'Unauthorized Admin Access'},{status:401,headers});

/** Read the shared index before creating any iframe. URLs are authenticated, versioned images. */
export async function GET(request:NextRequest){
 if(!validOrigin(request))return NextResponse.json({error:'Invalid origin'},{status:403,headers});
 if(!await getAdminSession(request))return denied();
 const params=request.nextUrl.searchParams;
 if(params.has('key')){
  const key=params.get('key')||'',visual=params.get('revision')||'',generation=params.get('generation')||'auto';
  if(!/^[a-f0-9]{24}$/.test(visual)||!/^[a-f0-9]{64}\.webp$/.test(key)||!validGalleryGeneration(generation))return NextResponse.json({error:'Invalid image key'},{status:400,headers});
  try{const bytes=await loadGalleryImage(visual,key,generation);return new NextResponse(new Uint8Array(bytes),{headers:{'Content-Type':'image/webp','Cache-Control':'private, max-age=31536000, immutable','X-Content-Type-Options':'nosniff'}});}
  catch(error:any){return NextResponse.json({error:'Image unavailable'},{status:error.code==='ENOENT'||error.$metadata?.httpStatusCode===404?404:503,headers});}
 }
 const visualRevision=revision(),storage=galleryStorageMode();
 const location=galleryStorageLocation(visualRevision);
 if(storage==='unavailable')return NextResponse.json({visualRevision,runtimeRevision:CONTENT_RUNTIME_REVISION,images:{},storage,storageInfo:{location,available:0,total:GAME_TEMPLATES.length}},{headers});
 try{
  const candidate=await readGalleryBatch(visualRevision),batch=candidate?.catalogRevision===galleryCatalogRevision()?candidate:undefined;
  const repairs=await galleryRepairFiles(visualRevision,batch?.id||'auto');
  const generations=[...new Set([...(batch?[batch.id,batch.previousGeneration]:[]),'auto'])];
  const lists=await Promise.all(generations.map(g=>galleryFiles(visualRevision,g))),images:Record<string,string>={},blueprints:Record<string,string>={},pending:string[]=[];
  for(const template of GAME_TEMPLATES){
   const key=keyFor(JSON.stringify(templateBlueprint(template))),index=lists.findIndex(files=>files.has(key));
   if(repairs.has(key)){images[template.id]=galleryImageUrl(visualRevision,key,repairs.get(key)!);blueprints[template.id]=JSON.stringify(templateBlueprint(template));}
   else if(index>=0){images[template.id]=galleryImageUrl(visualRevision,key,generations[index]);blueprints[template.id]=JSON.stringify(templateBlueprint(template));}
   if(batch&&!lists[0].has(key)&&!repairs.has(key))pending.push(template.id);
  }
  return NextResponse.json({visualRevision,runtimeRevision:CONTENT_RUNTIME_REVISION,images,blueprints,storage,storageInfo:{location,available:Object.keys(images).length,total:GAME_TEMPLATES.length},batch:batch?{batchId:batch.id,visualRevision,runtimeRevision:CONTENT_RUNTIME_REVISION,pending,total:GAME_TEMPLATES.length}:undefined},{headers});
 }catch{return NextResponse.json({error:'Chưa đọc được kho ảnh dùng chung. Modal sẽ không tự chụp lại.'},{status:503,headers});}
}

/** Cache a real runtime capture; never create or publish game content. */
export async function POST(request:NextRequest){
 if(!validOrigin(request))return NextResponse.json({error:'Invalid origin'},{status:403,headers});
 if(!await getAdminSession(request))return denied();
 if(Number(request.headers.get('content-length'))>1_050_000)return NextResponse.json({error:'Image too large'},{status:413,headers});
 // Bound actual bytes too: Content-Length is optional and cannot be trusted.
 const reader=request.body?.getReader();if(!reader)return NextResponse.json({error:'Missing body'},{status:400,headers});
 let body='',size=0;const decoder=new TextDecoder();
 try{while(true){const chunk=await reader.read();if(chunk.done)break;size+=chunk.value.byteLength;if(size>1_050_000){await reader.cancel();return NextResponse.json({error:'Image too large'},{status:413,headers});}body+=decoder.decode(chunk.value,{stream:true});}body+=decoder.decode();}finally{reader.releaseLock();}
 let payload:any;try{payload=JSON.parse(body);}catch{return NextResponse.json({error:'Invalid JSON'},{status:400,headers});}
 const template=GAME_TEMPLATES.find(t=>t.id===payload?.id);
 if(!template)return NextResponse.json({error:'Unknown template'},{status:400,headers});
 const visualRevision=revision(),blueprint=JSON.stringify(templateBlueprint(template));
 if(payload.visualRevision!==visualRevision||payload.runtimeRevision!==CONTENT_RUNTIME_REVISION||payload.blueprint!==blueprint)return NextResponse.json({code:'GALLERY_REVISION_MISMATCH',error:'Ảnh/Canvas không khớp source Game hiện hành hoặc mẫu mặc định. Đây là lỗi phiên bản, không phải lỗi ghi R2.',expectedVisualRevision:visualRevision},{status:409,headers});
 let bytes:Buffer;try{bytes=decodeGalleryImage(payload.image);}catch{return NextResponse.json({error:'Expected 480×270 WebP capture'},{status:400,headers});}
 try{
  const repair=payload.repair===true;
  if(repair&&payload.batchId)return NextResponse.json({error:'Repair must target one image, not rebuild a batch.'},{status:400,headers});
  const currentBatch=repair?await readGalleryBatch(visualRevision):undefined;
  const repairBase=currentBatch?.catalogRevision===galleryCatalogRevision()?currentBatch.id:'auto';
  if(repair&&payload.repairBaseGeneration!==repairBase)return NextResponse.json({error:'Batch đã đổi. Thử lại riêng ảnh để lấy bộ ảnh hiện hành.'},{status:409,headers});
  const generation=repair?randomUUID():payload.batchId||'auto';if(!validGalleryGeneration(generation))return NextResponse.json({error:'Invalid batch'},{status:400,headers});
  if(!repair&&generation!=='auto'){const batch=await readGalleryBatch(visualRevision);if(!batch||batch.id!==generation||batch.catalogRevision!==galleryCatalogRevision())return NextResponse.json({error:'Batch đã được thay thế hoặc catalog đã đổi.'},{status:409,headers});}
  const key=keyFor(blueprint);await saveGalleryImage(visualRevision,key,bytes,generation);
  if(repair){
   const stored=await loadGalleryImage(visualRevision,key,generation);if(!stored.equals(bytes))throw Error('GALLERY_VERIFY_FAILED');
   if(revision()!==visualRevision)return NextResponse.json({error:'Source đã đổi trong lúc lưu. Hãy thử lại ảnh.'},{status:409,headers});
   const batch=await readGalleryBatch(visualRevision);
   if((batch?.catalogRevision===galleryCatalogRevision()?batch.id:'auto')!==repairBase)return NextResponse.json({error:'Batch đã đổi trong lúc lưu; ảnh cũ được giữ nguyên. Thử lại ảnh.'},{status:409,headers});
   const previous=(await galleryRepairs(visualRevision))[key];
   await writeGalleryRepair(visualRevision,key,{generation,baseGeneration:repairBase,previousGeneration:previous?.generation});
  }
  return NextResponse.json({src:galleryImageUrl(visualRevision,key,generation)},{headers});
 }
 catch{return NextResponse.json({code:'GALLERY_STORAGE_WRITE_FAILED',error:'Backend không ghi được WebP vào kho ảnh. Kiểm quyền ghi bucket/kết nối R2; các file đã lưu vẫn được giữ.'},{status:503,headers});}
}
