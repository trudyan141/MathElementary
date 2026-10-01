const assert=require('node:assert/strict');const {load,root,gameApi,setFetchHandler}=require('./check-counting-loop.cjs');
const {newChildProfile}=load(root+'/packages/shared-types/src/profiles.ts');
(async()=>{
 await gameApi.ready;const parent='sync-owner',a=newChildProfile('sync-a',parent,'chibi_miu_cat','Miu A'),b=newChildProfile('sync-b',parent,'chibi_dino','Dino B');
 setFetchHandler(async()=>({ok:false,status:503}));gameApi.adoptProfile(a);gameApi.adoptProfile(b);gameApi.selectProfile(a.childId);await gameApi.flushPendingAttempts();
 let resolveSync,requests=[];setFetchHandler(async(url,init={})=>{requests.push({url,body:init.body&&JSON.parse(init.body)});if(url.endsWith('sync-attempts'))return new Promise(resolve=>resolveSync=resolve);return {ok:false,status:503};});
 const level=load(root+'/apps/game/src/models/regionPath.ts').blueprintForLevel('nf_001').blueprint;
 gameApi.pushAttempt({eventId:'only-a',runId:'a-run',answer:4,childId:a.childId,levelId:level.levelId,questionId:'nf_001:count',skillId:level.targetSkillId,cognitiveLevel:level.cognitiveLevel,attemptNumber:1,isCorrect:true,timeSpentMs:100,hintsUsed:0,interactionType:'tap_count',timestamp:Date.now()});
 assert.equal(requests.find(r=>r.body?.attempts)?.body.childId,a.childId);
 gameApi.selectProfile(b.childId);resolveSync({ok:true,json:async()=>({success:true})});await gameApi.flushPendingAttempts();assert.equal(gameApi.getProfile().childId,b.childId);assert.equal(gameApi.getProfile().totalAcorns,0);assert.equal(gameApi.getHistory().some(e=>e.eventId==='only-a'),false);
 setFetchHandler(async()=>({ok:false,status:503}));gameApi.selectProfile(a.childId);await gameApi.flushPendingAttempts();assert.equal(gameApi.getPendingCount(),1,'A stale response must not consume or redirect another slot queue');assert.equal(gameApi.getHistory().some(e=>e.eventId==='only-a'),true);
 console.log('PASS: sync includes explicit childId, delayed response cannot change active slot or consume its queue, history stays isolated.');
})().catch(error=>{console.error(error);process.exitCode=1;});
