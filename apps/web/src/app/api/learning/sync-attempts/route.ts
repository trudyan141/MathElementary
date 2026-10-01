import { NextRequest, NextResponse } from 'next/server';
import { parentFor, validOrigin } from '@/src/lib/access';
import { readProfile, saveEvents } from '@/src/lib/game-store';
import { validAttempt } from '@/src/lib/learning-validation';
import type { LearningAttemptEvent } from '@math-for-kids/shared-types';
export async function POST(request:NextRequest){
 if(!validOrigin(request))return NextResponse.json({success:false},{status:403});
 try {
 const parent=await parentFor(request);if(!parent)return NextResponse.json({success:false},{status:401});
 const body=await request.json();if(typeof body?.childId!=='string')return NextResponse.json({success:false},{status:400});
 const profile=await readProfile(parent,body.childId);if(!profile)return NextResponse.json({success:false},{status:409});
 if(!Array.isArray(body?.attempts)||body.attempts.length>400||body.attempts.some((event:LearningAttemptEvent)=>!event||!validAttempt(event,profile.childId)))return NextResponse.json({success:false},{status:400});
 const syncResult=await saveEvents(profile,body.attempts);return NextResponse.json({success:true,syncResult});
 }catch{return NextResponse.json({success:false},{status:503});}
}
