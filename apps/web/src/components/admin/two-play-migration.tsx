'use client';
import {useState} from 'react';
import {Button} from '@/src/components/ui/button';
import {Notice} from './ui';
import {adminRequest as adminFetch} from '@/src/lib/admin-query';
type Audit={fingerprint:string;changes:number;games:{levelId:string;versionId:string;regionId:string;nameVi:string;isBoss:boolean;plays:number;change:boolean}[]};
export function TwoPlayMigration({onApplied}:{onApplied:()=>void}){
 const [audit,setAudit]=useState<Audit|null>(null),[busy,setBusy]=useState(false),[message,setMessage]=useState(''),[failed,setFailed]=useState(false);
 const inspect=async()=>{setBusy(true);setFailed(false);try{setAudit(await adminFetch<Audit>('/api/admin/games/two-play-migration'));setMessage('');}catch(e){setFailed(true);setMessage((e as Error).message);}finally{setBusy(false);}};
 const apply=async()=>{if(!audit)return;setBusy(true);setFailed(false);try{const result=await adminFetch<Audit&{updates:unknown[]}>('/api/admin/games/two-play-migration',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({fingerprint:audit.fingerprint})});setAudit(result);setMessage(`Server đã lưu/xuất bản ${result.updates.length} revision 2 lượt. Tiến độ đã xác minh được giữ; ảnh thư viện cần tạo lại theo revision hiện tại.`);onApplied();}catch(e){setFailed(true);setMessage((e as Error).message);setAudit(null);}finally{setBusy(false);}};
 return <div className="flex flex-col gap-3">
  <div><Button variant="outline" size="sm" disabled={busy} onClick={inspect}>{busy?'Đang xử lý…':'Kiểm tra chuyển trạm Rừng/Làng sang 2 lượt'}</Button></div>
  {audit&&<Notice tone="neutral"><div className="flex flex-col gap-3"><p>{audit.games.length} game published đang có placement; {audit.changes} game thường cần đổi 3 → 2. Boss giữ riêng.</p>
   <details><summary className="cursor-pointer">Xem ID/revision và số lượt hiện hành</summary><ul>{audit.games.map(g=><li key={g.levelId}>{g.levelId} · {g.nameVi} · {g.plays} lượt{g.isBoss?' · Boss':g.change?' → 2':''} · {g.versionId}</li>)}</ul></details>
   {!!audit.changes&&<Button disabled={busy} onClick={apply}>Áp dụng revision 2 lượt đã duyệt</Button>}
  </div></Notice>}
  {message&&<Notice tone={failed?'error':'success'}>{message}</Notice>}
 </div>;
}
