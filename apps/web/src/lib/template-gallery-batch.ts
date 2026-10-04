import {GAME_TEMPLATES} from './game-builder';
import {CONTENT_RUNTIME_REVISION} from '../../../../packages/shared-types/src/content-runtime';
import {TemplateThumbnailClient} from './template-thumbnail-client';

export type BatchJob={batchId:string;visualRevision:string;runtimeRevision:string;pending:string[];total:number};
type Update={images:Record<string,string>;active?:string;text:string;tone:'ready'|'error';running:boolean;confirmed:boolean;serverStored?:{visualRevision:string;completed:number;total:number}};
const listeners=new Set<(update:Update)=>void>();
let worker:TemplateThumbnailClient|undefined,host:HTMLDivElement|undefined,jobId='',epoch=0;
let latest:Update={images:{},text:'',tone:'ready',running:false,confirmed:false};
let monitor:ReturnType<typeof setTimeout>|undefined,checking=false,statusFailures=0;
function emit(update:Partial<Update>){latest={...latest,...update};for(const listener of listeners)listener(latest);}
function stop(){worker?.destroy();worker=undefined;host?.remove();host=undefined;clearTimeout(monitor);}
export function subscribeGalleryBatch(listener:(update:Update)=>void){listeners.add(listener);if(jobId)listener(latest);return()=>{listeners.delete(listener);};}
export function galleryBatchRunning(){return latest.running;}
async function serverStatus(batchId?:string){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),8000);
 try{const response=await fetch('/api/admin/games/template-images/rebuild/status'+(batchId?'?batchId='+encodeURIComponent(batchId):''),{credentials:'include',cache:'no-store',signal:controller.signal});const result=await response.json();if(!response.ok)throw Error(result.error||'Chưa xác nhận được trạng thái batch.');return result;}
 finally{clearTimeout(timer);}
}
function confirmed(batchId:string,total:number){
 stop();try{sessionStorage.setItem('gallery-confirmed-batch',batchId);}catch{/* Notifications still work without browser storage. */}
 emit({running:false,active:undefined,confirmed:true,tone:'ready',text:`Server xác nhận: đã tạo lại ảnh cho ${total}/${total} game.`});
}
async function verify(job:BatchJob,current:number){
 if(current!==epoch||checking)return;checking=true;clearTimeout(monitor);
 try{
  const result=await serverStatus(job.batchId);if(current!==epoch)return;statusFailures=0;
  if(result.status==='completed'&&result.batchId===job.batchId&&result.completed===result.total&&result.total===job.total){emit({serverStored:{visualRevision:job.visualRevision,completed:result.completed,total:result.total}});confirmed(job.batchId,result.total);return;}
  if(result.status==='superseded'||result.status==='idle')throw Error('Batch đã được thay thế. Hãy mở lại thư viện để lấy trạng thái mới.');
  emit({serverStored:{visualRevision:job.visualRevision,completed:result.completed,total:result.total},text:`Server đã lưu ${result.completed}/${result.total} ảnh; batch đang tiếp tục.`});
 }catch(error){if(current!==epoch)return;statusFailures++;if(statusFailures>=3){stop();emit({running:false,tone:'error',text:error instanceof Error?error.message:'Chưa xác nhận được batch hoàn tất.'});return;}}
 finally{checking=false;}
 if(current===epoch&&latest.running)monitor=setTimeout(()=>void verify(job,current),5000);
}
/** Restore durable progress and deliver a server-confirmed completion after reload. */
export async function discoverGalleryBatch(){
 if(worker||latest.running)return;
 try{
  const result=await serverStatus();if(worker||latest.running)return;
  if(result.status==='running')resumeGalleryBatch(result as BatchJob);
  else if(result.status==='completed'){
   let seen=false;try{seen=sessionStorage.getItem('gallery-confirmed-batch')===result.batchId;}catch{}
   if(!seen){jobId=result.batchId;confirmed(result.batchId,result.total);}
  }
 }catch{/* No automatic success message when the server cannot confirm completion. */}
}

/** The backend owns the durable job; this tab is its single hidden Canvas worker. */
export function resumeGalleryBatch(job:BatchJob){
 if(jobId===job.batchId&&worker)return;
 if(job.runtimeRevision!==CONTENT_RUNTIME_REVISION)throw Error('Runtime Admin đang mở đã cũ so với backend. Reload Admin rồi tiếp tục batch; đây không phải lỗi R2.');
 if(typeof job.visualRevision!=='string'||!/^[a-f0-9]{24}$/.test(job.visualRevision)||!Array.isArray(job.pending))throw Error('Backend trả metadata batch chưa hợp lệ.');
 stop();const current=++epoch;jobId=job.batchId;statusFailures=0;
 const pending=GAME_TEMPLATES.filter(t=>job.pending.includes(t.id));
 let completed=job.total-pending.length,failed=false,firstReady=true;
 latest={images:{},text:`Đang tạo lại ảnh: ${completed}/${job.total}.`,tone:'ready',running:true,confirmed:false};emit({active:undefined});
 if(!pending.length){void verify(job,current);return;}
 host=document.createElement('div');host.setAttribute('aria-hidden','true');document.body.append(host);
 worker=new TemplateThumbnailClient(host,async(id,image,evidence)=>{
  if(current!==epoch)return;
  if(evidence.visualRevision!==job.visualRevision){failed=true;stop();emit({running:false,active:undefined,text:`Canvas Game có revision ${evidence.visualRevision}, batch dùng ${job.visualRevision}. Batch đã dừng để tránh lưu ảnh sai phiên bản; ${completed} ảnh đã lưu được giữ nguyên. Đồng bộ Game/Admin rồi tạo lại batch.`,tone:'error'});return;}
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
  try{
   const response=await fetch('/api/admin/games/template-images',{method:'POST',credentials:'include',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,image,...evidence,batchId:job.batchId}),signal:controller.signal});
   const result=await response.json();if(!response.ok)throw Error(result.error||'Chưa lưu được ảnh batch.');
   if(current!==epoch)return;completed++;
   emit({images:{...latest.images,[id]:result.src},text:`Đã tạo và lưu ${completed}/${job.total} ảnh.`,tone:'ready'});
   if(completed===job.total){stop();emit({active:undefined,text:'Đã gửi đủ ảnh. Đang chờ server kiểm tra toàn bộ file…'});void verify(job,current);}
  }catch(error){if(current!==epoch)return;failed=true;stop();emit({running:false,active:undefined,tone:'error',text:error instanceof Error?error.message:'Chưa lưu được ảnh batch. Mở lại thư viện để tiếp tục.'});}
  finally{clearTimeout(timer);}
 },id=>{
  failed=true;stop();emit({running:false,active:undefined,tone:'error',text:'Chưa chụp được mẫu '+id+'. Batch còn thiếu ảnh; mở lại thư viện để tiếp tục.'});
 },()=>{
  if(firstReady){firstReady=false;return;}
  failed=true;stop();emit({running:false,active:undefined,tone:'error',text:'Source Game đã đổi trong lúc chụp. Hãy đồng bộ rồi tạo lại batch.'});
 },(text,tone)=>{if(current===epoch&&!failed){if(tone==='error'){failed=true;stop();emit({running:false,tone:'error',text});}else emit({text:`Batch ${completed}/${job.total} · ${text}`,tone:'ready'});}},active=>{if(current===epoch)emit({active});},true);
 worker.setVisible(pending);
 monitor=setTimeout(()=>void verify(job,current),5000);
}

export async function rebuildGalleryBatch(){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
 try{
  const response=await fetch('/api/admin/games/template-images/rebuild',{method:'POST',credentials:'include',signal:controller.signal});
  const result=await response.json();if(!response.ok)throw Error(result.error||'Chưa tạo được batch ảnh.');
  resumeGalleryBatch(result as BatchJob);
 }finally{clearTimeout(timer);}
}
