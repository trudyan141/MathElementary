import {exactPracticeSpace} from './practice-space';
import {PHASE3_SCREENS,randomPhase3} from './phase3-games';
import {validateLife,randomLife,lifeQuestions,lifePrompt} from './count-life-shapes';
import {validateCategories,randomCategories,categoryQuestions,categoryPrompt} from './count-category';
import {validateComposite,randomComposite,compositeQuestions,compositePrompt} from './composite-shapes';
import type {PrebuiltLevelBlueprint} from './index';
import seedLevels from '../../../docs/seed-levels-phase1.json';
import { ADDITION_LEVELS,ILLUSTRATED_V2_ADDITION_LEVELS,LEGACY_ADDITION_LEVELS,additionBlueprintForVersion } from './addition-island';
import {validateExtremeData,randomExtreme,extremeAnswers,extremePrompt} from './select-extreme';
import {validateMatchGroups,randomMatchGroups,matchQuestions} from './match-groups';
import {validatePictureSums,randomPictureSums,pictureSumQuestions,pictureSumsPrompt} from './picture-sums';
import {compileContent} from './content-runtime';
export interface PracticeDescriptor {version:1|2|3;seed:number;rank?:string;levelId:string;contentVersionId?:string}
export const PRACTICE_MECHANICS=[...Object.keys(PHASE3_SCREENS),'tap_count','drag_drop','number_line','compare_balance','sort','puzzle_gate','boss_review','select_extreme','count_composite','count_by_category','count_life_shapes','match_groups','match_picture_sum'] as readonly string[];
export function isPractice(value:unknown,levelId:string):value is PracticeDescriptor {
 const p=value as PracticeDescriptor|undefined;
 return !!p&&(p.version===1||p.version===2||p.version===3&&typeof p.rank==='string'&&p.rank.length<=200&&/^(0|[1-9]\d*)$/.test(p.rank))&&p.levelId===levelId&&Number.isInteger(p.seed)&&p.seed>=0&&p.seed<=0xffffffff&&(p.contentVersionId===undefined||typeof p.contentVersionId==='string'&&p.contentVersionId.length>0&&p.contentVersionId.length<=200);
}
/** The descriptor is the only input. Both client and server rebuild all answers. */
export function practiceBlueprint(levelId:string,p:PracticeDescriptor,baseBlueprint?:PrebuiltLevelBlueprint):PrebuiltLevelBlueprint {
 if(p.version===3){if(!isPractice(p,levelId))throw Error('Invalid practice descriptor');const source=baseBlueprint||(/^av_\d{3}$/.test(levelId)?additionBlueprintForVersion(levelId,p.contentVersionId):seedLevels.levels.find(l=>l.levelId===levelId));if(!source)throw Error('Unknown template');return exactPracticeSpace(source as PrebuiltLevelBlueprint).at(BigInt(p.rank!),p.seed);}
 if(p.version===2)return practiceBlueprintV2(levelId,p,baseBlueprint);
 return legacyPracticeBlueprint(levelId,p,baseBlueprint);
}

/** Version 1 remains unchanged so saved descriptors reconstruct the same questions. */
function legacyPracticeBlueprint(levelId:string,p:PracticeDescriptor,baseBlueprint?:PrebuiltLevelBlueprint):PrebuiltLevelBlueprint {
 if(!isPractice(p,levelId))throw new Error('Invalid practice descriptor');
 const source=baseBlueprint||(/^av_\d{3}$/.test(levelId)?p.contentVersionId?additionBlueprintForVersion(levelId,p.contentVersionId):(p.version===1?LEGACY_ADDITION_LEVELS:ILLUSTRATED_V2_ADDITION_LEVELS).find(l=>l.levelId===levelId):seedLevels.levels.find(l=>l.levelId===levelId));
 if(!source)throw new Error('Unknown template');
 const level=JSON.parse(JSON.stringify(source)) as PrebuiltLevelBlueprint,d=level.gameplayData,v=level.deterministicValidation;
 let state=p.seed>>>0;const int=(min:number,max:number)=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return min+Math.floor(state/4294967296*(max-min+1));};
 const sign=(a:number,b:number)=>a>b?'>':a<b?'<':'=';

 // 1. Seed level specific generation to preserve 100% test compatibility
 if(levelId==='nf_001'){
  const n=int(1,5);d.targetCount=n;d.spawnCount=n;delete d.spawnPositions;v.expectedAnswer=n;v.calculation=String(n);level.questionPromptVi='Con chạm vào từng quả táo để đếm nhé.';
 }else if(levelId==='nf_002'){
  const n=int(6,10);d.targetCount=n;d.spawnCount=n;delete d.spawnPositions;v.expectedAnswer=n;v.calculation=String(n);level.questionPromptVi='Con chạm vào từng quả sồi để đếm nhé.';
 }else if(levelId==='nf_003'){
  const shapes=['circle','square','triangle','rectangle'];for(let i=3;i>0;i--){const j=int(0,i);[shapes[i],shapes[j]]=[shapes[j],shapes[i]];}d.targetSlots=['slot_'+shapes[0],'slot_'+shapes[1]];v.slotsMapping=Object.fromEntries((d.targetSlots as string[]).map(id=>[id,'shape_'+id.slice(5)]));level.questionPromptVi='Con đặt hình khớp vào từng ô của cổng nhé.';
 }else if(levelId==='nf_004'){
  const a=int(1,10),b=int(1,9);const right=b===a?10:b;d.leftItemsCount=a;d.rightItemsCount=right;v.leftValue=a;v.rightValue=right;v.correctSide=a>right?'left':'right';v.comparisonFormula=`${a} ${sign(a,right)} ${right}`;level.questionPromptVi=`Bên trái có ${a} quả dâu, bên phải có ${right} củ cà rốt. Bên nào nhiều hơn?`;
 }else if(levelId==='nf_005'||levelId==='nf_006'){
  const a=int(1,9),b=int(1,levelId==='nf_005'?10-a:a);d.initialCount=a;
  const addition=levelId==='nf_005';if(addition)d.addCount=b;else d.removeCount=b;v.expectedAnswer=addition?a+b:a-b;v.formula=`${a} ${addition?'+':'-'} ${b} = ${v.expectedAnswer}`;
  level.questionPromptVi=addition?`Trong giỏ có ${a} quả táo. Con kéo thêm ${b} quả vào giỏ rồi chọn tổng số nhé.`:`Có ${a} củ cà rốt. Con tặng thỏ ${b} củ rồi chọn số còn lại nhé.`;
 }else if(levelId==='nf_007'){
  const a=int(0,10),b=int(0,10);d.leftValue=a;d.rightValue=b;v.leftValue=a;v.rightValue=b;v.expectedSign=sign(a,b);v.statement=`${a} ${v.expectedSign} ${b}`;level.questionPromptVi=`Con chọn dấu để so sánh ${a} và ${b} nhé.`;
 }else if(levelId==='nf_008'){
  const start=int(0,7),missing=int(1,2),full=Array.from({length:4},(_,i)=>start+i),answer=full[missing];d.sequence=full.map((n,i)=>i===missing?null:n);d.options=[answer-1,answer,answer+1];v.fullSequence=full;v.missingNumber=answer;level.questionPromptVi=`Con điền số còn thiếu: ${(d.sequence as (number|null)[]).map(n=>n===null?'?':n).join(', ')}.`;
 }else if(levelId==='nf_009'){
  const a=int(1,9),b=int(1,10-a);d.bearPears=a;d.hedgehogPears=b;d.narrative=`Bác Gấu có ${a} quả lê, Nhím có ${b} quả lê.`;v.expectedAnswer=a+b;v.formula=`${a} + ${b} = ${a+b}`;level.questionPromptVi=`Bác Gấu có ${a} quả lê, Nhím có ${b} quả lê. Cả hai có mấy quả?`;
 }else if(levelId==='nf_010'){
  const count=int(1,10),a=int(1,9),b=int(1,10-a),left=int(0,10),right=int(0,10);v.steps=[{step:1,task:'count_mushrooms',answer:count},{step:2,task:'addition_puzzle',formula:`${a} + ${b} = ${a+b}`,answer:a+b},{step:3,task:'compare_final',statement:`${left} ${sign(left,right)} ${right}`,answer:sign(left,right)}];
 }
 // 2. Universal Mechanic Randomizer for Admin-created and Dynamic levels
 else if(level.mechanicType==='count_life_shapes'){
  const next=randomLife(validateLife(d),int);level.gameplayData=next as unknown as Record<string,unknown>;level.deterministicValidation={answers:Object.fromEntries(lifeQuestions(levelId,next).map(q=>[q.id,q.expected])),isValid:true};level.questionPromptVi=lifePrompt(next);
 }else if(level.mechanicType==='count_by_category'){
  const next=randomCategories(validateCategories(d),int);level.gameplayData=next as unknown as Record<string,unknown>;
  level.deterministicValidation={answers:Object.fromEntries(categoryQuestions(levelId,next).map(q=>[q.id,q.expected])),isValid:true};level.questionPromptVi=categoryPrompt(next);
 }else if(level.mechanicType==='count_composite'){
  const next=randomComposite(validateComposite(d),int);level.gameplayData=next as unknown as Record<string,unknown>;
  level.deterministicValidation={answers:Object.fromEntries(compositeQuestions(levelId,next).map(q=>[q.id,q.expected])),isValid:true};
  level.questionPromptVi=compositePrompt(next);
 }else if(level.mechanicType==='select_extreme'){
  const next=randomExtreme(validateExtremeData(d),int);
  level.gameplayData=next as unknown as Record<string,unknown>;
  const answers=extremeAnswers(next);level.deterministicValidation={expectedAnswer:answers[0],acceptedAnswers:answers,isValid:true};
  level.questionPromptVi=extremePrompt(next);
 }else if(level.mechanicType==='tap_count'){
  const min=typeof d.minCount==='number'?d.minCount:(Number(d.targetCount)>5?6:1);
  const max=typeof d.maxCount==='number'?d.maxCount:(Number(d.targetCount)>5?10:5);
  const n=int(Math.max(1,min),Math.min(10,Math.max(min,max)));
  d.targetCount=n;d.spawnCount=n;delete d.spawnPositions;v.expectedAnswer=n;v.calculation=String(n);
  const objName=d.objectName||(d.objectType==='apple'?'quả táo':d.objectType==='acorn'?'quả sồi':'vật phẩm');
  level.questionPromptVi=`Con chạm vào từng ${objName} để đếm nhé.`;
 }else if(level.mechanicType==='puzzle_gate'){
  const shapes=['circle','square','triangle','rectangle'];for(let i=3;i>0;i--){const j=int(0,i);[shapes[i],shapes[j]]=[shapes[j],shapes[i]];}d.targetSlots=['slot_'+shapes[0],'slot_'+shapes[1]];v.slotsMapping=Object.fromEntries((d.targetSlots as string[]).map(id=>[id,'shape_'+id.slice(5)]));level.questionPromptVi='Con đặt hình khớp vào từng ô của cổng nhé.';
 }else if(level.mechanicType==='compare_balance'){
  if(typeof d.leftItemsCount==='number'||(typeof v.leftValue==='number'&&v.correctSide)){
   const a=int(1,10),b=int(1,9);const right=b===a?10:b;d.leftItemsCount=a;d.rightItemsCount=right;v.leftValue=a;v.rightValue=right;v.correctSide=a>right?'left':'right';v.comparisonFormula=`${a} ${sign(a,right)} ${right}`;level.questionPromptVi=`Bên trái có ${a} vật phẩm, bên phải có ${right} vật phẩm. Bên nào nhiều hơn?`;
  }else{
   const a=int(0,10),b=int(0,10);d.leftValue=a;d.rightValue=b;v.leftValue=a;v.rightValue=b;v.expectedSign=sign(a,b);v.statement=`${a} ${v.expectedSign} ${b}`;level.questionPromptVi=`Con chọn dấu để so sánh ${a} và ${b} nhé.`;
  }
 }else if(level.mechanicType==='drag_drop'){
  const isSub=d.removeCount!==undefined||v.operation==='subtraction'||d.operation==='subtraction';
  if(isSub){
   const a=int(2,9),b=int(1,a);d.initialCount=a;d.removeCount=b;delete d.addCount;v.operation='subtraction';v.expectedAnswer=a-b;v.formula=`${a} - ${b} = ${v.expectedAnswer}`;level.questionPromptVi=`Có ${a} vật phẩm. Con bớt đi ${b} rồi chọn số còn lại nhé.`;
  }else{
   const a=int(1,8),b=int(1,10-a);d.initialCount=a;d.addCount=b;delete d.removeCount;v.operation='addition';v.expectedAnswer=a+b;v.formula=`${a} + ${b} = ${v.expectedAnswer}`;level.questionPromptVi=`Có ${a} vật phẩm. Con kéo thêm ${b} vào rồi chọn tổng số nhé.`;
  }
 }else if(level.mechanicType==='number_line'){
  const seqLen=Array.isArray(d.sequence)&&d.sequence.length>0?d.sequence.length:4;
  const maxStart=Math.max(0,10-seqLen);const start=int(0,maxStart);const missing=int(0,seqLen-1);
  const full=Array.from({length:seqLen},(_,i)=>start+i),answer=full[missing];
  d.sequence=full.map((n,i)=>i===missing?null:n);
  const optSet=new Set<number>([answer]);
  if(answer>0)optSet.add(answer-1);if(answer<10)optSet.add(answer+1);
  let tries=0;while(optSet.size<3&&tries++<20)optSet.add(int(Math.max(0,answer-3),Math.min(10,answer+3)));
  d.options=Array.from(optSet).sort((x,y)=>x-y);v.fullSequence=full;v.missingNumber=answer;
  level.questionPromptVi=`Con điền số còn thiếu: ${(d.sequence as (number|null)[]).map(n=>n===null?'?':n).join(', ')}.`;
 }else if(level.mechanicType==='sort'){
  if(Array.isArray(d.sequence)||Array.isArray(v.fullSequence)){
   const source=Array.isArray(d.sequence)?d.sequence:v.fullSequence as unknown[],len=source.length;if(!Number.isInteger(len)||len<2||len>10)return level;
   const values=Array.from({length:11},(_,index)=>index);for(let i=values.length-1;i>0;i--){const j=int(0,i);[values[i],values[j]]=[values[j],values[i]];}
   const next=values.slice(0,len).sort((a,b)=>a-b);d.sequence=next;v.fullSequence=[...next];v.order='asc';
  }else if(Array.isArray(d.items)){
   const len=d.items.length;const nums=Array.from({length:10},(_,i)=>i+1);
   for(let i=nums.length-1;i>0;i--){const j=int(0,i);[nums[i],nums[j]]=[nums[j],nums[i]];}d.items=nums.slice(0,len);
  }
 }else if((level.mechanicType as string)==='story'||d.bearPears!==undefined){
  const a=int(1,9),b=int(1,10-a);d.bearPears=a;d.hedgehogPears=b;d.narrative=`Bác Gấu có ${a} quả lê, Nhím có ${b} quả lê.`;v.expectedAnswer=a+b;v.formula=`${a} + ${b} = ${a+b}`;level.questionPromptVi=`Bác Gấu có ${a} quả lê, Nhím có ${b} quả lê. Cả hai có mấy quả?`;
 }else if(level.mechanicType==='boss_review'){
  const count=int(1,10),a=int(1,9),b=int(1,10-a),left=int(0,10),right=int(0,10);
  v.steps=[{step:1,task:'count_mushrooms',answer:count},{step:2,task:'addition_puzzle',formula:`${a} + ${b} = ${a+b}`,answer:a+b},{step:3,task:'compare_final',statement:`${left} ${sign(left,right)} ${right}`,answer:sign(left,right)}];
 }else if(level.mechanicType==='match_groups'){
  const next=randomMatchGroups(validateMatchGroups(d),int);level.gameplayData=next;level.deterministicValidation={answers:Object.fromEntries(matchQuestions(levelId,next).map(q=>[q.id,q.expected])),isValid:true};level.questionPromptVi='Con đếm từng nhóm đồ vật rồi nối với số lượng tương ứng nhé.';
 }else if(level.mechanicType==='match_picture_sum'){
  const next=randomPictureSums(validatePictureSums(d),int);level.gameplayData=next;level.deterministicValidation={answers:Object.fromEntries(pictureSumQuestions(levelId,next).map(q=>[q.id,q.expected])),isValid:true};level.questionPromptVi=pictureSumsPrompt();
 }else{
  // 3. Extensible Fallback: Zero-Freeze Guarantee for future mini-games
  return level;
 }
 return level;
}

function practiceBlueprintV2(levelId:string,p:PracticeDescriptor,baseBlueprint?:PrebuiltLevelBlueprint):PrebuiltLevelBlueprint {
 if(!isPractice(p,levelId))throw new Error('Invalid practice descriptor');
 const source=baseBlueprint||(/^av_\d{3}$/.test(levelId)?p.contentVersionId?additionBlueprintForVersion(levelId,p.contentVersionId):(p.version===1?LEGACY_ADDITION_LEVELS:ILLUSTRATED_V2_ADDITION_LEVELS).find(l=>l.levelId===levelId):seedLevels.levels.find(l=>l.levelId===levelId));
 if(!source)throw new Error('Unknown template');
 // Preserve the original seed-specific Forest recipes, including the archived boss.
 if(/^nf_00[1-9]$/.test(levelId)||levelId==='nf_010')return legacyPracticeBlueprint(levelId,{...p,version:1},baseBlueprint);
 const level=JSON.parse(JSON.stringify(source)) as PrebuiltLevelBlueprint,d=level.gameplayData;
 let state=p.seed>>>0;
 const int=(min:number,max:number)=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return min+Math.floor(state/4294967296*(max-min+1));};
 const shuffle=<T>(values:T[])=>{for(let i=values.length-1;i>0;i--){const j=int(0,i);[values[i],values[j]]=[values[j],values[i]];}return values;};
 try{
  if(PHASE3_SCREENS[level.mechanicType]){const nextData=randomPhase3(level.mechanicType,d,int);const compiled=compileContent(levelId,level.mechanicType,nextData,'',level.nameVi);return {...level,questionPromptVi:compiled.blueprint.questionPromptVi,gameplayData:compiled.blueprint.gameplayData,deterministicValidation:compiled.blueprint.deterministicValidation};}
  if(level.mechanicType==='compare_balance'&&typeof d.bearPears==='number'&&typeof d.hedgehogPears==='number'){
   const a=int(1,9),b=int(1,10-a);d.bearPears=a;d.hedgehogPears=b;
   d.narrative=`Gấu có ${a} quả lê, Nhím có ${b} quả lê.`;
   delete d.leftValue;delete d.rightValue;delete d.leftItemsCount;delete d.rightItemsCount;
   level.questionPromptVi=`${d.narrative} Hai bạn có tất cả bao nhiêu quả lê?`;
  }else if(level.mechanicType==='puzzle_gate'){
   const available=d.availableShapes;
   if(!Array.isArray(available)||!available.length||!Array.isArray(d.targetSlots))return source as PrebuiltLevelBlueprint;
   d.targetSlots=shuffle([...available]).slice(0,d.targetSlots.length).map(shape=>'slot_'+shape);
   level.questionPromptVi='Con đặt hình khớp vào từng ô của cổng nhé.';
  }else if(level.mechanicType==='number_line'){
   if(!Array.isArray(d.sequence)||d.sequence.length<2||d.sequence.length>20)return source as PrebuiltLevelBlueprint;
   const original=compileContent(levelId,level.mechanicType,d).blueprint.deterministicValidation.fullSequence as number[];
   const max=Math.min(99,Math.max(10,...original)),start=int(0,max-d.sequence.length+1),missing=int(0,d.sequence.length-1);
   const count=d.sequence.filter(n=>n===null).length;
   const indices=new Set(shuffle(Array.from({length:d.sequence.length},(_,i)=>i)).slice(0,count));
   const full=Array.from({length:d.sequence.length},(_,i)=>start+i),answer=full[Math.min(...indices)];
   d.sequence=full.map((n,i)=>indices.has(i)?null:n);
   const options=new Set<number>([answer]);
   if(answer>0)options.add(answer-1);if(answer<max)options.add(answer+1);
   // The candidate pool is finite; no retry loop can stall the Canvas.
   for(const value of shuffle(Array.from({length:max+1},(_,i)=>i))){if(options.size>=3)break;options.add(value);}
   d.options=[...options].sort((a,b)=>a-b);
   level.questionPromptVi=`Con điền số còn thiếu: ${(d.sequence as (number|null)[]).map(n=>n===null?'?':n).join(', ')}.`;
  }else if(level.mechanicType==='sort'){
   const original=compileContent(levelId,level.mechanicType,d).blueprint.gameplayData.sequence as number[];
   const max=Math.min(99,Math.max(10,...original));
   const start=int(0,max-original.length+1);
   const sequence=Array.from({length:original.length},(_,i)=>start+i);
   d.sequence=d.sortVersion===2&&d.order==='desc'?sequence.reverse():sequence;
   delete d.items;
  }else if(level.mechanicType==='boss_review'){
   if(!Array.isArray(d.steps))return source as PrebuiltLevelBlueprint;
   d.steps=d.steps.map(raw=>{
    const step={...(raw as Record<string,unknown>)};delete step.answer;
    if(step.task==='count_mushrooms')step.count=int(1,10);
    else if(step.task==='addition_puzzle'){const a=int(1,9),b=int(1,10-a);step.formula=`${a} + ${b}`;}
    else if(step.task==='compare_final'){const a=int(0,10),b=int(0,10);step.statement=`${a} ${a>b?'>':a<b?'<':'='} ${b}`;}
    return step;
   });
  }else{
   if(!PRACTICE_MECHANICS.includes(level.mechanicType))return source as PrebuiltLevelBlueprint;
   const next=legacyPracticeBlueprint(levelId,{...p,version:1},baseBlueprint);
   // Authored formulas/answer hints refer to the original quantities, not the new seed.
   if(next.mechanicType==='drag_drop'){delete next.gameplayData.formula;delete next.gameplayData.correctNumber;}
   if(next.mechanicType==='compare_balance')delete next.gameplayData.expectedAnswer;
   const compiled=compileContent(levelId,next.mechanicType,next.gameplayData,next.questionPromptVi,next.nameVi);
   return {...next,gameplayData:compiled.blueprint.gameplayData,deterministicValidation:compiled.blueprint.deterministicValidation};
  }
  const compiled=compileContent(levelId,level.mechanicType,d,level.questionPromptVi,level.nameVi);
  return {...level,gameplayData:compiled.blueprint.gameplayData,deterministicValidation:compiled.blueprint.deterministicValidation};
 }catch{
  // Invalid/unsupported future configurations retain the playable authored blueprint.
  return source as PrebuiltLevelBlueprint;
 }
}
export function practiceExpected(p:PracticeDescriptor,questionId:string,baseBlueprint?:PrebuiltLevelBlueprint):string|number|undefined {
 const l=practiceBlueprint(p.levelId,p,baseBlueprint),v=l.deterministicValidation;
 if(PHASE3_SCREENS[l.mechanicType]){try{return compileContent(l.levelId,l.mechanicType,l.gameplayData).questions.find(q=>q.id===questionId)?.expected;}catch{return undefined;}}
 if(l.mechanicType==='drag_drop'&&l.gameplayData.deliveryContext==='river_gift')return compileContent(l.levelId,l.mechanicType,l.gameplayData).questions.find(q=>q.id===questionId)?.expected;
 if(l.mechanicType==='count_life_shapes')return lifeQuestions(p.levelId,validateLife(l.gameplayData)).find(q=>q.id===questionId)?.expected;
 if(l.mechanicType==='match_groups')return matchQuestions(p.levelId,validateMatchGroups(l.gameplayData)).find(q=>q.id===questionId)?.expected;
 if(l.mechanicType==='match_picture_sum')return pictureSumQuestions(p.levelId,validatePictureSums(l.gameplayData)).find(q=>q.id===questionId)?.expected;
 if(l.mechanicType==='count_by_category')return categoryQuestions(p.levelId,validateCategories(l.gameplayData)).find(q=>q.id===questionId)?.expected;
 if(l.mechanicType==='count_composite')return compositeQuestions(p.levelId,validateComposite(l.gameplayData)).find(q=>q.id===questionId)?.expected;
 if(l.mechanicType==='tap_count')return questionId===p.levelId+':count'?Number(v.expectedAnswer):undefined;
 if(l.mechanicType==='puzzle_gate')return (v.slotsMapping as Record<string,string>)[questionId.startsWith(p.levelId+':')?questionId.slice(p.levelId.length+1):questionId]?.replace('shape_','');
 if(l.mechanicType==='boss_review')return (v.steps as {step:number;answer:string|number}[]).find(s=>questionId===p.levelId+':step:'+s.step)?.answer;
 if(l.mechanicType==='sort'){const match=/:sequence:(\d+)$/.exec(questionId),seq=(l.gameplayData.sequence??l.gameplayData.items??v.fullSequence) as unknown[]|undefined;return match&&seq?seq[Number(match[1])] as number|undefined:undefined;}
 if(questionId!==p.levelId+':answer')return;
 return (v.expectedAnswer??v.correctSide??v.expectedSign??v.missingNumber) as string|number|undefined;
}
