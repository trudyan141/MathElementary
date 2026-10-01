import { VISUAL_HELP_ASSETS,visualHint,needsVisualVoice } from '../ui/visualHelp';
import { pauseButton,openPause,PAUSE_ASSETS } from '../ui/pauseControls';
import { journalSnapshot } from '../models/journal';
import { prefersReducedMotion } from '../services/preferences';
import Phaser from 'phaser';
import type { PrebuiltLevelBlueprint } from '@math-for-kids/shared-types';
import { blueprintForLevel, FOREST_CATALOG, layoutPath, levelAccess } from '../models/regionPath';
import { PuzzleGateRound, SHAPES, type FlatShape } from '../models/puzzleGate';
import { PERFECT_CLEAR_REWARD, type LevelResult } from '../models/tapCount';
import { HERO_IDS, art, gameButton, loadShared } from '../ui/gameplayArt';
import { gameApi } from '../services/api';
import { soundService } from '../services/audio';

const KEYS = [...PAUSE_ASSETS,...VISUAL_HELP_ASSETS,'loading_forest_clearing', 'puzzle_gate_leaf', 'socket_circle', 'socket_square', ...SHAPES.map(s => 'shape_' + s),
  'nene_idle', 'nene_wave', 'nene_think', 'chibi_star_sparkle', 'close_button', 'cta_play_plate'];
const WORDS: Record<FlatShape, string> = { circle: 'Hình tròn', square: 'Hình vuông', triangle: 'Hình tam giác', rectangle: 'Hình chữ nhật' };
export class PuzzleGateScene extends Phaser.Scene {
  private remediationQuestId?:string;
  private level!: PrebuiltLevelBlueprint;
  private round!: PuzzleGateRound;
  private heroId = '';
  private error = '';
  private runId = '';
  private elapsed = 0;
  private lastAnswerElapsed = 0;
  private hints = 0;
  private settled = false;
  private reduced = false;
  private selected?: FlatShape;
  private activeDrag?: { shape: FlatShape; id: number; startX: number; startY: number; dx: number; dy: number; moved: boolean };
  private tokens = new Map<FlatShape, Phaser.GameObjects.Container>();
  private homes = new Map<FlatShape, { x: number; y: number }>();
  private targets = new Map<string, Phaser.GameObjects.Container>();
  private doors: Phaser.GameObjects.Container[] = [];
  private nene!: Phaser.GameObjects.Image;
  private hero!: Phaser.GameObjects.Image;
  private hint?: Phaser.Time.TimerEvent;
  private neneReset?: Phaser.Time.TimerEvent;
  private focusedSlot = 0;
  constructor() { super('Gameplay03FScene'); }
  init(data: { levelId?: string; retryQuestionIds?: string[];remediationQuestId?:string } = {}) {
    this.remediationQuestId=undefined;this.error = ''; this.elapsed = 0; this.lastAnswerElapsed = 0; this.hints = 0; this.settled = false; this.selected = undefined; this.activeDrag = undefined; this.focusedSlot = 0;
    this.tokens.clear(); this.targets.clear(); this.homes.clear(); this.doors = [];
    this.heroId = gameApi.getChosenAvatarId(); this.runId = crypto.randomUUID();
    this.reduced = prefersReducedMotion();
    const mapped = blueprintForLevel(data.levelId || 'nf_003'), profile = gameApi.getProfile();
    if (!mapped || mapped.screenId !== '03F' || !HERO_IDS.includes(this.heroId as typeof HERO_IDS[number])) { this.error = 'Hành trình chưa sẵn sàng.'; return; }
    if (levelAccess(layoutPath(FOREST_CATALOG, 1080), mapped.blueprint.levelId, profile.completedLevels, profile.isFastTrackEnabled) === 'locked') { this.error = 'Con hoàn thành trạm trước nhé.'; return; }
    if(data.remediationQuestId){const quest=journalSnapshot(gameApi.getHistory()).retry.find(q=>q.questId===data.remediationQuestId&&q.levelId===mapped.blueprint.levelId);if(!quest||!data.retryQuestionIds||quest.questionIds.length!==data.retryQuestionIds.length||quest.questionIds.some(id=>!data.retryQuestionIds!.includes(id))){this.error='Thư này đã được luyện rồi.';return;}this.remediationQuestId=quest.questId;}
    this.level = mapped.blueprint as PrebuiltLevelBlueprint;
    try { this.round = new PuzzleGateRound(this.level, data.retryQuestionIds); } catch { this.error = 'Con quay lại bản đồ nhé.'; }
  }
  preload() { loadShared(this, [...KEYS, ...(this.error ? [] : [this.heroId, this.heroId + '_celebrate'])]); }
  create() {
    if (this.error || [...KEYS, this.heroId, this.heroId + '_celebrate'].some(key => !this.textures.exists(key))) {
      this.add.text(this.scale.width / 2, 400, this.error || 'Chưa tải đủ hình. Con thử lại nhé.', { fontFamily: 'Nunito', fontSize: '36px', color: '#5C3D2E' }).setOrigin(.5);
      gameButton(this, this.scale.width / 2, 570, this.error ? 'Về bản đồ' : 'Thử lại', () => this.error ? this.back() : this.scene.restart({ levelId: this.level.levelId, retryQuestionIds: this.round.activeSlots }), true); return;
    }
    this.draw(); this.resetHint();
    this.input.on('pointermove', this.move, this); this.input.on('pointerup', this.release, this); this.input.on('gameout', this.cancelDrag, this);
    this.input.keyboard?.on('keydown', this.keydown, this); this.scale.on('resize', this.resize, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.hint?.remove(); this.neneReset?.remove(); this.activeDrag = undefined;
      this.input.off('pointermove', this.move, this); this.input.off('pointerup', this.release, this); this.input.off('gameout', this.cancelDrag, this);
      this.input.keyboard?.off('keydown', this.keydown, this); this.scale.off('resize', this.resize, this); soundService.stopVoice();
    });
  }
  update(_time: number, delta: number) { if (!this.error && !this.settled) this.elapsed += Math.min(delta, 250); }
  private draw() {
    const { width, height } = this.scale, cx = width / 2;
    const bg = this.add.image(cx, height / 2, 'loading_forest_clearing'); bg.setScale(Math.max(width / bg.width, height / bg.height));
    this.doors = [-1, 1].map(side => {
      const door = this.add.container(cx, 800);
      const leaf = art(this, side * 148, -335, 'puzzle_gate_leaf', 670).setDisplaySize(296, 670); if (side === 1) leaf.setFlipX(true);
      door.add(leaf); return door;
    });
    this.targets.clear(); this.tokens.clear(); this.homes.clear();
    this.round.slots.forEach((id, index) => {
      const shape = this.round.mapping[id].replace('shape_', '') as FlatShape;
      const localX = index % 2 === 0 ? -145 : 145, localY = -330 + Math.floor(index / 2) * 220;
      const target = this.add.container(localX, localY); target.add(art(this, 0, 0, 'socket_' + shape, 195));
      target.setSize(210, 210).setInteractive({ useHandCursor: true });
      this.doors[index % 2].add(target); this.targets.set(id, target);
      if (this.round.filled.has(id)) target.add(art(this, 0, 0, 'shape_' + shape, 130));
      let down: { id: number; x: number; y: number } | undefined;
      target.on('pointerdown', (p: Phaser.Input.Pointer) => { down = { id: p.id, x: p.x, y: p.y }; });
      target.on('pointerup', (p: Phaser.Input.Pointer) => {
        if (down?.id === p.id && Math.hypot(p.x - down.x, p.y - down.y) * this.scale.displaySize.width / width < 12 && !this.activeDrag && this.selected) this.place(this.selected, id);
        down = undefined;
      });
    });
    SHAPES.forEach((shape, index) => {
      const x = cx + (index - 1.5) * 235, y = 930, token = this.add.container(x, y);
      token.add(art(this, 0, 0, 'shape_' + shape, shape === 'rectangle' ? 95 : 155));
      token.setSize(210, 210).setInteractive({ useHandCursor: true }); this.tokens.set(shape, token); this.homes.set(shape, { x, y });
      if ([...this.round.filled].some(id => this.round.mapping[id] === 'shape_' + shape)) token.setVisible(false).disableInteractive();
      token.on('pointerdown', (p: Phaser.Input.Pointer) => {
        if (this.settled || this.activeDrag || !token.visible) return;
        this.tweens.killTweensOf(token);
        this.select(shape); this.activeDrag = { shape, id: p.id, startX: p.x, startY: p.y, dx: token.x - p.x, dy: token.y - p.y, moved: false };
        token.setDepth(20); this.hint?.remove();
      });
    });
    this.hero = art(this, width * .14, height - 85, this.heroId, 285).setOrigin(.5, 1);
    this.nene = art(this, width * .86, height - 85, 'nene_idle', 205).setOrigin(.5, 1);
    pauseButton(this);
    const close = this.add.container(Math.round(Math.max(90, Math.min(220, (width - 1920) * .15 + 90))), 110);
    close.add(art(this, 0, 0, 'close_button', 76).setDisplaySize(76, 76)); close.setSize(100, 100).setInteractive({ useHandCursor: true }).on('pointerup', () => openPause(this));
  }
  private select(shape: FlatShape) {
    this.selected = shape;
    this.tokens.forEach((token, id) => token.setScale(id === shape && !this.reduced ? 1.04 : 1));
    soundService.playPop(); soundService.speakPrompt(WORDS[shape]);
  }
  private targetPoint(id: string) { const t = this.targets.get(id)!; return { x: this.scale.width / 2 + t.x, y: 800 + t.y }; }
  private move(p: Phaser.Input.Pointer) {
    const drag = this.activeDrag; if (!drag || p.id !== drag.id || this.settled) return;
    if (Math.hypot(p.x - drag.startX, p.y - drag.startY) * this.scale.displaySize.width / this.scale.width > 8) drag.moved = true;
    if (!drag.moved) return;
    const token = this.tokens.get(drag.shape)!; token.x = Math.max(110, Math.min(this.scale.width - 110, p.x + drag.dx)); token.y = Math.max(230, Math.min(970, p.y + drag.dy));
    this.targets.forEach((view, id) => { const point = this.targetPoint(id); view.setScale(!this.reduced && !this.round.filled.has(id) && this.round.mapping[id] === 'shape_' + drag.shape && Math.hypot(token.x - point.x, token.y - point.y) < 50 ? 1.06 : 1); });
  }
  private release(p: Phaser.Input.Pointer) {
    const drag = this.activeDrag; if (!drag || drag.id !== p.id) return;
    this.activeDrag = undefined; this.targets.forEach(t => t.setScale(1));
    if (drag.moved) {
      const token = this.tokens.get(drag.shape)!;
      const target = this.round.slots.find(id => { const point = this.targetPoint(id); return Math.hypot(token.x - point.x, token.y - point.y) < 50; });
      if (target) this.place(drag.shape, target); else this.returnHome(drag.shape);
      this.selected = undefined;
    }
    if (!this.settled) this.resetHint();
  }
  private returnHome(shape: FlatShape) {
    const token = this.tokens.get(shape)!, home = this.homes.get(shape)!;
    this.tweens.killTweensOf(token); token.setScale(1).setDepth(0);
    if (this.reduced) { token.x = home.x; token.y = home.y; }
    else this.tweens.add({ targets: token, x: home.x, y: home.y, angle: 0, duration: 240, ease: 'Back.easeOut' });
  }
  private place(shape: FlatShape, id: string) {
    if (this.settled) return;
    const answer = this.round.place(shape, id); if (!answer.accepted) { this.returnHome(shape); return; }
    const profile = gameApi.getProfile();
    gameApi.pushAttempt({ eventId: this.runId + ':' + id + ':' + answer.attempt, runId: this.runId, answer: shape, childId: profile.childId, levelId: this.level.levelId,
      questionId: id, skillId: this.level.targetSkillId, cognitiveLevel: this.level.cognitiveLevel, attemptNumber: answer.attempt,
      isCorrect: answer.correct, timeSpentMs: Math.round(this.elapsed - this.lastAnswerElapsed), hintsUsed: this.hints, interactionType: 'puzzle_gate', timestamp: Date.now() });
    this.lastAnswerElapsed = this.elapsed;
    this.selected = undefined;
    if (!answer.correct) {
      soundService.playSoftRetry(); soundService.speakPrompt('Mình tìm hình giống chiếc ổ nhé.'); this.poseNene('nene_think'); this.returnHome(shape);
    } else {
      const original = this.tokens.get(shape)!; original.disableInteractive();
      const token = art(this, 0, 0, 'shape_' + shape, 130); this.targets.get(id)!.add(token);
      soundService.playCorrectChime(); soundService.speakPrompt(WORDS[shape]); this.poseNene('nene_wave');
      if (!this.reduced) {
        token.setVisible(false);
        const point = this.targetPoint(id);
        this.tweens.add({ targets: original, x: point.x, y: point.y, scaleX: .85, scaleY: .85, duration: 180, ease: 'Sine.easeOut',
          onComplete: () => { original.setVisible(false); token.setVisible(true); } });
        const base = token.scaleX; token.setScale(base * .9);
        this.tweens.add({ targets: token, scaleX: base, scaleY: base, angle: 0, duration: 180, ease: 'Back.easeOut' });
        const fx = art(this, point.x, point.y - 70, 'chibi_star_sparkle', 42);
        this.tweens.add({ targets: fx, alpha: 0, y: fx.y - 35, duration: 400, onComplete: () => fx.destroy() });
      } else original.setVisible(false);
    }
    if (answer.complete) this.finish(); else this.resetHint();
  }
  private poseNene(key: string) {
    this.neneReset?.remove(); this.nene.destroy(); this.nene = art(this, this.scale.width * .86, this.scale.height - 85, key, 205).setOrigin(.5, 1);
    this.neneReset = this.time.delayedCall(1000, () => { if (!this.settled) this.poseNeneIdle(); });
  }
  private poseNeneIdle() { this.nene.destroy(); this.nene = art(this, this.scale.width * .86, this.scale.height - 85, 'nene_idle', 205).setOrigin(.5, 1); }
  private visualCue?:Phaser.GameObjects.Image;
  private resetHint() {
    this.visualCue?.destroy();
    this.hint?.remove(); this.hint = this.time.delayedCall(3000, () => {
      if (this.settled || this.activeDrag) return;
      this.hints++; soundService.speakPrompt(this.level.questionPromptVi);
      const id = this.round.slots.find(s => !this.round.filled.has(s)); if (!id) return;
      const token = this.tokens.get(this.round.mapping[id].replace('shape_', '') as FlatShape)!;this.visualCue=visualHint(this,token.x,token.y);if(needsVisualVoice())this.poseNene('nene_quiet_help');
      if (!this.reduced) this.tweens.add({ targets: [token, this.targets.get(id)!], alpha: .65, duration: 300, yoyo: true, repeat: 1 });
    });
  }
  private finish() {
    if (this.settled) return; this.settled = true; this.visualCue?.destroy();this.hint?.remove(); this.neneReset?.remove(); this.activeDrag = undefined;
    const profile = gameApi.getProfile(), wrong = [...this.round.missed], first = !profile.completedLevels.includes(this.level.levelId);
    if (!wrong.length) gameApi.recordLevelCompletion(this.level.levelId, PERFECT_CLEAR_REWARD.stars, PERFECT_CLEAR_REWARD.acorns,this.remediationQuestId);
    const result: LevelResult = { runId: this.runId, levelId: this.level.levelId, screenId: '03F', childId: profile.childId,
      chosenAvatarId: this.heroId, timeSpentMs: Math.round(this.elapsed), correctCount: this.round.activeSlots.length - wrong.length,
      totalQuestions: this.round.activeSlots.length, stars: wrong.length ? 0 : 3, acorns: !wrong.length?(this.remediationQuestId?60:first?30:0):0,
      firstCompletion: !wrong.length && first, incorrectQuestionIds: wrong };
    this.registry.set('last-level-result', result);
    this.hero.destroy(); this.hero = art(this, this.scale.width * .14, this.scale.height - 85, wrong.length ? this.heroId : this.heroId + '_celebrate', 285).setOrigin(.5, 1);
    if (!this.reduced) this.doors.forEach((door, i) => this.tweens.add({ targets: door, x: door.x + (i ? 300 : -300), duration: 650, ease: 'Sine.easeInOut' }));
    this.time.delayedCall(this.reduced ? 150 : 850, () => this.scene.start(wrong.length ? 'SummaryRetryScene' : 'VictoryScene', { result }));
  }
  private keydown(e: KeyboardEvent) {
    if (this.settled) return;
    if (e.key === 'Escape'){openPause(this);return;}
    const index = Number(e.key) - 1; if (index >= 0 && index < SHAPES.length && this.tokens.get(SHAPES[index])?.visible) this.select(SHAPES[index]);
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      this.focusedSlot = (this.focusedSlot + 1) % this.round.slots.length;
      this.targets.forEach((target, id) => target.setAlpha(id === this.round.slots[this.focusedSlot] ? 1 : .75));
    }
    if (e.key === 'Enter' && this.selected) this.place(this.selected, this.round.slots[this.focusedSlot]);
  }
  private cancelDrag() { const drag = this.activeDrag; this.activeDrag = undefined; if (drag) this.returnHome(drag.shape); this.selected = undefined; this.targets.forEach(t => t.setScale(1)); if (!this.settled) this.resetHint(); }
  applyReducedMotion(){const next=prefersReducedMotion();if(next===this.reduced)return;this.reduced=next;this.resize();}
  private resize() { this.activeDrag = undefined; this.selected = undefined; this.neneReset?.remove(); this.tweens.killAll(); this.children.removeAll(true); this.draw(); if (!this.settled) this.resetHint(); }
  private back() { this.scene.start('WorldMapScene', { view: 'region-level-path' }); }
}
