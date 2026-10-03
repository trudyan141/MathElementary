import type { LearningAttemptEvent } from './index';
/** A quest is the latest failed FIRST attempt for each question, never local correction. */
export function remediationGroups(events:LearningAttemptEvent[]){
 const runs=new Map<string,{first:LearningAttemptEvent;lastTime:number}>();
 for(const event of events){if(event.practice||event.remediationQuestId)continue;const key=JSON.stringify([event.levelId,event.questionId,event.runId||event.eventId.split(':')[0]]),old=runs.get(key);if(!old)runs.set(key,{first:event,lastTime:event.timestamp});else{old.lastTime=Math.max(old.lastTime,event.timestamp);if(event.attemptNumber<old.first.attemptNumber||event.attemptNumber===old.first.attemptNumber&&event.timestamp<old.first.timestamp)old.first=event;}}
 const latest=new Map<string,{first:LearningAttemptEvent;lastTime:number}>();for(const run of runs.values()){const key=JSON.stringify([run.first.levelId,run.first.questionId]),old=latest.get(key);if(!old||run.lastTime>=old.lastTime)latest.set(key,run);}
 const grouped=new Map<string,LearningAttemptEvent[]>();for(const {first} of latest.values()){if(first.isCorrect)continue;const list=grouped.get(first.levelId)||[];list.push(first);grouped.set(first.levelId,list);}
 return [...grouped].map(([levelId,wrong])=>({levelId,questionIds:wrong.map(e=>e.questionId),questId:JSON.stringify([levelId,wrong.map(e=>e.eventId).sort()])}));
}
