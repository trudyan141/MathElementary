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
  '@/src/lib/map-management': { listManagedMaps: async () => [{ regionId: 'addition_village', available }, { regionId: 'subtraction_river', available }] },
  '@/src/lib/published-region-map': { readPublishedRegionMap: async () => ({ released: riverReady, map: {}, levels: [{ isBoss: true }, ...Array.from({ length: 10 }, () => ({ isBoss: false }))] }) },
  '@/src/lib/game-store': store,
});
const request = (tapId, regionId = 'addition_village', childId = 'child-a') => ({ json: async () => ({ childId, regionId, tapId }) });

(async () => {
  origin = false; assert.equal((await route.POST(request('origin'))).status, 403); origin = true;
  parent = null; assert.equal((await route.POST(request('no-session'))).status, 401); parent = 'parent-a';
  assert.equal((await route.POST(request('other-child', 'addition_village', 'child-b'))).status, 404);
  available = false; assert.equal((await route.POST(request('closed'))).status, 409); available = true;
  assert.equal((await route.POST(request('future', 'shape_city'))).status, 409);
  riverReady = false; assert.equal((await route.POST(request('river', 'subtraction_river'))).status, 409); riverReady = true;
  const answers = await Promise.all(Array.from({ length: 5 }, (_, i) => route.POST(request('concurrent-' + i))));
  assert.equal(answers.filter(answer => answer.body.unlocked).length, 1);
  assert.equal(policy.hasIslandEasterEggAccess(stored, 'addition_village'), true);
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
  assert.equal(await gameApi.tapPublishedIsland('shape_city'), 'error');
  gameApi.refreshMapAvailability = refreshAvailability;

  // Out-of-order grant response is ignored after a more recent parent OFF.
  gameApi.activeProfile = clone(base);
  let finishGrant;
  setFetchHandler(async () => new Promise(resolve => { finishGrant = () => resolve({ ok: true, json: async () => ({ profile: clone(granted.profile) }) }); }));
  const late = gameApi.tapPublishedIsland('addition_village');
  gameApi.activeProfile = clone(off); finishGrant();
  assert.equal(await late, 'pending');
  assert.equal(policy.hasAnyEarlyIslandAccess(gameApi.getProfile()), false);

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
  const mapObservers=new Map();
  const { WorldMapScene } = isolated(path.join(root, 'apps/game/src/scenes/WorldMapScene.ts'), {
    phaser: { Scene: class {} },
    '../services/regionMapSnapshot':{regionMapSnapshots:{read:async(region,observer)=>{mapObservers.set(region,observer);return {schemaVersion:1,source:'database',regionId:region,gradeLevel:1,released:false,map:null,catalogRevisionId:region+'-closed',levels:[]};}}},
    '../ui/additionReveal': { ADDITION_REVEAL_ART: [], additionReveal: (...args) => { revealCalls++; revealOptions = args[7]; return () => {}; } },
  });
  gameApi.activeProfile = clone(granted.profile);
  const world = new WorldMapScene(), values = new Map();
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
  console.log('PASS: five/60s boundary + expiry, per-island/child isolation, dedupe, atomic server gesture/parent-off, release/auth guards, no station/reward grant, stale sync rejection and canonical island reveal. No browser/live API/DB/ENV.');
})().catch(error => { console.error(error); process.exitCode = 1; });
