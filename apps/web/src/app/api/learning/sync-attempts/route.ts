/**
 * Route Handler: /api/learning/sync-attempts
 * Tiếp nhận & Đồng bộ mẻ sự kiện làm bài (Idempotent Attempts Sync)
 * Căn cứ: MASTER_PLAN.md (§8.2, §8.3) & shared-types LearningAttemptEvent
 */

import { NextRequest, NextResponse } from 'next/server';
import { inMemoryStore } from '@/src/lib/db';
import { LearningAttemptEvent, SessionSummaryReport } from '@math-for-kids/shared-types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body || !Array.isArray(body.attempts)) {
      return NextResponse.json(
        { success: false, error: 'Payload must contain an "attempts" array of LearningAttemptEvent objects' },
        { status: 400 }
      );
    }

    const attempts: LearningAttemptEvent[] = body.attempts;

    // Lưu vào database với tính chất idempotent (dựa trên eventId)
    const syncResult = await inMemoryStore.saveAttemptsBatch(attempts);

    // Tính toán thống kê theo 3 Mức độ nhận thức chuẩn Bộ GD&ĐT
    let correctCount = 0;
    let wrongCount = 0;

    const level1Stats = { total: 0, correct: 0 };
    const level2Stats = { total: 0, correct: 0 };
    const level3Stats = { total: 0, correct: 0 };

    const wrongQuestionsMap = new Map<string, {
      questionId: string;
      skillName: string;
      cognitiveLevel: 1 | 2 | 3;
      visualHintKey: string;
      neneEncouragementTextVi: string;
    }>();

    for (const attempt of attempts) {
      if (attempt.isCorrect) {
        correctCount++;
      } else {
        wrongCount++;
        if (!wrongQuestionsMap.has(attempt.questionId)) {
          wrongQuestionsMap.set(attempt.questionId, {
            questionId: attempt.questionId,
            skillName: attempt.skillId,
            cognitiveLevel: attempt.cognitiveLevel,
            visualHintKey: `hint_${attempt.skillId}`,
            neneEncouragementTextVi: 'Không sao đâu con yêu ơi! Chúng mình cùng làm lại để hiểu rõ hơn nhé!'
          });
        }
      }

      if (attempt.cognitiveLevel === 1) {
        level1Stats.total++;
        if (attempt.isCorrect) level1Stats.correct++;
      } else if (attempt.cognitiveLevel === 2) {
        level2Stats.total++;
        if (attempt.isCorrect) level2Stats.correct++;
      } else if (attempt.cognitiveLevel === 3) {
        level3Stats.total++;
        if (attempt.isCorrect) level3Stats.correct++;
      }
    }

    const summaryReport: SessionSummaryReport = {
      totalQuestions: attempts.length,
      correctCount,
      wrongCount,
      level1Stats,
      level2Stats,
      level3Stats,
      wrongQuestions: Array.from(wrongQuestionsMap.values()),
      canRetryWrongQuestions: wrongCount > 0
    };

    return NextResponse.json({
      success: true,
      message: `Đã đồng bộ thành công ${syncResult.inserted} sự kiện mới (${syncResult.duplicates} sự kiện trùng lặp đã bỏ qua)`,
      syncResult,
      summaryReport
    });
  } catch (error) {
    console.error('[API /api/learning/sync-attempts POST Error]:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error while syncing learning attempts' },
      { status: 500 }
    );
  }
}
