import {NextRequest,NextResponse} from 'next/server';
import {getAdminSession,adminDenied,recordAdminAudit} from '@/src/lib/admin-auth';
import {validOrigin} from '@/src/lib/access';
import {pool} from '@/src/lib/pool';
import {publishRegionMap,validatePublishMapInput,MapPublicationBlocked} from '@/src/lib/region-map-publication';
import {RegionMapConflict,RegionMapNotFound} from '@/src/lib/region-map-store';
export const dynamic='force-dynamic';
export async function POST(request:NextRequest,{params}:{params:{regionId:string}}){
 if(!validOrigin(request))return NextResponse.json({error:'Invalid origin'},{status:403});
 const session=await getAdminSession(request);if(!session)return NextResponse.json({error:'Đăng nhập Admin để xuất bản map.'},{status:401});
 const denied=await adminDenied(session,'publish');if(denied)return denied;
 if(!pool)return NextResponse.json({error:'Database unavailable'},{status:503});
 let body:unknown;try{body=validatePublishMapInput(await request.json());}catch(e){return NextResponse.json({error:(e as Error).message},{status:400});}
 try{const result=await publishRegionMap(pool,params.regionId,body);await recordAdminAudit(session.userId,'PUBLISH_REGION_MAP','region_map',result.mapRevisionId,{regionId:params.regionId,catalogFingerprint:result.catalogFingerprint});return NextResponse.json({success:true,...result},{headers:{'Cache-Control':'no-store'}});}
 catch(e){if(e instanceof MapPublicationBlocked)return NextResponse.json({error:e.message,reasons:e.reasons},{status:422});if(e instanceof RegionMapConflict)return NextResponse.json({error:e.message},{status:409});if(e instanceof RegionMapNotFound)return NextResponse.json({error:e.message},{status:404});return NextResponse.json({error:'Chưa xuất bản được bản đồ. Thử lại sau.'},{status:503});}
}
