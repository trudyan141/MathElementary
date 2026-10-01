import type { ChildProfile } from './index';
export const CLOSET_ITEMS=[
 {id:'hat_straw_01',assetId:'hat_straw',name:'Nón thám hiểm',slot:'head',currency:'acorns',price:30},
 {id:'backpack_dino_01',assetId:'backpack_dino',name:'Balo Dino',slot:'back',currency:'acorns',price:60},
 {id:'wings_angel_01',assetId:'angel_wings',name:'Cánh thiên thần',slot:'back',currency:'stars',price:6},
 {id:'headband_cat_01',assetId:'cat_headband',name:'Bờm tai mèo',slot:'head',currency:'stars',price:3},
] as const;
export function buyCosmetic(profile:ChildProfile,id:string):ChildProfile|undefined{
 const item=CLOSET_ITEMS.find(item=>item.id===id);if(!item)return;
 if(profile.inventory.includes(id))return profile;
 const balance=item.currency==='acorns'?'totalAcorns':'totalStars';if(!Number.isInteger(profile[balance])||profile[balance]<item.price)return;
 return {...profile,[balance]:profile[balance]-item.price,inventory:[...profile.inventory,id],updatedAt:new Date().toISOString()};
}
export function equipCosmetic(profile:ChildProfile,id:string):ChildProfile|undefined{
 const item=CLOSET_ITEMS.find(item=>item.id===id);if(!item||!profile.inventory.includes(id))return;
 const equipped=(profile.equippedItems||[]).filter(old=>CLOSET_ITEMS.find(item=>item.id===old)?.slot!==item.slot);
 return {...profile,equippedItems:[...equipped,id],updatedAt:new Date().toISOString()};
}
// Explicit desired state: retrying an offline request must never toggle it back on.
export function unequipCosmetic(profile:ChildProfile,id:string):ChildProfile|undefined{
 const item=CLOSET_ITEMS.find(item=>item.id===id);if(!item||!profile.inventory.includes(id))return;
 return {...profile,equippedItems:(profile.equippedItems||[]).filter(old=>old!==id),updatedAt:new Date().toISOString()};
}
