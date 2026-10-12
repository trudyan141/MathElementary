import {CASTLE_PROFILES,castleDefault} from '../../../../packages/shared-types/src/time-castle-games';
import {phase3Default} from '../../../../packages/shared-types/src/phase3-games';
import {compileContent} from '../../../../packages/shared-types/src/content-runtime';
import {normalizeGameplayPolicy} from '../../../../packages/shared-types/src/gameplay-policy';
/** Admin authoring proposals only. Never a client catalog or a release fallback. */
export const TIME_CASTLE_DRAFT_SET='time-castle-approved-2026-10-11';
export function timeCastleDraftSet(){
 const rows:Array<{stationCode:string;templateId:string;nameVi:string;mechanicType:string;gameplayData:Record<string,any>;isBoss:boolean;cognitiveLevel:number}>=CASTLE_PROFILES.map(([profile,name,mechanic],i)=>({stationCode:'TG'+String(i+1).padStart(2,'0'),templateId:profile,nameVi:name,mechanicType:mechanic,gameplayData:castleDefault(profile),isBoss:false,cognitiveLevel:['assemble','week_sort','appointment_direct','appointment_next','ticket'].includes(castleDefault(profile).mode)?2:1}));
 const boss={...phase3Default('B10'),bossSelection:'published_region',bossRegionId:'time_castle',bossActorAssetId:'boss_time_dragon',bossSourceProfiles:CASTLE_PROFILES.map(p=>p[0]),questions:CASTLE_PROFILES.slice(0,10).map(([profile])=>({profile,gameplayData:castleDefault(profile),questionIndex:0}))};
 rows.push({stationCode:'TG13',templateId:'B10',nameVi:'Rồng mở tháp đồng hồ',mechanicType:'review_manifest',gameplayData:boss,isBoss:true,cognitiveLevel:3});
 return rows.map(row=>{const compiled=compileContent('draft-'+row.stationCode,row.mechanicType,row.gameplayData,'',row.nameVi),policy=normalizeGameplayPolicy(undefined,row.isBoss);if(row.isBoss)policy.boss={...policy.boss!,actorAssetId:'boss_time_dragon',progressItemAssetId:'castle_time_gear',progressItemNameVi:'bánh răng'};
  return {...row,regionId:'time_castle',gradeLevel:1,orderIndex:Number(row.stationCode.slice(2)),gameplayData:{...compiled.blueprint.gameplayData,authoringSet:TIME_CASTLE_DRAFT_SET,stationCode:row.stationCode},questionPromptVi:row.isBoss?'Con giúp Rồng mở tháp đồng hồ nhé!':compiled.blueprint.questionPromptVi,campaignConfig:policy,curriculumNodeId:'',topicNumber:0,targetSkillId:'unmapped',publishImmediately:false};});
}
