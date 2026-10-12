import type {PrebuiltLevelBlueprint} from '@math-for-kids/shared-types';
import type {LevelResult} from './tapCount';

export const ISLAND_CELEBRATIONS: Record<string,{nameVi:string;bossAsset:string}> = {
  number_forest: {nameVi:'Rừng Số Học',bossAsset:'forest_spirit'},
  addition_village: {nameVi:'Làng Phép Cộng',bossAsset:'boss_addition_lion'},
  subtraction_river: {nameVi:'Dòng Sông Phép Trừ',bossAsset:'boss_subtraction_beaver'},
  shape_city: {nameVi:'Thành Phố Hình Khối',bossAsset:'boss_geometry_robot'},
  measurement_mountain: {nameVi:'Đỉnh Núi Đo Lường',bossAsset:'boss_measurement_yeti'},
  time_castle: {nameVi:'Lâu Đài Thời Gian',bossAsset:'boss_time_dragon'},
};
export type IslandCelebration = {regionId:string;nameVi:string;grade:number;bossAsset:string;clapAsset?:string;message:string;key:string};
/** Only completed published boss placements count; fast-track/login never contributes. */
export function completedKingdomRegions(completedLevels:readonly string[],catalogs:Record<string,readonly {levelId:string;worldId:string;gradeLevel?:number;isBoss?:boolean;status?:string}[]>){
 return Object.keys(ISLAND_CELEBRATIONS).filter(region=>(catalogs[region]||[]).some(level=>level.worldId===region&&level.gradeLevel===1&&level.isBoss&&level.status==='published'&&completedLevels.includes(level.levelId)));
}
const claimed=new Set<string>();
/** Boss identity comes from published placement/policy, not the gameplay renderer route. */
export function isIslandBossLevel(level:PrebuiltLevelBlueprint,placementBoss=false):boolean {
  return placementBoss||Boolean(level.campaignConfig?.boss)||level.mechanicType==='boss_review'||level.levelId==='nf_010';
}
/** A successful first final-boss clear, never a preview, practice-only run or ordinary station. */
export function islandCelebrationFor(result:LevelResult|undefined,level:PrebuiltLevelBlueprint|undefined,isBoss:boolean,childId:string,completedRegions:readonly string[]=[]):IslandCelebration|undefined {
  if(!result||!level||!isBoss||!result.firstCompletion||result.childId!==childId||result.remediationQuestId||
    result.practice&&!result.campaignReplay||result.correctCount!==result.totalQuestions||result.totalQuestions<1||result.incorrectQuestionIds?.length)return;
  const region=ISLAND_CELEBRATIONS[level.worldId];if(!region)return;
  const grade=Number.isInteger(level.gradeLevel)&&level.gradeLevel!>=1&&level.gradeLevel!<=12?level.gradeLevel!:1;
  const bossAsset=(level.mechanicType==='review_manifest'&&typeof level.gameplayData?.bossActorAssetId==='string'?level.gameplayData.bossActorAssetId:undefined)||level.campaignConfig?.boss?.actorAssetId||region.bossAsset;
  const clapAsset=bossAsset==='forest_spirit'?'forest_spirit_clap':bossAsset==='boss_addition_lion'?'boss_addition_lion_clap':bossAsset==='boss_subtraction_beaver'?'boss_subtraction_beaver_clap':bossAsset==='boss_geometry_robot'?'boss_geometry_robot_clap':bossAsset==='boss_measurement_yeti'?'boss_measurement_yeti_clap':bossAsset==='boss_time_dragon'?'boss_time_dragon_clap':undefined;
  return {regionId:level.worldId,nameVi:region.nameVi,grade,bossAsset,clapAsset,
    message:grade===1&&Object.keys(ISLAND_CELEBRATIONS).every(id=>completedRegions.includes(id))?`Con đã chinh phục ${region.nameVi} và hoàn thành cả sáu hòn đảo của Vương Quốc Lớp 1! Hoan hô con!`:`Con đã chinh phục ${region.nameVi}! Cùng tiếp tục hành trình khám phá tất cả các hòn đảo của Vương Quốc Lớp ${grade} nhé!`,
    key:`math_island_celebration_v1:${encodeURIComponent(childId)}:${grade}:${level.worldId}`};
}
export function celebrationSeen(info:IslandCelebration):boolean {
  if(claimed.has(info.key))return true;
  try{return localStorage.getItem(info.key)==='shown';}catch{return false;}
}
/** Claim only once the modal is on screen. Resize reuses the active modal without re-claiming. */
export function claimCelebration(info:IslandCelebration):boolean {
  if(celebrationSeen(info))return false;
  claimed.add(info.key);try{localStorage.setItem(info.key,'shown');}catch{/* Completion history still excludes replay. */}
  return true;
}
