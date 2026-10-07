import { isSelectableAvatar } from '../../../../../../packages/shared-types/src/avatars';
import { NextRequest, NextResponse } from 'next/server';
import { parentFor, validOrigin } from '@/src/lib/access';
import { readProfile, writeProfile } from '@/src/lib/game-store';
export const dynamic = 'force-dynamic';
export async function GET(request:NextRequest){
 try { const parent=await parentFor(request);if(!parent)return NextResponse.json({success:false},{status:401});return NextResponse.json({success:true,profile:await readProfile(parent,request.nextUrl.searchParams.get('childId')||undefined)}); }
 catch{return NextResponse.json({success:false},{status:503});}
}
export async function POST(request:NextRequest){
 if(!validOrigin(request))return NextResponse.json({success:false},{status:403});
 try {
 const parent=await parentFor(request);if(!parent)return NextResponse.json({success:false},{status:401});
 const body=await request.json();if(body&&Object.prototype.hasOwnProperty.call(body,'earlyUnlockedRegions'))return NextResponse.json({success:false,error:'Cài đặt mở riêng đảo đã bỏ. Tải lại game và dùng Vượt cấp.'},{status:400});if(!body||typeof body.nickname!=='string'||body.nickname.trim().length<1||body.nickname.length>40||typeof body.chosenAvatarId!=='string'||!isSelectableAvatar(body.chosenAvatarId)||body.fullName!==undefined&&typeof body.fullName!=='string'||body.isFastTrackEnabled!==undefined&&typeof body.isFastTrackEnabled!=='boolean')return NextResponse.json({success:false},{status:400});
 if(typeof body.childId!=='string'||!await readProfile(parent,body.childId))return NextResponse.json({success:false},{status:404});
 if(body.isFastTrackEnabled!==undefined&&body.fastTrackIntent!=='parent')return NextResponse.json({success:false,error:'Tải lại game trước khi đổi quyền trong Cài đặt gia đình.'},{status:400});
 const profile=await writeProfile(parent,{childId:body.childId,nickname:body.nickname.trim(),fullName:body.fullName?.slice(0,100),chosenAvatarId:body.chosenAvatarId,isFastTrackEnabled:body.isFastTrackEnabled});
 return NextResponse.json({success:true,profile});
 }catch{return NextResponse.json({success:false},{status:503});}
}
