import { buyCosmetic,equipCosmetic } from '../../../../packages/shared-types/src/closet';
import type { ChildProfile, LearningAttemptEvent } from '@math-for-kids/shared-types';
import { pool } from './pool';
export async function readProfile(parentId: string): Promise<ChildProfile | null> {
  if (!pool) throw new Error('Database unavailable');
  const result = await pool.query('SELECT profile FROM game_child_profiles WHERE parent_id=$1', [parentId]);
  return result.rows[0]?.profile || null;
}
export async function writeProfile(parentId: string, input: Partial<ChildProfile>) {
  if (!pool) throw new Error('Database unavailable');
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query('SELECT pg_advisory_xact_lock(hashtext($1))', [parentId]);
    const existing = (await client.query('SELECT profile FROM game_child_profiles WHERE parent_id=$1 FOR UPDATE', [parentId])).rows[0]?.profile as ChildProfile | undefined;
    const now = new Date().toISOString();
    const profile: ChildProfile = { childId: existing?.childId || crypto.randomUUID(), parentId,
      nickname: input.nickname || existing?.nickname || 'Bé Yêu', chosenAvatarId: input.chosenAvatarId || existing?.chosenAvatarId || 'chibi_bo_superman',
      fullName: input.fullName ?? existing?.fullName, currentWorld: 'number_forest', currentLevel: existing?.currentLevel || 'nf_001',
      completedLevels: existing?.completedLevels || [], totalStars: existing?.totalStars || 0, totalAcorns: existing?.totalAcorns || 0,
      inventory: existing?.inventory || [],equippedItems:existing?.equippedItems||[],completedQuestIds:existing?.completedQuestIds||[], isFastTrackEnabled: input.isFastTrackEnabled ?? existing?.isFastTrackEnabled ?? false,
      createdAt: existing?.createdAt || now, updatedAt: now };
    await client.query('INSERT INTO game_child_profiles(child_id,parent_id,profile) VALUES($1,$2,$3) ON CONFLICT(parent_id) DO UPDATE SET profile=EXCLUDED.profile, updated_at=now()', [profile.childId,parentId,profile]);
    await client.query('COMMIT'); return profile;
  } catch(error) { await client.query('ROLLBACK'); throw error; } finally { client.release(); }
}
export async function saveEvents(profile: ChildProfile, events: LearningAttemptEvent[]) {
  if (!pool) throw new Error('Database unavailable');
  const client = await pool.connect(); let inserted = 0;
  try {
    await client.query('BEGIN');
    for (const event of events) {
      const row = await client.query('INSERT INTO game_attempts(event_id,child_id,level_id,question_id,happened_at,event) VALUES($1,$2,$3,$4,$5,$6) ON CONFLICT(event_id) DO NOTHING RETURNING event_id',
        [event.eventId,profile.childId,event.levelId,event.questionId,event.timestamp,event]); inserted += row.rowCount || 0;
    }
    await client.query('COMMIT'); return { inserted, duplicates: events.length-inserted };
  } catch(error) { await client.query('ROLLBACK'); throw error; } finally { client.release(); }
}
export async function readEvents(childId: string): Promise<LearningAttemptEvent[]> {
  if (!pool) throw new Error('Database unavailable');
  return (await pool.query('SELECT event FROM game_attempts WHERE child_id=$1 ORDER BY happened_at,event_id', [childId])).rows.map(row=>row.event);
}
export async function awardCompletion(parentId: string, levelId: string, runId: string, questId?:string) {
  if (!pool) throw new Error('Database unavailable'); const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const profile = (await client.query('SELECT profile FROM game_child_profiles WHERE parent_id=$1 FOR UPDATE',[parentId])).rows[0]?.profile as ChildProfile;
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

export async function updateCosmetics(parentId:string,action:'buy'|'equip',itemId:string){
 if(!pool)throw new Error('Database unavailable');const client=await pool.connect();try{await client.query('BEGIN');const old=(await client.query('SELECT profile FROM game_child_profiles WHERE parent_id=$1 FOR UPDATE',[parentId])).rows[0]?.profile as ChildProfile;
 if(!old){await client.query('ROLLBACK');return null;}const profile=action==='buy'?buyCosmetic(old,itemId):equipCosmetic(old,itemId);if(!profile){await client.query('ROLLBACK');return null;}await client.query('UPDATE game_child_profiles SET profile=$1,updated_at=now() WHERE child_id=$2',[profile,profile.childId]);await client.query('COMMIT');return profile;
 }catch(error){await client.query('ROLLBACK');throw error;}finally{client.release();}
}
