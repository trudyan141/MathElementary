import { NextRequest, NextResponse } from 'next/server';
import { parentFor, validOrigin } from '@/src/lib/access';
import { readProfile,readEvents,awardCompletion } from '@/src/lib/game-store';
import { validCompletion,validRemediation } from '@/src/lib/learning-validation';
import {extremeCampaign} from '@/src/lib/extreme-campaign';
import seed from '../../../../../../../docs/seed-levels-phase1.json';
export async function POST(request:NextRequest){
 if(!validOrigin(request))return NextResponse.json({success:false},{status:403});
 try {
 const parent=await parentFor(request);if(!parent)return NextResponse.json({success:false},{status:401});
 const body=await request.json();if(typeof body?.childId!=='string')return NextResponse.json({success:false},{status:400});
 const profile=await readProfile(parent,body.childId);if(!profile)return NextResponse.json({success:false},{status:409});
 const index=seed.levels.findIndex(level=>level.levelId===body?.levelId);
 if(typeof body.runId!=='string')return NextResponse.json({success:false},{status:400});
 const events=await readEvents(profile.childId);
 const version=events.find(e=>e.levelId===body.levelId&&(e.runId||e.eventId)===body.runId)?.contentVersionId;
 const dynamic=index<0?await extremeCampaign(body.levelId,version):undefined;
 if(index<0&&!dynamic||!profile.isFastTrackEnabled&&(dynamic?dynamic.prerequisites:seed.levels.slice(0,index).map(l=>l.levelId)).some(id=>!profile.completedLevels.includes(id)))return NextResponse.json({success:false},{status:400});
 if(!validCompletion(events,body.levelId,body.runId,dynamic?.level))return NextResponse.json({success:false},{status:409});
 if(body.questId!==undefined&&(typeof body.questId!=='string'||body.questId.length>1000||!validRemediation(events,body.levelId,body.runId,body.questId,dynamic?.level)))return NextResponse.json({success:false},{status:409});
 return NextResponse.json({success:true,profile:await awardCompletion(parent,body.levelId,body.runId,body.questId,profile.childId)});
 }catch{return NextResponse.json({success:false},{status:503});}
}
