"use client";
import {useEffect,useMemo,useRef,useState} from 'react';
import {Button} from '@/src/components/ui/button';
import {Card,CardHeader,CardTitle,CardContent,CardDescription} from '@/src/components/ui/card';
import {Notice} from '@/src/components/admin/ui';
import {useAdminQuery} from '@/src/lib/admin-query';
import {type RegionMapConfig,type MapPlacement} from '../../../../../packages/shared-types/src/region-map';
import {validateMapReviewConfig} from '../../../../../packages/shared-types/src/region-map-presets';
import {type MapPreviewProgress} from '../../../../../packages/shared-types/src/region-map-preview';
type Session={sessionId:string;gameOrigin:string};
export function RegionMapPreview({config,placements,onReadyChange,nameVi='Sông Phép Trừ',allowLayoutGuide=false}:{config:RegionMapConfig;placements:MapPlacement[];nameVi?:string;allowLayoutGuide?:boolean;onReadyChange?:(ready:boolean)=>void}){
 const query=useAdminQuery<Session>('/api/admin/games/preview-config',0);
 const frame=useRef<HTMLIFrameElement>(null),serial=useRef(0),activeVersion=useRef(''),renderedVersion=useRef('');
 const [origin,setOrigin]=useState(''),[ready,setReady]=useState(false),[running,setRunning]=useState(false),[failed,setFailed]=useState(false),[restart,setRestart]=useState(0);
 const [message,setMessage]=useState('Đang kết nối Canvas…'),[heroId,setHeroId]=useState('chibi_bo_superman'),[repeatMode]=useState<'native'|'mirror'>('native');
 const [progress,setProgress]=useState<MapPreviewProgress>('start'),[viewport,setViewport]=useState('16 / 9');
 const [canvasViewport,setCanvasViewport]=useState('');
 const [layoutGuide,setLayoutGuide]=useState(false);
 const guideActive=allowLayoutGuide&&placements.length===0&&layoutGuide;
 const json=JSON.stringify(config),placementJson=JSON.stringify(placements);
 const validation=useMemo(()=>{try{validateMapReviewConfig(config);return '';}catch(e){return (e as Error).message;}},[json]);
 const session=query.data;
 useEffect(()=>{setOrigin(window.location.origin);},[]);
 useEffect(()=>{
  if(!session)return;
  const receive=(event:MessageEvent)=>{
   const b=event.data;if(event.source!==frame.current?.contentWindow||event.origin!==session.gameOrigin||b?.sessionId!==session.sessionId)return;
   if(b.type==='MAP_PREVIEW_READY'){setReady(true);return;}
   if(b.versionId!==activeVersion.current)return;
   if(b.type==='MAP_PREVIEW_RUNNING'){renderedVersion.current=b.versionId;setRunning(true);setFailed(false);setMessage(b.message||'Đã dựng bản đồ.');}
   if(b.type==='MAP_PREVIEW_FOCUS')setMessage(b.message||'Đã focus trạm.');
   if(b.type==='MAP_PREVIEW_VIEWPORT')setCanvasViewport(b.message||'');
   if(b.type==='MAP_PREVIEW_ERROR'){setRunning(false);setFailed(true);setMessage(b.message||'Chưa dựng được Canvas.');}
  };
  window.addEventListener('message',receive);
  return()=>{window.removeEventListener('message',receive);frame.current?.contentWindow?.postMessage({type:'MAP_PREVIEW_STOP',sessionId:session.sessionId},session.gameOrigin);};
 },[session,restart]);
 useEffect(()=>{
  if(!session||ready)return;
  const ping=()=>frame.current?.contentWindow?.postMessage({type:'MAP_PREVIEW_PING',sessionId:session.sessionId},session.gameOrigin);
  const timer=setInterval(ping,1000);const deadline=setTimeout(()=>{setFailed(true);setMessage('Canvas chưa kết nối. Bấm Mở lại Canvas để thử lại.');},15000);ping();
  return()=>{clearInterval(timer);clearTimeout(deadline);};
 },[session,ready,restart]);
 useEffect(()=>{
  if(!session||!ready)return;
  setRunning(false);setFailed(false);setCanvasViewport('');
  if(validation){frame.current?.contentWindow?.postMessage({type:'MAP_PREVIEW_STOP',sessionId:session.sessionId},session.gameOrigin);setMessage(validation);return;}
  setMessage('Đang dựng cấu hình bản đồ…');
  const timer=setTimeout(()=>{
   const versionId='map-draft-'+ ++serial.current;activeVersion.current=versionId;
   frame.current?.contentWindow?.postMessage({type:'MAP_PREVIEW_START',sessionId:session.sessionId,versionId,config,placements,heroId,repeatMode,progress,layoutGuide:guideActive},session.gameOrigin);
  },180);
  const deadline=setTimeout(()=>{if(renderedVersion.current===activeVersion.current&&activeVersion.current)return;setFailed(true);setMessage('Canvas chưa dựng xong. Bấm Mở lại Canvas để thử lại.');},25000);
  return()=>{clearTimeout(timer);clearTimeout(deadline);activeVersion.current='';frame.current?.contentWindow?.postMessage({type:'MAP_PREVIEW_STOP',sessionId:session.sessionId},session.gameOrigin);};
 },[session,ready,json,placementJson,heroId,repeatMode,progress,restart,validation,guideActive]);
 useEffect(()=>{onReadyChange?.(running&&!failed&&!validation);},[running,failed,validation,onReadyChange]);
 return <Card><CardHeader><CardTitle>Review bản đồ · {nameVi}</CardTitle><CardDescription>Xem đường đi, các trạm và vị trí nhân vật trước khi phát hành. Review không thay đổi tiến độ của bé.</CardDescription></CardHeader><CardContent className="flex flex-col gap-4">
  <div className="flex flex-wrap gap-4"><label className="flex items-center gap-2 text-sm">Nhân vật mẫu<select className="rounded border p-2" value={heroId} onChange={e=>setHeroId(e.target.value)}><option value="chibi_bo_superman">Bo</option><option value="chibi_miu_cat">Miu</option><option value="chibi_dino">Dino</option></select></label></div>
  <div className="flex flex-wrap gap-4"><label className="flex items-center gap-2 text-sm">Tiến độ mô phỏng<select className="rounded border p-2" value={progress} onChange={e=>setProgress(e.target.value as MapPreviewProgress)}><option value="start">Bắt đầu tuyến</option><option value="middle">Giữa tuyến</option><option value="complete">Hoàn thành tuyến</option></select></label><label className="flex items-center gap-2 text-sm">Tỉ lệ khung preview<select className="rounded border p-2" value={viewport} onChange={e=>setViewport(e.target.value)}><option value="16 / 9">Desktop16:9</option><option value="4 / 3">Tablet4:3</option><option value="19.5 / 9">Điện thoại ngang19.5:9</option><option value="9 / 16">Điện thoại dọc9:16</option></select></label></div>
  <p className="text-sm text-muted-foreground">Kéo ngang để xem các trạm và đường nối. Có thể chọn tiến độ hoặc kích thước màn hình để review; thao tác này không thay đổi tiến độ của bé.</p>
  <p className="text-sm text-muted-foreground" aria-live="polite">{canvasViewport?`Canvas ${canvasViewport} · thu phóng FIT theo khung.`:'Đang chờ kích thước Canvas.'} {viewport==='9 / 16'?'Khung dọc giữ bản đồ ngang như game; không có bố cục chơi dọc. ':''}Khung giả lập không thay thế kiểm tra cảm ứng và độ đọc trên thiết bị thật.</p>
  {allowLayoutGuide&&placements.length===0&&<div className="flex flex-col items-start gap-3"><p className="text-sm">Chưa có trạm Admin trong tuyến. Có thể bật 15 trạm minh họa để xem bố cục, node và mép lặp.</p><Button type="button" variant="outline" aria-pressed={guideActive} onClick={()=>setLayoutGuide(value=>!value)}>{guideActive?'Về tuyến Admin':'Xem 15 trạm minh họa'}</Button></div>}
  {guideActive&&<Notice tone="warning">Đang minh họa bố cục. Các trạm này không phải game Admin, không được lưu/xuất bản và không ghi tiến độ.</Notice>}
  {query.isError&&<Notice tone="error">{query.error.message}<Button variant="outline" onClick={()=>void query.refetch()}>Thử kết nối lại</Button></Notice>}
  {validation&&<Notice tone="error">{validation}</Notice>}
  <div className="relative overflow-hidden rounded-xl bg-muted" style={{aspectRatio:viewport}}>{session&&origin&&<iframe key={restart} ref={frame} title={`Canvas xem trước ${nameVi}`} className="absolute inset-0 size-full border-0" src={`${session.gameOrigin}/map-preview.html#${new URLSearchParams({origin,session:session.sessionId})}`} onLoad={()=>{setReady(false);setRunning(false);setFailed(false);}}/>}{!running&&<div className="absolute inset-0 flex items-center justify-center bg-muted/95 p-6 text-center text-sm">{message}</div>}</div>
  <div className="flex items-center justify-between gap-4"><p className="text-sm" aria-live="polite">{message}</p><Button type="button" variant="outline" onClick={()=>{setReady(false);setRunning(false);setFailed(false);setRestart(v=>v+1);setMessage('Đang kết nối lại…');}}>{failed?'Thử lại Canvas':'Mở lại Canvas'}</Button></div>
 </CardContent></Card>;
}
