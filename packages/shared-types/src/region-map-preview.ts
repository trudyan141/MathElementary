import type {MapPlacement} from './region-map';
export const MAP_PREVIEW_PROGRESS=['start','middle','complete'] as const;
export type MapPreviewProgress=typeof MAP_PREVIEW_PROGRESS[number];
/** Admin simulation only; placement lifecycle never becomes child progress. */
export function mapPreviewStates(placements:readonly MapPlacement[],mode:MapPreviewProgress){
 const ordered=[...placements].sort((a,b)=>a.order-b.order);
 const published=ordered.filter(p=>p.status==='published');
 const index=mode==='start'?0:mode==='middle'?Math.floor(published.length/2):published.length-1;
 const currentId=published[index]?.placementId;
 const completed=new Set((mode==='complete'?published:published.slice(0,index)).map(p=>p.placementId));
 return ordered.map(p=>({...p,current:p.placementId===currentId,completed:p.status==='published'&&completed.has(p.placementId),locked:p.status!=='published'||(!completed.has(p.placementId)&&p.placementId!==currentId)}));
}
