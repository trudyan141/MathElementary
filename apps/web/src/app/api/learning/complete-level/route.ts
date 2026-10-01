import { NextRequest, NextResponse } from 'next/server';
import { parentFor, validOrigin } from '@/src/lib/access';
import { readProfile,readEvents,awardCompletion } from '@/src/lib/game-store';
import { validCompletion,validRemediation } from '@/src/lib/learning-validation';
import seed from '../../../../../../../docs/seed-levels-phase1.json';
export async function POST(request:NextRequest){
 if(!validOrigin(request))return NextResponse.json({success:false},{status:403});
 try {
 const parent=await parentFor(request);if(!parent)return NextResponse.json({success:false},{status:401});
 const profile=await readProfile(parent);if(!profile)return NextResponse.json({success:false},{status:409});
 const body=await request.json(),index=seed.levels.findIndex(level=>level.levelId===body?.levelId);
 if(index<0||typeof body.runId!=='string'||!profile.isFastTrackEnabled&&seed.levels.slice(0,index).some(level=>!profile.completedLevels.includes(level.levelId)))return NextResponse.json({success:false},{status:400});
 const events=await readEvents(profile.childId);if(!validCompletion(events,body.levelId,body.runId))return NextResponse.json({success:false},{status:409});
 if(body.questId!==undefined&&(typeof body.questId!=='string'||body.questId.length>1000||!validRemediation(events,body.levelId,body.runId,body.questId)))return NextResponse.json({success:false},{status:409});
 return NextResponse.json({success:true,profile:await awardCompletion(parent,body.levelId,body.runId,body.questId)});
 }catch{return NextResponse.json({success:false},{status:503});}
}
