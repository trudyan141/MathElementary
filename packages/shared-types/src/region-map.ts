/** Admin owns authored map data. These settings never define a game catalog. */
export const MAP_REGION_IDS = ['number_forest', 'addition_village', 'subtraction_river', 'shape_city', 'measurement_mountain', 'time_castle'] as const;
export type MapRegionId = typeof MAP_REGION_IDS[number];
/** Regions served through the immutable Admin map/snapshot pipeline. */
export const AUTHORED_MAP_REGIONS = ['subtraction_river', 'shape_city', 'measurement_mountain', 'time_castle'] as const;
export type AuthoredMapRegionId = typeof AUTHORED_MAP_REGIONS[number];
export function isAuthoredMapRegion(value: unknown): value is AuthoredMapRegionId {
  return (AUTHORED_MAP_REGIONS as readonly unknown[]).includes(value);
}
/** Review/draft capability can precede the playable snapshot pipeline. Never grants release. */
export const MAP_AUTHORING_REGIONS = [...AUTHORED_MAP_REGIONS] as const;
export type MapAuthoringRegionId = typeof MAP_AUTHORING_REGIONS[number];
export function isMapAuthoringRegion(value: unknown): value is MapAuthoringRegionId {
  return (MAP_AUTHORING_REGIONS as readonly unknown[]).includes(value);
}
export const MAP_REGION_NAMES: Readonly<Record<MapRegionId, string>> = {
  number_forest: 'Rừng Số Học', addition_village: 'Làng Phép Cộng', subtraction_river: 'Sông Phép Trừ',
  shape_city: 'Thành Phố Hình Khối', measurement_mountain: 'Đỉnh Núi Đo Lường', time_castle: 'Lâu Đài Thời Gian',
};
/** Asset ground contracts, shared by publication and Canvas review. */
export const MAP_GROUND_BANDS: Readonly<Record<MapAuthoringRegionId, {top: number; bottom: number}>> = {
  subtraction_river: {top: .49, bottom: .78}, shape_city: {top: .49, bottom: .84},
  measurement_mountain: {top: .54, bottom: .84}, time_castle: {top:.55,bottom:.84},
};
export const MAP_PREDECESSORS: Readonly<Record<AuthoredMapRegionId, MapRegionId>> = {
  subtraction_river: 'addition_village', shape_city: 'subtraction_river', measurement_mountain: 'shape_city', time_castle:'measurement_mountain',
};
export interface RegionMapConfig {
  schemaVersion: 1;
  regionId: MapRegionId;
  gradeLevel: 1;
  backgroundAssetId: string;
  layout: {
    referenceHeight: 1080;
    firstX: number;
    spacingX: number;
    heightPattern: number[];
    tailBuffer: number;
    hopArc: number;
  };
}
export interface RegionMapRevision {
  revisionId: string;
  regionId: MapRegionId;
  gradeLevel: 1;
  config: RegionMapConfig;
  createdAt: string;
}
export interface MapPlacement {
  placementId: string;
  levelId: string;
  contentVersionId: string;
  order: number;
  nameVi: string;
  status: string;
  isBoss: boolean;
}
const record = (value: unknown): value is Record<string, unknown> => Boolean(value) && typeof value === 'object' && !Array.isArray(value);
export function isMapRegionId(value: unknown): value is MapRegionId {
  return typeof value === 'string' && (MAP_REGION_IDS as readonly string[]).includes(value);
}
/** Reject unexpected keys, non-finite values and unsafe path geometry at authoring boundaries. */
export function validateRegionMap(value: unknown): RegionMapConfig {
  if (!record(value) || Object.keys(value).some(key => !['schemaVersion', 'regionId', 'gradeLevel', 'backgroundAssetId', 'layout'].includes(key))) throw new Error('Cấu hình bản đồ không hợp lệ.');
  if (value.schemaVersion !== 1 || value.gradeLevel !== 1 || !isMapRegionId(value.regionId)) throw new Error('Chọn một vùng Lớp 1 hợp lệ.');
  if (typeof value.backgroundAssetId !== 'string' || !/^[a-z][a-z0-9_-]{2,95}$/.test(value.backgroundAssetId)) throw new Error('Chọn mã background canonical hợp lệ; không dùng URL hoặc đường dẫn file.');
  const l = value.layout;
  if (!record(l) || Object.keys(l).some(key => !['referenceHeight', 'firstX', 'spacingX', 'heightPattern', 'tailBuffer', 'hopArc'].includes(key)) || l.referenceHeight !== 1080) throw new Error('Cấu hình đường đi phải dùng hệ tọa độ cao 1080.');
  function integer(key: string, min: number, max: number): number {
    const n = (l as Record<string, unknown>)[key];
    if (typeof n !== 'number' || !Number.isInteger(n) || n < min || n > max) throw new Error(`${key} phải là số nguyên từ ${min} đến ${max}.`);
    return n;
  }
  if (!Array.isArray(l.heightPattern) || !l.heightPattern.length || l.heightPattern.length > 32 || l.heightPattern.some(y => !Number.isInteger(y) || y < 320 || y > 820)) throw new Error('Nhịp cao độ cần 1–32 giá trị trong khoảng 320–820 để chừa chỗ bảng tên và điều khiển.');
  if (l.heightPattern.some((y, i, a) => Math.abs(y - a[(i + 1) % a.length]) > 180)) throw new Error('Hai cao độ liên tiếp, kể cả mép lặp, không được chênh quá 180px.');
  return {schemaVersion: 1, regionId: value.regionId, gradeLevel: 1, backgroundAssetId: value.backgroundAssetId, layout: {
    referenceHeight: 1080, firstX: integer('firstX', 240, 600), spacingX: integer('spacingX', 260, 440),
    heightPattern: [...l.heightPattern] as number[], tailBuffer: integer('tailBuffer', 260, 600), hopArc: integer('hopArc', 20, 100),
  }};
}
/** A starting authoring form only; it must be saved/reviewed in Admin, never played as fallback. */
export function newRiverMapDraft(): RegionMapConfig {
  return {schemaVersion: 1, regionId: 'subtraction_river', gradeLevel: 1, backgroundAssetId: 'subtraction_river_path_tile_v5',
    layout: {referenceHeight: 1080, firstX: 280, spacingX: 300, heightPattern: [600, 710, 610, 720, 620, 710], tailBuffer: 320, hopArc: 46}};
}
export function authoredMapPoints(config: RegionMapConfig, placements: readonly MapPlacement[], height: number) {
  if (!Number.isFinite(height) || height <= 0) return [];
  const {layout} = config;
  return [...placements].sort((a, b) => a.order - b.order).map((p, i) => ({...p,
    x: layout.firstX + i * layout.spacingX, y: layout.heightPattern[i % layout.heightPattern.length] * height / layout.referenceHeight}));
}

/** Playable extent comes from stations, never the tile width or recycled panel count. */
export function mapPathExtent(points:readonly {x:number}[],tailBuffer:number=280):number {
  if(!points.length)return 0;
  let lastX=0;
  for(const point of points)lastX=Math.max(lastX,point.x);
  return Math.max(560,lastX+tailBuffer);
}
/** Scroll is a positive offset shared by review and gameplay (game container uses its negation). */
export function mapPathScrollLimit(points:readonly {x:number}[],viewportWidth:number,tailBuffer:number=280):number {
  return Math.max(0,mapPathExtent(points,tailBuffer)-viewportWidth);
}

/** Asset registry metadata only, never authored placements or a fallback map/catalog. */
export const RIVER_MAP_ASSETS:Readonly<Record<string,{path:string;nativeSeamReady:boolean;repeatApproved?:boolean}>>={
  time_castle_path_tile_v1:{path:'assets/shared/backgrounds/time-castle/time-castle-path-tile-v1.png',nativeSeamReady:false,repeatApproved:true},
  measurement_mountain_path_tile_v2:{path:'assets/shared/backgrounds/measurement-mountain/measurement-mountain-path-tile-v2.png',nativeSeamReady:true},
  shape_city_path_tile_v2:{path:'assets/shared/backgrounds/shape-city/shape-city-path-tile-v2.png',nativeSeamReady:false,repeatApproved:true},
  subtraction_river_path_tile_v1:{path:'assets/phase-03/subtraction-river-path-tile-v1.png',nativeSeamReady:false},
  subtraction_river_path_tile_v2:{path:'assets/phase-03/subtraction-river-path-tile-v2.png',nativeSeamReady:false},
  subtraction_river_path_tile_v3:{path:'assets/phase-03/subtraction-river-path-tile-v3.png',nativeSeamReady:false},
  subtraction_river_path_tile_v4:{path:'assets/phase-03/subtraction-river-path-tile-v4.png',nativeSeamReady:false},
  subtraction_river_path_tile_v5:{path:'assets/phase-03/subtraction-river-path-tile-v5.png',nativeSeamReady:true},
};
/** Exact seam evidence and explicit acceptance of visible repeat are separate facts. */
export function isMapBackgroundReady(assetId:string):boolean {
  const asset=RIVER_MAP_ASSETS[assetId];
  return !!asset && (asset.nativeSeamReady || asset.repeatApproved===true);
}


/** Canonical backgrounds for Admin review. Candidate assets do not authorize publication. */
export const MAP_PREVIEW_ASSETS:Readonly<Record<string,{path:string}>>={...RIVER_MAP_ASSETS,
 'measurement_mountain_path_tile_v1':{path:'assets/shared/backgrounds/measurement-mountain/measurement-mountain-path-tile-v1.png'},
 '02_forest_path_panoramic_bg':{path:'assets/phase1/backgrounds/02/forest-path-panoramic.webp'},
 'addition_village_path_tile_v1':{path:'assets/phase-03/addition-village-path-tile.png'},
 'shape_city_path_tile_v1':{path:'assets/shared/backgrounds/shape-city/shape-city-path-tile-v1.png'}
};
