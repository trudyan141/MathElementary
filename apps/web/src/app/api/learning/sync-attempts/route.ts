import { NextRequest, NextResponse } from 'next/server';
import { parentFor, validOrigin } from '@/src/lib/access';
import { readProfile, saveEvents } from '@/src/lib/game-store';
import { validAttempt } from '@/src/lib/learning-validation';
import {additionBlueprintForVersion} from '../../../../../../../packages/shared-types/src/addition-island';
import {publishedMapLevel} from '@/src/lib/extreme-campaign';
import type {PrebuiltLevelBlueprint} from '@math-for-kids/shared-types';
import type { LearningAttemptEvent } from '@math-for-kids/shared-types';
export async function POST(request:NextRequest){
 if(!validOrigin(request))return NextResponse.json({success:false},{status:403});
 try {
 const parent=await parentFor(request);if(!parent)return NextResponse.json({success:false},{status:401});
 const body=await request.json();if(typeof body?.childId!=='string')return NextResponse.json({success:false},{status:400});
 const profile=await readProfile(parent,body.childId);if(!profile)return NextResponse.json({success:false},{status:409});
 if(!Array.isArray(body?.attempts)||body.attempts.length>400)return NextResponse.json({success:false},{status:400});
 const versions=new Map<string,PrebuiltLevelBlueprint|undefined>();
 for(const event of body.attempts as LearningAttemptEvent[]){
  if(!event)return NextResponse.json({success:false},{status:400});
  let base:PrebuiltLevelBlueprint|undefined;
  if(event.contentVersionId){
   const key=JSON.stringify([event.levelId,event.contentVersionId]);
   if(!versions.has(key))versions.set(key,(await publishedMapLevel(event.levelId,event.contentVersionId))?.level);
   base=versions.get(key);if(!base)return NextResponse.json({success:false},{status:400});
  }
  if(!event.contentVersionId&&typeof event.levelId==='string'&&/^av_\d{3}$/.test(event.levelId))base=additionBlueprintForVersion(event.levelId);
  if(!validAttempt(event,profile.childId,base))return NextResponse.json({success:false},{status:400});
 }
 const syncResult=await saveEvents(profile,body.attempts);return NextResponse.json({success:true,syncResult});
 }catch{return NextResponse.json({success:false},{status:503});}
}
