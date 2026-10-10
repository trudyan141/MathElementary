import type {MapPlacement} from './region-map';
export const MAP_PREVIEW_PROGRESS=['start','middle','complete'] as const;
export type MapPreviewProgress=typeof MAP_PREVIEW_PROGRESS[number];
/** Layout-only guide. Never persisted, compiled, scored or supplied to the client catalog. */
export function mapLayoutGuidePlacements():MapPlacement[]{
 return Array.from({length:15},(_,i)=>({placementId:`layout-guide-${i+1}`,levelId:`layout-guide-${i+1}`,contentVersionId:'layout-guide-not-content',order:i+1,nameVi:i===14?'Boss minh họa':`Trạm minh họa ${i+1}`,status:'published',isBoss:i===14}));
}
/** Admin simulation only; placement lifecycle never becomes child progress. */
export function mapPreviewStates(placements:readonly MapPlacement[],mode:MapPreviewProgress){
 const ordered=[...placements].sort((a,b)=>a.order-b.order);
 const published=ordered.filter(p=>p.status==='published');
 const index=mode==='start'?0:mode==='middle'?Math.floor(published.length/2):published.length-1;
 const currentId=published[index]?.placementId;
 const completed=new Set((mode==='complete'?published:published.slice(0,index)).map(p=>p.placementId));
 return ordered.map(p=>({...p,current:p.placementId===currentId,completed:p.status==='published'&&completed.has(p.placementId),locked:p.status!=='published'||(!completed.has(p.placementId)&&p.placementId!==currentId)}));
}
