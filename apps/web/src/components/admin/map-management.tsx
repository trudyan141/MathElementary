"use client";
import {ADMIN_MAP_NAVIGATION,adminMapDetailHref} from '@/src/lib/admin-map-navigation';
import {useState} from 'react';
import Link from 'next/link';
import {Map,RefreshCw,ArrowLeft} from 'lucide-react';
import {Button} from '@/src/components/ui/button';
import {Card,CardHeader,CardTitle,CardContent,CardDescription} from '@/src/components/ui/card';
import {PageHeader,Notice,LoadingSkeleton} from './ui';
import {useAdminQuery,useAdminMutation,useAdminIdentity} from '@/src/lib/admin-query';
import {RegionMapEditor} from './region-map-editor';
import {RegionMapPreview} from './region-map-preview';
import {isAuthoredMapRegion,isMapAuthoringRegion} from '../../../../../packages/shared-types/src/region-map';
import {mapReviewPreset} from '../../../../../packages/shared-types/src/region-map-presets';
import type {MapPlacement} from '../../../../../packages/shared-types/src/region-map';
type ManagedMap={regionId:string;nameVi:string;gradeLevel:number;implemented:boolean;authoringAvailable:boolean;status:'published'|'closed'|'unimplemented';regularCount:number;bossCount:number;releaseRevision:number;publishedRevisionId:string|null;hasDraft:boolean;available:boolean};
type Data={maps:ManagedMap[]};
const statusLabel={published:'Đã xuất bản',closed:'Đang đóng',unimplemented:'Chưa triển khai'};
function StateAction({map,refresh}:{map:ManagedMap;refresh:()=>Promise<unknown>}){
 const identity=useAdminIdentity(),write=useAdminMutation();const [error,setError]=useState('');
 async function change(){setError('');try{await write.mutateAsync({url:`/api/admin/maps/${map.gradeLevel}/${encodeURIComponent(map.regionId)}`,init:{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:map.available?'close':'publish',expectedRevision:map.releaseRevision})}});await refresh();}catch(e){setError((e as Error).message);await refresh();}}
 if(!map.implemented)return <p className="text-sm text-muted-foreground">{map.authoringAvailable?'Có bản đồ để review; chưa phát hành.':'Chưa có runtime để xuất bản.'}</p>;
 if(!map.available&&isAuthoredMapRegion(map.regionId))return <Button asChild><Link href={adminMapDetailHref(map.gradeLevel,map.regionId)}>Mở bản đồ</Link></Button>;
 return <div className="flex flex-col gap-2"><Button variant={map.available?'outline':'default'} disabled={write.isPending||identity?.role!=='admin'} onClick={()=>void change()}>{write.isPending?'Đang xử lý…':map.available?'Đóng bản đồ':'Xuất bản'}</Button>{error&&<Notice tone="error">{error}</Notice>}</div>;
}
export function MapManagement(){
 const [grade,setGrade]=useState(1);const query=useAdminQuery<Data>(`/api/admin/maps?gradeLevel=${grade}`,0);
 return <div className="flex flex-col gap-6"><PageHeader title={ADMIN_MAP_NAVIGATION.label} description="Chọn lớp để review và quản lý trạng thái phát hành các đảo." icon={Map}/>
 <label className="flex items-center gap-3 font-medium">Lớp<select className="rounded-md border bg-background p-2" value={grade} onChange={e=>setGrade(Number(e.target.value))}>{[1,2,3,4,5].map(g=><option key={g} value={g}>Lớp {g}</option>)}</select></label>
 {query.isPending?<LoadingSkeleton/>:query.isError?<Notice tone="error">{query.error.message}<Button onClick={()=>void query.refetch()}>Thử lại</Button></Notice>:<>
 <div className="flex items-center justify-between gap-3"><p className="text-sm">{query.data?.maps.length||0} bản đồ của Lớp {grade}</p><Button variant="outline" onClick={()=>void query.refetch()}><RefreshCw data-icon="inline-start"/>Tải lại</Button></div>
 {!query.data?.maps.length&&<Notice>Chưa có bản đồ được đăng ký cho Lớp {grade}. Bản đồ mới sẽ hiện tại đây khi được triển khai và đăng ký đúng lớp.</Notice>}
 <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{query.data?.maps.map(map=><Card key={map.regionId}><CardHeader><CardTitle>{map.nameVi}</CardTitle><CardDescription>Lớp {map.gradeLevel} · {statusLabel[map.status]}</CardDescription></CardHeader><CardContent className="flex flex-col gap-4"><p className="text-sm">{map.regularCount} game thường đã xuất bản · {map.bossCount} boss</p><div className="flex flex-wrap items-start gap-3"><Button variant="outline" asChild><Link href={adminMapDetailHref(grade,map.regionId)}>Xem chi tiết</Link></Button><StateAction map={map} refresh={()=>query.refetch()}/></div></CardContent></Card>)}</div>
 <p className="text-sm text-muted-foreground">Đóng bản đồ chặn tuyến chơi mới sau khi client đồng bộ; giữ nguyên game, phiên bản và tiến độ. Không tự mở đảo chưa triển khai.</p></>}
 </div>;
}
export function MapManagementDetail({grade,region}:{grade:number;region:string}){
 const query=useAdminQuery<Data>(`/api/admin/maps?gradeLevel=${grade}`,0);
 const map=query.data?.maps.find(m=>m.regionId===region);const config=mapReviewPreset(region);
 return <div className="flex flex-col gap-6"><Button className="self-start" variant="outline" asChild><Link href={ADMIN_MAP_NAVIGATION.href}><ArrowLeft data-icon="inline-start"/>{ADMIN_MAP_NAVIGATION.label}</Link></Button>
 {query.isPending?<LoadingSkeleton/>:query.isError?<Notice tone="error">{query.error.message}<Button onClick={()=>void query.refetch()}>Thử lại</Button></Notice>:!map?<Notice tone="error">Không có bản đồ này trong lớp đã chọn.</Notice>:<>
 {isMapAuthoringRegion(region)&&grade===1?<RegionMapEditor regionId={region} releaseRevision={map.releaseRevision} available={map.available} onPublished={()=>query.refetch()}/>:<><PageHeader title={`${ADMIN_MAP_NAVIGATION.label} · ${map.nameVi} · Lớp ${grade}`} description={statusLabel[map.status]} icon={Map}/>
 {!map.implemented||!config?<Notice>Bản đồ chưa triển khai. Khi có runtime và nội dung xuất bản hợp lệ, có thể review và phát hành tại đây.</Notice>:<LegacyReview map={map} refresh={()=>query.refetch()}/>}</>}
 {map.implemented&&(!isAuthoredMapRegion(region)||map.available)&&<div className="flex flex-col gap-3"><p className="text-sm">Trạng thái phát hành: {statusLabel[map.status]}. Đóng không xóa game hay tiến độ.</p>{isAuthoredMapRegion(region)&&<StateAction map={map} refresh={()=>query.refetch()}/>}</div>}
 </>}
 </div>;
}

function LegacyReview({map,refresh}:{map:ManagedMap;refresh:()=>Promise<unknown>}){
 const query=useAdminQuery<{placements:MapPlacement[]}>(`/api/admin/region-maps/${encodeURIComponent(map.regionId)}`,0);
 const [ready,setReady]=useState(false);const config=mapReviewPreset(map.regionId)!;
 return <>{query.isPending?<LoadingSkeleton/>:query.isError?<Notice tone="error">{query.error.message}</Notice>:<RegionMapPreview config={config} placements={query.data?.placements||[]} nameVi={map.nameVi} onReadyChange={setReady}/>}{(ready||map.available)&&<StateAction map={map} refresh={refresh}/>}</>;
}
