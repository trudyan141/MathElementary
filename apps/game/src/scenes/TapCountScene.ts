import { pinned, finishPinned, leavePinned } from '../services/pinnedRuntime';
import {FeedbackSequence} from '../ui/feedbackSequence';
import {levelRequirements} from '../ui/levelRequirements';
import {savePractice} from '../services/practiceSession';
import {isPractice,type PracticeDescriptor} from '../../../../packages/shared-types/src/practice';
import {gamePreference,observeGamePreferences} from '../services/preferences';
import { VISUAL_HELP_ASSETS,visualHint,needsVisualVoice } from '../ui/visualHelp';
import { pauseButton,openPause,PAUSE_ASSETS } from '../ui/pauseControls';
import { prefersReducedMotion } from '../services/preferences';
import Phaser from 'phaser';
import { PrebuiltLevelBlueprint, safeUUID } from '@math-for-kids/shared-types';
import { blueprintForLevel, isLevelUnlocked } from '../models/regionPath';
import { TapCountRound, PERFECT_CLEAR_REWARD, type LevelResult } from '../models/tapCount';
import { gameApi } from '../services/api';
import { soundService } from '../services/audio';
import { HERO_IDS, loadShared, art, digit, gameButton, numberDisplay } from '../ui/gameplayArt';
import {saveBossRun,type BossRunContext} from '../models/bossRun';
import {advanceCampaignPlay} from '../services/campaignFlow';
import {bossPresentationAssets,drawBossRoundMarker} from '../ui/bossRoundMarker';

const COMMON = [...PAUSE_ASSETS,...VISUAL_HELP_ASSETS,'audio_speaker','level_requirements_frame','loading_forest_clearing', 'tree_apple', 'apple_counted', 'icon_acorn', 'wooden_sign',
  'close_button', 'cta_play_plate', 'number_glyphs', 'chibi_star_sparkle', 'icon_star', 'nene_idle', 'nene_wave'];
const NUMBER_WORDS = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'];
/** 03: nf_001/nf_002, no duplicate count, chosen hero, actual attempt and completion. */
export class TapCountScene extends Phaser.Scene {
  private requirements?:Phaser.GameObjects.Container;
  private level!: PrebuiltLevelBlueprint;
  private round!: TapCountRound;
  private heroId = '';
  private runId = '';
  private elapsedMs = 0;
  private settled = false;
  private reduced = false;
  private hintsUsed = 0;
  private hint?: Phaser.Time.TimerEvent;
  private glyph?: Phaser.GameObjects.Image | Phaser.GameObjects.Container;
  private hero!: Phaser.GameObjects.Image;
  private nene!: Phaser.GameObjects.Image;
  private tokenViews = new Map<number, Phaser.GameObjects.Container>();
  private error = '';
  private practice?:PracticeDescriptor;
  private retryQuestionIds?: string[];
  private bossContext?:BossRunContext;
  private campaignReplay=false;
  constructor() { super('Gameplay03Scene'); }
  init(data: { practice?:PracticeDescriptor; levelId?: string; retryQuestionIds?: string[];bossContext?:BossRunContext;runId?:string;campaignReplay?:boolean;contentVersionId?:string|null } = {}) {
    const previewLevel = import.meta.env.DEV ? new URLSearchParams(window.location.search).get('level') : null;
    this.practice=data.practice;
    this.retryQuestionIds=data.retryQuestionIds;
    this.bossContext=data.bossContext;
    this.campaignReplay=data.campaignReplay===true;
    this.runId=data.runId||safeUUID();
    if(this.practice)try{savePractice(this.practice,data.retryQuestionIds);}catch{this.error='Chưa lưu được bài luyện.';return;}
    if(data.practice&&!isPractice(data.practice,data.levelId||previewLevel||'nf_001')){this.error='Bài luyện chưa đọc được.';return;}
    const mapped = blueprintForLevel(data.levelId || previewLevel || 'nf_001',this.practice,data.contentVersionId??(!this.practice&&data.retryQuestionIds?gameApi.getHistory().filter(e=>e.levelId===data.levelId&&data.retryQuestionIds!.includes(e.questionId)).sort((a,b)=>b.timestamp-a.timestamp)[0]?.contentVersionId:undefined));
    this.error = ''; this.elapsedMs = 0; this.settled = false; this.hintsUsed = 0; this.tokenViews.clear();
    this.heroId = gameApi.getChosenAvatarId();
    this.reduced = prefersReducedMotion();
    if (!mapped || mapped.screenId !== '03' || !HERO_IDS.includes(this.heroId as typeof HERO_IDS[number])) {
      this.error = 'Hành trình này chưa sẵn sàng. Con quay lại chọn nhé.'; return;
    }
    if (!this.bossContext&&!isLevelUnlocked(mapped.blueprint.levelId, this.scale.height || 1080)) {
      this.error = 'Con hoàn thành trạm trước rồi quay lại nhé.'; return;
    }
    this.level = mapped.blueprint as PrebuiltLevelBlueprint; this.round = new TapCountRound(this.level);
  }
  preload() { loadShared(this, [...COMMON, ...(this.error ? [] : [this.heroId, this.heroId + '_celebrate',...bossPresentationAssets(this.bossContext)])]); }
  create() {
    const keys = [...COMMON, ...(this.error ? [] : [this.heroId, this.heroId + '_celebrate'])];
    if (keys.some(key => !this.textures.exists(key))) {
      this.showLoadError(); return;
    }
    if (this.error) {
      this.add.text(this.scale.width / 2, this.scale.height / 2, this.error, { fontFamily: 'Nunito', fontSize: '36px', color: '#5C3D2E' }).setOrigin(.5);
      gameButton(this, this.scale.width / 2, this.scale.height / 2 + 150, 'Quay lại', () => this.backToMap(), true);
      return;
    }
    soundService.prepareVoice(this.level.questionPromptVi);
    soundService.prepareVoice(NUMBER_WORDS[1]);
    this.renderRound();
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => { this.hint?.remove(); soundService.stopVoice(); });
    this.scale.on('resize', this.onResize, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => this.scale.off('resize', this.onResize, this));
    this.input.keyboard?.on('keydown',this.key,this);
    this.events.once('shutdown',()=>this.input.keyboard?.off('keydown',this.key,this));
    this.events.once('shutdown',observeGamePreferences(key=>{if(key==='showLevelRequirements')this.requirements?.setVisible(gamePreference(key));if(key==='autoHints'){if(!gamePreference('autoHints')&&this.visualCue){soundService.stopVoice();this.nene.destroy();this.nene=art(this,this.scale.width*.84,this.scale.height-95,'nene_idle',205).setOrigin(.5,1);}this.resetHint();}}));this.resetHint();
  }
  update(_time: number, delta: number) { if (!this.error && !this.settled) this.elapsedMs += Math.min(delta, 250); }
  private renderRound() {
    const { width, height } = this.scale;
    const bg = this.add.image(width / 2, height / 2, 'loading_forest_clearing');
    bg.setScale(Math.max(width / bg.width, height / bg.height));
    pauseButton(this);
    const safeX = Math.round(Math.max(90, Math.min(220, (width - 1920) * .15 + 90)));
    const close = this.add.container(safeX, 110);
    close.add(this.add.image(0, 0, 'close_button').setDisplaySize(76, 76));
    close.setSize(100, 100).setInteractive({ useHandCursor: true }).on('pointerup', () => this.backToMap());
    this.requirements=levelRequirements(this,this.level.nameVi,this.level.questionPromptVi);
    art(this, width / 2, 270, 'wooden_sign', 150).setDisplaySize(300, 150);
    this.glyph = numberDisplay(this, width / 2, 282, this.round.counted.size, 90);
    this.hero = art(this, width * .15, height - 95, this.settled ? this.heroId + '_celebrate' : this.heroId, 310).setOrigin(.5, 1);
    this.nene = art(this, width * .84, height - 95, this.settled ? 'nene_wave' : 'nene_idle', 205).setOrigin(.5, 1);
    if(this.bossContext)drawBossRoundMarker(this,this.bossContext);
    this.tokenViews.clear();
    for (let i = 0; i < this.round.target; i++) {
      const point = this.tokenPosition(i);
      const container = this.add.container(point.x, point.y);
      const counted = this.round.counted.has(i);
      const apple = this.level.gameplayData.objectType === 'apple_red';
      const sprite = art(this, 0, 0, apple ? (counted ? 'apple_counted' : 'tree_apple') : 'icon_acorn', 145);
      container.add(sprite);
      if (counted && !apple) container.add(art(this, 39, 43, 'icon_star', 30));
      container.setSize(185, 185);
      if (!counted && !this.settled) {
        container.setInteractive({ useHandCursor: true });
        let down: { x: number; y: number; id: number } | undefined;
        container.on('pointerdown', (pointer: Phaser.Input.Pointer) => { down = { x: pointer.x, y: pointer.y, id: pointer.id }; });
        container.on('pointerout', () => { down = undefined; });
        container.on('pointerup', (pointer: Phaser.Input.Pointer) => {
          if (down && down.id === pointer.id && Math.hypot(pointer.x - down.x, pointer.y - down.y) < 12 * width / this.scale.displaySize.width) this.count(i);
          down = undefined;
        });
      }
      this.tokenViews.set(i, container);
    }
  }
  private tokenPosition(index: number) {
    const positions = this.level.gameplayData.spawnPositions as { x: number; y: number }[] | undefined;
    if (positions) return { x: this.scale.width / 2 + (positions[index].x - 720) * 1.3, y: this.scale.height * .5 + (positions[index].y - 430) * 1.2 };
    const row = Math.floor(index / 4), col = index % 4;
    return { x: this.scale.width / 2 + (col - (row ? 1 : 1.5)) * 220, y: this.scale.height * .43 + row * 210 };
  }
  private count(index: number) {
    if (this.settled) return;
    const result = this.round.tap(index);
    if (!result.accepted) return;
    const container = this.tokenViews.get(index)!;
    container.disableInteractive();
    const image = container.list[0] as Phaser.GameObjects.Image;
    if (this.level.gameplayData.objectType === 'apple_red') {
      const replacement = art(this, 0, 0, 'apple_counted', 145);
      image.destroy(); container.addAt(replacement, 0);
    } else container.add(art(this, 39, 43, 'icon_star', 30));
    this.glyph?.destroy(); this.glyph = numberDisplay(this, this.scale.width / 2, 282, result.count, 90);
    soundService.playPop(); soundService.speakPrompt(NUMBER_WORDS[result.count]);
    if (NUMBER_WORDS[result.count + 1]) soundService.prepareVoice(NUMBER_WORDS[result.count + 1]);
    if (!this.reduced) {
      this.tweens.add({ targets: container, scaleX: 1.08, scaleY: .94, duration: 100, yoyo: true, ease: 'Back.easeOut' });
      const star = art(this, container.x, container.y - 70, 'chibi_star_sparkle', 27);
      this.tweens.add({ targets: star, y: star.y - 40, alpha: 0, duration: 400, onComplete: () => star.destroy() });
    }
    if (result.complete) this.completeRound(); else this.resetHint();
  }
  private hintFlash?:Phaser.Tweens.Tween;private visualCue?:Phaser.GameObjects.Image;
  private resetHint() {
    this.visualCue?.destroy();this.hintFlash?.stop();this.hintFlash=undefined;
    this.hint?.remove();
    this.tokenViews.forEach(token=>{token.setAlpha(1);});
    if(!gamePreference('autoHints'))return;
    this.hint = this.time.delayedCall(3000, () => {
      if (!gamePreference('autoHints') || this.settled || !this.sys.isActive()) return;
      this.hintsUsed++;
      soundService.speakHint(this.level.questionPromptVi);
      const next = [...this.tokenViews].find(([id]) => !this.round.counted.has(id))?.[1];
      if(next){this.visualCue=visualHint(this,next.x,next.y);if(needsVisualVoice()){this.nene.destroy();this.nene=art(this,this.scale.width*.84,this.scale.height-95,'nene_quiet_help',205).setOrigin(.5,1);}}
      if (next && !this.reduced) this.hintFlash=this.tweens.add({ targets: next, alpha: .65, duration: 300, yoyo: true, repeat: 1 });
    });
  }
  private completeRound() {
    this.settled = true; this.visualCue?.destroy();this.hintFlash?.stop();this.hintFlash=undefined;this.hint?.remove();
    const context=pinned();if(context)context.answers[this.level.levelId+':count']=this.round.target;
    if(finishPinned(this))return;
    const profile = gameApi.getProfile();
    const first = (!this.practice||this.campaignReplay) && !profile.completedLevels.includes(this.level.levelId);
    let stars = 0, acorns = 0;
    gameApi.pushAttempt({practice:this.practice,contentVersionId:this.level.contentVersionId, eventId: this.runId, runId: this.runId, answer: this.round.target, childId: profile.childId, levelId: this.level.levelId,
      questionId: this.level.levelId + ':count', skillId: this.level.targetSkillId, cognitiveLevel: this.level.cognitiveLevel,
      attemptNumber: 1, isCorrect: true, timeSpentMs: Math.round(this.elapsedMs), hintsUsed: this.hintsUsed,
      interactionType: 'tap_count', timestamp: Date.now() });
    const beforeStars=profile.totalStars,beforeAcorns=profile.totalAcorns;
    if(!this.practice||this.campaignReplay)gameApi.recordLevelCompletion(this.level.levelId,0,0,undefined,this.level.campaignConfig,this.campaignReplay);
    stars=profile.totalStars-beforeStars;acorns=profile.totalAcorns-beforeAcorns;
    const playsDone=this.practice&&!this.campaignReplay?0:gameApi.getCampaignPlayCount(this.level.levelId,this.level.campaignConfig),playsRequired=gameApi.getCampaignPlaysRequired(this.level.levelId,this.level.campaignConfig);
    const result: LevelResult = { contentVersionId:this.level.contentVersionId??null,practice:this.practice, runId: this.runId, levelId: this.level.levelId, screenId: '03', childId: profile.childId,
      chosenAvatarId: this.heroId, timeSpentMs: Math.round(this.elapsedMs), correctCount: 1, totalQuestions: 1,
      stars, acorns, firstCompletion: first&&playsDone>=playsRequired,playsDone,playsRequired,campaignReplay:this.campaignReplay };
    if(this.practice)try{savePractice(this.practice,this.retryQuestionIds,true);}catch{}
    this.registry.set('last-level-result', result);
    this.hero.destroy(); this.hero = art(this, this.scale.width * .15, this.scale.height - 95, this.heroId + '_celebrate', 310).setOrigin(.5, 1);
    this.nene.destroy(); this.nene = art(this, this.scale.width * .84, this.scale.height - 95, 'nene_wave', 205).setOrigin(.5, 1);
    new FeedbackSequence(this, () => {
      soundService.playCorrectChime();
      if(this.bossContext){const context={...this.bossContext,activeRun:undefined,completed:[...this.bossContext.completed,{levelId:this.level.levelId,runId:this.runId}]};saveBossRun(context);this.scene.start('GameplayBossRunScene',{context});return;}
      if((!this.practice||this.campaignReplay)&&advanceCampaignPlay(this,this.level.levelId,'03',playsDone,playsRequired))return;
      if (this.scene.manager.keys.VictoryScene) this.scene.start('VictoryScene', { result });
      else gameButton(this, this.scale.width / 2, this.scale.height - 140, 'Về bản đồ', () => this.backToMap(), this.reduced);
    },this.reduced);
  }
  private key(e:KeyboardEvent){if(e.key==='Escape'){this.backToMap();return;}const index=Number(e.key)-1;if(index>=0&&index<this.round.target)this.count(index);}
  applyReducedMotion(){const next=prefersReducedMotion();if(next===this.reduced)return;this.reduced=next;this.onResize();}
  private onResize() {
    this.tweens.killAll(); this.children.removeAll(true); this.renderRound();
    if (!this.settled) this.resetHint();
  }
  private backToMap() { if(leavePinned(this))return; soundService.stopVoice(); soundService.playPop(); this.scene.start('WorldMapScene', { view: 'region-level-path' }); }
  private showLoadError() {
    this.add.text(this.scale.width / 2, this.scale.height / 2 - 90, 'Chưa tải đủ hình. Con thử lại nhé.', { fontFamily: 'Nunito', fontSize: '36px', color: '#5C3D2E' }).setOrigin(.5);
    this.add.zone(this.scale.width / 2, this.scale.height / 2 + 80, 400, 150).setInteractive().on('pointerup', () => this.scene.restart({ levelId: this.level?.levelId }));
  }
}
