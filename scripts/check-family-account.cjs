// Behavioral account/session regressions against the real services and scene, without a browser.
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),vm=require('node:vm');
const {load,fixture,root,gameApi,started,registry,windowStub,setFetchHandler}=require('./check-counting-loop.cjs');
const {FamilySettingsScene}=load(path.join(root,'apps/game/src/scenes/FamilySettingsScene.ts'));
const auth=load(path.join(root,'apps/game/src/services/auth.ts'));
const watchdog=setTimeout(()=>{console.error('FAIL: account regression did not settle');process.exit(1);},5000);
(async()=>{
 await gameApi.ready;
 gameApi.enterGuest();const guest=await gameApi.createProfile('chibi_miu_cat','Bạn ngoại tuyến');
 const parentA={...guest,childId:'child-a',parentId:'parent-a',nickname:'Bé A',totalAcorns:27};
 const parentB={...guest,childId:'child-b',parentId:'parent-b',nickname:'Bé B',totalAcorns:9};
 setFetchHandler(async()=>({ok:true,json:async()=>({profiles:[parentA]})}));
 await gameApi.loadFamilyRoster('parent-a');gameApi.isOnline=false;gameApi.selectProfile('child-a');
 gameApi.pushAttempt({eventId:'pending-a',childId:'child-a',levelId:'nf_001',correct:true});
 const savedA=JSON.stringify(gameApi.getProfile()),queue=JSON.stringify(gameApi.pendingAttempts),history=JSON.stringify(gameApi.history);
 const session={user:{id:'parent-a'},session:{expiresAt:new Date(Date.now()+60000).toISOString()}};
 setFetchHandler(async url=>url.endsWith('get-session')?{ok:true,json:async()=>session}:{ok:false,status:503});
 const f=fixture(FamilySettingsScene);await f.scene.verify();
 await f.scene.logout();assert.equal(JSON.stringify(gameApi.getProfile()),savedA);assert.equal(f.scene.busy,false);assert.equal(f.scene.hasSession,true);
 // Even a 200 response must explicitly confirm success before local detachment.
 setFetchHandler(async()=>({ok:true,json:async()=>({success:false})}));await f.scene.logout();assert.equal(JSON.stringify(gameApi.getProfile()),savedA);
 let release,posts=0;
 setFetchHandler(async(url,init)=>{assert.ok(url.endsWith('sign-out'));assert.equal(init.method,'POST');assert.equal(init.credentials,'include');posts++;return new Promise(resolve=>{release=()=>resolve({ok:true,json:async()=>({success:true})});});});
 const pending=f.scene.logout();await f.scene.logout();assert.equal(posts,1,'Duplicate logout cannot send another request');
 f.scene.back();assert.notEqual(started.at(-1)?.key,'WorldMapScene','Cannot leave while signing out');
 registry.set('familySession',session);registry.set('familyProfile',parentA);release();await pending;
 assert.equal(started.at(-1).key,'FamilyAuthScene');assert.equal(registry.get('familySession'),null);assert.equal(registry.get('familyProfile'),null);
 assert.equal(gameApi.getProfileOwner(),'usr_parent_demo');assert.equal(gameApi.getSavedProfiles()[0].childId,guest.childId);
 assert.equal(JSON.stringify(gameApi.pendingAttempts),queue);assert.equal(JSON.stringify(gameApi.history),history);
 assert.equal(JSON.stringify(gameApi.roster.profiles.find(p=>p.childId==='child-a')),savedA);
 // B sees only B; returning to A restores the saved progress and unsent queue.
 setFetchHandler(async()=>({ok:true,json:async()=>({profiles:[parentB]})}));await gameApi.loadFamilyRoster('parent-b');gameApi.selectProfile('child-b');
 assert.equal(gameApi.getSavedProfiles().length,1);assert.equal(gameApi.getProfile().totalAcorns,9);assert.equal(gameApi.getPendingCount(),0);
 setFetchHandler(async()=>({ok:true,json:async()=>({profiles:[parentA]})}));await gameApi.loadFamilyRoster('parent-a');gameApi.selectProfile('child-a');assert.equal(gameApi.getPendingCount(),1);assert.equal(gameApi.getProfile().totalAcorns,27);
 // Google chooser is requested through Better Auth, not by editing provider state.
 let navigated='';windowStub.location.assign=url=>{navigated=url;};
 setFetchHandler(async(url,init)=>{const body=JSON.parse(init.body);assert.equal(body.additionalParams.prompt,'select_account');assert.equal(body.provider,'google');return {ok:true,json:async()=>({url:'https://accounts.google.com/o/oauth2/v2/auth?prompt=select_account'})};});
 await auth.beginGoogleSignIn();assert.equal(new URL(navigated).hostname,'accounts.google.com');
 // A scene destroyed while the request waits must not detach a later account.
 const g=new FamilySettingsScene();g.init();g.controller=new AbortController();g.redraw=()=>{};g.sys={isActive:()=>false};
 let finish;setFetchHandler(async()=>new Promise(resolve=>{finish=()=>resolve({ok:true,json:async()=>({success:true})});}));const stale=g.logout();g.generation++;g.controller.abort();finish();await stale;assert.equal(gameApi.getProfileOwner(),'parent-a');
 // A profile cached before the river-only grant was removed must still save shared settings.
 gameApi.activeProfile={...gameApi.getProfile(),earlyUnlockedRegions:['subtraction_river']};
 let familyWrites=0;
 setFetchHandler(async(url,init)=>{assert(String(url).endsWith('/api/child-profile'));const body=JSON.parse(init.body);assert(!Object.prototype.hasOwnProperty.call(body,'earlyUnlockedRegions'));assert.equal(body.childId,'child-a');assert.equal(body.chosenAvatarId,parentA.chosenAvatarId);familyWrites++;return {ok:true,json:async()=>({profile:{...gameApi.getProfile(),...body}})};});
 assert.equal(await gameApi.saveFamilyProfile({isFastTrackEnabled:true}),true);assert.equal(gameApi.getProfile().isFastTrackEnabled,true);
 await gameApi.syncProfileWithBackend(gameApi.getProfile());assert.equal(familyWrites,2,'Family and ordinary profile writes both exclude retired grants');
 // Controlled deadlines and abort propagation on actual auth source (including JSON body wait).
 const ts=require('../apps/game/node_modules/typescript');let deadline,cleared=false,requestSignal;
 const module={exports:{}};vm.runInNewContext(ts.transpileModule(fs.readFileSync(path.join(root,'apps/game/src/services/auth.ts'),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,{module,exports:module.exports,require:()=>({apiUrl:p=>p}),AbortController,URL,Date,setTimeout:fn=>{deadline=fn;return 1;},clearTimeout:()=>{cleared=true;},fetch:async(_url,init)=>{requestSignal=init.signal;return {ok:true,json:()=>new Promise((_resolve,reject)=>init.signal.aborted?reject(new Error('aborted')):init.signal.addEventListener('abort',()=>reject(new Error('aborted'))))};}});
 const timeout=module.exports.getFamilySession();await Promise.resolve();deadline();await assert.rejects(timeout,/Kết nối quá lâu/);assert.equal(cleared,true);
 const controller=new AbortController(),cancelled=module.exports.getFamilySession(controller.signal);await Promise.resolve();controller.abort();assert.equal(requestSignal.aborted,true);await assert.rejects(cancelled,/aborted/);
 console.log('PASS: confirmed logout, failure retention, duplicate/busy guards, A/B/guest isolation, preserved queues/profiles, account chooser, stale response, timeout and cancellation.');
})().finally(()=>clearTimeout(watchdog)).catch(error=>{console.error(error);process.exitCode=1;});
