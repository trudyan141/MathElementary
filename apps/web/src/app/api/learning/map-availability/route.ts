import {NextRequest,NextResponse} from 'next/server';
import {validOrigin} from '@/src/lib/access';
import {pool} from '@/src/lib/pool';
import {listManagedMaps} from '@/src/lib/map-management';
export const dynamic='force-dynamic';
export async function GET(request:NextRequest){
 if(!validOrigin(request))return NextResponse.json({error:'Invalid origin'},{status:403});
 const grade=Number(request.nextUrl.searchParams.get('gradeLevel')||1);
 if(!Number.isInteger(grade)||grade<1||grade>5)return NextResponse.json({error:'Chọn lớp 1–5.'},{status:400});
 if(!pool)return NextResponse.json({error:'Unavailable'},{status:503});
 try{return NextResponse.json({gradeLevel:grade,regions:(await listManagedMaps(pool,grade)).map(m=>({regionId:m.regionId,available:m.available}))},{headers:{'Cache-Control':'no-store'}});}catch{return NextResponse.json({error:'Unavailable'},{status:503});}
}
