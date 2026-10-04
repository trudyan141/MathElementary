/* Deterministic checks with mocked auth/storage/network. Never load ENV or open a browser. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const os=require('node:os');
const vm=require('node:vm');
const {createRequire}=require('node:module');
const webRequire=createRequire(path.resolve('apps/web/package.json'));
const ts=webRequire('typescript');
const revision='a'.repeat(24),runtime='test-runtime';
function load(file,mocks={},globals={}){
 const source=fs.readFileSync(file,'utf8');
 const code=ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}}).outputText;
 const module={exports:{}};
 const context={module,exports:module.exports,require:name=>name in mocks?mocks[name]:require(name),Buffer,TextDecoder,Uint8Array,AbortController,URL,Response,setTimeout,clearTimeout,queueMicrotask,GAME_GALLERY_VISUAL_REVISION:revision,...globals};
 vm.runInNewContext(code,context,{filename:file});return module.exports;
}
const next={NextResponse:class extends Response{static json(body,options){return new this(JSON.stringify(body),{...options,headers:{'Content-Type':'application/json',...options?.headers}});}}};
const templates=[{id:'one'},{id:'two'}],templateBlueprint=t=>({levelId:t.id});
const blueprint=JSON.stringify(templateBlueprint(templates[0]));
const shared={'@/src/lib/template-gallery-revision':{galleryRevision:()=>revision},'@/src/lib/game-builder':{GAME_TEMPLATES:templates},'@/src/lib/game-template-presentation':{templateBlueprint},'next/server':next,'@/src/lib/access':{validOrigin:()=>true}};
let authenticated=true;
shared['@/src/lib/admin-auth']={getAdminSession:async()=>authenticated?{role:'admin'}:null};
const content={CONTENT_RUNTIME_REVISION:runtime};
const catalog=load('apps/web/src/lib/template-gallery-catalog.ts',{'./game-builder':{GAME_TEMPLATES:templates},'./game-template-presentation':{templateBlueprint},'../../../../packages/shared-types/src/content-runtime':content});
function request(url,body){const req=new Request('http://localhost'+url,body?{method:'POST',body:JSON.stringify(body),headers:{'Content-Type':'application/json'}}:{});req.nextUrl=new URL(req.url);return req;}
const flush=async()=>{for(let i=0;i<12;i++)await Promise.resolve();};

(async()=>{
 let liveRevision='b'.repeat(24);
 const revisionDeps={'node:fs':{existsSync:()=>true},'../../../game/visual-revision-plugin.mjs':{createVisualRevision:()=>({revision:()=>liveRevision})}};
 const devRevision=load('apps/web/src/lib/template-gallery-revision.ts',revisionDeps,{process:{env:{NODE_ENV:'development'},cwd:()=>path.resolve('apps/web')}});
 assert.equal(devRevision.galleryRevision(),liveRevision);liveRevision='c'.repeat(24);assert.equal(devRevision.galleryRevision(),liveRevision);
 const prodRevision=load('apps/web/src/lib/template-gallery-revision.ts',revisionDeps,{process:{env:{NODE_ENV:'production'},cwd:()=>path.resolve('apps/web')}});
 assert.equal(prodRevision.galleryRevision(),revision);
 const temp=fs.mkdtempSync(path.join(os.tmpdir(),'gallery-check-'));
 try{
  const storage=load('apps/web/src/lib/template-image-storage.ts',{'@aws-sdk/client-s3':{},'./document-storage':{storageReady:()=>false,storage:()=>{throw Error('Must not use real storage');}}},{process:{env:{NODE_ENV:'development'},cwd:()=>temp}});
  const bytes=Buffer.alloc(30);bytes.write('RIFF',0);bytes.writeUInt32LE(22,4);bytes.write('WEBP',8);bytes.write('VP8 ',12);bytes.writeUInt32LE(10,16);bytes[23]=0x9d;bytes[24]=1;bytes[25]=0x2a;bytes.writeUInt16LE(480,26);bytes.writeUInt16LE(270,28);
  const image='data:image/webp;base64,'+bytes.toString('base64');
  assert.equal(storage.decodeGalleryImage(image).length,30);
  const bad=Buffer.from(bytes);bad.writeUInt16LE(1920,26);assert.throws(()=>storage.decodeGalleryImage('data:image/webp;base64,'+bad.toString('base64')),/DIMENSIONS/);
  assert.throws(()=>storage.decodeGalleryImage('data:image/png;base64,AAA='),/INVALID/);
  const key=catalog.galleryKey(blueprint),batchId='11111111-1111-4111-8111-111111111111';
  await storage.saveGalleryImage(revision,key,bytes);
  assert((await storage.galleryFiles(revision)).has(key));
  assert.equal((await storage.loadGalleryImage(revision,key)).length,30);
  await assert.rejects(storage.loadGalleryImage(revision,'../secret'),/INVALID/);
  await storage.writeGalleryBatch(revision,{id:batchId,previousGeneration:'auto',catalogRevision:catalog.galleryCatalogRevision(),createdAt:'2026-10-04T00:00:00Z'});
  const deps={...shared,'@/src/lib/template-image-storage':storage,'@/src/lib/template-gallery-catalog':catalog,'../../../../../../../../packages/shared-types/src/content-runtime':content};
  const route=load('apps/web/src/app/api/admin/games/template-images/route.ts',deps);
  const payload={id:'one',image,blueprint,visualRevision:revision,runtimeRevision:runtime,batchId};
  let response=await route.POST(request('/api/admin/games/template-images',payload));assert.equal(response.status,200);
  assert.match((await response.json()).src,/generation=11111111/);
  response=await route.POST(request('/api/admin/games/template-images',{...payload,visualRevision:'b'.repeat(24)}));assert.equal(response.status,409);
  response=await route.POST(request('/api/admin/games/template-images',{...payload,batchId:'22222222-2222-4222-8222-222222222222'}));assert.equal(response.status,409);
  response=await route.GET(request('/api/admin/games/template-images'));let index=await response.json();assert.equal(index.batch.pending.length,1);assert.equal(index.batch.pending[0],'two');assert.equal(index.storageInfo.available,1);assert.match(index.storageInfo.location,/template-gallery/);
  response=await route.GET(request('/api/admin/games/template-images?revision='+revision+'&key='+key+'&generation='+batchId));assert.equal(response.status,200);assert.match(response.headers.get('Cache-Control'),/private.*immutable/);
  authenticated=false;response=await route.GET(request('/api/admin/games/template-images'));assert.equal(response.status,401);authenticated=true;
  const status=load('apps/web/src/app/api/admin/games/template-images/rebuild/status/route.ts',{...deps,'../../../../../../../../../../packages/shared-types/src/content-runtime':content});
  response=await status.GET(request('/status?batchId='+batchId));let progress=await response.json();assert.equal(progress.status,'running');assert.equal(progress.completed,1);
  await storage.saveGalleryImage(revision,catalog.galleryKey(JSON.stringify(templateBlueprint(templates[1]))),bytes,batchId);
  response=await status.GET(request('/status?batchId='+batchId));progress=await response.json();assert.equal(progress.status,'completed');assert.equal(progress.completed,2);assert.equal(progress.pending.length,0);
  const rebuild=load('apps/web/src/app/api/admin/games/template-images/rebuild/route.ts',{...deps,'../../../../../../../../../packages/shared-types/src/content-runtime':content});
  response=await rebuild.POST(request('/rebuild',{}));const newJob=await response.json();assert.equal(response.status,202);assert.notEqual(newJob.batchId,batchId);assert.equal(newJob.pending.length,2);
  response=await status.GET(request('/status?batchId='+batchId));assert.equal((await response.json()).status,'superseded');

  // Explicit repair replaces one pointer/URL, preserving the existing batch and every other card.
  const beforeRepair=await (await route.GET(request('/api/admin/games/template-images'))).json();
  const repairedPayload={...payload,repair:true,repairBaseGeneration:newJob.batchId};delete repairedPayload.batchId;
  response=await route.POST(request('/api/admin/games/template-images',repairedPayload));assert.equal(response.status,200);
  const repairedSource=(await response.json()).src;
  const afterRepair=await (await route.GET(request('/api/admin/games/template-images'))).json();
  assert.equal(afterRepair.images.one,repairedSource);assert.notEqual(repairedSource,beforeRepair.images.one);
  assert.equal(afterRepair.images.two,beforeRepair.images.two);
  assert.equal((await storage.readGalleryBatch(revision)).id,newJob.batchId);
  assert.equal(afterRepair.batch.pending.length,1);assert.equal(afterRepair.batch.pending[0],'two');
  const repairedStatus=await (await status.GET(request('/status?batchId='+newJob.batchId))).json();
  assert.equal(repairedStatus.completed,1);assert.equal(repairedStatus.pending[0],'two');
  response=await route.POST(request('/api/admin/games/template-images',repairedPayload));
  assert.notEqual((await response.json()).src,repairedSource); // Fresh immutable URL even for a previously present card.
  const stableIndex=await (await route.GET(request('/api/admin/games/template-images'))).json();
  const failingRoute=load('apps/web/src/app/api/admin/games/template-images/route.ts',{...deps,'@/src/lib/template-image-storage':{...storage,saveGalleryImage:async()=>{throw Error('Mock write failed');}}});
  assert.equal((await failingRoute.POST(request('/images',repairedPayload))).status,503);
  const keptIndex=await (await route.GET(request('/api/admin/games/template-images'))).json();
  assert.equal(keptIndex.images.one,stableIndex.images.one);assert.equal(keptIndex.images.two,stableIndex.images.two);
  const nextJob=await (await rebuild.POST(request('/rebuild',{}))).json();
  assert.equal(nextJob.pending.length,2); // Only the explicit full rebuild starts over.
  const nextIndex=await (await route.GET(request('/api/admin/games/template-images'))).json();
  assert.equal(nextIndex.batch.pending.length,2); // Repairs from the prior batch cannot complete the new full batch.

  // Retention is exact-key based: preserve current, backup and fresh/in-flight groups.
  const cleanupRevision='c'.repeat(24),oldRevision='d'.repeat(24),oldTime=Date.now()-48*3600*1000;
  const filenames=templates.map(t=>catalog.galleryKey(JSON.stringify(templateBlueprint(t))));
  const makeGroup=(rev,gen,time,keys=filenames)=>keys.map(filename=>({key:`template-gallery/v1/${rev}/${gen}/${filename}`,revision:rev,generation:gen,filename,modified:time,size:30}));
  const oldGeneration='33333333-3333-4333-8333-333333333333';
  const freshGeneration='44444444-4444-4444-8444-444444444444';
  let inventory=[...makeGroup(cleanupRevision,'auto',oldTime+1000),...makeGroup(oldRevision,'auto',oldTime),...makeGroup(oldRevision,oldGeneration,oldTime-1000),...makeGroup(oldRevision,freshGeneration,Date.now(),filenames.slice(0,1))],deletedKeys=[];
  let active,repairPointers={};
  const cleanup=load('apps/web/src/lib/template-gallery-cleanup.ts',{
   './template-gallery-revision':{galleryRevision:()=>cleanupRevision},'./template-gallery-catalog':catalog,'./game-builder':{GAME_TEMPLATES:templates},'./game-template-presentation':{templateBlueprint},
   './template-image-storage':{galleryInventory:async()=>inventory,galleryRepairs:async()=>repairPointers,readGalleryBatch:async()=>active,deleteGalleryObjects:async objects=>{deletedKeys=objects.map(o=>o.key);return {deleted:objects.length,bytes:objects.length*30,failed:0};}}
  });
  let cleaned=await cleanup.cleanupGallery();assert.equal(cleaned.deleted,2);assert(deletedKeys.every(k=>k.includes(oldGeneration)));assert.equal(cleaned.keptGroups.length,2);
  active={id:freshGeneration,previousGeneration:oldGeneration};
  inventory=[...makeGroup(cleanupRevision,'auto',oldTime+1000),...makeGroup(cleanupRevision,oldGeneration,oldTime-2000),...makeGroup(cleanupRevision,freshGeneration,oldTime,filenames.slice(0,1)),...makeGroup(oldRevision,'auto',oldTime)];
  cleaned=await cleanup.cleanupGallery();assert.equal(cleaned.deleted,0); // In-flight generation and fallback survive even after 24h.
  inventory=makeGroup(cleanupRevision,'auto',oldTime,filenames.slice(0,1));deletedKeys=[];
  cleaned=await cleanup.cleanupGallery();assert.equal(cleaned.status,'waiting');assert.equal(deletedKeys.length,0);
  // Retention protects current single-card repairs and their backup after the 24h grace.
  active=undefined;repairPointers={[filenames[0]]:{generation:oldGeneration,baseGeneration:'auto',previousGeneration:freshGeneration}};
  inventory=[...makeGroup(cleanupRevision,'auto',oldTime),...makeGroup(oldRevision,'auto',oldTime),...makeGroup(cleanupRevision,oldGeneration,oldTime,filenames.slice(0,1)),...makeGroup(cleanupRevision,freshGeneration,oldTime,filenames.slice(0,1))];
  cleaned=await cleanup.cleanupGallery();assert.equal(cleaned.deleted,0);
  repairPointers={};
  // Actual local deletion rejects every object outside the owned WebP namespace.
  await assert.rejects(storage.deleteGalleryObjects([{key:'phase2/document.webp'}]),/INVALID/);
  const localObjects=await storage.galleryInventory();assert(localObjects.length>0);
  const victim=localObjects[0];const deletion=await storage.deleteGalleryObjects([victim]);assert.equal(deletion.deleted,1);assert(!(await storage.galleryFiles(victim.revision,victim.generation)).has(victim.filename));
  // R2 pagination and partial delete errors must not be reported as success.
  class Command{constructor(input){this.input=input;}}
  let listed=0;
  const r2=load('apps/web/src/lib/template-image-storage.ts',{'@aws-sdk/client-s3':{ListObjectsV2Command:Command,DeleteObjectsCommand:Command},'./document-storage':{storageReady:()=>true,storage:()=>({send:async command=>command.input.Delete?{Deleted:[{Key:command.input.Delete.Objects[0].Key}],Errors:[{Key:command.input.Delete.Objects[1].Key}]}:++listed===1?{Contents:[{Key:makeGroup(oldRevision,'auto',oldTime)[0].key,LastModified:new Date(oldTime),Size:30},{Key:'phase2/private.pdf'}],IsTruncated:true,NextContinuationToken:'next'}:{Contents:[{Key:makeGroup(oldRevision,'auto',oldTime)[1].key,LastModified:new Date(oldTime),Size:30}]}})}},{process:{env:{NODE_ENV:'production',R2_BUCKET_NAME:'mock'},cwd:()=>temp}});
  const r2Objects=await r2.galleryInventory();assert.equal(listed,2);assert.equal(r2Objects.length,2);
  const partial=await r2.deleteGalleryObjects(r2Objects);assert.equal(partial.deleted,1);assert.equal(partial.failed,1);
  const cleanupRoute=load('apps/web/src/app/api/admin/games/template-images/cleanup/route.ts',{...shared,'@/src/lib/template-gallery-cleanup':{cleanupGallery:async()=>({deleted:2})}});
  authenticated=false;assert.equal((await cleanupRoute.POST(request('/cleanup',{}))).status,401);authenticated=true;
  assert.equal((await (await cleanupRoute.POST(request('/cleanup',{}))).json()).deleted,2);

  // A saved library must not instantiate the Canvas generator or preview iframe.
  let generators=0,posts=0,callback,repairRequests=[],fullRequests=0;
  class FakeGenerator{constructor(host,image){generators++;callback=image;}setVisible(){}destroy(){}}
  const clientDeps={
   '../../../../packages/shared-types/src/content-runtime':content,'./game-builder':{GAME_TEMPLATES:templates},'./game-template-presentation':{templateBlueprint},
   './template-thumbnail-client':{TemplateThumbnailClient:FakeGenerator},
   './template-gallery-batch':{galleryBatchRunning:()=>false,subscribeGalleryBatch:()=>()=>{},resumeGalleryBatch:()=>{},rebuildGalleryBatch:async()=>{fullRequests++;},repairGalleryImage:async id=>{repairRequests.push(id);},continueGalleryBatch:async()=>{}},
  };
  let sources=[];
  const cachedClient=load('apps/web/src/lib/template-gallery-client.ts',clientDeps,{fetch:async()=>({ok:true,json:async()=>({runtimeRevision:runtime,visualRevision:revision,storage:'local',blueprints:Object.fromEntries(templates.map(t=>[t.id,JSON.stringify(templateBlueprint(t))])),images:{one:catalog.galleryImageUrl(revision,key),two:catalog.galleryImageUrl(revision,key)}})})});
  const cached=new cachedClient.TemplateGalleryClient({},(id,src)=>sources.push(src),()=>{},()=>{},()=>{},()=>{});await flush();assert.equal(generators,0);assert.equal(sources.length,2);cached.destroy();
  const coldClient=load('apps/web/src/lib/template-gallery-client.ts',clientDeps,{fetch:async(url,options)=>{if(options?.method==='POST'){posts++;return {ok:true};}return {ok:true,json:async()=>({runtimeRevision:runtime,visualRevision:revision,storage:'local',images:{}})};}});
  const cold=new coldClient.TemplateGalleryClient({},()=>{},()=>{},()=>{},()=>{},()=>{});cold.setVisible(templates);await flush();assert.equal(generators,0);assert.equal(posts,0);cold.retry('one');await flush();assert.equal(repairRequests[0],'one');assert.equal(fullRequests,0);cold.destroy();
  const unavailableClient=load('apps/web/src/lib/template-gallery-client.ts',clientDeps,{fetch:async()=>({ok:false})});
  const unavailable=new unavailableClient.TemplateGalleryClient({},()=>{},()=>{},()=>{},()=>{},()=>{});unavailable.setVisible(templates);await flush();assert.equal(generators,0);unavailable.destroy();
  // Exercise the actual picker JSX handlers without a browser or DOM renderer.
  let stateCursor=0,pickerStates=[],clicked=[];
  const pickerWorker={retry:id=>clicked.push(['retry',id]),continueBatch:()=>clicked.push(['continue'])};
  const uiNames=['Button','Input','Field','FieldGroup','FieldLabel','Card','CardHeader','CardTitle','CardDescription','CardContent','CardFooter','Badge','Skeleton'];
  const pickerMocks={
   'react':{useState:()=>[pickerStates[stateCursor++],()=>{}],useRef:value=>({current:value===undefined?pickerWorker:value}),useMemo:fn=>fn(),useCallback:fn=>fn,useEffect(){},useLayoutEffect(){}},
   'react/jsx-runtime':webRequire('react/jsx-runtime'),'react-dom':{createPortal:element=>element},
   'lucide-react':Object.fromEntries(['CheckCircle2','ChevronDown','Gamepad2','ImageIcon','Loader2','RotateCcw'].map(name=>[name,name])),
   './ui':{Modal:'Modal',Notice:'Notice'},'@/src/lib/utils':{cn:(...values)=>values.filter(Boolean).join(' ')},
   '@/src/lib/game-builder':{GAME_TEMPLATES:templates.map(t=>({...t,name:t.id}))},
   '@/src/lib/game-template-presentation':{templateCategory:()=> 'Toán',templateDescription:()=> 'Mô tả',templateReferences:()=>[],templateSearchText:t=>t.id},
   '@/src/lib/template-thumbnail-client':{cachedThumbnail(){}},'@/src/lib/template-gallery-client':{TemplateGalleryClient:class{}},
  };
  for(const name of uiNames)pickerMocks['@/src/components/ui/'+({Field:'field',FieldGroup:'field',FieldLabel:'field',Card:'card',CardHeader:'card',CardTitle:'card',CardDescription:'card',CardContent:'card',CardFooter:'card'}[name]||name.toLowerCase())]??={};
  for(const name of uiNames){const file={Field:'field',FieldGroup:'field',FieldLabel:'field',Card:'card',CardHeader:'card',CardTitle:'card',CardDescription:'card',CardContent:'card',CardFooter:'card'}[name]||name.toLowerCase();pickerMocks['@/src/components/ui/'+file][name]=name;}
  const picker=load('apps/web/src/components/admin/game-template-picker.tsx',pickerMocks,{document:{body:{}}});
  function renderPicker(active,images={}){
   stateCursor=0;pickerStates=['','all',images,{one:true,two:true},active?'Mẫu one · Đang lưu ảnh…':'Thiếu ảnh','error',active,undefined,{columns:3,width:1000,height:540,top:0},{}];
   const element=picker.GameTemplatePicker({selectedId:'one',open:true,onOpenChange(){},onSelect(){}}).props.children[1];
   return element.type(element.props);
  }
  function nodes(element,predicate){
   if(Array.isArray(element))return element.flatMap(child=>nodes(child,predicate));
   if(!element||typeof element!=='object')return [];
   return [...(predicate(element)?[element]:[]),...nodes(element.props?.children,predicate)];
  }
  let pickerTree=renderPicker();
  const cardRetry=nodes(pickerTree,node=>node.props?.['aria-label']==='Thử lại ảnh one')[0];assert(cardRetry);
  cardRetry.props.onClick();assert.deepEqual(clicked.pop(),['retry','one']);
  const fullRebuild=nodes(pickerTree,node=>node.type==='Button'&&Array.isArray(node.props.children)&&node.props.children.includes('Tạo lại toàn bộ ảnh'))[0];assert(fullRebuild);
  fullRebuild.props.onClick();assert.deepEqual(clicked.pop(),['retry',undefined]);
  nodes(pickerTree,node=>node.type==='Button'&&node.props.children==='Tiếp tục ảnh thiếu')[0].props.onClick();assert.deepEqual(clicked.pop(),['continue']);
  pickerTree=renderPicker('one',{one:'saved.webp'});
  const loadingButton=nodes(pickerTree,node=>node.props?.['aria-label']==='Đang chụp lại ảnh one')[0];
  assert.equal(loadingButton.props.disabled,true);assert.equal(loadingButton.props['aria-busy'],true);
  assert.equal(nodes(loadingButton,node=>node.type==='Loader2'&&node.props.className==='animate-spin').length,1);
  assert.equal(nodes(pickerTree,node=>node.props?.['aria-label']==='Thử lại ảnh two')[0].props.disabled,false);
  assert.equal(nodes(pickerTree,node=>node.props?.role==='status').length,1); // Loading overlay on the existing image.
  pickerTree=renderPicker('one');
  assert.equal(nodes(pickerTree,node=>node.type?.name==='ThumbnailSkeleton'&&node.props.active===true).length,1); // Failed card switches to loading too.

  // Notifications must wait for an authoritative server check, even after every upload succeeds.
  const backendRevision='b'.repeat(24); // Browser compile fingerprint remains a: must not reject valid live metadata.
  let capture,stage,progressCallback,captureFailure,serverComplete=false,lastUpdate,fresh=false,destroyed=false,visibleIds=[],posted=[],updates=[];
  const timers=new Map();let timerId=0;
  class BatchGenerator{constructor(...args){capture=args[1];captureFailure=args[2];stage=args[4];progressCallback=args[5];fresh=args[6];}setVisible(items){visibleIds=items.map(t=>t.id);}destroy(){destroyed=true;}}
  const batch=load('apps/web/src/lib/template-gallery-batch.ts',{'./game-builder':{GAME_TEMPLATES:templates},'../../../../packages/shared-types/src/content-runtime':content,'./template-thumbnail-client':{TemplateThumbnailClient:BatchGenerator}},{
   document:{createElement:()=>({setAttribute(){},remove(){}}),body:{append(){}}},sessionStorage:{setItem(){},getItem(){return null;}},
   setTimeout:(fn,ms)=>{const id=++timerId;timers.set(id,{fn,ms});return id;},clearTimeout:id=>timers.delete(id),
   fetch:async(url,options)=>{if(options?.body)posted.push(JSON.parse(options.body));return {ok:true,json:async()=>url.includes('/status')?{batchId,status:serverComplete?'completed':'running',completed:serverComplete?2:1,total:2,pending:serverComplete?[]:['two'],visualRevision:backendRevision,runtimeRevision:runtime}: options?.method==='POST'?{src:catalog.galleryImageUrl(revision,key,batchId)}:{visualRevision:backendRevision,runtimeRevision:runtime,storage:'local'}};} ,
  });
  const off=batch.subscribeGalleryBatch(update=>{lastUpdate=update;});batch.resumeGalleryBatch({batchId,visualRevision:backendRevision,runtimeRevision:runtime,pending:['one','two'],total:2});assert.equal(fresh,true);
  off();assert.equal(destroyed,false); // Closing a modal subscription must not stop its app-level batch.
  batch.subscribeGalleryBatch(update=>{lastUpdate=update;updates.push(update);});
  await capture('one',image,{visualRevision:backendRevision,runtimeRevision:runtime,blueprint});
  await capture('two',image,{visualRevision:backendRevision,runtimeRevision:runtime,blueprint});await flush();
  assert.equal(lastUpdate.confirmed,false);assert.equal(lastUpdate.running,true);
  serverComplete=true;const poll=[...timers.values()].find(t=>t.ms===5000);assert(poll);poll.fn();await flush();
  assert.equal(lastUpdate.confirmed,true);assert.equal(lastUpdate.running,false);assert.match(lastUpdate.text,/Server xác nhận/);
  await batch.repairGalleryImage('one');assert.deepEqual(Array.from(visibleIds),['one']);
  assert.equal(lastUpdate.confirmed,false);assert.equal(lastUpdate.active,'one');
  stage('Đang chụp ảnh game mẫu…','ready');assert.match(lastUpdate.text,/Mẫu one/);assert.doesNotMatch(lastUpdate.text,/Batch|0\/49/);
  progressCallback(undefined);assert.equal(lastUpdate.active,'one');
  await capture('one',image,{visualRevision:backendRevision,runtimeRevision:runtime,blueprint});await flush();
  assert.equal(posted.at(-1).repair,true);assert.equal(posted.at(-1).batchId,undefined);
  assert.equal(lastUpdate.confirmed,true);assert.equal(lastUpdate.repair,true);assert.match(lastUpdate.text,/mẫu one/);
  serverComplete=false;await batch.continueGalleryBatch();assert.deepEqual(Array.from(visibleIds),['two']);
  serverComplete=true;await capture('two',image,{visualRevision:backendRevision,runtimeRevision:runtime,blueprint});await flush();
  assert.equal(posted.at(-1).batchId,batchId);assert.equal(posted.at(-1).repair,undefined);
  // Card retry takes priority over a running/resumed full batch; stale callbacks cannot restore it.
  serverComplete=false;await batch.continueGalleryBatch();
  const obsoleteStage=stage,obsoleteProgress=progressCallback,obsoleteFailure=captureFailure;
  await batch.repairGalleryImage('one');assert.deepEqual(Array.from(visibleIds),['one']);assert.equal(lastUpdate.active,'one');
  obsoleteStage('Batch cũ','ready');obsoleteProgress('two');obsoleteFailure('two');
  assert.equal(lastUpdate.active,'one');assert.equal(lastUpdate.running,true);assert.doesNotMatch(lastUpdate.text,/Batch/);
  progressCallback(undefined);assert.equal(lastUpdate.active,'one');
  const saving=capture('one',image,{visualRevision:backendRevision,runtimeRevision:runtime,blueprint});
  assert.equal(lastUpdate.active,'one');assert.match(lastUpdate.text,/Đang lưu/);assert.equal(lastUpdate.confirmed,false);
  await saving;assert.equal(lastUpdate.active,undefined);assert.equal(lastUpdate.confirmed,true);
  console.log('PASS: actual picker button dispatch/card spinner, repair stages through upload, running-batch preemption/stale callbacks; single-card repair/immutable URL/pointer isolation, partial batch counts/resume, repair retention; retention/current/backup/in-flight guards, local deletion, R2 pagination/partial deletion, cleanup auth; stored/missing/error libraries never create Canvas; full-batch images persist; WebP bounds; auth/revision/batch guards; local persistence; forced full batch; server confirms only complete storage.');
 }finally{fs.rmSync(temp,{recursive:true,force:true});}
})().catch(error=>{console.error(error);process.exitCode=1;});
