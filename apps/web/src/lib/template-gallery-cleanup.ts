import {galleryInventory,deleteGalleryObjects,type GalleryObject} from './template-image-storage';
import {readGalleryState} from './template-gallery-store';
import {libraryIndex,missingGalleryPointers} from './template-gallery-library';
const GRACE_MS=24*60*60*1000;
/** Protect every live/backup pointer across revisions, not one global generation. */
export async function cleanupGallery(now=Date.now()){
 const state=await readGalleryState(),index=libraryIndex(state),objects=await galleryInventory();
 if(!state.imported||state.unmapped||index.counts.fresh!==index.counts.total)return {status:'waiting',deleted:0,bytes:0,failed:0,remaining:objects.length,reason:state.unmapped?'Có ảnh legacy chưa ánh xạ chắc chắn; giữ nguyên kho.':'Chưa đủ ảnh đúng phiên bản từng mẫu; giữ ảnh cũ để tránh mất thư viện.'};
 const missing=await missingGalleryPointers(Object.fromEntries(Object.entries(state.images).map(([id,record])=>[id,record.current])));
 if(missing.length)return {status:'waiting',deleted:0,bytes:0,failed:0,remaining:objects.length,reason:'Thiếu file đã lưu: '+missing.join(', ')+'. Giữ backup và kho cũ.'};
 const keep=new Set<string>();
 for(const record of Object.values(state.images))for(const pointer of [record.current,record.backup])if(pointer)keep.add(`template-gallery/v1/${pointer.revision}/${pointer.generation}/${pointer.key}`);
 const active=state.job&&Object.values(state.job.targets).some(target=>target.status==='pending');
 if(active)return {status:'waiting',deleted:0,bytes:0,failed:0,remaining:objects.length,reason:'Job đang cập nhật ảnh; hoãn cleanup để bảo vệ file đang upload.'};
 const candidates:GalleryObject[]=objects.filter(object=>!keep.has(object.key)&&now-object.modified>=GRACE_MS);
 const latest=await readGalleryState();
 if(latest.version!==state.version)return {status:'retry',deleted:0,bytes:0,failed:0,remaining:objects.length};
 const chunk=candidates.slice(0,1000),result=await deleteGalleryObjects(chunk);
 return {status:result.failed?'partial':'completed',...result,remaining:objects.length-result.deleted,more:candidates.length>chunk.length,keptPointers:keep.size,graceHours:24};
}
