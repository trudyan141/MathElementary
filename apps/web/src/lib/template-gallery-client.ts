import {CONTENT_RUNTIME_REVISION} from '../../../../packages/shared-types/src/content-runtime';
import {GAME_TEMPLATES} from './game-builder';
import {templateBlueprint,type GameTemplate} from './game-template-presentation';
import {galleryBatchRunning,rebuildGalleryBatch,repairGalleryImage,continueGalleryBatch,resumeGalleryBatch,subscribeGalleryBatch,syncChangedGallery} from './template-gallery-batch';
import {galleryError,galleryResponseError,galleryCaughtError} from './template-gallery-error';

const endpoint='/api/admin/games/template-images';
type Tone='loading'|'ready'|'error';
export type GalleryCardInfo={displaySrc?:string;backupSrc?:string;freshness:'fresh'|'stale'|'missing'|'error';reasons:string[];storedAt?:string;storedRevision?:string;storedFingerprint?:string;pointerVersion:string|null;fingerprint:string;lastError?:{code:string;message:string;stage:string}};
export type GalleryStorageInfo={mode:'r2'|'local'|'unavailable';location:string;available:number;total:number;visualRevision:string;fresh:number;stale:number;missing:number;cards:Record<string,GalleryCardInfo>};

/** A card is an image consumer. Only an explicit card repair or explicit/resumable full batch can create a Canvas. */
export class TemplateGalleryClient{
 private controller=new AbortController();private destroyed=false;private handlingBatch=false;private unsubscribe:()=>void;
 private storage?:GalleryStorageInfo;private started=false;
 constructor(_host:HTMLElement,private image:(id:string,source:string)=>void,private failure:(id:string)=>void,private reset:()=>void,private status:(text:string,tone:Tone)=>void,private progress:(id?:string)=>void,private storageInfo:(info:GalleryStorageInfo)=>void=()=>{}){
  this.unsubscribe=subscribeGalleryBatch(update=>{
   if(this.destroyed)return;this.handlingBatch=update.running;
   for(const [id,source] of Object.entries(update.images))this.image(id,source);
   if(this.storage&&update.counts){this.storage={...this.storage,...update.counts,cards:{...this.storage.cards,...update.cards}};this.storageInfo(this.storage);}
   this.status(update.text,update.tone);this.progress(update.active);
   if(update.confirmed&&this.started)void this.load(false);
  });
  this.started=true;void this.load();
 }
 private async load(autoResume=false){
  this.controller.abort();const controller=this.controller=new AbortController();this.status('Đang tải WebP đã lưu từ backend…','loading');const timer=setTimeout(()=>controller.abort(),30000);
  try{
   const response=await fetch(endpoint,{credentials:'include',cache:'no-store',signal:controller.signal});
   const result=await response.json();if(!response.ok)throw Error(galleryResponseError(result,response.status,'Đọc danh sách ảnh'));
   if(this.destroyed||controller!==this.controller)return;
   if(typeof result.visualRevision!=='string'||!/^[a-f0-9]{24}$/.test(result.visualRevision))throw Error(galleryError('GALLERY_INDEX_REVISION_MISMATCH','Web và backend chưa cùng runtime hoặc visual revision chưa hợp lệ. Hãy reload Admin.','Đọc danh sách ảnh'));
   let available=0;
   const cards:Record<string,GalleryCardInfo>=result.cards||{};
   for(const template of GAME_TEMPLATES){
    const source=cards[template.id]?.displaySrc||result.images?.[template.id];
    if(typeof source==='string'&&/^\/api\/admin\/games\/template-images\?revision=[a-f0-9]{24}&key=[a-f0-9]{64}\.webp&generation=(?:auto|[a-f0-9-]{36})$/.test(source)){
     this.image(template.id,source);available++;
    }else this.failure(template.id);
   }
   this.storage={mode:result.storage,location:result.storageInfo?.location||'Kho lưu chưa khả dụng',available,total:GAME_TEMPLATES.length,visualRevision:result.visualRevision,fresh:result.counts?.fresh||0,stale:result.counts?.stale||0,missing:result.counts?.missing??GAME_TEMPLATES.length-available,cards};
   this.storageInfo(this.storage);
   if(autoResume&&!galleryBatchRunning()&&result.batch?.status==='running'&&!result.batch.changed?.length){this.handlingBatch=true;resumeGalleryBatch(result.batch);return;}
   if(!galleryBatchRunning())this.status(result.runtimeRevision!==CONTENT_RUNTIME_REVISION?'GALLERY_RUNTIME_MISMATCH: Admin đang cũ so với backend. Ảnh đã lưu vẫn hiển thị; reload trước khi chụp.':`Kho: ${available} ảnh xem được · ${this.storage.fresh} đúng phiên bản · ${this.storage.stale} ảnh cũ · ${this.storage.missing} thiếu. ${result.unmapped?'Có ảnh legacy chưa xác định được mã mẫu; giữ nguyên trong kho.':''}`,this.storage.stale||this.storage.missing||result.runtimeRevision!==CONTENT_RUNTIME_REVISION?'error':'ready');
  }catch(error){if(this.destroyed||controller!==this.controller)return;this.status(controller.signal.aborted?galleryError('GALLERY_INDEX_TIMEOUT','Đọc danh sách ảnh quá 30 giây.','Đọc danh sách ảnh'):galleryCaughtError(error,'GALLERY_INDEX_FAILED','Đọc danh sách ảnh'),'error');}
  finally{clearTimeout(timer);}
 }
 // Keep the picker interface, but visibility/scroll must never enqueue render jobs.
 setVisible(_items:GameTemplate[]){ }
 retry(id?:string){
  if(id){this.controller.abort();this.controller=new AbortController();void repairGalleryImage(id).catch(error=>{if(!this.destroyed)this.status(error instanceof Error?error.message:'Chưa sửa được ảnh.','error');});return;}
  if(this.handlingBatch||galleryBatchRunning()){this.status('Batch đang chạy; server sẽ thông báo khi lưu đủ ảnh.','ready');return;}
  this.controller.abort();this.controller=new AbortController();this.handlingBatch=true;this.status('Backend đang tạo batch cho toàn bộ mẫu…','loading');
  void rebuildGalleryBatch().catch(error=>{if(this.destroyed)return;this.handlingBatch=false;this.status(error instanceof Error?error.message:'Chưa tạo được batch ảnh.','error');});
 }
 continueBatch(){void continueGalleryBatch().catch(error=>{if(!this.destroyed)this.status(error instanceof Error?error.message:'Chưa tiếp tục được batch.','error');});}
 refresh(){void this.load(false);}
 syncChanged(failedIds:string[]=[]){void syncChangedGallery(failedIds).catch(error=>{if(!this.destroyed)this.status(galleryCaughtError(error,'GALLERY_SYNC_FAILED','Đồng bộ phần lệch'),'error');});}
 reloadImage(id:string){const source=this.storage?.cards[id]?.displaySrc;if(source){this.image(id,source+'&retry='+Date.now());this.status(`Đang tải lại file đã lưu của mẫu ${id}; không chụp mới.`,'ready');}else void this.load(false);}
 imageFailed(id:string){this.failure(id);this.status(galleryError('GALLERY_IMAGE_LOAD_FAILED','Trình duyệt không tải/giải mã được WebP đã lưu. Sự kiện lỗi ảnh không cung cấp HTTP status; chưa thể kết luận file mất hay R2 lỗi.','Tải WebP đã lưu',id),'error');}
 destroy(){this.destroyed=true;this.controller.abort();this.unsubscribe();this.progress();}
}
