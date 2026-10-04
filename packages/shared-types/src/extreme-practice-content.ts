import {PHASE3_SCREENS} from './phase3-games';
import {compileContent,type CompiledContent} from './content-runtime';
import {practiceBlueprint} from './practice';
/** The persisted run ID pins the same variant on client, server and retry/resume. */
export function extremePracticeContent(content:CompiledContent,mode:string,runId:string):CompiledContent {
  if(mode!=='practice'||![...Object.keys(PHASE3_SCREENS),'select_extreme','count_composite','count_by_category','count_life_shapes','match_groups','match_picture_sum'].includes(content.blueprint.mechanicType))return content;
  let seed=2166136261;for(let i=0;i<runId.length;i++)seed=Math.imul(seed^runId.charCodeAt(i),16777619)>>>0;
  const base=content.blueprint,next=practiceBlueprint(base.levelId,{version:PHASE3_SCREENS[base.mechanicType]?2:1,seed,levelId:base.levelId},base);
  const compiled=compileContent(next.levelId,next.mechanicType,next.gameplayData,next.questionPromptVi,next.nameVi);
  // Recompiling answers must retain the authored curriculum, difficulty and placement.
  compiled.blueprint={...next,gameplayData:compiled.blueprint.gameplayData,deterministicValidation:compiled.blueprint.deterministicValidation};
  return compiled;
}
