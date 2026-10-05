import type { LearningAttemptEvent } from './index';
/** A quest is the latest failed FIRST attempt for each question, never local correction. */
export function remediationGroups(events:LearningAttemptEvent[]){
 const runs=new Map<string,{first:LearningAttemptEvent;lastTime:number}>();
 for(const event of events){if(event.practice||event.remediationQuestId)continue;const key=JSON.stringify([event.levelId,event.questionId,event.runId||event.eventId.split(':')[0]]),old=runs.get(key);if(!old)runs.set(key,{first:event,lastTime:event.timestamp});else{old.lastTime=Math.max(old.lastTime,event.timestamp);if(event.attemptNumber<old.first.attemptNumber||event.attemptNumber===old.first.attemptNumber&&event.timestamp<old.first.timestamp)old.first=event;}}
 const latest=new Map<string,{first:LearningAttemptEvent;lastTime:number}>();for(const run of runs.values()){const key=JSON.stringify([run.first.levelId,run.first.questionId,...((run.first.contentVersionId||run.first.levelId.startsWith('av_'))?[run.first.contentVersionId??null]:[])]),old=latest.get(key);if(!old||run.lastTime>=old.lastTime)latest.set(key,run);}
 const grouped=new Map<string,LearningAttemptEvent[]>();for(const {first} of latest.values()){if(first.isCorrect)continue;const key=JSON.stringify([first.levelId,...((first.contentVersionId||first.levelId.startsWith('av_'))?[first.contentVersionId??null]:[])]),list=grouped.get(key)||[];list.push(first);grouped.set(key,list);}
 return [...grouped].map(([,wrong])=>({levelId:wrong[0].levelId,...((wrong[0].contentVersionId||wrong[0].levelId.startsWith('av_'))?{contentVersionId:wrong[0].contentVersionId??null}:{}),questionIds:wrong.map(e=>e.questionId),questId:JSON.stringify([wrong[0].levelId,wrong.map(e=>e.eventId).sort()])}));
}
