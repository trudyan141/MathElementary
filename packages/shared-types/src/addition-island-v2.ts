import {compilePhase3} from './phase3-games';
import type {PrebuiltLevelBlueprint} from './index';
import {LEGACY_ADDITION_LEVELS} from './addition-island-legacy';
export {LEGACY_ADDITION_LEVELS} from './addition-island-legacy';
/** Twelve curated placements. Stable level IDs preserve completion/reward history. */
const rows:[string,string,Record<string,any>][]=[
 ['av_001','Qua suối tới vườn',{profile:'A02',mode:'jump_add',activity:'stones',a:2,b:3,resultMax:10}],
 ['av_002','Thu hoạch quả mọng',{profile:'A03',mode:'missing_add',activity:'harvest',a:4,b:3,answerSlot:'result',tokenAsset:'berry',resultMax:10}],
 ['av_005','Giỏ quà của thỏ',{profile:'A03',mode:'missing_add',activity:'missing',a:3,b:2,answerSlot:'b',resultMax:10}],
 ['av_009','Bàn bánh của thỏ',{profile:'A04',mode:'expression_add',activity:'recipe',a:2,b:3,tokenAsset:'life_square_cookie',resultMax:10}],
 ['av_010','Giao giỏ cho bạn',{profile:'A04',mode:'expression_add',activity:'delivery',a:2,b:4,orders:[{a:2,b:4},{a:3,b:4}],resultMax:10}],
 ['av_012','Cân quả ở chợ',{profile:'A05',mode:'compare_expression',activity:'compare',a:2,b:3,secondA:4,secondB:2,resultMax:10}],
 ['av_008','Chuyến táo về chợ',{profile:'A03',mode:'missing_add',activity:'harvest',a:8,b:5,answerSlot:'result',resultMin:11,resultMax:20,prop:'cart'}],
 ['av_014','Giúp hai giỏ bằng nhau',{profile:'A03',mode:'missing_add',activity:'balance',a:9,b:3,answerSlot:'b',resultMin:11,resultMax:20}],
 ['av_015','Xe quả nhận hai chuyến',{profile:'A06',mode:'two_ops',activity:'cart',a:2,b:3,c:4,answerSlot:'result',resultMax:10}],
 ['av_016','Trải khăn picnic',{profile:'A06',mode:'two_ops',activity:'picnic',a:5,b:4,c:3,answerSlot:'b',resultMin:11,resultMax:15}],
 ['av_018','Quà cho Sư Tử Vàng',{profile:'A06',mode:'two_ops',activity:'festival',a:8,b:5,c:4,answerSlot:'result',resultMin:16,resultMax:20}],
 ['av_019','Lễ hội vườn quả',{profile:'A06',mode:'two_ops',activity:'festival',a:8,b:5,c:4,answerSlot:'result',resultMin:16,resultMax:20}],
];
export const ILLUSTRATED_V2_ADDITION_LEVELS=rows.map(([id,nameVi,fields],index)=>{
 const gameplayData={schemaVersion:1,adventureVersion:2,op1:'+',op2:'+',tokenAsset:'tree_apple',answerSlot:'result',resultMin:0,resultMax:20,...fields};
 const compiled=compilePhase3(id,'task_variant',gameplayData),old=LEGACY_ADDITION_LEVELS.find(l=>l.levelId===id)!;
 return {...old,levelId:id,order:index+1,nameVi,contentVersionId:`addition-illustrated-v2:${id}`,gameplayData,questionPromptVi:compiled.questions[0].prompt,
  cognitiveLevel:index<6?1:index<9?2:3,cognitiveLabelVi:index<6?'Nhận Biết Nhanh Nhạy':index<9?'Tính Toán Vững Vàng':'Thử Thách Thông Minh',symbol:index<6?'leaf':index<9?'branch':'star',
  deterministicValidation:{answers:Object.fromEntries(compiled.questions.map(q=>[q.id,q.expected])),isValid:true},prerequisites:rows.slice(0,index).map(row=>row[0]),
  ...(id==='av_019'?{isBoss:true}:{}),
 } as PrebuiltLevelBlueprint&{isBoss?:boolean;prerequisites?:string[]};
});
export const ILLUSTRATED_V2_ADDITION_CATALOG=ILLUSTRATED_V2_ADDITION_LEVELS.map(level=>({levelId:level.levelId,order:level.order,nameVi:level.nameVi,isBoss:level.isBoss===true}));
