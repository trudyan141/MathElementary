import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/src/lib/admin-auth';
import { validOrigin } from '@/src/lib/access';
import { compileContent } from '@/src/lib/content';
export async function POST(request:NextRequest){
 if(!validOrigin(request))return NextResponse.json({error:'Invalid origin'},{status:403});
 if(!await getAdminSession(request))return NextResponse.json({error:'Unauthorized'},{status:401});
 try{const b=await request.json();const c=compileContent('validate',b.mechanicType,b.gameplayData);return NextResponse.json({...c.blueprint.deterministicValidation,isValid:true,questionCount:c.questions.length});}
 catch(e){return NextResponse.json({isValid:false,error:(e as Error).message});}
}
