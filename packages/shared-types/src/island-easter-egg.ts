import type { ChildProfile } from './index';

export interface IslandEasterEggState {
  unlockedRegionIds: string[];
  /** Undefined allows discovery; an explicit parent OFF blocks all later taps. */
  parentOverride?: boolean;
  revision: number;
  tapWindows?: Record<string, { id: string; at: number }[]>;
}
export const ISLAND_UNLOCK_WINDOW_MS = 60_000;
export const ISLAND_UNLOCK_TAPS = 5;
export const islandUnlockRevealKey = (childId: string, regionId: string) => `math_island_easter_reveal_pending:${childId}:${regionId}`;
export function hasIslandEasterEggAccess(profile: ChildProfile, regionId: string): boolean {
  return profile.islandEasterEgg?.parentOverride !== false &&
    !!profile.islandEasterEgg?.unlockedRegionIds.includes(regionId);
}
export function hasAnyEarlyIslandAccess(profile: ChildProfile): boolean {
  return profile.isFastTrackEnabled || (profile.islandEasterEgg?.parentOverride !== false &&
    !!profile.islandEasterEgg?.unlockedRegionIds.length);
}
/** Parent policy versions win over delayed tap, sync and roster responses. */
export function mergeIslandAccess(local: ChildProfile, remote: ChildProfile): ChildProfile {
  if (local.childId !== remote.childId || local.parentId !== remote.parentId ||
      (remote.islandEasterEgg?.revision || 0) < (local.islandEasterEgg?.revision || 0)) return local;
  return { ...local, isFastTrackEnabled: remote.isFastTrackEnabled, islandEasterEgg: remote.islandEasterEgg };
}
export function setParentFastTrack(profile: ChildProfile, enabled: boolean): ChildProfile {
  return { ...profile, isFastTrackEnabled: enabled, islandEasterEgg: {
    parentOverride: enabled, unlockedRegionIds: [], revision: (profile.islandEasterEgg?.revision || 0) + 1,
  } };
}
/** Caller must verify the target is a currently released/published island first. */
export function recordIslandUnlockTap(profile: ChildProfile, regionId: string, tapId: string, now: number) {
  if (profile.islandEasterEgg?.parentOverride === false) return { profile, count: 0, unlocked: false, blocked: true };
  if (profile.isFastTrackEnabled || hasIslandEasterEggAccess(profile, regionId)) return { profile, count: 0, unlocked: false, blocked: false };
  const windows: NonNullable<IslandEasterEggState['tapWindows']> = {};
  for (const [region, taps] of Object.entries(profile.islandEasterEgg?.tapWindows || {})) {
    const fresh = taps.filter(tap => tap.at <= now && now - tap.at <= ISLAND_UNLOCK_WINDOW_MS);
    if (fresh.length) windows[region] = fresh;
  }
  const taps = windows[regionId] || [];
  if (taps.some(tap => tap.id === tapId)) return { profile, count: taps.length, unlocked: false, blocked: false };
  windows[regionId] = [...taps, { id: tapId, at: now }];
  const count = windows[regionId].length;
  const unlocked = count >= ISLAND_UNLOCK_TAPS;
  const unlockedRegionIds = [...(profile.islandEasterEgg?.unlockedRegionIds || [])];
  if (unlocked) { unlockedRegionIds.push(regionId); delete windows[regionId]; }
  return { profile: { ...profile, islandEasterEgg: {
    ...profile.islandEasterEgg, unlockedRegionIds, tapWindows: windows,
    revision: (profile.islandEasterEgg?.revision || 0) + 1,
  } }, count, unlocked, blocked: false };
}
