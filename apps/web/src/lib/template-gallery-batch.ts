import {GAME_TEMPLATES} from './game-builder';
import {CONTENT_RUNTIME_REVISION} from '../../../../packages/shared-types/src/content-runtime';
import {TemplateThumbnailClient,type ThumbnailFailure} from './template-thumbnail-client';
import {galleryError,galleryResponseError,galleryCaughtError} from './template-gallery-error';

export type BatchJob={batchId:string;visualRevision:string;runtimeRevision:string;pending:string[];total:number;completed?:number;failed?:string[];blueprints?:Record<string,string>;fingerprints:Record<string,string>;pointerVersions:Record<string,string|null>;repair?:boolean;pointerVersion?:string|null};
type Update={images:Record<string,string>;cards?:Record<string,import('./template-gallery-client').GalleryCardInfo>;counts?:{available:number;fresh:number;stale:number;missing:number;total:number};active?:string;text:string;tone:'ready'|'error';running:boolean;confirmed:boolean;repair?:boolean;serverStored?:{visualRevision:string;completed:number;total:number}};
const listeners=new Set<(update:Update)=>void>();
let worker:TemplateThumbnailClient|undefined,host:HTMLDivElement|undefined,epoch=0,jobId='',monitor:ReturnType<typeof setTimeout>|undefined;
let latest:Update={images:{},text:'',tone:'ready',running:false,confirmed:false};
const emit=(update:Partial<Update>)=>{latest={...latest,...update};for(const listener of listeners)listener(latest);};
function stop(){worker?.destroy();worker=undefined;host?.remove();host=undefined;clearTimeout(monitor);}
export function subscribeGalleryBatch(listener:(update:Update)=>void){listeners.add(listener);if(jobId||latest.running)listener(latest);return()=>{listeners.delete(listener);};}
export const galleryBatchRunning=()=>latest.running;
async function jsonRequest(url:string,body?:unknown){
 // R2 upload and server file verification share the index's bounded 30s budget.
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),30000);
 try{const response=await fetch(url,{credentials:'include',cache:'no-store',...(body!==undefined?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{}),signal:controller.signal});
  const result=await response.json();if(!response.ok)throw Object.assign(Error(galleryResponseError(result,response.status,'Job ảnh',typeof (body as {id?:unknown})?.id==='string'?(body as {id:string}).id:undefined)),{code:result.code});return result;
 }catch(error){throw Object.assign(Error(controller.signal.aborted?galleryError('GALLERY_REQUEST_TIMEOUT','Yêu cầu quá30 giây.','Job ảnh'):galleryCaughtError(error,'GALLERY_REQUEST_FAILED','Job ảnh')),{code:(error as {code?:string})?.code});}finally{clearTimeout(timer);}
}
const serverStatus=(id?:string)=>jsonRequest('/api/admin/games/template-images/rebuild/status'+(id?'?batchId='+encodeURIComponent(id):''));
async function verify(job:BatchJob,current:number){
 if(current!==epoch||!latest.running)return;
 try{const result=await serverStatus(job.batchId);if(current!==epoch||!latest.running)return;
  if(result.status==='completed'&&result.storageConfirmed&&result.completed===result.total){stop();try{sessionStorage.setItem('gallery-confirmed-batch',job.batchId);}catch{}emit({running:false,active:undefined,confirmed:true,tone:'ready',text:`Server xác nhận: đã lưu ${result.completed}/${result.total} ảnh của job.`,serverStored:{visualRevision:result.visualRevision,completed:result.completed,total:result.total}});}
  else if(result.status==='partial'){stop();emit({running:false,active:undefined,confirmed:true,tone:'error',text:`Server xác nhận: đã lưu ${result.completed}/${result.total} ảnh. Lỗi riêng: ${(result.failed||[]).join(', ')}. Sửa từng card hoặc Tiếp tục ảnh thiếu.`});}
  else if(result.changed?.length)throw Error('GALLERY_REVISION_MISMATCH: Mẫu đổi giữa job: '+result.changed.join(', ')+'. Bấm Tiếp tục ảnh thiếu để lấy fingerprint mới.');
  else if((result.status==='running'||result.status==='verifying'))monitor=setTimeout(()=>void verify(job,current),5000);
  else throw Error('GALLERY_JOB_SUPERSEDED: Job đã được thay thế; ảnh đã lưu được giữ.');
 }catch(error){if(current!==epoch)return;stop();emit({running:false,active:undefined,tone:'error',text:galleryCaughtError(error,'GALLERY_STATUS_FAILED','Kiểm trạng thái job')});}
}
export async function discoverGalleryBatch(){
 if(latest.running)return;
 try{const result=await serverStatus();if(latest.running)return;
  if(result.status==='running'&&!result.changed?.length){const job=await jsonRequest('/api/admin/games/template-images/rebuild',{mode:'resume'});if(!latest.running)resumeGalleryBatch(job);}
  else if(result.status==='completed'&&result.storageConfirmed){let seen=false;try{seen=sessionStorage.getItem('gallery-confirmed-batch')===result.batchId;}catch{}if(!seen){try{sessionStorage.setItem('gallery-confirmed-batch',result.batchId);}catch{}jobId=result.batchId;emit({text:`Server xác nhận: đã lưu ${result.completed}/${result.total} ảnh của job.`,confirmed:true});}}
 }catch{/* Keep saved images available; never create a new job from discovery. */}
}
export function resumeGalleryBatch(job:BatchJob,repairId?:string,recoveries=0){
 if(job.runtimeRevision!==CONTENT_RUNTIME_REVISION)throw Error(galleryError('GALLERY_RUNTIME_MISMATCH','Reload Admin để nhận runtime backend.','Khởi động job'));
 stop();const current=++epoch;jobId=job.batchId;
 const queue=GAME_TEMPLATES.filter(t=>job.pending.includes(t.id));let index=0,firstReady=true;const attempts=new Map<string,number>();
 latest={images:{},active:repairId||queue[0]?.id,text:'Đang chuẩn bị chụp phần ảnh được yêu cầu…',tone:'ready',running:true,confirmed:false,repair:!!repairId};emit({});
 if(!queue.length){void verify(job,current);return;}
 host=document.createElement('div');host.setAttribute('aria-hidden','true');document.body.append(host);
 const recoverRevision=async(id:string)=>{
  stop();emit({active:id,text:`Mẫu ${id} · Phiên bản đổi; đang kết nối lại và tiếp tục phần chưa lưu…`,tone:'ready'});
  try{const resumed=await jsonRequest('/api/admin/games/template-images/rebuild',repairId?{mode:'repair',id:repairId}:{mode:'resume'});if(current===epoch)resumeGalleryBatch(resumed,repairId,recoveries+1);}
  catch(error){if(current===epoch)emit({running:false,active:undefined,tone:'error',text:galleryCaughtError(error,'GALLERY_RESUME_FAILED','Kết nối lại job',id)});}
 };
 const advance=()=>{index++;if(index<queue.length){emit({active:queue[index].id});worker?.setVisible([queue[index]]);}else{stop();emit({active:undefined,text:'Đang chờ server xác nhận kết quả job…'});void verify(job,current);}};
 worker=new TemplateThumbnailClient(host,async(id,image,evidence)=>{
  if(current!==epoch)return;
  if(evidence.visualRevision!==job.visualRevision){if(recoveries<1){await recoverRevision(id);return;}stop();emit({running:false,active:undefined,tone:'error',text:galleryError('GALLERY_REVISION_MISMATCH',`Canvas ${evidence.visualRevision}, backend ${job.visualRevision}. Đồng bộ triển khai; giữ ảnh cũ.`,'Kiểm phiên bản',id)});return;}
  try{emit({active:id,text:`Mẫu ${id} · Đang lưu và xác nhận trên server…`});
   const result=await jsonRequest('/api/admin/games/template-images',{id,image,...evidence,fingerprint:job.fingerprints[id],pointerVersion:job.pointerVersions[id],...(repairId?{repair:true}:{batchId:job.batchId})});
   if(current!==epoch)return;emit({images:{...latest.images,[id]:result.src},cards:{...latest.cards,[id]:result.card},counts:result.counts,text:`Server đã lưu ảnh mẫu ${id}.`,tone:'ready'});
   if(repairId){stop();emit({running:false,active:undefined,confirmed:true,text:`Server đã lưu ảnh mới cho mẫu ${id}; các card khác được giữ nguyên.`});}else advance();
  }catch(error){if(current!==epoch)return;if((error as {code?:string})?.code==='GALLERY_REVISION_MISMATCH'&&recoveries<1){await recoverRevision(id);return;}stop();emit({running:false,active:undefined,tone:'error',text:galleryCaughtError(error,'GALLERY_UPLOAD_FAILED','Lưu ảnh trên server',id)});}
 },(id,error:ThumbnailFailure)=>{
  if(current!==epoch)return;
  const count=(attempts.get(id)||0)+1;attempts.set(id,count);
  emit({text:galleryError(error.code,error.message,error.stage,id),tone:'error'});
  if(!repairId&&count<2){worker?.retryOne(id);return;}
  if(repairId){stop();emit({running:false,active:undefined});return;}
  worker?.setVisible([]);
  void jsonRequest('/api/admin/games/template-images/rebuild/status',{batchId:job.batchId,id,error}).then(()=>{if(current===epoch)advance();}).catch(cause=>{if(current!==epoch)return;stop();emit({running:false,active:undefined,tone:'error',text:galleryCaughtError(cause,'GALLERY_FAILURE_SAVE_FAILED','Lưu lỗi mẫu',id)});});
 },()=>{if(current!==epoch)return;if(firstReady){firstReady=false;return;}stop();emit({running:false,active:undefined,tone:'error',text:galleryError('GALLERY_REVISION_MISMATCH','Source Game đổi giữa lúc chụp; giữ tiến độ và ảnh cũ.','Khởi động Game')});},
 (text,tone)=>{if(current!==epoch)return;if(tone==='error'){stop();emit({running:false,active:undefined,text,tone:'error'});}else emit({text:`Mẫu ${repairId||queue[index]?.id} · ${text}`,tone:'ready'});},active=>{if(current===epoch)emit({active:repairId||active||queue[index]?.id});},true,job.blueprints);
 worker.setVisible([queue[0]]);
}
async function start(mode:'all'|'changed'|'repair'|'resume',id?:string,failedIds?:string[]){
 if(latest.running&&mode!=='repair')throw Error('Một job đang chạy. Đợi nó kết thúc hoặc sửa riêng một card.');
 if(latest.running&&latest.repair)throw Error('Đang sửa riêng một card. Đợi ảnh này xong.');
 ++epoch;stop();emit({running:true,confirmed:false,repair:mode==='repair',active:id,text:'Đang lấy danh sách target từ server…'});const current=epoch;
 try{const job=await jsonRequest('/api/admin/games/template-images/rebuild',{mode,id,failedIds});if(current===epoch)resumeGalleryBatch(job,mode==='repair'?id:undefined);}
 catch(error){if(current!==epoch)return;emit({running:false,active:undefined,tone:'error',text:galleryCaughtError(error,'GALLERY_JOB_CREATE_FAILED','Chuẩn bị job',id)});throw error;}
}
export const rebuildGalleryBatch=()=>start('all');
export const syncChangedGallery=(failedIds:string[]=[])=>start('changed',undefined,failedIds);
export const repairGalleryImage=(id:string)=>start('repair',id);
export const continueGalleryBatch=()=>start('resume');
