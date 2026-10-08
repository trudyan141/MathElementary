import {citySlots,type CityData} from '../../../../packages/shared-types/src/shape-city-games';
export type CityWork={placed:Set<string>;consumed:Set<string>;marked:Set<string>;pallet:string[];selected?:number};
export const newCityWork=():CityWork=>({placed:new Set(),consumed:new Set(),marked:new Set(),pallet:[]});
/** A physical piece can fill one compatible supported slot, including equal-looking duplicates. */
export function cityPieceFits(d:CityData,w:CityWork,pieceId:string,slotId:string){
 const pieces=citySlots(d),piece=pieces.find(s=>s.id===pieceId),slot=pieces.find(s=>s.id===slotId);
 return Boolean(piece&&slot&&!w.consumed.has(pieceId)&&!w.placed.has(slotId)&&piece.shape===slot.shape&&!slot.supports?.some(id=>!w.placed.has(id)));
}
export function placeCityPiece(d:CityData,w:CityWork,pieceId:string,slotId:string){
 if(!cityPieceFits(d,w,pieceId,slotId))return false;w.consumed.add(pieceId);w.placed.add(slotId);return true;
}
export function placeCityParcel(d:CityData,w:CityWork,index:number,bin:string){
 if(!Number.isInteger(index)||index<0||index>=d.parcels.length||w.placed.has(String(index))||d.parcels[index]!==bin)return false;
 w.placed.add(String(index));w.selected=undefined;return true;
}
