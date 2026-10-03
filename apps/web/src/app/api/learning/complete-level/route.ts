import { NextRequest, NextResponse } from 'next/server';
import { parentFor, validOrigin } from '@/src/lib/access';
import { readProfile,readEvents,awardCompletion,campaignRunCount } from '@/src/lib/game-store';
import { validCompletion,validRemediation } from '@/src/lib/learning-validation';
import {publishedMapLevel} from '@/src/lib/extreme-campaign';
import seed from '../../../../../../../docs/seed-levels-phase1.json';
import {normalizeGameplayPolicy} from '../../../../../../../packages/shared-types/src/gameplay-policy';
export async function POST(request:NextRequest){
 if(!validOrigin(request))return NextResponse.json({success:false},{status:403});
 try {
 const parent=await parentFor(request);if(!parent)return NextResponse.json({success:false},{status:401});
 const body=await request.json();if(typeof body?.childId!=='string')return NextResponse.json({success:false},{status:400});
 const profile=await readProfile(parent,body.childId);if(!profile)return NextResponse.json({success:false},{status:409});
 const index=seed.levels.findIndex(level=>level.levelId===body?.levelId);
 if(typeof body.runId!=='string')return NextResponse.json({success:false},{status:400});
 const runIds=Array.isArray(body.runIds)?body.runIds:[body.runId];
 if(runIds.length<1||runIds.length>10||runIds.some((id:unknown)=>typeof id!=='string'||id.length>150)||new Set(runIds).size!==runIds.length)return NextResponse.json({success:false},{status:400});
 const events=await readEvents(profile.childId);
 const version=events.find(e=>e.levelId===body.levelId&&(e.runId||e.eventId)===body.runId)?.contentVersionId;
 const dynamic=index<0||body.bossRuns?await publishedMapLevel(body.levelId,body.bossContentVersionId||version):undefined;
 if(index<0&&!dynamic||!profile.isFastTrackEnabled&&(dynamic?dynamic.prerequisites:seed.levels.slice(0,index).map(l=>l.levelId)).some(id=>!profile.completedLevels.includes(id)))return NextResponse.json({success:false},{status:400});
 const base=dynamic?.level||seed.levels[index] as any;
 const isBoss=body.levelId==='nf_010'||dynamic?.isBoss===true;
 const policy=normalizeGameplayPolicy(base?.campaignConfig,isBoss);
 if(isBoss){
   const bossRuns=body.bossRuns;
   const bossPolicy=policy;
   if(!Array.isArray(bossRuns)||bossRuns.length!==bossPolicy.boss?.rounds||bossRuns.some((run:any)=>typeof run?.levelId!=='string'||typeof run?.runId!=='string')||bossPolicy.boss?.selectDistinctLevels!==false&&new Set(bossRuns.map((run:any)=>run.levelId)).size!==bossRuns.length)return NextResponse.json({success:false},{status:409});
   const candidates=await Promise.all(bossRuns.map(async(run:any)=>{
     const staticLevel=seed.levels.find(level=>level.levelId===run.levelId) as any;
     const attempt=events.find(event=>event.levelId===run.levelId&&(event.runId||event.eventId)===run.runId);
     const dynamicLevel=await publishedMapLevel(run.levelId,attempt?.contentVersionId);
     const level=dynamicLevel?.level||staticLevel;
     const rank=dynamicLevel?.difficultyRank??staticLevel?.order;
     return {level,rank};
   }));
   if(candidates.some(candidate=>!candidate.level||candidate.level.levelId==='nf_010'||candidate.level.mechanicType==='boss_review'||typeof candidate.rank!=='number')||bossPolicy.boss?.sortByDifficultyAscending!==false&&candidates.some((candidate,index)=>index>0&&candidate.rank!<candidates[index-1].rank!))return NextResponse.json({success:false},{status:409});
   if(bossRuns.some((run:any,index:number)=>!validCompletion(events,run.levelId,run.runId,candidates[index].level,true)))return NextResponse.json({success:false},{status:409});
 }else {
   if(body.campaignReplay===true&&await campaignRunCount(profile.childId,body.levelId,policy.version)<1)return NextResponse.json({success:false},{status:409});
   if(runIds.some((runId:string)=>!validCompletion(events,body.levelId,runId,base,body.campaignReplay===true)))return NextResponse.json({success:false},{status:409});
 }
 if(body.questId!==undefined&&(typeof body.questId!=='string'||body.questId.length>1000||!validRemediation(events,body.levelId,body.runId,body.questId,dynamic?.level)))return NextResponse.json({success:false},{status:409});
 return NextResponse.json({success:true,profile:await awardCompletion(parent,body.levelId,body.runId,body.questId,profile.childId,runIds,policy,isBoss)});
 }catch{return NextResponse.json({success:false},{status:503});}
}
