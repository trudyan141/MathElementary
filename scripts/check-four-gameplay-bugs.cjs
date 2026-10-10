// Behavior regressions only: no browser, real ENV, live DB or storage mutations.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const ts=require('../apps/game/node_modules/typescript'),{PGlite}=require('../apps/web/node_modules/@electric-sql/pglite');
const root=path.resolve(__dirname,'..'),harness=require('./check-counting-loop.cjs');
const {practiceDomain,practiceSignature,selectFreshPractice}=harness.load(root+'/packages/shared-types/src/practice-variety.ts');
const {practiceBlueprint}=harness.load(root+'/packages/shared-types/src/practice.ts');
const {compileContent}=harness.load(root+'/packages/shared-types/src/content-runtime.ts');
const {publishedGameplayPolicy,DEFAULT_FOREST_GAMEPLAY_POLICY}=harness.load(root+'/packages/shared-types/src/gameplay-policy.ts');
assert.equal(DEFAULT_FOREST_GAMEPLAY_POLICY.playsRequired,2);assert.equal(publishedGameplayPolicy({}).playsRequired,3,'Old published missing policy waits for an immutable revision');assert.equal(publishedGameplayPolicy({playsRequired:2}).playsRequired,2);assert.equal(publishedGameplayPolicy({},true).playsRequired,1);
const base={...compileContent('test-count','tap_count',{targetCount:3,objectType:'apple'}).blueprint,contentVersionId:'old'};
let history={used:[],cycle:0},last=practiceSignature(base),seen=new Set([last]);
const domain=practiceDomain(base);
for(let i=0;i<Number(domain.size)-1;i++){const next=selectFreshPractice(base,history,i);history=next.history;assert(!seen.has(history.last));assert.notEqual(history.last,last);seen.add(history.last);last=history.last;}
assert.equal(seen.size,Number(domain.size));const cycle=selectFreshPractice(base,history,7);assert.equal(cycle.history.cycle,1);assert.notEqual(cycle.history.last,last);
const revision={...base,contentVersionId:'new'},reloaded=JSON.parse(JSON.stringify(history));const fresh=selectFreshPractice(revision,reloaded,19);assert.notEqual(fresh.history.last,last,'New revision does not discard the previous task');
const future={...base,mechanicType:'future-safe-game'};assert.equal(selectFreshPractice(future,{used:[],cycle:0},1).single,true,'Unsupported mechanic has an explicit single-task warning and finite fallback');
const permuted={...base,gameplayData:{...base.gameplayData,options:[3,2,4],spawnPositions:[{x:1,y:1}]}};assert.equal(practiceSignature(permuted),practiceSignature(base),'Layout/options do not qualify as a new task');
const {propOverlap,nearestDrop}=harness.load(root+'/apps/game/src/ui/dropGeometry.ts');
const node=(x,y,scale=1)=>({getWorldTransformMatrix:()=>({tx:x,ty:y,transformPoint:(a,b)=>({x:x+a*scale,y:y+b*scale}),applyInverse:(a,b)=>({x:(a-x)/scale,y:(b-y)/scale})})});
assert(propOverlap(node(150,0),node(0,0),190,150,110,140),'Token edge meets nest');assert(!propOverlap(node(180,0),node(0,0),190,150,110,140),'Outside padding returns home');
assert(propOverlap(node(150*.6,0,.6),node(0,0,.6),190,150,110,140),'Shared scale preserves edge overlap');
const destinations=[{id:'wrong',view:node(0,0)},{id:'right',view:node(240,0)}];assert.equal(nearestDrop(node(100,0),destinations,t=>t.view,()=>true,190,150).id,'wrong','Geometric destination does not auto-solve');
const {WorldMapScene}=harness.load(root+'/apps/game/src/scenes/WorldMapScene.ts'),map=new WorldMapScene();
const hit=(x)=>({...node(x,500),input:{enabled:true}});map.levelNodes=new Map([['a',{access:'available',container:{visible:true},hit:hit(400)}],['b',{access:'available',container:{visible:true},hit:hit(600)}]]);
assert.equal(map.pathLevelAt({x:402,y:500},[]),'a','Decorative actors do not obscure nodes');
assert.equal(map.pathLevelAt({x:402,y:500},[{input:{enabled:true},getData:()=>undefined}]),undefined,'HUD consumes its click');
map.currentView='region-level-path';map.isMovingHero=false;map.pathContainer={x:-100};map.tweens={killTweensOf(){}};map.scale={width:1920,displaySize:{width:960}};map.savePathFocus=()=>{};let entered=0;map.forestLevels=[{levelId:'a'}];map.moveHeroToNode=()=>entered++;
map.onPathPointerDown({id:1,x:402,y:500},[]);map.onPathPointerUp({id:1,x:403,y:500},[]);assert.equal(entered,1);
map.onPathPointerDown({id:1,x:402,y:500},[]);map.onPathPointerUp({id:1,x:450,y:500},[]);assert.equal(entered,1,'Drag never opens a station');
const {levelRequirements}=harness.load(root+'/apps/game/src/ui/levelRequirements.ts');
class EmptyScene{init(){}preload(){}create(){}}
const f=harness.fixture(EmptyScene,{}),containers=[],createContainer=f.scene.add.container;
f.scene.add.container=(...args)=>{const c=createContainer(...args);containers.push(c);return c;};f.scene.time.now=1000;
const caption=levelRequirements(f.scene,'Title','Current question'),listen=containers.at(-1);caption.setVisible(false);caption.list[2].text='Updated question';
let heard=[];harness.soundStub.replayQuestion=text=>heard.push(text);
listen.handlers.pointerdown({id:1});listen.handlers.pointerup({id:2});assert.equal(heard.length,0);
listen.handlers.pointerdown({id:1});listen.handlers.pointerup({id:1});assert.deepEqual(heard,['Updated question']);
listen.handlers.pointerdown({id:1});listen.handlers.pointerup({id:1});assert.equal(heard.length,1,'Repeated click is debounced');
assert(listen.visible,'Hidden words retain a separate speaker');caption.destroy();assert.equal(listen.active,false,'Resize/shutdown destroys old speaker');
const {flyToTarget}=harness.load(root+'/apps/game/src/ui/flyToTarget.ts'),{EventEmitter}=require('node:events');
let flight,deadline,placed=0,cancelled=0;
const flightScene={events:new EventEmitter(),sys:{isActive:()=>true},time:{delayedCall:(_ms,fn)=>{deadline=fn;return {remove(){}};}},tweens:{killTweensOf(){},add:config=>flight=config}};
const token=Object.assign(new EventEmitter(),node(0,0),{active:true,setPosition(x,y){this.x=x;this.y=y;}}),target=Object.assign(node(240,50),{active:true});
flyToTarget(flightScene,token,target,false,()=>placed++,()=>cancelled++);assert.equal(placed,0);deadline();flight.onComplete();assert.equal(placed,1,'Deadline and tween commit once');assert.equal(token.x,240);
flyToTarget(flightScene,token,target,false,()=>placed++,()=>cancelled++);token.emit('destroy');deadline();assert.equal(placed,1);assert.equal(cancelled,1,'Destruction cancels stale flight');
flyToTarget(flightScene,token,target,true,()=>placed++);assert.equal(placed,2,'Reduced motion immediately applies the chosen destination');
console.log('PASS: current-question replay with hidden words, pointer ownership/debounce/cleanup, finite flight/once/cancellation/reduced motion.');
console.log('PASS: task bag/exhaustion/reload/revision/fallback, semantic dedup, scaled edge overlap/nearest target, actor/HUD map input and drag discrimination.');

(async()=>{
 const pg=new PGlite();await pg.exec(`
 CREATE TABLE game_blueprints(blueprint_id text PRIMARY KEY,region_id text,mechanic_type text,lifecycle_status text,source_type text,active_version_id text,updated_at timestamptz DEFAULT now());
 CREATE TABLE game_blueprint_versions(version_id text PRIMARY KEY,blueprint_id text,version_number int,grade_level int,cognitive_level int,cognitive_label_vi text,symbol text,target_skill_id text,topic text,topic_number int,name_vi text,question_prompt_vi text,gameplay_payload jsonb,deterministic_validation jsonb,star_thresholds jsonb,audio_prompt_vi text,checksum text,campaign_config jsonb,UNIQUE(blueprint_id,version_number));
 CREATE TABLE game_level_placements(placement_id text PRIMARY KEY,region_id text,blueprint_id text,is_boss boolean,order_index int);
 CREATE TABLE game_curriculum_nodes(region_id text,target_skill_id text,topic_number int,grade_level int,is_verified boolean);
 CREATE TABLE game_child_profiles(child_id text PRIMARY KEY,parent_id text,profile jsonb,updated_at timestamptz DEFAULT now());
 CREATE TABLE game_level_run_completions(child_id text,level_id text,policy_version int,run_id text,PRIMARY KEY(child_id,level_id,run_id));
 CREATE TABLE game_campaign_cycle_rewards(child_id text,level_id text,policy_version int,run_id text,PRIMARY KEY(child_id,level_id,policy_version));
 CREATE TABLE game_campaign_replay_cycles(child_id text,level_id text,policy_version int,cycle_number int,run_id text,PRIMARY KEY(child_id,level_id,policy_version,cycle_number));
 CREATE TABLE game_rewards(child_id text,level_id text,run_id text,PRIMARY KEY(child_id,level_id));
 `);
 const query=async(sql,params=[])=>{if(sql.startsWith('LOCK TABLE'))return {rows:[],rowCount:0};const r=await pg.query(sql,params);return {...r,rowCount:r.rows.length||r.affectedRows||0};};
 const pool={query,connect:async()=>({query,release(){}})},cache=new Map();
 function load(file){if(file.endsWith('.json'))return JSON.parse(fs.readFileSync(file));if(cache.has(file))return cache.get(file);const m={exports:{}};cache.set(file,m.exports);const code=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,esModuleInterop:true}}).outputText;
  const req=id=>{if(id==='./pool')return {pool};if(id==='@math-for-kids/shared-types')return load(root+'/packages/shared-types/src/index.ts');if(!id.startsWith('.'))return require(id);let f=path.resolve(path.dirname(file),id);return load(f.endsWith('.json')?f:f+'.ts');};
  vm.runInNewContext(code,{module:m,exports:m.exports,require:req,console,crypto:require('node:crypto').webcrypto,structuredClone,Date});cache.set(file,m.exports);return m.exports;
 }
 const {DEFAULT_FOREST_GAMEPLAY_POLICY}=load(root+'/packages/shared-types/src/gameplay-policy.ts');
 for(const [i,plays,boss,status,grade,region='number_forest',mechanic='tap_count'] of [
  ['ordinary',3,false,'published',1],['implicit',undefined,false,'published',1],['special',4,false,'published',1],
  ['addition',3,false,'published',1,'addition_village'],['river',3,false,'published',1,'subtraction_river'],
  ['city',3,false,'published',1,'shape_city'],['future-region',3,false,'published',1,'measurement_mountain'],
  ['boss',1,true,'published',1],['mechanic-boss',3,false,'published',1,'shape_city','boss_review'],
  ['policy-boss',3,false,'published',1],['hidden',3,false,'hidden',1],['draft',3,false,'draft',1],
  ['deleted',3,false,'deleted',1],['grade2',3,false,'published',2],['unplaced',3,false,'published',1],
  ['wrong-placement',3,false,'published',1],['already-two',2,false,'published',1]]){
  const policy=plays===undefined?{}:{...DEFAULT_FOREST_GAMEPLAY_POLICY,playsRequired:plays,...(i==='ordinary'?{reward:{acorns:7,stars:1},extension:{keep:'unchanged'}}:{}),...(i==='policy-boss'?{boss:{rounds:10}}:{})};const compiled=compileContent(i,'tap_count',{targetCount:3,objectType:'apple'});
  await query('INSERT INTO game_blueprints VALUES($1,$2,$3,$4,$5,$6,now())',[i,region,mechanic,status,'prebuilt_sgk',i+'_v1']);
  await query(`INSERT INTO game_blueprint_versions VALUES($1,$2,1,$3,1,'leaf','leaf','verified','count',1,$2,'Count',$4::jsonb,$5::jsonb,'{}',NULL,NULL,$6::jsonb)`,[i+'_v1',i,grade,JSON.stringify(compiled.blueprint.gameplayData),JSON.stringify(compiled.blueprint.deterministicValidation),JSON.stringify(policy)]);
  if(i!=='unplaced')await query('INSERT INTO game_level_placements VALUES($1,$2,$3,$4,1)',['p_'+i,i==='wrong-placement'?'shape_city':region,i,boss]);
 }
 // Reproduce the reported blocker: these are already published, but curriculum is unverified.
 await query("INSERT INTO game_curriculum_nodes VALUES('number_forest','verified',1,1,false)");
 const {requirePublishable}=load(root+'/apps/web/src/lib/content.ts');
 await requirePublishable(pool,'ordinary_v1'); // SGK is now optional; existing publication remains valid.
 const migration=load(root+'/apps/web/src/lib/two-play-migration.ts'),audit=await migration.inspectTwoPlayMigration(pool);assert.equal(audit.changes,7);assert.equal(audit.blockers,0);
 await assert.rejects(migration.applyTwoPlayMigration(pool,'0'.repeat(64)),/Catalog đã đổi/);
 const result=await migration.applyTwoPlayMigration(pool,audit.fingerprint);assert.equal(result.updates.length,7);assert.equal(result.changes,0);
 for(const update of result.updates){const old=(await query('SELECT * FROM game_blueprint_versions WHERE version_id=$1',[update.oldVersionId])).rows[0],next=(await query('SELECT * FROM game_blueprint_versions WHERE version_id=$1',[update.versionId])).rows[0];assert.deepEqual(next.gameplay_payload,old.gameplay_payload);assert.deepEqual(next.deterministic_validation,old.deterministic_validation);assert.equal(next.campaign_config.playsRequired,2);assert.equal(next.campaign_config.version,2);
  if(update.levelId!=='implicit'){const {playsRequired:oldPlays,...rest}=old.campaign_config;assert.deepEqual(next.campaign_config,{...rest,playsRequired:2});}
  for(const key of ['target_skill_id','topic_number','name_vi','question_prompt_vi','star_thresholds','audio_prompt_vi'])assert.deepEqual(next[key],old[key]);
 }
 assert.equal((await query('SELECT is_verified FROM game_curriculum_nodes')).rows[0].is_verified,false,'Migration never fabricates SGK approval');
 await requirePublishable(pool,result.updates[0].versionId);
 assert.equal((await migration.applyTwoPlayMigration(pool,result.fingerprint)).updates.length,0,'Repeated execution is idempotent');
 for(const id of ['boss','mechanic-boss','policy-boss','hidden','draft','deleted','grade2','unplaced','wrong-placement','already-two'])assert.equal((await query('SELECT active_version_id FROM game_blueprints WHERE blueprint_id=$1',[id])).rows[0].active_version_id,id+'_v1');
 // Preflight exposes the precise station/revision; apply is atomic on compiler and write failures.
 await query("UPDATE game_blueprints SET active_version_id='city_v1' WHERE blueprint_id='city'");
 await query("UPDATE game_blueprints SET active_version_id='river_v1',mechanic_type='invalid-mechanic' WHERE blueprint_id='river'");
 const blocked=await migration.inspectTwoPlayMigration(pool);assert.equal(blocked.blockers,1);assert(blocked.games.find(g=>g.levelId==='river').blocker);
 await assert.rejects(migration.applyTwoPlayMigration(pool,blocked.fingerprint),/river.*river_v1/);
 assert.equal((await query("SELECT active_version_id FROM game_blueprints WHERE blueprint_id='city'")).rows[0].active_version_id,'city_v1');
 await query("UPDATE game_blueprints SET mechanic_type='tap_count' WHERE blueprint_id='river'");
 const retry=await migration.inspectTwoPlayMigration(pool),countBefore=(await query('SELECT count(*)::int AS n FROM game_blueprint_versions')).rows[0].n;
 const failingPool={query,connect:async()=>({release(){},query:async(sql,params)=>{if(sql.startsWith('UPDATE game_blueprints')&&params[0]==='river')throw Error('simulated write failure');return query(sql,params);}})};
 await assert.rejects(migration.applyTwoPlayMigration(failingPool,retry.fingerprint),/simulated write failure/);
 assert.equal((await query('SELECT count(*)::int AS n FROM game_blueprint_versions')).rows[0].n,countBefore,'Failed transaction keeps every revision unchanged');
 assert.equal((await query("SELECT active_version_id FROM game_blueprints WHERE blueprint_id='city'")).rows[0].active_version_id,'city_v1','Earlier updates also roll back');
 await migration.applyTwoPlayMigration(pool,retry.fingerprint);
 const store=load(root+'/apps/web/src/lib/game-store.ts');
 for(const [id,runs,complete] of [['one',1,false],['two',2,false],['done',2,true]]){
  const profile={childId:id,parentId:'owner',completedLevels:complete?['ordinary']:[],totalAcorns:complete?3:0,totalStars:0,inventory:[]};
  await query('INSERT INTO game_child_profiles(child_id,parent_id,profile) VALUES($1,$2,$3::jsonb)',[id,'owner',JSON.stringify(profile)]);
  for(let i=0;i<runs;i++)await query('INSERT INTO game_level_run_completions VALUES($1,$2,2,$3)',[id,'ordinary',id+'_'+i]);
 }
 assert.equal((await store.readProfile('owner','one')).completedLevels.length,0,'1/3 becomes 1/2');
 const two=await store.readProfile('owner','two');assert(two.completedLevels.includes('ordinary'));assert.equal(two.totalAcorns,7);assert.equal((await store.readProfile('owner','two')).totalAcorns,7,'Repeated sync never awards twice');
 assert.equal((await store.readProfile('owner','done')).totalAcorns,3);assert.equal(await store.readProfile('other-owner','two'),null);
 await store.awardCompletion('owner','ordinary','done_1',undefined,'done',[],DEFAULT_FOREST_GAMEPLAY_POLICY,false);assert.equal((await store.readProfile('owner','done')).totalAcorns,3,'Existing completion cannot regain its first reward');
 for(const levelId of ['addition','river','city','future-region']){
  const childId='child_'+levelId;
  await query('INSERT INTO game_child_profiles(child_id,parent_id,profile) VALUES($1,$2,$3::jsonb)',[childId,'owner',JSON.stringify({childId,parentId:'owner',completedLevels:[],totalAcorns:0,totalStars:0,inventory:[]})]);
  for(let i=0;i<2;i++)await query('INSERT INTO game_level_run_completions VALUES($1,$2,2,$3)',[childId,levelId,childId+'_'+i]);
  assert((await store.readProfile('owner',childId)).completedLevels.includes(levelId),'Verified 2/3 recognized across all islands: '+levelId);
  assert.equal((await store.readProfile('owner',childId)).totalAcorns,3);
 }
 await pg.close();console.log('PASS: PostgreSQL immutable policy-only migration, stale revision conflict, all-region scope, preserved special rewards/extensions, optional curriculum without fabricated verification, boss/hidden/grade/placement guards, preflight and atomic rollback, idempotency, verified 1/3 and 2/3 progress, owner isolation and no duplicate first reward.');
})().catch(e=>{console.error(e);process.exitCode=1;});
