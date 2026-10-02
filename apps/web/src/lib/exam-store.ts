import type { ChildProfile } from '@math-for-kids/shared-types';
import { pool } from './pool';

export class ExamAccessError extends Error {
  constructor(public status: number, message: string) { super(message); }
}
export const validExamId = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0 && value.length <= 200;

export async function readInbox(parentId: string, childId: string) {
  if (!pool) throw new ExamAccessError(503, 'Database unavailable');
  const owned = await pool.query('SELECT child_id FROM game_child_profiles WHERE parent_id=$1 AND child_id=$2', [parentId, childId]);
  if (!owned.rowCount) throw new ExamAccessError(403, 'Child profile unavailable');
  // Repeat ownership in the read: concurrent deletion/reassignment cannot expose another owner.
  const result = await pool.query(`
    SELECT a.assignment_id AS "assignmentId", e.exam_id AS "examId", e.title_vi AS "titleVi",
      e.description_vi AS "descriptionVi", e.grade_level AS "gradeLevel", a.status,
      v.reward_config AS "rewardConfig", COALESCE(items.rows, '[]'::jsonb) AS items
    FROM game_exam_assignments a
    JOIN game_child_profiles c ON c.child_id=a.child_id AND c.parent_id=$1
    JOIN game_exam_versions v ON v.exam_version_id=a.exam_version_id
    JOIN game_exams e ON e.exam_id=v.exam_id
    LEFT JOIN LATERAL (
      SELECT jsonb_agg(jsonb_build_object(
        'itemId', i.item_id, 'order', i.order_index, 'blueprintId', b.blueprint_id,
        'blueprintVersionId', bv.version_id, 'mechanicType', b.mechanic_type,
        'questionPromptVi', bv.question_prompt_vi, 'cognitiveLevel', bv.cognitive_level,
        'cognitiveLabelVi', bv.cognitive_label_vi, 'gameplayPayload', bv.gameplay_payload,
        'deterministicValidation', bv.deterministic_validation) ORDER BY i.order_index) AS rows
      FROM game_exam_items i
      JOIN game_blueprint_versions bv ON bv.version_id=i.blueprint_version_id
      JOIN game_blueprints b ON b.blueprint_id=bv.blueprint_id
      WHERE i.exam_version_id=a.exam_version_id
    ) items ON true
    WHERE a.child_id=$2 AND a.status NOT IN ('withdrawn','revoked','cancelled')
      AND e.status NOT IN ('withdrawn','deleted')
    ORDER BY a.created_at DESC, a.assignment_id DESC`, [parentId, childId]);
  return result.rows;
}

/** No client score/status can grant rewards; completion requires server-persisted responses. */
export async function completeAssignment(parentId: string, childId: string, assignmentId: string) {
  if (!pool) throw new ExamAccessError(503, 'Database unavailable');
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    // Same lock order as purchase/equip/delete: profile first, then exam assignment.
    const owner = await client.query('SELECT profile FROM game_child_profiles WHERE parent_id=$1 AND child_id=$2 FOR UPDATE', [parentId, childId]);
    if (!owner.rowCount) throw new ExamAccessError(403, 'Child profile unavailable');
    const profile = owner.rows[0].profile as ChildProfile;
    const assigned = await client.query(`SELECT a.status, a.exam_version_id, v.reward_config, e.status AS exam_status
      FROM game_exam_assignments a JOIN game_exam_versions v ON v.exam_version_id=a.exam_version_id
      JOIN game_exams e ON e.exam_id=v.exam_id
      WHERE a.assignment_id=$1 AND a.child_id=$2 FOR UPDATE OF a`, [assignmentId, childId]);
    if (!assigned.rowCount) throw new ExamAccessError(404, 'Assignment unavailable');
    const assignment = assigned.rows[0];
    if (['withdrawn', 'revoked', 'cancelled'].includes(assignment.status) || ['withdrawn', 'deleted'].includes(assignment.exam_status))
      throw new ExamAccessError(409, 'Assignment withdrawn');
    const already = await client.query('SELECT stars_awarded, acorns_awarded FROM game_exam_rewards WHERE assignment_id=$1 AND child_id=$2', [assignmentId, childId]);
    if (already.rowCount) {
      await client.query('COMMIT');
      return { success: true, assignmentId, status: 'completed', rewarded: false, profile };
    }
    const config = assignment.reward_config;
    if (!config || typeof config !== 'object' || Array.isArray(config)) throw new ExamAccessError(409, 'Invalid reward configuration');
    const condition = config.condition ?? config.rewardCondition ?? 'complete';
    if (!['complete', 'all_correct'].includes(condition)) throw new ExamAccessError(409, 'Invalid reward condition');
    const count = await client.query('SELECT count(*)::int AS total FROM game_exam_items WHERE exam_version_id=$1', [assignment.exam_version_id]);
    const total = count.rows[0].total;
    if (!total) throw new ExamAccessError(409, 'Exam has no questions');
    // Every item must have exactly one recorded first response from this assignment/child.
    // Retry/practice runs cannot replace the original result or invent first completion.
    const proof = await client.query(`SELECT r.run_id, r.total_items,
        count(s.response_id)::int AS responses, count(DISTINCT i.item_id)::int AS distinct_items,
        count(*) FILTER (WHERE s.is_correct)::int AS correct
      FROM game_exam_runs r
      LEFT JOIN game_exam_responses s ON s.run_id=r.run_id
      LEFT JOIN game_exam_items i ON i.item_id=s.item_id AND i.exam_version_id=$3 AND s.child_id=r.child_id
      WHERE r.assignment_id=$1 AND r.child_id=$2 AND r.mode='first' AND r.state='completed'
      GROUP BY r.run_id, r.total_items, r.completed_at
      ORDER BY r.completed_at, r.run_id LIMIT 1`, [assignmentId, childId, assignment.exam_version_id]);
    const first = proof.rows[0];
    if (!first || first.total_items !== total || first.responses !== total || first.distinct_items !== total)
      throw new ExamAccessError(409, 'Verified exam responses required');
    const latest = await client.query(`SELECT count(*) FILTER (WHERE is_correct)::int AS correct FROM (
      SELECT DISTINCT ON (s.item_id) s.is_correct
      FROM game_exam_responses s JOIN game_exam_runs r ON r.run_id=s.run_id AND r.child_id=s.child_id
      JOIN game_exam_items i ON i.item_id=s.item_id AND i.exam_version_id=$3
      WHERE r.assignment_id=$1 AND r.child_id=$2 AND (r.run_id=$4 OR r.mode='retry')
      ORDER BY s.item_id, r.completed_at DESC, s.created_at DESC, s.response_id DESC
    ) outcomes`, [assignmentId, childId, assignment.exam_version_id, first.run_id]);
    const allCorrect = latest.rows[0].correct === total;
    // Completion is real even with mistakes; all_correct can earn its award later after retry.
    await client.query(`UPDATE game_exam_assignments SET status='completed', completed_at=COALESCE(completed_at,now()) WHERE assignment_id=$1 AND child_id=$2`, [assignmentId, childId]);
    if (condition === 'all_correct' && !allCorrect) {
      await client.query('COMMIT');
      return { success: true, assignmentId, status: 'completed', rewarded: false, profile };
    }
    const amount = (value: unknown, fallback: number) => {
      const result = value === undefined ? fallback : value;
      if (typeof result !== 'number' || !Number.isSafeInteger(result) || result < 0 || result > 1_000_000)
        throw new ExamAccessError(409, 'Invalid reward configuration');
      return result;
    };
    const stars = amount(config.completionStars, 3), acorns = amount(config.completionAcorns, 50);
    const badge = typeof config.awardToken === 'string' && /^[a-z][a-z0-9_-]{0,99}$/.test(config.awardToken) ? config.awardToken : null;
    if (![profile.totalStars, profile.totalAcorns, profile.totalStars + stars, profile.totalAcorns + acorns]
      .every(value => Number.isSafeInteger(value) && value >= 0)) throw new ExamAccessError(409, 'Invalid wallet state');
    const reward = await client.query(`INSERT INTO game_exam_rewards(award_id,assignment_id,child_id,stars_awarded,acorns_awarded,badge_awarded)
      VALUES($1,$2,$3,$4,$5,$6) ON CONFLICT(assignment_id) DO NOTHING RETURNING award_id`,
      ['exam_reward_' + assignmentId, assignmentId, childId, stars, acorns, badge]);
    if (reward.rowCount) {
      profile.totalStars += stars; profile.totalAcorns += acorns;
      if (badge && !profile.inventory.includes(badge)) profile.inventory = [...profile.inventory, badge];
      profile.updatedAt = new Date().toISOString();
      await client.query('UPDATE game_child_profiles SET profile=$1, updated_at=now() WHERE parent_id=$2 AND child_id=$3', [profile, parentId, childId]);
    }
    await client.query('COMMIT');
    return { success: true, assignmentId, status: 'completed', rewarded: Boolean(reward.rowCount), profile };
  } catch (error) { await client.query('ROLLBACK'); throw error; }
  finally { client.release(); }
}

export async function examRun(parentId:string,childId:string,assignmentId:string,request:{action:'read'|'start'|'answer';mode?:string;runId?:string;itemId?:string;answers?:unknown}){
 if(!pool)throw new ExamAccessError(503,'Database unavailable');
 const {compileVersion,scoreContent,questionAccepts}=await import('./content');const c=await pool.connect();try{
  await c.query('BEGIN');const owned=await c.query('SELECT child_id FROM game_child_profiles WHERE parent_id=$1 AND child_id=$2 FOR UPDATE',[parentId,childId]);if(!owned.rowCount)throw new ExamAccessError(403,'Child unavailable');
  const assigned=await c.query(`SELECT a.*,e.status AS exam_status FROM game_exam_assignments a JOIN game_exam_versions v ON v.exam_version_id=a.exam_version_id JOIN game_exams e ON e.exam_id=v.exam_id WHERE a.assignment_id=$1 AND a.child_id=$2 FOR UPDATE OF a`,[assignmentId,childId]);
  const a=assigned.rows[0];if(!a)throw new ExamAccessError(404,'Assignment unavailable');if(['withdrawn','revoked','cancelled'].includes(a.status)||['withdrawn','deleted'].includes(a.exam_status))throw new ExamAccessError(409,'Assignment withdrawn');
  const items=await c.query(`SELECT i.item_id,v.*,b.mechanic_type,b.region_id FROM game_exam_items i JOIN game_blueprint_versions v ON v.version_id=i.blueprint_version_id JOIN game_blueprints b ON b.blueprint_id=v.blueprint_id WHERE i.exam_version_id=$1 ORDER BY i.order_index`,[a.exam_version_id]);
  if(!items.rowCount)throw new ExamAccessError(409,'Exam has no questions');
  const first=await c.query(`SELECT * FROM game_exam_runs WHERE assignment_id=$1 AND child_id=$2 AND mode='first'`,[assignmentId,childId]);
  const latest=await c.query(`SELECT DISTINCT ON(s.item_id) s.item_id,s.is_correct,s.answer FROM game_exam_responses s JOIN game_exam_runs r ON r.run_id=s.run_id WHERE r.assignment_id=$1 AND r.child_id=$2 AND r.mode IN('first','retry') ORDER BY s.item_id,s.created_at DESC,s.response_id DESC`,[assignmentId,childId]);
  const outcomes=Object.fromEntries(latest.rows.map(r=>[r.item_id,r.is_correct]));
  if(request.action==='read'){
   const active=request.runId?await c.query('SELECT * FROM game_exam_runs WHERE run_id=$1 AND assignment_id=$2 AND child_id=$3',[request.runId,assignmentId,childId]):first;
   const r=active.rows[0];const responses=r?await c.query('SELECT item_id,is_correct FROM game_exam_responses WHERE run_id=$1',[r.run_id]):{rows:[]};
   await c.query('COMMIT');return {firstRun:first.rows[0]||null,outcomes,run:r||null,completedItemIds:responses.rows.map((s:any)=>s.item_id),requiredItemIds:r?.required_item_ids||items.rows.map(i=>i.item_id)};
  }
  if(request.action==='start'){
   if(!['first','retry','practice'].includes(request.mode||''))throw new ExamAccessError(400,'Invalid mode');
   const mode=request.mode!;
   if(mode==='first'&&first.rowCount){await c.query('COMMIT');return {runId:first.rows[0].run_id,mode,requiredItemIds:first.rows[0].required_item_ids||items.rows.map(i=>i.item_id),completedItemIds:latest.rows.map(i=>i.item_id)};}
   if(mode!=='first'&&(!first.rowCount||first.rows[0].state!=='completed'))throw new ExamAccessError(409,'Complete first run before replay');
   if(!validExamId(request.runId))throw new ExamAccessError(400,'Missing run idempotency key');
   const existing=await c.query('SELECT * FROM game_exam_runs WHERE run_id=$1',[request.runId]);
   if(existing.rowCount){const r=existing.rows[0];if(r.assignment_id!==assignmentId||r.child_id!==childId||r.mode!==mode)throw new ExamAccessError(409,'Run key conflict');await c.query('COMMIT');return {runId:r.run_id,mode,requiredItemIds:r.required_item_ids,carryForward:r.carry_forward};}
   const required=mode==='retry'?items.rows.filter(i=>outcomes[i.item_id]===false):items.rows;
   if(!required.length)throw new ExamAccessError(409,'No incorrect questions');
   const carry:Record<string,Record<string,string|number>>={};
   for(const item of required){try{const content=compileVersion(item);if(mode==='retry'){
    const source=latest.rows.find(s=>s.item_id===item.item_id);const answers=source?.answer?JSON.parse(source.answer):{};
    carry[item.item_id]=Object.fromEntries(content.questions.filter(q=>questionAccepts(q,answers[q.id])).map(q=>[q.id,answers[q.id]]));
   }}catch{throw new ExamAccessError(409,'Unsupported exam payload');}}
   await c.query(`INSERT INTO game_exam_runs(run_id,assignment_id,child_id,mode,total_items,state,required_item_ids,carry_forward) VALUES($1,$2,$3,$4,$5,'active',$6,$7)`,[request.runId,assignmentId,childId,mode,required.length,JSON.stringify(required.map(i=>i.item_id)),JSON.stringify(carry)]);
   await c.query(`UPDATE game_exam_assignments SET status=CASE WHEN status IN('unread','read') THEN 'started' ELSE status END,started_at=COALESCE(started_at,now()) WHERE assignment_id=$1`,[assignmentId]);await c.query('COMMIT');return {runId:request.runId,mode,requiredItemIds:required.map(i=>i.item_id),carryForward:carry};
  }
  const runs=await c.query('SELECT * FROM game_exam_runs WHERE run_id=$1 AND assignment_id=$2 AND child_id=$3 FOR UPDATE',[request.runId,assignmentId,childId]);const r=runs.rows[0];if(!r)throw new ExamAccessError(404,'Run unavailable');
  const required=r.required_item_ids as string[];const item=items.rows.find(i=>i.item_id===request.itemId);if(!item||!Array.isArray(required)||!required.includes(item.item_id))throw new ExamAccessError(409,'Item not authorized in this run');
  const carried=r.carry_forward?.[item.item_id]||{};
  if(Object.entries(carried).some(([id,value])=>(request.answers as any)?.[id]!==value))throw new ExamAccessError(400,'Retry cannot change carried correct answers');
  let correct:boolean;try{correct=scoreContent(extremePracticeContent(compileVersion(item),r.mode,r.run_id),request.answers);}catch{throw new ExamAccessError(400,'Invalid answers');}
  const previous=await c.query('SELECT answer,is_correct FROM game_exam_responses WHERE run_id=$1 AND item_id=$2',[r.run_id,item.item_id]);const answer=JSON.stringify(request.answers);
  if(previous.rowCount){if(JSON.stringify(Object.entries(JSON.parse(previous.rows[0].answer)).sort())!==JSON.stringify(Object.entries(request.answers as Record<string,unknown>).sort()))throw new ExamAccessError(409,'Response already recorded');await c.query('COMMIT');return {success:true,isCorrect:previous.rows[0].is_correct};}
  if(r.state!=='active')throw new ExamAccessError(409,'Run already completed');
  const elapsed=Math.max(0,Math.min(3_600_000,Date.now()-new Date(r.started_at).getTime()));
  await c.query(`INSERT INTO game_exam_responses(response_id,run_id,item_id,child_id,answer,is_correct,time_spent_ms) VALUES($1,$2,$3,$4,$5,$6,$7)`,[crypto.randomUUID(),r.run_id,item.item_id,childId,answer,correct,elapsed]);
  const counts=await c.query(`SELECT count(*)::int AS total,count(*) FILTER(WHERE is_correct)::int AS correct FROM game_exam_responses WHERE run_id=$1`,[r.run_id]);const n=counts.rows[0];
  await c.query(`UPDATE game_exam_runs SET correct_count=$2::int,score=round(100.0*$2::int/total_items),active_duration_sec=$3,state=CASE WHEN $4=total_items THEN 'completed' ELSE 'active' END,completed_at=CASE WHEN $4=total_items THEN now() ELSE completed_at END WHERE run_id=$1`,[r.run_id,n.correct,Math.round(elapsed/1000),n.total]);await c.query('COMMIT');return {success:true,isCorrect:correct,runCompleted:n.total===required.length};
 }catch(e){await c.query('ROLLBACK');throw e;}finally{c.release();}
}
import {extremePracticeContent} from '../../../../packages/shared-types/src/extreme-practice-content';
