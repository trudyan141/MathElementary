import {NextRequest,NextResponse} from 'next/server';
import {parentFor,validOrigin} from '@/src/lib/access';
import {readProfiles,writeProfile,deleteProfile,importGuestProfile} from '@/src/lib/game-store';
import {isSelectableAvatar} from '../../../../../../packages/shared-types/src/avatars';
export const dynamic = 'force-dynamic';
export async function GET(request:NextRequest){try{const parent=await parentFor(request);if(!parent)return NextResponse.json({success:false},{status:401});return NextResponse.json({success:true,profiles:await readProfiles(parent)});}catch{return NextResponse.json({success:false},{status:503});}}
export async function POST(request:NextRequest){
 if(!validOrigin(request))return NextResponse.json({success:false},{status:403});
 try{const parent=await parentFor(request);if(!parent)return NextResponse.json({success:false},{status:401});const body=await request.json();if(body&&Object.prototype.hasOwnProperty.call(body,'earlyUnlockedRegions'))return NextResponse.json({success:false,error:'Cài đặt mở riêng đảo đã bỏ. Tải lại game và dùng Vượt cấp.'},{status:400});
 if(typeof body?.nickname!=='string'||!body.nickname.trim()||body.nickname.length>40||!isSelectableAvatar(body.chosenAvatarId))return NextResponse.json({success:false},{status:400});
 if(body.sourceChildId!==undefined&&(typeof body.sourceChildId!=='string'||!body.sourceChildId||body.sourceChildId.length>100||!Array.isArray(body.attempts)))return NextResponse.json({success:false},{status:400});
 const profile=body.sourceChildId?await importGuestProfile(parent,body):await writeProfile(parent,{nickname:body.nickname,chosenAvatarId:body.chosenAvatarId},true);return NextResponse.json({success:true,profile},{status:201});
 }catch(error){return NextResponse.json({success:false},{status:error instanceof Error&&error.message==='Profile limit'?409:error instanceof Error&&error.message==='Invalid import history'?400:503});}
}
export async function DELETE(request:NextRequest){
 if(!validOrigin(request))return NextResponse.json({success:false},{status:403});
 try{const parent=await parentFor(request);if(!parent)return NextResponse.json({success:false},{status:401});const body=await request.json();if(typeof body?.childId!=='string')return NextResponse.json({success:false},{status:400});
 const removed=await deleteProfile(parent,body.childId);return NextResponse.json({success:removed},{status:removed?200:404});
 }catch{return NextResponse.json({success:false},{status:503});}
}
