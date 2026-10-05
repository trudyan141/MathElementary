import {NextRequest,NextResponse} from 'next/server';
import {validOrigin} from '@/src/lib/access';
import {pool} from '@/src/lib/pool';
import {isMapRegionId} from '../../../../../../../packages/shared-types/src/region-map';
import {readPublishedRegionMap} from '@/src/lib/published-region-map';
import {RegionMapNotFound} from '@/src/lib/region-map-store';
export const dynamic='force-dynamic';
export async function GET(request:NextRequest){
 if(!validOrigin(request))return NextResponse.json({error:'Invalid origin'},{status:403});
 const regionId=request.nextUrl.searchParams.get('regionId');
 if(!isMapRegionId(regionId))return NextResponse.json({error:'Chọn vùng bản đồ hợp lệ.'},{status:400});
 if(!pool)return NextResponse.json({error:'Chưa tải được bản đồ đã xuất bản.'},{status:503});
 try{return NextResponse.json(await readPublishedRegionMap(pool,regionId),{headers:{'Cache-Control':'no-store'}});}
 catch(error){if(error instanceof RegionMapNotFound)return NextResponse.json({error:error.message},{status:404});return NextResponse.json({error:'Chưa tải được bản đồ đã xuất bản. Thử lại sau.'},{status:503});}
}
