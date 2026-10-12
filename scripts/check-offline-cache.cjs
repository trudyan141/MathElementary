const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const handlers={},registry=new Map(),requests=[],messages=[];let failing='';
const key=r=>typeof r==='string'?r:new URL(r.url).pathname;
function cache(name){if(!registry.has(name)){const stored=new Map();registry.set(name,{stored,
 async addAll(urls){for(const url of urls)this.stored.set(url,{ok:true,url,clone(){return this;}});},
 async match(r){return this.stored.get(key(r));},async put(r,response){this.stored.set(key(r),response);},
 async keys(){return [...this.stored.keys()].map(path=>({url:'http://game'+path}));},async delete(r){return this.stored.delete(key(r));}});}return registry.get(name);}
const context={URL,Response,console,caches:{open:async name=>cache(name),keys:async()=>[...registry.keys()],delete:async name=>registry.delete(name)},self:{location:{origin:'http://game'},clients:{claim:async()=>{}},addEventListener:(type,fn)=>handlers[type]=fn},fetch:async r=>{const url=typeof r==='string'?r:r.url;requests.push(url);if(failing&&url.includes(failing))throw Error('Offline');return {ok:true,type:'basic',url,clone(){return this;}};}};
vm.runInNewContext(fs.readFileSync('apps/game/dist/sw.js','utf8')+';self.contract={ART,SHELL,STATIC,CACHE,ASSET_CACHE,ORIGINALS};',context);
const contract=context.self.contract;
async function dispatch(type,event){let work;handlers[type]({...event,waitUntil:p=>work=p,respondWith:p=>work=p});return work&&await work;}
(async()=>{
 const legacy='math-kids-legacy',legacyArt=contract.ART.find(url=>(contract.ORIGINALS[url]||'').includes('puzzle'))||contract.ART.find(url=>(contract.ORIGINALS[url]||'').includes('/heroes/'));
 cache(legacy).stored.set(contract.ORIGINALS[legacyArt],{ok:true,url:contract.ORIGINALS[legacyArt]});
 const revised=contract.ART.find(url=>(contract.ORIGINALS[url]||'').includes('wings'));
 const oldHash='/assets/media/prior-visited-wing.webp';
 cache(legacy).stored.set('/__asset-revisions',new Response(JSON.stringify({[oldHash]:contract.ORIGINALS[revised]})));
 cache(contract.ASSET_CACHE).stored.set(oldHash,{ok:true});
 failing=revised;await assert.rejects(dispatch('install',{}));
 assert.ok(registry.has(legacy));assert.ok(cache(contract.ASSET_CACHE).stored.has(oldHash),'Failed new revision leaves old offline coverage intact');
 failing='';await dispatch('install',{});assert.ok(cache(contract.ASSET_CACHE).stored.has(revised),'Visited asset migrates when its hash changes');
 assert.ok(cache(contract.CACHE).stored.has('/index.html'));
 assert.ok(contract.SHELL.some(url=>(contract.ORIGINALS[url]||'').endsWith('nunito-800.ttf')));
 assert.ok(cache(contract.ASSET_CACHE).stored.has(legacyArt),'Legacy visited art migrates before old offline cache is deleted');
 const unchanged=contract.SHELL.find(url=>url.includes('phaser-engine'));
 assert.ok(cache(contract.ASSET_CACHE).stored.has(unchanged),'Unchanged engine persists independently of app shell');
 let intercepted=false;handlers.fetch({request:{method:'GET',url:'http://game/api/auth/get-session',mode:'cors'},respondWith(){intercepted=true;}});assert.equal(intercepted,false);
 handlers.fetch({request:{method:'POST',url:'http://game/api/learning/sync-attempts'},respondWith(){intercepted=true;}});assert.equal(intercepted,false);
 const asset=contract.ART.find(url=>url.endsWith('.webp')||url.endsWith('.png'));
 await dispatch('fetch',{request:{method:'GET',url:'http://game'+asset}});const count=requests.length;failing=asset;
 await dispatch('fetch',{request:{method:'GET',url:'http://game'+asset}});assert.equal(requests.length,count,'Cached art works offline');
 failing='http://game/';const page=await dispatch('fetch',{request:{method:'GET',mode:'navigate',url:'http://game/?level=2'}});assert.equal(page.url,'/index.html');
 const forest=legacyArt;assert.equal(typeof forest,'string','Offline fixture must remove a real warmed asset');
 cache(contract.ASSET_CACHE).stored.delete(forest);failing=forest;
 await dispatch('message',{data:{type:'WARM_FOREST',heroId:'chibi_dino'},source:{postMessage:m=>messages.push(m)}});assert.equal(messages.at(-1).ready,false);
 failing='';await dispatch('message',{data:{type:'WARM_FOREST',heroId:'chibi_dino'},source:{postMessage:m=>messages.push(m)}});assert.equal(messages.at(-1).ready,true);
 assert.ok(!requests.some(url=>url.includes('/api/')));
 assert.ok(!requests.some(url=>(contract.ORIGINALS[url]||'').includes('/heroes/miu/miu-think')));
 for(const slug of ['tho','gautruc','duahau','caodo','phihanhgia','phuthuy','cuubong','hovan','rongcon']){
  const actor=contract.ART.find(url=>(contract.ORIGINALS[url]||'').includes('/heroes/'+slug+'/'+slug+'-think-v1.png'));assert(actor,'New companion action is registered offline');cache(contract.ASSET_CACHE).stored.delete(actor);const start=requests.length;
  await dispatch('message',{data:{type:'WARM_FOREST',heroId:'chibi_'+slug},source:{postMessage:m=>messages.push(m)}});assert.equal(messages.at(-1).heroId,'chibi_'+slug);assert.equal(messages.at(-1).ready,true);assert(requests.slice(start).includes(actor),'New companion warm actually fetches its action');
 }
 assert(contract.ART.some(url=>(contract.ORIGINALS[url]||'').endsWith('rongcon-selection-blink-v1.webp')),'Selection WebP is cached too');
 const countMessages=messages.length;await dispatch('message',{data:{type:'WARM_FOREST',heroId:'unknown_avatar'},source:{postMessage:m=>messages.push(m)}});assert.equal(messages.length,countMessages);
 const before=requests.length;await dispatch('install',{});assert.equal(requests.length,before,'A new shell must reuse persistent static blobs');
 cache(contract.ASSET_CACHE).stored.set('/assets/media/unreferenced-old.webp',{ok:true});await dispatch('activate',{});
 assert.ok(!registry.has(legacy));assert.ok(cache(contract.ASSET_CACHE).stored.has(asset));assert.ok(!cache(contract.ASSET_CACHE).stored.has('/assets/media/unreferenced-old.webp'));
 console.log('PASS: shell/fonts/boot cached, private API excluded, offline fallback, persistent engine/art reuse, legacy and changed-asset coverage migration/failure rollback, warm failure/retry and bounded obsolete blob cleanup.');
})().catch(error=>{console.error(error);process.exitCode=1;});
