import type { LearningAttemptEvent } from '@math-for-kids/shared-types';
/** IndexedDB is the durable event log; localStorage also supports restricted browsers. */
export class EventStore {
 private db?:Promise<IDBDatabase|undefined>;
 private open(){return this.db??=new Promise<IDBDatabase|undefined>(resolve=>{
  if(typeof indexedDB==='undefined'){resolve(undefined);return;}
  const request=indexedDB.open('math-kids-events',2);request.onupgradeneeded=()=>{for(const name of ['attempts','pending'])if(!request.result.objectStoreNames.contains(name))request.result.createObjectStore(name,{keyPath:'eventId'});};
  request.onsuccess=()=>resolve(request.result);request.onerror=()=>resolve(undefined);request.onblocked=()=>resolve(undefined);
 });}
 async put(event:LearningAttemptEvent,queue=true){return this.putMany([event],queue);}
 async putMany(events:readonly LearningAttemptEvent[],queue=true){
  const db=await this.open();if(!db)return;
  for(let start=0;start<events.length;start+=250){const batch=events.slice(start,start+250);
   await new Promise<void>(resolve=>{const tx=db.transaction(queue?['attempts','pending']:['attempts'],'readwrite');
    for(const event of batch){tx.objectStore('attempts').put(event);if(queue)tx.objectStore('pending').put(event);}
    tx.oncomplete=()=>resolve();tx.onerror=()=>resolve();tx.onabort=()=>resolve();
   });
  }
 }
 async pending():Promise<LearningAttemptEvent[]>{const db=await this.open();if(!db)return [];return new Promise(resolve=>{const request=db.transaction('pending').objectStore('pending').getAll();request.onsuccess=()=>resolve(request.result);request.onerror=()=>resolve([]);});}
 async acknowledge(ids:string[]){const db=await this.open();if(!db)return;await new Promise<void>(resolve=>{const tx=db.transaction('pending','readwrite');ids.forEach(id=>tx.objectStore('pending').delete(id));tx.oncomplete=()=>resolve();tx.onerror=()=>resolve();tx.onabort=()=>resolve();});}
 async all():Promise<LearningAttemptEvent[]>{const db=await this.open();if(!db)return [];return new Promise(resolve=>{const request=db.transaction('attempts').objectStore('attempts').getAll();request.onsuccess=()=>resolve(request.result);request.onerror=()=>resolve([]);});}
 async removeChild(childId:string){const db=await this.open();if(!db)return;await new Promise<void>(resolve=>{const tx=db.transaction(['attempts','pending'],'readwrite');for(const name of ['attempts','pending']){const request=tx.objectStore(name).openCursor();request.onsuccess=()=>{const cursor=request.result;if(!cursor)return;if(cursor.value.childId===childId)cursor.delete();cursor.continue();};}tx.oncomplete=()=>resolve();tx.onerror=()=>resolve();tx.onabort=()=>resolve();});}
}
