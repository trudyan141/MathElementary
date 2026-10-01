import {isPractice,practiceExpected} from '../../../../packages/shared-types/src/practice';
import type { LearningAttemptEvent } from '@math-for-kids/shared-types';
import seed from '../../../../docs/seed-levels-phase1.json';
import { remediationGroups } from '../../../../packages/shared-types/src/remediation';
export function expectedFor(levelId: string, questionId: string): string | number | undefined {
  const level=seed.levels.find(row=>row.levelId===levelId); if(!level) return;
  const validation=level.deterministicValidation as Record<string, unknown>;
  if(level.mechanicType==='tap_count' && questionId===levelId+':count') return Number(validation.expectedAnswer);
  if(level.mechanicType==='puzzle_gate') return (validation.slotsMapping as Record<string,string>)?.[questionId]?.replace('shape_','');
  if(level.mechanicType==='boss_review') {
    const step=(validation.steps as {step:number;answer:string|number}[]).find(row=>questionId===levelId+':step:'+row.step);return step?.answer;
  }
  if(questionId!==levelId+':answer') return;
  return (validation.expectedAnswer ?? validation.correctSide ?? validation.expectedSign ?? validation.missingNumber) as string | number | undefined;
}
export function questionIds(levelId: string): string[] {
  const level=seed.levels.find(row=>row.levelId===levelId); if(!level) return [];
  if(level.mechanicType==='tap_count') return [levelId+':count'];
  if(level.mechanicType==='puzzle_gate') return Object.keys(level.deterministicValidation.slotsMapping || {});
  if(level.mechanicType==='boss_review') return (level.deterministicValidation.steps || []).map(step=>levelId+':step:'+step.step);
  return [levelId+':answer'];
}
export function validAttempt(event: LearningAttemptEvent, childId: string) {
  if(event.practice&&!isPractice(event.practice,event.levelId))return false;
  const level=seed.levels.find(row=>row.levelId===event.levelId), expected=event.practice?practiceExpected(event.practice,event.questionId):expectedFor(event.levelId,event.questionId);
  return Boolean(level && event.childId===childId && typeof event.eventId==='string' && event.eventId.length>0 && event.eventId.length<=180 && expected!==undefined &&
    (event.runId===undefined||typeof event.runId==='string'&&event.runId.length>0&&event.runId.length<=150)&&event.interactionType===level.mechanicType&&
    event.skillId===level.targetSkillId && event.cognitiveLevel===level.cognitiveLevel && typeof event.isCorrect==='boolean' &&
    Number.isInteger(event.attemptNumber) && event.attemptNumber>0 && Number.isFinite(event.timestamp) &&
    Number.isInteger(event.timeSpentMs) && event.timeSpentMs>=0 && Number.isInteger(event.hintsUsed) && event.hintsUsed>=0 &&
    ((event.answer===undefined&&!event.practice) || (typeof event.answer==='string'||typeof event.answer==='number'&&Number.isFinite(event.answer)) && event.isCorrect===(event.answer===expected)));
}
export function validCompletion(events: LearningAttemptEvent[], levelId: string, runId: string) {
  if(events.some(e=>e.practice&&e.levelId===levelId&&e.runId===runId))return false;
  const relevant=events.filter(event=>!event.practice&&event.levelId===levelId&&event.answer!==undefined), run=relevant.filter(event=>(event.runId||event.eventId)===runId);
  const latest=new Map<string,LearningAttemptEvent>(); relevant.forEach(event=>{const old=latest.get(event.questionId);if(!old||event.timestamp>old.timestamp||event.timestamp===old.timestamp&&event.attemptNumber>old.attemptNumber)latest.set(event.questionId,event);});
  return run.length>0 && run.every(event=>event.isCorrect) && questionIds(levelId).every(id=>latest.get(id)?.isCorrect);
}
export function validRemediation(events:LearningAttemptEvent[],levelId:string,runId:string,questId:string){
 const run=events.filter(e=>!e.practice&&e.levelId===levelId&&e.runId===runId&&e.answer!==undefined);
 if(!run.length||run.some(e=>!e.isCorrect)||!validCompletion(events,levelId,runId))return false;
 const firstTime=Math.min(...run.map(e=>e.timestamp));
 const previous=events.filter(e=>e.answer!==undefined&&e.runId!==runId&&e.timestamp<=firstTime);
 const quest=remediationGroups(previous).find(q=>q.levelId===levelId&&q.questId===questId);
 return Boolean(quest&&quest.questionIds.every(id=>run.some(e=>e.questionId===id)));
}
