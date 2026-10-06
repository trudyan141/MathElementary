"use client";
import {ADMIN_MAP_NAVIGATION} from '@/src/lib/admin-map-navigation';
import {useState} from 'react';
import Link from 'next/link';
import {Map,RefreshCw} from 'lucide-react';
import {RegionMapPreview} from './region-map-preview';
import {Button} from '@/src/components/ui/button';
import {PageHeader,Notice,LoadingSkeleton} from '@/src/components/admin/ui';
import {useAdminQuery,useAdminMutation,useAdminIdentity} from '@/src/lib/admin-query';
import type {RegionMapConfig,RegionMapRevision,MapPlacement} from '../../../../../packages/shared-types/src/region-map';
interface AuthoringData {
 region:{is_active:boolean};draft:RegionMapRevision|null;publishedRevisionId:string|null;placements:MapPlacement[];
 reviewConfig:RegionMapConfig;reviewPublication:{ready:boolean;reasons:string[];catalogFingerprint:string};
 delivery:{available:boolean;error:string|null};
}
export function RegionMapEditor({onPublished}:{onPublished?:()=>Promise<unknown>}={}){
 const url='/api/admin/region-maps/subtraction_river';
 const query=useAdminQuery<AuthoringData>(url,0);
 return <div className="flex flex-col gap-6"><PageHeader title={`${ADMIN_MAP_NAVIGATION.label} · Sông Phép Trừ`} description="Review đường đi và các trạm đã xuất bản trước khi đưa bản đồ vào game." icon={Map} actions={<Button variant="outline" asChild><Link href="/games">Kho game</Link></Button>}/>
 {query.isPending?<LoadingSkeleton/>:query.isError?<Notice tone="error">{query.error.message}<Button onClick={()=>void query.refetch()}>Thử lại</Button></Notice>:query.data?<MapReview data={query.data} url={url} refresh={async()=>{await query.refetch();await onPublished?.();}}/>:null}</div>;
}
function MapReview({data,url,refresh}:{data:AuthoringData;url:string;refresh:()=>Promise<unknown>}){
 const write=useAdminMutation(),identity=useAdminIdentity();
 const [error,setError]=useState(''),[message,setMessage]=useState(''),[reviewed,setReviewed]=useState(false);
 const regular=data.placements.filter(p=>p.status==='published'&&!p.isBoss).length;
 const bosses=data.placements.filter(p=>p.status==='published'&&p.isBoss).length;
 const sameDraft=!!data.draft&&JSON.stringify(data.draft.config)===JSON.stringify(data.reviewConfig);
 const alreadyPublished=sameDraft&&data.publishedRevisionId===data.draft?.revisionId;
 async function publish(){
  if(!reviewed||!data.reviewPublication.ready||identity?.role!=='admin'||write.isPending)return;
  setError('');setMessage('');
  try{
   let revisionId=data.draft?.revisionId||null;
   if(!sameDraft){
    const response=await write.mutateAsync({url,init:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({config:data.reviewConfig,expectedRevisionId:revisionId})}});
    revisionId=((await response.json()) as {draft:RegionMapRevision}).draft.revisionId;
   }
   await write.mutateAsync({url:url+'/publish',init:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({expectedDraftRevisionId:revisionId,expectedPublishedRevisionId:data.publishedRevisionId,expectedCatalogFingerprint:data.reviewPublication.catalogFingerprint,manualQaConfirmed:true})}});
   setMessage('Đã xuất bản phiên bản bản đồ Sông. Trạng thái đóng/mở được quản lý riêng bên dưới.');await refresh();
  }catch(e){setError((e as Error).message);setReviewed(false);await refresh();}
 }
 return <>
 <div className="flex flex-wrap items-center justify-between gap-3"><p className="text-sm">{data.publishedRevisionId?'Bản đồ đã có phiên bản xuất bản.':'Bản đồ chưa xuất bản.'} {regular} game thường · {bosses} boss. {data.delivery.error||(data.delivery.available?'Dữ liệu API đã sẵn sàng cho game.':'Dữ liệu cấp cho game chưa đủ điều kiện.')}</p><Button variant="outline" disabled={write.isPending} onClick={()=>void refresh()}><RefreshCw data-icon="inline-start"/>Tải lại</Button></div>
 {error&&<Notice tone="error">{error}</Notice>}{message&&<Notice>{message}</Notice>}
 <RegionMapPreview key={data.reviewPublication.catalogFingerprint+JSON.stringify(data.reviewConfig)} config={data.reviewConfig} placements={data.placements} onReadyChange={setReviewed}/>
 <div className="flex flex-col gap-3">
 {data.reviewPublication.reasons.length>0&&<Notice tone="warning"><ul className="flex flex-col gap-2 list-disc pl-5">{data.reviewPublication.reasons.map(reason=><li key={reason}>{reason}</li>)}</ul><Link className="underline" href="/games">Mở Kho game để xử lý các trạm</Link></Notice>}
 <p className="text-sm text-muted-foreground">Kéo xem toàn tuyến và kiểm tra các trạm. Bấm Xuất bản xác nhận bạn đã review bản đồ; hệ thống tự lưu cấu hình và xuất bản phiên bản mới. Quyền chơi của bé vẫn theo gia đình hoặc tiến độ.</p>
 {identity&&identity.role!=='admin'&&<p className="text-sm">Chỉ quản trị được xuất bản bản đồ.</p>}
 <Button className="self-start" disabled={write.isPending||!reviewed||!data.reviewPublication.ready||identity?.role!=='admin'||alreadyPublished} onClick={()=>void publish()}>{write.isPending?'Đang xuất bản…':alreadyPublished?'Bản đồ này đã xuất bản':'Xuất bản bản đồ Sông'}</Button>
 </div></>;
}
