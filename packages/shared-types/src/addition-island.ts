import {compilePhase3} from './phase3-games';
import type {PrebuiltLevelBlueprint} from './index';
import {LEGACY_ADDITION_LEVELS} from './addition-island-legacy';
export {LEGACY_ADDITION_LEVELS} from './addition-island-legacy';
import {ILLUSTRATED_V2_ADDITION_LEVELS} from './addition-island-v2';
export {ILLUSTRATED_V2_ADDITION_LEVELS} from './addition-island-v2';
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
 ['av_015','Xe quả nhận hai chuyến',{profile:'A06',mode:'two_ops',journeyVersion:3,activity:'cart',a:2,b:3,c:4,answerSlot:'result',resultMax:10}],
 ['av_016','Trải khăn picnic',{profile:'A06',mode:'two_ops',journeyVersion:3,activity:'picnic',a:5,b:4,c:3,answerSlot:'result',resultMin:11,resultMax:15}],
 ['av_018','Quà cho Sư Tử Vàng',{profile:'A06',mode:'two_ops',journeyVersion:3,activity:'festival',a:8,b:5,c:4,answerSlot:'result',resultMin:16,resultMax:20}],
 ['av_019','Lễ hội vườn quả',{profile:'A06',mode:'two_ops',journeyVersion:3,activity:'festival',a:8,b:5,c:4,answerSlot:'result',resultMin:16,resultMax:20}],
];
export const ADDITION_DRAFT_V3_LEVELS=rows.map(([id,nameVi,fields],index)=>{
 const gameplayData={schemaVersion:1,adventureVersion:2,op1:'+',op2:'+',tokenAsset:'tree_apple',answerSlot:'result',resultMin:0,resultMax:20,...fields};
 const compiled=compilePhase3(id,'task_variant',gameplayData),old=LEGACY_ADDITION_LEVELS.find(l=>l.levelId===id)!;
 return {...old,levelId:id,order:index+1,nameVi,contentVersionId:`addition-illustrated-v3:${id}`,gameplayData,questionPromptVi:compiled.questions[0].prompt,
  cognitiveLevel:index<6?1:index<9?2:3,cognitiveLabelVi:index<6?'Nhận Biết Nhanh Nhạy':index<9?'Tính Toán Vững Vàng':'Thử Thách Thông Minh',symbol:index<6?'leaf':index<9?'branch':'star',
  deterministicValidation:{answers:Object.fromEntries(compiled.questions.map(q=>[q.id,q.expected])),isValid:true},prerequisites:rows.slice(0,index).map(row=>row[0]),
  ...(id==='av_019'?{isBoss:true,campaignConfig:{...old.campaignConfig!,boss:{...old.campaignConfig!.boss!,sortByDifficultyAscending:false}}}:{}),
 } as PrebuiltLevelBlueprint&{isBoss?:boolean;prerequisites?:string[]};
});
// The current twelve-station campaign uses two scored stops per journey.
// Historical v2/legacy remain immutable resolvable snapshots. Founder Canvas QA pending.
export const ADDITION_LEVELS=ADDITION_DRAFT_V3_LEVELS;
export const ADDITION_CATALOG=ADDITION_LEVELS.map(level=>({levelId:level.levelId,order:level.order,nameVi:level.nameVi,isBoss:level.isBoss===true}));
/** Undefined version denotes the original authored campaign, not today's revision. */
export function additionBlueprintForVersion(id:string,version?:string){
 if(version?.startsWith('addition-illustrated-v3:'))return ADDITION_DRAFT_V3_LEVELS.find(level=>level.levelId===id&&level.contentVersionId===version);
 if(version?.startsWith('addition-illustrated-v2:'))return ILLUSTRATED_V2_ADDITION_LEVELS.find(level=>level.levelId===id&&level.contentVersionId===version);
 return LEGACY_ADDITION_LEVELS.find(level=>level.levelId===id&&(!version||level.contentVersionId===version));
}

export function additionActivityFamily(data:Record<string,any>):string {
 const activity=String(data.activity);
 return ({balance:'missing',picnic:'two-stage',cart:'two-stage',festival:'two-stage'} as Record<string,string>)[activity]||activity;
}
/** Cover every interaction before filling remaining rounds, avoid adjacent repeated families. */
export function selectAdditionBossLevels<T extends {gameplayData:Record<string,any>}>(pool:T[],rounds=10,random=()=>Math.random()):T[]{
 const available=[...pool];
 for(let i=available.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[available[i],available[j]]=[available[j],available[i]];}
 const selected:T[]=[],seen=new Set<string>();
 for(const level of available){const family=additionActivityFamily(level.gameplayData);if(!seen.has(family)){selected.push(level);seen.add(family);}}
 for(const level of available)if(selected.length<rounds&&!selected.includes(level))selected.push(level);
 const remaining=selected.slice(0,rounds),ordered:T[]=[];
 while(remaining.length){const last=ordered.at(-1),previous=last&&additionActivityFamily(last.gameplayData);const counts=new Map<string,number>();for(const level of remaining){const family=additionActivityFamily(level.gameplayData);counts.set(family,(counts.get(family)||0)+1);}let index=-1,best=-1;remaining.forEach((level,i)=>{const family=additionActivityFamily(level.gameplayData),count=counts.get(family)!;if(family!==previous&&count>best){index=i;best=count;}});ordered.push(remaining.splice(index<0?0:index,1)[0]);}
 return ordered;
}

/** Shared completion contract for the current festival; historical policies remain unchanged. */
export function validAdditionBossSelection(levels:readonly {levelId:string;contentVersionId?:string;gameplayData:Record<string,any>}[],published:readonly {levelId:string;contentVersionId?:string;isBoss?:boolean}[]=ADDITION_LEVELS):boolean {
 if(levels.length!==10||new Set(levels.map(level=>level.levelId)).size!==10)return false;
 if(levels.some(level=>!published.some(current=>current.levelId===level.levelId&&!current.isBoss&&current.contentVersionId===level.contentVersionId)))return false;
 const families=levels.map(level=>additionActivityFamily(level.gameplayData));
 return new Set(families).size===7&&families.every((family,index)=>index===0||family!==families[index-1]);
}
