import {EXTREME_OBJECTS} from './select-extreme';
export const CATEGORY_SCREEN_ID='03P';
export const SOLID_CATEGORY_ASSETS=[{assetId:'phase3_cube',nameVi:'khối lập phương'},{assetId:'phase3_cuboid',nameVi:'khối hộp chữ nhật'}] as const;
export const CATEGORY_ASSETS=EXTREME_OBJECTS;
export function categoryAssets(d:{solidInventoryVersion?:number}){return d.solidInventoryVersion===1?SOLID_CATEGORY_ASSETS:CATEGORY_ASSETS;}
export type CategoryGroup={groupId:string;assetId:string;count:number;options:number[];range:{min:number;max:number}};
export type CategoryData={groups:CategoryGroup[];layout:'grouped'|'mixed';layoutSeed:number;solidInventoryVersion?:1};
export type CategoryObject={objectId:string;groupId:string;assetId:string};
export function countOptions(count:number){return count===0?[0,1,2]:count===10?[8,9,10]:[count-1,count,count+1];}
export const defaultCategories=():CategoryData=>({groups:[{groupId:'group_apple',assetId:'tree_apple',count:3,options:[2,3,4],range:{min:0,max:10}},{groupId:'group_carrot',assetId:'carrot',count:2,options:[1,2,3],range:{min:0,max:10}}],layout:'mixed',layoutSeed:1});
export const defaultSolidCategories=():CategoryData=>({solidInventoryVersion:1,groups:[{groupId:'group_cube',assetId:'phase3_cube',count:3,options:[2,3,4],range:{min:1,max:4}},{groupId:'group_cuboid',assetId:'phase3_cuboid',count:2,options:[1,2,3],range:{min:1,max:4}}],layout:'mixed',layoutSeed:1});
const integer=(v:unknown,max=10)=>typeof v==='number'&&Number.isInteger(v)&&v>=0&&v<=max;
export function validateCategories(payload:unknown):CategoryData{
 const d=payload as CategoryData;
 if(!d||typeof d!=='object'||Array.isArray(d)||!['grouped','mixed'].includes(d.layout)||!integer(d.layoutSeed,0xffffffff))throw Error('Chọn bố cục và seed hợp lệ cho giỏ quà.');
 if(!Array.isArray(d.groups)||d.groups.length<2||d.groups.length>3)throw Error('Giỏ quà cần từ hai đến ba loại đồ vật.');
 if(d.solidInventoryVersion!==undefined&&d.solidInventoryVersion!==1)throw Error('Phiên bản kho khối không hợp lệ.');
 if(d.solidInventoryVersion===1&&(d.groups.length!==2||d.groups.reduce((n,g)=>n+g.count,0)>8||d.groups.reduce((n,g)=>n+g.range.max,0)>8))throw Error('Kho khối cần hai loại, tối đa tám vật cả khi chơi lại.');
 const ids=new Set<string>(),assets=new Set<string>();
 const groups=d.groups.map(g=>{
  if(!g||!/^group_[a-zA-Z0-9_-]{1,40}$/.test(g.groupId)||ids.has(g.groupId))throw Error('Mỗi nhóm cần ID hợp lệ và duy nhất.');ids.add(g.groupId);
  if(!categoryAssets(d).some(a=>a.assetId===g.assetId)||assets.has(g.assetId))throw Error('Chọn loại vật canonical khác nhau cho từng nhóm; chưa hỗ trợ bánh/thìa hoặc asset tùy ý.');assets.add(g.assetId);
  if(!g.range||!integer(g.range.min)||!integer(g.range.max)||g.range.min>=g.range.max||!integer(g.count)||g.count<g.range.min||g.count>g.range.max)throw Error('Số lượng phải nằm trong miền gồm ít nhất hai số nguyên từ 0 đến 10.');
  if(!Array.isArray(g.options)||g.options.length!==3||new Set(g.options).size!==3||g.options.some(n=>!integer(n))||!g.options.includes(g.count))throw Error('Mỗi nhóm cần ba phương án khác nhau từ 0 đến 10 và có số lượng đúng.');
  return {groupId:g.groupId,assetId:g.assetId,count:g.count,options:[...g.options],range:{min:g.range.min,max:g.range.max}};
 });return {groups,layout:d.layout,layoutSeed:d.layoutSeed,...(d.solidInventoryVersion===1?{solidInventoryVersion:1 as const}:{})};
}
export function categoryPrompt(data:CategoryData,groupId?:string){
 const groups=groupId?data.groups.filter(g=>g.groupId===groupId):data.groups;
 return groupId?`Có mấy ${categoryAssets(data).find(a=>a.assetId===groups[0].assetId)!.nameVi}? Con chọn số nhé.`:'Con đếm từng loại trong rổ rồi chọn số nhé.';
}
export function categoryQuestions(id:string,data:CategoryData){return data.groups.map(g=>({id:id+':group:'+g.groupId,expected:g.count,options:g.options,groupId:g.groupId,prompt:categoryPrompt(data,g.groupId)}));}
export function categoryObjects(data:CategoryData):CategoryObject[]{
 const objects=data.groups.flatMap(g=>Array.from({length:g.count},(_,i)=>({objectId:g.groupId+':object:'+i,groupId:g.groupId,assetId:g.assetId})));
 if(data.layout==='mixed'){let state=data.layoutSeed>>>0;for(let i=objects.length-1;i>0;i--){state=(Math.imul(state,1664525)+1013904223)>>>0;const j=Math.floor(state/4294967296*(i+1));[objects[i],objects[j]]=[objects[j],objects[i]];}}
 return objects;
}
export function randomCategories(data:CategoryData,int:(min:number,max:number)=>number):CategoryData{
 const d=validateCategories(data),groups=d.groups.map(g=>({...g,count:int(g.range.min,g.range.max)}));
 if(groups.every((g,i)=>g.count===d.groups[i].count)){const g=groups[0];g.count=g.count===g.range.max?g.range.min:g.count+1;}
 const assets=categoryAssets(d).map(a=>a.assetId);for(let i=assets.length-1;i>0;i--){const j=int(0,i);[assets[i],assets[j]]=[assets[j],assets[i]];}
 groups.forEach((g,index)=>{g.assetId=assets[index];g.options=countOptions(g.count);for(let i=2;i>0;i--){const j=int(0,i);[g.options[i],g.options[j]]=[g.options[j],g.options[i]];}});
 return {...d,groups,layoutSeed:int(0,0xffffffff)};
}
