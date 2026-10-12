import {LEGACY_MAP_LAYOUTS} from '../../../../packages/shared-types/src/region-map-presets';
import {mapPathExtent,isAuthoredMapRegion,MAP_PREDECESSORS,type RegionMapConfig} from '../../../../packages/shared-types/src/region-map';
import {publishedGameplayPolicy} from '../../../../packages/shared-types/src/gameplay-policy';
import {PHASE3_SCREENS} from '../../../../packages/shared-types/src/phase3-games';
import {LIFE_SCREEN_ID} from '../../../../packages/shared-types/src/count-life-shapes';
import {CATEGORY_SCREEN_ID} from '../../../../packages/shared-types/src/count-category';
import {COMPOSITE_SCREEN_ID} from '../../../../packages/shared-types/src/composite-shapes';
import { pinnedBlueprint } from '../services/pinnedRuntime';
import {EXTREME_SCREEN_ID} from '../../../../packages/shared-types/src/select-extreme';
import {practiceBlueprint,type PracticeDescriptor} from '../../../../packages/shared-types/src/practice';
import seed from '../../../../docs/seed-levels-phase1.json';
import { ADDITION_CATALOG, ADDITION_LEVELS, additionBlueprintForVersion } from '../../../../packages/shared-types/src/addition-island';
import { gameApi } from '../services/api';
import { hasIslandEasterEggAccess } from '../../../../packages/shared-types/src/island-easter-egg';

export interface LevelStepData {
  levelId: string;
  order: number;
  nameVi: string;
  x: number;
  y: number;
  isBoss: boolean;
}
export type LevelAccess = 'completed' | 'available' | 'locked';
export interface PathCatalogEntry { levelId: string; order: number; nameVi: string; isBoss: boolean }
// Boss is explicit catalog metadata, never inferred from the final index.
const bossMetadata: Readonly<Record<string, boolean>> = { nf_010: true };
export const FOREST_CATALOG: PathCatalogEntry[] = seed.levels.filter(level => level.worldId === 'number_forest').map(level => ({
  levelId: level.levelId, order: level.order, nameVi: level.nameVi,
  isBoss: bossMetadata[level.levelId] === true,
}));
export const ADDITION_PATH_CATALOG: PathCatalogEntry[] = ADDITION_CATALOG;
export interface RegionPathConfig {
  firstX: number;
  spacingX: number;
  heightPattern: number[];
  tailBuffer?: number;
}

export const REGION_PATH_CONFIGS: Record<string, RegionPathConfig> = LEGACY_MAP_LAYOUTS;

export function layoutPath(catalog: readonly PathCatalogEntry[], height: number, regionId: string = 'number_forest', authored?:RegionMapConfig): LevelStepData[] {
  const config = authored?.regionId===regionId?authored.layout:REGION_PATH_CONFIGS[regionId];
  if(!config)return [];
  const pattern = config.heightPattern;
  return [...catalog].sort((a, b) => a.order - b.order).map((level, index) => ({
    ...level,
    x: index === 0 ? config.firstX : config.firstX + index * config.spacingX,
    y: pattern[index % pattern.length] * height / 1080,
  }));
}
export function pathWidth(levels: readonly LevelStepData[], regionId: string = 'number_forest', authored?:RegionMapConfig): number {
  const config = authored?.regionId===regionId?authored.layout:REGION_PATH_CONFIGS[regionId];
  if(!config)return 560;
  const tail = config.tailBuffer ?? 280;
  return mapPathExtent(levels,tail);
}
export function levelAccess(levels: readonly LevelStepData[], levelId: string,
  completed: readonly string[], fastTrack = false): LevelAccess {
  const index = levels.findIndex(level => level.levelId === levelId);
  if (index === 0) return completed.includes(levelId) ? 'completed' : 'available';
  if (index < 0) return 'locked';
  const done = new Set(completed);
  if (done.has(levelId)) return 'completed';
  return fastTrack || levels.slice(0, index).every(level => done.has(level.levelId)) ? 'available' : 'locked';
}
export function isLevelUnlocked(levelId: string, height = 1080): boolean {
  if (pinnedBlueprint()) return true;
  const profile = gameApi.getProfile();
  const additionLevel = /^av_\d{3}$/.test(levelId)&&Boolean(ADDITION_LEVELS.find(level=>level.levelId===levelId)||additionBlueprintForVersion(levelId));
  const world=blueprintForLevel(levelId)?.blueprint.worldId||activeRegion;
  if (!gameApi.isMapAvailable(world)) return false;
  if (world==='addition_village' && !profile.isFastTrackEnabled && !hasIslandEasterEggAccess(profile,'addition_village') && !(profile.islandEasterEgg?.parentOverride!==false&&profile.completedLevels.some(id=>/^av_\d{3}$/.test(id))) && !FOREST_CATALOG.every(level => profile.completedLevels.includes(level.levelId))) return false;
  if(isAuthoredMapRegion(world)){
    if(!profile.isFastTrackEnabled&&!hasIslandEasterEggAccess(profile,world)&&!gameApi.getCachedLearningCatalog(MAP_PREDECESSORS[world]).some(level=>level.isBoss&&profile.completedLevels.includes(level.levelId)))return false;
  }
  const catalog = getActiveCatalog(world);
  if(world!=='number_forest'&&!catalog.some(level=>level.levelId===levelId))return false;
  if(additionLevel&&!catalog.some(level=>level.levelId===levelId))return false;
  const levels = [...catalog].sort((a,b)=>a.order-b.order).map(level=>({...level,x:0,y:0}));
  return levelAccess(levels, levelId, profile.completedLevels, profile.isFastTrackEnabled) !== 'locked';
}
/** Resume belongs to the selected child, never to the previous scene's global region. */
export function resumeRegion(profile: { currentWorld?: string; currentLevel?: string }): string {
  // Repair older profiles whose world was not updated alongside their level.
  if (/^av_\d{3}$/.test(profile.currentLevel || '')) return 'addition_village';
  if (/^nf_\d{3}$/.test(profile.currentLevel || '')) return 'number_forest';
  return profile.currentWorld || 'number_forest';
}
export function resolveFocus(levels: readonly LevelStepData[], preferred: string, completed: readonly string[], fastTrack = false): LevelStepData | undefined {
  return levels.find(level => level.levelId === preferred && levelAccess(levels, preferred, completed, fastTrack) !== 'locked')
    || levels.find(level => levelAccess(levels, level.levelId, completed, fastTrack) === 'available') || levels[0];
}
export function scrollForNode(nodeX: number, screenWidth: number, contentWidth: number): number {
  return Math.max(Math.min(0, screenWidth - contentWidth), Math.min(0, screenWidth * .45 - nodeX));
}
export function hopPoint(start: { x: number; y: number }, end: { x: number; y: number }, progress: number, arc: number) {
  const t = Math.max(0, Math.min(1, progress));
  return { x: start.x + (end.x - start.x) * t, y: start.y + (end.y - start.y) * t - 4 * arc * t * (1 - t) };
}
const dynamicBlueprints = new Map<string, any>();
const bossBlueprintSnapshots = new Map<string, any>();
const publishedVersions = new Map<string, any>();
try{const saved=JSON.parse(localStorage.getItem('math_published_addition_versions')||'[]');if(Array.isArray(saved))for(const level of saved)if(['number_forest','addition_village','subtraction_river','shape_city','measurement_mountain','time_castle'].includes(level?.worldId)&&typeof level.contentVersionId==='string')publishedVersions.set(level.contentVersionId,level);}catch{}

let activeRegion='number_forest';
const regionCatalogs=new Map<string,PathCatalogEntry[]>();

export function setBossBlueprintSnapshots(levels:readonly any[]){for(const level of levels)if(level?.levelId)bossBlueprintSnapshots.set(level.levelId,level);}
export function clearBossBlueprintSnapshots(levels:readonly any[]){for(const level of levels)if(level?.levelId)bossBlueprintSnapshots.delete(level.levelId);}

export function setDynamicCatalog(catalog: PathCatalogEntry[], fullLevels?: any[],regionId=fullLevels?.[0]?.worldId||activeRegion) {
  activeRegion=regionId;regionCatalogs.set(regionId,catalog);
  if (fullLevels) {
    // Current catalog controls visibility; historical revisions live separately.
    for(const [id,level] of dynamicBlueprints)if(level.worldId===regionId)dynamicBlueprints.delete(id);
    for (const lvl of fullLevels) {
      const blueprint = {
        gradeLevel: lvl.gradeLevel,
        levelId: lvl.levelId,
        contentVersionId: lvl.contentVersionId,
        order: lvl.order,
        nameVi: lvl.nameVi,
        worldId: lvl.worldId || 'number_forest',
        mechanicType: lvl.mechanicType,
        cognitiveLevel: lvl.cognitiveLevel || 1,
        cognitiveLabelVi: lvl.cognitiveLabelVi || 'Nhận Biết Nhanh Nhạy',
        symbol: lvl.symbol || 'leaf',
        topic: lvl.topic || '',
        topicNumber: lvl.topicNumber || 1,
        targetSkillId: lvl.targetSkillId || 'unmapped',
        questionPromptVi: lvl.questionPromptVi || '',
        gameplayData: lvl.gameplayData || {},
        deterministicValidation: lvl.deterministicValidation || {},
        starThresholds: lvl.starThresholds || { threeStarTimeSec: 45, maxMistakesForThreeStars: 0 },
        campaignConfig:publishedGameplayPolicy(lvl.campaignConfig,Boolean(lvl.isBoss)),
        difficultyRank:lvl.difficultyRank||lvl.order
      };
      dynamicBlueprints.set(lvl.levelId, blueprint);
      if(!lvl.isBoss)gameApi.reconcileCampaignPolicy(lvl.levelId,blueprint.campaignConfig);
      if(lvl.contentVersionId)publishedVersions.set(lvl.contentVersionId,blueprint);
    }
    try{localStorage.setItem('math_published_addition_versions',JSON.stringify([...publishedVersions.values()].filter(level=>['number_forest','addition_village','subtraction_river','shape_city','measurement_mountain','time_castle'].includes(level.worldId))));}catch{}
  }
}

export function getActiveCatalog(regionId=activeRegion): PathCatalogEntry[] {return regionCatalogs.get(regionId)??(regionId==='number_forest'?FOREST_CATALOG:[]);}
export function catalogForRegion(regionId: string): PathCatalogEntry[] {
  return getActiveCatalog(regionId);
}

export function blueprintForLevel(levelId: string, practice?:PracticeDescriptor,contentVersionId?:string|null) {
  const runtime=pinnedBlueprint(levelId);if(runtime)return runtime;
  if(contentVersionId===undefined&&practice&&!practice.contentVersionId&&/^av_\d{3}$/.test(levelId)){
    const old=[...gameApi.getHistory()].filter(e=>e.levelId===levelId&&e.practice?.seed===practice.seed&&e.practice.version===practice.version).sort((a,b)=>b.timestamp-a.timestamp)[0];
    contentVersionId=old?old.contentVersionId??null:practice.version===1?null:'addition-illustrated-v2:'+levelId;
  }
  const explicitRevision=(/^av_\d{3}$/.test(levelId)||typeof contentVersionId==='string'||typeof practice?.contentVersionId==='string')&&(contentVersionId!==undefined||practice?.contentVersionId!==undefined);
  const version=contentVersionId!==undefined?contentVersionId:practice?.contentVersionId;
  const snapshot=bossBlueprintSnapshots.get(levelId),matchingSnapshot=!explicitRevision||snapshot?.contentVersionId===(version??undefined);
  const dynamic=explicitRevision?publishedVersions.get(version||''):dynamicBlueprints.get(levelId),matchingDynamic=explicitRevision&&dynamic?.levelId===levelId&&dynamic?.contentVersionId===version;
  const blueprint = (matchingSnapshot?snapshot:undefined) || (explicitRevision?(matchingDynamic?dynamic:/^av_\d{3}$/.test(levelId)?additionBlueprintForVersion(levelId,version??undefined):undefined):dynamicBlueprints.get(levelId) || (!/^av_\d{3}$/.test(levelId)?seed.levels.find(level => level.levelId === levelId):undefined));
  if (!blueprint) return undefined;
  const screens: Record<string, string> = { ...PHASE3_SCREENS,tap_count: '03', drag_drop: '03A', number_line: '03B', compare_balance: '03C', sort: '03D', puzzle_gate: '03F', boss_review: '03G',select_extreme:EXTREME_SCREEN_ID,count_composite:COMPOSITE_SCREEN_ID,count_by_category:CATEGORY_SCREEN_ID,count_life_shapes:LIFE_SCREEN_ID,match_groups:'03R',match_picture_sum:'03S' };
  const isStory=blueprint.mechanicType==='compare_balance'&&typeof blueprint.gameplayData?.bearPears==='number'&&typeof blueprint.gameplayData?.hedgehogPears==='number'&&typeof blueprint.gameplayData?.narrative==='string';
  if(!screens[blueprint.mechanicType])return undefined;
  const isBoss=levelId==='nf_010'||ADDITION_PATH_CATALOG.some(entry=>entry.levelId===levelId&&entry.isBoss)||getActiveCatalog().some(entry=>entry.levelId===levelId&&entry.isBoss);
  return { blueprint: practice ? practiceBlueprint(levelId,practice,blueprint) : blueprint, screenId: isBoss&&(blueprint.mechanicType!=='review_manifest'||blueprint.gameplayData.bossSelection==='published_region')?'BossRun':isStory ? '03E' :blueprint.mechanicType==='tap_count'&&blueprint.gameplayData.countVersion===2&&blueprint.gameplayData.countMode==='choose'?'03EPlus':screens[blueprint.mechanicType] };
}
