import { compilePhase3 } from './phase3-games';
import type { PrebuiltLevelBlueprint } from './index';

/** Canonical offline catalog for the first post-Forest island. The published DB
 * catalog takes precedence; these blueprints keep fresh/offline installs playable. */
const practice = [
  ['jump_add', 2, 3], ['jump_add', 4, 3], ['jump_add', 7, 2], ['jump_add', 9, 4],
  ['missing_add', 3, 2, 'result'], ['missing_add', 5, 4, 'operand'], ['missing_add', 8, 3, 'operand'], ['missing_add', 10, 5, 'result'],
  ['expression_add', 2, 6], ['expression_add', 7, 5], ['expression_add', 9, 8],
  ['compare_expression', 4, 3, 2], ['compare_expression', 8, 5, 4], ['compare_expression', 6, 6, 3],
  ['two_add', 2, 3, 4], ['two_add', 5, 4, 3], ['two_add', 7, 6, 2], ['two_add', 3, 8, 5], ['two_add', 4, 7, 6],
] as const;
const names = [
  'Nhảy qua lối mòn', 'Bước tới vườn dâu', 'Qua cầu quả táo', 'Tới cổng làng',
  'Đếm giỏ quả', 'Tìm số còn thiếu', 'Giúp bạn sóc nhặt quả', 'Lấp đầy giỏ mây',
  'Chọn phép tính đúng', 'Gom quả vào rổ', 'Quầy hàng tí hon',
  'So hai giỏ quả', 'Giỏ nào nhiều hơn?', 'Cân bằng quầy hàng',
  'Gom quả qua hai lượt', 'Chuẩn bị tiệc làng', 'Giúp mèo con bán hàng', 'Bữa tiệc vườn quả', 'Thử thách Sư Tử Vàng',
];
const prompts = [
  'Con giúp Nene nhảy tới trên tia số để tìm kết quả nhé.',
  'Con tìm số còn thiếu để giỏ quả được đủ nhé.',
  'Con nhìn các nhóm quả rồi chọn phép tính cộng phù hợp nhé.',
  'Con so sánh hai phép cộng xem bên nào lớn hơn nhé.',
  'Con cộng lượt đầu, rồi cộng tiếp lượt thứ hai nhé.',
];
const payload = (entry: readonly (string | number)[]) => {
  const [mode, a, b, extra] = entry;
  return { schemaVersion: 1, profile: ({ jump_add: 'A02', missing_add: 'A03', expression_add: 'A04', compare_expression: 'A05', two_add: 'A06' } as Record<string, string>)[String(mode)], mode,
    a, b, c: Number(extra) || 1, ...(typeof extra === 'string' ? { missing: extra } : {}) };
};
const core = practice.map((entry, index) => {
  const id = `av_${String(index + 1).padStart(3, '0')}`;
  const data = payload(entry);
  const compiled = compilePhase3(id, 'task_variant', data);
  return {
    levelId: id, worldId: 'addition_village', order: index + 1, nameVi: names[index],
    cognitiveLevel: (index < 6 ? 1 : index < 14 ? 2 : 3) as 1 | 2 | 3,
    cognitiveLabelVi: index < 6 ? 'Nhận Biết Nhanh Nhạy' : index < 14 ? 'Tính Toán Vững Vàng' : 'Thử Thách Thông Minh',
    symbol: index < 6 ? 'leaf' : index < 14 ? 'branch' : 'star', mechanicType: 'task_variant',
    topic: 'Luyện tập bổ trợ phép cộng trong phạm vi 20', topicNumber: 1, targetSkillId: 'addition_within_20',
    questionPromptVi: prompts[['jump_add', 'missing_add', 'expression_add', 'compare_expression', 'two_add'].indexOf(String(entry[0]))],
    gameplayData: data, deterministicValidation: { answers: Object.fromEntries(compiled.questions.map(q => [q.id, q.expected])), isValid: true },
    starThresholds: { threeStarTimeSec: 70, maxMistakesForThreeStars: 0 },
    ...(index === 18 ? { isBoss: true } : {}),
    ...(index === 18 ? { campaignConfig: {
      version: 2, playsRequired: 1, reward: { acorns: 30, stars: 3 }, replay: { acorns: 10, stars: 1 },
      retry: { immediatelyRepeatWrongQuestion: true, mailboxRetryLimit: 1, deduplicateMailboxQuestionPerPlay: true },
      answerHint: { wrongAttemptsToShowIcon: 5, revealOnlyWhenTapped: true },
      boss: { rounds: 10, selectDistinctLevels: true, sortByDifficultyAscending: true, replayAcorns: 10, replayStars: 1, replayBadge: false, actorAssetId: 'boss_addition_lion', progressItemAssetId: 'apple_counted', progressItemNameVi: 'quả táo' },
    } } : {}),
  };
});
export const LEGACY_ADDITION_LEVELS = core as unknown as (PrebuiltLevelBlueprint & { isBoss?: boolean; prerequisites?: string[] })[];
export const LEGACY_ADDITION_CATALOG = LEGACY_ADDITION_LEVELS.map(level => ({ levelId: level.levelId, order: level.order, nameVi: level.nameVi, isBoss: level.levelId === 'av_019' }));
