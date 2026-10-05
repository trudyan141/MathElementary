export interface GameplayPolicy {
  version: number;
  playsRequired: number;
  reward: {
    acorns: number;
    stars: number;
  };
  replay: { acorns: number; stars: number };
  retry: {
    immediatelyRepeatWrongQuestion: boolean;
    mailboxRetryLimit: number;
    deduplicateMailboxQuestionPerPlay: boolean;
  };
  answerHint: {
    wrongAttemptsToShowIcon: number;
    revealOnlyWhenTapped: boolean;
  };
  boss?: {
    rounds: number;
    selectDistinctLevels: boolean;
    sortByDifficultyAscending: boolean;
    replayAcorns: number;
    replayStars: number;
    replayBadge: boolean;
    actorAssetId: string;
    progressItemAssetId: string;
    progressItemNameVi: string;
  };
}

export const DEFAULT_FOREST_GAMEPLAY_POLICY: GameplayPolicy = {
  version: 2,
  playsRequired: 2,
  reward: { acorns: 3, stars: 0 },
  replay: { acorns: 1, stars: 0 },
  retry: {
    immediatelyRepeatWrongQuestion: true,
    mailboxRetryLimit: 1,
    deduplicateMailboxQuestionPerPlay: true,
  },
  answerHint: { wrongAttemptsToShowIcon: 5, revealOnlyWhenTapped: true },
};

export const DEFAULT_FOREST_BOSS_POLICY: GameplayPolicy = {
  ...DEFAULT_FOREST_GAMEPLAY_POLICY,
  playsRequired: 1,
  reward: { acorns: 30, stars: 3 },
  replay: { acorns: 10, stars: 1 },
  boss: {
    rounds: 10,
    selectDistinctLevels: true,
    sortByDifficultyAscending: true,
    replayAcorns: 10,
    replayStars: 1,
    replayBadge: false,
    actorAssetId: 'forest_spirit',
    progressItemAssetId: 'forest_log',
    progressItemNameVi: 'khúc gỗ',
  },
};

export function normalizeGameplayPolicy(value: unknown, boss = false): GameplayPolicy {
  const defaults = boss ? DEFAULT_FOREST_BOSS_POLICY : DEFAULT_FOREST_GAMEPLAY_POLICY;
  if (!value || typeof value !== 'object' || Array.isArray(value)) return structuredClone(defaults);
  const input = value as Partial<GameplayPolicy>;
  const positiveInt = (candidate: unknown, fallback: number, max: number, min = 1) =>
    typeof candidate === 'number' && Number.isInteger(candidate) && candidate >= min && candidate <= max
      ? candidate
      : fallback;
  const nonNegativeInt = (candidate: unknown, fallback: number, max: number) =>
    typeof candidate === 'number' && Number.isInteger(candidate) && candidate >= 0 && candidate <= max
      ? candidate
      : fallback;
  const policy: GameplayPolicy = {
    version: DEFAULT_FOREST_GAMEPLAY_POLICY.version,
    playsRequired: positiveInt(input.playsRequired, defaults.playsRequired, 10, boss ? 1 : 2),
    reward: {
      acorns: nonNegativeInt(input.reward?.acorns, defaults.reward.acorns, 999),
      stars: nonNegativeInt(input.reward?.stars, defaults.reward.stars, 3),
    },
    replay: {
      acorns: nonNegativeInt(input.replay?.acorns, defaults.replay.acorns, 999),
      stars: nonNegativeInt(input.replay?.stars, defaults.replay.stars, 3),
    },
    retry: {
      immediatelyRepeatWrongQuestion: input.retry?.immediatelyRepeatWrongQuestion !== false,
      mailboxRetryLimit: nonNegativeInt(input.retry?.mailboxRetryLimit, defaults.retry.mailboxRetryLimit, 5),
      deduplicateMailboxQuestionPerPlay: input.retry?.deduplicateMailboxQuestionPerPlay !== false,
    },
    answerHint: {
      wrongAttemptsToShowIcon: positiveInt(input.answerHint?.wrongAttemptsToShowIcon, defaults.answerHint.wrongAttemptsToShowIcon, 20),
      revealOnlyWhenTapped: input.answerHint?.revealOnlyWhenTapped !== false,
    },
  };
  if (boss) {
    const source = input.boss;
    policy.boss = {
      rounds: positiveInt(source?.rounds, defaults.boss!.rounds, 10),
      selectDistinctLevels: source?.selectDistinctLevels !== false,
      sortByDifficultyAscending: source?.sortByDifficultyAscending !== false,
      replayAcorns: nonNegativeInt(source?.replayAcorns, defaults.boss!.replayAcorns, 999),
      replayStars: nonNegativeInt(source?.replayStars, defaults.boss!.replayStars, 3),
      replayBadge: source?.replayBadge === true,
      actorAssetId: typeof source?.actorAssetId === 'string' && /^[a-z0-9_]+$/.test(source.actorAssetId) ? source.actorAssetId : defaults.boss!.actorAssetId,
      progressItemAssetId: typeof source?.progressItemAssetId === 'string' && /^[a-z0-9_]+$/.test(source.progressItemAssetId) ? source.progressItemAssetId : defaults.boss!.progressItemAssetId,
      progressItemNameVi: typeof source?.progressItemNameVi === 'string' && source.progressItemNameVi.trim().length > 0 ? source.progressItemNameVi.trim().slice(0, 48) : defaults.boss!.progressItemNameVi,
    };
  }
  return policy;
}

/** Already published revisions without a policy retain the legacy three plays until republished. */
export function publishedGameplayPolicy(value?:Partial<GameplayPolicy>,isBoss=false){
 return normalizeGameplayPolicy({...value,playsRequired:value?.playsRequired??(isBoss?1:3)},isBoss);
}
