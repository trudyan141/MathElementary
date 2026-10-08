import {countOptions} from './count-category';
export const LIFE_SCREEN_ID='03Q';
export const LIFE_SHAPES=['square','circle','rectangle','triangle'] as const;
export type LifeShape=typeof LIFE_SHAPES[number];
export const LIFE_NAMES:Record<LifeShape,string>={square:'hình vuông',circle:'hình tròn',rectangle:'hình chữ nhật',triangle:'hình tam giác'};
export const LIFE_ASSETS=[
 {assetId:'life_square_cookie',nameVi:'Bánh quy vuông',shapeClass:'square'},
 {assetId:'life_square_frame',nameVi:'Khung tranh vuông',shapeClass:'square'},
 {assetId:'life_round_button',nameVi:'Cúc áo tròn',shapeClass:'circle'},
 {assetId:'life_round_plate',nameVi:'Đĩa tròn',shapeClass:'circle'},
 {assetId:'shape_rectangle',nameVi:'Miếng ghép chữ nhật',shapeClass:'rectangle'},
 {assetId:'shape_triangle',nameVi:'Miếng ghép tam giác',shapeClass:'triangle'},
] as const;
export type LifeObject={objectId:string;assetId:string;shapeClass:LifeShape;rotation:number};
export type LifeData={objects:LifeObject[];targetShapes:LifeShape[];layoutSeed:number;practiceRange:{min:number;max:number};shopVersion?:1};
export function defaultLife():LifeData{return {objects:LIFE_ASSETS.map((a,i)=>({objectId:'object_'+(i+1),assetId:a.assetId,shapeClass:a.shapeClass,rotation:i===1?10:0})),targetShapes:['square','circle'],layoutSeed:1,practiceRange:{min:4,max:10}};}
export function validateLife(payload:unknown):LifeData{
 const d=payload as LifeData,int=(n:unknown,min:number,max:number)=>typeof n==='number'&&Number.isInteger(n)&&n>=min&&n<=max;
 if(!d||typeof d!=='object'||Array.isArray(d)||!int(d.layoutSeed,0,0xffffffff))throw Error('Seed bố cục không hợp lệ.');
 if(!Array.isArray(d.objects)||d.objects.length<4||d.objects.length>12)throw Error('Chọn từ 4 đến 12 đồ vật trên bàn.');
 if(!Array.isArray(d.targetShapes)||!d.targetShapes.length||d.targetShapes.length>4||new Set(d.targetShapes).size!==d.targetShapes.length||d.targetShapes.some(s=>!LIFE_SHAPES.includes(s)))throw Error('Chọn 1–4 loại hình khác nhau.');
 if(!d.practiceRange||!int(d.practiceRange.min,4,12)||!int(d.practiceRange.max,4,12)||d.practiceRange.min>=d.practiceRange.max)throw Error('Miền số đồ vật khi chơi lại phải gồm ít nhất hai số từ 4 đến 12.');
 if(d.shopVersion!==undefined&&d.shopVersion!==1)throw Error('Phiên bản cửa hàng không hợp lệ');
 if(d.shopVersion===1&&(d.objects.length>8||d.practiceRange.max>8))throw Error('Cửa hàng có tối đa 8 đồ vật cả khi chơi lại');
 const ids=new Set<string>(),objects=d.objects.map(o=>{
  if(!o||typeof o.objectId!=='string'||!/^object_[a-zA-Z0-9_-]{1,40}$/.test(o.objectId)||ids.has(o.objectId))throw Error('ID đồ vật hợp lệ và duy nhất.');ids.add(o.objectId);
  const asset=LIFE_ASSETS.find(a=>a.assetId===o.assetId);if(!asset||o.shapeClass!==asset.shapeClass)throw Error('Loại hình phải khớp sprite canonical; không phân loại từ pixel hoặc nhập asset tùy ý.');
  if(!int(o.rotation,-30,30))throw Error('Xoay mặt phẳng trong khoảng -30 đến 30 độ.');return {...o,objectId:o.objectId,assetId:asset.assetId,shapeClass:asset.shapeClass,rotation:o.rotation};
 });return {objects:objects.map(({objectId,assetId,shapeClass,rotation})=>({objectId,assetId,shapeClass,rotation})),targetShapes:[...d.targetShapes],layoutSeed:d.layoutSeed,practiceRange:{...d.practiceRange},...(d.shopVersion===1?{shopVersion:1 as const}:{})};
}
export const lifeCount=(d:LifeData,s:LifeShape)=>d.objects.filter(o=>o.shapeClass===s).length;
export const lifePrompt=(d:LifeData,s?:LifeShape)=>s?`Có mấy đồ vật ${LIFE_NAMES[s]}? Con chọn số nhé.`:'Con đếm đồ vật theo hình dạng, mỗi đồ vật tính một lần nhé.';
export const lifeQuestions=(id:string,d:LifeData)=>d.targetShapes.map(s=>{const n=lifeCount(d,s);return {id:id+':shape:'+s,expected:n,options:n===12?[10,11,12]:n===11?[10,11,12]:countOptions(n),shape:s,prompt:lifePrompt(d,s)};});
export function randomLife(d:LifeData,int:(a:number,b:number)=>number):LifeData{
 const data=validateLife(d),make=(a:typeof LIFE_ASSETS[number],i:number):LifeObject=>({objectId:'object_'+(i+1),assetId:a.assetId,shapeClass:a.shapeClass,rotation:int(-15,15)});
 const objects=Array.from({length:int(data.practiceRange.min,data.practiceRange.max)},(_,i)=>make(LIFE_ASSETS[int(0,LIFE_ASSETS.length-1)],i));
 const next={...data,objects,layoutSeed:int(0,0xffffffff)};
 if(data.targetShapes.every(s=>lifeCount(data,s)===lifeCount(next,s))){
  const old=objects[0],asset=LIFE_ASSETS.find(a=>a.shapeClass!==old.shapeClass&&(data.targetShapes.includes(a.shapeClass)||data.targetShapes.includes(old.shapeClass)))!;objects[0]=make(asset,0);
 }
 return next;
}
