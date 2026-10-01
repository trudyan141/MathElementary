import {practiceBlueprint,type PracticeDescriptor} from '../../../../packages/shared-types/src/practice';
import seed from '../../../../docs/seed-levels-phase1.json';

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
export const FOREST_CATALOG: PathCatalogEntry[] = seed.levels.map(level => ({
  levelId: level.levelId, order: level.order, nameVi: level.nameVi,
  isBoss: bossMetadata[level.levelId] === true,
}));
const HEIGHT_PATTERN = [780, 700, 790, 680, 590, 670, 570, 660, 560, 490];
export function layoutPath(catalog: readonly PathCatalogEntry[], height: number): LevelStepData[] {
  return [...catalog].sort((a, b) => a.order - b.order).map((level, index) => ({
    ...level, x: index === 0 ? 260 : 240 + index * 260,
    y: HEIGHT_PATTERN[index % HEIGHT_PATTERN.length] * height / 1080,
  }));
}
export function pathWidth(levels: readonly LevelStepData[]): number {
  return Math.max(560, ...levels.map(level => level.x + 280));
}
export function levelAccess(levels: readonly LevelStepData[], levelId: string,
  completed: readonly string[], fastTrack = false): LevelAccess {
  const index = levels.findIndex(level => level.levelId === levelId);
  if (index < 0) return 'locked';
  const done = new Set(completed);
  if (done.has(levelId)) return 'completed';
  return fastTrack || levels.slice(0, index).every(level => done.has(level.levelId)) ? 'available' : 'locked';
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
export function blueprintForLevel(levelId: string, practice?:PracticeDescriptor) {
  const blueprint = seed.levels.find(level => level.levelId === levelId);
  if (!blueprint) return undefined;
  const screens: Record<string, string> = { tap_count: '03', drag_drop: '03A', number_line: '03B', compare_balance: '03C', sort: '03D', puzzle_gate: '03F', boss_review: '03G' };
  return { blueprint: practice ? practiceBlueprint(levelId,practice) : blueprint, screenId: levelId === 'nf_009' ? '03E' : screens[blueprint.mechanicType] };
}
