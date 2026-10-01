import type { LearningAttemptEvent } from '@math-for-kids/shared-types';
/** Parameterized batch; ON CONFLICT keeps retries/duplicates idempotent. */
export function attemptInsert(childId: string, events: LearningAttemptEvent[]) {
  if (!events.length || events.length > 400) throw new Error('Invalid attempt batch size');
  const values: unknown[] = [];
  const tuples = events.map(event => {
    const start = values.length;
    values.push(event.eventId, childId, event.levelId, event.questionId, event.timestamp, event);
    return '(' + Array.from({ length: 6 }, (_, i) => '$' + (start + i + 1)).join(',') + ')';
  });
  return { text: `INSERT INTO game_attempts(event_id,child_id,level_id,question_id,happened_at,event)
    VALUES ${tuples.join(',')} ON CONFLICT(event_id) DO NOTHING RETURNING event_id`, values };
}
