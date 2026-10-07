"use client";
import {useState} from 'react';
import {Notice,LoadingSkeleton} from './ui';
import {RegionMapPreview} from './region-map-preview';
import {useAdminQuery} from '@/src/lib/admin-query';
import {mapReviewPreset} from '../../../../../packages/shared-types/src/region-map-presets';
import type {MapPlacement} from '../../../../../packages/shared-types/src/region-map';

/** Layout illustration only, local to the read-only Admin preview. Never a game catalog,
 * persisted placement, publish payload, or client/offline fallback. */
const designNames=['Cổng ghép hình','Robot soi lỗi','Bưu điện phân hình','Xưởng ghép tranh','Kệ trên và dưới','Tàu trước và sau','Hai bên đài phun','Quà vuông','Đơn hàng cần trục','Kho khối','Bức tranh khu phố','Trạm phát thanh','Cửa hàng cùng hình','Ghép khối với đồ thật','Robot giao hàng theo mốc','Sân khấu','Kiến trúc sư nhí','Hình còn thiếu','Robot khai trương'];
const designPlacements:MapPlacement[]=designNames.map((nameVi,i)=>({placementId:`design-hk-${i+1}`,levelId:`design-hk-${i+1}`,contentVersionId:'design-only',order:i+1,nameVi,status:'published',isBoss:i===designNames.length-1}));

export function ShapeCityMapReview(){
 const [mode,setMode]=useState<'design'|'admin'>('design');
 const query=useAdminQuery<{placements:MapPlacement[]}>('/api/admin/region-maps/shape_city',0);
 return <>
  <Notice>Bản đồ đang xây dựng, chưa phát hành cho bé. Bố cục thiết kế minh họa 18 trạm và 1 boss theo plan; không phải game đã tạo hoặc xuất bản trong Kho game. Nền V1 cần duyệt mỹ thuật và mép nối trước khi phát hành.</Notice>
  <label className="flex flex-wrap items-center gap-3 font-medium">Nội dung review<select className="rounded-md border bg-background p-2" value={mode} onChange={e=>setMode(e.target.value as 'design'|'admin')}><option value="design">Bố cục thiết kế — 19 vị trí minh họa</option><option value="admin">Trạm thật từ Admin</option></select></label>
  {mode==='design'?<RegionMapPreview config={mapReviewPreset('shape_city')!} placements={designPlacements} nameVi="Thành Phố Hình Khối · bố cục minh họa"/>:query.isPending?<LoadingSkeleton/>:query.isError?<Notice tone="error">{query.error.message}</Notice>:<><p className="text-sm text-muted-foreground">Danh sách từ Admin: {query.data?.placements.length||0} placement. Không dùng vị trí minh họa thay cho dữ liệu Admin.</p><RegionMapPreview config={mapReviewPreset('shape_city')!} placements={query.data?.placements||[]} nameVi="Thành Phố Hình Khối · trạm Admin"/></>}
 </>;
}
