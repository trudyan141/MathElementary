import {MOUNTAIN_ACTIVITY_PROFILES,mountainActivityDefault} from '../../../../packages/shared-types/src/mountain-activities';
import {mountainDefault,MOUNTAIN_PLANK_PROFILE,MOUNTAIN_POLE_PROFILE} from '../../../../packages/shared-types/src/mountain-games';
import {phase3Default} from '../../../../packages/shared-types/src/phase3-games';
import {compileContent} from '../../../../packages/shared-types/src/content-runtime';
import {normalizeGameplayPolicy} from '../../../../packages/shared-types/src/gameplay-policy';
/** Authoring proposals only, never a client catalog or offline fallback. DL01/DL02 stay intact. */
export const MOUNTAIN_DRAFT_SET='measurement-mountain-approved-2026-10-10';
export function mountainDraftSet(){
 const rows:Array<{stationCode:string;templateId:string;nameVi:string;mechanicType:string;gameplayData:Record<string,any>;isBoss:boolean;cognitiveLevel:number}>=MOUNTAIN_ACTIVITY_PROFILES.map(([profile,name],i)=>({stationCode:'DL'+String(i+3).padStart(2,'0'),templateId:profile,nameVi:name,mechanicType:'measure_length',gameplayData:mountainActivityDefault(profile),isBoss:false,cognitiveLevel:['sort_lengths','match_labels','two_span_bridge','estimate_measure'].includes(mountainActivityDefault(profile).mode)?2:1}));
 const profiles=[MOUNTAIN_PLANK_PROFILE,MOUNTAIN_POLE_PROFILE,...MOUNTAIN_ACTIVITY_PROFILES.filter(p=>!['sort_lengths','match_labels','estimate_measure'].includes(p[3])).map(p=>p[0])];
 const boss={...phase3Default('B10'),bossSelection:'published_region',bossRegionId:'measurement_mountain',bossActorAssetId:'boss_measurement_yeti',bossSourceProfiles:profiles,
  questions:profiles.slice(0,10).map(profile=>({profile,gameplayData:mountainDefault(profile),questionIndex:0}))};
 rows.push({stationCode:'DL15',templateId:'B10',nameVi:'Yeti mở trạm ngắm sao',mechanicType:'review_manifest',gameplayData:boss,isBoss:true,cognitiveLevel:3});
 return rows.map(row=>{const compiled=compileContent('draft-'+row.stationCode,row.mechanicType,row.gameplayData,'',row.nameVi),policy=normalizeGameplayPolicy(undefined,row.isBoss);policy.replay={acorns:0,stars:0};if(row.isBoss)policy.boss={...policy.boss!,actorAssetId:'boss_measurement_yeti',progressItemAssetId:'mountain_flag',progressItemNameVi:'lá cờ'};
  return {...row,regionId:'measurement_mountain',gradeLevel:1,orderIndex:Number(row.stationCode.slice(2)),gameplayData:{...compiled.blueprint.gameplayData,authoringSet:MOUNTAIN_DRAFT_SET,stationCode:row.stationCode},questionPromptVi:row.isBoss?'Con giúp Yeti mở trạm ngắm sao nhé!':compiled.blueprint.questionPromptVi,campaignConfig:policy,curriculumNodeId:'',topicNumber:0,targetSkillId:'unmapped',publishImmediately:false};});
}
