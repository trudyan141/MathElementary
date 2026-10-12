const assert = require('node:assert/strict');
const fs = require('node:fs'), vm = require('node:vm');
const ts = require('../apps/web/node_modules/typescript');
const { QueryClient } = require('../apps/web/node_modules/@tanstack/react-query');
const { PGlite } = require('../apps/web/node_modules/@electric-sql/pglite');
function load(file, globals = {}, replacements = {}) {
 const module = { exports: {} };
 const source = ts.transpileModule(fs.readFileSync(file,'utf8'), {compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX,esModuleInterop:true}}).outputText;
 vm.runInNewContext(source, {module,exports:module.exports,require:id=>replacements[id] ?? require('../apps/web/node_modules/'+id),console,Response,AbortController,Buffer,URL,URLSearchParams,structuredClone,...globals}, {filename:file});
 return module.exports;
}
async function run() {
 require('./check-scene-handoff.cjs');
 let clock=0, calls=0, release;
 const {ReadCache}=load('apps/game/src/services/readCache.ts');
 const cache=new ReadCache(100,2,()=>clock);
 const slow=()=>{calls++;return new Promise(resolve=>release=resolve);};
 const first=cache.read('parent-a/child-a',slow), duplicate=cache.read('parent-a/child-a',slow);
 await Promise.resolve();assert.equal(calls,1);release(['a']);assert.equal((await first)[0],'a');await duplicate;
 await cache.read('parent-a/child-a',slow);assert.equal(calls,1);
 clock=101;let refreshed;assert.equal((await cache.read('parent-a/child-a',async()=>['fresh'],data=>refreshed=data))[0],'a');
 await new Promise(resolve=>setImmediate(resolve));assert.equal(refreshed[0],'fresh');
 assert.equal(cache.peek('parent-b/child-a'),undefined,'Owner-scoped keys cannot share private data');
 const pending=cache.read('new-owner',slow);await Promise.resolve();cache.clear();release(['late']);await assert.rejects(pending,/invalidated/);assert.equal(cache.peek('new-owner'),undefined);
 await assert.rejects(cache.read('error',async()=>{throw Error('offline');}));assert.equal(cache.peek('error'),undefined,'Errors are not cached as empty success');
 console.log('PASS: game cache dedup, TTL, SWR notification, owner isolation, clear during request, error retry.');

 const harness = require('./check-counting-loop.cjs'), gameApi = harness.gameApi;
 await gameApi.ready;
 const base = { ...gameApi.getProfile(), inventory: [], equippedItems: [] };
 let inboxCalls = 0, lateInbox;
 harness.setFetchHandler(async url => {
  if (url.includes('/api/learning/inbox?')) {
   inboxCalls++;
   if (url.includes('cache-child-a')) return new Promise(resolve => lateInbox = resolve);
   return { ok: true, json: async () => ({ exams: [{ assignmentId: 'child-b-exam' }] }) };
  }
  return { ok: false, json: async () => ({}) };
 });
 gameApi.adoptProfile({ ...base, parentId: 'cache-owner-a', childId: 'cache-child-a' });
 const oldInbox = gameApi.fetchInboxExams(); await Promise.resolve();
 gameApi.adoptProfile({ ...base, parentId: 'cache-owner-b', childId: 'cache-child-b' });
 lateInbox({ ok: true, json: async () => ({ exams: [{ assignmentId: 'foreign-exam' }] }) });
 assert.equal((await oldInbox).length, 0); assert.equal(gameApi.getCachedInboxExams().length, 0);
 assert.equal((await gameApi.fetchInboxExams())[0].assignmentId, 'child-b-exam');
 await gameApi.fetchInboxExams(); assert.equal(inboxCalls, 2, 'Repeat same-child read uses TTL cache');
 assert.equal(await gameApi.completeExam('child-b-exam'), false);
 assert.equal(gameApi.getCachedInboxExams().length, 1, 'Failed mutation cannot invalidate confirmed snapshot');
 // Force TTL expiry without sleeping; an expired session must notify the active scene.
 gameApi.inboxCache.now = () => Date.now() + 60_000;
 harness.setFetchHandler(async () => ({ ok: false, status: 401, json: async () => ({}) }));
 let expiredSnapshot;
 await gameApi.fetchInboxExams(data => expiredSnapshot = data);
 await new Promise(resolve => setImmediate(resolve));
 assert.equal(gameApi.inboxStatus, 'expired'); assert.equal(gameApi.getCachedInboxExams().length, 0);
 assert.equal(expiredSnapshot.length, 0);
 console.log('PASS: real GameApi rejects late foreign inbox, reuses active-child cache, preserves snapshot on failed completion and clears/notifies expired session.');
 const beforeAward = { ...gameApi.getProfile() };
 const serverAward = { ...beforeAward, totalStars: beforeAward.totalStars + 3, totalAcorns: beforeAward.totalAcorns + 50 };
 harness.setFetchHandler(async () => ({ ok: true, json: async () => ({ success: true, profile: serverAward }) }));
 assert.equal(await gameApi.completeExam('verified-assignment'), true);
 assert.equal(gameApi.getProfile().totalStars, serverAward.totalStars);
 let finishAward;
 harness.setFetchHandler(async url => url.endsWith('/complete') ? new Promise(resolve => finishAward = resolve) : { ok: false });
 const lateAward = gameApi.completeExam('late-assignment');
 gameApi.updateProfile({ totalAcorns: 777, updatedAt: '2099-01-01T00:00:00.000Z' });
 finishAward({ ok: true, json: async () => ({ success: true, profile: serverAward }) });
 await lateAward; assert.equal(gameApi.getProfile().totalAcorns, 777, 'Late award cannot rollback an intervening wallet/cosmetics edit');
 const switchedAward = gameApi.completeExam('old-child-assignment');
 gameApi.adoptProfile({ ...base, parentId: 'cache-owner-c', childId: 'cache-child-c' });
 finishAward({ ok: true, json: async () => ({ success: true, profile: serverAward }) });
 assert.equal(await switchedAward, false); assert.equal(gameApi.getProfile().childId, 'cache-child-c');
 console.log('PASS: confirmed exam wallet reconciles only unchanged active owner/child, never rolls back an intervening local edit or switches a child.');
 const { ExamLevelPathScene } = harness.load(harness.root + '/apps/game/src/scenes/ExamLevelPathScene.ts');
 // Current exam runtime compiles immutable payloads and obtains a server run first.
 const { openExamItem } = harness.load(harness.root + '/apps/game/src/services/examRuntime.ts');
 let campaignLaunches = 0;
 const unavailableScene = { sys:{isActive:()=>true}, scene: { start: () => campaignLaunches++ } };
 await assert.rejects(openExamItem(unavailableScene, {assignmentId:'assignment',items:[{blueprintId:'invalid',mechanicType:'unsupported',gameplayPayload:{}}]}, 0));
 assert.equal(campaignLaunches, 0, 'Invalid immutable exam payload cannot launch campaign defaults');
 const guarded = { busy:false,isExamCompleted:false,completedIndices:new Set([0]),requiredIndices:new Set([0,1]),currentIndex:1,moveActors(){campaignLaunches++;} };
 await ExamLevelPathScene.prototype.handleNodeClick.call(guarded,0,{});
 await ExamLevelPathScene.prototype.handleNodeClick.call(guarded,2,{});
 assert.equal(campaignLaunches,0,'Completed and non-required exam nodes cannot enter gameplay');
 await ExamLevelPathScene.prototype.handleNodeClick.call(guarded,1,{});
 assert.equal(campaignLaunches,1);assert.equal(guarded.busy,true);
 await ExamLevelPathScene.prototype.handleNodeClick.call(guarded,1,{});
 assert.equal(campaignLaunches,1,'Busy exam node ignores duplicate clicks');
 console.log('PASS: immutable unsupported payload fails closed; exam node gates prevent duplicate/completed/non-required launches.');

 let requests=0, mode=200;
 const api=load('apps/web/src/lib/admin-query.tsx',{fetch:async(_url,init)=>{assert.equal(init.credentials,'include');assert.equal(init.cache,'no-store');requests++;return new Response(JSON.stringify(mode===200?{value:7}:{error:'denied'}),{status:mode});}}, {'@/src/components/ui/button':{Button:()=>null},'@/src/components/admin/ui':{Notice:()=>null,LoadingSkeleton:()=>null}});
 const client=new QueryClient({defaultOptions:{queries:{staleTime:60_000,retry:false,gcTime:Infinity}}});
 const query={queryKey:api.adminKeys.resource('owner-a','/api/admin/games?status=published'),queryFn:({signal})=>api.adminRequest('/api/admin/games?status=published',{signal})};
 await Promise.all([client.fetchQuery(query),client.fetchQuery(query)]);await client.fetchQuery(query);assert.equal(requests,1);
 assert.equal(client.getQueryData(api.adminKeys.resource('owner-b','/api/admin/games?status=published')),undefined);
 await client.invalidateQueries({queryKey:['admin']});await client.fetchQuery(query);assert.equal(requests,2);
 mode=403;await assert.rejects(api.adminRequest('/api/admin/users'),error=>error.status===403);assert.equal(api.readRetry(0,new api.AdminHttpError(403,'denied')),false);
 assert.equal(api.readRetry(0,new api.AdminHttpError(503,'busy')),true);client.clear();
 console.log('PASS: actual TanStack Query dedup/cache/invalidation, owner keys, authenticated no-store transport and no 403 retry.');

 const pg=new PGlite();
 await pg.exec(`CREATE TABLE game_attempts(event_id text PRIMARY KEY,child_id text,level_id text,question_id text,happened_at bigint,event jsonb);
 CREATE TABLE game_exams(exam_id text PRIMARY KEY,title_vi text,description_vi text,grade_level int,status text,active_version_id text,created_at timestamp);
 CREATE TABLE game_exam_versions(exam_version_id text PRIMARY KEY,version_number int,reward_config jsonb);
 CREATE TABLE game_exam_items(item_id text,exam_version_id text);
 CREATE TABLE game_exam_dispatches(dispatch_id text,exam_version_id text);
 CREATE TABLE game_exam_assignments(assignment_id text,dispatch_id text,status text);
 INSERT INTO game_exams VALUES('exam','Exam',null,1,'published','version',now());
 INSERT INTO game_exam_versions VALUES('version',1,'{}');
 INSERT INTO game_exam_items VALUES('item1','version'),('item2','version'),('item3','version');
 INSERT INTO game_exam_dispatches VALUES('dispatch','version');
 INSERT INTO game_exam_assignments VALUES('student1','dispatch','completed'),('student2','dispatch','assigned');`);
 const {attemptInsert}=load('apps/web/src/lib/attempt-insert.ts');
 const events=Array.from({length:400},(_,i)=>({eventId:'event'+i,childId:'tampered-child',levelId:'nf_001',questionId:'q',timestamp:i}));
 let statement=attemptInsert('owned-child',events);let result=await pg.query(statement.text,statement.values);assert.equal(result.rows.length,400);
 result=await pg.query(statement.text,statement.values);assert.equal(result.rows.length,0,'Duplicate retry inserts no new ledger entries');
 const owned=await pg.query('SELECT COUNT(*)::int AS count FROM game_attempts WHERE child_id=$1',['owned-child']);assert.equal(owned.rows[0].count,400);
 assert.throws(()=>attemptInsert('owned-child',Array(401).fill(events[0])));assert.throws(()=>attemptInsert('owned-child',[]));
 const pagination=load('apps/web/src/lib/admin-pagination.ts');
 const replacements={
  'next/server':{NextResponse:{json:(body,options)=>({status:options?.status||200,json:async()=>body})}},
  '@/src/lib/admin-auth':{getAdminSession:async()=>({userId:'test-admin'}),adminDenied:async()=>false,recordAdminAudit:async()=>{}},
  '@/src/lib/access':{validOrigin:()=>true},
  '@/src/lib/admin-pagination':pagination,
  '@/src/lib/content':{},
  '@/src/lib/game-authoring-set':{authoringSetRegion:()=>undefined},
  '@/src/lib/addition-admin-catalog':{ensureAdditionAdminCatalog:async()=>[]},
  '@/src/lib/game-placement':load('apps/web/src/lib/game-placement.ts'),
  '../../../../../../../packages/shared-types/src/gameplay-policy':harness.load(harness.root+'/packages/shared-types/src/gameplay-policy.ts'),
  '@/src/lib/pool':{pool:{query:async(text,values)=>pg.query(text,values)}},
 };
 replacements['../../../../lib/admin-auth']=replacements['@/src/lib/admin-auth'];
 replacements['../../../../lib/access']=replacements['@/src/lib/access'];
 replacements['../../../../lib/pool']=replacements['@/src/lib/pool'];
 function route(name){return load('apps/web/src/app/api/admin/'+name+'/route.ts',{},replacements);}
 async function get(name,search=''){const response=await route(name).GET({url:'http://admin/api/admin/'+name+'?'+search,nextUrl:new URL('http://admin/api/admin/'+name+'?'+search)});assert.equal(response.status,200);return response.json();}
 let response=await get('exams');const exam=response.exams[0];assert.equal(exam.total_items,'3');assert.equal(exam.total_dispatches,'1');assert.equal(exam.total_assigned_students,'2');assert.equal(exam.total_completed_students,'1');
 await pg.exec(`CREATE TABLE game_region_catalogs(region_id text PRIMARY KEY,name_vi text);
 CREATE TABLE game_blueprints(blueprint_id text PRIMARY KEY,region_id text,mechanic_type text,lifecycle_status text,source_type text,active_version_id text,updated_at timestamptz);
 CREATE TABLE game_blueprint_versions(version_id text PRIMARY KEY,version_number int,name_vi text,cognitive_level int,cognitive_label_vi text,symbol text,topic text,topic_number int,target_skill_id text,question_prompt_vi text,gameplay_payload jsonb,deterministic_validation jsonb);
 CREATE TABLE game_level_placements(placement_id text PRIMARY KEY,blueprint_id text,order_index int,is_boss boolean);
 INSERT INTO game_blueprints SELECT 'game'||i,'number_forest','tap_count','published','manual','v'||i,'2026-10-01 00:00:00.123456+00' FROM generate_series(1,123) i;
 INSERT INTO game_blueprint_versions SELECT 'v'||i,1,'Game'||i,1,'Leaf','leaf','Math',1,'count','Count',jsonb_build_object('large',repeat('x',10000)),'{}' FROM generate_series(1,123) i;
 INSERT INTO game_level_placements SELECT 'placement'||i,'game'||i,i%3,false FROM generate_series(1,123) i;
 CREATE TABLE admin_ingestion_jobs(job_id text PRIMARY KEY,user_id text,original_filename text,file_type text,status text,source_r2_key text,page_count int,confidence_avg float,cleanup_status text,created_at timestamptz,updated_at timestamptz);
 CREATE TABLE admin_ingestion_questions(question_id text,job_id text,disposition text);
 INSERT INTO admin_ingestion_jobs SELECT 'job'||i,'admin','File','pdf','review_ready',null,1,1,'pending','2026-10-01 00:00:00.123456+00','2026-10-01 00:00:00.123456+00' FROM generate_series(1,31) i;
 INSERT INTO admin_ingestion_questions VALUES('q1','job1','approved'),('q2','job1','pending');
 CREATE TABLE game_child_profiles(child_id text PRIMARY KEY,parent_id text,profile jsonb,updated_at timestamptz);
 INSERT INTO game_child_profiles SELECT 'child'||i,'parent'||((i-1)/3),jsonb_build_object('nickname','Child'||i,'chosenAvatarId','chibi_miu_cat','totalAcorns',0,'acorns',999,'totalStars',3,'completedLevels',jsonb_build_array('nf_001')),'2026-10-01 00:00:00.123456+00' FROM generate_series(1,36) i;
 INSERT INTO game_exams SELECT 'exam'||i,'Exam'||i,null,1,'draft',null,'2026-10-01 00:00:00.123456' FROM generate_series(1,31) i;`);
 await pg.exec(`ALTER TABLE game_blueprint_versions ADD COLUMN grade_level int DEFAULT 1;
 ALTER TABLE game_level_placements ADD COLUMN region_id text DEFAULT 'number_forest';
 CREATE TABLE game_curriculum_nodes(node_id text,region_id text,grade_level int,target_skill_id text,topic_number int,skill_name_vi text);
 ALTER TABLE admin_ingestion_jobs ADD COLUMN synthetic boolean DEFAULT false;
 ALTER TABLE admin_ingestion_jobs ADD COLUMN error_code text;
 CREATE TABLE admin_source_objects(job_id text,verified_absent_at timestamptz);`);
 for(const [name,field,id,count] of [['games','games','blueprintId',123],['documents','jobs','job_id',31],['users','families','parentId',12],['exams','exams','exam_id',32]]){
  let cursor='',ids=[];
  do{const page=await get(name,'limit=10&summary=1'+(cursor?'&cursor='+encodeURIComponent(cursor):''));assert.ok(page[field].length<=10);
   if(name==='games')assert.ok(page.games.every(game=>game.gameplayData===undefined && game.deterministicValidation===undefined && game.activeVersionId));
   if(name==='users'){assert.ok(page.families.every(family=>family.profiles.length===3),'Family remains intact on page boundary');assert.equal(page.totalChildren,36);assert.equal(page.totalFamilies,12);assert.ok(page.families.every(family=>family.profiles.every(child=>child.acorns===0 && child.stars===3)));}
   assert.ok(page[field].every(row=>row.__cursorAt===undefined));ids.push(...page[field].map(row=>row[id]));cursor=page.pagination.nextCursor;
  }while(cursor);
  assert.equal(ids.length,count);assert.equal(new Set(ids).size,count,'Stable microsecond cursor has no missing/duplicate rows');
 }
 response=await get('users','limit=10&search=Child36');assert.equal(response.families.length,1);assert.equal(response.families[0].profiles.length,3);
 const legacyGames = await get('games'), summaryGames = await get('games', 'limit=25&summary=1');
 const legacyBytes = Buffer.byteLength(JSON.stringify(legacyGames)), summaryBytes = Buffer.byteLength(JSON.stringify(summaryGames));
 assert.ok(legacyGames.games[0].gameplayData, 'Legacy full response retains gameplay payload');
 assert.ok(summaryBytes < legacyBytes / 10, 'Paged summary avoids sending the heavy gameplay bank');
 console.log(`FIXTURE ONLY: games legacy 100-row response ${legacyBytes} bytes → 25-row summary ${summaryBytes} bytes.`);
 const invalid=await route('games').GET({url:'http://admin/api/admin/games?limit=bad',nextUrl:new URL('http://admin/api/admin/games?limit=bad')});assert.equal(invalid.status,400);
 console.log('PASS: real GET routes paginate all 123 games, jobs, exams and intact families, preserve microsecond ties, omit summary payloads and map canonical wallet fields/search.');
 await pg.close();
 console.log('PASS: isolated PostgreSQL engine executes real 400-row insert, duplicate idempotency/owner columns, and exam aggregate without join multiplication.');

 let transactions=0, aborted=false;const writes=[];
 const db={transaction(){transactions++;let tx={objectStore:name=>({put:event=>writes.push([name,event.eventId])})};queueMicrotask(()=>{if(aborted)tx.onabort?.();else tx.oncomplete?.();});return tx;}};
 const storeModule=load('apps/game/src/services/eventStore.ts',{indexedDB:{open(){const request={result:db};queueMicrotask(()=>request.onsuccess());return request;}}});
 const store=new storeModule.EventStore();await store.putMany(events,false);assert.equal(transactions,2);assert.equal(writes.length,400);assert.ok(writes.every(([name])=>name==='attempts'),'Cloud history must not enter pending reward outbox');
 await store.put(events[0],true);assert.equal(writes.at(-1)[0],'pending');aborted=true;await store.putMany([events[0]],false);
 console.log('PASS: IndexedDB bulk import uses bounded transactions, leaves pending outbox unchanged and preserves fallback on abort.');
}
const watchdog=setTimeout(()=>{console.error('Performance checks timed out');process.exit(1);},30_000);
run().catch(error=>{console.error(error);process.exitCode=1;}).finally(()=>clearTimeout(watchdog));
