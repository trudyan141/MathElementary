import { NextRequest,NextResponse } from 'next/server';
import { parentFor } from '@/src/lib/access';
import { readProfile,readEvents } from '@/src/lib/game-store';
export const dynamic = 'force-dynamic';
export async function GET(request:NextRequest){try{const parent=await parentFor(request);if(!parent)return NextResponse.json({success:false},{status:401});const profile=await readProfile(parent,request.nextUrl.searchParams.get('childId')||undefined);if(!profile)return NextResponse.json({success:false},{status:409});return NextResponse.json({success:true,events:await readEvents(profile.childId)});}catch{return NextResponse.json({success:false},{status:503});}}
