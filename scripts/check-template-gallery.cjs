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
 const context={module,exports:module.exports,require:name=>name in mocks?mocks[name]:require(name),Buffer,TextDecoder,Uint8Array,AbortController,URL,Response,Error,setTimeout,clearTimeout,queueMicrotask,GAME_GALLERY_VISUAL_REVISION:revision,...globals};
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
 const temp=fs.mkdtempSync(path.join(os.tmpdir(),'gallery-v2-check-'));
 try{
  const processMock={env:{NODE_ENV:'development'},cwd:()=>temp};
  const storage=load('apps/web/src/lib/template-image-storage.ts',{'@aws-sdk/client-s3':{},'./document-storage':{storageReady:()=>false}},{process:processMock});
  const bytes=Buffer.alloc(30);bytes.write('RIFF');bytes.writeUInt32LE(22,4);bytes.write('WEBP',8);bytes.write('VP8 ',12);bytes.writeUInt32LE(10,16);bytes[23]=0x9d;bytes[24]=1;bytes[25]=0x2a;bytes.writeUInt16LE(480,26);bytes.writeUInt16LE(270,28);
  const image='data:image/webp;base64,'+bytes.toString('base64'),key=catalog.galleryKey(blueprint);
  assert.equal(storage.decodeGalleryImage(image).length,30);
  const bad=Buffer.from(bytes);bad.writeUInt16LE(1920,26);assert.throws(()=>storage.decodeGalleryImage('data:image/webp;base64,'+bad.toString('base64')),/DIMENSIONS/);
  assert.throws(()=>storage.decodeGalleryImage('data:image/png;base64,AAA='),/INVALID/);
  await storage.saveGalleryImage(revision,key,bytes);assert(await storage.galleryImageExists(revision,key));assert((await storage.loadGalleryImage(revision,key)).equals(bytes));
  await assert.rejects(storage.loadGalleryImage(revision,'../secret'),/INVALID/);await assert.rejects(storage.deleteGalleryObjects([{key:'phase2/document.webp'}]),/INVALID/);
  const store=load('apps/web/src/lib/template-gallery-store.ts',{'./pool':{pool:null}},{process:processMock});
  let liveRevision=revision;
  const catalog200=Array.from({length:200},(_,i)=>({id:i===0?'one':i===1?'two':'template-'+i})),revisions=new Map();
  const fingerprint=t=>({value:t.id+':'+(revisions.get(t.id)||1),parts:{blueprint:String(revisions.get(t.id)||1)},unknown:false});
  const fingerprints={templateFingerprint:fingerprint,fingerprintReasons:(saved,current)=>!saved?['legacy']:saved.value!==current.value?['Cấu hình mẫu đổi']:[]};
  let missingFiles=new Set();
  const library=load('apps/web/src/lib/template-gallery-library.ts',{'./game-builder':{GAME_TEMPLATES:catalog200},'./game-template-presentation':{templateBlueprint},'../../../../packages/shared-types/src/content-runtime':content,'./template-gallery-revision':{galleryRevision:()=>liveRevision},'./template-gallery-catalog':catalog,'./template-gallery-fingerprint':fingerprints,'./template-gallery-store':store,'./template-image-storage':{...storage,galleryImageExists:async(r,k,g)=>!missingFiles.has(k)}});
  // Legacy import scans all revision prefixes, keeps two newest pointers, and maps older duplicates too.
  await storage.saveGalleryImage('b'.repeat(24),key,bytes);await storage.saveGalleryImage('c'.repeat(24),key,bytes);
  const dry=await library.importLegacyGallery(true);assert.equal(dry.imported,1);assert.equal(dry.unmapped,0);assert.equal((await store.readGalleryState()).imported,false);
  await library.importLegacyGallery();let state=await store.readGalleryState();assert(state.images.one.backup);assert.equal(library.libraryIndex(state).cards.one.freshness,'stale');
  const legacyKey=require('node:crypto').createHash('sha256').update('phase3-v24-client-performance|'+JSON.stringify(templateBlueprint(templates[1]))).digest('hex')+'.webp';
  await storage.saveGalleryImage('b'.repeat(24),legacyKey,bytes);
  const importedBefore=JSON.stringify((await store.readGalleryState()).images.one);
  const legacyDry=await library.importLegacyGallery(true,true);assert.equal(legacyDry.imported,1);assert.equal((await store.readGalleryState()).images.two,undefined);
  await library.importLegacyGallery(false,true);const legacyState=await store.readGalleryState();assert.equal(legacyState.images.two.current.runtimeRevision,'phase3-v24-client-performance');assert.equal(legacyState.unmapped,0);assert.equal(JSON.stringify(legacyState.images.one),importedBefore);assert.equal(library.libraryIndex(legacyState).cards.two.freshness,'stale');
  const pointer=t=>({revision,key:catalog.galleryKey(JSON.stringify(templateBlueprint(t))),generation:'auto',storedAt:new Date().toISOString(),blueprint:JSON.stringify(templateBlueprint(t)),runtimeRevision:runtime,verified:true,fingerprint:fingerprint(t)});
  await store.changeGalleryState(s=>{s.imported=true;s.unmapped=0;for(const t of catalog200)s.images[t.id]={current:pointer(t),version:'version-'+t.id};});
  revisions.set('one',2);revisions.set('two',2);liveRevision='d'.repeat(24);
  state=await store.readGalleryState();let index=library.libraryIndex(state);assert.equal(index.counts.stale,2);assert.equal(index.counts.fresh,198);assert(index.images.one.includes(revision));
  const changed=await library.startLibraryJob('changed');assert.deepEqual(Array.from(changed.pending),['one','two']);assert.equal(changed.total,2);assert.equal(changed.blueprints.one,JSON.stringify(templateBlueprint(catalog200[0])));
  const otherBefore=JSON.stringify(state.images.two);
  const repair=await library.startLibraryJob('repair','one');assert.equal((await store.readGalleryState()).job.id,changed.batchId);
  const saved=await library.commitLibraryImage('one',pointer(catalog200[0]),undefined,repair.pointerVersion);assert.equal(saved.counts.fresh,199);
  state=await store.readGalleryState();assert.equal(JSON.stringify(state.images.two),otherBefore);assert.equal(state.job.targets.one.status,'success');assert(state.images.one.backup);
  await assert.rejects(library.commitLibraryImage('one',pointer(catalog200[0]),undefined,repair.pointerVersion),e=>e.code==='GALLERY_POINTER_CHANGED');
  await library.failLibraryTarget(changed.batchId,'two',{code:'SCENE_CONTENT_UNAVAILABLE',message:'Con quay lại chọn hành trình nhé.',stage:'Dựng/chụp ảnh Game'});
  let status=library.jobStatus(await store.readGalleryState());assert.equal(status.status,'partial');assert.equal(status.errors.two.code,'SCENE_CONTENT_UNAVAILABLE');assert.equal(status.completed,1);
  const resumed=await library.startLibraryJob('resume');assert.deepEqual(Array.from(resumed.pending),['two']);
  await library.commitLibraryImage('two',pointer(catalog200[1]),resumed.batchId,resumed.pointerVersions.two);
  status=await library.confirmedJobStatus(resumed.batchId);assert.equal(status.status,'completed');
  // Storage confirmation must reject a missing file despite successful upload metadata.
  await store.changeGalleryState(s=>{delete s.job.confirmedAt;});missingFiles.add(pointer(catalog200[1]).key);
  status=await library.confirmedJobStatus(resumed.batchId);assert.equal(status.status,'partial');assert.equal(status.errors.two.code,'GALLERY_FILE_MISSING');const missingIndex=library.libraryIndex(await store.readGalleryState());assert.equal(missingIndex.cards.two.freshness,'stale');assert(missingIndex.cards.two.reasons.some(r=>r.includes('backup')));missingFiles.clear();
  revisions.set('one',3);status=library.jobStatus(await store.readGalleryState());assert.deepEqual(Array.from(status.changed),['one']);
  const resumeChanged=await library.startLibraryJob('resume');assert.deepEqual(Array.from(resumeChanged.pending),['one','two']);
  const all=await library.startLibraryJob('all');assert.equal(all.total,200);assert.equal(all.pending.length,200);
  await assert.rejects(library.commitLibraryImage('one',pointer(catalog200[0]),changed.batchId,repair.pointerVersion),e=>e.code==='GALLERY_JOB_SUPERSEDED');
  // Local metadata writes are serialized across callers, including distinct cards.
  await Promise.all(Array.from({length:10},(_,i)=>store.changeGalleryState(s=>{s.images['concurrent-'+i]={current:pointer(catalog200[0]),version:String(i)};})));
  assert.equal(Object.keys((await store.readGalleryState()).images).filter(id=>id.startsWith('concurrent-')).length,10);
  // Execute the additive schema and real Postgres queries on an isolated in-memory database.
  const {PGlite}=webRequire('@electric-sql/pglite'),db=new PGlite();
  try{await db.exec(fs.readFileSync('apps/web/scripts/migrations/gallery-library-v2.sql','utf8'));
   const query=(sql,args)=>/pg_advisory_xact_lock|SET LOCAL lock_timeout/.test(sql)?Promise.resolve({rows:[]}):db.query(sql,args);
   const dbStore=load('apps/web/src/lib/template-gallery-store.ts',{'./pool':{pool:{query,connect:async()=>({query,release(){}})}}},{process:{env:{NODE_ENV:'production'},cwd:()=>temp}});
   await dbStore.changeGalleryState(s=>{s.imported=true;s.images.one={current:pointer(catalog200[0]),version:'db-version'};});
   assert.equal((await dbStore.readGalleryState()).images.one.version,'db-version');
   await assert.rejects(dbStore.changeGalleryState(s=>{s.images.two={current:pointer(catalog200[1]),version:'rollback'};throw Error('rollback');}),/rollback/);
   assert.equal((await dbStore.readGalleryState()).images.two,undefined);
  }finally{await db.close();}
  // Actual authenticated upload route: revision/runtime/blueprint guards, immutable file/readback, CAS.
  const routeDeps={...shared,'@/src/lib/template-image-storage':storage,'@/src/lib/template-gallery-catalog':catalog,'@/src/lib/template-gallery-store':store,'@/src/lib/template-gallery-library':library,'@/src/lib/template-gallery-fingerprint':fingerprints,'../../../../../../../../packages/shared-types/src/content-runtime':content,'@/src/lib/template-gallery-revision':{galleryRevision:()=>liveRevision}};
  const route=load('apps/web/src/app/api/admin/games/template-images/route.ts',routeDeps);
  authenticated=false;assert.equal((await route.GET(request('/images'))).status,401);authenticated=true;
  const payload={id:'one',image,blueprint,visualRevision:liveRevision,runtimeRevision:runtime,fingerprint:fingerprint(catalog200[0]).value,repair:true,pointerVersion:(await store.readGalleryState()).images.one.version};
  for(const [field,value] of [['runtimeRevision','old'],['visualRevision','b'.repeat(24)],['blueprint','old-default']]){const rejected=await route.POST(request('/images',{...payload,[field]:value}));assert.equal(rejected.status,409);const detail=await rejected.json();assert.deepEqual(detail.mismatches,[field]);assert.equal(detail.id,'one');assert.match(detail.error,/Mẫu one/);}
  const writesBeforeReject=JSON.stringify((await store.readGalleryState()).images.one);
  await route.POST(request('/images',{...payload,blueprint:'old-default'}));assert.equal(JSON.stringify((await store.readGalleryState()).images.one),writesBeforeReject);
  assert.equal((await route.POST(request('/images',{...payload,image:'x'.repeat(1_050_001)}))).status,413);
  const brokenStorage=load('apps/web/src/app/api/admin/games/template-images/route.ts',{...routeDeps,'@/src/lib/template-image-storage':{...storage,loadGalleryImage:async()=>{throw Error('mock storage unavailable');}}});assert.equal((await brokenStorage.GET(request('/images?revision='+revision+'&key='+key))).status,503);
  const response=await route.POST(request('/images',payload));assert.equal(response.status,200);const upload=await response.json();assert(upload.src.includes(liveRevision));assert.equal(upload.card.freshness,'fresh');
  assert.equal((await route.POST(request('/images',payload))).status,409);
  const metadata=await (await route.GET(request('/images'))).json();assert(metadata.images.two);assert.equal(metadata.cards.two.freshness,'stale');
  assert.equal((await route.GET(request('/images?revision='+revision+'&key='+('f'.repeat(64))+'.webp'))).status,404);
  // Retention protects exact current/backup keys across revisions, partial jobs and missing files.
  const stateForCleanup=await store.readGalleryState();stateForCleanup.job=undefined;
  const keep=Object.values(stateForCleanup.images).flatMap(r=>[r.current,r.backup].filter(Boolean)).map(p=>'template-gallery/v1/'+p.revision+'/'+p.generation+'/'+p.key);
  const owned=k=>({key:k,modified:Date.now()-25*3600000,size:30});let deleted=[];
  const cleanup=load('apps/web/src/lib/template-gallery-cleanup.ts',{'./template-gallery-store':{readGalleryState:async()=>stateForCleanup},'./template-gallery-library':{libraryIndex:()=>({counts:{fresh:200,total:200}}),missingGalleryPointers:async()=>Array.from(missingFiles)},'./template-image-storage':{galleryInventory:async()=>[...keep.map(owned),owned('template-gallery/v1/'+revision+'/auto/'+('e'.repeat(64))+'.webp'),{...owned('template-gallery/v1/'+revision+'/auto/'+('f'.repeat(64))+'.webp'),modified:Date.now()-3600000}],deleteGalleryObjects:async objects=>{deleted=objects;return {deleted:objects.length,bytes:objects.length*30,failed:0};}}});
  assert.equal((await cleanup.cleanupGallery()).deleted,1);assert(deleted.every(o=>!keep.includes(o.key)));
  missingFiles.add('one');assert.equal((await cleanup.cleanupGallery()).status,'waiting');missingFiles.clear();stateForCleanup.unmapped=1;assert.equal((await cleanup.cleanupGallery()).status,'waiting');stateForCleanup.unmapped=0;
  stateForCleanup.job={targets:{one:{status:'pending'}}};assert.equal((await cleanup.cleanupGallery()).status,'waiting');
  // R2 requests are mocked: pagination excludes documents and reports partial deletion accurately.
  class Command{constructor(input){this.input=input;}}let pages=0;
  const r2=load('apps/web/src/lib/template-image-storage.ts',{'@aws-sdk/client-s3':{ListObjectsV2Command:Command,DeleteObjectsCommand:Command},'./document-storage':{storageReady:()=>true,storage:()=>({send:async command=>command.input.Delete?{Deleted:[{Key:command.input.Delete.Objects[0].Key}],Errors:[{Key:command.input.Delete.Objects[1].Key}]}:++pages===1?{Contents:[{Key:keep[0],LastModified:new Date(),Size:30},{Key:'phase2/private.pdf'}],IsTruncated:true,NextContinuationToken:'next'}:{Contents:[{Key:keep[1],LastModified:new Date(),Size:30}]}})}},{process:{env:{NODE_ENV:'production',R2_BUCKET_NAME:'mock'},cwd:()=>temp}});
  const cleanupRoute=load('apps/web/src/app/api/admin/games/template-images/cleanup/route.ts',{...shared,'@/src/lib/template-gallery-cleanup':{cleanupGallery:async()=>({deleted:2})}});authenticated=false;assert.equal((await cleanupRoute.POST(request('/cleanup',{}))).status,401);authenticated=true;assert.equal((await(await cleanupRoute.POST(request('/cleanup',{}))).json()).deleted,2);
  const objects=await r2.galleryInventory();assert.equal(pages,2);assert.equal(objects.length,2);const partial=await r2.deleteGalleryObjects(objects);assert.equal(partial.deleted,1);assert.equal(partial.failed,1);
  // Loading stale images, scrolling, and reloading never instantiate a Canvas or POST a capture.
  const errorModule=load('apps/web/src/lib/template-gallery-error.ts');let sources=[],repairs=[],syncs=0,posts=0;
  const batchStub={galleryBatchRunning:()=>false,subscribeGalleryBatch:()=>()=>{},repairGalleryImage:async id=>repairs.push(id),syncChangedGallery:async()=>syncs++,rebuildGalleryBatch:async()=>{},continueGalleryBatch:async()=>{}};
  const client=load('apps/web/src/lib/template-gallery-client.ts',{'./game-builder':{GAME_TEMPLATES:templates},'./game-template-presentation':{templateBlueprint},'../../../../packages/shared-types/src/content-runtime':content,'./template-gallery-batch':batchStub,'./template-gallery-error':errorModule},{fetch:async(url,options)=>{if(options?.method==='POST')posts++;return {ok:true,json:async()=>({visualRevision:revision,runtimeRevision:'old-runtime',storage:'local',cards:{one:{displaySrc:catalog.galleryImageUrl(revision,key),freshness:'stale',reasons:['Cấu hình mẫu đổi']}},counts:{fresh:0,stale:1,missing:1}})};}});
  const consumer=new client.TemplateGalleryClient({},(id,src)=>sources.push(src),()=>{},()=>{},()=>{},()=>{});await flush();consumer.setVisible(templates);assert.equal(sources.length,1);assert.equal(posts,0);consumer.reloadImage('one');assert(sources.at(-1).includes('&retry='));consumer.retry('one');consumer.syncChanged();await flush();assert.deepEqual(repairs,['one']);assert.equal(syncs,1);consumer.destroy();
  // Worker retries a scene error once, records its code, then advances to the next template.
  let capture,failure,visible=[],retried=[],lastUpdate,statusComplete=false,posted=[],timers=new Map(),timerId=0;
  const batchId='11111111-1111-4111-8111-111111111111';
  class Generator{constructor(...args){capture=args[1];failure=args[2];}setVisible(items){visible=items.map(t=>t.id);}retryOne(id){retried.push(id);}destroy(){}}
  const worker=load('apps/web/src/lib/template-gallery-batch.ts',{'./game-builder':{GAME_TEMPLATES:templates},'../../../../packages/shared-types/src/content-runtime':content,'./template-thumbnail-client':{TemplateThumbnailClient:Generator},'./template-gallery-error':errorModule},{document:{createElement:()=>({setAttribute(){},remove(){}}),body:{append(){}}},sessionStorage:{getItem(){return null;},setItem(){}},setTimeout:(fn,ms)=>{const id=++timerId;timers.set(id,{fn,ms});return id;},clearTimeout:id=>timers.delete(id),fetch:async(url,options)=>{if(options?.body)posted.push(JSON.parse(options.body));return {ok:true,json:async()=>url.includes('/status')?{batchId,status:statusComplete?'partial':'running',total:2,completed:1,failed:['one'],pending:statusComplete?[]:['two'],visualRevision:revision,runtimeRevision:runtime}:{src:catalog.galleryImageUrl(revision,key)}};}});
  worker.subscribeGalleryBatch(u=>lastUpdate=u);worker.resumeGalleryBatch({batchId,visualRevision:revision,runtimeRevision:runtime,pending:['one','two'],total:2,fingerprints:{one:'one:1',two:'two:1'},pointerVersions:{one:null,two:null}});
  failure('one',{code:'SCENE_CONTENT_UNAVAILABLE',message:'Con quay lại chọn hành trình nhé.',stage:'Dựng/chụp ảnh Game'});assert.deepEqual(retried,['one']);
  failure('one',{code:'SCENE_CONTENT_UNAVAILABLE',message:'Con quay lại chọn hành trình nhé.',stage:'Dựng/chụp ảnh Game'});await flush();assert.deepEqual(Array.from(visible),['two']);assert.equal(posted[0].error.code,'SCENE_CONTENT_UNAVAILABLE');
  await capture('two',image,{visualRevision:revision,runtimeRevision:runtime,blueprint});await flush();assert.equal(lastUpdate.confirmed,false);assert.equal(lastUpdate.running,true);
  statusComplete=true;[...timers.values()].find(t=>t.ms===5000).fn();await flush();assert.equal(lastUpdate.running,false);assert.equal(lastUpdate.confirmed,true);assert.match(lastUpdate.text,/Lỗi riêng: one/);
  // A 409 refreshes the same partial job once; persistent drift stops rather than looping/full batch.
  let recoveryCapture,recoveryUpdate,resumeCalls=0;
  const recoveryJob={batchId,visualRevision:revision,runtimeRevision:runtime,pending:['two'],total:2,fingerprints:{two:'two:1'},pointerVersions:{two:null},blueprints:{two:blueprint}};
  const recoveryWorker=load('apps/web/src/lib/template-gallery-batch.ts',{'./game-builder':{GAME_TEMPLATES:templates},'../../../../packages/shared-types/src/content-runtime':content,'./template-thumbnail-client':{TemplateThumbnailClient:class{constructor(...args){recoveryCapture=args[1];assert.equal(args[7].two,blueprint);}setVisible(){}destroy(){}}},'./template-gallery-error':errorModule},{document:{createElement:()=>({setAttribute(){},remove(){}}),body:{append(){}}},fetch:async(url,options)=>{const body=JSON.parse(options.body);if(url.endsWith('/rebuild')){assert.equal(body.mode,'resume');resumeCalls++;return {ok:true,json:async()=>recoveryJob};}return {ok:false,status:409,json:async()=>({code:'GALLERY_REVISION_MISMATCH',error:'Blueprint changed'})};}});
  recoveryWorker.subscribeGalleryBatch(u=>recoveryUpdate=u);recoveryWorker.resumeGalleryBatch(recoveryJob);
  await recoveryCapture('two',image,{visualRevision:revision,runtimeRevision:runtime,blueprint});assert.equal(resumeCalls,1);assert.equal(recoveryUpdate.running,true);
  await recoveryCapture('two',image,{visualRevision:revision,runtimeRevision:runtime,blueprint});assert.equal(resumeCalls,1);assert.equal(recoveryUpdate.running,false);assert.match(recoveryUpdate.text,/Mẫu two.*GALLERY_REVISION_MISMATCH.*HTTP 409/);
  // Stale Admin defaults cannot change the blueprint requested by the server job.
  let sent,evidenceReceived;
  const actualThumbnail=load('apps/web/src/lib/template-thumbnail-client.ts',{'../../../../packages/shared-types/src/content-runtime':content,'./game-template-presentation':{templateBlueprint:()=>{throw Error('stale browser default must not be used');}},'./template-gallery-error':errorModule},{window:{},document:{hidden:false},Image:class{decode(){return Promise.resolve();}},setTimeout:()=>1,clearTimeout(){}});
  const renderer=Object.create(actualThumbnail.TemplateThumbnailClient.prototype);
  const serverBlueprint={levelId:'template-one',gameplayData:{leftItemsCount:6,rightItemsCount:4}};
  Object.assign(renderer,{visible:[templates[0]],images:new Set(),failed:new Set(),fresh:true,ready:true,generation:0,serial:0,prefix:'http://game|'+runtime+'|'+revision,blueprints:{one:JSON.stringify(serverBlueprint)},progress(){},send:value=>{sent=value;},image:(id,src,evidence)=>{evidenceReceived=evidence;},schedule(){}});
  await renderer.run();assert.equal(JSON.stringify(sent.blueprint),JSON.stringify(serverBlueprint));
  const captureJob=renderer.current;renderer.prefix='http://game|'+runtime+'|'+'b'.repeat(24);
  await renderer.deliver(captureJob,image,false);assert.equal(evidenceReceived.visualRevision,revision);assert.equal(evidenceReceived.blueprint,JSON.stringify(serverBlueprint));
  // Exercise actual JSX handlers without mounting a browser/DOM renderer.
  let cursor=0,pickerStates=[],clicked=[];
  const pickerWorker={retry:id=>clicked.push(['retry',id]),continueBatch:()=>clicked.push(['continue']),syncChanged:ids=>clicked.push(['changed',...ids]),refresh:()=>clicked.push(['refresh'])};
  const pickerMocks={'react':{useState:()=>[pickerStates[cursor++],()=>{}],useRef:v=>({current:v===undefined?pickerWorker:v}),useMemo:fn=>fn(),useCallback:fn=>fn,useEffect(){},useLayoutEffect(){}},'react/jsx-runtime':webRequire('react/jsx-runtime'),'react-dom':{createPortal:element=>element},'./use-saved-admin-filters':{useSavedAdminFilters:()=>({value:{search:'',category:'all',attention:'all'},update(){}})},'./ui':{Modal:'Modal',Notice:'Notice'},'lucide-react':Object.fromEntries(['CheckCircle2','ChevronDown','Gamepad2','ImageIcon','Loader2','RotateCcw'].map(n=>[n,n])),'@/src/lib/utils':{cn:(...a)=>a.filter(Boolean).join(' ')},'@/src/lib/game-builder':{GAME_TEMPLATES:templates.map(t=>({...t,name:t.id}))},'@/src/lib/game-template-presentation':{templateCategory:()=> 'Toán',templateDescription:()=> 'Mô tả',templateReferences:()=>[],templateSearchText:t=>t.id},'@/src/lib/template-thumbnail-client':{cachedThumbnail(){}},'@/src/lib/template-gallery-client':{TemplateGalleryClient:class{}}};
  const componentGroups={button:['Button'],input:['Input'],field:['Field','FieldGroup','FieldLabel'],card:['Card','CardHeader','CardTitle','CardDescription','CardContent','CardFooter'],badge:['Badge'],skeleton:['Skeleton']};
  for(const [file,names] of Object.entries(componentGroups))pickerMocks['@/src/components/ui/'+file]=Object.fromEntries(names.map(n=>[n,n]));
  const picker=load('apps/web/src/components/admin/game-template-picker.tsx',pickerMocks,{document:{body:{}}});
  function renderPicker(active){cursor=0;pickerStates=[{one:'saved.webp'},{two:true},'Thông báo','error',active,undefined,{columns:3,width:1000,height:540,top:0},{}];const child=picker.GameTemplatePicker({selectedId:'one',open:true,onOpenChange(){},onSelect(){}}).props.children[1];return child.type(child.props);}
  function nodes(e,predicate){if(Array.isArray(e))return e.flatMap(child=>nodes(child,predicate));if(!e||typeof e!=='object')return [];return [...(predicate(e)?[e]:[]),...nodes(e.props?.children,predicate)];}
  let tree=renderPicker();nodes(tree,e=>e.props?.['aria-label']==='Thử lại ảnh one')[0].props.onClick();assert.deepEqual(clicked.pop(),['retry','one']);
  nodes(tree,e=>e.type==='Button'&&e.props.children==='Đồng bộ ảnh lệch/thiếu')[0].props.onClick();assert.deepEqual(clicked.pop(),['changed','two']);
  nodes(tree,e=>e.type==='Button'&&e.props.children==='Tiếp tục ảnh thiếu')[0].props.onClick();assert.deepEqual(clicked.pop(),['continue']);
  const full=nodes(tree,e=>e.type==='Button'&&Array.isArray(e.props.children)&&e.props.children.includes('Tạo lại toàn bộ ảnh'))[0];full.props.onClick();assert.deepEqual(clicked.pop(),['retry',undefined]);
  tree=renderPicker('one');assert.equal(nodes(tree,e=>e.props?.['aria-label']==='Đang chụp lại ảnh one')[0].props.disabled,true);assert.equal(nodes(tree,e=>e.props?.role==='status').length,1);
  // Real dependency walker excludes unrelated renderers and catches used art / shared code.
  const fixture=path.join(temp,'dependency-fixture');fs.mkdirSync(path.join(fixture,'src/scenes'),{recursive:true});fs.mkdirSync(path.join(fixture,'public/assets/shared'),{recursive:true});
  fs.writeFileSync(path.join(fixture,'public/assets/shared/asset-manifest.json'),JSON.stringify({families:{test:{assets:{token:{path:'assets/shared/token.png'},unused:{path:'assets/shared/unused.png'}}}}}));
  fs.writeFileSync(path.join(fixture,'public/assets/shared/token.png'),'first');fs.writeFileSync(path.join(fixture,'public/assets/shared/unused.png'),'first');fs.writeFileSync(path.join(fixture,'src/preview-entry.ts'),"import './main';");fs.writeFileSync(path.join(fixture,'src/main.ts'),'export const gameConfig = {width:1920,\n  scene: []};');
  fs.writeFileSync(path.join(fixture,'src/scenes/SelectExtremeScene.ts'),"const asset='token';");fs.writeFileSync(path.join(fixture,'src/scenes/CountCategoryScene.ts'),"const asset='unused';");
  const {createTemplateDependencies}=await import(path.resolve('apps/game/template-visual-dependencies.mjs'));const dependencies=createTemplateDependencies(fixture),before=JSON.stringify(dependencies.snapshot('03N'));
  const relevant=s=>JSON.stringify({code:s.code,art:s.art,direct:s.direct,font:s.font});const relevantBefore=relevant(dependencies.snapshot('03N'));
  fs.writeFileSync(path.join(fixture,'src/scenes/CountCategoryScene.ts'),"const asset='unused';const changed=true;");fs.writeFileSync(path.join(fixture,'public/assets/shared/unused.png'),'second');assert.equal(relevant(dependencies.snapshot('03N')),relevantBefore);
  fs.writeFileSync(path.join(fixture,'public/assets/shared/token.png'),'second-used');assert.notEqual(relevant(dependencies.snapshot('03N')),relevantBefore);assert.equal(dependencies.snapshot('unknown').unknown,true);
  // Actual LessonScene init reproduces largest's missing-context bug and accepts pinned levelId.
  const lessonSource=fs.readFileSync('apps/game/src/scenes/LessonScene.ts','utf8'),lessonMocks={};
  for(const match of lessonSource.matchAll(/from ['"]([^'"]+)['"]/g))lessonMocks[match[1]]={};
  Object.assign(lessonMocks,{'phaser':{default:{Scene:class{}}},'../ui/pauseControls':{PAUSE_ASSETS:[]},'../ui/visualHelp':{VISUAL_HELP_ASSETS:[]},'@math-for-kids/shared-types':{safeUUID:()=> 'test-run'},'../services/preferences':{prefersReducedMotion:()=>true},'../services/api':{gameApi:{getChosenAvatarId:()=> 'chibi_bo_superman'}},'../ui/gameplayArt':{HERO_IDS:['chibi_bo_superman']},'../models/regionPath':{blueprintForLevel:id=>id==='template-largest'?{screenId:'03N',blueprint:{levelId:id}}:undefined,isLevelUnlocked:()=>true},'../models/lessonSession':{LessonSession:class{}}});
  const {LessonScene}=load('apps/game/src/scenes/LessonScene.ts',lessonMocks),boot=load('apps/game/src/services/previewSceneBoot.ts');
  const scene=new LessonScene('03N','mg_extreme',[]);scene.init();assert.match(scene.error,/Con quay lại/);scene.init(boot.previewBootData({levelId:'template-largest'})({}));assert.equal(scene.error,'');assert.equal(scene.level.levelId,'template-largest');
  const previewSource=fs.readFileSync('apps/game/src/preview-entry.ts','utf8'),ast=ts.createSourceFile('preview-entry.ts',previewSource,ts.ScriptTarget.Latest,true);let bootExpression;
  function findBoot(node){if(ts.isCallExpression(node)&&node.expression.getText(ast)==='previewBootData')bootExpression=node.getText(ast);ts.forEachChild(node,findBoot);}findBoot(ast);assert(bootExpression);
  const actualBoot=vm.runInNewContext(bootExpression,{previewBootData:boot.previewBootData,bossContext:undefined,compiled:{blueprint:{levelId:'template-largest'}}});scene.init(actualBoot({}));assert.equal(scene.error,'');
  const bossBoot=boot.previewBootData({context:'first'});assert.equal(bossBoot({}).context,'first');assert.equal(bossBoot({context:'next'}).context,'next');
  console.log('PASS: 200 templates / 2 changed targets; preserved old URLs; legacy dry-run/import; per-card isolation + CAS; partial failure/resume; physical file confirmation; local concurrency; additive PostgreSQL schema/read/write/rollback; actual upload guards; exact-pointer retention; mocked R2 pagination/partial delete; consumer never captures on load; worker retries/continues; actual LessonScene largest boot context and boss restarts. No browser/live API/DB/R2.');
 }finally{fs.rmSync(temp,{recursive:true,force:true});}
})().catch(error=>{console.error(error);process.exitCode=1;});
