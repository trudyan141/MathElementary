import {compilePhase3,PHASE3_SCREENS} from '../../../../packages/shared-types/src/phase3-games';
import {lifeQuestions,validateLife} from '../../../../packages/shared-types/src/count-life-shapes';
import {categoryQuestions,validateCategories} from '../../../../packages/shared-types/src/count-category';
import {compositeQuestions,validateComposite} from '../../../../packages/shared-types/src/composite-shapes';
import type {PracticeDescriptor} from '../../../../packages/shared-types/src/practice';
import type { PrebuiltLevelBlueprint } from '@math-for-kids/shared-types';
import { blueprintForLevel } from './regionPath';
import {compileContent} from '../../../../packages/shared-types/src/content-runtime';
import {matchQuestions,validateMatchGroups} from '../../../../packages/shared-types/src/match-groups';
import {pictureSumQuestions,validatePictureSums} from '../../../../packages/shared-types/src/picture-sums';
let lastLifeCorrectOptionIndex=-1;
function randomizeLifeOptions(options:number[],expected:number){
  if(options.length<2||!options.includes(expected))return options;
  const previous=lastLifeCorrectOptionIndex;
  let answerIndex=Math.floor(Math.random()*options.length);
  // Usually move the answer to a different slot; allow an occasional repeat
  // so the child cannot rely on a rigid left-right pattern either.
  if(previous>=0&&Math.random()>=0.15){
    const alternatives=Array.from({length:options.length},(_,index)=>index).filter(index=>index!==previous);
    answerIndex=alternatives[Math.floor(Math.random()*alternatives.length)];
  }
  const distractors=options.filter(option=>option!==expected);
  for(let i=distractors.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[distractors[i],distractors[j]]=[distractors[j],distractors[i]];}
  distractors.splice(answerIndex,0,expected);
  lastLifeCorrectOptionIndex=answerIndex;
  return distractors;
}
export type LessonAnswer = number | string;
export type LessonQuestion = { id: string; kind: string; expected: LessonAnswer; acceptedAnswers?:LessonAnswer[]; options: LessonAnswer[]; prompt: string; data: Record<string, unknown>; moves: number };
export function lessonQuestions(levelId: string,practice?:PracticeDescriptor,displaySeed=0,baseBlueprint?:PrebuiltLevelBlueprint): LessonQuestion[] {
  const compiledBase=baseBlueprint?compileContent(baseBlueprint.levelId,baseBlueprint.mechanicType,baseBlueprint.gameplayData,baseBlueprint.questionPromptVi,baseBlueprint.nameVi):undefined;
  const mapped=compiledBase?{blueprint:{...baseBlueprint!,gameplayData:compiledBase.blueprint.gameplayData,deterministicValidation:compiledBase.blueprint.deterministicValidation},screenId:compiledBase.screenId}:blueprintForLevel(levelId,practice); if(!mapped) throw new Error('Unknown lesson');
  const level=mapped.blueprint as PrebuiltLevelBlueprint, d=level.gameplayData, v=level.deterministicValidation;
  if(level.mechanicType==='tap_count'&&d.countVersion===2&&d.countMode==='choose')return compileContent(levelId,level.mechanicType,d).questions.map(q=>({...q,kind:'task_variant',prompt:level.questionPromptVi,data:{...d,mode:'count_objects'},moves:0}));
  if(PHASE3_SCREENS[level.mechanicType])return compilePhase3(levelId,level.mechanicType,d).questions.map((q,index)=>{
    const options=[...q.options];if(q.data.adventureVersion===2||q.data.riverVersion===1){const seedIndex=q.data.activity==='delivery'?0:index;let state=(practice?.seed??displaySeed)^((seedIndex+1)*2654435761);for(let i=options.length-1;i>0;i--){state=(Math.imul(state,1664525)+1013904223)>>>0;const j=Math.floor(state/4294967296*(i+1));[options[i],options[j]]=[options[j],options[i]];}}
    return {...q,options,kind:level.mechanicType,data:q.data,moves:0};
  });
  if(level.mechanicType==='count_life_shapes')return lifeQuestions(levelId,validateLife(d)).map(q=>({...q,options:randomizeLifeOptions(q.options,q.expected),kind:'count-life-shapes',data:{...d,targetShape:q.shape},moves:0}));
  if(level.mechanicType==='count_by_category')return categoryQuestions(levelId,validateCategories(d)).map(q=>({...q,kind:'count-category',data:{...d,groupId:q.groupId},moves:0}));
  if(level.mechanicType==='count_composite'){return compositeQuestions(levelId,validateComposite(d)).map(q=>({...q,kind:'count-composite',data:{...d,targetShape:q.shape},moves:0}));}
  if(level.mechanicType==='match_groups')return matchQuestions(levelId,validateMatchGroups(d)).map(q=>({...q,kind:'match-group',data:{...d,groupId:q.groupId,assetId:q.assetId},moves:0}));
  if(level.mechanicType==='match_picture_sum')return pictureSumQuestions(levelId,validatePictureSums(d)).map(q=>({...q,kind:'match-picture-sum',data:{...d,rowId:q.rowId,a:q.a,b:q.b,tokenAssetId:q.tokenAssetId},moves:0}));
  if(level.mechanicType==='select_extreme'){
    const compiled=compileContent(levelId,level.mechanicType,d,level.questionPromptVi,level.nameVi);
    return compiled.questions.map(q=>({...q,kind:'select-extreme',prompt:compiled.blueprint.questionPromptVi,data:compiled.blueprint.gameplayData,moves:0}));
  }
  const options=(answer:number)=>[answer-1,answer,answer+1].filter(n=>n>=0&&n<=10);
  const make=(kind:string,expected:LessonAnswer,choices:LessonAnswer[],moves=0,data=d):LessonQuestion=>({id:levelId+':answer',kind,expected,options:choices,prompt:level.questionPromptVi,data,moves});
  if(mapped.screenId==='03C') {
    if(v.correctSide){const question=make('compare-side',String(v.correctSide),['left','right']);if(d.compareVersion===2&&d.sideTarget==='min')question.prompt='Con chọn nhóm có ít đồ vật hơn nhé.';return [question];}
    return [make('compare-sign',String(v.expectedSign),['>','<','='])];
  }
  if(mapped.screenId==='03A'&&d.deliveryContext==='river_gift'&&d.deliveryVersion===2)return [make('remove',Number(v.expectedAnswer),options(Number(v.expectedAnswer)),Number(d.removeCount),d)].map(q=>({...q,prompt:`Con tặng Vịt ${d.removeCount} quả táo nhé.`}));
  if(mapped.screenId==='03A'&&d.deliveryContext==='river_gift')return compileContent(levelId,level.mechanicType,d).questions.map((q,i)=>({...q,kind:i===0?'river-gift':'river-remainder',prompt:i===0?`Con tặng Vịt ${d.removeCount} quả táo rồi chạm nút hoàn thành nhé.`:'Con đếm táo trong giỏ Rái Cá và chọn số còn lại nhé.',data:d,moves:0}));
  if(mapped.screenId==='03A') return [make(v.operation==='addition'?'combine':'remove',Number(v.expectedAnswer),options(Number(v.expectedAnswer)),Number(d.addCount??d.removeCount??0))];
  if(mapped.screenId==='03B') {
    const compiled=compileContent(levelId,'number_line',d);
    const indices=compiled.blueprint.deterministicValidation.missingIndices as number[];
    return compiled.questions.map((q,i)=>({...q,kind:'number-line',prompt:level.questionPromptVi,data:{...d,stoneIndex:indices[i]},moves:0}));
  }
  if(mapped.screenId==='03E') return [make('story',Number(v.expectedAnswer),options(Number(v.expectedAnswer)))];
  if(mapped.screenId==='03G') return (v.steps as {step:number;task:string;answer:LessonAnswer;formula?:string;statement?:string}[]).map(step=>({
    id:levelId+':step:'+step.step,kind:step.task==='count_mushrooms'?'boss-count':step.task==='addition_puzzle'?'boss-add':'boss-compare',expected:step.answer,
    options:typeof step.answer==='number'?options(step.answer):['>','<','='],prompt:step.task==='count_mushrooms'?'Con đếm những cây nấm rồi chọn số nhé.':step.formula?`Con tính ${step.formula.split('=')[0].trim()} được mấy?`:`Con chọn dấu cho ${step.statement?.replace(/[<>=]/g,'và')} nhé.`,
    data:{...step},moves:step.task==='count_mushrooms'?Number(step.answer):0 }));
  return [];
}
export class LessonSession {
  readonly questions: LessonQuestion[];
  readonly active: LessonQuestion[];
  readonly outcomes=new Map<string,boolean>();
  readonly moved=new Set<number>();
  index=0;
  constructor(readonly levelId:string,retryIds?:string[],practice?:PracticeDescriptor,readonly immediatelyRepeatWrongQuestion=true,displaySeed=0,baseBlueprint?:PrebuiltLevelBlueprint) {
    this.questions=lessonQuestions(levelId,practice,displaySeed,baseBlueprint);
    if(!this.questions.length) throw new Error('Unsupported lesson');
    if(retryIds&&(!retryIds.length||new Set(retryIds).size!==retryIds.length||retryIds.some(id=>!this.questions.some(q=>q.id===id)))) throw new Error('Invalid retry queue');
    this.active=retryIds?this.questions.filter(q=>retryIds.includes(q.id)):this.questions;
    // Wrong-only retry of the remainder starts from the same already-given gift.
    if(this.current?.kind==='river-remainder')for(let i=0;i<Number(this.current.data.removeCount);i++)this.moved.add(i);
  }
  get current(){return this.active[this.index];}
  get finished(){return this.index>=this.active.length;}
  transfer(id:number){
    if(this.finished||this.current.kind!=='river-gift'||!Number.isInteger(id)||id<0||id>=Number(this.current.data.initialCount))return false;
    this.moved.has(id)?this.moved.delete(id):this.moved.add(id);return true;
  }
  move(id:number){if(this.finished||!Number.isInteger(id)||id<0||id>=Number(this.current.kind==='remove'?this.current.data.initialCount:this.current.moves)||this.moved.size>=this.current.moves||this.moved.has(id))return false;this.moved.add(id);return true;}
  answer(value:LessonAnswer){
    if(this.finished||this.moved.size<this.current.moves||!this.current.options.includes(value))return {accepted:false,correct:false,finished:this.finished};
    const river=this.current.data.deliveryContext==='river_gift';
    if(this.current.kind==='river-gift'&&value!==this.moved.size)return {accepted:false,correct:false,finished:false};
    const correct=(this.current.acceptedAnswers||[this.current.expected]).includes(value);
    // A wrong answer is an attempt on the current question, not permission to advance.
    if(correct){this.outcomes.set(this.current.id,true);this.index++;}
    else{this.outcomes.set(this.current.id,false);if(!river&&!this.immediatelyRepeatWrongQuestion)this.index++;}
    if(!river||this.finished)this.moved.clear();return {accepted:true,correct,finished:this.finished};
  }
}
