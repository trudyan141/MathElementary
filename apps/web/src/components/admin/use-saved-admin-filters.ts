'use client';

import {useEffect,useState} from 'react';
import {useAdminIdentity} from '@/src/lib/admin-query';

/** Only view preferences; no content, pagination cursor, session or credential data. */
export function useSavedAdminFilters<T extends Record<string,string>>(
  view:string, defaults:T, normalize:(value:unknown)=>T,
) {
  const owner=useAdminIdentity();
  const key=owner?.userId?`math-admin-filters:v1:${encodeURIComponent(owner.userId)}:${view}`:null;
  const [saved,setSaved]=useState<{key:string|null;value:T}>({key:null,value:defaults});
  const value=saved.key===key?saved.value:defaults;

  useEffect(()=>{
    if(!key)return;
    let restored=defaults;
    try{const raw=localStorage.getItem(key);if(raw)restored=normalize(JSON.parse(raw));}catch{/* Unavailable or invalid storage keeps usable defaults. */}
    setSaved({key,value:restored});
  },[key,defaults,normalize]);

  const update=(patch:Partial<T>)=>{
    const next={...value,...patch};
    // Save during the interaction, before navigation can unmount the view.
    if(key)try{localStorage.setItem(key,JSON.stringify(next));}catch{/* Filtering still works without storage. */}
    setSaved({key,value:next});
  };
  return {value,update,ready:Boolean(key&&saved.key===key)};
}
