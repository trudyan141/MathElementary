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
  contentVersionId?:string|null;
  practice?: import('../../../../packages/shared-types/src/practice').PracticeDescriptor;
  campaignReplay?: boolean;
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
  remediationQuestId?:string;
  playsDone?: number;
  playsRequired?: number;
}
// Ordinary forest stations grant three acorns after a three-play cycle; the boss has its own policy.
export const PERFECT_CLEAR_REWARD = { stars: 0, acorns: 3 } as const;
export const RETRY_REWARD = { stars: 0, acorns: 1 } as const;
