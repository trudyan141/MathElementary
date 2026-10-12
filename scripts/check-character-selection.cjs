const assert=require('node:assert/strict');const {load,fixture,root,gameApi,started}=require('./check-counting-loop.cjs');
const {CharacterSelectScene}=load(root+'/apps/game/src/scenes/CharacterSelectScene.ts');
const {SELECTABLE_AVATAR_IDS,LOCKED_AVATARS,isSelectableAvatar}=load(root+'/packages/shared-types/src/avatars.ts');
assert.equal(SELECTABLE_AVATAR_IDS.length,12);assert.equal(LOCKED_AVATARS.length,0);
async function main(){
 await gameApi.ready;
 const saved=await gameApi.createProfile('chibi_bo_superman','Bạn đã lưu');
 const originalIds=gameApi.getSavedProfiles().map(p=>p.childId);
 const returned=[];
 const creating=fixture(CharacterSelectScene,{newProfile:true},{restart:data=>returned.push(data)});
 creating.scene.backButtonContainer.handlers.pointerdown();
 assert.equal(returned.at(-1).newProfile,false,'Back explicitly clears new-profile mode');
 const roster=fixture(CharacterSelectScene,returned.at(-1),{},true);assert(roster.scene.textures.exists('chibi_bo_superman_blink'));assert(!roster.scene.textures.exists('chibi_miu_cat_blink'));assert(!roster.scene.textures.exists('chibi_bo_superman_greet'));assert(!roster.scene.textures.exists('chibi_dino'));
 let resizeRestarts=0;roster.scene.scene.restart=()=>resizeRestarts++;const rosterRoot=roster.scene.rosterRoot;for(let i=0;i<300;i++)roster.scene.restartRoster();assert.equal(resizeRestarts,0);assert.equal(roster.scene.rosterRoot,rosterRoot);roster.scene.scale.width=2240;roster.scene.restartRoster();assert.equal(rosterRoot.x,160);roster.scene.scale.width=1920;roster.scene.restartRoster();assert.equal(rosterRoot.x,0);
 assert.equal(roster.scene.creating,false,'Back restores saved-profile list');
 assert.deepEqual(gameApi.getSavedProfiles().map(p=>p.childId),originalIds,'Cancel does not add/delete profiles');
 roster.shutdown.forEach(fn=>fn());creating.shutdown.forEach(fn=>fn());
 await gameApi.deleteProfile(saved.childId);
 for(const hero of SELECTABLE_AVATAR_IDS){gameApi.updateProfile({chosenAvatarId:hero,nickname:'Bé Bo'});const f=fixture(CharacterSelectScene,{newProfile:true},{},true);assert.equal(f.scene.selectedHeroId,hero);assert.equal(f.scene.heroes.length,12);assert.equal(f.scene.heroes.filter(h=>!h.locked).length,12);assert.equal(f.scene.cardGameObjects.size,6);
 for(const id of SELECTABLE_AVATAR_IDS){assert(f.scene.textures.exists(id+'_selection_blink'));assert(f.scene.textures.exists(id+'_selection_greet'));assert(!f.scene.textures.exists(id+'_closet_turn'),'Selection does not load action packs for other scenes');}
 f.scene.handleSelectCard('unknown_avatar');assert.equal(f.scene.selectedHeroId,hero);f.scene.changePage(1);assert.equal(f.scene.cardGameObjects.size,6);assert.ok([...f.scene.cardGameObjects.values()].every(c=>!c.data.locked&&c.heroSprite.key===c.data.id+'_selection_blink'),'Page2 companions are selectable with their own models');f.scene.changePage(-1);
 const page=Math.floor(SELECTABLE_AVATAR_IDS.indexOf(hero)/6);if(page)f.scene.changePage(1);
 f.scene.handleSelectCard(hero);assert.ok(f.scene.cardGameObjects.get(hero).heroSprite.key.endsWith('_greet'));f.timers.findLast(t=>t.delay===650).callback();assert.ok(f.scene.cardGameObjects.get(hero).heroSprite.key.endsWith('_blink'));
 const {WorldMapScene}=load(root+'/apps/game/src/scenes/WorldMapScene.ts');const map=new WorldMapScene(),queued=new Set();map.textures={exists:()=>false};map.load={image(key,url){assert(require('node:fs').existsSync(root+'/apps/game/public/'+url.replace(/^\//,'')));queued.add(key);}};map.selectedRegionId='number_forest';const required=map.queueMapAssets('region-level-path');assert(required.includes(hero)&&queued.has(hero),'Cold map loads exact chosen identity');assert(queued.has(hero+'_jump_land')&&queued.has(hero+'_closet_turn'));
 const old=f.scene.cardGameObjects.get(hero);f.scene.heroBlink.callback();f.scene.changePage(page?-1:1);f.timers.filter(t=>t.delay===110).forEach(t=>t.callback());assert.notEqual(f.scene.cardGameObjects.get(hero),old,'A blink callback cannot resurrect an old page');f.scene.changePage(page?1:-1);f.scene.reduced=true;
 const save=f.scene.handleStartAdventure();f.scene.handleStartAdventure();await save;const stars=gameApi.getProfile().totalStars;assert.equal(f.scene.starting,true);f.timers.findLast(t=>t.delay===1200).callback();assert.equal(started.at(-1).key,'WorldMapScene');assert.equal(gameApi.getChosenAvatarId(),hero);assert.equal(gameApi.getProfile().totalStars,stars,'Choosing a hero grants no invented reward');f.shutdown.forEach(fn=>fn());assert.equal(f.scene.heroBlink.removed,true);assert.equal(isSelectableAvatar(hero),true);const childId=gameApi.getProfile().childId;const restored=fixture(CharacterSelectScene,{newProfile:false},{},true);assert(restored.scene.textures.exists(hero+'_blink'),'Saved roster loads the chosen new avatar');assert(!restored.scene.textures.exists(hero+'_selection_greet'));restored.shutdown.forEach(fn=>fn());await gameApi.deleteProfile(childId);
}
}
main().then(()=>console.log('PASS: all12 selections create/resume exact profiles, both pages, compact cold packs, unknown ID rejection,300 resizes and animation lifecycle.')).catch(error=>{console.error(error);process.exitCode=1;});

