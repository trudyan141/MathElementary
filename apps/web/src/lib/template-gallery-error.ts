/** Admin diagnostics contain bounded error codes/messages, never response bodies or session credentials. */
export function galleryError(code:unknown,message:unknown,stage:string,id?:string,httpStatus?:number){
 const safeCode=typeof code==='string'&&/^[A-Z][A-Z0-9_]{0,79}$/.test(code)?code:'GALLERY_UNKNOWN_ERROR';
 const text=typeof message==='string'?message.replace(/[\r\n\t]+/g,' ').slice(0,600):'Chưa có chi tiết lỗi.';
 return `${id?'Mẫu '+id+' · ':''}${stage} · ${safeCode}${httpStatus?' · HTTP '+httpStatus:''}: ${text}`;
}
export function galleryResponseError(result:any,status:number,stage:string,id?:string){
 const fallback=status===401?'ADMIN_AUTH_REQUIRED':status===403?'ADMIN_ACCESS_DENIED':'GALLERY_HTTP_ERROR';
 return galleryError(result?.code||fallback,result?.error||'Backend không hoàn tất yêu cầu.',stage,id,status);
}
export function galleryCaughtError(error:unknown,code:string,stage:string,id?:string){
 const message=error instanceof Error?error.message:'Chưa có chi tiết lỗi.';
 return /(?:^| · )[A-Z][A-Z0-9_]{0,79}(?: · HTTP \d{3})?: /.test(message)?message:galleryError(code,message,stage,id);
}
