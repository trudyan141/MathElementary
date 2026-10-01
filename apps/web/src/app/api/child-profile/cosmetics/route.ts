import { NextRequest,NextResponse } from 'next/server';
import { parentFor,validOrigin } from '@/src/lib/access';
import { readProfile,updateCosmetics } from '@/src/lib/game-store';
export async function POST(request:NextRequest){
 if(!validOrigin(request))return NextResponse.json({success:false},{status:403});
 try{const parent=await parentFor(request);if(!parent)return NextResponse.json({success:false},{status:401});const body=await request.json();
 if(!body||!['buy','equip'].includes(body.action)||typeof body.itemId!=='string')return NextResponse.json({success:false},{status:400});
 const profile=await updateCosmetics(parent,body.action,body.itemId);if(!profile)return NextResponse.json({success:false,profile:await readProfile(parent)},{status:409});
 return NextResponse.json({success:true,profile});
 }catch{return NextResponse.json({success:false},{status:503});}
}
