import type {PrebuiltLevelBlueprint} from './index';
import {compileContent,scoreContent} from './content-runtime';

/** Validate actual published child games, never the unused legacy boss questions. */
export async function validatePublishedBossPreview(boss:PrebuiltLevelBlueprint,rounds:unknown,answers:unknown,resolve:(versionId:string)=>Promise<PrebuiltLevelBlueprint>){
 if(!Array.isArray(rounds)||rounds.length!==10)throw Error('Boss cần hoàn thành đúng 10 game.');
 const ids=new Set<string>(),combined:Record<string,string|number>={};
 for(const round of rounds){
  if(!round||typeof round.levelId!=='string'||typeof round.contentVersionId!=='string'||ids.has(round.levelId))throw Error('Các game của boss phải khác nhau và có phiên bản hợp lệ.');
  ids.add(round.levelId);
  const child=await resolve(round.contentVersionId);
  if(child.levelId!==round.levelId||child.contentVersionId!==round.contentVersionId||child.worldId!==boss.worldId||child.gradeLevel!==boss.gradeLevel||['boss_review','review_manifest'].includes(child.mechanicType))throw Error('Game con không thuộc kho đã xuất bản của đảo/lớp đang chơi.');
  if(Array.isArray(boss.gameplayData.bossSourceProfiles)&&!boss.gameplayData.bossSourceProfiles.includes(child.gameplayData.profile))throw Error('Game con không nằm trong các dạng bài boss đã chọn.');
  if(!scoreContent(compileContent(child.levelId,child.mechanicType,child.gameplayData,child.questionPromptVi,child.nameVi),round.answers))throw Error('Có game con chưa trả lời đúng.');
  Object.assign(combined,round.answers);
 }
 if(!answers||typeof answers!=='object'||Array.isArray(answers)||Object.keys(answers).length!==Object.keys(combined).length||Object.entries(combined).some(([id,value])=>!Object.hasOwn(answers,id)||(answers as Record<string,unknown>)[id]!==value))throw Error('Đáp án boss không khớp 10 game đã hoàn thành.');
 return true;
}
