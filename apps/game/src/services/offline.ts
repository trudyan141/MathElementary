let registration:Promise<ServiceWorkerRegistration|undefined>|undefined;
export const offlinePack={heroId:'',ready:false,loaded:0,total:0};
export function registerOfflineCache(){
 if(!import.meta.env.PROD||!('serviceWorker' in navigator))return Promise.resolve(undefined);
 if(!registration)navigator.serviceWorker.addEventListener('message',event=>{const data=event.data;if(data?.type==='FOREST_CACHE'&&data.heroId===offlinePack.heroId){offlinePack.ready=data.ready===true;offlinePack.loaded=data.loaded;offlinePack.total=data.total;}});
 return registration||=navigator.serviceWorker.register('/sw.js').then(()=>navigator.serviceWorker.ready).catch(()=>undefined);
}
/** Warm canonical production art after entering the world, never block 00C. */
export async function warmOfflinePack(heroId:string){if(heroId!==offlinePack.heroId)Object.assign(offlinePack,{heroId,ready:false,loaded:0,total:0});const worker=await registerOfflineCache();worker?.active?.postMessage({type:'WARM_FOREST',heroId});}
