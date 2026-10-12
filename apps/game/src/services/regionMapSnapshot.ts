import {validateRegionMapSnapshot,type RegionMapSnapshot} from '../../../../packages/shared-types/src/region-map-snapshot';
import {apiUrl} from './apiUrl';
import type {MapRegionId} from '../../../../packages/shared-types/src/region-map';
interface Storage {getItem(key:string):string|null;setItem(key:string,value:string):void;removeItem(key:string):void}
interface Entry {snapshot?:RegionMapSnapshot;fetchedAt:number;pending?:Promise<RegionMapSnapshot>}
interface Observer {waitForFresh?:boolean;alive:()=>boolean;fresh?:(snapshot:RegionMapSnapshot)=>void;error?:(error:unknown)=>void}
const TTL=30_000,TIMEOUT=8_000;
/** Admin provenance only. No authored map, level seed or child progression lives here. */
export class RegionMapSnapshotClient {
 private entries=new Map<MapRegionId,Entry>();private epoch=0;
 constructor(private request:(regionId:MapRegionId,signal:AbortSignal)=>Promise<unknown>,private storage?:Storage,private now=()=>Date.now()){}
 private key(regionId:MapRegionId){return 'math_admin_region_map_v1_grade1_'+regionId;}
 private getEntry(regionId:MapRegionId){
  let entry=this.entries.get(regionId);if(entry)return entry;
  if(this.entries.size>=6)this.entries.delete(this.entries.keys().next().value!);
  entry={fetchedAt:0};this.entries.set(regionId,entry);
  try{
   const raw=this.storage?.getItem(this.key(regionId));if(raw){const disk=JSON.parse(raw);if(disk.schemaVersion!==1||!Number.isFinite(disk.fetchedAt)||this.now()-disk.fetchedAt<0||this.now()-disk.fetchedAt>=TTL)throw Error('Expired map snapshot');
    entry.snapshot=validateRegionMapSnapshot(disk.snapshot,regionId);entry.fetchedAt=disk.fetchedAt;
   }
  }catch{try{this.storage?.removeItem(this.key(regionId));}catch{}}
  return entry;
 }
 peek(regionId:MapRegionId){const e=this.getEntry(regionId);return e.snapshot&&this.now()-e.fetchedAt>=0&&this.now()-e.fetchedAt<TTL?e.snapshot:null;}
 /** Invalidated scenes/requests cannot refill memory or durable storage after clear. */
 clear(){this.epoch++;this.entries.clear();for(const region of ['number_forest','addition_village','subtraction_river','shape_city','measurement_mountain','time_castle'] as MapRegionId[])try{this.storage?.removeItem(this.key(region));}catch{}}
 async read(regionId:MapRegionId,observer:Observer={alive:()=>true}):Promise<RegionMapSnapshot>{
  const entry=this.getEntry(regionId),cached=this.peek(regionId),epoch=this.epoch;
  // Each enter/prefetch revalidates, while concurrent calls share one request per region.
  if(!entry.pending){
   const controller=new AbortController();let timer:ReturnType<typeof setTimeout>;
   const timeout=new Promise<never>((_,reject)=>{timer=setTimeout(()=>{controller.abort();reject(Error('Map request timed out'));},TIMEOUT);});
   const pending=Promise.race([Promise.resolve().then(()=>this.request(regionId,controller.signal)),timeout]).then(raw=>{
    const snapshot=validateRegionMapSnapshot(raw,regionId);
    if(this.epoch===epoch&&this.entries.get(regionId)===entry){
     entry.snapshot=snapshot;entry.fetchedAt=this.now();
     try{this.storage?.setItem(this.key(regionId),JSON.stringify({schemaVersion:1,fetchedAt:entry.fetchedAt,snapshot}));}catch{}
    }
    return snapshot;
   }).finally(()=>{clearTimeout(timer!);if(entry.pending===pending)entry.pending=undefined;});
   entry.pending=pending;
  }
  const pending=entry.pending;
  const current=()=>this.epoch===epoch&&this.entries.get(regionId)===entry&&observer.alive();
  if(cached&&!observer.waitForFresh){void pending.then(snapshot=>{if(current())observer.fresh?.(snapshot);}).catch(error=>{if(current())observer.error?.(error);});return cached;}
  try{const snapshot=await pending;if(!current())throw Error('Map scene expired');observer.fresh?.(snapshot);return snapshot;}
  catch(error){if(current())observer.error?.(error);throw error;}
 }
}
/** One shared cache for overview prefetch, path enter and family availability. */
export function createRegionMapSnapshotClient(baseUrl=''){
 let storage:Storage|undefined;try{if(typeof localStorage!=='undefined')storage=localStorage;}catch{}
 return new RegionMapSnapshotClient(async(regionId,signal)=>{
  const response=await fetch(baseUrl?baseUrl+'/api/learning/region-map?regionId='+encodeURIComponent(regionId):apiUrl('/api/learning/region-map?regionId='+encodeURIComponent(regionId)),{cache:'no-store',signal});
  if(!response.ok)throw Error('Published map unavailable');return response.json();
 },storage);
}

export const regionMapSnapshots=createRegionMapSnapshotClient();
