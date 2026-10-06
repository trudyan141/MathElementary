import {randomUUID} from 'node:crypto';
import {NextRequest,NextResponse} from 'next/server';
import {galleryRevision} from '@/src/lib/template-gallery-revision';
import {getAdminSession} from '@/src/lib/admin-auth';
import {validOrigin} from '@/src/lib/access';
import {GAME_TEMPLATES} from '@/src/lib/game-builder';
import {templateBlueprint} from '@/src/lib/game-template-presentation';
import {decodeGalleryImage,galleryStorageMode,galleryStorageLocation,loadGalleryImage,saveGalleryImage,validGalleryGeneration} from '@/src/lib/template-image-storage';
import {galleryKey} from '@/src/lib/template-gallery-catalog';
import {readGalleryState,GalleryStoreError} from '@/src/lib/template-gallery-store';
import {libraryIndex,jobStatus,importLegacyGallery,commitLibraryImage} from '@/src/lib/template-gallery-library';
import {templateFingerprint} from '@/src/lib/template-gallery-fingerprint';
import {CONTENT_RUNTIME_REVISION} from '../../../../../../../../packages/shared-types/src/content-runtime';

export const dynamic='force-dynamic';
export const runtime='nodejs';
const revision=galleryRevision;
const keyFor=galleryKey;
const headers={'Cache-Control':'no-store'};
const denied=()=>NextResponse.json({code:'ADMIN_AUTH_REQUIRED',error:'Unauthorized Admin Access'},{status:401,headers});

/** Read the shared index before creating any iframe. URLs are authenticated, versioned images. */
export async function GET(request:NextRequest){
 if(!validOrigin(request))return NextResponse.json({code:'ADMIN_ACCESS_DENIED',error:'Invalid origin'},{status:403,headers});
 if(!await getAdminSession(request))return denied();
 const params=request.nextUrl.searchParams;
 if(params.has('key')){
  const key=params.get('key')||'',visual=params.get('revision')||'',generation=params.get('generation')||'auto';
  if(!/^[a-f0-9]{24}$/.test(visual)||!/^[a-f0-9]{64}\.webp$/.test(key)||!validGalleryGeneration(generation))return NextResponse.json({code:'GALLERY_IMAGE_KEY_INVALID',error:'Invalid image key'},{status:400,headers});
  try{const bytes=await loadGalleryImage(visual,key,generation);return new NextResponse(new Uint8Array(bytes),{headers:{'Content-Type':'image/webp','Cache-Control':'private, max-age=31536000, immutable','X-Content-Type-Options':'nosniff'}});}
  catch(error:any){const missing=error.code==='ENOENT'||error.$metadata?.httpStatusCode===404;return NextResponse.json({code:missing?'GALLERY_IMAGE_NOT_FOUND':'GALLERY_STORAGE_READ_FAILED',error:missing?'Không tìm thấy file WebP đã lưu.':'Backend không đọc được file WebP từ kho ảnh.'},{status:missing?404:503,headers});}
 }
 const visualRevision=revision(),storage=galleryStorageMode();
 const location=galleryStorageLocation(visualRevision);
 if(storage==='unavailable')return NextResponse.json({code:'GALLERY_STORAGE_UNAVAILABLE',error:'Kho ảnh chưa khả dụng; giữ ảnh đang hiển thị.'},{status:503,headers});
 try{
  const initial=await readGalleryState();if(!initial.imported)await importLegacyGallery();
  const state=await readGalleryState(),index=libraryIndex(state),status=jobStatus(state);
  return NextResponse.json({visualRevision,runtimeRevision:CONTENT_RUNTIME_REVISION,...index,storage,
   storageInfo:{location,mode:storage,...index.counts},batch:status.status==='idle'?undefined:status},{headers});
 }catch(error){return NextResponse.json({code:error instanceof GalleryStoreError?error.code:'GALLERY_STORAGE_INDEX_FAILED',error:error instanceof GalleryStoreError?error.message:'Chưa đọc được kho ảnh dùng chung. Modal sẽ không tự chụp lại.'},{status:503,headers});}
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
 const mismatches=[...(payload.visualRevision!==visualRevision?['visualRevision']:[]),...(payload.runtimeRevision!==CONTENT_RUNTIME_REVISION?['runtimeRevision']:[]),...(payload.blueprint!==blueprint?['blueprint']:[])];
 if(mismatches.length){
  const safeRevision=(value:unknown)=>typeof value==='string'&&/^[a-f0-9]{24}$/.test(value)?value:'không hợp lệ';
  const details=[...(mismatches.includes('visualRevision')?[`Game ${safeRevision(payload.visualRevision)}, backend ${visualRevision}`]:[]),...(mismatches.includes('runtimeRevision')?['Runtime Game/Admin khác backend']:[]),...(mismatches.includes('blueprint')?['Cấu hình mẫu chụp khác mặc định backend']:[])];
  return NextResponse.json({code:'GALLERY_REVISION_MISMATCH',id:template.id,mismatches,error:`Mẫu ${template.id}: ${details.join('; ')}. Giữ ảnh cũ và tiến độ; cập nhật Game/Admin rồi bấm Tiếp tục ảnh thiếu, không cần tạo lại toàn bộ.`,expectedVisualRevision:visualRevision},{status:409,headers});
 }
 let bytes:Buffer;try{bytes=decodeGalleryImage(payload.image);}catch{return NextResponse.json({error:'Expected 480×270 WebP capture'},{status:400,headers});}
 try{
  const repair=payload.repair===true;
  if(repair&&payload.batchId)return NextResponse.json({code:'GALLERY_JOB_INVALID',error:'Repair must target one image.'},{status:400,headers});
  if(!repair&&typeof payload.batchId!=='string')return NextResponse.json({code:'GALLERY_JOB_REQUIRED',error:'Ảnh batch phải có job ID.'},{status:400,headers});
  const fingerprint=templateFingerprint(template);
  if(payload.fingerprint!==fingerprint.value)return NextResponse.json({code:'GALLERY_REVISION_MISMATCH',error:'Fingerprint mẫu đã đổi; cập nhật danh sách trước khi chụp.'},{status:409,headers});
  const state=await readGalleryState();
  if(!repair&&(!state.job||state.job.id!==payload.batchId||!state.job.targets[template.id]))return NextResponse.json({code:'GALLERY_JOB_SUPERSEDED',error:'Job đã được thay thế hoặc mẫu không nằm trong job.'},{status:409,headers});
  const generation=randomUUID(),key=keyFor(blueprint);
  await saveGalleryImage(visualRevision,key,bytes,generation);
  const stored=await loadGalleryImage(visualRevision,key,generation);if(!stored.equals(bytes))throw Error('GALLERY_VERIFY_FAILED');
  if(revision()!==visualRevision)return NextResponse.json({code:'GALLERY_REVISION_MISMATCH',error:'Source đã đổi trong lúc lưu. Ảnh cũ được giữ nguyên.'},{status:409,headers});
  const result=await commitLibraryImage(template.id,{revision:visualRevision,key,generation,storedAt:new Date().toISOString(),blueprint,runtimeRevision:CONTENT_RUNTIME_REVISION,fingerprint,verified:true},repair?undefined:payload.batchId,payload.pointerVersion);
  return NextResponse.json(result,{headers});
 }
 catch(error){return NextResponse.json({code:error instanceof GalleryStoreError?error.code:'GALLERY_STORAGE_WRITE_FAILED',error:error instanceof GalleryStoreError?error.message:'Backend không ghi/xác nhận được WebP vào kho ảnh. Ảnh cũ được giữ nguyên.'},{status:error instanceof GalleryStoreError&&!['GALLERY_SCHEMA_REQUIRED','GALLERY_DATABASE_REQUIRED'].includes(error.code)?409:503,headers});}
}
