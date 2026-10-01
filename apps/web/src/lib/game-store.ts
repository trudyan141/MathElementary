import { attemptInsert } from './attempt-insert';
import {importProofs} from './profile-import';
import {MAX_CHILD_PROFILES,newChildProfile} from '../../../../packages/shared-types/src/profiles';
import { buyCosmetic,equipCosmetic,unequipCosmetic } from '../../../../packages/shared-types/src/closet';
import type { ChildProfile, LearningAttemptEvent } from '@math-for-kids/shared-types';
import { pool } from './pool';
export async function readProfiles(parentId:string):Promise<ChildProfile[]> {
 if(!pool)throw new Error('Database unavailable');
 return (await pool.query('SELECT profile FROM game_child_profiles WHERE parent_id=$1 ORDER BY updated_at,child_id',[parentId])).rows.map(row=>row.profile);
}
export async function readProfile(parentId:string, childId?:string):Promise<ChildProfile|null> {
 if(!pool)throw new Error('Database unavailable');
 if(childId)return (await pool.query('SELECT profile FROM game_child_profiles WHERE parent_id=$1 AND child_id=$2',[parentId,childId])).rows[0]?.profile||null;
 // Legacy reads are unambiguous only when there is exactly one slot.
 const profiles=await readProfiles(parentId);return profiles.length===1?profiles[0]:null;
}
export async function writeProfile(parentId:string,input:Partial<ChildProfile>,create=false) {
 if(!pool)throw new Error('Database unavailable');const client=await pool.connect();
 try{
  await client.query('BEGIN');await client.query('SELECT pg_advisory_xact_lock(hashtext($1))',[parentId]);
  const existing=input.childId?(await client.query('SELECT profile FROM game_child_profiles WHERE parent_id=$1 AND child_id=$2 FOR UPDATE',[parentId,input.childId])).rows[0]?.profile as ChildProfile|undefined:undefined;
  if(!create&&!existing)throw new Error('Profile unavailable');
  if(create){const count=await client.query('SELECT count(*)::int AS count FROM game_child_profiles WHERE parent_id=$1',[parentId]);if(count.rows[0].count>=MAX_CHILD_PROFILES)throw new Error('Profile limit');}
  const profile=existing?{...existing,nickname:input.nickname?.trim()||existing.nickname,fullName:input.fullName??existing.fullName,isFastTrackEnabled:input.isFastTrackEnabled??existing.isFastTrackEnabled,updatedAt:new Date().toISOString()}:newChildProfile(crypto.randomUUID(),parentId,input.chosenAvatarId||'chibi_bo_superman',input.nickname||'Bé Yêu');
  await client.query('INSERT INTO game_child_profiles(child_id,parent_id,profile) VALUES($1,$2,$3) ON CONFLICT(child_id) DO UPDATE SET profile=EXCLUDED.profile,updated_at=now()',[profile.childId,parentId,profile]);
  await client.query('COMMIT');return profile;
 }catch(error){await client.query('ROLLBACK');throw error;}finally{client.release();}
}
export async function deleteProfile(parentId:string,childId:string){
 if(!pool)throw new Error('Database unavailable');const client=await pool.connect();
 try{await client.query('BEGIN');await client.query('SELECT pg_advisory_xact_lock(hashtext($1))',[parentId]);
 const owned=await client.query('SELECT child_id FROM game_child_profiles WHERE parent_id=$1 AND child_id=$2 FOR UPDATE',[parentId,childId]);
 if(!owned.rowCount){await client.query('ROLLBACK');return false;}
 await client.query('INSERT INTO game_deleted_profiles(child_id,parent_id) VALUES($1,$2) ON CONFLICT DO NOTHING',[childId,parentId]);
 for(const table of ['game_attempts','game_rewards','game_quest_rewards'])await client.query(`DELETE FROM ${table} WHERE child_id=$1`,[childId]);
 await client.query(`DELETE FROM game_exam_responses WHERE child_id=$1 OR run_id IN (
   SELECT run_id FROM game_exam_runs WHERE child_id=$1 OR assignment_id IN (
     SELECT assignment_id FROM game_exam_assignments WHERE child_id=$1))`,[childId]);
 for(const table of ['game_exam_rewards','game_exam_runs','game_exam_assignments'])await client.query(`DELETE FROM ${table} WHERE child_id=$1`,[childId]);
 await client.query('DELETE FROM game_child_profiles WHERE parent_id=$1 AND child_id=$2',[parentId,childId]);await client.query('COMMIT');return true;
 }catch(error){await client.query('ROLLBACK');throw error;}finally{client.release();}
}
export async function saveEvents(profile: ChildProfile, events: LearningAttemptEvent[]) {
  if (!pool) throw new Error('Database unavailable');
  const client = await pool.connect(); let inserted = 0;
  try {
    await client.query('BEGIN');
    const owner=await client.query('SELECT child_id FROM game_child_profiles WHERE child_id=$1 AND parent_id=$2 FOR UPDATE',[profile.childId,profile.parentId]);
    if(!owner.rowCount)throw new Error('Profile deleted');
    for (let start = 0; start < events.length; start += 400) {
      const batch = attemptInsert(profile.childId, events.slice(start, start + 400));
      const result = await client.query(batch.text, batch.values);
      inserted += result.rowCount || 0;
    }
    await client.query('COMMIT'); return { inserted, duplicates: events.length-inserted };
  } catch(error) { await client.query('ROLLBACK'); throw error; } finally { client.release(); }
}
export async function readEvents(childId: string): Promise<LearningAttemptEvent[]> {
  if (!pool) throw new Error('Database unavailable');
  return (await pool.query('SELECT event FROM game_attempts WHERE child_id=$1 ORDER BY happened_at,event_id', [childId])).rows.map(row=>row.event);
}
export async function awardCompletion(parentId: string, levelId: string, runId: string, questId?:string,childId?:string) {
  if (!pool) throw new Error('Database unavailable'); const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const profile = (await client.query('SELECT profile FROM game_child_profiles WHERE parent_id=$1 AND child_id=$2 FOR UPDATE',[parentId,childId])).rows[0]?.profile as ChildProfile;
    if (!profile) throw new Error('Profile unavailable');
    const inserted = await client.query('INSERT INTO game_rewards(child_id,level_id,run_id) VALUES($1,$2,$3) ON CONFLICT(child_id,level_id) DO NOTHING RETURNING child_id',[profile.childId,levelId,runId]);
    let changed=Boolean(inserted.rowCount);
    if(questId){const quest=await client.query('INSERT INTO game_quest_rewards(child_id,quest_id,run_id) VALUES($1,$2,$3) ON CONFLICT(child_id,quest_id) DO NOTHING RETURNING child_id',[profile.childId,questId,runId]);
      if(quest.rowCount){profile.totalAcorns+=inserted.rowCount?30:60;profile.completedQuestIds=[...(profile.completedQuestIds||[]),questId];changed=true;}}
    if(inserted.rowCount){profile.completedLevels=[...new Set([...profile.completedLevels,levelId])];profile.totalStars+=3;profile.totalAcorns+=30;profile.currentLevel=levelId;
      if(levelId==='nf_010'&&!profile.inventory.includes('forest_badge'))profile.inventory.push('forest_badge');}
    if(changed){profile.updatedAt=new Date().toISOString();await client.query('UPDATE game_child_profiles SET profile=$1,updated_at=now() WHERE child_id=$2',[profile,profile.childId]);}
    await client.query('COMMIT'); return profile;
  } catch(error) { await client.query('ROLLBACK'); throw error; } finally {client.release();}
}

export async function updateCosmetics(parentId:string,action:'buy'|'equip'|'unequip',itemId:string,childId:string){
 if(!pool)throw new Error('Database unavailable');const client=await pool.connect();try{await client.query('BEGIN');const old=(await client.query('SELECT profile FROM game_child_profiles WHERE parent_id=$1 AND child_id=$2 FOR UPDATE',[parentId,childId])).rows[0]?.profile as ChildProfile;
 if(!old){await client.query('ROLLBACK');return null;}const profile=action==='buy'?buyCosmetic(old,itemId):action==='equip'?equipCosmetic(old,itemId):unequipCosmetic(old,itemId);if(!profile){await client.query('ROLLBACK');return null;}await client.query('UPDATE game_child_profiles SET profile=$1,updated_at=now() WHERE child_id=$2',[profile,profile.childId]);await client.query('COMMIT');return profile;
 }catch(error){await client.query('ROLLBACK');throw error;}finally{client.release();}
}

export async function importGuestProfile(parentId:string,input:{sourceChildId:string;nickname:string;chosenAvatarId:string;attempts:LearningAttemptEvent[]}){
 if(!pool)throw new Error('Database unavailable');const client=await pool.connect();
 try{await client.query('BEGIN');await client.query('SELECT pg_advisory_xact_lock(hashtext($1))',[parentId]);
 const prior=(await client.query('SELECT profile FROM game_child_profiles WHERE parent_id=$1 AND guest_source_id=$2',[parentId,input.sourceChildId])).rows[0]?.profile as ChildProfile|undefined;
 if(prior){await client.query('COMMIT');return prior;}
 const count=await client.query('SELECT count(*)::int AS count FROM game_child_profiles WHERE parent_id=$1',[parentId]);if(count.rows[0].count>=MAX_CHILD_PROFILES)throw new Error('Profile limit');
 const proof=importProofs(newChildProfile(crypto.randomUUID(),parentId,input.chosenAvatarId,input.nickname),input.sourceChildId,input.attempts);
 await client.query('INSERT INTO game_child_profiles(child_id,parent_id,profile,guest_source_id) VALUES($1,$2,$3,$4)',[proof.profile.childId,parentId,proof.profile,input.sourceChildId]);
 for(const event of proof.events)await client.query('INSERT INTO game_attempts(event_id,child_id,level_id,question_id,happened_at,event) VALUES($1,$2,$3,$4,$5,$6)',[event.eventId,event.childId,event.levelId,event.questionId,event.timestamp,event]);
 for(const completion of proof.completions)await client.query('INSERT INTO game_rewards(child_id,level_id,run_id) VALUES($1,$2,$3)',[proof.profile.childId,completion.levelId,completion.runId]);
 for(const quest of proof.quests)await client.query('INSERT INTO game_quest_rewards(child_id,quest_id,run_id) VALUES($1,$2,$3)',[proof.profile.childId,quest.questId,quest.runId]);
 await client.query('COMMIT');return proof.profile;
 }catch(error){await client.query('ROLLBACK');throw error;}finally{client.release();}
}
