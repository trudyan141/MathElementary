import {newRiverMapDraft,validateRegionMap,type RegionMapConfig} from './region-map';
/** Rendering presets only; station content always comes from Admin. */
export const LEGACY_MAP_LAYOUTS={
 number_forest:{firstX:260,spacingX:260,heightPattern:[780,700,790,680,590,670,570,660,560,490],tailBuffer:280},
 addition_village:{firstX:270,spacingX:290,heightPattern:[680,620,710,580,670,590,460,580,470,360,690,580,700],tailBuffer:300}
};
export function mapReviewPreset(regionId:string):RegionMapConfig|null{
 if(regionId==='time_castle')return {schemaVersion:1,regionId,gradeLevel:1,backgroundAssetId:'time_castle_path_tile_v1',layout:{referenceHeight:1080,firstX:300,spacingX:320,heightPattern:[660,710,680,720,690,670],tailBuffer:320,hopArc:50}};
 if(regionId==='measurement_mountain')return {schemaVersion:1,regionId,gradeLevel:1,backgroundAssetId:'measurement_mountain_path_tile_v2',layout:{referenceHeight:1080,firstX:300,spacingX:320,heightPattern:[660,720,680,740,700,650,710,670],tailBuffer:320,hopArc:50}};
 if(regionId==='subtraction_river')return newRiverMapDraft();
 if(regionId==='shape_city')return {schemaVersion:1,regionId,gradeLevel:1,backgroundAssetId:'shape_city_path_tile_v2',layout:{referenceHeight:1080,firstX:300,spacingX:320,heightPattern:[620,710,650,760,680,620,730,650],tailBuffer:320,hopArc:50}};
 if(regionId!=='number_forest'&&regionId!=='addition_village')return null;
 return {schemaVersion:1,regionId,gradeLevel:1,backgroundAssetId:regionId==='number_forest'?'02_forest_path_panoramic_bg':'addition_village_path_tile_v1',layout:{referenceHeight:1080,...LEGACY_MAP_LAYOUTS[regionId],hopArc:46}};
}

/** Legacy layouts are review-only exact presets, not new authored map revisions. */
export function validateMapReviewConfig(value:unknown):RegionMapConfig{
 const region=(value as RegionMapConfig)?.regionId;
 if(region==='number_forest'||region==='addition_village'){
  const preset=mapReviewPreset(region)!;
  if(JSON.stringify(value)!==JSON.stringify(preset))throw Error('Review đảo hiện có phải dùng đúng cấu hình runtime chuẩn.');
  return preset;
 }
 return validateRegionMap(value);
}
