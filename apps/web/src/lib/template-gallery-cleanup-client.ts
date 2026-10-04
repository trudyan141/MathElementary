'use client';
let pending:Promise<string>|undefined;
/** Deduplicate mounted Admin listeners; all counts come from the authenticated backend. */
export function cleanGalleryImages():Promise<string>{
 if(pending)return pending;
 pending=(async()=>{
  let deleted=0,bytes=0;
  for(let page=0;page<50;page++){
   const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),30000);
   try{
    const response=await fetch('/api/admin/games/template-images/cleanup',{method:'POST',credentials:'include',signal:controller.signal});
    const result=await response.json();if(!response.ok)throw Error(result.error||'Chưa dọn được ảnh cũ.');
    deleted+=result.deleted||0;bytes+=result.bytes||0;
    if(result.status==='waiting')return result.reason||'Chưa đủ bộ ảnh hiện tại để dọn an toàn.';
    if(result.failed)throw Error(`Server đã dọn ${deleted} ảnh; một số ảnh chưa xóa được, sẽ thử lại lượt sau.`);
    if(!result.more)return deleted?`Server đã dọn ${deleted} ảnh cũ, giải phóng ${(bytes/1024/1024).toFixed(2)} MB.`:'';
   }finally{clearTimeout(timer);}
  }
  return `Server đã dọn ${deleted} ảnh cũ; phần còn lại sẽ dọn ở lượt mở Admin tiếp theo.`;
 })().finally(()=>{pending=undefined;});
 return pending;
}
