'use client';
import {useEffect,useState} from 'react';
import {Button} from '@/src/components/ui/button';
import {Notice} from './ui';
import {cleanGalleryImages} from '@/src/lib/template-gallery-cleanup-client';
import {discoverGalleryBatch,subscribeGalleryBatch} from '@/src/lib/template-gallery-batch';

/** Persists outside the modal; success is emitted only after the server checks stored files. */
export function GalleryBatchNotification(){
 const [cleanup,setCleanup]=useState(''),[cleanupError,setCleanupError]=useState(false);
 const [message,setMessage]=useState(''),[tone,setTone]=useState<'ready'|'error'>('ready'),[confirmed,setConfirmed]=useState(false);
 useEffect(()=>{
  let mounted=true;
  const clean=()=>void cleanGalleryImages().then(text=>{if(mounted){setCleanup(text);setCleanupError(false);}}).catch(error=>{if(mounted){setCleanup(error instanceof Error?error.message:'Chưa dọn được ảnh cũ.');setCleanupError(true);}});
  const unsubscribe=subscribeGalleryBatch(update=>{setMessage(update.text);setTone(update.tone);setConfirmed(update.confirmed);if(update.confirmed)clean();});
  clean();
  const timer=setInterval(clean,60*60*1000);
  void discoverGalleryBatch();return()=>{mounted=false;clearInterval(timer);unsubscribe();};
 },[]);
 if(!message&&!cleanup)return null;
 return <div aria-live="polite" className="mb-4"><Notice tone={tone==='error'||cleanupError?'warning':confirmed?'success':'neutral'}><div className="flex flex-wrap items-center justify-between gap-3"><span>{message}{message&&cleanup?' ':''}{cleanup}</span><Button variant="ghost" size="sm" type="button" onClick={()=>{setMessage('');setCleanup('');}}>Đóng thông báo</Button></div></Notice></div>;
}
