import {isMapRegionId,validateRegionMap,type MapRegionId,type RegionMapRevision} from './region-map';
export interface PublishedMapLevel {
 placementId:string;levelId:string;contentVersionId:string;worldId:string;order:number;nameVi:string;isBoss:boolean;status:'published';
 gradeLevel:1;version:number;mechanicType:string;questionPromptVi:string;gameplayData:Record<string,unknown>;
 campaignConfig:unknown;starThresholds:unknown;deterministicValidation:unknown;prerequisiteId:string|null;
}
export interface RegionMapSnapshot {
 schemaVersion:1;source:'database';regionId:MapRegionId;gradeLevel:1;released:boolean;
 map:RegionMapRevision|null;catalogRevisionId:string;levels:PublishedMapLevel[];
}
const object=(v:unknown):v is Record<string,unknown>=>!!v&&typeof v==='object'&&!Array.isArray(v);
/** Published API/durable snapshots must preserve Admin identity; no source catalog repair. */
export function validateRegionMapSnapshot(value:unknown,regionId:MapRegionId):RegionMapSnapshot{
 if(!object(value)||value.schemaVersion!==1||value.source!=='database'||value.regionId!==regionId||!isMapRegionId(value.regionId)||value.gradeLevel!==1||typeof value.released!=='boolean'||typeof value.catalogRevisionId!=='string'||!value.catalogRevisionId||!Array.isArray(value.levels))throw Error('Snapshot bản đồ Admin không hợp lệ.');
 if(!value.released){if(value.map!==null||value.levels.length)throw Error('Đảo chưa phát hành không được chứa tuyến chơi.');return value as unknown as RegionMapSnapshot;}
 if(!object(value.map)||typeof value.map.revisionId!=='string'||!value.map.revisionId||value.map.regionId!==regionId||value.map.gradeLevel!==1||typeof value.map.createdAt!=='string'||!Number.isFinite(Date.parse(value.map.createdAt)))throw Error('Thiếu revision bản đồ đã xuất bản.');
 const config=validateRegionMap(value.map.config);if(config.regionId!==regionId)throw Error('Revision bản đồ khác vùng.');
 const ids=new Set<string>(),orders=new Set<number>();let previous=0;
 if(value.levels.length>1000)throw Error('Snapshot có quá nhiều trạm.');
 for(const p of value.levels){
  if(!object(p)||typeof p.placementId!=='string'||!p.placementId||ids.has(p.placementId)||typeof p.levelId!=='string'||!p.levelId||typeof p.contentVersionId!=='string'||!p.contentVersionId||p.worldId!==regionId||p.status!=='published'||p.gradeLevel!==1||!Number.isInteger(p.version)||(p.version as number)<1||!Number.isInteger(p.order)||(p.order as number)<=previous||orders.has(p.order as number)||typeof p.nameVi!=='string'||typeof p.isBoss!=='boolean'||typeof p.mechanicType!=='string'||typeof p.questionPromptVi!=='string'||!object(p.gameplayData)||(p.prerequisiteId!==null&&typeof p.prerequisiteId!=='string'))throw Error('Placement/revision xuất bản không hợp lệ.');
  ids.add(p.placementId);orders.add(p.order as number);previous=p.order as number;
 }
 return value as unknown as RegionMapSnapshot;
}
