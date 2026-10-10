'use client';
import {useState} from 'react';
import {Button} from '@/src/components/ui/button';
import {Notice} from './ui';
import {adminRequest as adminFetch} from '@/src/lib/admin-query';
type Audit={fingerprint:string;changes:number;blockers:number;games:{levelId:string;versionId:string;regionId:string;nameVi:string;isBoss:boolean;plays:number;change:boolean;blocker?:string}[]};
export function TwoPlayMigration({onApplied}:{onApplied:()=>void}){
 const [audit,setAudit]=useState<Audit|null>(null),[busy,setBusy]=useState(false),[message,setMessage]=useState(''),[failed,setFailed]=useState(false);
 const inspect=async()=>{setBusy(true);setFailed(false);setMessage('');try{setAudit(await adminFetch<Audit>('/api/admin/games/two-play-migration'));}catch(e){setFailed(true);setMessage((e as Error).message);}finally{setBusy(false);}};
 const apply=async()=>{if(!audit||audit.blockers)return;setBusy(true);setFailed(false);setMessage('');try{const result=await adminFetch<Audit&{updates:unknown[]}>('/api/admin/games/two-play-migration',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({fingerprint:audit.fingerprint})});setAudit(result);setMessage(`Server đã lưu và xuất bản ${result.updates.length} revision 2 lượt. Tiến độ đã xác minh được giữ. Tải lại bản đồ để nhận revision mới; ảnh thư viện cần tạo lại qua luồng batch hiện hành.`);onApplied();}catch(e){setFailed(true);setMessage((e as Error).message+' Bấm Kiểm tra lại để lấy trạng thái mới nhất trước khi thử lại.');}finally{setBusy(false);}};
 return <div className="flex min-w-0 flex-col gap-3" aria-busy={busy}>
  <div><Button variant="outline" size="sm" className="h-auto whitespace-normal text-left" disabled={busy} onClick={inspect}>{busy?'Đang xử lý…':audit?'Kiểm tra lại toàn bộ trạm lớp 1':'Kiểm tra chuyển toàn bộ trạm lớp 1 sang 2 lượt'}</Button></div>
  {audit&&<Notice tone="neutral"><div className="flex min-w-0 flex-col gap-3">
   <p>Toàn bộ đảo lớp 1, không phụ thuộc bộ lọc bên dưới: {audit.games.length} trạm đã xuất bản; {audit.changes} trạm thường cần chuyển sang 2 lượt. Boss giữ cấu hình riêng.</p>
   {!audit.changes&&<p>Mọi trạm thường đã dùng 2 lượt.</p>}
   {!!audit.blockers&&<div role="alert"><p>Chưa thể áp dụng: {audit.blockers} trạm cần sửa. Chưa đổi trạm nào.</p><ul className="list-disc space-y-2 pl-5">{audit.games.filter(g=>g.blocker).map(g=><li className="break-words" key={g.levelId}>{g.nameVi} · {g.levelId} · {g.versionId}: {g.blocker}</li>)}</ul></div>}
   <details><summary className="cursor-pointer">Xem đảo, ID/revision và số lượt từng trạm</summary><ul className="mt-3 space-y-2">{audit.games.map(g=><li className="break-words" key={g.levelId}>{g.regionId} · {g.levelId} · {g.nameVi} · {g.plays} lượt{g.isBoss?' · Boss':g.change?' → 2':''} · {g.versionId}</li>)}</ul></details>
   {!!audit.changes&&<Button className="h-auto whitespace-normal" disabled={busy||!!audit.blockers} onClick={apply}>Áp dụng 2 lượt cho {audit.changes} trạm thường</Button>}
  </div></Notice>}
  {message&&<div role={failed?'alert':'status'} className="break-words"><Notice tone={failed?'error':'success'}>{message}</Notice></div>}
 </div>;
}
