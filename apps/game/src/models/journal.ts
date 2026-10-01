import { remediationGroups } from '../../../../packages/shared-types/src/remediation';
import type { LearningAttemptEvent } from '@math-for-kids/shared-types';
import { blueprintForLevel } from './regionPath';
export type RetryGroup={levelId:string;screenId:string;questionIds:string[];questId:string};
export function journalSnapshot(events:LearningAttemptEvent[],now=Date.now()){
 const practice=events.filter(event=>event.practice);
 const valid=events.filter(event=>{if(event.practice)return false;const level=blueprintForLevel(event.levelId)?.blueprint;if(!level)return false;const ids=level.mechanicType==='tap_count'?[level.levelId+':count']:level.mechanicType==='puzzle_gate'?Object.keys(level.deterministicValidation.slotsMapping||{}):level.mechanicType==='boss_review'?(level.deterministicValidation.steps as {step:number}[]).map(step=>level.levelId+':step:'+step.step):[level.levelId+':answer'];return ids.includes(event.questionId)&&event.skillId===level.targetSkillId&&event.cognitiveLevel===level.cognitiveLevel&&Number.isFinite(event.timeSpentMs)&&event.timeSpentMs>=0&&Number.isFinite(event.timestamp);});
 const runs=new Map<string,{first:LearningAttemptEvent;lastTime:number}>();
 for(const event of valid){const key=JSON.stringify([event.levelId,event.questionId,event.runId||event.eventId.split(':')[0]]),old=runs.get(key);
  if(!old)runs.set(key,{first:event,lastTime:event.timestamp});else{old.lastTime=Math.max(old.lastTime,event.timestamp);if(event.attemptNumber<old.first.attemptNumber||event.attemptNumber===old.first.attemptNumber&&event.timestamp<old.first.timestamp)old.first=event;}
 }
 const latest=new Map<string,{first:LearningAttemptEvent;lastTime:number}>();for(const run of runs.values()){const key=run.first.levelId+':'+run.first.questionId,old=latest.get(key);if(!old||run.lastTime>=old.lastTime)latest.set(key,run);}
 const retry=remediationGroups(valid).map(group=>({...group,screenId:blueprintForLevel(group.levelId)!.screenId}));
 const week=valid.filter(event=>event.timestamp>=now-7*86400000&&event.timestamp<=now),levels=[1,2,3].map(level=>{
  const records=[...latest.values()].map(run=>run.first).filter(event=>event.cognitiveLevel===level);return {level,correct:records.filter(event=>event.isCorrect).length,practising:records.filter(event=>!event.isCorrect).length,total:records.length};
 });
 return {practiceRuns:new Set(practice.map(e=>e.runId)).size,weekTimeMs:week.reduce((sum,event)=>sum+event.timeSpentMs,0),levels,retry};
}
