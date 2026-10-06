import {CONTENT_RUNTIME_REVISION} from '../../../../packages/shared-types/src/content-runtime';
import {templateBlueprint,type GameTemplate} from './game-template-presentation';
import {galleryError,galleryResponseError,galleryCaughtError} from './template-gallery-error';

type Session={sessionId:string;gameOrigin:string;runtimeRevision:string};
type Entry={key:string;image:string;updatedAt:number};
export type ThumbnailEvidence={visualRevision:string;runtimeRevision:string;blueprint:string};
export type ThumbnailFailure={code:string;message:string;stage:string};
const memory=new Map<string,string>();
// Retain the decoded DOM image, not just its encoded bytes, across virtual card remounts.
const decoded=new Map<string,HTMLImageElement>();
export function cachedThumbnail(source:string,alt:string,slot=''){
 const key=slot+'|'+source;let img=decoded.get(key);
 if(!img){img=new Image(480,270);img.src=source;img.decoding='async';img.loading='eager';img.className='size-full object-contain';decoded.set(key,img);while(decoded.size>80)decoded.delete(decoded.keys().next().value!);}
 else{decoded.delete(key);decoded.set(key,img);}
 img.alt=alt;return img;
}

let database:Promise<IDBDatabase|undefined>|undefined;
const validImage=(image:unknown):image is string=>typeof image==='string'&&image.length<1_000_000&&/^data:image\/(?:webp|png);base64,[A-Za-z0-9+/=]+$/.test(image);
function db(){
 return database??=new Promise(resolve=>{try{const request=indexedDB.open('math-admin-template-images',1),timer=setTimeout(()=>resolve(undefined),1200);
  request.onupgradeneeded=()=>request.result.createObjectStore('images',{keyPath:'key'});
  request.onsuccess=()=>{clearTimeout(timer);resolve(request.result);};request.onerror=request.onblocked=()=>{clearTimeout(timer);resolve(undefined);};
 }catch{resolve(undefined);}});
}
async function read(key:string){
 if(memory.has(key))return memory.get(key);
 const database=await db();if(!database)return;
 return new Promise<string|undefined>(resolve=>{try{const request=database.transaction('images').objectStore('images').get(key),timer=setTimeout(()=>resolve(undefined),1000);
  request.onsuccess=()=>{clearTimeout(timer);const image=validImage(request.result?.image)?request.result.image:undefined;if(image){memory.set(key,image);while(memory.size>80)memory.delete(memory.keys().next().value!);}resolve(image);};request.onerror=()=>{clearTimeout(timer);resolve(undefined);};
 }catch{resolve(undefined);}});
}
async function write(entry:Entry){
 memory.set(entry.key,entry.image);while(memory.size>80)memory.delete(memory.keys().next().value!);
 const database=await db();if(!database)return;
 try{const transaction=database.transaction('images','readwrite'),store=transaction.objectStore('images');store.put(entry);const request=store.getAll();request.onsuccess=()=>{const entries=(request.result as Entry[]).sort((a,b)=>b.updatedAt-a.updatedAt);for(const old of entries.slice(80))store.delete(old.key);};transaction.onerror=()=>{};}catch{/* Quota/private browsing falls back to memory. */}
}

/** One read-only renderer, visible jobs only, bounded persisted images and explicit cancellation. */
export class TemplateThumbnailClient{
 private frame?:HTMLIFrameElement;private session?:Session;private prefix='';private ready=false;private destroyed=false;
 private visible:GameTemplate[]=[];private images=new Set<string>();private failed=new Set<string>();
 private current?:{id:string;token:string;key:string;blueprint:string;visualRevision:string;generation:number};private generation=0;private serial=0;
 private idle?:number;private timer?:ReturnType<typeof setTimeout>;private ping?:ReturnType<typeof setInterval>;private controller?:AbortController;
 constructor(private host:HTMLElement,private image:(id:string,image:string,evidence:ThumbnailEvidence)=>void|Promise<void>,private failure:(id:string,error:ThumbnailFailure)=>void,private reset:()=>void,private status:(text:string,tone:'loading'|'ready'|'error')=>void,private progress:(id?:string)=>void,private fresh=false,private blueprints?:Record<string,string>){
  window.addEventListener('message',this.receive);document.addEventListener('visibilitychange',this.visibility);void this.connect();
 }
 setVisible(items:GameTemplate[]){this.visible=items;this.schedule();}
 retryOne(id:string){this.failed.delete(id);this.images.delete(id);this.schedule();}
 retry(){this.failed.clear();this.reset();this.images.clear();this.stopCurrent();if(!this.session)void this.connect();else this.mountFrame();}
 private async connect(){
  this.controller?.abort();const controller=this.controller=new AbortController();this.status('Đang kết nối bộ tạo ảnh game…','loading');
  const deadline=setTimeout(()=>controller.abort(),10000);
  try{const response=await fetch('/api/admin/games/preview-config',{credentials:'include',cache:'no-store',signal:controller.signal});const session=await response.json().catch(()=>({}));if(!response.ok)throw Error(galleryResponseError(session,response.status,'Kết nối Game'));
   if(this.destroyed||controller.signal.aborted)return;if(session.runtimeRevision!==CONTENT_RUNTIME_REVISION)throw Error(galleryError('PREVIEW_RUNTIME_MISMATCH','Admin và Game chưa cùng phiên bản.','Kết nối Game'));
   const url=new URL(session.gameOrigin);if(!/^https?:$/.test(url.protocol)||url.origin!==session.gameOrigin||typeof session.sessionId!=='string')throw Error(galleryError('PREVIEW_CONFIG_INVALID','Địa chỉ Game chưa hợp lệ.','Kết nối Game'));
   this.session=session;this.mountFrame();
  }catch(error){if(this.destroyed||this.controller!==controller)return;this.status(controller.signal.aborted?galleryError('PREVIEW_CONNECT_TIMEOUT','Kết nối quá 10 giây.','Kết nối Game'):galleryCaughtError(error,'PREVIEW_CONNECT_FAILED','Kết nối Game'),'error');}finally{clearTimeout(deadline);}
 }
 private mountFrame(){
  if(!this.session||this.destroyed)return;this.status('Đang kết nối Game để chụp ảnh mẫu…','loading');this.ready=false;this.stopCurrent();this.frame?.remove();clearInterval(this.ping);
  const frame=document.createElement('iframe');frame.title='Tạo ảnh mẫu mini game';frame.tabIndex=-1;frame.setAttribute('aria-hidden','true');
  Object.assign(frame.style,{position:'fixed',left:'-10000px',top:'0',width:'1920px',height:'1080px',border:'0',pointerEvents:'none'});
  frame.src=this.session.gameOrigin+'/preview.html?gallery='+Date.now()+'#'+new URLSearchParams({origin:location.origin,session:this.session.sessionId});this.frame=frame;this.host.append(frame);
  this.ping=setInterval(()=>this.send({type:'PREVIEW_PING'}),1000);
  this.timer=setTimeout(()=>{if(!this.ready){clearInterval(this.ping);this.frame?.remove();this.status(galleryError('PREVIEW_READY_TIMEOUT','Game chưa trả PREVIEW_READY sau 12 giây.','Kết nối Game'),'error');}},12000);
 }
 private send(message:Record<string,unknown>){if(this.session)this.frame?.contentWindow?.postMessage({...message,sessionId:this.session.sessionId},this.session.gameOrigin);}
 private receive=(event:MessageEvent)=>{
  const message=event.data;if(this.destroyed||!this.session||event.source!==this.frame?.contentWindow||event.origin!==this.session.gameOrigin||message?.sessionId!==this.session.sessionId)return;
  if(message.runtimeRevision!==CONTENT_RUNTIME_REVISION){this.ready=false;this.stopCurrent();clearInterval(this.ping);this.frame?.remove();this.status(galleryError('PREVIEW_RUNTIME_MISMATCH','Admin và Game chưa cùng phiên bản. Hãy đồng bộ bản triển khai.','Kết nối Game'),'error');return;}
  if(message.type==='PREVIEW_READY'){
   if(typeof message.visualRevision!=='string'||!/^[a-f0-9]{24}$/.test(message.visualRevision)){this.ready=false;this.stopCurrent();clearInterval(this.ping);this.frame?.remove();this.status(galleryError('PREVIEW_REVISION_INVALID','Game chưa trả visual revision hợp lệ.','Kết nối Game'),'error');return;}
   const prefix=this.session.gameOrigin+'|'+CONTENT_RUNTIME_REVISION+'|'+message.visualRevision;
   if(prefix!==this.prefix){this.stopCurrent();this.prefix=prefix;this.images.clear();this.failed.clear();this.reset();}
   this.ready=true;clearTimeout(this.timer);clearInterval(this.ping);this.status('Ảnh mẫu được tải lần lượt theo vùng bạn đang xem.','ready');this.schedule();return;
  }
  const job=this.current;if(!job||message.versionId!==job.token)return;
  if(message.type==='PREVIEW_STAGE'){this.status(message.stage==='rendering'?'Đang chụp ảnh game mẫu…':'Đang tải hình và font của game mẫu…','ready');return;}
  if(message.type==='PREVIEW_THUMBNAIL'&&message.width===480&&message.height===270&&validImage(message.image)){
   if(message.visualRevision!==job.visualRevision){this.failed.add(job.id);this.failure(job.id,{code:'GALLERY_REVISION_MISMATCH',message:`Game đổi phiên bản trong lúc chụp: bắt đầu ${job.visualRevision}, nhận ${String(message.visualRevision).slice(0,24)}. Tiếp tục ảnh thiếu sau khi Game cập nhật xong.`,stage:'Nhận ảnh Canvas'});this.mountFrame();return;}
   clearTimeout(this.timer);void this.deliver(job,message.image,true);
  }else if(message.type==='PREVIEW_ERROR'){
   this.failed.add(job.id);this.failure(job.id,{code:typeof message.code==='string'?message.code:'PREVIEW_ERROR',message:typeof message.error==='string'?message.error:'Game không trả chi tiết lỗi.',stage:'Dựng/chụp ảnh Game'});this.mountFrame();
  }else if(message.type==='PREVIEW_THUMBNAIL'){
   this.failed.add(job.id);this.failure(job.id,{code:'THUMBNAIL_RESPONSE_INVALID',message:'Ảnh trả về không đúng định dạng hoặc kích thước 480×270.',stage:'Nhận ảnh Canvas'});this.mountFrame();
  }
 };
 private schedule(){
  if(this.destroyed||this.current||!this.ready||document.hidden||this.idle!==undefined)return;
  if(typeof window.requestIdleCallback==='function')this.idle=window.requestIdleCallback(()=>{this.idle=undefined;void this.run();},{timeout:450});
  else this.idle=window.setTimeout(()=>{this.idle=undefined;void this.run();},150);
 }
 private async run(){
  if(this.destroyed||!this.ready||document.hidden||this.current)return;
  const next=this.visible.find(t=>!this.images.has(t.id)&&!this.failed.has(t.id));if(!next)return;
  let blueprint:ReturnType<typeof templateBlueprint>;try{blueprint=this.blueprints?JSON.parse(this.blueprints[next.id]):templateBlueprint(next);if(!blueprint||blueprint.levelId!=='template-'+next.id)throw Error('Invalid job blueprint');}catch{this.failed.add(next.id);this.failure(next.id,{code:'THUMBNAIL_BLUEPRINT_FAILED',message:'Không tạo được blueprint mặc định của mẫu.',stage:'Chuẩn bị cấu hình'});this.schedule();return;}
  const job={id:next.id,token:'thumb-'+Date.now()+'-'+(++this.serial),key:this.prefix+'|'+JSON.stringify(blueprint),blueprint:JSON.stringify(blueprint),visualRevision:this.prefix.split('|')[2],generation:this.generation};this.current=job;this.progress(job.id);
  const cached=this.fresh?undefined:await read(job.key);if(this.destroyed||this.current!==job||job.generation!==this.generation)return;
  if(cached){await this.deliver(job,cached,false);return;}
  if(!this.visible.some(t=>t.id===job.id)||document.hidden){this.current=undefined;this.progress();this.schedule();return;}
  this.send({type:'PREVIEW_START',runtimeRevision:CONTENT_RUNTIME_REVISION,versionId:job.token,heroId:'chibi_bo_superman',staticPreview:true,thumbnail:true,blueprint});
  this.timer=setTimeout(()=>{if(this.current!==job)return;this.failed.add(job.id);this.failure(job.id,{code:'THUMBNAIL_CAPTURE_TIMEOUT',message:'Game chưa trả ảnh sau 25 giây.',stage:'Dựng/chụp ảnh Game'});this.mountFrame();},25000);
 }
 private async deliver(job:NonNullable<TemplateThumbnailClient['current']>,source:string,persist:boolean){
  const img=cachedThumbnail(source,'',job.id);
  let deadline:ReturnType<typeof setTimeout>|undefined,decodeTimedOut=false;
  try{await Promise.race([img.decode(),new Promise((_,reject)=>{deadline=setTimeout(()=>{decodeTimedOut=true;reject(Error('Image decode timeout'));},4000);})]);}
  catch{if(this.current===job&&!this.destroyed){this.failed.add(job.id);this.current=undefined;this.progress();this.failure(job.id,{code:decodeTimedOut?'THUMBNAIL_DECODE_TIMEOUT':'THUMBNAIL_DECODE_FAILED',message:decodeTimedOut?'Giải mã ảnh quá 4 giây.':'Trình duyệt không giải mã được ảnh Canvas trả về.',stage:'Giải mã ảnh'});this.schedule();}return;}
  finally{clearTimeout(deadline);}
  if(this.destroyed||this.current!==job||job.generation!==this.generation)return;
  this.progress();this.images.add(job.id);
  try{await this.image(job.id,source,{visualRevision:job.visualRevision,runtimeRevision:CONTENT_RUNTIME_REVISION,blueprint:job.blueprint});}
  finally{if(this.current===job)this.current=undefined;}
  if(persist)void write({key:job.key,image:source,updatedAt:Date.now()});this.schedule();
 }
 private stopCurrent(){this.generation++;clearTimeout(this.timer);this.send({type:'PREVIEW_STOP'});this.current=undefined;this.progress();}
 private visibility=()=>{if(document.hidden)this.stopCurrent();else this.schedule();};
 destroy(){
  if(this.destroyed)return;this.destroyed=true;this.controller?.abort();this.stopCurrent();clearInterval(this.ping);
  if(this.idle!==undefined){if(typeof window.cancelIdleCallback==='function')window.cancelIdleCallback(this.idle);else clearTimeout(this.idle);}
  window.removeEventListener('message',this.receive);document.removeEventListener('visibilitychange',this.visibility);this.frame?.remove();
 }
}
