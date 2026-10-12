import { attemptInsert } from './attempt-insert';
import {importProofs} from './profile-import';
import {MAX_CHILD_PROFILES,newChildProfile} from '../../../../packages/shared-types/src/profiles';
import { buyCosmetic,equipCosmetic,unequipCosmetic } from '../../../../packages/shared-types/src/closet';
import type { ChildProfile, LearningAttemptEvent } from '@math-for-kids/shared-types';
import { pool } from './pool';
import { recordIslandUnlockTap, setParentFastTrack } from '../../../../packages/shared-types/src/island-easter-egg';
export async function readProfiles(parentId:string):Promise<ChildProfile[]> {
 if(!pool)throw new Error('Database unavailable');
 const profiles=(await pool.query('SELECT profile FROM game_child_profiles WHERE parent_id=$1 ORDER BY updated_at,child_id',[parentId])).rows.map(row=>row.profile as ChildProfile);
 return Promise.all(profiles.map(reconcileTwoPlayProgress));
}
export async function readProfile(parentId:string, childId?:string):Promise<ChildProfile|null> {
 if(!pool)throw new Error('Database unavailable');
 if(childId){const profile=(await pool.query('SELECT profile FROM game_child_profiles WHERE parent_id=$1 AND child_id=$2',[parentId,childId])).rows[0]?.profile;return profile?reconcileTwoPlayProgress(profile):null;}
 // Legacy reads are unambiguous only when there is exactly one slot.
 const profiles=await readProfiles(parentId);return profiles.length===1?profiles[0]:null;
}

/** Only stored, previously server-verified runs count towards a reduced published policy. */
async function reconcileTwoPlayProgress(profile:ChildProfile):Promise<ChildProfile>{
 if(!pool)return profile;
 const rows=await pool.query(`SELECT r.level_id,array_agg(r.run_id ORDER BY r.run_id) AS runs,v.campaign_config
   FROM game_level_run_completions r JOIN game_blueprints b ON b.blueprint_id=r.level_id
   JOIN game_blueprint_versions v ON v.version_id=b.active_version_id
   WHERE r.child_id=$1 AND r.policy_version=2 AND b.lifecycle_status='published' AND v.grade_level=1
     AND v.campaign_config->>'playsRequired'='2' AND b.mechanic_type<>'boss_review'
     AND (v.campaign_config->'boss' IS NULL OR v.campaign_config->'boss'='null'::jsonb)
     AND NOT r.level_id=ANY($2::text[])
     AND EXISTS(SELECT 1 FROM game_level_placements p WHERE p.blueprint_id=b.blueprint_id AND p.region_id=b.region_id AND NOT p.is_boss)
     AND NOT EXISTS(SELECT 1 FROM game_level_placements p WHERE p.blueprint_id=b.blueprint_id AND p.is_boss)
   GROUP BY r.level_id,v.campaign_config HAVING count(DISTINCT r.run_id)>=2`,[profile.childId,profile.completedLevels]);
 let current=profile;
 for(const row of rows.rows){const policy=row.campaign_config;current=await awardCompletion(profile.parentId,row.level_id,row.runs.at(-1),undefined,profile.childId,[],policy,false);}
 return current;
}
export async function writeProfile(parentId:string,input:Partial<ChildProfile>,create=false) {
 if(!pool)throw new Error('Database unavailable');const client=await pool.connect();
 try{
  await client.query('BEGIN');await client.query('SELECT pg_advisory_xact_lock(hashtext($1))',[parentId]);
  const existing=input.childId?(await client.query('SELECT profile FROM game_child_profiles WHERE parent_id=$1 AND child_id=$2 FOR UPDATE',[parentId,input.childId])).rows[0]?.profile as ChildProfile|undefined:undefined;
  if(!create&&!existing)throw new Error('Profile unavailable');
  if(create){const count=await client.query('SELECT count(*)::int AS count FROM game_child_profiles WHERE parent_id=$1',[parentId]);if(count.rows[0].count>=MAX_CHILD_PROFILES)throw new Error('Profile limit');}
  let profile=existing?{...existing,nickname:input.nickname?.trim()||existing.nickname,fullName:input.fullName??existing.fullName,updatedAt:new Date().toISOString()}:newChildProfile(crypto.randomUUID(),parentId,input.chosenAvatarId||'chibi_bo_superman',input.nickname||'Bé Yêu');
  if(existing&&typeof input.isFastTrackEnabled==='boolean')profile=setParentFastTrack(profile,input.isFastTrackEnabled);
  // Deprecated island-specific grant is inert and removed on the next ordinary profile save.
  delete (profile as unknown as Record<string,unknown>).earlyUnlockedRegions;
  await client.query('INSERT INTO game_child_profiles(child_id,parent_id,profile) VALUES($1,$2,$3) ON CONFLICT(child_id) DO UPDATE SET profile=EXCLUDED.profile,updated_at=now()',[profile.childId,parentId,profile]);
  await client.query('COMMIT');return profile;
 }catch(error){await client.query('ROLLBACK');throw error;}finally{client.release();}
}
/** Serialize gesture grants with parent toggles on the same child row. */
export async function saveIslandUnlockTap(parentId:string,childId:string,regionId:string,tapId:string|string[]){
 if(!pool)throw new Error('Database unavailable');const client=await pool.connect();
 try{await client.query('BEGIN');
  const profile=(await client.query('SELECT profile FROM game_child_profiles WHERE parent_id=$1 AND child_id=$2 FOR UPDATE',[parentId,childId])).rows[0]?.profile as ChildProfile|undefined;
  if(!profile){await client.query('ROLLBACK');return null;}
  const tapIds=Array.isArray(tapId)?tapId:[tapId],now=Date.now();
  let result=recordIslandUnlockTap(profile,regionId,tapIds[0],now);
  let unlocked=result.unlocked,count=result.count;
  for(const id of tapIds.slice(1)){result=recordIslandUnlockTap(result.profile,regionId,id,now);unlocked ||= result.unlocked;count=Math.max(count,result.count);}
  result={...result,unlocked,count};
  if(result.profile!==profile){result.profile.updatedAt=new Date().toISOString();await client.query('UPDATE game_child_profiles SET profile=$1,updated_at=now() WHERE child_id=$2 AND parent_id=$3',[result.profile,childId,parentId]);}
  await client.query('COMMIT');return result;
 }catch(error){await client.query('ROLLBACK');throw error;}finally{client.release();}
}
export async function deleteProfile(parentId:string,childId:string){
 if(!pool)throw new Error('Database unavailable');const client=await pool.connect();
 try{await client.query('BEGIN');await client.query('SELECT pg_advisory_xact_lock(hashtext($1))',[parentId]);
 const owned=await client.query('SELECT child_id FROM game_child_profiles WHERE parent_id=$1 AND child_id=$2 FOR UPDATE',[parentId,childId]);
 if(!owned.rowCount){await client.query('ROLLBACK');return false;}
 await client.query('INSERT INTO game_deleted_profiles(child_id,parent_id) VALUES($1,$2) ON CONFLICT DO NOTHING',[childId,parentId]);
 for(const table of ['game_attempts','game_rewards','game_level_run_completions','game_campaign_cycle_rewards','game_campaign_replay_cycles','game_quest_rewards'])await client.query(`DELETE FROM ${table} WHERE child_id=$1`,[childId]);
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
export async function campaignRunCount(childId:string,levelId:string,policyVersion:number){
 if(!pool)throw new Error('Database unavailable');
 return Number((await pool.query('SELECT count(*)::int AS count FROM game_level_run_completions WHERE child_id=$1 AND level_id=$2 AND policy_version=$3',[childId,levelId,policyVersion])).rows[0]?.count||0);
}
export async function awardCompletion(parentId: string, levelId: string, runId: string, questId?:string,childId?:string,runIds:string[]=[runId],policy?:{version?:number;playsRequired:number;reward:{acorns:number;stars:number};replay:{acorns:number;stars:number};boss?:{replayAcorns:number;replayStars:number;replayBadge:boolean}},bossLevel=levelId==='nf_010') {
  if (!pool) throw new Error('Database unavailable'); const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const profile = (await client.query('SELECT profile FROM game_child_profiles WHERE parent_id=$1 AND child_id=$2 FOR UPDATE',[parentId,childId])).rows[0]?.profile as ChildProfile;
    if (!profile) throw new Error('Profile unavailable');
    const insertedRuns=[] as string[];
    const policyVersion=policy?.version||2;
    if(!questId)for(const completedRun of runIds){const stored=await client.query('INSERT INTO game_level_run_completions(child_id,level_id,policy_version,run_id) VALUES($1,$2,$3,$4) ON CONFLICT(child_id,level_id,run_id) DO NOTHING RETURNING run_id',[profile.childId,levelId,policyVersion,completedRun]);if(stored.rowCount)insertedRuns.push(completedRun);}
    const runCount=Number((await client.query('SELECT count(*)::int AS count FROM game_level_run_completions WHERE child_id=$1 AND level_id=$2 AND policy_version=$3',[profile.childId,levelId,policyVersion])).rows[0].count);
    const alreadyComplete=profile.completedLevels.includes(levelId),isBoss=bossLevel;
    const policyReward=policy?.reward||{acorns:isBoss?30:3,stars:isBoss?3:0};
    let firstReward=false;
    if(!questId&&!isBoss&&runCount>=(policy?.playsRequired||2)){
      const grant=await client.query('INSERT INTO game_campaign_cycle_rewards(child_id,level_id,policy_version,run_id) VALUES($1,$2,$3,$4) ON CONFLICT(child_id,level_id,policy_version) DO NOTHING RETURNING child_id',[profile.childId,levelId,policyVersion,runId]);firstReward=Boolean(grant.rowCount)&&!alreadyComplete;
    }else if(!questId&&isBoss&&!alreadyComplete){const grant=await client.query('INSERT INTO game_rewards(child_id,level_id,run_id) VALUES($1,$2,$3) ON CONFLICT(child_id,level_id) DO NOTHING RETURNING child_id',[profile.childId,levelId,runId]);firstReward=Boolean(grant.rowCount);}
    const required=policy?.playsRequired||2;
    const replayCycleNumber=runCount>required?Math.floor((runCount-required)/required):0;
    const replayCycleComplete=!questId&&!isBoss&&runCount>=required*2&&(runCount-required)%required===0&&insertedRuns.includes(runId);
    const replayGrant=replayCycleComplete?await client.query('INSERT INTO game_campaign_replay_cycles(child_id,level_id,policy_version,cycle_number,run_id) VALUES($1,$2,$3,$4,$5) ON CONFLICT(child_id,level_id,policy_version,cycle_number) DO NOTHING RETURNING child_id',[profile.childId,levelId,policyVersion,replayCycleNumber,runId]):{rowCount:0};
    const replayReward=!questId&&(isBoss?alreadyComplete&&insertedRuns.includes(runId):Boolean(replayGrant.rowCount));
    const initial={rowCount:firstReward?1:0};
    let changed=Boolean(initial.rowCount);
    if(questId){const quest=await client.query('INSERT INTO game_quest_rewards(child_id,quest_id,run_id) VALUES($1,$2,$3) ON CONFLICT(child_id,quest_id) DO NOTHING RETURNING child_id',[profile.childId,questId,runId]);
      if(quest.rowCount){profile.totalAcorns+=alreadyComplete?60:30;profile.completedQuestIds=[...(profile.completedQuestIds||[]),questId];changed=true;}}
    if(initial.rowCount){profile.completedLevels=[...new Set([...profile.completedLevels,levelId])];profile.totalStars+=policyReward.stars;profile.totalAcorns+=policyReward.acorns;profile.currentLevel=levelId;
      const badge=levelId==='nf_010'?'forest_badge':levelId==='av_019'?'addition_badge':undefined;
      if(badge&&!profile.inventory.includes(badge))profile.inventory.push(badge);}
    else if(replayReward){profile.totalStars+=isBoss?(policy?.boss?.replayStars??policy?.replay?.stars??1):policy?.replay?.stars??0;profile.totalAcorns+=isBoss?(policy?.boss?.replayAcorns??policy?.replay?.acorns??10):policy?.replay?.acorns??1;
      const badge=levelId==='nf_010'?'forest_badge':levelId==='av_019'?'addition_badge':undefined;
      if(badge&&isBoss&&policy?.boss?.replayBadge&&!profile.inventory.includes(badge))profile.inventory.push(badge);changed=true;}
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
