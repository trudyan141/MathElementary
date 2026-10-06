import {randomUUID,createHash} from 'node:crypto';
import {GAME_TEMPLATES} from './game-builder';
import {templateBlueprint} from './game-template-presentation';
import {CONTENT_RUNTIME_REVISION} from '../../../../packages/shared-types/src/content-runtime';
import {galleryRevision} from './template-gallery-revision';
import {galleryKey,galleryImageUrl} from './template-gallery-catalog';
import {templateFingerprint,fingerprintReasons} from './template-gallery-fingerprint';
import {readGalleryState,changeGalleryState,GalleryStoreError,type GalleryPointer,type GalleryState,type GalleryJob} from './template-gallery-store';
import {galleryInventory,loadGalleryImage,galleryImageExists,decodeGalleryImage,validGalleryGeneration} from './template-image-storage';

export type GalleryCard={displaySrc?:string;backupSrc?:string;freshness:'fresh'|'stale'|'missing'|'error';reasons:string[];storedAt?:string;storedRevision?:string;storedFingerprint?:string;pointerVersion:string|null;fingerprint:string;lastError?:{code:string;message:string;stage:string}};
const src=(pointer:GalleryPointer)=>galleryImageUrl(pointer.revision,pointer.key,pointer.generation);
// Verified from content-runtime.ts at commit bae7e7d; current defaults must hash-match exactly.
const LEGACY_GALLERY_RUNTIMES=['phase3-v24-client-performance'];
export async function importLegacyGallery(dryRun=false,rescan=false){
 const state=await readGalleryState();if(state.imported&&!rescan)return {imported:0,unmapped:state.unmapped,alreadyImported:true};
 const objects=(await galleryInventory()).sort((a,b)=>b.modified-a.modified),records:GalleryState['images']={},mapped=new Set<string>();
 const byKey=new Map<string,typeof objects>();for(const object of objects){const group=byKey.get(object.filename)||[];group.push(object);byKey.set(object.filename,group);}
 let cursor=0;await Promise.all(Array.from({length:Math.min(8,GAME_TEMPLATES.length)},async()=>{while(cursor<GAME_TEMPLATES.length){
  const template=GAME_TEMPLATES[cursor++],blueprint=JSON.stringify(templateBlueprint(template));
  const matches=[...new Set([CONTENT_RUNTIME_REVISION,...LEGACY_GALLERY_RUNTIMES])].flatMap(runtimeRevision=>{const key=createHash('sha256').update(runtimeRevision+'|'+blueprint).digest('hex')+'.webp';return (byKey.get(key)||[]).map(object=>({object,runtimeRevision}));}).sort((a,b)=>b.object.modified-a.object.modified);
  for(const {object} of matches)mapped.add(object.key);
  const pointers:GalleryPointer[]=[];for(const {object,runtimeRevision} of matches){
   const bytes=await loadGalleryImage(object.revision,object.filename,object.generation);
   try{decodeGalleryImage('data:image/webp;base64,'+bytes.toString('base64'));}catch{continue;}
   pointers.push({revision:object.revision,key:object.filename,generation:object.generation,storedAt:new Date(object.modified).toISOString(),blueprint,runtimeRevision,verified:true});if(pointers.length===2)break;
  }
  if(pointers[0])records[template.id]={current:pointers[0],backup:pointers[1],version:randomUUID()};
 }}));
 const report={imported:Object.keys(records).filter(id=>!state.images[id]).length,mappedTemplates:Object.keys(records).length,unmapped:objects.filter(object=>!mapped.has(object.key)).length,alreadyImported:false};
 if(!dryRun)await changeGalleryState(current=>{if(current.imported&&!rescan)return;for(const [id,record] of Object.entries(records))if(!current.images[id])current.images[id]=record;current.imported=true;current.unmapped=report.unmapped;});
 return report;
}
export function libraryIndex(state:GalleryState){
 const cards:Record<string,GalleryCard>={},images:Record<string,string>={},blueprints:Record<string,string>={};let fresh=0,stale=0,missing=0;
 for(const template of GAME_TEMPLATES){const expected=templateFingerprint(template),record=state.images[template.id],pointer=record?.missing?record.backup:record?.current;
  const reasons=pointer?fingerprintReasons(pointer.fingerprint,expected):['Chưa có ảnh nhận diện được của mẫu này'];
  if(record?.missing)reasons.push(pointer?'File hiện hành thiếu; đang hiển thị backup':'Server xác nhận file hiện hành bị thiếu');
  const freshness=pointer?(!record?.missing&&pointer.fingerprint?.value===expected.value?'fresh':'stale'):'missing';
  if(freshness==='fresh')fresh++;else if(freshness==='stale')stale++;else missing++;
  cards[template.id]={displaySrc:pointer?src(pointer):undefined,backupSrc:record?.backup?src(record.backup):undefined,freshness,reasons,storedAt:pointer?.storedAt,storedRevision:pointer?.revision,storedFingerprint:pointer?.fingerprint?.value,pointerVersion:record?.version||null,fingerprint:expected.value,lastError:state.job?.targets[template.id]?.status==='failed'?state.job.targets[template.id].error:undefined};
  if(pointer){images[template.id]=src(pointer);blueprints[template.id]=pointer.blueprint;}
 }
 return {cards,images,blueprints,counts:{available:fresh+stale,fresh,stale,missing,total:GAME_TEMPLATES.length},unmapped:state.unmapped};
}
export function jobStatus(state:GalleryState,expectedId?:string){
 const job=state.job;if(!job)return {status:'idle' as const};
 if(expectedId&&expectedId!==job.id)return {status:'superseded' as const,batchId:job.id};
 const ids=Object.keys(job.targets),pending:string[]=[],failed:string[]=[],changed:string[]=[];
 for(const id of ids){const template=GAME_TEMPLATES.find(t=>t.id===id);if(!template){failed.push(id);continue;}
  const target=job.targets[id],current=templateFingerprint(template);if(current.value!==target.fingerprint.value){changed.push(id);pending.push(id);}
  else if(target.status==='failed')failed.push(id);else if(target.status!=='success')pending.push(id);
 }
 const completed=ids.length-pending.length-failed.length;
 return {storageConfirmed:!!job.confirmedAt,batchId:job.id,status:pending.length?'running':failed.length?'partial':'completed',kind:job.kind,total:ids.length,completed,pending,failed,changed,blueprints:Object.fromEntries(ids.flatMap(id=>{const template=GAME_TEMPLATES.find(t=>t.id===id);return template?[[id,JSON.stringify(templateBlueprint(template))]]:[];})),errors:Object.fromEntries(failed.map(id=>[id,job.targets[id]?.error])),fingerprints:Object.fromEntries(ids.map(id=>[id,job.targets[id].fingerprint.value])),pointerVersions:Object.fromEntries(ids.map(id=>[id,job.targets[id].pointerVersion])),visualRevision:galleryRevision(),runtimeRevision:CONTENT_RUNTIME_REVISION};
}
export async function startLibraryJob(kind:'all'|'changed'|'repair'|'resume',id?:string,failedIds:string[]=[]){
 return changeGalleryState(state=>{
  let job:GalleryJob;
  if(kind==='resume'){
   if(!state.job)throw new GalleryStoreError('GALLERY_JOB_MISSING','Không có batch dở dang. Dùng Đồng bộ ảnh lệch/thiếu.');
   job=state.job;
   for(const [key,target] of Object.entries(job.targets)){
    const template=GAME_TEMPLATES.find(t=>t.id===key);if(!template)continue;
    const fingerprint=templateFingerprint(template);
    if(target.status!=='success'||target.fingerprint.value!==fingerprint.value){delete job.confirmedAt;target.fingerprint=fingerprint;target.status='pending';target.attempts=0;delete target.error;target.pointerVersion=state.images[key]?.version||null;}
   }
  }else{
   if(kind==='repair'&&!GAME_TEMPLATES.some(t=>t.id===id))throw new GalleryStoreError('GALLERY_TEMPLATE_UNKNOWN','Mã mẫu không tồn tại.');
   const index=libraryIndex(state),targets=GAME_TEMPLATES.filter(t=>kind==='all'||kind==='repair'&&t.id===id||kind==='changed'&&(index.cards[t.id].freshness!=='fresh'||failedIds.includes(t.id)||state.job?.targets[t.id]?.status==='failed'));
   job={id:randomUUID(),kind,createdAt:new Date().toISOString(),visualRevision:galleryRevision(),runtimeRevision:CONTENT_RUNTIME_REVISION,targets:Object.fromEntries(targets.map(t=>[t.id,{fingerprint:templateFingerprint(t),pointerVersion:state.images[t.id]?.version||null,status:'pending',attempts:0}]))};
   // A one-card repair must not replace the active batch; its target is returned separately.
   if(kind==='repair')return {...jobStatus({...state,job}),pointerVersion:state.images[id!]?.version||null,repair:true};
   state.job=job;
  }
  job.visualRevision=galleryRevision();job.runtimeRevision=CONTENT_RUNTIME_REVISION;return jobStatus(state);
 });
}
export async function commitLibraryImage(id:string,pointer:GalleryPointer,batchId?:string,pointerVersion?:string|null){
 return changeGalleryState(state=>{
  const template=GAME_TEMPLATES.find(t=>t.id===id);if(!template||!pointer.fingerprint||templateFingerprint(template).value!==pointer.fingerprint.value)throw new GalleryStoreError('GALLERY_REVISION_MISMATCH','Mẫu đã đổi trong lúc lưu. Ảnh cũ được giữ nguyên.');
  const target=batchId?state.job?.id===batchId?state.job.targets[id]:undefined:undefined;
  if(batchId&&!target)throw new GalleryStoreError('GALLERY_JOB_SUPERSEDED','Job đã được thay thế hoặc không có mã mẫu này.');
  const record=state.images[id];
  if(target?.status==='success'&&record){const index=libraryIndex(state);return {src:src(record.current),card:index.cards[id],counts:index.counts};}
  if(target&&(pointerVersion??null)!==target.pointerVersion)throw new GalleryStoreError('GALLERY_POINTER_CHANGED','Target đã đổi ở tab khác; reload trước khi chụp lại.');
  const expected=pointerVersion??null;
  if((record?.version||null)!==expected)throw new GalleryStoreError('GALLERY_POINTER_CHANGED','Ảnh mẫu đã được cập nhật ở tab khác; giữ ảnh mới hơn.');
  state.images[id]={current:pointer,backup:record?.current,version:randomUUID()};
  if(state.job)delete state.job.confirmedAt;
  if(target){target.status='success';delete target.error;target.pointerVersion=state.images[id].version;}
  // Repair can satisfy an unfinished active batch without disturbing successful cards.
  const active=state.job?.targets[id];if(!batchId&&active&&active.fingerprint.value===pointer.fingerprint.value){active.status='success';delete active.error;active.pointerVersion=state.images[id].version;}
  const index=libraryIndex(state);return {src:src(pointer),card:index.cards[id],counts:index.counts};
 });
}
export async function failLibraryTarget(batchId:string,id:string,error:{code:string;message:string;stage:string}){
 return changeGalleryState(state=>{const target=state.job?.id===batchId?state.job.targets[id]:undefined;if(!target||target.status==='success')return;target.status='failed';target.attempts++;target.error={code:/^[A-Z0-9_]{1,80}$/.test(error.code)?error.code:'GALLERY_CAPTURE_FAILED',message:error.message.slice(0,600),stage:error.stage.slice(0,80)};});
}
export function validPointer(pointer:GalleryPointer){return /^[a-f0-9]{24}$/.test(pointer.revision)&&/^[a-f0-9]{64}\.webp$/.test(pointer.key)&&validGalleryGeneration(pointer.generation);}

/** Bounded storage checks; never hold a database transaction across R2 requests. */
export async function missingGalleryPointers(pointers:Record<string,GalleryPointer>){
 const entries=Object.entries(pointers),missing:string[]=[];let cursor=0;
 await Promise.all(Array.from({length:Math.min(8,entries.length)},async()=>{while(cursor<entries.length){const [id,pointer]=entries[cursor++];if(!await galleryImageExists(pointer.revision,pointer.key,pointer.generation))missing.push(id);}}));
 return missing;
}
export async function confirmedJobStatus(expectedId?:string){
 const state=await readGalleryState(),status=jobStatus(state,expectedId),job=state.job;
 if(!job||status.status!=='completed'||job.confirmedAt&&Date.now()-Date.parse(job.confirmedAt)<60_000)return status;
 const pointers=Object.fromEntries(Object.keys(job.targets).filter(id=>state.images[id]).map(id=>[id,state.images[id].current]));
 const missing=await missingGalleryPointers(pointers);
 for(const id of Object.keys(job.targets))if(!pointers[id])missing.push(id);
 await changeGalleryState(current=>{if(current.job?.id!==job.id||current.version!==state.version)return;
  for(const id of missing){if(current.images[id])current.images[id].missing=true;const target=current.job.targets[id];target.status='failed';target.error={code:'GALLERY_FILE_MISSING',message:'Server không tìm thấy WebP đã lưu; ảnh backup được giữ.',stage:'Kiểm file đã lưu'};}
  if(!missing.length)current.job.confirmedAt=new Date().toISOString();
 });
 const final=jobStatus(await readGalleryState(),expectedId);
 return final.status==='completed'&&!final.storageConfirmed?{...final,status:'verifying'}:final;
}
