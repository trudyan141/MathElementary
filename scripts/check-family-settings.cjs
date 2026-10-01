const assert=require('node:assert/strict'),path=require('node:path');
const {load,fixture,root,gameApi,setFetchHandler}=require('./check-counting-loop.cjs');
const {FamilySettingsScene}=load(path.join(root,'apps/game/src/scenes/FamilySettingsScene.ts'));
(async()=>{
 gameApi.updateProfile({parentId:'parent-owner',childId:'settings-child',isFastTrackEnabled:false});
 setFetchHandler(async()=>({ok:true,json:async()=>({user:{id:'another-parent'},session:{expiresAt:new Date(Date.now()+60000).toISOString()}})}));
 let f=fixture(FamilySettingsScene);await f.scene.verify();assert.equal(f.scene.verified,false);await f.scene.fastTrack();assert.equal(gameApi.getProfile().isFastTrackEnabled,false);
 setFetchHandler(async url=>url.endsWith('get-session')?{ok:true,json:async()=>({user:{id:'parent-owner'},session:{expiresAt:new Date(Date.now()+60000).toISOString()}})}:{ok:false,status:503});
 await f.scene.verify();assert.equal(f.scene.verified,true);await f.scene.fastTrack();assert.equal(gameApi.getProfile().isFastTrackEnabled,false,'Failed save never unlocks levels');
 let writes=0;setFetchHandler(async url=>url.endsWith('get-session')?{ok:true,json:async()=>({user:{id:'parent-owner'},session:{expiresAt:new Date(Date.now()+60000).toISOString()}})}:{ok:true,json:async()=>{writes++;return {profile:{...gameApi.getProfile(),isFastTrackEnabled:true}};}});
 await Promise.all([f.scene.fastTrack(),f.scene.fastTrack()]);assert.equal(writes,1);assert.equal(gameApi.getProfile().isFastTrackEnabled,true);
 setFetchHandler(async()=>({ok:true,json:async()=>({user:{id:'parent-owner'},session:{expiresAt:'2020-01-01'}})}));await f.scene.fastTrack();assert.equal(f.scene.verified,false);assert.equal(gameApi.getProfile().isFastTrackEnabled,true);
 f.shutdown.forEach(fn=>fn());assert.equal(f.scene.controller.signal.aborted,true);
 console.log('PASS: settings checks matching fresh parent session, failure preserves state, duplicate save ignored, server-confirmed fast-track, expired session, cleanup.');
})().catch(e=>{console.error(e);process.exitCode=1;});
