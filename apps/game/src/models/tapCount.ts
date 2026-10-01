import type { PrebuiltLevelBlueprint } from '@math-for-kids/shared-types';
export class TapCountRound {
  readonly target: number;
  readonly counted = new Set<number>();
  constructor(readonly level: PrebuiltLevelBlueprint) {
    const target = Number(level.gameplayData.targetCount);
    if (level.mechanicType !== 'tap_count' || !Number.isInteger(target) || target < 1 || target > 10 || level.deterministicValidation.expectedAnswer !== target) {
      throw new Error('Invalid counting blueprint');
    }
    this.target = target;
  }
  tap(tokenId: number): { accepted: boolean; count: number; complete: boolean } {
    const accepted = Number.isInteger(tokenId) && tokenId >= 0 && tokenId < this.target && !this.counted.has(tokenId);
    if (accepted) this.counted.add(tokenId);
    return { accepted, count: this.counted.size, complete: this.counted.size === this.target };
  }
}
export interface LevelResult {
  practice?: import('../../../../packages/shared-types/src/practice').PracticeDescriptor;
  runId: string;
  levelId: string;
  screenId: string;
  childId: string;
  chosenAvatarId: string;
  timeSpentMs: number;
  correctCount: number;
  totalQuestions: number;
  stars: number;
  acorns: number;
  firstCompletion: boolean;
  incorrectQuestionIds?: string[];
}
// MVP correctness reward: counting is one completely correct question. No penalty for slower counting.
// Inventory 04 defines +30 acorns; replay rewards are suppressed by the profile service.
export const PERFECT_CLEAR_REWARD = { stars: 3, acorns: 30 } as const;
