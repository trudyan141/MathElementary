import {createHash} from 'node:crypto';
import type {ChildProfile,LearningAttemptEvent} from '@math-for-kids/shared-types';
import seed from '../../../../docs/seed-levels-phase1.json';
import {validAttempt,validCompletion,validRemediation} from './learning-validation';
import {remediationGroups} from '../../../../packages/shared-types/src/remediation';
/** Rebuild rewards from answer proofs, never accept a guest's claimed balance. */
export function importProofs(profile:ChildProfile,sourceId:string,input:LearningAttemptEvent[]){
 if(!Array.isArray(input)||input.length>4000||input.some(event=>!event||!validAttempt(event,sourceId))||new Set(input.map(e=>e.eventId)).size!==input.length)throw new Error('Invalid import history');
 const events=input.map(event=>({...event,childId:profile.childId,eventId:profile.childId+':'+createHash('sha256').update(event.eventId).digest('hex')}));
 const completions:{levelId:string;runId:string}[]=[],quests:{questId:string;runId:string}[]=[];
 for(const level of seed.levels){const runs=[...new Set(events.filter(e=>e.levelId===level.levelId&&e.answer!==undefined).map(e=>e.runId||e.eventId))];const runId=runs.find(run=>validCompletion(events,level.levelId,run));if(!runId)break;
 completions.push({levelId:level.levelId,runId});profile.completedLevels.push(level.levelId);profile.currentLevel=level.levelId;profile.totalStars+=3;profile.totalAcorns+=30;
 if(level.levelId==='nf_010')profile.inventory.push('forest_badge');
 for(const run of runs){const runEvents=events.filter(e=>e.runId===run),firstTime=Math.min(...runEvents.map(e=>e.timestamp));const previous=events.filter(e=>e.runId!==run&&e.timestamp<=firstTime);
 for(const quest of remediationGroups(previous)){if(quest.levelId===level.levelId&&!quests.some(q=>q.questId===quest.questId)&&validRemediation(events,level.levelId,run,quest.questId)){quests.push({questId:quest.questId,runId:run});profile.totalAcorns+=run===runId?30:60;}}
 }
 }
 profile.completedQuestIds=quests.map(q=>q.questId);return {profile,events,completions,quests};
}
