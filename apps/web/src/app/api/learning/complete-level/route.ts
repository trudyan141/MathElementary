import {isAuthoredMapRegion} from '../../../../../../../packages/shared-types/src/region-map';
import {hasAuthoredRegionAccess} from '@/src/lib/river-access';
import { hasIslandEasterEggAccess } from '../../../../../../../packages/shared-types/src/island-easter-egg';
import { isMapExplicitlyClosed } from '@/src/lib/map-release-control';
import { pool } from '@/src/lib/pool';
import { NextRequest, NextResponse } from 'next/server';
import { parentFor, validOrigin } from '@/src/lib/access';
import { readProfile,readEvents,awardCompletion,campaignRunCount } from '@/src/lib/game-store';
import { validCompletion,validRemediation } from '@/src/lib/learning-validation';
import {publishedMapLevel} from '@/src/lib/extreme-campaign';
import seed from '../../../../../../../docs/seed-levels-phase1.json';
import {normalizeGameplayPolicy} from '../../../../../../../packages/shared-types/src/gameplay-policy';
import { ADDITION_LEVELS,validAdditionBossSelection } from '../../../../../../../packages/shared-types/src/addition-island';
export async function POST(request:NextRequest){
 if(!validOrigin(request))return NextResponse.json({success:false},{status:403});
 try {
 const parent=await parentFor(request);if(!parent)return NextResponse.json({success:false},{status:401});
 const body=await request.json();if(typeof body?.childId!=='string')return NextResponse.json({success:false},{status:400});
 const profile=await readProfile(parent,body.childId);if(!profile)return NextResponse.json({success:false},{status:409});
 const staticLevels=[...seed.levels,...ADDITION_LEVELS];
 const index=staticLevels.findIndex(level=>level.levelId===body?.levelId);
 const baseStatic=staticLevels[index] as any;
 if(typeof body.runId!=='string')return NextResponse.json({success:false},{status:400});
 const runIds=Array.isArray(body.runIds)?body.runIds:[body.runId];
 if(runIds.length<1||runIds.length>10||runIds.some((id:unknown)=>typeof id!=='string'||id.length>150)||new Set(runIds).size!==runIds.length)return NextResponse.json({success:false},{status:400});
 const events=await readEvents(profile.childId);
 const version=events.find(e=>e.levelId===body.levelId&&(e.runId||e.eventId)===body.runId)?.contentVersionId;
 const dynamic=typeof version==='string'||index<0||body.bossRuns||baseStatic?.worldId==='addition_village'?await publishedMapLevel(body.levelId,body.bossContentVersionId||version||(events.some(e=>e.levelId===body.levelId&&(e.runId||e.eventId)===body.runId)?null:undefined)):undefined;
 if(/^av_\d{3}$/.test(body.levelId)&&!dynamic)return NextResponse.json({success:false},{status:409});
 const regionLevels=staticLevels.filter(level=>level.worldId===(baseStatic?.worldId||'number_forest'));
 const prerequisites:string[]=dynamic?.prerequisites||baseStatic?.prerequisites||regionLevels.filter(level=>level.order<(baseStatic?.order??0)).map((level:any)=>String(level.levelId));
 if(index<0&&!dynamic||!profile.isFastTrackEnabled&&((dynamic?.level.worldId||baseStatic?.worldId)==='addition_village'&&!hasIslandEasterEggAccess(profile,'addition_village')&&!(profile.islandEasterEgg?.parentOverride!==false&&profile.completedLevels.some(id=>/^av_\d{3}$/.test(id)))&&!seed.levels.every(level=>profile.completedLevels.includes(level.levelId))||prerequisites.some(id=>!profile.completedLevels.includes(id))))return NextResponse.json({success:false},{status:400});
 const base=dynamic?.level||baseStatic;
 if(pool&&await isMapExplicitlyClosed(pool,base.worldId))return NextResponse.json({success:false},{status:403});
 if(isAuthoredMapRegion(base?.worldId)&&!await hasAuthoredRegionAccess(profile,base.worldId))return NextResponse.json({success:false},{status:403});
 const isBoss=body.levelId==='nf_010'||dynamic?.isBoss===true||baseStatic?.isBoss===true;
 const current=dynamic?await publishedMapLevel(body.levelId,undefined):undefined;
 const policy=normalizeGameplayPolicy((current?.level||base)?.campaignConfig,isBoss);
 if(isBoss){
   const bossRuns=body.bossRuns;
   const bossPolicy=policy;
   if(!Array.isArray(bossRuns)||bossRuns.length!==bossPolicy.boss?.rounds||bossRuns.some((run:any)=>typeof run?.levelId!=='string'||typeof run?.runId!=='string')||bossPolicy.boss?.selectDistinctLevels!==false&&new Set(bossRuns.map((run:any)=>run.levelId)).size!==bossRuns.length)return NextResponse.json({success:false},{status:409});
   const candidates=await Promise.all(bossRuns.map(async(run:any)=>{
     const staticLevel=staticLevels.find(level=>level.levelId===run.levelId) as any;
     const attempt=events.find(event=>event.levelId===run.levelId&&(event.runId||event.eventId)===run.runId);
     const dynamicLevel=await publishedMapLevel(run.levelId,attempt?attempt.contentVersionId??null:undefined);
     const level=dynamicLevel?.level||staticLevel;
     const rank=dynamicLevel?.difficultyRank??staticLevel?.order;
     return {level,rank};
   }));
   if(candidates.some(candidate=>!candidate.level||candidate.level.levelId==='nf_010'||candidate.level.mechanicType==='boss_review'||typeof candidate.rank!=='number'||candidate.level.worldId!==base.worldId||candidate.level.isBoss===true)||bossPolicy.boss?.sortByDifficultyAscending!==false&&candidates.some((candidate,index)=>index>0&&candidate.rank!<candidates[index-1].rank!))return NextResponse.json({success:false},{status:409});
   // Candidates are independently resolved against published DB revisions above (including historical attempts).
   if(body.levelId==='av_019'&&!validAdditionBossSelection(candidates.map(candidate=>candidate.level),candidates.map(candidate=>candidate.level)))return NextResponse.json({success:false},{status:409});
   if(bossRuns.some((run:any,index:number)=>!validCompletion(events,run.levelId,run.runId,candidates[index].level,true)))return NextResponse.json({success:false},{status:409});
 }else {
   if(body.campaignReplay===true&&await campaignRunCount(profile.childId,body.levelId,policy.version)<1)return NextResponse.json({success:false},{status:409});
   const runBases=await Promise.all(runIds.map(async(runId:string)=>{const attempt=events.find(event=>event.levelId===body.levelId&&(event.runId||event.eventId)===runId);return attempt?.contentVersionId?(await publishedMapLevel(body.levelId,attempt.contentVersionId))?.level:/^av_\d{3}$/.test(body.levelId)?(await publishedMapLevel(body.levelId,null))?.level:baseStatic||base;}));
   if(runIds.some((runId:string,index:number)=>!runBases[index]||!validCompletion(events,body.levelId,runId,runBases[index],body.campaignReplay===true)))return NextResponse.json({success:false},{status:409});
 }
 if(body.questId!==undefined&&(typeof body.questId!=='string'||body.questId.length>1000||!validRemediation(events,body.levelId,body.runId,body.questId,dynamic?.level)))return NextResponse.json({success:false},{status:409});
 return NextResponse.json({success:true,profile:await awardCompletion(parent,body.levelId,body.runId,body.questId,profile.childId,runIds,policy,isBoss)});
 }catch{return NextResponse.json({success:false},{status:503});}
}
