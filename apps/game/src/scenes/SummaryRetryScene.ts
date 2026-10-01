import { prefersReducedMotion } from '../services/preferences';
import Phaser from 'phaser';
import type { PrebuiltLevelBlueprint } from '@math-for-kids/shared-types';
import type { LevelResult } from '../models/tapCount';
import { blueprintForLevel } from '../models/regionPath';
import { PuzzleGateRound } from '../models/puzzleGate';
import { LessonSession, lessonQuestions } from '../models/lessonSession';
import { art, gameButton, HERO_IDS, loadShared, numberDisplay, mathSign } from '../ui/gameplayArt';
import { gameApi } from '../services/api';
import { soundService } from '../services/audio';

const KEYS = ['loading_forest_clearing', 'parchment_modal', 'wooden_sign', 'cta_play_plate', 'close_button', 'number_glyphs',
  'leaf_particle', 'cognitive_branch', 'icon_star', 'nene_think', 'shape_circle', 'shape_square', 'math_signs'];
/** Only real current-run results; unplayed cognitive levels are never assigned scores. */
export class SummaryRetryScene extends Phaser.Scene {
  private result?: LevelResult;
  private reduced = false;
  private leaving = false;
  constructor() { super('SummaryRetryScene'); }
  init(data: { result?: LevelResult } = {}) {
    this.leaving = false; this.reduced = prefersReducedMotion();
    const result = data.result, mapped = result && blueprintForLevel(result.levelId), profile = gameApi.getProfile();
    this.result = undefined;
    if (!result || !mapped || result.screenId !== mapped.screenId || result.childId !== profile.childId || result.chosenAvatarId !== profile.chosenAvatarId ||
      !HERO_IDS.includes(result.chosenAvatarId as typeof HERO_IDS[number]) || !Number.isInteger(result.totalQuestions) || result.totalQuestions < 1 ||
      !Number.isInteger(result.correctCount) || result.correctCount < 0 || result.correctCount >= result.totalQuestions || result.stars !== 0 || result.acorns !== 0 ||
      !Array.isArray(result.incorrectQuestionIds) || result.incorrectQuestionIds.length !== result.totalQuestions - result.correctCount) return;
    const maximum=mapped.screenId==='03F'?new PuzzleGateRound(mapped.blueprint as PrebuiltLevelBlueprint).activeSlots.length:lessonQuestions(result.levelId).length;if(result.totalQuestions>maximum)return;
    try { if(mapped.screenId==='03F')new PuzzleGateRound(mapped.blueprint as PrebuiltLevelBlueprint, result.incorrectQuestionIds);
      else new LessonSession(result.levelId,result.incorrectQuestionIds); } catch { return; }
    this.result = result;
  }
  preload() { loadShared(this, [...KEYS, ...(this.result ? [this.result.chosenAvatarId,this.result.chosenAvatarId+'_encourage'] : [])]); }
  create() {
    if (!this.result) { this.back(); return; }
    if ([...KEYS, this.result.chosenAvatarId,this.result.chosenAvatarId+'_encourage'].some(key => !this.textures.exists(key))) {
      this.add.text(this.scale.width / 2, 400, 'Chưa tải đủ hình. Mình thử lại nhé.', { fontFamily: 'Nunito', fontSize: '36px', color: '#5C3D2E' }).setOrigin(.5);
      gameButton(this, this.scale.width / 2, 570, 'Thử lại', () => this.scene.restart({ result: this.result }), true); return;
    }
    this.draw(); soundService.speakPrompt('Con làm tốt lắm. Cùng Nene thử lại những hình mình vừa nhầm nhé.');
    this.scale.on('resize', this.resize, this); this.input.keyboard?.on('keydown-ESC', this.back, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => { this.scale.off('resize', this.resize, this); this.input.keyboard?.off('keydown-ESC', this.back, this); soundService.stopVoice(); });
  }
  private draw() {
    const { width, height } = this.scale, cx = width / 2, result = this.result!, level = blueprintForLevel(result.levelId)!.blueprint;
    const bg = this.add.image(cx, height / 2, 'loading_forest_clearing'); bg.setScale(Math.max(width / bg.width, height / bg.height));
    art(this, cx, 535, 'parchment_modal', 850).setDisplaySize(1120, 850);
    art(this, cx, 185, 'wooden_sign', 120).setDisplaySize(600, 120);
    this.add.text(cx, 182, 'Cùng Nene thử lại nhé!', { fontFamily: "'Baloo 2', Nunito, sans-serif", fontSize: '38px', color: '#5C3D2E', padding: { top: 10, bottom: 10 } }).setOrigin(.5);
    const icons = ['leaf_particle', 'cognitive_branch', 'icon_star'], names = ['Nhận biết nhanh nhạy', 'Tính toán vững vàng', 'Thử thách thông minh'];
    icons.forEach((key, index) => {
      const row = this.add.container(cx, 340 + index * 135); row.add(art(this, -390, 0, key, 68));
      row.add(this.add.text(-315, -25, names[index], { fontFamily: 'Nunito', fontSize: '29px', color: '#5C3D2E' }));
      const played = level.cognitiveLevel === index + 1;
      row.add(this.add.text(-315, 18, played ? 'Làm tốt / Cùng luyện thêm' : 'Chưa có câu trong lượt này', { fontFamily: 'Nunito', fontSize: '24px', color: '#715845' }));
      if (played) {
        row.add(numberDisplay(this, 210, 0, result.correctCount, 46)); row.add(numberDisplay(this, 350, 0, result.incorrectQuestionIds!.length, 46));
      }
      if (!this.reduced) { row.setAlpha(0); this.tweens.add({ targets: row, alpha: 1, duration: 220, delay: index * 160 }); }
    });
    result.incorrectQuestionIds!.forEach((id, index, ids) => {
      const x=cx+(index-(ids.length-1)/2)*135;
      if(result.screenId==='03F'){const mapping = level.deterministicValidation.slotsMapping as Record<string, string>;art(this,x,775,mapping[id],85);}
      else {const expected=lessonQuestions(result.levelId).find(q=>q.id===id)!.expected;
        if(typeof expected==='number')numberDisplay(this,x,775,expected,70);else if(['>','<','='].includes(expected))mathSign(this,x,775,expected,65);
        else art(this,x,775,'leaf_particle',70);}
    });
    art(this, width * .14, height - 100, result.chosenAvatarId+'_encourage', 295).setOrigin(.5, 1);
    art(this, width * .86, height - 100, 'nene_think', 225).setOrigin(.5, 1);
    gameButton(this, cx - 230, 970, 'Làm lại câu sai', () => this.retry(), this.reduced, 360);
    gameButton(this, cx + 230, 970, 'Về bản đồ', () => this.back(), this.reduced);
    const close = this.add.container(Math.round(Math.max(90, Math.min(220, (width - 1920) * .15 + 90))), 110);
    close.add(art(this, 0, 0, 'close_button', 76).setDisplaySize(76, 76)); close.setSize(100, 100).setInteractive({ useHandCursor: true }).on('pointerup', () => this.back());
  }
  private retry() {
    if (this.leaving || !this.result) return;
    this.leaving = true; this.scene.start('Gameplay'+this.result.screenId+'Scene', { levelId: this.result.levelId, retryQuestionIds: [...this.result.incorrectQuestionIds!] });
  }
  private back() { if (this.leaving) return; this.leaving = true; this.scene.start('WorldMapScene', { view: 'region-level-path' }); }
  private resize() { this.tweens.killAll(); this.children.removeAll(true); this.draw(); }
}
