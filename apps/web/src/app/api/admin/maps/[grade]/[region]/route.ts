import {NextRequest,NextResponse} from 'next/server';
import {pool} from '@/src/lib/pool';
import {validOrigin} from '@/src/lib/access';
import {getAdminSession,adminDenied,recordAdminAudit} from '@/src/lib/admin-auth';
import {setManagedMapState,validateMapControl} from '@/src/lib/map-management';
import {RegionMapConflict,RegionMapNotFound} from '@/src/lib/region-map-store';
export const dynamic='force-dynamic';
export async function PATCH(request:NextRequest,{params}:{params:{grade:string;region:string}}){
 if(!validOrigin(request))return NextResponse.json({error:'Invalid origin'},{status:403});
 const session=await getAdminSession(request);if(!session)return NextResponse.json({error:'Đăng nhập Admin.'},{status:401});
 const denied=await adminDenied(session,'publish');if(denied)return denied;
 const grade=Number(params.grade);if(!Number.isInteger(grade)||grade<1||grade>5)return NextResponse.json({error:'Chọn lớp 1–5.'},{status:400});
 let input;try{input=validateMapControl(await request.json());}catch(e){return NextResponse.json({error:(e as Error).message},{status:400});}
 if(!pool)return NextResponse.json({error:'Database unavailable'},{status:503});
 try{const result=await setManagedMapState(pool,grade,params.region,input,session.userId);await recordAdminAudit(session.userId,input.action==='close'?'CLOSE_MAP':'OPEN_MAP','region',params.region,{gradeLevel:grade,...result});return NextResponse.json({success:true,...result});}
 catch(e){if(e instanceof RegionMapConflict)return NextResponse.json({error:e.message},{status:409});if(e instanceof RegionMapNotFound)return NextResponse.json({error:e.message},{status:404});return NextResponse.json({error:'Chưa đổi được trạng thái. Bản đồ phải đã triển khai, có tuyến/game/boss hợp lệ và phiên bản bản đồ đã xuất bản.'},{status:422});}
}
