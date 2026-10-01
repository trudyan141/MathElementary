const assert=require('node:assert/strict'),path=require('node:path');
const {load,fixture,root,gameApi,navigatorStub}=require('./check-counting-loop.cjs');
const {connectivityPresentation:present}=load(path.join(root,'apps/game/src/models/connectivity.ts'));
const {ConnectionStatusScene}=load(path.join(root,'apps/game/src/scenes/ConnectionStatusScene.ts'));
assert.equal(present('synced',true,true,0),'local');assert.equal(present('synced',true,false,2),'sync');assert.equal(present('synced',false,false,0),'offline');assert.equal(present('expired',true,false,2),'expired');assert.equal(present('expired',true,true,2),'local');assert.equal(present('error',true,false,0),'offline');
gameApi.updateProfile({parentId:'status-parent',childId:'status-child'});gameApi.syncStatus='offline';navigatorStub.onLine=false;
let top=0;const f=fixture(ConnectionStatusScene,{}, {bringToTop(){top++;}});assert.equal(f.scene.state,'offline');navigatorStub.onLine=true;gameApi.syncStatus='synced';f.scene.refresh();assert.equal(f.scene.state,'done');assert.equal(f.scene.doneHidden,false);const signal=f.timers.find(t=>t.delay===1800);assert.ok(signal);signal.callback();assert.equal(f.scene.doneHidden,true);f.scene.refresh();assert.equal(f.timers.filter(t=>t.delay===1800).length,1,'Unchanged sync state does not repeat');assert.ok(top);f.shutdown.forEach(fn=>fn());assert.equal(f.scene.timer.removed,true);
console.log('PASS: guest never claims cloud sync, pending queue remains syncing, offline/error/expiry honest, reconnect signal once, teardown.');
