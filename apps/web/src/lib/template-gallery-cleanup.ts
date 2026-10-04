import {galleryInventory,deleteGalleryObjects,readGalleryBatch,galleryRepairs,GalleryObject} from './template-image-storage';
import {galleryRevision} from './template-gallery-revision';
import {galleryKey} from './template-gallery-catalog';
import {GAME_TEMPLATES} from './game-builder';
import {templateBlueprint} from './game-template-presentation';
const GRACE_MS=24*60*60*1000;
/** No deletion until the current library is complete. New/in-flight groups get 24h grace. */
export async function cleanupGallery(now=Date.now()){
 const revision=galleryRevision(),objects=await galleryInventory(),groups=new Map<string,GalleryObject[]>();
 for(const object of objects){const id=object.revision+'/'+object.generation;groups.set(id,[...(groups.get(id)||[]),object]);}
 const expected=GAME_TEMPLATES.map(t=>galleryKey(JSON.stringify(templateBlueprint(t))));
 const complete=(files:GalleryObject[])=>expected.length>0&&expected.every(key=>files.some(o=>o.filename===key));
 const newest=(a:[string,GalleryObject[]],b:[string,GalleryObject[]])=>Math.max(...b[1].map(o=>o.modified))-Math.max(...a[1].map(o=>o.modified));
 const entries=[...groups].sort(newest),batch=await readGalleryBatch(revision),repairs=await galleryRepairs(revision);
 const completeCurrent=(files:GalleryObject[])=>expected.length>0&&expected.every(key=>files.some(o=>o.filename===key)||(repairs[key]?.baseGeneration===(batch?.id||'auto')&&objects.some(o=>o.revision===revision&&o.generation===repairs[key].generation&&o.filename===key)));
 const current=entries.find(([id,files])=>id===revision+'/'+(batch?.id||'auto')&&completeCurrent(files))||entries.find(([id,files])=>id.startsWith(revision+'/')&&complete(files));
 if(!current)return {status:'waiting',deleted:0,bytes:0,failed:0,remaining:objects.length,reason:'Chưa có bộ ảnh hiện tại đầy đủ; giữ ảnh cũ để tránh mất thư viện.'};
 // A legacy backup may have a different catalog. Preserve it rather than guessing completeness.
 const backup=entries.find(([id,files])=>id!==current[0]&&complete(files))||entries.find(([id])=>id!==current[0]);
 const keep=new Set([current[0],...(backup?[backup[0]]:[])]);
 for(const [key,pointer] of Object.entries(repairs))if(expected.includes(key)&&pointer.baseGeneration===(batch?.id||'auto')){keep.add(revision+'/'+pointer.generation);if(pointer.previousGeneration)keep.add(revision+'/'+pointer.previousGeneration);}
 if(batch){keep.add(revision+'/'+batch.id);if(!complete(groups.get(revision+'/'+batch.id)||[]))keep.add(revision+'/'+batch.previousGeneration);}
 const candidates=entries.filter(([id,files])=>!keep.has(id)&&files.every(o=>now-o.modified>=GRACE_MS)).flatMap(([,files])=>files);
 // A rebuild started while listing must not lose its fallback generation.
 const latest=await readGalleryBatch(revision);
 if(galleryRevision()!==revision||latest?.id!==batch?.id||JSON.stringify(await galleryRepairs(revision))!==JSON.stringify(repairs))return {status:'retry',deleted:0,bytes:0,failed:0,remaining:objects.length};
 // Limit each request; the client continues until every eligible object is removed.
 const chunk=candidates.slice(0,1000),result=await deleteGalleryObjects(chunk);
 return {status:result.failed?'partial':'completed',...result,remaining:objects.length-result.deleted,more:candidates.length>chunk.length,keptGroups:[...keep],graceHours:24};
}
