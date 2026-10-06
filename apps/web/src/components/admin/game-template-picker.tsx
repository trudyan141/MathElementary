'use client';
import {useCallback,useEffect,useLayoutEffect,useMemo,useRef,useState,type ReactNode} from 'react';
import {createPortal} from 'react-dom';
import {useSavedAdminFilters} from './use-saved-admin-filters';
import {CheckCircle2,ChevronDown,Gamepad2,ImageIcon,Loader2,RotateCcw} from 'lucide-react';
import {Modal,Notice} from './ui';
import {Button} from '@/src/components/ui/button';
import {Input} from '@/src/components/ui/input';
import {Field,FieldGroup,FieldLabel} from '@/src/components/ui/field';
import {Card,CardHeader,CardTitle,CardDescription,CardContent,CardFooter} from '@/src/components/ui/card';
import {Badge} from '@/src/components/ui/badge';
import {Skeleton} from '@/src/components/ui/skeleton';
import {cn} from '@/src/lib/utils';
import {GAME_TEMPLATES} from '@/src/lib/game-builder';
import {templateCategory,templateDescription,templateReferences,templateSearchText,type GameTemplate} from '@/src/lib/game-template-presentation';
import {cachedThumbnail} from '@/src/lib/template-thumbnail-client';
import {TemplateGalleryClient,type GalleryStorageInfo} from '@/src/lib/template-gallery-client';

const fold=(s:string)=>s.toLocaleLowerCase('vi').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
const ESTIMATED_ROW=360,GAP=20,INSET=8;
function MeasuredGalleryRow({rowKey,top,columns,onMeasure,children}:{rowKey:string;top:number;columns:number;onMeasure:(key:string,height:number)=>void;children:ReactNode}){
 const node=useRef<HTMLDivElement>(null);
 useLayoutEffect(()=>{
  if(!node.current)return;
  const element=node.current,measure=()=>onMeasure(rowKey,Math.ceil(element.getBoundingClientRect().height));
  measure();const observer=new ResizeObserver(measure);observer.observe(element);return()=>observer.disconnect();
 },[rowKey,onMeasure]);
 return <div ref={node} className="grid items-start" style={{position:'absolute',top,left:INSET,right:INSET,gap:GAP,gridTemplateColumns:`repeat(${columns},minmax(0,1fr))`}}>{children}</div>;
}
function CachedGameImage({source,name,id,onError}:{source:string;name:string;id:string;onError:()=>void}){
 const host=useRef<HTMLDivElement>(null);
 useLayoutEffect(()=>{const img=cachedThumbnail(source,'Màn chơi mẫu: '+name,id);img.addEventListener('error',onError);host.current?.replaceChildren(img);if(img.complete&&!img.naturalWidth)onError();return()=>{img.removeEventListener('error',onError);img.remove();};},[source,name,id,onError]);
 return <div ref={host} className="size-full"/>;
}
function ThumbnailSkeleton({active}:{active:boolean}){
 return <div className="flex size-full flex-col items-center justify-center gap-3 px-6" aria-hidden="true">
  <div className="flex w-full max-w-40 items-end justify-center gap-3">
   <Skeleton className="h-10 w-10 rounded-full"/>
   <Skeleton className="h-16 w-14 rounded-lg"/>
   <Skeleton className="h-12 w-10 rounded-full"/>
  </div>
  <Skeleton className="h-2 w-3/4 max-w-44"/>
  <span className="flex items-center gap-2 text-xs text-muted-foreground">{active&&<Loader2 className="size-3 animate-spin"/>}{active?'Đang tạo ảnh mẫu…':'Đang tải ảnh mẫu…'}</span>
 </div>;
}
const GALLERY_FILTER_DEFAULTS={search:'',category:'all',attention:'all'};
function normalizeGalleryFilters(raw:unknown){
 const data=raw&&typeof raw==='object'?raw as Record<string,unknown>:{};
 const categories=new Set(GAME_TEMPLATES.map(templateCategory));
 return {search:typeof data.search==='string'?data.search:'',category:typeof data.category==='string'&&categories.has(data.category)?data.category:'all',attention:data.attention==='needs'?'needs':'all'};
}
function Gallery({selectedId,onSelect,onClose}:{selectedId:string;onSelect:(template:GameTemplate)=>void;onClose:()=>void}){
 const filters=useSavedAdminFilters('game-template-gallery',GALLERY_FILTER_DEFAULTS,normalizeGalleryFilters);
 const {search,category}=filters.value;const attention=filters.value.attention==='needs';
 const [images,setImages]=useState<Record<string,string>>({}),[failed,setFailed]=useState<Record<string,boolean>>({});
 const [status,setStatus]=useState('Đang tải ảnh game đã lưu…'),[tone,setTone]=useState<'loading'|'ready'|'error'>('loading'),[activeId,setActiveId]=useState<string>();
 const [storageInfo,setStorageInfo]=useState<GalleryStorageInfo>();
 const positioned=useRef(false),filtersInitialized=useRef(false);
 const viewport=useRef<HTMLDivElement>(null),host=useRef<HTMLDivElement>(null),client=useRef<TemplateGalleryClient>();
 const [windowSize,setWindowSize]=useState({columns:3,width:0,height:540,top:0});
 const [rowHeights,setRowHeights]=useState<Record<string,number>>({});
 const measureRow=useCallback((key:string,height:number)=>setRowHeights(previous=>previous[key]===height?previous:{...previous,[key]:height}),[]);
 const categories=useMemo(()=>[...new Set(GAME_TEMPLATES.map(templateCategory))],[]);
 const filtered=useMemo(()=>GAME_TEMPLATES.filter(t=>(category==='all'||templateCategory(t)===category)&&fold(templateSearchText(t)).includes(fold(search).trim())&&(!attention||failed[t.id]||storageInfo?.cards[t.id]?.lastError||storageInfo?.cards[t.id]?.freshness!=='fresh')),[search,category,attention,failed,storageInfo]);
 const rowLayout=useMemo(()=>{
  let offset=INSET;
  const items=Array.from({length:Math.ceil(filtered.length/windowSize.columns)},(_,row)=>{
   const templates=filtered.slice(row*windowSize.columns,(row+1)*windowSize.columns);
   const key=windowSize.width+'|'+windowSize.columns+'|'+templates.map(t=>t.id).join(',');
   const height=rowHeights[key]??ESTIMATED_ROW;
   const entry={row,key,templates,top:offset,height};offset+=height+GAP;return entry;
  });
  return {items,height:Math.max(INSET*2,offset-GAP+INSET)};
 },[filtered,windowSize.columns,windowSize.width,rowHeights]);
 const firstVisible=Math.max(0,rowLayout.items.findIndex(row=>row.top+row.height>=windowSize.top));
 const lastVisible=rowLayout.items.findIndex(row=>row.top>windowSize.top+windowSize.height);
 const start=Math.max(0,firstVisible-1),end=Math.min(rowLayout.items.length,(lastVisible<0?rowLayout.items.length:lastVisible)+1);
 const visible=useMemo(()=>{
  const onscreen=rowLayout.items.slice(firstVisible,lastVisible<0?undefined:lastVisible).flatMap(row=>row.templates);
  const overscan=rowLayout.items.slice(start,end).flatMap(row=>row.templates);
  return [...onscreen.filter(t=>t.id===selectedId),...onscreen.filter(t=>t.id!==selectedId),...overscan.filter(t=>!onscreen.includes(t))];
 },[rowLayout,firstVisible,lastVisible,start,end,selectedId]);
 useEffect(()=>{
  const node=viewport.current;if(!node)return;
  const update=()=>{
   const width=node.clientWidth-INSET*2,columns=width>=1120?4:width>=780?3:width>=500?2:1;
   if(!positioned.current){positioned.current=true;node.scrollTop=Math.floor(Math.max(0,GAME_TEMPLATES.findIndex(t=>t.id===selectedId))/columns)*(ESTIMATED_ROW+GAP)+INSET;}
   setWindowSize({columns,width:Math.round(width),height:node.clientHeight,top:node.scrollTop});
  };
  update();const observer=new ResizeObserver(update);observer.observe(node);return()=>observer.disconnect();
 },[]);
 useEffect(()=>{
  if(!filtersInitialized.current){filtersInitialized.current=true;return;}
  if(viewport.current)viewport.current.scrollTop=0;setWindowSize(v=>({...v,top:0}));
 },[search,category,attention]);
 useEffect(()=>{
  if(!host.current)return;
  const worker=new TemplateGalleryClient(host.current,(id,image)=>{setImages(v=>({...v,[id]:image}));setFailed(v=>{const next={...v};delete next[id];return next;});},id=>setFailed(v=>({...v,[id]:true})),()=>{setImages({});setFailed({});},(text,state)=>{setStatus(text);setTone(state);},setActiveId,setStorageInfo);
  client.current=worker;return()=>{worker.destroy();client.current=undefined;};
 },[]);
 useEffect(()=>client.current?.setVisible(visible),[visible]);
 const loaded=filtered.filter(t=>images[t.id]).length;
 return <Modal title="Thư viện mini game" onClose={onClose} className="flex h-[min(900px,94dvh)] max-w-[1360px] flex-col overflow-hidden" contentClassName="min-h-0 flex-1">
  <div className="flex min-h-0 flex-1 flex-col gap-3" onChange={e=>e.stopPropagation()}>
   <p className="shrink-0 text-sm text-muted-foreground">Mã mẫu (A02, number-line…) xác định loại mini game. Mã màn (nf_008, av_001…) xác định bài trên đảo. Gõ một trong hai mã để đối chiếu plan; các màn tham chiếu bên dưới lấy từ catalog gốc.</p>
   <FieldGroup className="grid shrink-0 gap-3 sm:grid-cols-[minmax(0,1fr)_240px]">
    <Field><FieldLabel htmlFor="template-gallery-search">Tìm theo tên, mã mẫu hoặc mã màn</FieldLabel><Input autoFocus id="template-gallery-search" placeholder="A02, nf_008, av_001, kéo thả…" value={search} onChange={e=>filters.update({search:e.target.value})}/></Field>
    <Field><FieldLabel htmlFor="template-gallery-category">Nhóm kiến thức</FieldLabel><select id="template-gallery-category" className="h-9 rounded-md border border-input bg-background px-3 text-sm" value={category} onChange={e=>filters.update({category:e.target.value})}><option value="all">Tất cả nhóm</option>{categories.map(group=><option key={group}>{group}</option>)}</select></Field>
   </FieldGroup>
   <div className="flex shrink-0 flex-wrap items-center gap-3">
    <p className="text-sm text-muted-foreground">{filtered.length} mẫu · {loaded} ảnh trong danh sách · {Object.values(failed).filter(Boolean).length} tải lỗi</p>
    <Button type="button" variant={attention?'default':'outline'} size="sm" aria-pressed={attention} onClick={()=>filters.update({attention:attention?'all':'needs'})}>Chỉ mẫu cần đồng bộ</Button>
    <Button type="button" variant="outline" size="sm" onClick={()=>client.current?.syncChanged(Object.keys(failed).filter(id=>failed[id]))}>Đồng bộ ảnh lệch/thiếu</Button>
    <Button type="button" variant="ghost" size="sm" onClick={()=>client.current?.refresh()}>Tải lại danh sách</Button>
    <Button type="button" variant="ghost" size="sm" onClick={()=>client.current?.continueBatch()}>Tiếp tục ảnh thiếu</Button>
    <Button type="button" variant="ghost" size="sm" onClick={()=>client.current?.retry()}><RotateCcw data-icon="inline-start"/>Tạo lại toàn bộ ảnh</Button>
   </div>
   {storageInfo&&<details className="shrink-0 text-xs text-muted-foreground"><summary className="cursor-pointer">Kho WebP: {storageInfo.mode==='r2'?'Cloudflare R2':storageInfo.mode==='local'?'Ổ đĩa local':'Chưa cấu hình'} · {storageInfo.available}/{storageInfo.total} ảnh xem được · {storageInfo.fresh} đúng phiên bản · {storageInfo.stale} ảnh cũ · {storageInfo.missing} thiếu</summary><p className="mt-2 break-all">{storageInfo.location}</p><p className="mt-1">Ảnh cũ của đúng mã mẫu vẫn hiển thị. Chỉ đồng bộ những mẫu có cấu hình, scene, asset hoặc font thay đổi.</p></details>}
   {tone==='error'&&<div className="shrink-0"><Notice tone="warning">{status} Bạn vẫn có thể chọn mẫu và chơi thử trong form.</Notice></div>}
   <div ref={viewport} tabIndex={0} aria-label="Danh sách mini game, cuộn để xem thêm" className="min-h-0 flex-1 overflow-y-auto overscroll-contain focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring" style={{scrollbarGutter:'stable'}} onScroll={e=>{const next=e.currentTarget.scrollTop;setWindowSize(v=>v.top===next?v:{...v,top:next});}}>
    {!filtered.length?<p role="status" className="py-12 text-center text-muted-foreground">Không có mẫu phù hợp. Thử từ khóa hoặc nhóm khác.</p>:<div role="list" style={{height:rowLayout.height,position:'relative'}}>
     {rowLayout.items.slice(start,end).map(({row,key,templates,top})=>{
      return <MeasuredGalleryRow key={key} rowKey={key} top={top} columns={windowSize.columns} onMeasure={measureRow}>
       {templates.map((t,index)=>{
        const card=storageInfo?.cards[t.id];
        const selected=selectedId===t.id,busy=activeId===t.id,unavailable=!busy&&!images[t.id]&&(failed[t.id]||tone==='error'),references=templateReferences(t);
        const forest=references.filter(level=>level.region==='Rừng Số Học'),addition=references.filter(level=>level.region==='Làng Phép Cộng');
        return <Card key={t.id} role="listitem" aria-setsize={filtered.length} aria-posinset={row*windowSize.columns+index+1} className={cn('flex min-w-0 flex-col overflow-hidden transition-shadow hover:shadow-md',selected&&'ring-2 ring-primary')}>
         <button type="button" aria-label={'Chọn mẫu '+t.id+' — '+t.name} aria-pressed={selected} className="flex w-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring" onClick={()=>onSelect(t)}>
          <CardContent className="w-full shrink-0 p-0"><div className="relative flex h-[150px] items-center justify-center border-b bg-muted/30" aria-busy={busy||(!images[t.id]&&!unavailable)}>
           {images[t.id]?<CachedGameImage source={images[t.id]} name={t.name} id={t.id} onError={()=>{setImages(v=>{const next={...v};if(card?.backupSrc&&next[t.id]!==card.backupSrc)next[t.id]=card.backupSrc;else delete next[t.id];return next;});client.current?.imageFailed(t.id);}}/>:unavailable?<div className="flex flex-col items-center gap-2 px-4 text-center text-xs text-muted-foreground"><ImageIcon aria-hidden className="size-6"/><span>Chưa có ảnh mẫu</span><span>Vẫn có thể chọn và chơi thử</span></div>:<ThumbnailSkeleton active={activeId===t.id}/>}
           {busy&&images[t.id]&&<div role="status" className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-2 bg-background/90 px-4 py-2 text-sm"><Loader2 aria-hidden className="size-4 shrink-0 animate-spin"/>Đang chụp lại ảnh {t.id}…</div>}
          </div></CardContent>
          <CardHeader className="min-w-0 gap-2 p-3">
           <div className="flex flex-wrap gap-2"><Badge variant="secondary">Mã mẫu: {t.id}</Badge><Badge variant="outline" className="w-fit max-w-full">{templateCategory(t)}</Badge></div>
           {card&&<div className="flex flex-col gap-1"><Badge variant={failed[t.id]?'destructive':card.freshness==='fresh'?'secondary':'outline'}>{failed[t.id]?'Lỗi tải ảnh':card.freshness==='fresh'?'Ảnh đúng phiên bản':card.freshness==='stale'?'Ảnh cũ — cần đồng bộ':'Chưa có ảnh'}</Badge>{card.reasons.map(reason=><p key={reason} className="text-xs text-muted-foreground">{reason}</p>)}{card.lastError&&<p className="break-words text-xs text-destructive">{card.lastError.stage} · {card.lastError.code}: {card.lastError.message}</p>}{card.storedAt&&<p className="text-xs text-muted-foreground">Ảnh lưu: {new Date(card.storedAt).toLocaleString('vi-VN')}</p>}<details className="text-xs text-muted-foreground"><summary>Chi tiết phiên bản ảnh</summary><p className="mt-1 break-all">Ảnh lưu: {card.storedRevision||'Chưa có'} · {card.storedFingerprint||'Legacy/chưa có fingerprint'}</p><p className="mt-1 break-all">Mẫu hiện tại: {card.fingerprint}</p></details></div>}
           <CardTitle className="text-sm leading-5">{t.name}</CardTitle>
           <CardDescription className="text-xs leading-5">{templateDescription(t)}</CardDescription>
           {forest.length>0&&<div className="flex flex-col gap-1 text-xs leading-5"><span className="font-medium">Màn Rừng Số Học:</span>{forest.map(level=><span key={level.id}><strong>{level.id}</strong> — {level.name}</span>)}</div>}
           {addition.length>0&&<p className="text-xs leading-5" title={addition.map(level=>`${level.id} — ${level.name}`).join('\n')}><span className="font-medium">Màn Làng Phép Cộng: </span>{addition.map(level=>level.id).join(', ')}</p>}
          </CardHeader>
         </button>
         <CardFooter className="shrink-0 flex-wrap justify-between gap-2 border-t px-3 py-2">
          <Button type="button" size="sm" variant="ghost" disabled={busy} aria-busy={busy} aria-label={busy?'Đang chụp lại ảnh '+t.id:'Thử lại ảnh '+t.id} onClick={()=>client.current?.retry(t.id)}>{busy?<Loader2 aria-hidden data-icon="inline-start" className="animate-spin"/>:<RotateCcw aria-hidden data-icon="inline-start"/>}{busy?'Đang chụp…':'Đồng bộ ảnh này'}</Button>
          {failed[t.id]&&<Button type="button" size="sm" variant="outline" onClick={()=>client.current?.reloadImage(t.id)}>Tải lại ảnh đã lưu</Button>}
          <Button type="button" size="sm" variant={selected?'default':'secondary'} onClick={()=>onSelect(t)}>{selected&&<CheckCircle2 data-icon="inline-start"/>}Chọn mẫu</Button>
         </CardFooter>
        </Card>;
       })}
      </MeasuredGalleryRow>;
     })}
    </div>}
   </div>
   <p aria-live="polite" className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground">{(tone==='loading'||activeId)&&<Loader2 aria-hidden className="size-3 animate-spin"/>}{status}</p>
   <div ref={host} aria-hidden="true"/>
  </div>
 </Modal>;
}
export function GameTemplatePicker({selectedId,open,onOpenChange,onSelect}:{selectedId:string;open:boolean;onOpenChange:(open:boolean)=>void;onSelect:(t:GameTemplate)=>void}){
 const selected=GAME_TEMPLATES.find(t=>t.id===selectedId)!;
 return <>
  <Button type="button" variant="outline" aria-haspopup="dialog" aria-expanded={open} className="h-auto w-full justify-between gap-4 p-4" onClick={()=>onOpenChange(true)}>
   <span className="flex min-w-0 items-center gap-3"><Gamepad2 aria-hidden/><span className="flex min-w-0 flex-col items-start gap-1"><span className="text-wrap text-left text-xs text-muted-foreground">{templateCategory(selected)}</span><span className="text-wrap text-left font-semibold">{selected.name}</span></span></span><span className="flex items-center gap-2 text-sm">Xem thư viện<ChevronDown aria-hidden/></span>
  </Button>
  {open&&typeof document!=='undefined'?createPortal(<Gallery selectedId={selectedId} onClose={()=>onOpenChange(false)} onSelect={t=>{onSelect(t);onOpenChange(false);}}/>,document.body):null}
 </>;
}
