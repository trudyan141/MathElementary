import {CONTENT_RUNTIME_REVISION} from '../../../../packages/shared-types/src/content-runtime';
import {GAME_TEMPLATES} from './game-builder';
import {templateBlueprint,type GameTemplate} from './game-template-presentation';
import {galleryBatchRunning,rebuildGalleryBatch,repairGalleryImage,continueGalleryBatch,resumeGalleryBatch,subscribeGalleryBatch} from './template-gallery-batch';

const endpoint='/api/admin/games/template-images';
type Tone='loading'|'ready'|'error';
export type GalleryStorageInfo={mode:'r2'|'local'|'unavailable';location:string;available:number;total:number;visualRevision:string};

/** A card is an image consumer. Only an explicit card repair or explicit/resumable full batch can create a Canvas. */
export class TemplateGalleryClient{
 private controller=new AbortController();private destroyed=false;private handlingBatch=false;private unsubscribe:()=>void;
 private storage?:GalleryStorageInfo;private started=false;
 constructor(_host:HTMLElement,private image:(id:string,source:string)=>void,private failure:(id:string)=>void,private reset:()=>void,private status:(text:string,tone:Tone)=>void,private progress:(id?:string)=>void,private storageInfo:(info:GalleryStorageInfo)=>void=()=>{}){
  this.unsubscribe=subscribeGalleryBatch(update=>{
   if(this.destroyed)return;this.handlingBatch=update.running;
   for(const [id,source] of Object.entries(update.images))this.image(id,source);
   if(this.storage&&update.serverStored?.visualRevision===this.storage.visualRevision){
    this.storage={...this.storage,available:Math.max(this.storage.available,update.serverStored.completed)};this.storageInfo(this.storage);
   }
   this.status(update.text,update.tone);this.progress(update.active);
   if(update.confirmed&&this.started)void this.load(!update.repair);
  });
  this.started=true;void this.load();
 }
 private async load(autoResume=true){
  this.controller.abort();const controller=this.controller=new AbortController();this.status('Đang tải WebP đã lưu từ backend…','loading');const timer=setTimeout(()=>controller.abort(),8000);
  try{
   const response=await fetch(endpoint,{credentials:'include',cache:'no-store',signal:controller.signal});
   if(!response.ok)throw Error('Không đọc được kho ảnh. Chưa thể tải WebP đã lưu; modal không tự chụp lại.');
   const result=await response.json();if(this.destroyed||controller!==this.controller)return;
   if(result.runtimeRevision!==CONTENT_RUNTIME_REVISION||typeof result.visualRevision!=='string'||!/^[a-f0-9]{24}$/.test(result.visualRevision))throw Error('Web và backend chưa cùng runtime. Hãy reload Admin.');
   let available=0;
   for(const template of GAME_TEMPLATES){
    const source=result.images?.[template.id];
    if(result.blueprints?.[template.id]===JSON.stringify(templateBlueprint(template))&&typeof source==='string'&&/^\/api\/admin\/games\/template-images\?revision=[a-f0-9]{24}&key=[a-f0-9]{64}\.webp&generation=(?:auto|[a-f0-9-]{36})$/.test(source)){
     this.image(template.id,source);available++;
    }else this.failure(template.id);
   }
   this.storage={mode:result.storage,location:result.storageInfo?.location||'Kho lưu chưa khả dụng',available,total:GAME_TEMPLATES.length,visualRevision:result.visualRevision};
   this.storageInfo(this.storage);
   if(autoResume&&!galleryBatchRunning()&&result.batch?.pending?.length){this.handlingBatch=true;resumeGalleryBatch(result.batch);return;}
   if(!galleryBatchRunning())this.status(available===GAME_TEMPLATES.length?'Đã tải đủ WebP từ kho lưu; không dựng Canvas.':`Kho có ${available}/${GAME_TEMPLATES.length} ảnh đúng phiên bản. Bấm Thử lại ảnh trên card để bổ sung riêng hoặc tiếp tục batch còn thiếu.`,available===GAME_TEMPLATES.length?'ready':'error');
  }catch(error){if(this.destroyed||controller!==this.controller)return;this.status(error instanceof Error?error.message:'Chưa đọc được WebP đã lưu.','error');}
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
 imageFailed(id:string){this.failure(id);this.status('Không tải được một file WebP đã lưu. Modal không dựng Canvas thay thế; bấm Thử lại ảnh trên card để chụp riêng mẫu này.','error');}
 destroy(){this.destroyed=true;this.controller.abort();this.unsubscribe();this.progress();}
}
