import {NextRequest,NextResponse} from 'next/server';
import {getAdminSession,adminDenied,recordAdminAudit} from '@/src/lib/admin-auth';
import {validOrigin} from '@/src/lib/access';
import {pool} from '@/src/lib/pool';
import {inspectTwoPlayMigration,applyTwoPlayMigration} from '@/src/lib/two-play-migration';
export const dynamic='force-dynamic';
export async function GET(request:NextRequest){
 if(!validOrigin(request))return NextResponse.json({error:'Invalid origin'},{status:403});
 if(!await getAdminSession(request))return NextResponse.json({error:'Unauthorized'},{status:401});
 if(!pool)return NextResponse.json({error:'Database unavailable'},{status:503});
 try{return NextResponse.json(await inspectTwoPlayMigration(pool),{headers:{'Cache-Control':'no-store'}});}catch{return NextResponse.json({error:'Chưa kiểm được catalog hiện hành.'},{status:503});}
}
export async function POST(request:NextRequest){
 if(!validOrigin(request))return NextResponse.json({error:'Invalid origin'},{status:403});
 const admin=await getAdminSession(request);if(!admin)return NextResponse.json({error:'Unauthorized'},{status:401});
 for(const capability of ['author','publish'] as const){const denied=await adminDenied(admin,capability);if(denied)return denied;}
 if(!pool)return NextResponse.json({error:'Database unavailable'},{status:503});
 const body=await request.json().catch(()=>null);
 if(!/^[a-f0-9]{64}$/.test(body?.fingerprint||''))return NextResponse.json({error:'Kiểm tra catalog trước khi áp dụng.'},{status:400});
 try{const result=await applyTwoPlayMigration(pool,body.fingerprint);await recordAdminAudit(admin.userId,'REDUCE_CAMPAIGN_TO_TWO_PLAYS','game_catalog','grade-1-all-regions',{updates:result.updates});return NextResponse.json(result,{headers:{'Cache-Control':'no-store'}});}
 catch(error){return NextResponse.json({error:(error as Error).message},{status:409});}
}
