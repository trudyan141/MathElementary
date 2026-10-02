import { gameApi } from './api';
import { apiUrl } from './apiUrl';
import { setPinned } from './pinnedRuntime';
import { compileContent } from '../../../../packages/shared-types/src/content-runtime';
import {extremePracticeContent} from '../../../../packages/shared-types/src/extreme-practice-content';
import { safeUUID } from '@math-for-kids/shared-types';
export async function examRequest(assignmentId:string,body?:Record<string,unknown>){const childId=gameApi.getProfile().childId;const r=await fetch(apiUrl(`/api/learning/inbox/${encodeURIComponent(assignmentId)}/runs${body?'':'?childId='+encodeURIComponent(childId)}`),body?{method:'POST',credentials:'include',headers:{'Content-Type':'application/json'},body:JSON.stringify({...body,childId})}:{credentials:'include'});const b=await r.json();if(!r.ok)throw Error(b.error||'Exam unavailable');if(gameApi.getProfile().childId!==childId)throw Error('Profile changed');return b;}
export async function openExamItem(scene:Phaser.Scene,exam:any,index:number,mode='first',existingRunId?:string,canEnter:()=>boolean=()=>scene.sys.isActive()){
 const item=exam.items[index];let compiled=compileContent(item.blueprintId,item.mechanicType,item.gameplayPayload,item.questionPromptVi,item.nameVi||exam.titleVi);
 const run=await examRequest(exam.assignmentId,{action:'start',mode,runId:existingRunId||safeUUID()});if(!canEnter())return;
 compiled=extremePracticeContent(compiled,mode,run.runId);
 if(!run.requiredItemIds.includes(item.itemId))throw Error('Câu này không thuộc lượt chơi');
 const childId=gameApi.getProfile().childId;
 setPinned({mode:mode as 'first',blueprint:compiled.blueprint,heroId:gameApi.getChosenAvatarId(),versionId:item.blueprintVersionId,runId:run.runId,itemId:item.itemId,itemIndex:index,exam,answers:{...(run.carryForward?.[item.itemId]||{})},startedAt:Date.now(),finish:async answers=>{if(gameApi.getProfile().childId!==childId)throw Error('Profile changed');await examRequest(exam.assignmentId,{action:'answer',runId:run.runId,itemId:item.itemId,answers});}});
 const carried=run.carryForward?.[item.itemId]||{};const retryQuestionIds=mode==='retry'?compiled.questions.filter(q=>!Object.hasOwn(carried,q.id)).map(q=>compiled.screenId==='03F'?q.id.slice(item.blueprintId.length+1):q.id):undefined;
 scene.scene.start('Gameplay'+compiled.screenId+'Scene',{levelId:item.blueprintId,retryQuestionIds});
}
