import manifest from '../../public/assets/shared/asset-manifest.json';
import { CLOSET_ITEMS } from '../../../../packages/shared-types/src/closet';

export const CLOSET_ANGLES = ['front', 'right', 'back', 'left'] as const;
export type ClosetAngle = typeof CLOSET_ANGLES[number];
type Point = { x: number; y: number };
type Frame = Point & { width: number; height: number };
type Socket = Point & { width: number };
type Attachment = { frame: string; origin: Point; widthRatio: number; layer: 'behind' | 'front' };
type Asset = {
 frames?: Record<string, Frame>;
 closetFit?: { angles: Record<ClosetAngle, Record<'head' | 'back', Socket>> };
 attachment?: { angles: Record<ClosetAngle, Attachment> };
};
const assets = Object.assign({}, ...Object.values(manifest.families).map(f => f.assets)) as Record<string, Asset>;

/** One shared coordinate space for the hero and its items. No generic hero fallback. */
export function cosmeticPlacement(heroId: string, angle: ClosetAngle, itemId: string, heroHeight: number) {
 const item = CLOSET_ITEMS.find(i => i.id === itemId);
 const hero = assets[heroId + '_closet_turn'];
 const heroFrame = hero?.frames?.[angle];
 const socket = item && hero?.closetFit?.angles[angle]?.[item.slot];
 const attachment = item && assets[item.assetId]?.attachment?.angles[angle];
 const frame = item && attachment && assets[item.assetId]?.frames?.[attachment.frame];
 if (!item || !heroFrame || !socket || !attachment || !frame) return undefined;
 const scale = heroHeight / heroFrame.height;
 const width = socket.width * heroFrame.width * scale * attachment.widthRatio;
 return {
  assetId: item.assetId, frame: attachment.frame, layer: attachment.layer, origin: attachment.origin,
  x: (socket.x - .5) * heroFrame.width * scale, y: (socket.y - 1) * heroHeight,
  width, height: width * frame.height / frame.width,
 };
}

export function previewEquipment(equipped: readonly string[], itemId: string, preview: boolean) {
 if (!preview) return [...equipped];
 const item = CLOSET_ITEMS.find(i => i.id === itemId);
 if (!item) return [...equipped];
 return [...equipped.filter(id => CLOSET_ITEMS.find(i => i.id === id)?.slot !== item.slot), itemId];
}
