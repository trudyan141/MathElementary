import {NextRequest,NextResponse} from 'next/server';
import {pool} from '@/src/lib/pool';
import {validOrigin} from '@/src/lib/access';
import {getAdminSession,adminDenied} from '@/src/lib/admin-auth';
import {listManagedMaps} from '@/src/lib/map-management';
export const dynamic='force-dynamic';
export async function GET(request:NextRequest){
 if(!validOrigin(request))return NextResponse.json({error:'Invalid origin'},{status:403});
 const session=await getAdminSession(request);if(!session)return NextResponse.json({error:'Đăng nhập Admin.'},{status:401});
 const denied=await adminDenied(session,'read');if(denied)return denied;
 const grade=Number(request.nextUrl.searchParams.get('gradeLevel')||1);
 if(!Number.isInteger(grade)||grade<1||grade>5)return NextResponse.json({error:'Chọn lớp 1–5.'},{status:400});
 if(!pool)return NextResponse.json({error:'Database unavailable'},{status:503});
 try{return NextResponse.json({gradeLevel:grade,maps:await listManagedMaps(pool,grade)},{headers:{'Cache-Control':'no-store'}});}catch{return NextResponse.json({error:'Chưa đọc được danh sách bản đồ. Thử lại.'},{status:503});}
}
