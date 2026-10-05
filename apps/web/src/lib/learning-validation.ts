import {isPractice,practiceExpected,practiceBlueprint} from '../../../../packages/shared-types/src/practice';
import {compileContent,questionAccepts} from '../../../../packages/shared-types/src/content-runtime';
import type { LearningAttemptEvent,PrebuiltLevelBlueprint } from '@math-for-kids/shared-types';
import seed from '../../../../docs/seed-levels-phase1.json';
import { remediationGroups } from '../../../../packages/shared-types/src/remediation';
import { ADDITION_LEVELS } from '../../../../packages/shared-types/src/addition-island';
const staticLevels:any[]=[...seed.levels,...ADDITION_LEVELS];
const multiQuestionMechanics=new Set(['place_value','measure_length','clock_hour','calendar_day','spatial_blocks','bus_trip','task_variant','review_manifest','select_extreme','count_composite','count_by_category','count_life_shapes','match_groups','match_picture_sum']);
function canonicalQuestionId(level:PrebuiltLevelBlueprint|undefined,id:string){
  return level?.mechanicType==='puzzle_gate'&&Object.hasOwn(level.deterministicValidation.slotsMapping||{},id)?level.levelId+':'+id:id;
}
export function expectedFor(levelId: string, questionId: string): string | number | undefined {
  const level=staticLevels.find(row=>row.levelId===levelId); if(!level) return;
  const validation=level.deterministicValidation as Record<string, unknown>;
  if(multiQuestionMechanics.has(level.mechanicType)){
    try{return compileContent(levelId,level.mechanicType,level.gameplayData).questions.find(q=>q.id===questionId)?.expected;}catch{return;}
  }
  if(level.mechanicType==='tap_count' && questionId===levelId+':count') return Number(validation.expectedAnswer);
  if(level.mechanicType==='puzzle_gate') return (validation.slotsMapping as Record<string,string>)?.[questionId]?.replace('shape_','');
  if(level.mechanicType==='boss_review') {
    const step=(validation.steps as {step:number;answer:string|number}[]).find(row=>questionId===levelId+':step:'+row.step);return step?.answer;
  }
  if(questionId!==levelId+':answer') return;
  return (validation.expectedAnswer ?? validation.correctSide ?? validation.expectedSign ?? validation.missingNumber) as string | number | undefined;
}
export function questionIds(levelId: string,base?:PrebuiltLevelBlueprint): string[] {
  if(base?.levelId===levelId){try{return compileContent(levelId,base.mechanicType,base.gameplayData,base.questionPromptVi,base.nameVi).questions.map(q=>q.id);}catch{return [];}}
  const level=staticLevels.find(row=>row.levelId===levelId); if(!level) return [];
  if(multiQuestionMechanics.has(level.mechanicType)){
    try{return compileContent(levelId,level.mechanicType,level.gameplayData).questions.map(q=>q.id);}catch{return [];}
  }
  if(level.mechanicType==='tap_count') return [levelId+':count'];
  if(level.mechanicType==='puzzle_gate') return Object.keys(level.deterministicValidation.slotsMapping || {});
  if(level.mechanicType==='boss_review') return (level.deterministicValidation.steps || []).map((step:any)=>levelId+':step:'+step.step);
  return [levelId+':answer'];
}
export function validAttempt(event: LearningAttemptEvent, childId: string,base?:PrebuiltLevelBlueprint) {
  if(base?.levelId===event.levelId){
    try{
      if(base.contentVersionId&&event.contentVersionId!==base.contentVersionId||event.practice&&(!isPractice(event.practice,event.levelId)||event.practice.version===3&&event.practice.contentVersionId!==base.contentVersionId))return false;
      const level=event.practice?practiceBlueprint(event.levelId,event.practice,base):base;
      if(level.mechanicType==='sort'){
        const seq=(level.gameplayData.sequence??level.gameplayData.items??level.deterministicValidation.fullSequence) as unknown;
        const match=/:sequence:(\d+)$/.exec(event.questionId);
        if(!Array.isArray(seq)||!match||new Set(seq).size!==seq.length||seq.some(value=>typeof value!=='number'||!Number.isInteger(value)))return false;
        const index=Number(match[1]),expected=seq[index];
        return Number.isInteger(index)&&index>=0&&index<seq.length&&seq.includes(event.answer)&&event.childId===childId&&event.questionId===event.levelId+':sequence:'+index&&event.isCorrect===(event.answer===expected)&&typeof event.eventId==='string'&&event.eventId.length>0&&event.eventId.length<=180&&(event.runId===undefined||typeof event.runId==='string'&&event.runId.length>0&&event.runId.length<=150)&&event.interactionType==='sort'&&event.skillId===level.targetSkillId&&event.cognitiveLevel===level.cognitiveLevel&&Number.isInteger(event.attemptNumber)&&event.attemptNumber>0&&Number.isFinite(event.timestamp)&&Number.isInteger(event.timeSpentMs)&&event.timeSpentMs>=0&&Number.isInteger(event.hintsUsed)&&event.hintsUsed>=0;
      }
      const q=compileContent(level.levelId,level.mechanicType,level.gameplayData).questions.find(q=>q.id===canonicalQuestionId(level,event.questionId));
      return Boolean(q&&q.options.includes(event.answer as string|number)&&event.childId===childId&&typeof event.eventId==='string'&&event.eventId.length>0&&event.eventId.length<=180&&
        (event.runId===undefined||typeof event.runId==='string'&&event.runId.length>0&&event.runId.length<=150)&&event.interactionType===level.mechanicType&&
        event.skillId===level.targetSkillId&&event.cognitiveLevel===level.cognitiveLevel&&typeof event.isCorrect==='boolean'&&event.isCorrect===questionAccepts(q,event.answer)&&
        Number.isInteger(event.attemptNumber)&&event.attemptNumber>0&&Number.isFinite(event.timestamp)&&Number.isInteger(event.timeSpentMs)&&event.timeSpentMs>=0&&Number.isInteger(event.hintsUsed)&&event.hintsUsed>=0);
    }catch{return false;}
  }
  if(event.practice&&!isPractice(event.practice,event.levelId))return false;
  const level=staticLevels.find(row=>row.levelId===event.levelId);
  if(event.practice?.version===3&&event.practice.contentVersionId!==level?.contentVersionId)return false;
  let expected:string|number|undefined;
  try{expected=event.practice?practiceExpected(event.practice,event.questionId):expectedFor(event.levelId,event.questionId);}catch{return false;}
  return Boolean(level && event.childId===childId && typeof event.eventId==='string' && event.eventId.length>0 && event.eventId.length<=180 && expected!==undefined &&
    (event.runId===undefined||typeof event.runId==='string'&&event.runId.length>0&&event.runId.length<=150)&&event.interactionType===level.mechanicType&&
    event.skillId===level.targetSkillId && event.cognitiveLevel===level.cognitiveLevel && typeof event.isCorrect==='boolean' &&
    Number.isInteger(event.attemptNumber) && event.attemptNumber>0 && Number.isFinite(event.timestamp) &&
    Number.isInteger(event.timeSpentMs) && event.timeSpentMs>=0 && Number.isInteger(event.hintsUsed) && event.hintsUsed>=0 &&
    ((event.answer===undefined&&!event.practice) || (typeof event.answer==='string'||typeof event.answer==='number'&&Number.isFinite(event.answer)) && event.isCorrect===(event.answer===expected)));
}
export function validCompletion(events: LearningAttemptEvent[], levelId: string, runId: string,base?:PrebuiltLevelBlueprint,allowPractice=false) {
  if(!allowPractice&&events.some(e=>e.practice&&e.levelId===levelId&&e.runId===runId))return false;
  const relevant=events.filter(event=>(allowPractice||!event.practice)&&event.levelId===levelId&&event.answer!==undefined&&(!base||event.contentVersionId===base.contentVersionId)), run=relevant.filter(event=>(event.runId||event.eventId)===runId);
  let effectiveBase=base;
  if(allowPractice&&run.some(event=>event.practice)){
    const descriptor=run[0]?.practice;
    if(!descriptor||!isPractice(descriptor,levelId)||run.some(event=>!event.practice||event.practice.version!==descriptor.version||event.practice.seed!==descriptor.seed||event.practice.rank!==descriptor.rank||event.practice.contentVersionId!==descriptor.contentVersionId||event.practice.levelId!==levelId))return false;
    try{effectiveBase=practiceBlueprint(levelId,descriptor,base);}catch{return false;}
  }
  const required=questionIds(levelId,effectiveBase);
  const latest=new Map<string,LearningAttemptEvent>(); run.forEach(event=>{const id=canonicalQuestionId(effectiveBase,event.questionId),old=latest.get(id);if(!old||event.timestamp>old.timestamp||event.timestamp===old.timestamp&&event.attemptNumber>old.attemptNumber)latest.set(id,event);});
  const complete=run.length>0 && required.length>0 && required.every(id=>latest.get(id)?.isCorrect);
  if(!complete)return false;
  if(base?.mechanicType==='match_groups'){
    const correctAnswers=required.map(id=>latest.get(id)?.answer);
    if(base.gameplayData.reusePolicy==='unique_slot'&&new Set(correctAnswers).size!==correctAnswers.length)return false;
  }
  if(base?.mechanicType==='match_picture_sum'){
    const correctAnswers=required.map(id=>latest.get(id)?.answer);
    if(base.gameplayData.reusePolicy==='unique_slot'&&new Set(correctAnswers).size!==correctAnswers.length)return false;
  }
  return true;
}
export function validRemediation(events:LearningAttemptEvent[],levelId:string,runId:string,questId:string,base?:PrebuiltLevelBlueprint){
 const run=events.filter(e=>!e.practice&&e.levelId===levelId&&e.runId===runId&&e.answer!==undefined);
 if(!run.length)return false;
 const firstTime=Math.min(...run.map(e=>e.timestamp));
 const previous=events.filter(e=>e.answer!==undefined&&e.runId!==runId&&e.timestamp<=firstTime);
 const quest=remediationGroups(previous).find(q=>q.levelId===levelId&&q.questId===questId);
 const latest=new Map<string,LearningAttemptEvent>();for(const event of run){const old=latest.get(event.questionId);if(!old||event.timestamp>old.timestamp||event.timestamp===old.timestamp&&event.attemptNumber>old.attemptNumber)latest.set(event.questionId,event);}
 // A mailbox retry intentionally contains only the failed questions from its source run.
 // Validate those questions, while rejecting extra questions or events from a different quest.
 return Boolean(quest&&(!levelId.startsWith('av_')||run.every(event=>(event.contentVersionId??null)===quest.contentVersionId))&&quest.questionIds.length>0&&run.every(event=>event.remediationQuestId===questId&&quest.questionIds.includes(event.questionId))&&quest.questionIds.every(id=>latest.get(id)?.isCorrect));
}
