const assert=require('node:assert/strict');const {load,fixture,root,gameApi,started}=require('./check-counting-loop.cjs');
const {CharacterSelectScene}=load(root+'/apps/game/src/scenes/CharacterSelectScene.ts');
const {SELECTABLE_AVATAR_IDS,LOCKED_AVATARS}=load(root+'/packages/shared-types/src/avatars.ts');
assert.equal(SELECTABLE_AVATAR_IDS.length,3);assert.equal(LOCKED_AVATARS.length,9);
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
 for(const hero of SELECTABLE_AVATAR_IDS){gameApi.updateProfile({chosenAvatarId:hero,nickname:'Bé Bo'});const f=fixture(CharacterSelectScene,{newProfile:true});assert.equal(f.scene.selectedHeroId,hero);assert.equal(f.scene.heroes.length,12);assert.equal(f.scene.heroes.filter(h=>!h.locked).length,3);assert.equal(f.scene.cardGameObjects.size,6);
 f.scene.handleSelectCard('chibi_tho');assert.equal(f.scene.selectedHeroId,hero,'A locked card never substitutes the selected hero');f.scene.changePage(1);assert.equal(f.scene.cardGameObjects.size,6);assert.ok([...f.scene.cardGameObjects.values()].every(c=>c.data.locked));f.scene.handleSelectCard('chibi_rongcon');assert.equal(f.scene.selectedHeroId,hero);f.scene.changePage(-1);
 f.scene.handleSelectCard(hero);assert.ok(f.scene.cardGameObjects.get(hero).heroSprite.key.endsWith('_greet'));f.timers.findLast(t=>t.delay===650).callback();assert.ok(f.scene.cardGameObjects.get(hero).heroSprite.key.endsWith('_blink'));
 const old=f.scene.cardGameObjects.get(hero);f.scene.heroBlink.callback();f.scene.changePage(1);f.timers.filter(t=>t.delay===110).forEach(t=>t.callback());assert.notEqual(f.scene.cardGameObjects.get(hero),old,'A blink callback cannot resurrect an old page');f.scene.changePage(-1);f.scene.reduced=true;
 const save=f.scene.handleStartAdventure();f.scene.handleStartAdventure();await save;const stars=gameApi.getProfile().totalStars;assert.equal(f.scene.starting,true);f.timers.findLast(t=>t.delay===1200).callback();assert.equal(started.at(-1).key,'WorldMapScene');assert.equal(gameApi.getChosenAvatarId(),hero);assert.equal(gameApi.getProfile().totalStars,stars,'Choosing a hero grants no invented reward');f.shutdown.forEach(fn=>fn());assert.equal(f.scene.heroBlink.removed,true);
}
}
main().then(()=>console.log('PASS: saved-profile back/300 resizes without restart, width round-trip, identities, selection and lifecycle.')).catch(error=>{console.error(error);process.exitCode=1;});

