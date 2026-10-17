// Offline permission/gesture regression; no browser, real DB, network or ENV reads.
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const ts = require('../apps/game/node_modules/typescript');
const { load, root, gameApi, soundStub, setFetchHandler } = require('./check-counting-loop.cjs');
const policy = load(path.join(root, 'packages/shared-types/src/island-easter-egg.ts'));
const { newChildProfile } = load(path.join(root, 'packages/shared-types/src/profiles.ts'));
const base = newChildProfile('child-a', 'parent-a', 'chibi_miu_cat', 'Bé A');
const clone = value => JSON.parse(JSON.stringify(value));
const apply = (profile, region, id, at) => policy.recordIslandUnlockTap(profile, region, id, at);
let profile = base;
for (let i = 0; i < 4; i++) { const result = apply(profile, 'addition_village', 'a' + i, i * 1000); assert.equal(result.unlocked, false); profile = result.profile; }
assert.equal(apply(profile, 'addition_village', 'a3', 4000).count, 4, 'duplicate request is not a fifth tap');
const granted = apply(profile, 'addition_village', 'a4', 60_000);
assert.equal(granted.unlocked, true, 'five taps in inclusive 60 seconds');
assert.equal(policy.hasIslandEasterEggAccess(granted.profile, 'addition_village'), true);
assert.equal(policy.hasIslandEasterEggAccess(granted.profile, 'subtraction_river'), false);
assert.equal(granted.profile.isFastTrackEnabled, false, 'island entry does not unlock all stations');
assert.equal(JSON.stringify(granted.profile.completedLevels), JSON.stringify(base.completedLevels));
assert.equal(granted.profile.totalAcorns, base.totalAcorns);
assert.equal(apply(profile, 'addition_village', 'expired', 60_001).unlocked, false, 'oldest tap expires');
let mixed = base;
for (let i = 0; i < 4; i++) for (const region of ['addition_village', 'subtraction_river']) mixed = apply(mixed, region, region + i, i * 1000).profile;
assert.equal(mixed.islandEasterEgg.unlockedRegionIds.length, 0, 'islands count independently');
const off = policy.setParentFastTrack(granted.profile, false);
assert.equal(policy.hasAnyEarlyIslandAccess(off), false);
for (let i = 0; i < 8; i++) assert.equal(apply(off, 'addition_village', 'blocked' + i, 70_000 + i).blocked, true);
assert.equal(policy.mergeIslandAccess(off, granted.profile).islandEasterEgg.parentOverride, false, 'late grant cannot restore access');
assert.equal(policy.hasAnyEarlyIslandAccess(policy.setParentFastTrack(off, true)), true);
assert.equal(policy.mergeIslandAccess(base, { ...granted.profile, childId: 'child-b' }), base);

function isolated(file, stubs) {
  const module = { exports: {} };
  const source = ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true } }).outputText;
  const requireStub = id => {
    if (id in stubs) return stubs[id];
    if (id.endsWith('/services/audio')) return { soundService: soundStub };
    if (id.startsWith('.')) return load(path.resolve(path.dirname(file), id.endsWith('.json') ? id : id + '.ts'));
    throw Error('Unstubbed dependency: ' + id);
  };
  vm.runInNewContext(source, { module, exports: module.exports, require: requireStub, Date, Map, Set, console, localStorage: { getItem: () => null, removeItem() {} } });
  return module.exports;
}

// A transaction adapter exercises the actual store's profile-row locking and writes.
let stored = clone(base), tail = Promise.resolve(), locks = 0;
const fakePool = { async connect() {
  let releaseLock;
  return { release() { releaseLock?.(); }, async query(sql, args = []) {
    if (sql.includes('SELECT profile') && sql.includes('FOR UPDATE')) {
      const prior = tail; tail = new Promise(resolve => { releaseLock = resolve; }); await prior; locks++;
      return { rows: args[0] === stored.parentId && args[1] === stored.childId ? [{ profile: clone(stored) }] : [] };
    }
    if (sql.startsWith('UPDATE game_child_profiles')) stored = clone(args[0]);
    if (sql.startsWith('INSERT INTO game_child_profiles')) stored = clone(args[2]);
    if (sql === 'COMMIT' || sql === 'ROLLBACK') { releaseLock?.(); releaseLock = undefined; }
    return { rows: [], rowCount: 1 };
  } };
} };
const store = isolated(path.join(root, 'apps/web/src/lib/game-store.ts'), {
  './pool': { pool: fakePool }, './attempt-insert': {}, './profile-import': {},
});
let parent = 'parent-a', origin = true, available = true, riverReady = true;
const route = isolated(path.join(root, 'apps/web/src/app/api/learning/island-unlock/route.ts'), {
  'next/server': { NextResponse: { json: (body, options = {}) => ({ body, status: options.status || 200 }) } },
  '@/src/lib/access': { parentFor: async () => parent, validOrigin: () => origin },
  '@/src/lib/pool': { pool: fakePool },
  '@/src/lib/map-management': { listManagedMaps: async () => ['addition_village','subtraction_river','shape_city','measurement_mountain','time_castle'].map(regionId=>({regionId,available})) },
  '@/src/lib/published-region-map': { readPublishedRegionMap: async () => ({ released: riverReady, map: {}, levels: [{ isBoss: true }, ...Array.from({ length: 10 }, () => ({ isBoss: false }))] }) },
  '@/src/lib/game-store': store,
});
const request = (tapId, regionId = 'addition_village', childId = 'child-a') => ({ json: async () => ({ childId, regionId, tapId }) });

(async () => {
  origin = false; assert.equal((await route.POST(request('origin'))).status, 403); origin = true;
  parent = null; assert.equal((await route.POST(request('no-session'))).status, 401); parent = 'parent-a';
  assert.equal((await route.POST(request('other-child', 'addition_village', 'child-b'))).status, 404);
  available = false; assert.equal((await route.POST(request('closed'))).status, 409); available = true;
  assert.equal((await route.POST(request('future', 'unknown_island'))).status, 409);
  riverReady = false; assert.equal((await route.POST(request('river', 'subtraction_river'))).status, 409); riverReady = true;
  const answers = await Promise.all(Array.from({ length: 5 }, (_, i) => route.POST(request('concurrent-' + i))));
  assert.equal(answers.filter(answer => answer.body.unlocked).length, 1);
  assert.equal(policy.hasIslandEasterEggAccess(stored, 'addition_village'), true);
  for(const region of ['subtraction_river','shape_city','measurement_mountain','time_castle']){
    stored=clone(base);
    const taps=await Promise.all(Array.from({length:5},(_,i)=>route.POST(request(region+i,region))));
    assert.equal(taps.filter(answer=>answer.body.unlocked).length,1,region+' grants exactly once');
    assert(policy.hasIslandEasterEggAccess(stored,region));
    assert.equal(stored.completedLevels.length,base.completedLevels.length);
    riverReady=false;assert.equal((await route.POST(request('closed-'+region,region))).status,409);riverReady=true;
  }
  stored=clone(base);
  const batched=await route.POST({json:async()=>({childId:'child-a',regionId:'measurement_mountain',tapIds:['b1','b2','b3','b4','b5']})});
  assert.equal(batched.status,200);assert.equal(batched.body.unlocked,true);assert(policy.hasIslandEasterEggAccess(stored,'measurement_mountain'));
  assert.equal((await route.POST({json:async()=>({childId:'child-a',regionId:'measurement_mountain',tapIds:['same','same']})})).status,400);
  await Promise.all([store.saveIslandUnlockTap('parent-a', 'child-a', 'subtraction_river', 'in-flight'), store.writeProfile('parent-a', { childId: 'child-a', isFastTrackEnabled: false })]);
  assert.equal(stored.islandEasterEgg.parentOverride, false);
  assert.equal((await route.POST(request('after-off'))).status, 403);
  assert(locks >= 8);

  // Actual client service: parent OFF replaces grants; ordinary sync cannot re-grant.
  await gameApi.ready;
  gameApi.activeProfile = clone(granted.profile);
  setFetchHandler(async (_url, init) => {
    const body = JSON.parse(init.body);
    assert.equal(body.isFastTrackEnabled, false);
    return { ok: true, json: async () => ({ profile: clone(off) }) };
  });
  assert.equal(await gameApi.saveFamilyProfile({ isFastTrackEnabled: false }), true);
  assert.equal(policy.hasAnyEarlyIslandAccess(gameApi.getProfile()), false);
  setFetchHandler(async (_url, init) => {
    const body = JSON.parse(init.body);
    assert.equal(Object.hasOwn(body, 'isFastTrackEnabled'), false);
    assert.equal(Object.hasOwn(body, 'islandEasterEgg'), false);
    return { ok: true, json: async () => ({ profile: clone(off) }) };
  });
  await gameApi.syncProfileWithBackend(gameApi.getProfile());
  assert.equal(await gameApi.tapPublishedIsland('addition_village'), 'blocked');
  gameApi.roster.profiles = [clone(off)]; gameApi.roster.parentId = 'parent-a'; gameApi.roster.activeChildId = 'child-a';
  gameApi.pendingAttempts = []; gameApi.completions = []; gameApi.cosmetics = [];
  setFetchHandler(async () => ({ ok: true, json: async () => ({ profiles: [clone(granted.profile)] }) }));
  await gameApi.loadFamilyRoster('parent-a');
  assert.equal(policy.hasAnyEarlyIslandAccess(gameApi.getProfile()), false, 'stale roster cannot restore access even without queued attempts');

  // Published custom IDs obey the same island gate; entry never skips station two.
  const paths = load(path.join(root, 'apps/game/src/models/regionPath.ts'));
  gameApi.activeProfile = clone(granted.profile);
  const levels = [1, 2].map(order => ({ levelId: 'admin-custom-' + order, order, worldId: 'addition_village', mechanicType: 'tap_count', nameVi: 'Trạm ' + order, status: 'published' }));
  paths.setDynamicCatalog(levels.map(level => ({ ...level, isBoss: false })), levels, 'addition_village');
  assert.equal(paths.isLevelUnlocked('admin-custom-1'), true);
  assert.equal(paths.isLevelUnlocked('admin-custom-2'), false);
  gameApi.activeProfile = { ...clone(off), completedLevels: ['av_001'] };
  assert.equal(paths.isLevelUnlocked('admin-custom-1'), false, 'partial progress cannot retain a revoked early island');

  // Guests count locally against a fresh release, without needing a parent button.
  const refreshAvailability = gameApi.refreshMapAvailability;
  gameApi.activeProfile = { ...clone(base), childId: 'guest-local', parentId: 'usr_parent_demo' };
  gameApi.refreshMapAvailability = async () => { gameApi.mapAvailability.addition_village = true; return true; };
  for (let i = 0; i < 4; i++) assert.equal(await gameApi.tapPublishedIsland('addition_village'), 'pending');
  assert.equal(await gameApi.tapPublishedIsland('addition_village'), 'unlocked');
  gameApi.refreshMapAvailability = async () => { gameApi.mapAvailability.shape_city = false; return true; };
  for(let i=0;i<4;i++)assert.equal(await gameApi.tapPublishedIsland('shape_city'),'pending');
  assert.equal(await gameApi.tapPublishedIsland('shape_city'), 'error');
  gameApi.activeProfile={...clone(base),childId:'guest-recovery',parentId:'usr_parent_demo'};
  gameApi.islandGestureTaps.clear();let guestReads=0;
  gameApi.refreshMapAvailability=async(force)=>{
    guestReads++;if(guestReads===1)return false;
    assert.equal(force,true);gameApi.mapAvailability.addition_village=true;return true;
  };
  for(let i=0;i<4;i++)await gameApi.tapPublishedIsland('addition_village');
  assert.equal(await gameApi.tapPublishedIsland('addition_village'),'unlocked');assert.equal(guestReads,2);
  gameApi.refreshMapAvailability = refreshAvailability;

  // Out-of-order grant response is ignored after a more recent parent OFF.
  gameApi.activeProfile = clone(base);
  let finishGrant;
  setFetchHandler(async () => new Promise(resolve => { finishGrant = () => resolve({ ok: true, json: async () => ({ profile: clone(granted.profile) }) }); }));
  for(let i=0;i<4;i++)await gameApi.tapPublishedIsland('addition_village');
  const late = gameApi.tapPublishedIsland('addition_village');
  gameApi.activeProfile = clone(off); finishGrant();
  assert.equal(await late, 'blocked');
  assert.equal(policy.hasAnyEarlyIslandAccess(gameApi.getProfile()), false);

  // Account discovery counts immediately; one batch request, optimistic callback before response.
  gameApi.activeProfile=clone(base);gameApi.islandGestureTaps.clear();
  let requests=0,optimistic=0,resolveBatch;
  setFetchHandler(async (_url,init)=>{
    requests++;const body=JSON.parse(init.body);
    assert.equal(body.tapIds.length,5);assert.equal(new Set(body.tapIds).size,5);
    return new Promise(resolve=>{resolveBatch=()=>resolve({ok:true,json:async()=>({profile:clone(granted.profile)})});});
  });
  for(let i=0;i<4;i++)assert.equal(await gameApi.tapPublishedIsland('addition_village',()=>optimistic++),'pending');
  assert.equal(requests,0,'First four taps make no API requests');
  const batch=gameApi.tapPublishedIsland('addition_village',()=>optimistic++);
  assert.equal(optimistic,1,'Fifth tap opens visually before server confirmation');assert.equal(requests,1);
  assert(!policy.hasIslandEasterEggAccess(gameApi.getProfile(),'addition_village'),'Optimism never writes a durable grant');
  assert.equal(await gameApi.tapPublishedIsland('addition_village',()=>optimistic++),'pending');assert.equal(requests,1,'Repeated tap while pending is deduped');
  for(let i=0;i<4;i++)assert.equal(await gameApi.tapPublishedIsland('measurement_mountain'),'pending');
  resolveBatch();assert.equal(await batch,'unlocked');assert(policy.hasIslandEasterEggAccess(gameApi.getProfile(),'addition_village'));
  gameApi.activeProfile=clone(base);gameApi.islandGestureTaps.clear();
  setFetchHandler(async()=>({ok:false,json:async()=>({reason:'unavailable'})}));
  for(let i=0;i<4;i++)await gameApi.tapPublishedIsland('shape_city');
  assert.equal(await gameApi.tapPublishedIsland('shape_city',()=>optimistic++),'error');
  assert(!policy.hasIslandEasterEggAccess(gameApi.getProfile(),'shape_city'),'Server rejection leaves no saved grant');
  // Lost POST responses can hide a committed grant. Read back without a second write.
  gameApi.activeProfile=clone(base);gameApi.islandGestureTaps.clear();
  let recoveryPosts=0;
  setFetchHandler(async(url,init)=>{
    if(init?.method==='POST'){recoveryPosts++;throw new Error('Response lost after commit');}
    assert(url.includes('/api/child-profile?childId='));
    return {ok:true,json:async()=>({profile:clone(granted.profile)})};
  });
  for(let i=0;i<4;i++)await gameApi.tapPublishedIsland('addition_village');
  assert.equal(await gameApi.tapPublishedIsland('addition_village',()=>{}),'unlocked');
  assert.equal(recoveryPosts,1,'Committed grants survive a lost POST response');
  // A transient failure retries exactly the same five IDs, never requiring five new clicks.
  gameApi.activeProfile=clone(base);gameApi.islandGestureTaps.clear();
  let retryIds;recoveryPosts=0;
  setFetchHandler(async(_url,init)=>{
    if(init?.method!=='POST')return {ok:true,json:async()=>({profile:clone(base)})};
    const ids=JSON.parse(init.body).tapIds;recoveryPosts++;
    if(recoveryPosts===1){retryIds=ids;return {ok:false,status:503,json:async()=>({})};}
    assert.deepEqual(ids,retryIds);
    return {ok:true,json:async()=>({profile:clone(granted.profile)})};
  });
  for(let i=0;i<4;i++)await gameApi.tapPublishedIsland('addition_village');
  assert.equal(await gameApi.tapPublishedIsland('addition_village'),'unlocked');assert.equal(recoveryPosts,2);
  // Persistent failures finish; another tap resubmits the original gesture while still fresh.
  gameApi.activeProfile=clone(base);gameApi.islandGestureTaps.clear();recoveryPosts=0;
  setFetchHandler(async(_url,init)=>{
    if(init?.method!=='POST')return {ok:true,json:async()=>({profile:clone(base)})};
    recoveryPosts++;throw new Error('Offline');
  });
  for(let i=0;i<4;i++)await gameApi.tapPublishedIsland('addition_village');
  assert.equal(await gameApi.tapPublishedIsland('addition_village'),'error');assert.equal(recoveryPosts,2);
  setFetchHandler(async()=>({ok:true,json:async()=>({profile:clone(granted.profile)})}));
  assert.equal(await gameApi.tapPublishedIsland('addition_village'),'unlocked','One tap retries a failed gesture');
  // Parent OFF discovered during recovery must never retry a grant.
  gameApi.activeProfile=clone(base);gameApi.islandGestureTaps.clear();recoveryPosts=0;
  setFetchHandler(async(_url,init)=>{
    if(init?.method!=='POST')return {ok:true,json:async()=>({profile:clone(off)})};
    recoveryPosts++;throw new Error('Lost response');
  });
  for(let i=0;i<4;i++)await gameApi.tapPublishedIsland('addition_village');
  assert.equal(await gameApi.tapPublishedIsland('addition_village'),'blocked');assert.equal(recoveryPosts,1);
  // Live availability reads share one request and a finite30s cache.
  gameApi.mapAvailabilityFetchedAt=0;let finishAvailability;requests=0;
  setFetchHandler(async()=>{requests++;return new Promise(resolve=>{finishAvailability=()=>resolve({ok:true,json:async()=>({gradeLevel:1,regions:[{regionId:'shape_city',available:true}]})});});});
  const av1=refreshAvailability.call(gameApi),av2=refreshAvailability.call(gameApi);assert.equal(requests,1);
  finishAvailability();assert(await av1);assert(await av2);assert(await refreshAvailability.call(gameApi));assert.equal(requests,1,'Availability is not refetched on every click');

  const profileRoute = isolated(path.join(root, 'apps/web/src/app/api/child-profile/route.ts'), {
    'next/server': { NextResponse: { json: (body, options = {}) => ({ body, status: options.status || 200 }) } },
    '@/src/lib/access': { parentFor: async () => 'parent-a', validOrigin: () => true },
    '@/src/lib/game-store': { readProfile: async () => clone(off), writeProfile: store.writeProfile },
  });
  const metadata = { childId: 'child-a', nickname: 'Bé A', chosenAvatarId: 'chibi_miu_cat', isFastTrackEnabled: true };
  assert.equal((await profileRoute.POST({ json: async () => metadata })).status, 400, 'legacy sync cannot impersonate a parent toggle');
  assert.equal((await profileRoute.POST({ json: async () => ({ ...metadata, fastTrackIntent: 'parent' }) })).status, 200);
  assert.equal(stored.isFastTrackEnabled, true);

  // The actual completion route permits island entry but still enforces station prerequisites.
  let scoringProfile = clone(granted.profile), stationPrerequisites = [], closedMap = false, awards = 0, scoringRegion='addition_village', authoredRegionReady=true;
  const completionRoute = isolated(path.join(root, 'apps/web/src/app/api/learning/complete-level/route.ts'), {
    'next/server': { NextResponse: { json: (body, options = {}) => ({ body, status: options.status || 200 }) } },
    '@/src/lib/access': { parentFor: async () => 'parent-a', validOrigin: () => true },
    '@/src/lib/pool': { pool: fakePool }, '@/src/lib/map-release-control': { isMapExplicitlyClosed: async () => closedMap },
    '@/src/lib/river-access': { hasAuthoredRegionAccess: async (_profile,region) => region===scoringRegion&&authoredRegionReady },
    '@/src/lib/game-store': { readProfile: async () => scoringProfile, readEvents: async () => [], awardCompletion: async () => { awards++; return scoringProfile; }, campaignRunCount: async () => 0 },
    '@/src/lib/learning-validation': { validCompletion: () => true, validRemediation: () => false },
    '@/src/lib/extreme-campaign': { publishedMapLevel: async () => ({ level: { levelId: 'admin-custom-1', worldId: scoringRegion, mechanicType: 'tap_count' }, prerequisites: stationPrerequisites }) },
  });
  const completeRequest = { json: async () => ({ childId: 'child-a', levelId: 'admin-custom-1', runId: 'run-1' }) };
  assert.equal((await completionRoute.POST(completeRequest)).status, 200);
  stationPrerequisites = ['uncompleted-station']; assert.equal((await completionRoute.POST(completeRequest)).status, 400);
  stationPrerequisites = []; scoringProfile = clone(off); assert.equal((await completionRoute.POST(completeRequest)).status, 400);
  scoringProfile = clone(granted.profile); closedMap = true; assert.equal((await completionRoute.POST(completeRequest)).status, 403);
  assert.equal(awards, 1, 'revoked/closed/missing prerequisite never awards');

  closedMap=false;scoringRegion='shape_city';scoringProfile=policy.setParentFastTrack(clone(granted.profile),true);
  authoredRegionReady=false;assert.equal((await completionRoute.POST(completeRequest)).status,403,'Even fast-track cannot award on an unreleased City map');
  authoredRegionReady=true;assert.equal((await completionRoute.POST(completeRequest)).status,200,'Published City can complete with verified common access');
  assert.equal(awards,2);
  scoringRegion='measurement_mountain';authoredRegionReady=false;assert.equal((await completionRoute.POST(completeRequest)).status,403,'Unreleased Mountain cannot award');authoredRegionReady=true;assert.equal((await completionRoute.POST(completeRequest)).status,200,'Released Mountain uses common access');assert.equal(awards,3);

  let accessSnapshot={released:true,levels:[...Array.from({length:10},()=>({isBoss:false})),{isBoss:true}]},requestedPredecessor;
  const access=isolated(path.join(root,'apps/web/src/lib/river-access.ts'),{
    './pool':{pool:{query:async(_sql,args)=>{requestedPredecessor=args[0];return {rows:[{blueprint_id:'previous-boss'}]};}}},
    './published-region-map':{readPublishedRegionMap:async()=>accessSnapshot},
  });
  const normal={...clone(base),completedLevels:['previous-boss']};
  assert(await access.hasAuthoredRegionAccess(normal,'shape_city'));assert.equal(requestedPredecessor,'subtraction_river');
  assert(await access.hasAuthoredRegionAccess(normal,'subtraction_river'));assert.equal(requestedPredecessor,'addition_village');
  assert(await access.hasAuthoredRegionAccess(normal,'measurement_mountain'));assert.equal(requestedPredecessor,'shape_city');
  accessSnapshot={...accessSnapshot,released:false};assert(!await access.hasAuthoredRegionAccess(policy.setParentFastTrack(normal,true),'shape_city'));
  // The river uses the existing canonical reveal, even if the old seen marker exists.
  let revealCalls = 0, revealOptions;
  const mapObservers=new Map();let tapReady=false;
  const { WorldMapScene } = isolated(path.join(root, 'apps/game/src/scenes/WorldMapScene.ts'), {
    phaser: { Scene: class {} },
    '../services/regionMapSnapshot':{regionMapSnapshots:{read:async(region,observer)=>{mapObservers.set(region,observer);return {schemaVersion:1,source:'database',regionId:region,gradeLevel:1,released:tapReady,map:tapReady?{}:null,catalogRevisionId:region+'-closed',levels:tapReady?[{isBoss:true},...Array.from({length:10},()=>({isBoss:false}))]:[]};}}},
    '../ui/additionReveal': { ADDITION_REVEAL_ART: [], additionReveal: (...args) => { revealCalls++; revealOptions = args[7]; return () => {}; } },
  });
  gameApi.activeProfile = clone(granted.profile);
  const world = new WorldMapScene(), values = new Map();
  // Preload must cover the colored runtime landmark even while every island is locked.
  const queuedImages=new Map();
  world.textures={exists:()=>false};world.load={image:(key,url)=>queuedImages.set(key,url)};
  const requiredImages=world.queueMapAssets('world-overview');
  for(const region of world.worldRegions){
    assert(requiredImages.includes(region.textureKey),region.id+' colored texture is required before opening');
    assert(queuedImages.has(region.textureKey));
    const imagePath=path.join(root,'apps/game/public',queuedImages.get(region.textureKey));
    assert(fs.existsSync(imagePath),region.id+' canonical image exists');
    assert.equal(fs.readFileSync(imagePath).subarray(1,4).toString(),'PNG');
    if(region.id!=='number_forest')assert(requiredImages.includes(region.textureKey+'_gray'));
  }

  const seenKey = 'math_island_reveal_v2:child-a:1:subtraction_river';
  values.set(seenKey, true); values.set(policy.islandUnlockRevealKey('child-a', 'subtraction_river'), true);
  world.registry = { get: key => values.get(key), set: (key, value) => values.set(key, value) };
  world.isRiverUnlocked = () => true;
  world.regionGroups = [{ region: { id: 'subtraction_river', width: 500, height: 300, nameVi: 'Sông Phép Trừ' }, group: { getData: () => ({}) } }];
  world.revealRiverIsland();
  assert.equal(revealCalls, 1); assert.equal(revealOptions.grayKey, 'island_subtraction_river_gray');
  world.finishRiverReveal = undefined;
  world.isAdditionIslandUnlocked = () => true;
  world.regionGroups = [{ region: { id: 'addition_village', width: 500, height: 300 }, group: { getData: () => ({}) } }];
  values.set('addition-island-reveal-seen-v3:child-a', true);
  values.set(policy.islandUnlockRevealKey('child-a', 'addition_village'), true);
  world.currentView = 'region-level-path'; world.revealAdditionIsland(); assert.equal(revealCalls, 1, 'hidden overview waits');
  world.currentView = 'world-overview'; world.viewTransitioning = true; world.revealAdditionIsland(); assert.equal(revealCalls, 1, 'fade waits');
  world.viewTransitioning = false; world.revealAdditionIsland(); assert.equal(revealCalls, 2, 'same canonical opening after the view is ready');
  world.finishAdditionReveal=undefined;world.finishRiverReveal=undefined;
  world.regionGroups=[{region:{id:'shape_city',width:500,height:300,nameVi:'Thành Phố Hình Khối'},group:{getData:()=>({})}}];
  world.revealRiverIsland('shape_city');
  assert.equal(revealCalls,3,'City uses the same finite reveal with its own identity');
  assert.equal(revealOptions.grayKey,'island_shape_city_gray');
  assert.equal(values.get(seenKey),true,'River seen marker stays separate');
  world.finishRiverReveal=undefined;world.viewTransitioning=true;world.selectedRegionId='number_forest';
  world.sys={isActive:()=>true};world.refreshRiverOverview=()=>{};
  await Promise.all([world.refreshRiverMap('subtraction_river'),world.refreshRiverMap('shape_city'),world.refreshRiverMap('measurement_mountain')]);
  assert.equal(world.pendingMapApplies.size,3,'Concurrent island snapshots wait independently during fade');
  world.viewTransitioning=false;
  const pending=[...world.pendingMapApplies.values()];world.pendingMapApplies.clear();pending.forEach(apply=>apply());
  assert.equal(world.mapSnapshot('subtraction_river').regionId,'subtraction_river');
  assert.equal(world.mapSnapshot('shape_city').regionId,'shape_city');assert.equal(world.mapSnapshot('measurement_mountain').regionId,'measurement_mountain');
  const stale=mapObservers.get('shape_city');world.viewEpoch++;
  stale.fresh({...world.mapSnapshot('shape_city'),catalogRevisionId:'stale-response'});
  assert.notEqual(world.mapSnapshot('shape_city').catalogRevisionId,'stale-response','Shutdown/epoch changes reject delayed City response');
  world.regionGroups=[];world.scale={width:2560,height:1080};
  let navX;world.rightNavigation={setPosition:x=>{navX=x;}};
  world.handleResize();assert.equal(navX,2410);
  world.scale.width=1920;world.handleResize();assert.equal(navX,1770,'Right actions follow a narrower full browser');
  tapReady=true;world.mapSnapshots={};world.currentView='world-overview';
  const originalTap=gameApi.tapPublishedIsland,originalAvailability=gameApi.isMapAvailable,originalRefreshAvailability=gameApi.refreshMapAvailability;
  gameApi.refreshMapAvailability=async()=>true;
  const counted=[];gameApi.isMapAvailable=()=>true;gameApi.tapPublishedIsland=async region=>{counted.push(region);return 'pending';};
  for(const region of ['addition_village','subtraction_river','shape_city','measurement_mountain','time_castle'])await world.tapLockedPublishedIsland(region);
  assert.deepEqual(counted,['addition_village','subtraction_river','shape_city','measurement_mountain','time_castle'],'Initial snapshot loading does not discard island taps');
  // Exercise the actual registered pointer handlers, not only the tap policy.
  class Display {
    constructor(x=0,y=0,key=''){this.x=x;this.y=y;this.key=key;this.handlers={};this.children=[];this.active=true;}
    setDepth(){return this;} setDisplaySize(){return this;} setInteractive(){return this;}
    setScale(){return this;} setAlpha(){return this;} setOrigin(){return this;} setAngle(){return this;}
    setPosition(x,y){this.x=x;this.y=y;return this;}
    add(objects){this.children.push(...(Array.isArray(objects)?objects:[objects]));return this;}
    on(event,callback){this.handlers[event]=callback;return this;}
  }
  world.add={container:(x,y,children=[])=>new Display(x,y).add(children),image:(x,y,key)=>new Display(x,y,key),text:(x,y)=>new Display(x,y)};
  const movingTargets=[];
  world.tweens={killTweensOf(){},add(config){movingTargets.push(config.targets);if(config.x&&typeof config.x==='object')config.targets.x=config.x.from;}};
  world.overviewContainer=new Display();world.reducedMotion=false;world.refreshManagedOverview=()=>{};
  for(const regionId of ['addition_village','subtraction_river','shape_city','measurement_mountain','time_castle']){
    world.scale.width=2560;world.regionGroups=[];
    world.createLockedGrayscaleIsland({id:regionId,nameVi:regionId,textureKey:'island_'+regionId,relX:.2,relY:.7,width:500,height:300});
    const group=world.regionGroups[0].group,hit=group.children.find(child=>child.key==='island_'+regionId+'_gray');
    world.scale.width=1920;world.handleResize();assert.equal(group.x,384);
    let taps=0;gameApi.tapPublishedIsland=async region=>{assert.equal(region,regionId);taps++;return 'pending';};
    for(let i=0;i<10;i++){
      hit.handlers.pointerdown({id:1});
      assert.equal(group.x,384,regionId+' stays at its resized position during press');
      assert(!movingTargets.includes(group)&&!movingTargets.includes(hit),'Feedback never moves the input target');
      hit.handlers.pointerup({id:1});
    }
    await world.islandTapQueue;assert.equal(taps,10,regionId+' counts every completed rapid click after resize');
    hit.handlers.pointerup({id:1});await world.islandTapQueue;assert.equal(taps,10,'Release alone cannot count twice');
    hit.handlers.pointerdown({id:1});hit.handlers.pointerout();hit.handlers.pointerup({id:1});
    await world.islandTapQueue;assert.equal(taps,10,'Actual pointer exit cancels the tap');
  }
  // Open successive islands without reload, including a stale negative for the next island.
  gameApi.activeProfile=clone(base);let availableAgain=false;
  gameApi.isMapAvailable=region=>region!=='measurement_mountain'||availableAgain;
  gameApi.refreshMapAvailability=async()=>{availableAgain=true;return true;};
  world.mapSnapshots.measurement_mountain={released:false,map:null,levels:[]};
  gameApi.tapPublishedIsland=async region=>{
    const result=apply(gameApi.activeProfile,region,region+'-'+Date.now()+'-'+Math.random(),Date.now());
    gameApi.activeProfile=result.profile;return result.unlocked?'unlocked':'pending';
  };
  for(const region of ['shape_city','measurement_mountain','time_castle']){
    for(let i=0;i<5;i++)await world.tapLockedPublishedIsland(region);
    assert(policy.hasIslandEasterEggAccess(gameApi.activeProfile,region),region+' unlocks after the preceding grant');
  }
  assert.equal(mapObservers.get('measurement_mountain').waitForFresh,true,'A stale closed map must await the server snapshot');
  assert(policy.hasIslandEasterEggAccess(gameApi.activeProfile,'shape_city'),'Opening Mountain preserves City grant');
  // Actual scene rolls optimistic art back, and confirmation does not replay the reveal.
  gameApi.activeProfile=clone(base);gameApi.isMapAvailable=()=>true;
  let settleOptimism,refreshes=0;
  world.refreshManagedOverview=()=>{refreshes++;};
  gameApi.tapPublishedIsland=async(_region,open)=>{open();return new Promise(resolve=>{settleOptimism=resolve;});};
  world.regionGroups=[{region:{id:'shape_city'},group:{active:true}}];
  let queuedHops=0;
  const opening=world.tapLockedPublishedIsland('shape_city');
  assert(world.optimisticIslands.has('shape_city'));assert.equal(refreshes,1);
  world.hopToIsland(world.regionGroups[0].region,world.regionGroups[0].group);
  assert.equal(world.pendingIslandEntry,'shape_city','Entry click is kept during confirmation');
  const actualHop=world.hopToIsland;
  world.hopToIsland=()=>{queuedHops++;};
  const openingKey=policy.islandUnlockRevealKey('child-a','shape_city');
  values.set(openingKey,false); // The finite animation has already acknowledged the visual reveal.
  gameApi.activeProfile={...clone(base),islandEasterEgg:{revision:1,unlockedRegionIds:['shape_city']}};
  settleOptimism('unlocked');await opening;
  assert(!world.optimisticIslands.has('shape_city'));assert.equal(values.get(openingKey),false,'Confirmation never replays an acknowledged reveal');assert.equal(refreshes,1);
  assert.equal(queuedHops,1,'Confirmed grant resumes entry exactly once');assert.equal(world.pendingIslandEntry,undefined);
  world.hopToIsland=actualHop;
  const failing=world.tapLockedPublishedIsland('measurement_mountain');
  assert(world.optimisticIslands.has('measurement_mountain'));
  world.pendingIslandEntry='measurement_mountain';
  settleOptimism('error');await failing;
  assert.equal(world.pendingIslandEntry,undefined,'Rejected grant cancels queued entry');
  assert(!world.optimisticIslands.has('measurement_mountain'));assert.equal(refreshes,3,'Error rebuilds locked art after the optimistic rebuild');
  assert.equal(values.get(policy.islandUnlockRevealKey('child-a','measurement_mountain')),false);
  gameApi.tapPublishedIsland=originalTap;gameApi.isMapAvailable=originalAvailability;gameApi.refreshMapAvailability=originalRefreshAvailability;
  console.log('PASS: five/60s boundary + expiry, per-island/child isolation, dedupe, atomic server gesture/parent-off, release/auth guards, no station/reward grant, stale sync rejection and canonical island reveal. No browser/live API/DB/ENV.');
})().catch(error => { console.error(error); process.exitCode = 1; });
