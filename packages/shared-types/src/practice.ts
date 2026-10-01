import type {PrebuiltLevelBlueprint} from './index';
import seedLevels from '../../../docs/seed-levels-phase1.json';
export interface PracticeDescriptor {version:1;seed:number;levelId:string}
export function isPractice(value:unknown,levelId:string):value is PracticeDescriptor {
 const p=value as PracticeDescriptor|undefined;
 return !!p&&p.version===1&&p.levelId===levelId&&Number.isInteger(p.seed)&&p.seed>=0&&p.seed<=0xffffffff;
}
/** The descriptor is the only input. Both client and server rebuild all answers. */
export function practiceBlueprint(levelId:string,p:PracticeDescriptor):PrebuiltLevelBlueprint {
 if(!isPractice(p,levelId))throw new Error('Invalid practice descriptor');
 const source=seedLevels.levels.find(l=>l.levelId===levelId);if(!source)throw new Error('Unknown template');
 const level=JSON.parse(JSON.stringify(source)) as PrebuiltLevelBlueprint,d=level.gameplayData,v=level.deterministicValidation;
 let state=p.seed>>>0;const int=(min:number,max:number)=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return min+Math.floor(state/4294967296*(max-min+1));};
 const sign=(a:number,b:number)=>a>b?'>':a<b?'<':'=';
 if(level.mechanicType==='tap_count'){
  const n=int(levelId==='nf_001'?1:6,levelId==='nf_001'?5:10);d.targetCount=n;d.spawnCount=n;delete d.spawnPositions;v.expectedAnswer=n;v.calculation=String(n);level.questionPromptVi=`Con chạm vào từng ${levelId==='nf_001'?'quả táo':'quả sồi'} để đếm nhé.`;
 }else if(level.mechanicType==='puzzle_gate'){
  const shapes=['circle','square','triangle','rectangle'];for(let i=3;i>0;i--){const j=int(0,i);[shapes[i],shapes[j]]=[shapes[j],shapes[i]];}d.targetSlots=['slot_'+shapes[0],'slot_'+shapes[1]];v.slotsMapping=Object.fromEntries((d.targetSlots as string[]).map(id=>[id,'shape_'+id.slice(5)]));level.questionPromptVi='Con đặt hình khớp vào từng ô của cổng nhé.';
 }else if(levelId==='nf_004'){
  const a=int(1,10),b=int(1,9);const right=b===a?10:b;d.leftItemsCount=a;d.rightItemsCount=right;v.leftValue=a;v.rightValue=right;v.correctSide=a>right?'left':'right';v.comparisonFormula=`${a} ${sign(a,right)} ${right}`;level.questionPromptVi=`Bên trái có ${a} quả dâu, bên phải có ${right} củ cà rốt. Bên nào nhiều hơn?`;
 }else if(levelId==='nf_005'||levelId==='nf_006'){
  const a=int(1,9),b=int(1,levelId==='nf_005'?10-a:a);d.initialCount=a;
  const addition=levelId==='nf_005';if(addition)d.addCount=b;else d.removeCount=b;v.expectedAnswer=addition?a+b:a-b;v.formula=`${a} ${addition?'+':'-'} ${b} = ${v.expectedAnswer}`;
  level.questionPromptVi=addition?`Trong giỏ có ${a} quả táo. Con kéo thêm ${b} quả vào giỏ rồi chọn tổng số nhé.`:`Có ${a} củ cà rốt. Con tặng thỏ ${b} củ rồi chọn số còn lại nhé.`;
 }else if(levelId==='nf_007'){
  const a=int(0,10),b=int(0,10);d.leftValue=a;d.rightValue=b;v.leftValue=a;v.rightValue=b;v.expectedSign=sign(a,b);v.statement=`${a} ${v.expectedSign} ${b}`;level.questionPromptVi=`Con chọn dấu để so sánh ${a} và ${b} nhé.`;
 }else if(level.mechanicType==='number_line'){
  const start=int(0,7),missing=int(1,2),full=Array.from({length:4},(_,i)=>start+i),answer=full[missing];d.sequence=full.map((n,i)=>i===missing?null:n);d.options=[answer-1,answer,answer+1];v.fullSequence=full;v.missingNumber=answer;level.questionPromptVi=`Con điền số còn thiếu: ${(d.sequence as (number|null)[]).map(n=>n===null?'?':n).join(', ')}.`;
 }else if(levelId==='nf_009'){
  const a=int(1,9),b=int(1,10-a);d.bearPears=a;d.hedgehogPears=b;d.narrative=`Bác Gấu có ${a} quả lê, Nhím có ${b} quả lê.`;v.expectedAnswer=a+b;v.formula=`${a} + ${b} = ${a+b}`;level.questionPromptVi=`Bác Gấu có ${a} quả lê, Nhím có ${b} quả lê. Cả hai có mấy quả?`;
 }else if(level.mechanicType==='boss_review'){
  const count=int(1,10),a=int(1,9),b=int(1,10-a),left=int(0,10),right=int(0,10);v.steps=[{step:1,task:'count_mushrooms',answer:count},{step:2,task:'addition_puzzle',formula:`${a} + ${b} = ${a+b}`,answer:a+b},{step:3,task:'compare_final',statement:`${left} ${sign(left,right)} ${right}`,answer:sign(left,right)}];
 }else throw new Error('Missing practice generator');
 return level;
}
export function practiceExpected(p:PracticeDescriptor,questionId:string):string|number|undefined {
 const l=practiceBlueprint(p.levelId,p),v=l.deterministicValidation;
 if(l.mechanicType==='tap_count')return questionId===p.levelId+':count'?Number(v.expectedAnswer):undefined;
 if(l.mechanicType==='puzzle_gate')return (v.slotsMapping as Record<string,string>)[questionId]?.replace('shape_','');
 if(l.mechanicType==='boss_review')return (v.steps as {step:number;answer:string|number}[]).find(s=>questionId===p.levelId+':step:'+s.step)?.answer;
 if(questionId!==p.levelId+':answer')return;
 return (v.expectedAnswer??v.correctSide??v.expectedSign??v.missingNumber) as string|number|undefined;
}
