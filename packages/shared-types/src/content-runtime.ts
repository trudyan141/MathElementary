import {compilePhase3,PHASE3_SCREENS} from './phase3-games';
import {validateLife,lifeQuestions,lifePrompt,LIFE_SCREEN_ID} from './count-life-shapes';
import {validateMatchGroups,matchQuestions,matchGroupsPrompt,matchAnswersAreUnique,MATCH_GROUPS_SCREEN_ID} from './match-groups';
import {validateCategories,categoryQuestions,categoryPrompt,CATEGORY_SCREEN_ID} from './count-category';
import type { PrebuiltLevelBlueprint } from './index';
import seed from '../../../docs/seed-levels-phase1.json';
import { ADDITION_LEVELS } from './addition-island';
import {validateExtremeData,extremeAnswers,extremePrompt,EXTREME_SCREEN_ID} from './select-extreme';
import {validateComposite,compositeQuestions,compositePrompt,COMPOSITE_SCREEN_ID} from './composite-shapes';
import {validatePictureSums,pictureSumQuestions,pictureSumsPrompt,pictureSumAnswersAreUnique,PICTURE_SUM_SCREEN_ID} from './picture-sums';
export const CONTENT_RUNTIME_REVISION='phase3-v45-mountain-client-integration';
export type RuntimeQuestion={id:string; expected:string|number; options:(string|number)[]; acceptedAnswers?:(string|number)[]};
export function questionAccepts(question:RuntimeQuestion,value:unknown){return question.options.includes(value as string|number)&&(question.acceptedAnswers||[question.expected]).includes(value as string|number);}
export type CompiledContent={blueprint:PrebuiltLevelBlueprint;screenId:string;questions:RuntimeQuestion[]};
const integer=(v:unknown,max=10)=>typeof v==='number'&&Number.isInteger(v)&&v>=0&&v<=max;
/** Three distinct stone choices, including at the 0/99 boundaries. */
export function numberLineOptions(answer:number):number[]{return answer===0?[0,1,2]:answer===99?[97,98,99]:[answer-1,answer,answer+1];}
const signs=['>','<','='];
function fail(message:string):never{throw new Error(message);}
function object(v:unknown):Record<string,any>{if(!v||typeof v!=='object'||Array.isArray(v))fail('Gameplay payload must be an object');return v as Record<string,any>;}
function canonical(v:any):string{return Array.isArray(v)?'['+v.map(canonical).join(',')+']':v&&typeof v==='object'?'{'+Object.keys(v).sort().map(k=>JSON.stringify(k)+':'+canonical(v[k])).join(',')+'}':JSON.stringify(v);}
function choices(n:number){return [n-1,n,n+1].filter(v=>integer(v));}
/** Authoritative semantics used by validation, sandbox and exam scoring; never trust isValid. */
export function compileContent(id:string,mechanic:string,payload:unknown,prompt='',name=''):CompiledContent{
 const d={...object(payload)};let screenId='',validation:Record<string,any>={},questions:RuntimeQuestion[]=[];
 const q=(expected:string|number,options:(string|number)[],suffix='answer')=>{if(!options.includes(expected))fail('Answer missing from options');questions.push({id:id+':'+suffix,expected,options});};
 if(PHASE3_SCREENS[mechanic]){const result=compilePhase3(id,mechanic,d);screenId=result.screenId;Object.assign(d,result.data);questions=result.questions.map(({id,expected,options})=>({id,expected,options}));validation={answers:Object.fromEntries(questions.map(q=>[q.id,q.expected])),isValid:true};prompt=prompt||result.questions[0].prompt;}else switch(mechanic){
 case 'select_extreme':{
  const data=validateExtremeData(d),accepted=extremeAnswers(data);
  for(const key of Object.keys(d))delete d[key];Object.assign(d,data);
  validation={expectedAnswer:accepted[0],acceptedAnswers:accepted,isValid:true};
  screenId=EXTREME_SCREEN_ID;q(accepted[0],data.options.map(x=>x.optionId));questions[0].acceptedAnswers=accepted;
  prompt=prompt||extremePrompt(data);break;
 }
 case 'count_life_shapes':{
  const data=validateLife(d);for(const key of Object.keys(d))delete d[key];Object.assign(d,data);
  questions=lifeQuestions(id,data).map(({id,expected,options})=>({id,expected,options}));validation={answers:Object.fromEntries(questions.map(q=>[q.id,q.expected])),isValid:true};screenId=LIFE_SCREEN_ID;prompt=prompt||lifePrompt(data);break;
 }
 case 'match_groups':{
  const data=validateMatchGroups(d);for(const key of Object.keys(d))delete d[key];Object.assign(d,data);
  questions=matchQuestions(id,data).map(({id,expected,acceptedAnswers,options})=>({id,expected,acceptedAnswers,options}));
  validation={answers:Object.fromEntries(questions.map(q=>[q.id,q.expected])),isValid:true};screenId=MATCH_GROUPS_SCREEN_ID;prompt=prompt||matchGroupsPrompt(data);break;
 }
 case 'match_picture_sum':{
  const data=validatePictureSums(d);for(const key of Object.keys(d))delete d[key];Object.assign(d,data);
  questions=pictureSumQuestions(id,data).map(({id,expected,acceptedAnswers,options})=>({id,expected,acceptedAnswers,options}));
  validation={answers:Object.fromEntries(questions.map(q=>[q.id,q.expected])),isValid:true};screenId=PICTURE_SUM_SCREEN_ID;prompt=prompt||pictureSumsPrompt();break;
 }
 case 'count_by_category':{
  const data=validateCategories(d);for(const key of Object.keys(d))delete d[key];Object.assign(d,data);
  questions=categoryQuestions(id,data).map(({id,expected,options})=>({id,expected,options}));
  validation={answers:Object.fromEntries(questions.map(q=>[q.id,q.expected])),isValid:true};
  screenId=CATEGORY_SCREEN_ID;prompt=prompt||categoryPrompt(data);break;
 }
 case 'count_composite':{
  const data=validateComposite(d);for(const key of Object.keys(d))delete d[key];Object.assign(d,data);
  questions=compositeQuestions(id,data).map(({id,expected,options})=>({id,expected,options}));
  validation={answers:Object.fromEntries(questions.map(q=>[q.id,q.expected])),isValid:true};
  screenId=COMPOSITE_SCREEN_ID;prompt=prompt||compositePrompt(data);break;
 }
 case 'tap_count':{
  let objType = String(d.objectType || 'apple_red');
  if (objType === 'apple') objType = 'apple_red';
  if (objType === 'acorn') objType = 'acorn_gold';
  d.objectType = objType;
  if(!integer(d.targetCount)||d.targetCount<1||!['apple_red','acorn_gold'].includes(objType))fail('Count/object unsupported');
  if(d.spawnPositions!==undefined&&(!Array.isArray(d.spawnPositions)||d.spawnPositions.length!==d.targetCount||d.spawnPositions.some((p:any)=>!p||!Number.isFinite(p.x)||!Number.isFinite(p.y)||p.x<300||p.x>1150||p.y<300||p.y>750)))fail('Invalid spawn positions');
  validation={expectedAnswer:d.targetCount,isValid:true};screenId='03';q(d.targetCount,[d.targetCount],'count');if(d.countVersion===2){if(d.countMode!=='choose')fail('Unsupported count mode');screenId='03EPlus';questions[0].options=[d.targetCount-1,d.targetCount,d.targetCount+1].filter(n=>integer(n));prompt=prompt||'Con đánh dấu từng vật rồi chọn số lượng nhé.';}break;
 }
 case 'compare_balance':{
  if(integer(d.bearPears)&&integer(d.hedgehogPears)&&typeof d.narrative==='string'){
   const n=d.bearPears+d.hedgehogPears;if(!integer(n))fail('Story sum exceeds 10');validation={expectedAnswer:n,isValid:true};screenId='03E';q(n,choices(n));break;
  }
  const left=d.leftValue??d.leftItemsCount,right=d.rightValue??d.rightItemsCount;
  if(!integer(left)||!integer(right))fail('Comparison values must be integers 0–10');
  const sign=left>right?'>':left<right?'<':'=';
  if(d.expectedAnswer!==undefined&&d.expectedAnswer!==sign)fail('Comparison answer mismatch');
  if(d.leftItemsCount!==undefined){if(left===right)fail('Visual side comparison cannot have equal counts');if(d.compareVersion===2&&d.sideTarget!==undefined&&!['min','max'].includes(d.sideTarget))fail('Unsupported side target');validation={correctSide:(d.compareVersion===2&&d.sideTarget==='min'?left<right:left>right)?'left':'right',leftValue:left,rightValue:right,isValid:true};q(validation.correctSide,['left','right']);}
  else{d.availableSigns=signs;validation={expectedSign:sign,leftValue:left,rightValue:right,isValid:true};q(sign,signs);}
  screenId='03C';break;
 }
 case 'drag_drop':{
  if(d.formula!==undefined){const match=/^\s*(\d+)\s*([+-])\s*(\d+)\s*$/.exec(d.formula);if(!match)fail('Formula must be a + b or a - b');d.initialCount=Number(match[1]);d[match[2]==='+'?'addCount':'removeCount']=Number(match[3]);}
  const initial=d.initialCount,add=d.addCount,remove=d.removeCount;
  if(!integer(initial)||((add!==undefined)===(remove!==undefined))||!integer(add??remove))fail('Invalid arithmetic quantities');
  const n=add!==undefined?initial+add:initial-remove;if(!integer(n))fail('Result must be 0–10');if(d.correctNumber!==undefined&&d.correctNumber!==n)fail('Arithmetic answer mismatch');
  validation={expectedAnswer:n,operation:add!==undefined?'addition':'subtraction',isValid:true};screenId='03A';
  if(d.deliveryContext!==undefined){
   if(d.deliveryContext!=='river_gift'||add!==undefined||initial<1||remove<1)fail('Invalid river gift quantities or context');
   if(d.deliveryVersion!==undefined&&d.deliveryVersion!==1&&d.deliveryVersion!==2)fail('Invalid river gift version');
   if(d.deliveryVersion!==2)q(remove,Array.from({length:initial+1},(_,i)=>i),'gift');q(n,choices(n));
   validation={...validation,answers:Object.fromEntries(questions.map(q=>[q.id,q.expected]))};
   prompt=`Rái Cá có ${initial} quả táo. Con tặng Vịt ${remove} quả rồi tìm số còn lại nhé.`;
  }else q(n,choices(n));break;
 }
 case 'number_line':{
  if(!Array.isArray(d.sequence)||d.sequence.length<2||d.sequence.length>20||d.sequence.filter((v:any)=>v===null).length<1||d.sequence.every((v:any)=>v===null)||!Array.isArray(d.options)||new Set(d.options).size!==d.options.length||d.options.some((v:any)=>typeof v!=='number'||!Number.isInteger(v)||v<0||v>99))fail('Invalid number sequence');
  const anchor=d.sequence.findIndex((v:any)=>v!==null);if(typeof d.sequence[anchor]!=='number'||!Number.isInteger(d.sequence[anchor]))fail('Invalid anchor');const start=d.sequence[anchor]-anchor;const full=d.sequence.map((v:any,i:number)=>{const expected=start+i;if(typeof expected!=='number'||!Number.isInteger(expected)||expected<0||expected>99||v!==null&&v!==expected)fail('Sequence must advance by one');return expected;});
  const indices=d.sequence.map((v:any,i:number)=>v===null?i:-1).filter((i:number)=>i>=0);
  const n=full[indices[0]];validation={missingNumber:n,fullSequence:full,missingIndices:indices,isValid:true};screenId='03B';
  indices.forEach((index:number)=>{const answer=full[index];const options=indices.length===1?d.options:numberLineOptions(answer);q(answer,options,indices.length===1?'answer':'stone:'+index);});break;
 }
 case 'puzzle_gate':{
  if(d.puzzlePresentation!==undefined&&(!['city_gate','city_missing'].includes(d.puzzlePresentation)||d.puzzleVersion!==1))fail('Unsupported puzzle presentation/version');
  if(d.puzzlePresentation==='city_gate'&&(!Array.isArray(d.targetSlots)||d.targetSlots.length>2))fail('Cổng thành có tối đa hai biển hình.');
  if(d.puzzlePresentation==='city_missing'&&(!Array.isArray(d.targetSlots)||d.targetSlots.length!==1||d.availableShapes?.length!==4))fail('Cổng thiếu cần một khe và bốn lựa chọn.');
  const shapes=['circle','square','triangle','rectangle'];if(!Array.isArray(d.availableShapes)||new Set(d.availableShapes).size!==d.availableShapes.length||d.availableShapes.some((v:any)=>!shapes.includes(v))||!Array.isArray(d.targetSlots)||!d.targetSlots.length||d.targetSlots.length>4||new Set(d.targetSlots).size!==d.targetSlots.length)fail('Invalid shape puzzle');
  const mapping:Record<string,string>={};for(const slot of d.targetSlots){if(typeof slot!=='string'||!slot.startsWith('slot_')||!d.availableShapes.includes(slot.slice(5)))fail('Unsupported shape slot');mapping[slot]='shape_'+slot.slice(5);q(slot.slice(5),d.availableShapes,slot);}
  validation={slotsMapping:mapping,isValid:true};screenId='03F';break;
 }
 case 'boss_review':{
  let steps=d.steps;
  // Retain the archived Phase 1 boss semantics only for the exact archived payload.
  const archivedBoss=seed.levels.find(level=>level.levelId==='nf_010');
  if(!steps&&archivedBoss&&canonical(d)===canonical(archivedBoss.gameplayData))steps=archivedBoss.deterministicValidation.steps;
  if(!Array.isArray(steps)||!steps.length||steps.length>3)fail('Boss requires explicit steps');
  const compiled=steps.map((s:any,i:number)=>{let answer:string|number;if(s.task==='count_mushrooms'){const count=s.count??s.answer;if(!integer(count)||count<1)fail('Invalid boss count');answer=count;}else{const match=/^\s*(\d+)\s*([+\-<>=])\s*(\d+)(?:\s*=\s*\d+)?\s*$/.exec(s.formula??s.statement??'');if(!match)fail('Invalid boss formula');const a=Number(match[1]),b=Number(match[3]);if(!integer(a)||!integer(b))fail('Invalid boss operands');if(s.task==='addition_puzzle'&&match[2]!=='+'||s.task==='compare_final'&&!['<','>','='].includes(match[2]))fail('Boss task/operator mismatch');answer=['+','-'].includes(match[2])?(match[2]==='+'?a+b:a-b):(a>b?'>':a<b?'<':'=');if(typeof answer==='number'&&!integer(answer))fail('Boss result exceeds range');}
   const task=s.task;if(!['count_mushrooms','addition_puzzle','compare_final'].includes(task))fail('Unsupported boss task');q(answer,typeof answer==='number'?choices(answer):signs,'step:'+(i+1));return {...s,...(task==='addition_puzzle'?{formula:s.formula??s.statement}:task==='compare_final'?{statement:s.statement??s.formula}:{}),step:i+1,answer};});
  validation={steps:compiled,allStepsVerified:true,isValid:true};screenId='03G';break;
 }
 case 'sort':{
  const seq = d.sequence ?? d.items;
  if(!Array.isArray(seq)||seq.length<2||seq.length>10||new Set(seq).size!==seq.length||seq.some((v:any)=>typeof v!=='number'||!Number.isInteger(v)||v<0||v>99))fail('Invalid sort sequence');
  if(d.sortVersion===2&&!['asc','desc'].includes(d.order))fail('Invalid sort order');const order=d.sortVersion===2&&d.order==='desc'?'desc':'asc';
  const sorted=[...seq].sort((a:number,b:number)=>order==='desc'?b-a:a-b);
  if(sorted.some((value:number,index:number)=>index>0&&Math.abs(value-sorted[index-1])!==1))fail('Sort sequence must be consecutive');
  d.sequence=sorted;
  validation={fullSequence:sorted,order,isValid:true};
  screenId='03D';
  sorted.forEach((value:number,index:number)=>q(value,sorted,'sequence:'+index));
  break;
 }
 default:fail('Unsupported mechanic');
 }
 const addition=ADDITION_LEVELS.find(level=>level.levelId===id);
 return {screenId,questions,blueprint:{levelId:id,worldId:addition?.worldId||'number_forest',order:addition?.order||1,nameVi:name||addition?.nameVi||'',cognitiveLevel:addition?.cognitiveLevel||1,cognitiveLabelVi:addition?.cognitiveLabelVi||'Chiếc lá',symbol:addition?.symbol||'leaf',mechanicType:mechanic as PrebuiltLevelBlueprint['mechanicType'],topic:addition?.topic||'',topicNumber:addition?.topicNumber||1,targetSkillId:addition?.targetSkillId||'',questionPromptVi:prompt||addition?.questionPromptVi||'',gameplayData:d,deterministicValidation:validation,starThresholds:addition?.starThresholds||{threeStarTimeSec:60,maxMistakesForThreeStars:0}}};
}
export function scoreContent(compiled:CompiledContent,answers:unknown){const a=object(answers);if(Object.keys(a).length!==compiled.questions.length||compiled.questions.some(q=>!Object.hasOwn(a,q.id)||!q.options.includes(a[q.id])))fail('Incomplete or invalid response');if(compiled.blueprint.mechanicType==='match_groups'&&!matchAnswersAreUnique(validateMatchGroups(compiled.blueprint.gameplayData),a,compiled.blueprint.levelId))fail('A number card cannot match two groups when slot reuse is disabled');if(compiled.blueprint.mechanicType==='match_picture_sum'&&!pictureSumAnswersAreUnique(validatePictureSums(compiled.blueprint.gameplayData),a,compiled.blueprint.levelId))fail('A result card cannot match two equations when slot reuse is disabled');return compiled.questions.every(q=>questionAccepts(q,a[q.id]));}
