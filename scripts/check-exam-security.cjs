// Real route/helper SQL, isolated PostgreSQL; never reads ENV or connects to Neon.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const ts=require('../apps/web/node_modules/typescript'),{PGlite}=require('../apps/web/node_modules/@electric-sql/pglite');
const root=path.resolve(__dirname,'..');
(async()=>{
 const pg=new PGlite();await pg.exec(fs.readFileSync(path.join(root,'apps/web/src/lib/schema.sql'),'utf8'));
 let queries=0,connections=0,parent='owner-a',allowed=true,tail=Promise.resolve();
 const query=async(text,values)=>{queries++;const r=await pg.query(text,values);return {rows:r.rows,rowCount:r.affectedRows||r.rows.length};};
 const pool={query,connect:async()=>{connections++;let release;const prior=tail;tail=new Promise(resolve=>release=resolve);await prior;return {query,release};}};
 const cache=new Map();
 function load(file,overrides={}){
  const full=path.resolve(root,file);if(cache.has(full)&&!Object.keys(overrides).length)return cache.get(full);
  const module={exports:{}};const requireLocal=id=>{
   if(id in overrides)return overrides[id];
   if(id==='next/server'){class NextResponse{constructor(body,options={}){this.body=body;this.status=options.status||200;this.headers=new Headers(options.headers);}static next(){return new NextResponse();}static json(body,options){return {status:options?.status||200,headers:options?.headers,body};}}return {NextResponse};}
   if(id==='@/src/lib/access')return {parentFor:async()=>parent,validOrigin:()=>allowed};
   if(id==='@/src/lib/pool'||id==='./pool')return {pool};
   if(id==='./profile-import')return {importProofs:()=>{throw Error('Not used');}};
   const resolved=id.startsWith('@/')?path.join(root,'apps/web',id.slice(2)):path.resolve(path.dirname(full),id);
   if(id.startsWith('.')||id.startsWith('@/'))return load(resolved.endsWith('.json')?resolved:resolved+'.ts');
   return require(id);
  };
  if(full.endsWith('.json'))return JSON.parse(fs.readFileSync(full,'utf8'));
  const source=ts.transpileModule(fs.readFileSync(full,'utf8').replaceAll('import.meta.env', '({ VITE_API_BASE_URL: "https://api.test" })'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText;
  vm.runInNewContext(source,{module,exports:module.exports,require:requireLocal,console,URL,Headers,process:{env:{GAME_ORIGIN:'https://game.test'}},crypto:require('node:crypto').webcrypto},{filename:full});
  if(!Object.keys(overrides).length)cache.set(full,module.exports);return module.exports;
 }
 const url=load('apps/game/src/services/apiUrl.ts');assert.equal(url.apiUrl('/api/child-profiles'),'https://api.test/api/child-profiles');assert.equal(url.apiUrl('/api/learning/inbox?childId=c',''),' /api/learning/inbox?childId=c'.trim());assert.throws(()=>url.apiUrl('https://other.test'));
 const edge=load('apps/web/src/middleware.ts');
 const corsRequest=(origin,method='OPTIONS')=>({url:'https://api.test/api/learning/inbox',nextUrl:new URL('https://api.test/api/learning/inbox'),method,headers:new Headers(origin?{origin}:undefined)});
 const preflight=edge.middleware(corsRequest('https://game.test'));
 assert.equal(preflight.status,204);assert.equal(preflight.headers.get('access-control-allow-origin'),'https://game.test');assert.equal(preflight.headers.get('access-control-allow-credentials'),'true');assert.equal(preflight.headers.get('vary'),'Origin');
 assert.equal(edge.middleware(corsRequest('https://evil.test')).status,403);assert.equal(edge.middleware(corsRequest('https://math-attacker.vercel.app')).status,403);assert.equal(edge.middleware(corsRequest('https://game.test','POST')).headers.get('cache-control'),'private, no-store');assert.equal(edge.middleware(corsRequest(null,'GET')).headers.get('access-control-allow-origin'),null);
 console.log('PASS: API URL uses configured backend or local proxy; credentialed CORS allows only configured origins, denies foreign origins and keeps private API uncached.');
 const health=load('apps/web/src/app/api/health/route.ts',{'@/src/lib/auth':{isAuthConfigured:()=>true}});
 assert.equal((await health.GET()).status,200);
 const unavailableHealth=load('apps/web/src/app/api/health/route.ts',{'@/src/lib/auth':{isAuthConfigured:()=>true},'@/src/lib/pool':{pool:null}});
 assert.equal((await unavailableHealth.GET()).status,503);
 const brokenDbHealth=load('apps/web/src/app/api/health/route.ts',{'@/src/lib/auth':{isAuthConfigured:()=>true},'@/src/lib/pool':{pool:{query:async()=>{throw Error('Offline');}}}});
 assert.equal((await brokenDbHealth.GET()).body.status,'degraded');
 queries=0;
 const inbox=load('apps/web/src/app/api/learning/inbox/route.ts');
 const complete=load('apps/web/src/app/api/learning/inbox/[assignmentId]/complete/route.ts');
 const store=load('apps/web/src/lib/exam-store.ts');
 const req=(childId='child-a',body={childId})=>({nextUrl:new URL('http://app/api/learning/inbox'+(childId?'?childId='+childId:'')),json:async()=>body});
 parent=null;assert.equal((await inbox.GET(req())).status,401);assert.equal((await complete.POST(req(),{params:{assignmentId:'a'}})).status,401);assert.equal(queries,0);assert.equal(connections,0);
 allowed=false;assert.equal((await inbox.GET(req())).status,403);assert.equal((await complete.POST(req(),{params:{assignmentId:'a'}})).status,403);allowed=true;parent='owner-a';
 assert.equal((await inbox.GET(req(''))).status,400);assert.equal((await complete.POST(req('',{}),{params:{assignmentId:'a'}})).status,400);
 const unavailable=load('apps/web/src/lib/exam-store.ts',{'./pool':{pool:null}});
 await assert.rejects(unavailable.readInbox('owner-a','child-a'),e=>e.status===503);
 await assert.rejects(unavailable.completeAssignment('owner-a','child-a','a'),e=>e.status===503);
 const profile={childId:'child-a',parentId:'owner-a',nickname:'A',chosenAvatarId:'chibi_miu_cat',currentWorld:'number_forest',currentLevel:'nf_001',completedLevels:['nf_001'],totalStars:9,totalAcorns:90,inventory:['hat_straw_01','wings_angel_01'],equippedItems:['hat_straw_01','wings_angel_01'],completedQuestIds:['q'],isFastTrackEnabled:false,createdAt:'2026-10-01',updatedAt:'2026-10-01'};
 for(const [id,owner]of[['child-a','owner-a'],['child-b','owner-b'],['sibling','owner-a']])await query('INSERT INTO game_child_profiles(child_id,parent_id,profile) VALUES($1,$2,$3)',[id,owner,{...profile,childId:id,parentId:owner}]);
 await pg.exec(`INSERT INTO game_region_catalogs(region_id,name_vi,order_index) VALUES('number_forest','Forest',1);
 INSERT INTO game_blueprints(blueprint_id,region_id,mechanic_type) VALUES('game','number_forest','tap_count');
 INSERT INTO game_blueprint_versions(version_id,blueprint_id,version_number,name_vi,cognitive_level,cognitive_label_vi,symbol,topic,target_skill_id,topic_number,question_prompt_vi,star_thresholds,gameplay_payload,deterministic_validation) VALUES('v','game',1,'Count',1,'Leaf','leaf','Math','count',1,'Count','{}','{}','{"expectedAnswer":2}');
 INSERT INTO game_exams(exam_id,title_vi,status,active_version_id) VALUES('exam','Exam','published','ev');
 INSERT INTO game_exam_versions(exam_version_id,exam_id,version_number,reward_config) VALUES('ev','exam',1,'{"completionStars":3,"completionAcorns":50,"awardToken":"badge_exam_master"}');
 INSERT INTO game_exam_items(item_id,exam_version_id,order_index,blueprint_version_id) VALUES('item1','ev',1,'v'),('item2','ev',2,'v');
 INSERT INTO game_exam_dispatches(dispatch_id,exam_version_id,dispatch_key) VALUES('dispatch','ev','dispatch');
 INSERT INTO game_exam_assignments(assignment_id,dispatch_id,child_id,exam_version_id) VALUES('a','dispatch','child-a','ev'),('b','dispatch','child-b','ev'),('sibling-assignment','dispatch','sibling','ev');`);
 assert.equal((await inbox.GET(req('child-b'))).status,403);
 let r=await inbox.GET(req());assert.equal(r.status,200);assert.equal(r.headers['Cache-Control'],'private, no-store');assert.equal(r.body.exams.length,1);assert.equal(r.body.exams[0].assignmentId,'a');assert.equal(r.body.exams[0].items.length,2);assert.equal(r.body.exams[0].items[0].itemId,'item1');
 assert.equal((await complete.POST(req(),{params:{assignmentId:'b'}})).status,404);
 assert.equal((await complete.POST(req(),{params:{assignmentId:'sibling-assignment'}})).status,404);
 assert.equal((await complete.POST(req('child-b'),{params:{assignmentId:'b'}})).status,403);
 assert.equal((await complete.POST(req('child-a',{childId:'child-a',score:100,completed:true}),{params:{assignmentId:'a'}})).status,409);
 assert.equal((await query("SELECT status FROM game_exam_assignments WHERE assignment_id='a'")).rows[0].status,'unread');
 // Owned child without an assignment has an honest empty inbox, not a sample exam.
 await query('INSERT INTO game_child_profiles(child_id,parent_id,profile) VALUES($1,$2,$3)',['empty','owner-a',{...profile,childId:'empty'}]);assert.equal((await inbox.GET(req('empty'))).body.exams.length,0);
 // Query errors must not turn into sample/empty successful responses.
 const failing=load('apps/web/src/lib/exam-store.ts',{'./pool':{pool:{query:async()=>{throw Error('DB unavailable');}}}});
 const failingRoute=load('apps/web/src/app/api/learning/inbox/route.ts',{'@/src/lib/exam-store':failing});assert.equal((await failingRoute.GET(req())).status,503);
 console.log('PASS: real schema/routes reject anonymous, bad origin, missing child, foreign parent and mismatched assignment; no fake success/sample on DB error or forged completion.');
 await pg.exec(`INSERT INTO game_exam_runs(run_id,assignment_id,child_id,mode,total_items,correct_count) VALUES('first','a','child-a','first',2,1);
 INSERT INTO game_exam_responses(response_id,run_id,item_id,child_id,answer,is_correct,time_spent_ms) VALUES('r1','first','item1','child-a','2',true,100),('r2','first','item2','child-a','1',false,100);`);
 const results=await Promise.all([store.completeAssignment('owner-a','child-a','a'),store.completeAssignment('owner-a','child-a','a')]);assert.equal(results.filter(r=>r.rewarded).length,1);
 const awarded=(await query("SELECT profile FROM game_child_profiles WHERE child_id='child-a'")).rows[0].profile;
 assert.equal(awarded.totalStars,12);assert.equal(awarded.totalAcorns,140);assert.equal(awarded.stars,undefined);assert.equal(awarded.acorns,undefined);assert.deepEqual(awarded.equippedItems,profile.equippedItems);assert.deepEqual(awarded.completedLevels,profile.completedLevels);assert.ok(awarded.inventory.includes('badge_exam_master'));assert.equal((await query('SELECT count(*)::int AS n FROM game_exam_rewards')).rows[0].n,1);
 // all_correct: retain original score and permit wrong-only retry, never practice rewards.
 await query("UPDATE game_exam_versions SET reward_config=$1 WHERE exam_version_id='ev'",[{completionStars:0,completionAcorns:0,condition:'all_correct'}]);
 await pg.exec(`INSERT INTO game_exam_runs(run_id,assignment_id,child_id,mode,total_items,correct_count) VALUES('first-b','b','child-b','first',2,1);
 INSERT INTO game_exam_responses(response_id,run_id,item_id,child_id,answer,is_correct,time_spent_ms) VALUES('br1','first-b','item1','child-b','2',true,100),('br2','first-b','item2','child-b','1',false,100);`);
 assert.equal((await store.completeAssignment('owner-b','child-b','b')).rewarded,false);
 await pg.exec(`INSERT INTO game_exam_runs(run_id,assignment_id,child_id,mode,total_items,correct_count) VALUES('practice-b','b','child-b','practice',1,1);
 INSERT INTO game_exam_responses(response_id,run_id,item_id,child_id,answer,is_correct,time_spent_ms) VALUES('bp1','practice-b','item2','child-b','2',true,100);`);
 assert.equal((await store.completeAssignment('owner-b','child-b','b')).rewarded,false);
 await pg.exec(`INSERT INTO game_exam_runs(run_id,assignment_id,child_id,mode,total_items,correct_count) VALUES('retry-b','b','child-b','retry',1,1);
 INSERT INTO game_exam_responses(response_id,run_id,item_id,child_id,answer,is_correct,time_spent_ms) VALUES('bt1','retry-b','item2','child-b','2',true,100);`);
 assert.equal((await store.completeAssignment('owner-b','child-b','b')).rewarded,true);const zero=(await query("SELECT profile FROM game_child_profiles WHERE child_id='child-b'")).rows[0].profile;assert.equal(zero.totalStars,9);assert.equal(zero.totalAcorns,90);assert.equal((await query("SELECT correct_count FROM game_exam_runs WHERE run_id='first-b'")).rows[0].correct_count,1);
 await query("UPDATE game_exam_assignments SET status='withdrawn' WHERE assignment_id='b'");await assert.rejects(store.completeAssignment('owner-b','child-b','b'),e=>e.status===409);parent='owner-b';assert.equal((await inbox.GET(req('child-b'))).body.exams.length,0);
 // A later practice replay cannot replace an incomplete original first run; duplicate first is prohibited by the new DB constraint.
 await pg.exec(`INSERT INTO game_exam_runs(run_id,assignment_id,child_id,mode,total_items,correct_count) VALUES('s-first','sibling-assignment','sibling','first',2,0),('s-replay','sibling-assignment','sibling','practice',2,2);
 INSERT INTO game_exam_responses(response_id,run_id,item_id,child_id,answer,is_correct,time_spent_ms) VALUES('sr1','s-replay','item1','sibling','2',true,100),('sr2','s-replay','item2','sibling','2',true,100);`);
 await assert.rejects(store.completeAssignment('owner-a','sibling','sibling-assignment'),e=>e.status===409);
 await pg.exec(`INSERT INTO game_exam_responses(response_id,run_id,item_id,child_id,answer,is_correct,time_spent_ms) VALUES('sf1','s-first','item1','sibling','2',true,100),('sf2','s-first','item2','sibling','2',true,100);`);
 await query("UPDATE game_exam_versions SET reward_config=$1 WHERE exam_version_id='ev'",[{completionStars:-1,completionAcorns:50}]);
 await assert.rejects(store.completeAssignment('owner-a','sibling','sibling-assignment'),e=>e.status===409);
 assert.equal((await query("SELECT status FROM game_exam_assignments WHERE assignment_id='sibling-assignment'")).rows[0].status,'unread','Invalid config rolls back assignment completion');
 console.log('PASS: canonical wallet/equipment preserved, repeated/concurrent fixture completion grants once, zero rewards remain zero, first score retained, wrong-only retry qualifies and practice/withdrawn cannot grant.');
 const gameStore=load('apps/web/src/lib/game-store.ts');assert.equal(await gameStore.deleteProfile('owner-a','child-b'),false);assert.equal(await gameStore.deleteProfile('owner-a','child-a'),true);assert.equal((await query("SELECT count(*)::int AS n FROM game_child_profiles WHERE child_id='child-b'")).rows[0].n,1);assert.equal((await query("SELECT count(*)::int AS n FROM game_exam_assignments WHERE assignment_id='a'")).rows[0].n,0);assert.equal((await query("SELECT count(*)::int AS n FROM game_deleted_profiles WHERE child_id='child-a'")).rows[0].n,1);
 console.log('PASS: actual Phase2 FK schema permits owned-profile deletion with exam responses/runs/rewards cleanup and tombstone; foreign family remains intact.');
 await pg.close();
})().catch(error=>{console.error(error);process.exitCode=1;});
