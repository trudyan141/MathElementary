import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession, adminDenied, recordAdminAudit } from '@/src/lib/admin-auth';
import { validOrigin } from '@/src/lib/access';
import { pool } from '@/src/lib/pool';
import { isMapRegionId, isMapAuthoringRegion, isMapBackgroundReady, MAP_PREVIEW_ASSETS } from '../../../../../../../../packages/shared-types/src/region-map';
import { readMapAuthoring, saveMapDraft, enableRiverAuthoring, RegionMapConflict, RegionMapNotFound } from '@/src/lib/region-map-store';
import {inspectMapPublication} from '@/src/lib/region-map-publication';
import {readPublishedRegionMap} from '@/src/lib/published-region-map';
import {mapReviewPreset} from '../../../../../../../../packages/shared-types/src/region-map-presets';
export const dynamic = 'force-dynamic';
async function guard(request: NextRequest, regionId: string, write = false) {
  if (!validOrigin(request)) return NextResponse.json({error: 'Invalid origin'}, {status: 403});
  if (!isMapRegionId(regionId)) return NextResponse.json({error: 'Vùng bản đồ không hợp lệ.'}, {status: 400});
  const session = await getAdminSession(request);
  if (!session) return NextResponse.json({error: 'Đăng nhập Admin để quản lý bản đồ.'}, {status: 401});
  const denied = await adminDenied(session, write ? 'author' : 'read');
  if (denied) return denied;
  if (!pool) return NextResponse.json({error: 'Database unavailable'}, {status: 503});
  return session;
}
function failure(error: unknown) {
  if (error instanceof RegionMapConflict) return NextResponse.json({error: error.message}, {status: 409});
  if (error instanceof RegionMapNotFound) return NextResponse.json({error: error.message}, {status: 404});
  // Do not return database errors/connection details to the browser.
  return NextResponse.json({error: 'Chưa đọc/lưu được bản đồ. Thử lại sau.'}, {status: 503});
}
export async function GET(request: NextRequest, {params}: {params: {regionId: string}}) {
  const session = await guard(request,params.regionId);
  if (session instanceof NextResponse) return session;
  try {
    const data=await readMapAuthoring(pool!,params.regionId);
    if(!isMapAuthoringRegion(params.regionId))return NextResponse.json(data,{headers:{'Cache-Control':'no-store'}});
    let delivery: {available:boolean;mapRevisionId:string|null;regularCount:number;bossCount:number;error:string|null};
    try {
      // Use the same reader as the public client API; this is server readiness, not device QA.
      const snapshot=await readPublishedRegionMap(pool!,params.regionId);
      const regularCount=snapshot.levels.filter(level=>!level.isBoss).length;
      const bossCount=snapshot.levels.filter(level=>level.isBoss).length;
      delivery={available:snapshot.released&&!!snapshot.map&&regularCount>=10&&bossCount===1,mapRevisionId:snapshot.map?.revisionId||null,regularCount,bossCount,error:null};
    } catch {
      delivery={available:false,mapRevisionId:null,regularCount:0,bossCount:0,error:'Chưa đọc được dữ liệu bản đồ cấp cho game. Bấm tải lại trạng thái để thử lại.'};
    }
    const preset=mapReviewPreset(params.regionId)!;
    const savedConfig=data.draft?.config;
    // Preserve authored geometry; suggest a canonical replacement only for an uncertified candidate.
    // GET does not save it. Admin reviews the visible proposal before explicit immutable publication.
    const keepBackground=!!savedConfig&&(isMapBackgroundReady(savedConfig.backgroundAssetId)||(savedConfig.backgroundAssetId===preset.backgroundAssetId&&!!MAP_PREVIEW_ASSETS[savedConfig.backgroundAssetId]));
    const reviewConfig=savedConfig?{...savedConfig,backgroundAssetId:keepBackground?savedConfig.backgroundAssetId:preset.backgroundAssetId}:preset;
    // The explicit publish action enables authoring first; preview readiness checks content, not this administrative prerequisite.
    const reviewPublication=inspectMapPublication({revisionId:'review-preset',regionId:params.regionId,gradeLevel:1,config:reviewConfig,createdAt:new Date().toISOString()},data.placements,true,data.publishedRevisionId);
    return NextResponse.json({...data,delivery,reviewConfig,reviewPublication,publication:inspectMapPublication(data.draft,data.placements,data.region.is_active,data.publishedRevisionId)}, {headers: {'Cache-Control': 'no-store'}});
  }
  catch(error) {return failure(error);}
}
export async function PATCH(request: NextRequest, {params}: {params: {regionId: string}}) {
  const session = await guard(request,params.regionId,true);
  if (session instanceof NextResponse) return session;
  let body: unknown;
  try {body=await request.json();} catch {return NextResponse.json({error:'Dữ liệu JSON không hợp lệ.'},{status:400});}
  if (!body || typeof body!=='object' || Array.isArray(body) || Object.keys(body).length!==1 || (body as Record<string,unknown>).action!=='enable-authoring')
    return NextResponse.json({error:'Chỉ được mở vùng để biên soạn.'},{status:400});
  try {
    const region=await enableRiverAuthoring(pool!,params.regionId);
    await recordAdminAudit(session.userId,'ENABLE_REGION_AUTHORING','region',params.regionId);
    return NextResponse.json({region},{headers:{'Cache-Control':'no-store'}});
  } catch(error) {return failure(error);}
}
export async function POST(request: NextRequest, {params}: {params: {regionId: string}}) {
  const session = await guard(request,params.regionId,true);
  if (session instanceof NextResponse) return session;
  let body: unknown;
  try {body = await request.json();}
  catch {return NextResponse.json({error: 'Dữ liệu JSON không hợp lệ.'},{status:400});}
  // Validate before touching the database; storage errors are handled separately.
  try {
    const {validateRegionMap} = await import('../../../../../../../../packages/shared-types/src/region-map');
    const input = body as Record<string, unknown>;
    if (!input || typeof input !== 'object' || Array.isArray(input) || Object.keys(input).some(k => !['config','expectedRevisionId'].includes(k))) throw Error('Chỉ được lưu cấu hình bản nháp.');
    const config = validateRegionMap(input.config);
    if (config.regionId !== params.regionId) throw Error('Cấu hình không thuộc vùng đang sửa.');
    if (input.expectedRevisionId !== null && typeof input.expectedRevisionId !== 'string') throw Error('Thiếu revision gốc.');
  } catch(error) {return NextResponse.json({error: (error as Error).message}, {status: 400});}
  try {
    const draft = await saveMapDraft(pool!,params.regionId,body,session.userId);
    await recordAdminAudit(session.userId,'SAVE_REGION_MAP_DRAFT','region_map',draft.revisionId,{regionId:params.regionId});
    return NextResponse.json({success:true,draft}, {headers:{'Cache-Control':'no-store'}});
  } catch(error) {return failure(error);}
}
