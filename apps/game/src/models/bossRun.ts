import {selectAdditionBossLevels} from '../../../../packages/shared-types/src/addition-island';
import {safeUUID} from '@math-for-kids/shared-types';
import type {GameplayPolicy} from '../../../../packages/shared-types/src/gameplay-policy';
import type {PracticeDescriptor} from '../../../../packages/shared-types/src/practice';
import type {PrebuiltLevelBlueprint} from '@math-for-kids/shared-types';
import {blueprintForLevel,getActiveCatalog,type PathCatalogEntry} from './regionPath';

export type BossChildRun={levelId:string;runId:string};
export type BossRunContext={bossRunId:string;bossLevelId:string;childId:string;levelIds:string[];blueprints:PrebuiltLevelBlueprint[];bossBlueprint?:PrebuiltLevelBlueprint;completed:BossChildRun[];introSeen?:boolean;activeRun?:{levelId:string;runId:string;practice:PracticeDescriptor}};

export function createBossRun(childId:string,policy?:GameplayPolicy,catalog:readonly PathCatalogEntry[]=getActiveCatalog(),bossLevelId='nf_010'):BossRunContext{
  const pool=catalog.filter(entry=>!entry.isBoss).flatMap(entry=>{
    const mapped=blueprintForLevel(entry.levelId);
    if(!mapped||mapped.screenId==='BossRun'||mapped.blueprint.mechanicType==='boss_review')return [];
    return [{levelId:entry.levelId,rank:Number(mapped.blueprint.difficultyRank||entry.order),blueprint:JSON.parse(JSON.stringify(mapped.blueprint)) as PrebuiltLevelBlueprint}];
  });
  for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
  const rounds=policy?.boss?.rounds||10,distinct=policy?.boss?.selectDistinctLevels!==false,sort=policy?.boss?.sortByDifficultyAscending!==false;
  if(!pool.length||distinct&&pool.length<rounds)throw new Error('Not enough published map games for boss rounds');
  const chosen=bossLevelId==='av_019'&&pool.every(level=>level.blueprint.gameplayData.adventureVersion===2)?selectAdditionBossLevels(pool.map(level=>({...level,gameplayData:level.blueprint.gameplayData})),rounds):undefined;
  const selected=chosen||(distinct?pool.slice(0,rounds):Array.from({length:rounds},()=>pool[Math.floor(Math.random()*pool.length)]));
  if(sort)selected.sort((a,b)=>a.rank-b.rank);
  return {bossRunId:safeUUID(),bossLevelId,childId,levelIds:selected.map(level=>level.levelId),blueprints:selected.map(level=>level.blueprint),bossBlueprint:blueprintForLevel(bossLevelId)?.blueprint,completed:[],introSeen:false};
}
function key(childId:string,bossLevelId='nf_010'){return 'math_kids_boss_run_'+childId+'_'+bossLevelId;}
export function readBossRun(childId:string,bossLevelId='nf_010'){try{const raw=localStorage.getItem(key(childId,bossLevelId))||(bossLevelId==='nf_010'?localStorage.getItem('math_kids_boss_run_'+childId):null);const value=JSON.parse(raw||'null') as BossRunContext|null;return value?.childId===childId&&(value?.bossLevelId||'nf_010')===bossLevelId?{...value,bossLevelId}:undefined;}catch{return undefined;}}
export function saveBossRun(context:BossRunContext){try{localStorage.setItem(key(context.childId,context.bossLevelId),JSON.stringify(context));}catch{}}
export function clearBossRun(childId:string,bossLevelId='nf_010'){try{localStorage.removeItem(key(childId,bossLevelId));if(bossLevelId==='nf_010')localStorage.removeItem('math_kids_boss_run_'+childId);}catch{}}
