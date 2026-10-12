'use client';
import {useMemo,useState} from 'react';
import Link from 'next/link';
import {Button} from '@/src/components/ui/button';
import {Notice} from './ui';
import {useAdminQuery} from '@/src/lib/admin-query';
import {TIME_CASTLE_DRAFT_SET,timeCastleDraftSet} from '@/src/lib/time-castle-draft-set';
type Saved={blueprintId:string;versionId:string;status:string;stationCode:string};
/** Explicit author action only; never writes on mount. */
export function TimeCastleDraftSet({onSaved}:{onSaved:()=>void}){
 const proposals=useMemo(timeCastleDraftSet,[]),[saved,setSaved]=useState<Saved[]>([]),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const query=useAdminQuery<{games:{blueprintId:string;activeVersionId:string;status:string;stationCode?:string;gameplayData:{stationCode?:string}}[]}>(`/api/admin/games?regionId=time_castle&authoringSet=${TIME_CASTLE_DRAFT_SET}`,0);
 const items=[...new Map([...(query.data?.games||[]).map(g=>({...g,versionId:g.activeVersionId,stationCode:g.stationCode||g.gameplayData.stationCode})),...saved].map(g=>[g.stationCode,g])).values()];
 async function save(){if(busy)return;setBusy(true);setError('');try{for(const proposal of proposals){const response=await fetch('/api/admin/games',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(proposal),signal:AbortSignal.timeout(15000)}),body=await response.json();if(!response.ok)throw Error(`${proposal.stationCode}: ${body.error||'Chưa lưu được'}`);setSaved(old=>[...old.filter(s=>s.stationCode!==proposal.stationCode),{...body,stationCode:proposal.stationCode}]);}await query.refetch();onSaved();}catch(e){setError((e as Error).message);}finally{setBusy(false);}}
 // This is a setup task, not a second game bank. Server provenance also
 // survives reloads; never hide an incomplete or failed save by timer/cache.
 const complete=proposals.every(p=>items.some(item=>item.stationCode===p.stationCode&&item.blueprintId&&item.versionId));
 if(query.isPending||(!busy&&!error&&!query.isError&&complete))return null;
 return <section aria-busy={busy} className="flex flex-col gap-4 rounded-xl border bg-card p-6">
  <h2 className="text-xl font-semibold">13 bản nháp Lâu Đài: TG01–TG13</h2>
  <p>12 trò thường và Rồng mở tháp đồng hồ. Lưu cả bộ bản nháp rồi chơi thử một lượt; chưa xuất bản hoặc mở đảo. Bấm lại sẽ tiếp tục phần còn thiếu, giữ game đã sửa, ẩn hoặc xóa.</p>
  <Button disabled={busy||query.isError} onClick={()=>void save()}>{busy?`Đang lưu ${items.length}/13…`:items.length===13?'Kiểm tra bộ bản nháp đã lưu':'Lưu 13 bản nháp Lâu Đài'}</Button>
  <p role="status">Server đã xác nhận {items.length}/13 game.</p>
  {query.isError&&<Notice tone="error">{query.error.message}<Button variant="outline" onClick={()=>void query.refetch()}>Tải lại</Button></Notice>}
  {error&&<Notice tone="error">{error} Bấm lưu lại để tiếp tục từ phần còn thiếu.</Notice>}
  <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr><th className="p-2">Trạm</th><th className="p-2">Trò chơi</th><th className="p-2">Bản đã lưu</th></tr></thead><tbody>{proposals.map(p=>{const item=items.find(s=>s.stationCode===p.stationCode);return <tr key={p.stationCode} className="border-t"><td className="p-2">{p.stationCode}</td><td className="p-2">{p.nameVi}</td><td className="p-2">{item?<div className="flex flex-wrap gap-3"><span>{item.status} · {item.versionId}</span><Link className="underline" href={`/games/${item.blueprintId}/preview`}>Xem game đã lưu</Link><Link className="underline" href={`/games/${item.blueprintId}/edit`}>Sửa</Link></div>:'Chưa có xác nhận lưu'}</td></tr>;})}</tbody></table></div>
  <p className="text-sm text-muted-foreground">Game thường hai lượt; SGK tùy chọn. Boss nháp được chơi từ bộ nguồn TG01–TG12 để kiểm tra. Chỉ sau khi đủ 10 nguồn khác nhau đã xuất bản mới được duyệt boss để publish. Nút lưu không xuất bản game hoặc mở đảo. Ảnh mẫu dùng luồng tạo lại/thử lại và lưu từ server của thư viện game.</p>
 </section>;
}
