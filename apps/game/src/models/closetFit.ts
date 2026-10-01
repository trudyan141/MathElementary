import manifest from '../../public/assets/shared/asset-manifest.json';
import { CLOSET_ITEMS } from '../../../../packages/shared-types/src/closet';

export const CLOSET_ANGLES = ['front', 'right', 'back', 'left'] as const;
export type ClosetAngle = typeof CLOSET_ANGLES[number];
type Point = { x: number; y: number };
type Frame = Point & { width: number; height: number };
type Socket = Point & { width: number };
type Attachment = { frame: string; origin: Point; widthRatio: number; layer: 'behind' | 'front' };
type FitOverride = Partial<Attachment> & { assetId?: string; socket?: Socket };
type Asset = {
 frames?: Record<string, Frame>;
 closetFit?: {
  angles: Record<ClosetAngle, Record<'head' | 'back', Socket>>;
  items?: Record<string, Partial<Record<ClosetAngle, FitOverride>>>;
  headgearTexture?: string;
 };
 attachment?: { angles: Record<ClosetAngle, Attachment> };
};
const assets = Object.assign({}, ...Object.values(manifest.families).map(f => f.assets)) as Record<string, Asset>;

/** One shared coordinate space for the hero and its items. No generic hero fallback. */
export function cosmeticPlacement(heroId: string, angle: ClosetAngle, itemId: string, heroHeight: number, heroTexture = heroId + '_closet_turn') {
 const item = CLOSET_ITEMS.find(i => i.id === itemId);
 const hero = assets[heroTexture];
 const heroFrame = hero?.frames?.[angle];
 const override = hero?.closetFit?.items?.[itemId]?.[angle];
 const socket = override?.socket || (item && hero?.closetFit?.angles[angle]?.[item.slot]);
 const base = item && assets[item.assetId]?.attachment?.angles[angle];
 const attachment = base && { ...base, ...override };
 const assetId = override?.assetId || item?.assetId;
 const frame = assetId && attachment && assets[assetId]?.frames?.[attachment.frame];
 if (!item || !heroFrame || !socket || !attachment || !frame) return undefined;
 const scale = heroHeight / heroFrame.height;
 const width = socket.width * heroFrame.width * scale * attachment.widthRatio;
 return {
  assetId: assetId!, frame: attachment.frame, layer: attachment.layer, origin: attachment.origin,
  x: (socket.x - .5) * heroFrame.width * scale, y: (socket.y - 1) * heroHeight,
  width, height: width * frame.height / frame.width,
 };
}

/** Include per-identity art variants on cold load when a new hero is introduced. */
export function closetAssetKeys(heroId: string) {
 const headgear = assets[heroId + '_closet_turn']?.closetFit?.headgearTexture;
 return [...new Set([heroId + '_closet_turn', ...(headgear ? [headgear] : []), ...CLOSET_ANGLES.flatMap(angle =>
  CLOSET_ITEMS.flatMap(item => [cosmeticPlacement(heroId, angle, item.id, 450)?.assetId,
   headgear ? cosmeticPlacement(heroId, angle, item.id, 450, headgear)?.assetId : undefined
  ]).filter((key): key is string => !!key)
 )])];
}

export function closetHeroTexture(heroId: string, equipped: readonly string[]) {
 const base = heroId + '_closet_turn';
 const wearingHeadgear = equipped.some(id => CLOSET_ITEMS.find(item => item.id === id)?.slot === 'head');
 return (wearingHeadgear && assets[base]?.closetFit?.headgearTexture) || base;
}

export function previewEquipment(equipped: readonly string[], itemId: string, preview: boolean) {
 if (!preview) return [...equipped];
 const item = CLOSET_ITEMS.find(i => i.id === itemId);
 if (!item) return [...equipped];
 return [...equipped.filter(id => CLOSET_ITEMS.find(i => i.id === id)?.slot !== item.slot), itemId];
}
