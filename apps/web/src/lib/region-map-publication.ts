import {createHash} from 'node:crypto';
import type {Pool} from 'pg';
import {isMapBackgroundReady,isAuthoredMapRegion,isMapAuthoringRegion,MAP_GROUND_BANDS,validateRegionMap,type RegionMapRevision,type MapPlacement} from '../../../../packages/shared-types/src/region-map';
import {compileContent} from '../../../../packages/shared-types/src/content-runtime';
import {REGION_MAP_RUNTIME_RELEASED} from './published-region-map';
import {RegionMapConflict,RegionMapNotFound} from './region-map-store';
import {ORDERED_PLACEMENTS_CTE} from './game-placement';
export interface PublicationPlacement extends MapPlacement {prerequisiteId:string|null;mechanicType:string;gameplayData:Record<string,unknown>;questionPromptVi:string;worldId:string}
export function placementFingerprint(placements:PublicationPlacement[]){return createHash('sha256').update(JSON.stringify([...placements].sort((a,b)=>a.order-b.order))).digest('hex');}
export function inspectMapPublication(draft:RegionMapRevision|null,placements:PublicationPlacement[],active:boolean,publishedRevisionId:string|null){
 const reasons:string[]=[];
 if(!draft)reasons.push('Chưa lưu revision bản nháp.');
 if(!active)reasons.push('Vùng chưa mở để biên tập trong Admin.');
 if(draft){
  if(draft.config.regionId!==draft.regionId)reasons.push('Revision và cấu hình không cùng vùng.');
  if(!REGION_MAP_RUNTIME_RELEASED[draft.regionId])reasons.push('Runtime đảo chưa đạt gate phát hành.');
  if(!isMapBackgroundReady(draft.config.backgroundAssetId))reasons.push('Tile chưa có chứng nhận nối mép hoặc chấp thuận dùng nền lặp.');
  if(!isAuthoredMapRegion(draft.regionId))reasons.push('Vùng chưa có luồng bản đồ đã triển khai.');
  const ground=isMapAuthoringRegion(draft.regionId)?MAP_GROUND_BANDS[draft.regionId]:{top:.49,bottom:.78};
  if(draft.config.layout.heightPattern.some(y=>y-58<1080*ground.top||y+80+34>1080*ground.bottom))reasons.push('Cao độ node/bảng tên vượt vùng mặt đất hợp lệ.');
 }
 if(!placements.length)reasons.push('Chưa có placements trong vùng.');
 if(placements.filter(p=>!p.isBoss&&p.status==='published').length<10)reasons.push('Boss cần ít nhất 10 game thường đã xuất bản.');
 if(placements.some(p=>p.status!=='published'))reasons.push('Có game chưa publish hoặc đang hidden; bản đồ không được tự phục hồi chúng.');
 const bosses=placements.filter(p=>p.isBoss);
 if(bosses.length!==1||!placements.at(-1)?.isBoss)reasons.push('Cần đúng một boss đã đánh dấu ở cuối tuyến.');
 const seen=new Set<string>();for(const p of placements){if(seen.has(p.placementId)||p.order!==seen.size+1)reasons.push('Thứ tự/ID placement không hợp lệ.');seen.add(p.placementId);}
 let atomicSources=0;
 const prior=new Set<string>();
 for(const p of placements){
  if(draft&&p.worldId!==draft.regionId)reasons.push(`Game ${p.levelId} không thuộc vùng này.`);
  if(p.prerequisiteId&&!prior.has(p.prerequisiteId))reasons.push(`Prerequisite của ${p.levelId} phải là trạm trước trong tuyến.`);
  try{const compiled=compileContent(p.levelId,p.mechanicType,JSON.parse(JSON.stringify(p.gameplayData)),p.questionPromptVi,p.nameVi);if(!p.isBoss&&p.status==='published'&&compiled.questions.length===1&&!['boss_review','review_manifest'].includes(p.mechanicType))atomicSources++;}catch{reasons.push(`Cấu hình gameplay ${p.levelId} chưa qua compiler.`);}
  prior.add(p.placementId);
 }
 if(draft?.regionId==='shape_city'&&atomicSources<10)reasons.push('Boss Thành phố cần ít nhất 10 game nguồn có một nhiệm vụ trọn vẹn.');
 return {ready:reasons.length===0,reasons:[...new Set(reasons)],catalogFingerprint:placementFingerprint(placements)};
}
export class MapPublicationBlocked extends Error {constructor(public reasons:string[]){super('Bản đồ chưa đủ điều kiện xuất bản.');}}
export interface PublishMapInput {expectedDraftRevisionId:string;expectedPublishedRevisionId:string|null;expectedCatalogFingerprint:string;manualQaConfirmed:true}
export function validatePublishMapInput(body:unknown):PublishMapInput{
 if(!body||typeof body!=='object'||Array.isArray(body))throw Error('Thiếu yêu cầu xuất bản.');const b=body as Record<string,unknown>;
 if(Object.keys(b).some(k=>!['expectedDraftRevisionId','expectedPublishedRevisionId','expectedCatalogFingerprint','manualQaConfirmed'].includes(k))||typeof b.expectedDraftRevisionId!=='string'||!b.expectedDraftRevisionId||(b.expectedPublishedRevisionId!==null&&typeof b.expectedPublishedRevisionId!=='string')||typeof b.expectedCatalogFingerprint!=='string'||!/^[a-f0-9]{64}$/.test(b.expectedCatalogFingerprint)||b.manualQaConfirmed!==true)throw Error('Cần revision, fingerprint hiện hành và xác nhận đã manual QA bản đồ.');
 return b as unknown as PublishMapInput;
}
/** Promotes an existing immutable draft only. Never creates/publishes/activates/reorders games. */
export async function publishRegionMap(db:Pool,regionId:string,body:unknown){
 const input=validatePublishMapInput(body);if(!isAuthoredMapRegion(regionId))throw new RegionMapNotFound('Vùng chưa triển khai xuất bản bản đồ.');
 const client=await db.connect();
 try{
  await client.query('BEGIN ISOLATION LEVEL SERIALIZABLE');
  const region=await client.query('SELECT region_id,is_active FROM game_region_catalogs WHERE region_id=$1 AND grade_level=1 FOR UPDATE',[regionId]);
  if(!region.rowCount)throw new RegionMapNotFound('Vùng chưa có trong Admin.');
  const tables=await client.query("SELECT to_regclass('game_region_map_heads') AS table_name");
  if(!tables.rows[0]?.table_name)throw new MapPublicationBlocked(['Chưa lưu revision bản đồ.']);
  const head=await client.query('SELECT draft_revision_id,published_revision_id FROM game_region_map_heads WHERE region_id=$1 FOR UPDATE',[regionId]);
  if(head.rows[0]?.draft_revision_id!==input.expectedDraftRevisionId||(head.rows[0]?.published_revision_id||null)!==input.expectedPublishedRevisionId)throw new RegionMapConflict('Revision đã thay đổi; tải lại và kiểm tra trước khi xuất bản.');
  const versions=await client.query('SELECT * FROM game_region_map_versions WHERE revision_id=$1 AND region_id=$2 AND grade_level=1',[input.expectedDraftRevisionId,regionId]);
  const row=versions.rows[0];if(!row)throw new RegionMapNotFound('Không tìm thấy revision bản nháp.');
  const draft:RegionMapRevision={revisionId:row.revision_id,regionId,gradeLevel:1,config:validateRegionMap(row.config),createdAt:new Date(row.created_at).toISOString()};
  const rows=await client.query(`WITH ${ORDERED_PLACEMENTS_CTE}
    SELECT p.placement_id AS "placementId",b.blueprint_id AS "levelId",v.version_id AS "contentVersionId",p.display_order AS "order",v.name_vi AS "nameVi",b.lifecycle_status AS status,p.is_boss AS "isBoss",p.prerequisite_placement_id AS "prerequisiteId",b.mechanic_type AS "mechanicType",v.gameplay_payload AS "gameplayData",v.question_prompt_vi AS "questionPromptVi",b.region_id AS "worldId"
    FROM ordered_placements p JOIN game_blueprints b ON b.blueprint_id=p.blueprint_id JOIN game_blueprint_versions v ON v.version_id=b.active_version_id WHERE p.region_id=$1 AND v.grade_level=1 ORDER BY p.display_order FOR SHARE OF b,v`,[regionId]);
  const readiness=inspectMapPublication(draft,rows.rows,region.rows[0].is_active,head.rows[0]?.published_revision_id||null);
  if(readiness.catalogFingerprint!==input.expectedCatalogFingerprint)throw new RegionMapConflict('Placements/game revision đã thay đổi; kiểm lại preview trước khi xuất bản.');
  if(!readiness.ready)throw new MapPublicationBlocked(readiness.reasons);
  await client.query('UPDATE game_region_map_heads SET published_revision_id=$2 WHERE region_id=$1',[regionId,draft.revisionId]);
  await client.query('COMMIT');return {mapRevisionId:draft.revisionId,catalogFingerprint:readiness.catalogFingerprint};
 }catch(error){await client.query('ROLLBACK');if((error as {code?:string}).code==='40001')throw new RegionMapConflict('Nội dung đổi trong lúc xuất bản. Tải lại và kiểm tra preview.');throw error;}finally{client.release();}
}
