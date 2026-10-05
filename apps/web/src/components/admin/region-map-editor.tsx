"use client";
import {RegionMapPreview} from './region-map-preview';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Map, ArrowLeft, Save, RefreshCw } from 'lucide-react';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/src/components/ui/card';
import { Field, FieldLabel, FieldDescription, FieldGroup } from '@/src/components/ui/field';
import { PageHeader, Notice, LoadingSkeleton } from '@/src/components/admin/ui';
import { useAdminQuery, useAdminMutation, useAdminIdentity } from '@/src/lib/admin-query';
import { RIVER_MAP_ASSETS, validateRegionMap, newRiverMapDraft, authoredMapPoints, type RegionMapConfig, type RegionMapRevision, type MapPlacement } from '../../../../../packages/shared-types/src/region-map';
interface AuthoringData {
  region: {region_id: string; name_vi: string; is_active: boolean};
  draft: RegionMapRevision | null;
  publishedRevisionId: string | null;
  placements: MapPlacement[];
  publication: {ready:boolean;reasons:string[];catalogFingerprint:string};
}
export function RegionMapEditor() {
  const url = '/api/admin/region-maps/subtraction_river';
  const query = useAdminQuery<AuthoringData>(url, 0);
  return <div className="flex flex-col gap-6">
    <PageHeader title="Bản đồ Sông Phép Trừ" description="Biên soạn đường đi từ các trạm trong Kho Admin, giữ lịch sử từng bản nháp." icon={Map}
      actions={<Button variant="outline" asChild><Link href="/curriculum"><ArrowLeft data-icon="inline-start" />Chương trình & kỹ năng</Link></Button>} />
    {query.isPending ? <LoadingSkeleton /> : query.isError ? <Notice tone="error">{query.error.message}<Button variant="outline" onClick={()=>void query.refetch()}>Thử lại</Button></Notice> : query.data ?
      <MapDraftForm data={query.data} url={url} refresh={()=>query.refetch()} /> : null}
  </div>;
}
function MapDraftForm({data,url,refresh}: {data:AuthoringData;url:string;refresh:()=>Promise<unknown>}) {
  const [config,setConfig] = useState<RegionMapConfig>(()=>data.draft?.config || newRiverMapDraft());
  const [revisionId,setRevisionId] = useState<string|null>(()=>data.draft?.revisionId || null);
  const [pattern,setPattern] = useState(()=>config.layout.heightPattern.join(', '));
  const [error,setError] = useState(''), [message,setMessage] = useState(''), [dirty,setDirty] = useState(!data.draft);
  const write = useAdminMutation(), identity=useAdminIdentity();
  const [manualQa,setManualQa]=useState(false);
  useEffect(()=>setManualQa(false),[config,pattern,revisionId,data.publication.catalogFingerprint,data.publishedRevisionId]);
  const busy=write.isPending;
  const stale=(data.draft?.revisionId || null)!==revisionId;
  const points=authoredMapPoints(config,data.placements,1080);
  async function enableAuthoring() {
    setError('');setMessage('');
    try {
      await write.mutateAsync({url,init:{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'enable-authoring'})}});
      await refresh();setMessage('Đã mở Sông trong form Tạo/Sửa/OCR. Bản đồ vẫn chờ xuất bản và phát hành.');
    } catch(e) {setError((e as Error).message);}
  }
  function layout(key: 'firstX'|'spacingX'|'tailBuffer'|'hopArc', value:number) {
    setConfig(current=>({...current,layout:{...current.layout,[key]:value}}));setDirty(true);setError('');setMessage('');
  }
  function restore() {const next=data.draft?.config || newRiverMapDraft();setConfig(next);setPattern(next.layout.heightPattern.join(', '));setRevisionId(data.draft?.revisionId || null);setDirty(false);setError('');setMessage('Đã nạp bản nháp hiện hành.');}
  async function save(event:React.FormEvent) {
    event.preventDefault();setError('');setMessage('');
    try {
      const numbers=pattern.split(',').map(part=>part.trim()).map(part=>part===''?NaN:Number(part));
      const validated=validateRegionMap({...config,layout:{...config.layout,heightPattern:numbers}});
      const response=await write.mutateAsync({url,init:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({config:validated,expectedRevisionId:revisionId})}});
      const result=await response.json() as {draft:RegionMapRevision};
      setRevisionId(result.draft.revisionId);setConfig(result.draft.config);setPattern(result.draft.config.layout.heightPattern.join(', '));setDirty(false);
      setMessage('Đã lưu bản nháp trong Admin. Chưa phát hành bản đồ cho bé.');await refresh();
    } catch(e) {setError((e as Error).message);}
  }
  async function publish() {
    if(!revisionId||dirty||stale||!manualQa||!data.publication.ready)return;
    setError('');setMessage('');
    try {
      const response=await write.mutateAsync({url:url+'/publish',init:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({expectedDraftRevisionId:revisionId,expectedPublishedRevisionId:data.publishedRevisionId,expectedCatalogFingerprint:data.publication.catalogFingerprint,manualQaConfirmed:true})}});
      const result=await response.json() as {mapRevisionId:string};
      setManualQa(false);setMessage(`Server đã xuất bản map revision ${result.mapRevisionId}.`);await refresh();
    }catch(e){setManualQa(false);setError((e as Error).message);await refresh();}
  }
  return <>
    <Notice>Cấu hình bản nháp có Canvas preview phía dưới. Tile v5 đã qua kiểm pixel mép nối, Founder Canvas/mobile QA còn pending; chưa xuất bản hoặc mở đảo cho bé.</Notice>
    {stale && <Notice tone="error">Có revision khác trên server. Nội dung đang sửa vẫn được giữ; tải dữ liệu rồi chọn “Nạp bản hiện hành” để thay form khi bạn đã sẵn sàng.</Notice>}
    {error && <Notice tone="error">{error}</Notice>}{message && <Notice>{message}</Notice>}
    <Card><CardHeader><CardTitle>Biên soạn game Sông</CardTitle><CardDescription>{data.region.is_active?'Sông đã có thể chọn trong form Tạo/Sửa/OCR.':'Mở vùng biên soạn để tạo trạm đầu tiên trong Kho game.'}</CardDescription></CardHeader><CardContent className="flex flex-col gap-3">
      {!data.region.is_active&&<Button type="button" disabled={busy||!identity||!['admin','editor'].includes(identity.role)} onClick={()=>void enableAuthoring()}>Mở Sông để biên soạn game</Button>}
      {data.region.is_active&&<Button variant="outline" asChild><Link href="/games/new">Tạo game Sông trong Kho Admin</Link></Button>}
      <p className="text-sm text-muted-foreground">Vùng biên soạn và quyền chơi của bé được kiểm riêng. Game và bản đồ cần qua preview, xuất bản và gate phát hành.</p>
    </CardContent></Card>
    <form onSubmit={save} className="flex flex-col gap-6">
      <Card><CardHeader><CardTitle>Đường đi trên cầu ngang</CardTitle><CardDescription>15 trạm là nội dung đã duyệt; số node thực tế lấy từ placements Admin, không cố định trong hình nền.</CardDescription></CardHeader>
        <CardContent className="flex flex-col gap-5"><FieldGroup>
          <Field><FieldLabel htmlFor="river-background">Background canonical</FieldLabel><Input id="river-background" value={config.backgroundAssetId} disabled={busy} onChange={e=>{setConfig({...config,backgroundAssetId:e.target.value});setDirty(true);setMessage('');}} /><FieldDescription>Mã tile Sông, không nhập URL. Preview dùng tile runtime riêng của Sông; seam và layout phải đạt trước publish.</FieldDescription><div className="flex flex-wrap gap-2">{Object.keys(RIVER_MAP_ASSETS).map(id=><Button key={id} type="button" size="sm" variant={config.backgroundAssetId===id?'default':'outline'} disabled={busy} onClick={()=>{setConfig({...config,backgroundAssetId:id});setDirty(true);setMessage('');}}>Tile {id.split('_').at(-1)} — {RIVER_MAP_ASSETS[id].nativeSeamReady?'mép khớp':'candidate'}</Button>)}</div></Field>
          <div className="grid gap-5 sm:grid-cols-2">{([
            ['firstX','Vị trí trạm đầu',240,600],['spacingX','Khoảng cách ngang giữa trạm',260,440],['tailBuffer','Khoảng trống cuối tuyến',260,600],['hopArc','Độ cao cung nhảy',20,100],
          ] as const).map(([key,label,min,max])=><Field key={key}><FieldLabel htmlFor={'river-'+key}>{label}</FieldLabel><Input id={'river-'+key} type="number" min={min} max={max} step={1} value={Number.isFinite(config.layout[key])?config.layout[key]:''} disabled={busy} onChange={e=>layout(key,e.target.value===''?NaN:Number(e.target.value))} /><FieldDescription>{min}–{max}px trong hệ tọa độ cao1080.</FieldDescription></Field>)}</div>
          <Field><FieldLabel htmlFor="river-pattern">Nhịp cao độ đường đi</FieldLabel><Input id="river-pattern" value={pattern} disabled={busy} onChange={e=>{const value=e.target.value;setPattern(value);setDirty(true);setMessage('');const parsed=value.split(',').map(x=>x.trim()===''?NaN:Number(x.trim()));if(parsed.every(Number.isFinite))setConfig({...config,layout:{...config.layout,heightPattern:parsed}});}} /><FieldDescription>Các số320–820 cách nhau bởi dấu phẩy, lặp theo tuyến. Chênh hai vị trí liên tiếp tối đa180px. Không đổi cấu trúc/bảng tên node đã duyệt.</FieldDescription></Field>
        </FieldGroup>
        <div className="flex flex-wrap gap-3"><Button type="submit" disabled={busy||!dirty||!identity||!['admin','editor'].includes(identity.role)}><Save data-icon="inline-start" />{busy?'Đang lưu…':'Lưu bản nháp mới'}</Button><Button type="button" variant="outline" disabled={busy} onClick={()=>void refresh()}><RefreshCw data-icon="inline-start" />Tải dữ liệu server</Button><Button type="button" variant="outline" disabled={busy} onClick={restore}>Nạp bản hiện hành vào form</Button></div>
        {dirty && <p className="text-sm text-muted-foreground">Có thay đổi chưa lưu. Tải dữ liệu server giữ phần đang sửa; nạp bản hiện hành sẽ thay nội dung form.</p>}
        <details className="text-sm"><summary className="cursor-pointer">Revision</summary><p className="break-all">Bản nháp: {revisionId||'Chưa lưu'} · Đã publish: {data.publishedRevisionId||'Chưa có'}</p></details>
        </CardContent></Card>
      <Card><CardHeader><CardTitle>Trạm trong Kho Admin ({points.length})</CardTitle><CardDescription>Mã game, revision và thứ tự lấy từ database hiện hành. Chưa có trạm thì bảng rỗng; không thêm game Rừng/Cộng thay thế.</CardDescription></CardHeader><CardContent>
        {points.length===0?<p>Chưa có placement ở Sông. Các game sẽ được tạo/configure trong Kho Admin khi triển khai từng màn.</p>:<div className="overflow-x-auto"><table className="w-full text-left text-sm"><caption className="sr-only">Dữ liệu vị trí các trạm Sông trong hệ tọa độ1080</caption><thead><tr>{['Thứ tự','Trạm','Trạng thái','Vị trí x/y','Revision'].map(t=><th key={t} className="p-3">{t}</th>)}</tr></thead><tbody>{points.map(point=><tr key={point.placementId} className="border-t"><td className="p-3">{point.order}</td><td className="p-3"><Link className="underline" href={`/games/${encodeURIComponent(point.levelId)}/edit`}>{point.nameVi}</Link>{point.isBoss?' · Boss':''}</td><td className="p-3">{point.status}</td><td className="p-3">{point.x} / {Math.round(point.y)}</td><td className="max-w-64 break-all p-3">{point.contentVersionId}</td></tr>)}</tbody></table></div>}
      </CardContent></Card>
    </form>
    <Card><CardHeader><CardTitle>Xuất bản bản đồ đã kiểm tra</CardTitle><CardDescription>Chỉ chuyển con trỏ map sang revision đã lưu. Game, placements và tiến độ của bé giữ theo quy trình riêng trong Admin.</CardDescription></CardHeader><CardContent className="flex flex-col gap-4">
      {data.publication.reasons.length>0?<ul className="list-disc pl-5 text-sm space-y-2">{data.publication.reasons.map(reason=><li key={reason}>{reason}</li>)}</ul>:<p>Server đã kiểm tra điều kiện kỹ thuật và tuyến trạm.</p>}
      {(dirty||stale)&&<p className="text-sm">Cần lưu và nạp đúng revision trước khi xuất bản.</p>}
      <label className="flex items-start gap-3 text-sm"><input type="checkbox" className="mt-1" checked={manualQa} disabled={busy||dirty||stale||!data.publication.ready} onChange={e=>setManualQa(e.target.checked)}/><span>Tôi đã manual QA bản nháp này trong Canvas: mép nối, node/bảng tên, nhân vật, cuộn đường và resize trên thiết bị cần hỗ trợ.</span></label>
      <Button type="button" disabled={busy||dirty||stale||!revisionId||!manualQa||!data.publication.ready||identity?.role!=='admin'} onClick={()=>void publish()}>Xuất bản revision map</Button>
      <p className="text-sm text-muted-foreground">Nếu game/revision/thứ tự thay đổi trong lúc kiểm tra, server từ chối và yêu cầu kiểm lại. Không tự mở vùng hay mở khóa đảo cho bé.</p>
    </CardContent></Card>
    <RegionMapPreview config={{...config,layout:{...config.layout,heightPattern:pattern.split(',').map(x=>x.trim()===''?NaN:Number(x.trim()))}}} placements={data.placements}/>
  </>;
}
