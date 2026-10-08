import {cityDefault} from '../../../../packages/shared-types/src/shape-city-games';
import {phase3Default} from '../../../../packages/shared-types/src/phase3-games';
import {defaultSolidCategories} from '../../../../packages/shared-types/src/count-category';
import {defaultComposite} from '../../../../packages/shared-types/src/composite-shapes';
import {defaultLife} from '../../../../packages/shared-types/src/count-life-shapes';
import {compileContent} from '../../../../packages/shared-types/src/content-runtime';
import {builderPayload,templateBuilderValues} from './game-builder';
/** Admin authoring proposal only. Never imported by the game catalog, public API or offline fallback. */
export const SHAPE_CITY_DRAFT_SET='shape-city-approved-2026-10-07';
export function shapeCityDraftSet(){
 const rows:[string,string,string,string,Record<string,any>,number][]=[
 ['HK01','Biển báo cổng thành','city-gate','puzzle_gate',builderPayload('city-gate',templateBuilderValues('city-gate')),1],
 ['HK02','Cửa sổ nhà bánh — Robot soi lỗi','SC01','task_variant',cityDefault('SC01'),1],
 ['HK03','Bưu điện phân hình','CPost','task_variant',cityDefault('CPost'),1],
 ['HK04','Chiếc xe từ các hình','SC02','task_variant',cityDefault('SC02'),2],
 ['HK05','Kệ đồ trên và dưới','CShelf','task_variant',cityDefault('CShelf'),1],
 ['HK06','Chuyến tàu trước và sau','CTrain','task_variant',cityDefault('CTrain'),1],
 ['HK07','Hai bên đài phun nước','CFountain','task_variant',cityDefault('CFountain'),1],
 ['HK08','Quà vuông của robot','CGift','task_variant',cityDefault('CGift'),1],
 ['HK09','Chở gạch xây phố','SC03','task_variant',cityDefault('SC03'),2],
 ['HK10','Kiểm kê kho đồ chơi','categories','count_by_category',defaultSolidCategories() as unknown as Record<string,any>,2],
 ['HK11','Bức tranh khu phố','composite','count_composite',{...defaultComposite(),family:'city-house',targetShapes:['triangle'],markingMode:'trace'},2],
 ['HK12','Trạm phát thanh','CRadio','task_variant',cityDefault('CRadio'),1],
 ['HK13','Cửa hàng đồ vật cùng hình','life-shapes','count_life_shapes',{...defaultLife(),shopVersion:1,targetShapes:['circle'],practiceRange:{min:4,max:8}},2],
 ['HK14','Ghép khối với đồ thật','CMatch','task_variant',cityDefault('CMatch'),2],
 ['HK15','Giao hàng theo mốc','SC04','task_variant',cityDefault('SC04'),2],
 ['HK16','Sân khấu','CStage','task_variant',cityDefault('CStage'),2],
 ['HK17','Xưởng xây mô hình','SC05','task_variant',cityDefault('SC05'),3],
 ['HK18','Cánh cửa cuối phố','city-missing','puzzle_gate',builderPayload('city-missing',templateBuilderValues('city-missing')),2],
 ['HK19','Robot khai trương','B10','review_manifest',{...phase3Default('B10'),bossSelection:'published_region',bossRegionId:'shape_city',bossActorAssetId:'boss_geometry_robot'},3],
 ];
 return rows.map(([stationCode,name,templateId,mechanicType,payload,cognitiveLevel])=>{
  const compiled=compileContent('draft-'+stationCode,mechanicType,payload,'',name);
  return {stationCode,templateId,nameVi:name,regionId:'shape_city',gradeLevel:1,mechanicType,cognitiveLevel,questionPromptVi:compiled.blueprint.questionPromptVi,gameplayData:{...compiled.blueprint.gameplayData,authoringSet:SHAPE_CITY_DRAFT_SET,stationCode},isBoss:stationCode==='HK19',topicNumber:0,targetSkillId:'unmapped',publishImmediately:false};
 });
}
