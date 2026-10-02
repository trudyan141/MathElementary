/** Device-local bounded audio cache; never public CDN/service worker. No raw text keys. */
const NAME = 'math-kids-private-voice-v1', LIMIT = 16, MAX = 12 * 1024 * 1024, TTL = 7 * 86400_000;
let connection: Promise<IDBDatabase> | undefined;
async function db() {
  if (typeof indexedDB === 'undefined') throw new Error('Storage unavailable');
  return connection ||= new Promise<IDBDatabase>((resolve,reject) => {
    const request = indexedDB.open(NAME,1);
    request.onupgradeneeded = () => request.result.createObjectStore('audio',{keyPath:'key'});
    request.onsuccess = () => resolve(request.result); request.onerror = () => { connection=undefined; reject(request.error); };
    request.onblocked = () => { connection=undefined; reject(new Error('Storage blocked')); };
  });
}
async function keyHash(key: string) {
  if (typeof crypto !== 'undefined' && crypto.subtle && typeof crypto.subtle.digest === 'function') {
    try {
      const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(key));
      return Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, '0')).join('');
    } catch {}
  }
  let h = 0x811c9dc5;
  for (let i = 0; i < key.length; i++) {
    h ^= key.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16);
}
export async function readVoiceAudio(key: string): Promise<{data:ArrayBuffer;provider:string}|undefined> {
  try {
    const hash = await keyHash(key), database = await db();
    const entry: any = await new Promise((resolve,reject) => { const request=database.transaction('audio').objectStore('audio').get(hash); request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error); });
    if (entry && entry.at > Date.now()-TTL && entry.data instanceof ArrayBuffer && entry.data.byteLength<=4*1024*1024) return {data:entry.data,provider:entry.provider};
  } catch { /* Optional: private-mode/quota failures never affect the game. */ }
}
export async function writeVoiceAudio(key: string, entry: {data:ArrayBuffer;provider:string}) {
  try {
    const hash=await keyHash(key),database=await db();
    await new Promise<void>((resolve,reject)=>{
      const tx=database.transaction('audio','readwrite'), store=tx.objectStore('audio');
      store.put({key:hash,at:Date.now(),...entry});
      const request=store.getAll();
      request.onsuccess=()=>{
        const rows=request.result.sort((a,b)=>b.at-a.at);let bytes=0;
        rows.forEach((row,index)=>{bytes+=row.data.byteLength;if(index>=LIMIT||bytes>MAX||row.at<Date.now()-TTL)store.delete(row.key);});
      };
      tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);
    });
  } catch { /* Optional cache. */ }
}
