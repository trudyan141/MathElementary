import {blueprintForLevel} from '../models/regionPath';
import {isPractice,type PracticeDescriptor} from '../../../../packages/shared-types/src/practice';
import {gameApi} from './api';
export interface SavedPractice {practice:PracticeDescriptor;retryQuestionIds?:string[]}
const key=(levelId:string)=>'math_kids_practice_'+gameApi.getProfile().childId+'_'+levelId;
export function savedPractice(levelId:string):SavedPractice|undefined {
 try {const value=JSON.parse(localStorage.getItem(key(levelId))||'null');if(value&&isPractice(value.practice,levelId)&&(!value.retryQuestionIds||Array.isArray(value.retryQuestionIds)&&value.retryQuestionIds.every((id:unknown)=>typeof id==='string')))return value;}catch{}
}
export function savePractice(practice:PracticeDescriptor,retryQuestionIds?:string[]){
 if(!isPractice(practice,practice.levelId))throw new Error('Invalid practice');
 localStorage.setItem(key(practice.levelId),JSON.stringify({practice,...(retryQuestionIds?.length?{retryQuestionIds}:{})}));
}
export function newPractice(levelId:string,base?:{contentVersionId?:string}):PracticeDescriptor {
 const previous=savedPractice(levelId)?.practice.seed;
  let seed = (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function')
    ? crypto.getRandomValues(new Uint32Array(1))[0]
    : Math.floor(Math.random() * 0xffffffff);
  if (seed === previous) seed = (seed + 1) >>> 0;
 const contentVersionId=(base||blueprintForLevel(levelId)?.blueprint)?.contentVersionId;
 const practice:PracticeDescriptor={version:base&&!contentVersionId?1:2,seed,levelId,...(contentVersionId?{contentVersionId}:{})};savePractice(practice);return practice;
}
