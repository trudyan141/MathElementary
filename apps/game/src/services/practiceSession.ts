import Phaser from 'phaser';
import {blueprintForLevel} from '../models/regionPath';
import {isPractice,type PracticeDescriptor} from '../../../../packages/shared-types/src/practice';
import {gameApi} from './api';
import {selectFreshPracticeSteps,practiceSignature,type VarietyHistory} from '../../../../packages/shared-types/src/practice-variety';
export interface SavedPractice {practice:PracticeDescriptor;retryQuestionIds?:string[];finished?:boolean}
const memory=new Map<string,SavedPractice>(),varietyMemory=new Map<string,VarietyHistory>();
const key=(levelId:string)=>'math_kids_practice_'+gameApi.getProfile().childId+'_'+levelId;
export function savedPractice(levelId:string):SavedPractice|undefined {
 try {const value=memory.get(key(levelId))||JSON.parse(localStorage.getItem(key(levelId))||'null');if(value&&isPractice(value.practice,levelId)&&(!value.retryQuestionIds||Array.isArray(value.retryQuestionIds)&&value.retryQuestionIds.every((id:unknown)=>typeof id==='string')))return value;}catch{}
}
export function savePractice(practice:PracticeDescriptor,retryQuestionIds?:string[],finished=false){
 if(!isPractice(practice,practice.levelId))throw new Error('Invalid practice');
 const value={practice,finished,...(retryQuestionIds?.length?{retryQuestionIds}:{})};memory.set(key(practice.levelId),value);
 try{localStorage.setItem(key(practice.levelId),JSON.stringify(value));}catch{/* Session memory preserves playability when storage is full. */}
}
function* preparePractice(levelId:string,base?:{contentVersionId?:string}):Generator<void,PracticeDescriptor> {
 const previous=savedPractice(levelId)?.practice.seed;
  let seed = (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function')
    ? crypto.getRandomValues(new Uint32Array(1))[0]
    : Math.floor(Math.random() * 0xffffffff);
  if (seed === previous) seed = (seed + 1) >>> 0;
 const contentVersionId=(base||blueprintForLevel(levelId)?.blueprint)?.contentVersionId;
 let practice:PracticeDescriptor={version:base&&!contentVersionId?1:2,seed,levelId,...(contentVersionId?{contentVersionId}:{})};
 const authored=blueprintForLevel(levelId,undefined,contentVersionId)?.blueprint||(base&&'levelId'in base&&base.levelId===levelId&&'gameplayData'in base?base as import('../../../../packages/shared-types/src/index').PrebuiltLevelBlueprint:undefined);
 if(!authored)throw Error('Published or historical blueprint unavailable');
 if(authored){
  const historyKey=key(levelId)+'_variety';let history:VarietyHistory=varietyMemory.get(historyKey)||{used:[],cycle:0};
  try{const saved=varietyMemory.has(historyKey)?null:JSON.parse(localStorage.getItem(historyKey)||'null');if(saved&&Array.isArray(saved.used)&&saved.used.every((v:unknown)=>typeof v==='string')&&Number.isInteger(saved.cycle))history=saved;}catch{}
  const prior=savedPractice(levelId)?.practice;
  if(prior)try{const previous=blueprintForLevel(levelId,prior)?.blueprint;if(previous){const signature=practiceSignature(previous);if(history.format!==3||prior.version!==3)history.used.push(signature);history.last=signature;}}catch{}
  if(history.format!==3){const seen=new Set<string>();for(const event of gameApi.getHistory().filter(e=>e.levelId===levelId&&e.practice)){const p=event.practice!;const key=JSON.stringify(p);if(seen.has(key))continue;seen.add(key);try{const old=blueprintForLevel(levelId,p)?.blueprint;if(old)history.used.push(practiceSignature(old));}catch{}}}
  const selected=yield* selectFreshPracticeSteps(authored,history,seed);practice=selected.practice;
  varietyMemory.set(historyKey,selected.history);
  try{localStorage.setItem(historyKey,JSON.stringify(selected.history));}catch{/* Storage failure must not freeze a playable session. */}
 }
 savePractice(practice);return practice;
}

/** Offline/legacy convenience. All live scene consumers use requestPractice below. */
export function newPractice(levelId:string,base?:{contentVersionId?:string}):PracticeDescriptor{const steps=preparePractice(levelId,base);let step=steps.next();while(!step.done)step=steps.next();return step.value;}
const requests=new WeakMap<Phaser.Scene,()=>void>();
/** Fresh tasks normally complete synchronously. Large history intersections yield to rendering. */
export function requestPractice(scene:Phaser.Scene,levelId:string,ready:(p:PracticeDescriptor)=>void,failed:()=>void,base?:{contentVersionId?:string}){
 requests.get(scene)?.();let stopped=false,timer:ReturnType<typeof setTimeout>|undefined;
 const steps=preparePractice(levelId,base);
 const cancel=()=>{stopped=true;if(timer)clearTimeout(timer);scene.events.off('shutdown',cancel);scene.events.off('create',run);if(requests.get(scene)===cancel)requests.delete(scene);};
 requests.set(scene,cancel);scene.events.once('shutdown',cancel);
 const run=()=>{
  if(stopped)return;
  if(scene.sys.isPaused?.()){timer=setTimeout(run,16);return;}
  if(!scene.sys.isActive()){cancel();return;}
  try{const next=steps.next();if(next.done){cancel();ready(next.value);}else timer=setTimeout(run,16);}catch{cancel();failed();}
 };
 // Phaser only becomes RUNNING after create() returns. Boss continuation calls
 // us during create(); cancelling there leaves its empty coordinator on screen.
 if(scene.sys.settings?.status===Phaser.Scenes.CREATING)scene.events.once('create',run);
 else run();
 return cancel;
}
