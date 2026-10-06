import type Phaser from 'phaser';
import type { PrebuiltLevelBlueprint, LearningAttemptEvent } from '@math-for-kids/shared-types';
import { compileContent, CONTENT_RUNTIME_REVISION } from '../../../../packages/shared-types/src/content-runtime';
export const isPreviewWindow=()=>typeof location!=='undefined'&&location.pathname.endsWith('/preview.html');
export interface PinnedContext {
 mode:'preview'|'first'|'retry'|'practice'; blueprint:PrebuiltLevelBlueprint; versionId:string;
 heroId:string; thumbnail?:boolean; sessionId?:string; exam?:any; runId?:string; itemId?:string; itemIndex?:number;
 bossRounds?:Array<{levelId:string;contentVersionId:string;answers:Record<string,string|number>}>;
 answers:Record<string,string|number>; startedAt:number; finish:(answers:Record<string,string|number>,scene?:Phaser.Scene)=>Promise<void>;
}
let current:PinnedContext|undefined;
export const pinned=()=>current;
export function setPinned(value:PinnedContext|undefined){current=value;}
export function pinnedBlueprint(levelId?:string){if(!current||levelId&&current.blueprint.levelId!==levelId)return undefined;const c=compileContent(current.blueprint.levelId,current.blueprint.mechanicType,current.blueprint.gameplayData,current.blueprint.questionPromptVi,current.blueprint.nameVi);return {blueprint:{...current.blueprint,gameplayData:c.blueprint.gameplayData,deterministicValidation:c.blueprint.deterministicValidation},screenId:c.screenId};}
export function recordPinned(event:LearningAttemptEvent){const c=current;if(!c)return false;const id=event.questionId.startsWith(c.blueprint.levelId+':')?event.questionId:c.blueprint.levelId+':'+event.questionId;if((c.mode==='preview'||!Object.hasOwn(c.answers,id))&&event.answer!==undefined)c.answers[id]=event.answer;return true;}
export function leavePinned(scene:Phaser.Scene){const c=current;if(!c)return false;if(c.mode==='preview'){window.dispatchEvent(new CustomEvent('preview-closed'));scene.scene.stop();}else{current=undefined;scene.scene.start('ExamLevelPathScene',{exam:c.exam,runId:c.runId,mode:c.mode,selectedItemIndex:c.itemIndex});}return true;}
export function finishPinned(scene:Phaser.Scene){const c=current;if(!c)return false;
 const send=async()=>{if(!scene.sys.isActive()||current!==c)return;try{await c.finish({...c.answers},scene);if(current!==c)return;if(c.mode==='preview'){scene.input.enabled=false;return;}current=undefined;scene.scene.start('ExamLevelPathScene',{exam:c.exam,runId:c.runId,mode:c.mode,completedItemIndex:c.itemIndex});}
 catch{if(!scene.sys.isActive()||current!==c)return;scene.add.text(scene.scale.width/2,930,'Chưa lưu được câu trả lời. Chạm để thử lại.',{fontSize:'30px',color:'#5C3D2E'}).setOrigin(.5);const retry=scene.add.zone(scene.scale.width/2,930,700,110).setInteractive({useHandCursor:true});retry.once('pointerup',()=>{retry.destroy();void send();});}};
 scene.time.delayedCall(600,()=>void send());return true;
}
export { CONTENT_RUNTIME_REVISION };
