import type { PrebuiltLevelBlueprint } from '@math-for-kids/shared-types';
export const SHAPES = ['circle', 'square', 'triangle', 'rectangle'] as const;
export type FlatShape = typeof SHAPES[number];
export class PuzzleGateRound {
  readonly mapping: Record<string, string>;
  readonly slots: string[];
  readonly activeSlots: string[];
  readonly questionIds: Record<string,string>;
  readonly filled = new Set<string>();
  readonly missed = new Set<string>();
  readonly attempts = new Map<string, number>();
  constructor(readonly level: PrebuiltLevelBlueprint, retryIds?: string[]) {
    this.slots = level.gameplayData.targetSlots as string[];
    this.mapping = level.deterministicValidation.slotsMapping as Record<string, string>;
    const available = level.gameplayData.availableShapes as string[];
    if (level.mechanicType !== 'puzzle_gate' || !Array.isArray(this.slots) || !this.slots.length || !this.mapping ||
      !Array.isArray(available) || available.some(s => !SHAPES.includes(s as FlatShape)) || new Set(this.slots).size !== this.slots.length ||
      this.slots.some(id => !available.some(s => this.mapping[id] === 'shape_' + s))) throw new Error('Invalid puzzle blueprint');
    const slotFor=(id:string)=>id.startsWith(level.levelId+':')?id.slice(level.levelId.length+1):id;
    const retrySlots=retryIds?.map(slotFor);
    if (retrySlots && (!retrySlots.length || new Set(retrySlots).size !== retrySlots.length || retrySlots.some(id => !this.slots.includes(id)))) throw new Error('Invalid retry queue');
    this.questionIds=Object.fromEntries(this.slots.map(id=>[id,retryIds?.find(q=>slotFor(q)===id)??(level.contentVersionId?level.levelId+':'+id:id)]));
    this.activeSlots = retrySlots ? [...retrySlots] : [...this.slots];
    this.slots.filter(id => !this.activeSlots.includes(id)).forEach(id => this.filled.add(id));
  }
  place(shape: FlatShape, slotId: string) {
    if (!SHAPES.includes(shape) || !this.activeSlots.includes(slotId) || this.filled.has(slotId)) return { accepted: false, correct: false, complete: false, attempt: 0 };
    const attempt = (this.attempts.get(slotId) || 0) + 1; this.attempts.set(slotId, attempt);
    const correct = this.mapping[slotId] === 'shape_' + shape;
    if (correct) this.filled.add(slotId); else this.missed.add(slotId);
    return { accepted: true, correct, complete: this.filled.size === this.slots.length, attempt };
  }
}
