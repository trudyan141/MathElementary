"use client";
import {ADMIN_MAP_NAVIGATION} from '@/src/lib/admin-map-navigation';
import {useState} from 'react';
import {publishAndOpenMap} from '@/src/lib/map-publication-client';
import Link from 'next/link';
import {Map,RefreshCw} from 'lucide-react';
import {RegionMapPreview} from './region-map-preview';
import {Button} from '@/src/components/ui/button';
import {PageHeader,Notice,LoadingSkeleton} from '@/src/components/admin/ui';
import {useAdminQuery,useAdminMutation,useAdminIdentity} from '@/src/lib/admin-query';
import {isAuthoredMapRegion,MAP_REGION_NAMES,type MapAuthoringRegionId,type RegionMapConfig,type RegionMapRevision,type MapPlacement} from '../../../../../packages/shared-types/src/region-map';
interface AuthoringData {
 region:{is_active:boolean};draft:RegionMapRevision|null;publishedRevisionId:string|null;placements:MapPlacement[];
 reviewConfig:RegionMapConfig;reviewPublication:{ready:boolean;reasons:string[];catalogFingerprint:string};
 delivery:{available:boolean;error:string|null};
}
export function RegionMapEditor({onPublished,regionId='subtraction_river',releaseRevision=0,available=false}:{onPublished?:()=>Promise<unknown>;regionId?:MapAuthoringRegionId;releaseRevision?:number;available?:boolean}={}){
 const nameVi=MAP_REGION_NAMES[regionId];
 const url='/api/admin/region-maps/'+regionId;
 const query=useAdminQuery<AuthoringData>(url,0);
 return <div className="flex flex-col gap-6"><PageHeader title={`${ADMIN_MAP_NAVIGATION.label} · ${nameVi}`} description={isAuthoredMapRegion(regionId)?'Xem bản đồ và xuất bản các trạm vào tuyến chơi của bé.':'Xem nền và bố cục đường đi, lưu bản nháp để review.'} icon={Map} actions={<Button variant="outline" asChild><Link href="/games">Kho game</Link></Button>}/>
 {query.isPending?<LoadingSkeleton/>:query.isError?<Notice tone="error">{query.error.message}<Button onClick={()=>void query.refetch()}>Thử lại</Button></Notice>:query.data?<MapReview key={regionId+query.data.reviewPublication.catalogFingerprint+JSON.stringify(query.data.reviewConfig)} data={query.data} nameVi={nameVi} url={url} regionId={regionId} releaseRevision={releaseRevision} available={available} refresh={async()=>{await query.refetch();await onPublished?.();}}/>:null}</div>;
}
function MapReview({data,nameVi,url,regionId,releaseRevision,available,refresh}:{data:AuthoringData;nameVi:string;url:string;regionId:MapAuthoringRegionId;releaseRevision:number;available:boolean;refresh:()=>Promise<unknown>}){
 const write=useAdminMutation(),identity=useAdminIdentity();
 const [error,setError]=useState(''),[message,setMessage]=useState(''),[publishing,setPublishing]=useState(false);
 const regular=data.placements.filter(p=>p.status==='published'&&!p.isBoss).length;
 const bosses=data.placements.filter(p=>p.status==='published'&&p.isBoss).length;
 const sameDraft=!!data.draft&&JSON.stringify(data.draft.config)===JSON.stringify(data.reviewConfig);
 const alreadyPublished=sameDraft&&data.publishedRevisionId===data.draft?.revisionId;
 const authoringOnly=!isAuthoredMapRegion(regionId);
 const canEdit=identity?.role==='admin'||identity?.role==='editor';
 async function save(){
  if(!canEdit||write.isPending||publishing||sameDraft)return;
  setError('');setMessage('');
  try{
   await write.mutateAsync({url,init:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({config:data.reviewConfig,expectedRevisionId:data.draft?.revisionId||null})}});
   setMessage('Đã lưu bản nháp bản đồ.');await refresh();
  }catch(e){setError((e as Error).message);await refresh();}
 }
 async function publish(){
  if(!isAuthoredMapRegion(regionId)||!data.reviewPublication.ready||identity?.role!=='admin'||publishing||write.isPending)return;
  setError('');setMessage('');setPublishing(true);
  try{
   await publishAndOpenMap(write.mutateAsync,{regionId,active:data.region.is_active,available,releaseRevision,draft:data.draft,config:data.reviewConfig,publishedRevisionId:data.publishedRevisionId,catalogFingerprint:data.reviewPublication.catalogFingerprint});
   setMessage(`Đã xuất bản bản đồ ${nameVi}.`);await refresh();
  }catch(e){setError((e as Error).message);await refresh();}finally{setPublishing(false);}
 }
 return <>
 <div className="flex flex-wrap items-center justify-between gap-3"><p className="text-sm">{available?'Đang phát hành':'Chưa phát hành'} · {regular} game thường đã xuất bản · {bosses} boss. {data.delivery.error}</p><Button variant="outline" disabled={publishing} onClick={()=>void refresh()}><RefreshCw data-icon="inline-start"/>Tải lại</Button></div>
 {error&&<Notice tone="error">{error}</Notice>}{message&&<Notice>{message}</Notice>}
 {data.draft&&data.draft.config.backgroundAssetId!==data.reviewConfig.backgroundAssetId&&<Notice>Nền trong bản nháp chưa đạt điều kiện nối mép. Preview đang dùng nền đề xuất hiện hành, giữ nguyên bố cục trạm. Khi xuất bản, hệ thống lưu một phiên bản mới và giữ lịch sử cũ.</Notice>}
 {authoringOnly&&<Notice>Đang review bản đồ. Có thể xem và lưu bản nháp; đảo chưa có runtime phát hành. Tuyến mặc định lấy trạm từ Admin.</Notice>}
 <RegionMapPreview key={data.reviewPublication.catalogFingerprint+JSON.stringify(data.reviewConfig)} nameVi={nameVi} config={data.reviewConfig} placements={data.placements} allowLayoutGuide={authoringOnly}/>
 <div className="flex flex-col gap-3">
 {data.reviewPublication.reasons.length>0&&<Notice tone="warning"><ul className="flex flex-col gap-2 list-disc pl-5">{data.reviewPublication.reasons.map(reason=><li key={reason}>{reason}</li>)}</ul><Link className="underline" href="/games">Mở Kho game để xử lý các trạm</Link></Notice>}
 <p className="text-sm text-muted-foreground">{authoringOnly?'Lưu bản nháp chỉ giữ cấu hình nền và đường đi để review. Trạm minh họa không được lưu thành game.':'Xuất bản sẽ lưu bản đồ và mở phát hành với các trạm đã xuất bản hiện tại. Quyền chơi của bé vẫn theo tiến độ hoặc cài đặt gia đình.'}</p>
 {identity&&identity.role!=='admin'&&<p className="text-sm">Chỉ quản trị được xuất bản bản đồ.</p>}
 <div className="flex flex-wrap gap-3">{authoringOnly&&<Button disabled={!canEdit||write.isPending||publishing||sameDraft} onClick={()=>void save()}>{write.isPending&&!publishing?'Đang lưu…':sameDraft?'Đã lưu bản nháp':'Lưu bản nháp'}</Button>}<Button disabled={authoringOnly||publishing||write.isPending||!data.reviewPublication.ready||identity?.role!=='admin'||(alreadyPublished&&available)} onClick={()=>void publish()}>{publishing?'Đang xuất bản…':alreadyPublished&&available?'Đã xuất bản':available?'Cập nhật bản đồ':'Xuất bản bản đồ'}</Button></div>
 </div></>;
}
