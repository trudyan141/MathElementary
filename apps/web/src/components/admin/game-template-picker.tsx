'use client';
import {useEffect,useLayoutEffect,useMemo,useRef,useState} from 'react';
import {createPortal} from 'react-dom';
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
import {templateCategory,templateDescription,type GameTemplate} from '@/src/lib/game-template-presentation';
import {TemplateThumbnailClient,cachedThumbnail} from '@/src/lib/template-thumbnail-client';

const fold=(s:string)=>s.toLocaleLowerCase('vi').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
const ROW=404,GAP=20,INSET=8;
function CachedGameImage({source,name,id}:{source:string;name:string;id:string}){
 const host=useRef<HTMLDivElement>(null);
 useLayoutEffect(()=>{const img=cachedThumbnail(source,'Màn chơi mẫu: '+name,id);host.current?.replaceChildren(img);return()=>img.remove();},[source,name,id]);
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
  <span className="flex items-center gap-2 text-xs text-muted-foreground">{active&&<Loader2 className="size-3 animate-spin"/>}{active?'Đang tạo ảnh mẫu…':'Ảnh sẽ tải lần lượt'}</span>
 </div>;
}
function Gallery({selectedId,onSelect,onClose}:{selectedId:string;onSelect:(template:GameTemplate)=>void;onClose:()=>void}){
 const [search,setSearch]=useState(''),[category,setCategory]=useState('all');
 const [images,setImages]=useState<Record<string,string>>({}),[failed,setFailed]=useState<Record<string,boolean>>({});
 const [status,setStatus]=useState('Đang kết nối bộ tạo ảnh game…'),[tone,setTone]=useState<'loading'|'ready'|'error'>('loading'),[activeId,setActiveId]=useState<string>();
 const positioned=useRef(false),filtersInitialized=useRef(false);
 const viewport=useRef<HTMLDivElement>(null),host=useRef<HTMLDivElement>(null),client=useRef<TemplateThumbnailClient>();
 const [windowSize,setWindowSize]=useState({columns:3,height:540,top:0});
 const categories=useMemo(()=>[...new Set(GAME_TEMPLATES.map(templateCategory))],[]);
 const filtered=useMemo(()=>GAME_TEMPLATES.filter(t=>(category==='all'||templateCategory(t)===category)&&fold(t.id+' '+t.name+' '+templateCategory(t)+' '+templateDescription(t)).includes(fold(search).trim())),[search,category]);
 const top=Math.max(0,windowSize.top-INSET),rows=Math.ceil(filtered.length/windowSize.columns);
 const start=Math.max(0,Math.floor(top/ROW)-1),end=Math.min(rows,Math.ceil((top+windowSize.height)/ROW)+1);
 const visible=useMemo(()=>{
  const from=Math.floor(top/ROW)*windowSize.columns,to=Math.ceil((top+windowSize.height)/ROW)*windowSize.columns;
  const onscreen=filtered.slice(from,to),overscan=filtered.slice(start*windowSize.columns,end*windowSize.columns);
  return [...onscreen.filter(t=>t.id===selectedId),...onscreen.filter(t=>t.id!==selectedId),...overscan.filter(t=>!onscreen.includes(t))];
 },[filtered,start,end,top,windowSize.columns,windowSize.height,selectedId]);
 useEffect(()=>{
  const node=viewport.current;if(!node)return;
  const update=()=>{
   const width=node.clientWidth-INSET*2,columns=width>=1120?4:width>=780?3:width>=500?2:1;
   if(!positioned.current){positioned.current=true;node.scrollTop=Math.floor(Math.max(0,GAME_TEMPLATES.findIndex(t=>t.id===selectedId))/columns)*ROW;}
   setWindowSize({columns,height:node.clientHeight,top:node.scrollTop});
  };
  update();const observer=new ResizeObserver(update);observer.observe(node);return()=>observer.disconnect();
 },[]);
 useEffect(()=>{
  if(!filtersInitialized.current){filtersInitialized.current=true;return;}
  if(viewport.current)viewport.current.scrollTop=0;setWindowSize(v=>({...v,top:0}));
 },[search,category]);
 useEffect(()=>{
  if(!host.current)return;
  const worker=new TemplateThumbnailClient(host.current,(id,image)=>setImages(v=>({...v,[id]:image})),id=>setFailed(v=>({...v,[id]:true})),()=>{setImages({});setFailed({});},(text,state)=>{setStatus(text);setTone(state);},setActiveId);
  client.current=worker;return()=>{worker.destroy();client.current=undefined;};
 },[]);
 useEffect(()=>client.current?.setVisible(visible),[visible]);
 const loaded=filtered.filter(t=>images[t.id]).length;
 return <Modal title="Thư viện mini game" onClose={onClose} className="flex h-[min(900px,94dvh)] max-w-[1360px] flex-col overflow-hidden" contentClassName="min-h-0 flex-1">
  <div className="flex min-h-0 flex-1 flex-col gap-3" onChange={e=>e.stopPropagation()}>
   <p className="shrink-0 text-sm text-muted-foreground">Xem màn chơi và cách bé tương tác, rồi chọn mẫu để chỉnh cấu hình.</p>
   <FieldGroup className="grid shrink-0 gap-3 sm:grid-cols-[minmax(0,1fr)_240px]">
    <Field><FieldLabel htmlFor="template-gallery-search">Tìm mini game</FieldLabel><Input autoFocus id="template-gallery-search" placeholder="Xe buýt, đồng hồ, kéo thả, H2…" value={search} onChange={e=>setSearch(e.target.value)}/></Field>
    <Field><FieldLabel htmlFor="template-gallery-category">Nhóm kiến thức</FieldLabel><select id="template-gallery-category" className="h-9 rounded-md border border-input bg-background px-3 text-sm" value={category} onChange={e=>setCategory(e.target.value)}><option value="all">Tất cả nhóm</option>{categories.map(group=><option key={group}>{group}</option>)}</select></Field>
   </FieldGroup>
   <div className="flex shrink-0 items-center justify-between gap-3">
    <p className="text-sm text-muted-foreground">{filtered.length} mẫu <span className="hidden sm:inline">· {loaded} ảnh đã tải</span></p>
    <Button type="button" variant="ghost" size="sm" onClick={()=>client.current?.retry()}><RotateCcw data-icon="inline-start"/>Tải lại ảnh</Button>
   </div>
   {tone==='error'&&<div className="shrink-0"><Notice tone="warning">{status} Bạn vẫn có thể chọn mẫu và chơi thử trong form.</Notice></div>}
   <div ref={viewport} tabIndex={0} aria-label="Danh sách mini game, cuộn để xem thêm" className="min-h-0 flex-1 overflow-y-auto overscroll-contain focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring" style={{scrollbarGutter:'stable'}} onScroll={e=>{const next=e.currentTarget.scrollTop;setWindowSize(v=>Math.floor(Math.max(0,v.top-INSET)/ROW)===Math.floor(Math.max(0,next-INSET)/ROW)?v:{...v,top:next});}}>
    {!filtered.length?<p role="status" className="py-12 text-center text-muted-foreground">Không có mẫu phù hợp. Thử từ khóa hoặc nhóm khác.</p>:<div role="list" style={{height:rows*ROW+INSET*2,position:'relative'}}>
     {Array.from({length:Math.max(0,end-start)},(_,offset)=>{
      const row=start+offset;return <div key={row} className="grid" style={{position:'absolute',top:row*ROW+INSET,left:INSET,right:INSET,gap:GAP,gridTemplateColumns:`repeat(${windowSize.columns},minmax(0,1fr))`}}>
       {filtered.slice(row*windowSize.columns,(row+1)*windowSize.columns).map((t,index)=>{
        const selected=selectedId===t.id,unavailable=!images[t.id]&&(failed[t.id]||tone==='error');
        return <Card key={t.id} role="listitem" aria-setsize={filtered.length} aria-posinset={row*windowSize.columns+index+1} className={cn('flex h-96 min-w-0 flex-col overflow-hidden transition-shadow hover:shadow-md',selected&&'ring-2 ring-primary')}>
         <button type="button" aria-label={'Chọn '+t.name} aria-pressed={selected} className="flex min-h-0 w-full flex-1 flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring" onClick={()=>onSelect(t)}>
          <CardContent className="w-full shrink-0 p-0"><div className="relative flex h-[150px] items-center justify-center border-b bg-muted/30" aria-busy={!images[t.id]&&!unavailable}>
           {images[t.id]?<CachedGameImage source={images[t.id]} name={t.name} id={t.id}/>:unavailable?<div className="flex flex-col items-center gap-2 px-4 text-center text-xs text-muted-foreground"><ImageIcon aria-hidden className="size-6"/><span>Chưa có ảnh mẫu</span><span>Vẫn có thể chọn và chơi thử</span></div>:<ThumbnailSkeleton active={activeId===t.id}/>}
           <span className="absolute right-2 top-2 rounded-md border bg-card px-2 py-1 text-[10px] text-muted-foreground">{t.id}</span>
          </div></CardContent>
          <CardHeader className="min-w-0 gap-2 p-3">
           <Badge variant="outline" className="w-fit max-w-full">{templateCategory(t)}</Badge>
           <CardTitle className="text-sm leading-5">{t.name}</CardTitle>
           <CardDescription className="text-xs leading-5">{templateDescription(t)}</CardDescription>
          </CardHeader>
         </button>
         <CardFooter className="shrink-0 justify-between gap-2 border-t px-3 py-2">
          {unavailable?<Button type="button" size="sm" variant="ghost" onClick={()=>client.current?.retry()}><RotateCcw data-icon="inline-start"/>Thử lại ảnh</Button>:<span className="text-xs text-muted-foreground">{selected?'Mẫu đang chọn':'Cấu hình mẫu'}</span>}
          <Button type="button" size="sm" variant={selected?'default':'secondary'} onClick={()=>onSelect(t)}>{selected&&<CheckCircle2 data-icon="inline-start"/>}Chọn mẫu</Button>
         </CardFooter>
        </Card>;
       })}
      </div>;
     })}
    </div>}
   </div>
   <p aria-live="polite" className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground">{tone==='loading'&&<Loader2 aria-hidden className="size-3 animate-spin"/>}{tone==='error'?'Bấm Tải lại ảnh để thử kết nối lại.':status}</p>
   <div ref={host} aria-hidden="true"/>
  </div>
 </Modal>;
}
export function GameTemplatePicker({selectedId,open,onOpenChange,onSelect}:{selectedId:string;open:boolean;onOpenChange:(open:boolean)=>void;onSelect:(t:GameTemplate)=>void}){
 const selected=GAME_TEMPLATES.find(t=>t.id===selectedId)!;
 return <>
  <Button type="button" variant="outline" aria-haspopup="dialog" aria-expanded={open} className="h-auto w-full justify-between gap-4 p-4" onClick={()=>onOpenChange(true)}>
   <span className="flex min-w-0 items-center gap-3"><Gamepad2 aria-hidden/><span className="flex min-w-0 flex-col items-start gap-1"><span className="text-xs text-muted-foreground">{templateCategory(selected)}</span><span className="text-wrap text-left font-semibold">{selected.name}</span></span></span><span className="flex items-center gap-2 text-sm">Xem thư viện<ChevronDown aria-hidden/></span>
  </Button>
  {open&&typeof document!=='undefined'?createPortal(<Gallery selectedId={selectedId} onClose={()=>onOpenChange(false)} onSelect={t=>{onSelect(t);onOpenChange(false);}}/>,document.body):null}
 </>;
}
