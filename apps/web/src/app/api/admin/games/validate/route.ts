import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/src/lib/admin-auth';
import { validOrigin } from '@/src/lib/access';
import { compileContent } from '@/src/lib/content';
import { builderError } from '@/src/lib/game-builder';
import { practiceDomain } from '../../../../../../../../packages/shared-types/src/practice-variety';
export async function POST(request:NextRequest){
 if(!validOrigin(request))return NextResponse.json({error:'Invalid origin'},{status:403});
 if(!await getAdminSession(request))return NextResponse.json({error:'Unauthorized'},{status:401});
 try{
  const b=await request.json();
  const levelId=typeof b.levelId==='string'&&/^admin-[a-z0-9-]{1,60}$/.test(b.levelId)?b.levelId:'validate';
  const c=compileContent(levelId,b.mechanicType,b.gameplayData,b.questionPromptVi,b.nameVi);
  const practiceVariants=practiceDomain(c.blueprint).size;
  return NextResponse.json({...c.blueprint.deterministicValidation,blueprint:c.blueprint,isValid:true,questionCount:c.questions.length,practiceVariants:practiceVariants.toString(),
   ...(practiceVariants<2n?{practiceWarning:'Cấu hình này chỉ có một đề luyện hợp lệ trong toàn miền biến thể của mechanic. Mở rộng miền số/cấu hình trước khi yêu cầu hai lượt khác nhau.'}:{})},{headers:{'Cache-Control':'no-store'}});
 }
 catch(e){return NextResponse.json({isValid:false,error:builderError((e as Error).message)});}
}
