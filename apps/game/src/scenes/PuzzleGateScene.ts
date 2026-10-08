import {nearestDrop,propOverlap} from '../ui/dropGeometry';
import { pinned, finishPinned, leavePinned } from '../services/pinnedRuntime';
import {FeedbackSequence} from '../ui/feedbackSequence';
import {levelRequirements} from '../ui/levelRequirements';
import {savePractice} from '../services/practiceSession';
import {isPractice,type PracticeDescriptor} from '../../../../packages/shared-types/src/practice';
import {gamePreference,observeGamePreferences} from '../services/preferences';
import { VISUAL_HELP_ASSETS,visualHint,needsVisualVoice } from '../ui/visualHelp';
import { pauseButton,openPause,PAUSE_ASSETS } from '../ui/pauseControls';
import { journalSnapshot } from '../models/journal';
import { prefersReducedMotion } from '../services/preferences';
import Phaser from 'phaser';
import { PrebuiltLevelBlueprint, safeUUID } from '@math-for-kids/shared-types';
import { blueprintForLevel, isLevelUnlocked } from '../models/regionPath';
import { PuzzleGateRound, SHAPES, type FlatShape } from '../models/puzzleGate';
import { PERFECT_CLEAR_REWARD, type LevelResult } from '../models/tapCount';
import { HERO_IDS, art, gameButton, loadShared } from '../ui/gameplayArt';
import { gameApi } from '../services/api';
import { soundService } from '../services/audio';
import {saveBossRun,type BossRunContext} from '../models/bossRun';
import {advanceCampaignPlay} from '../services/campaignFlow';
import {bossPresentationAssets,drawBossRoundMarker} from '../ui/bossRoundMarker';

const KEYS = [...PAUSE_ASSETS,...VISUAL_HELP_ASSETS,'audio_speaker','level_requirements_frame','loading_forest_clearing','number_glyphs', ...SHAPES.flatMap(s => ['socket_' + s, 'shape_' + s]),
  'nene_idle', 'nene_wave', 'nene_think', 'chibi_star_sparkle', 'close_button', 'cta_play_plate', 'caption_hint_mark', 'wooden_sign'];
const WORDS: Record<FlatShape, string> = { circle: 'Hình tròn', square: 'Hình vuông', triangle: 'Hình tam giác', rectangle: 'Hình chữ nhật' };
export class PuzzleGateScene extends Phaser.Scene {
  private feedback?:FeedbackSequence;
  private requirements?:Phaser.GameObjects.Container;
  private remediationQuestId?:string;
  private answerHint?:Phaser.GameObjects.Container;
  private answerReveal?:Phaser.GameObjects.Container;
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
  private practice?:PracticeDescriptor;
  private retryQuestionIds?: string[];
  private bossContext?:BossRunContext;
  private campaignReplay=false;
  private cityGate(){return ['city_gate','city_missing'].includes(String(this.level?.gameplayData.puzzlePresentation));}
  private gateArt(){return this.cityGate()?['shape_city_path_tile_v1','shape_city_gate_frame_v1','shape_city_gate_door_left_v1','shape_city_gate_door_right_v1','chibi_soft_glow']:['puzzle_gate_leaf'];}
  private trayShapes():readonly FlatShape[]{return this.level?.gameplayData.puzzlePresentation==='city_missing'?SHAPES:this.cityGate()?this.round.slots.map(id=>this.round.mapping[id].replace('shape_','') as FlatShape):SHAPES;}
  constructor() { super('Gameplay03FScene'); }
  init(data: { practice?:PracticeDescriptor; levelId?: string; retryQuestionIds?: string[];remediationQuestId?:string;bossContext?:BossRunContext;runId?:string;campaignReplay?:boolean;contentVersionId?:string|null } = {}) {
    this.remediationQuestId=undefined;this.answerHint=undefined;this.answerReveal=undefined;this.error = ''; this.elapsed = 0; this.lastAnswerElapsed = 0; this.hints = 0; this.settled = false; this.selected = undefined; this.activeDrag = undefined; this.focusedSlot = 0;
    this.tokens.clear(); this.targets.clear(); this.homes.clear(); this.doors = [];
    this.heroId = gameApi.getChosenAvatarId(); this.runId = data.runId||safeUUID();
    this.reduced = prefersReducedMotion();
    this.practice=data.practice;
    this.retryQuestionIds=data.retryQuestionIds;
    this.bossContext=data.bossContext;
    this.campaignReplay=data.campaignReplay===true;
    if(this.practice)try{savePractice(this.practice,data.retryQuestionIds);}catch{this.error='Chưa lưu được bài luyện.';return;}
    if(data.practice&&!isPractice(data.practice,data.levelId||'nf_003')){this.error='Bài luyện chưa đọc được.';return;}
    const mapped = blueprintForLevel(data.levelId || 'nf_003',this.practice,data.contentVersionId??(!this.practice&&data.retryQuestionIds?gameApi.getHistory().filter(e=>e.levelId===data.levelId&&data.retryQuestionIds!.includes(e.questionId)).sort((a,b)=>b.timestamp-a.timestamp)[0]?.contentVersionId:undefined));
    if (!mapped || mapped.screenId !== '03F' || !HERO_IDS.includes(this.heroId as typeof HERO_IDS[number])) { this.error = 'Hành trình chưa sẵn sàng.'; return; }
    if (!this.bossContext&&!isLevelUnlocked(mapped.blueprint.levelId, 1080)) { this.error = 'Con hoàn thành trạm trước nhé.'; return; }
    if(data.remediationQuestId&&this.practice){this.error='Bài luyện không dùng thư nhiệm vụ.';return;}
    if(data.remediationQuestId){const quest=journalSnapshot(gameApi.getHistory()).retry.find(q=>q.questId===data.remediationQuestId&&q.levelId===mapped.blueprint.levelId);if(!quest||!data.retryQuestionIds||quest.questionIds.length!==data.retryQuestionIds.length||quest.questionIds.some(id=>!data.retryQuestionIds!.includes(id))){this.error='Thư này đã được luyện rồi.';return;}this.remediationQuestId=quest.questId;}
    this.level = mapped.blueprint as PrebuiltLevelBlueprint;
    try { this.round = new PuzzleGateRound(this.level, data.retryQuestionIds); } catch { this.error = 'Con quay lại bản đồ nhé.'; }
  }
  preload() { loadShared(this, [...KEYS, ...(this.error ? [] : [this.heroId, this.heroId + '_celebrate',...bossPresentationAssets(this.bossContext),...this.gateArt()])]); }
  create() {
    if (this.error || [...KEYS, this.heroId, this.heroId + '_celebrate',...this.gateArt()].some(key => !this.textures.exists(key))) {
      this.add.text(this.scale.width / 2, 400, this.error || 'Chưa tải đủ hình. Con thử lại nhé.', { fontFamily: 'Nunito', fontSize: '36px', color: '#5C3D2E' }).setOrigin(.5);
      gameButton(this, this.scale.width / 2, 570, this.error ? 'Về bản đồ' : 'Thử lại', () => this.error ? this.back() : this.scene.restart({ practice:this.practice, levelId: this.level.levelId, retryQuestionIds: this.round.activeSlots }), true); return;
    }
    soundService.prepareVoice(this.level.questionPromptVi);
    this.draw(); this.events.once('shutdown',observeGamePreferences(key=>{if(key==='showLevelRequirements')this.requirements?.setVisible(gamePreference(key));if(key==='autoHints'){if(!gamePreference('autoHints')&&this.visualCue){soundService.stopVoice();this.poseNeneIdle();}this.resetHint();}}));this.resetHint();
    this.input.on('pointermove', this.move, this); this.input.on('pointerup', this.release, this); this.input.on('gameout', this.cancelDrag, this);
    this.input.keyboard?.on('keydown', this.keydown, this); this.scale.on('resize', this.resize, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.hint?.remove(); this.neneReset?.remove(); this.activeDrag = undefined;
      this.input.off('pointermove', this.move, this); this.input.off('pointerup', this.release, this); this.input.off('gameout', this.cancelDrag, this);
      this.input.keyboard?.off('keydown', this.keydown, this); this.scale.off('resize', this.resize, this); soundService.stopVoice();
    });
  }
  update(_time: number, delta: number) { if (!this.error && !this.settled) this.elapsed += Math.min(delta, 250); }
  private shapeView(shape:FlatShape,height:number,y=0) {
    const sprite=art(this,0,y,'shape_'+shape,height);
    // Match the rectangle's canonical recessed cavity, including its tray preview.
    return shape==='rectangle'?sprite.setDisplaySize(height*174/49,height):sprite;
  }
  private filledShape(shape:FlatShape) {
    return this.shapeView(shape,shape==='rectangle'?49:shape==='triangle'?100:130,shape==='triangle'?8:0);
  }
  private draw() {
    this.answerHint=undefined;this.answerReveal=undefined;
    const { width, height } = this.scale, cx = width / 2;
    const bg = this.add.image(cx, height / 2, this.cityGate()?'shape_city_path_tile_v1':'loading_forest_clearing'); bg.setScale(Math.max(width / bg.width, height / bg.height));
    this.requirements=levelRequirements(this,this.level.nameVi,this.level.questionPromptVi);
    this.doors = [-1, 1].map(side => {
      const door = this.add.container(cx, 800);
      // Both new leaves share one production canvas, split on its exact center seam.
      // Uniform 0.84375 inset aligns their arch/baseline behind the stone jambs.
      const leaf = this.cityGate()
        ? art(this, side * 202.5, -260, 'shape_city_gate_door_'+(side<0?'left':'right')+'_v1', 540)
        : art(this,side*148,-335,'puzzle_gate_leaf',670).setDisplaySize(296,670);
      if (!this.cityGate() && side === 1) leaf.setFlipX(true);
      door.add(leaf); return door;
    });
    if(this.cityGate()){
      const aperture=this.add.graphics().setVisible(false).fillStyle(0xffffff);
      const outline:Phaser.Math.Vector2[]=[];
      for(let i=0;i<=32;i++){const x=-255+i*510/32;outline.push(new Phaser.Math.Vector2(cx+x,300+100*(x/255)**2));}
      outline.push(new Phaser.Math.Vector2(cx+255,780),new Phaser.Math.Vector2(cx-255,780));
      aperture.fillPoints(outline,true);
      const mask=aperture.createGeometryMask();this.doors.forEach(door=>door.setMask(mask));
      aperture.once('destroy',()=>mask.destroy());
      art(this,cx,500,'shape_city_gate_frame_v1',640);
    }
    this.targets.clear(); this.tokens.clear(); this.homes.clear();
    this.round.slots.forEach((id, index) => {
      const shape = this.round.mapping[id].replace('shape_', '') as FlatShape;
      const localX = (index % 2 === 0 ? -1 : 1)*(this.cityGate()?106:145), localY = (this.cityGate()?-235:-330) + Math.floor(index / 2) * 220;
      const target = this.add.container(localX, localY); target.add(art(this, 0, 0, 'socket_' + shape, shape === 'rectangle' ? 105 : 195));
      target.setSize(210, 210).setInteractive({ useHandCursor: true });
      this.doors[index % 2].add(target); this.targets.set(id, target);
      if (this.round.filled.has(id)) target.add(this.filledShape(shape));
      let down: { id: number; x: number; y: number } | undefined;
      target.on('pointerdown', (p: Phaser.Input.Pointer) => { down = { id: p.id, x: p.x, y: p.y }; });
      target.on('pointerup', (p: Phaser.Input.Pointer) => {
        if (down?.id === p.id && Math.hypot(p.x - down.x, p.y - down.y) * this.scale.displaySize.width / width < 12 && !this.activeDrag && this.selected) this.place(this.selected, id);
        down = undefined;
      });
    });
    const trayShapes=this.trayShapes();
    trayShapes.forEach((shape, index) => {
      const x = cx + (index - (trayShapes.length-1)/2) * (this.level.gameplayData.puzzlePresentation==='city_missing'?235:this.cityGate()?300:235), y = 930, token = this.add.container(x, y);
      if(this.cityGate())token.add(art(this,0,65,'chibi_soft_glow',36).setDisplaySize(140,28).setTint(0x5C3D2E).setAlpha(.18));
      token.add(this.shapeView(shape,shape==='rectangle'?62:155));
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
    if(this.bossContext)drawBossRoundMarker(this,this.bossContext);
    pauseButton(this);
    const close = this.add.container(Math.round(Math.max(90, Math.min(220, (width - 1920) * .15 + 90))), 110);
    close.add(art(this, 0, 0, 'close_button', 76).setDisplaySize(76, 76)); close.setSize(100, 100).setInteractive({ useHandCursor: true }).on('pointerup', () => this.back());
    const current=this.round.activeSlots.find(id=>!this.round.filled.has(id));if(current&&this.totalWrongAttempts(current)>=(this.level.campaignConfig?.answerHint?.wrongAttemptsToShowIcon||5))this.showAnswerHint(current);
  }
  private select(shape: FlatShape) {
    this.selected = shape;
    this.tokens.forEach((token, id) => token.setScale(id === shape && !this.reduced ? 1.04 : 1));
    soundService.playPop(); soundService.speakPrompt(WORDS[shape]);
  }
  private targetPoint(id: string) { const m = this.targets.get(id)!.getWorldTransformMatrix(); return { x:m.tx,y:m.ty }; }
  private move(p: Phaser.Input.Pointer) {
    const drag = this.activeDrag; if (!drag || p.id !== drag.id || this.settled) return;
    if (Math.hypot(p.x - drag.startX, p.y - drag.startY) * this.scale.displaySize.width / this.scale.width > 8) drag.moved = true;
    if (!drag.moved) return;
    const token = this.tokens.get(drag.shape)!; token.x = Math.max(110, Math.min(this.scale.width - 110, p.x + drag.dx)); token.y = Math.max(230, Math.min(970, p.y + drag.dy));
    this.targets.forEach((view, id) => { const point = this.targetPoint(id); view.setScale(!this.reduced && !this.round.filled.has(id) && propOverlap(token,view,210,210,140,140) ? 1.06 : 1); });
  }
  private release(p: Phaser.Input.Pointer) {
    const drag = this.activeDrag; if (!drag || drag.id !== p.id) return;
    this.activeDrag = undefined; this.targets.forEach(t => t.setScale(1));
    if (drag.moved) {
      const token = this.tokens.get(drag.shape)!;
      const target = nearestDrop(token,this.round.slots,id=>this.targets.get(id)!,id=>!this.round.filled.has(id),210,210,140,140);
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
    gameApi.pushAttempt({practice:this.practice,contentVersionId:this.level.contentVersionId,...(this.remediationQuestId?{remediationQuestId:this.remediationQuestId}:{}), eventId: this.runId + ':' + id + ':' + answer.attempt, runId: this.runId, answer: shape, childId: profile.childId, levelId: this.level.levelId,
      questionId: this.round.questionIds[id], skillId: this.level.targetSkillId, cognitiveLevel: this.level.cognitiveLevel, attemptNumber: answer.attempt,
      isCorrect: answer.correct, timeSpentMs: Math.round(this.elapsed - this.lastAnswerElapsed), hintsUsed: this.hints, interactionType: 'puzzle_gate', timestamp: Date.now() });
    this.lastAnswerElapsed = this.elapsed;
    this.selected = undefined;
    if (!answer.correct) {
      soundService.playSoftRetry(); soundService.speakPrompt('Mình tìm hình giống chiếc ổ nhé.'); this.poseNene('nene_think'); this.returnHome(shape);
      if(this.totalWrongAttempts(id)>=(this.level.campaignConfig?.answerHint?.wrongAttemptsToShowIcon||5))this.showAnswerHint(id);
    } else {
      this.answerHint?.destroy();this.answerHint=undefined;this.answerReveal?.destroy();this.answerReveal=undefined;
      const original = this.tokens.get(shape)!; original.disableInteractive();
      const token = this.filledShape(shape); this.targets.get(id)!.add(token);
      soundService.playCorrectChime(); soundService.speakPrompt(WORDS[shape]); this.poseNene('nene_wave');
      if (!this.reduced) {
        token.setVisible(false);
        const point = this.targetPoint(id);
        this.tweens.add({ targets: original, x: point.x, y: point.y, scaleX: .85, scaleY: .85, duration: 180, ease: 'Sine.easeOut',
          onComplete: () => { original.setVisible(false); token.setVisible(true); } });
        const baseX = token.scaleX, baseY = token.scaleY; token.setScale(baseX * .9,baseY * .9);
        this.tweens.add({ targets: token, scaleX: baseX, scaleY: baseY, angle: 0, duration: 180, ease: 'Back.easeOut' });
        const fx = art(this, point.x, point.y - 70, 'chibi_star_sparkle', 42);
        this.tweens.add({ targets: fx, alpha: 0, y: fx.y - 35, duration: 400, onComplete: () => fx.destroy() });
      } else original.setVisible(false);
    }
    if (answer.complete) this.finish(); else this.resetHint();
    if(!answer.complete){const current=this.round.activeSlots.find(slot=>!this.round.filled.has(slot));if(current&&this.totalWrongAttempts(current)>=(this.level.campaignConfig?.answerHint?.wrongAttemptsToShowIcon||5))this.showAnswerHint(current);}
  }
  private poseNene(key: string) {
    this.neneReset?.remove(); this.nene.destroy(); this.nene = art(this, this.scale.width * .86, this.scale.height - 85, key, 205).setOrigin(.5, 1);
    this.neneReset = this.time.delayedCall(1000, () => { if (!this.settled) this.poseNeneIdle(); });
  }
  private poseNeneIdle() { this.nene.destroy(); this.nene = art(this, this.scale.width * .86, this.scale.height - 85, 'nene_idle', 205).setOrigin(.5, 1); }
  private totalWrongAttempts(id:string){return gameApi.getHistory().filter(event=>event.childId===gameApi.getProfile().childId&&event.levelId===this.level.levelId&&(event.questionId===id||event.questionId===this.level.levelId+':'+id)&&!event.isCorrect).length;}
  private showAnswerHint(id:string){
    if(this.answerHint?.active)return;
    this.answerHint=this.add.container(this.scale.width-115,190);this.answerHint.add(art(this,0,0,'caption_hint_mark',88));
    this.answerHint.setSize(112,112).setInteractive({useHandCursor:true}).on('pointerup',()=>{
      if(this.answerReveal?.active)return;
      const shape=this.round.mapping[id].replace('shape_','') as FlatShape,label=WORDS[shape];
      this.answerReveal=this.add.container(this.scale.width/2,205);this.answerReveal.add(art(this,0,0,'wooden_sign',180).setDisplaySize(320,145));
      this.answerReveal.add(art(this,0,-8,'shape_'+shape,76));
      soundService.speakPrompt('Con đã cố gắng nhiều lần. Đáp án là '+label+'. Con vẫn thử đặt hình vào ô nhé.');
    });
  }
  private hintFlash?:Phaser.Tweens.Tween;private visualCue?:Phaser.GameObjects.Image;
  private resetHint() {
    this.visualCue?.destroy();this.hintFlash?.stop();this.hintFlash=undefined;
    this.hint?.remove(); this.tokens.forEach(token=>{token.setAlpha(1);});this.targets.forEach(target=>{target.setAlpha(1);});if(!gamePreference('autoHints'))return;this.hint = this.time.delayedCall(3000, () => {
      if (!gamePreference('autoHints') || this.settled || this.activeDrag) return;
      this.hints++; soundService.speakHint(this.level.questionPromptVi);
      const id = this.round.slots.find(s => !this.round.filled.has(s)); if (!id) return;
      const token = this.tokens.get(this.round.mapping[id].replace('shape_', '') as FlatShape)!;this.visualCue=visualHint(this,token.x,token.y);if(needsVisualVoice())this.poseNene('nene_quiet_help');
      if (!this.reduced) this.hintFlash=this.tweens.add({ targets: [token, this.targets.get(id)!], alpha: .65, duration: 300, yoyo: true, repeat: 1 });
    });
  }
  private finish() {
    if (this.settled) return; this.settled = true; this.visualCue?.destroy();this.hintFlash?.stop();this.hintFlash=undefined;this.hint?.remove(); this.neneReset?.remove(); this.activeDrag = undefined;
    // The city gate must open in draft/saved preview and boss/exam as well as campaign.
    // Finish through the active scene only after finite feedback; no profile writes in pinned mode.
    if(this.cityGate()&&pinned()){
      this.feedback=new FeedbackSequence(this,()=>{finishPinned(this);},this.reduced);
      this.openGate();return;
    }
    if(finishPinned(this))return;
    const profile = gameApi.getProfile(), wrong:string[] = [], first = (!this.practice||this.campaignReplay) && !profile.completedLevels.includes(this.level.levelId);
    let stars = 0, acorns = 0;
    if (!wrong.length) {
      if (!this.practice||this.campaignReplay) {const beforeStars=profile.totalStars,beforeAcorns=profile.totalAcorns;gameApi.recordLevelCompletion(this.level.levelId,0,0,this.remediationQuestId,this.level.campaignConfig,this.campaignReplay);stars=profile.totalStars-beforeStars;acorns=profile.totalAcorns-beforeAcorns;}
    }
    const playsDone=this.practice&&!this.campaignReplay?0:gameApi.getCampaignPlayCount(this.level.levelId,this.level.campaignConfig),playsRequired=gameApi.getCampaignPlaysRequired(this.level.levelId,this.level.campaignConfig);
    const result: LevelResult = { practice:this.practice, runId: this.runId, levelId: this.level.levelId, screenId: '03F', childId: profile.childId,
      chosenAvatarId: this.heroId, timeSpentMs: Math.round(this.elapsed), correctCount: this.round.activeSlots.length - wrong.length,
      totalQuestions: this.round.activeSlots.length, stars, acorns,
      firstCompletion: !wrong.length && first&&playsDone>=playsRequired,playsDone,playsRequired, incorrectQuestionIds: wrong,campaignReplay:this.campaignReplay };
    if(this.practice)try{savePractice(this.practice,wrong,true);}catch{/* Keep the original persisted seed even when storage fills. */}
    this.registry.set('last-level-result', result);
    this.hero.destroy(); this.hero = art(this, this.scale.width * .14, this.scale.height - 85, wrong.length ? this.heroId : this.heroId + '_celebrate', 285).setOrigin(.5, 1);
    this.feedback=new FeedbackSequence(this,()=>{if(this.bossContext&&!wrong.length){const context={...this.bossContext,activeRun:undefined,completed:[...this.bossContext.completed,{levelId:this.level.levelId,runId:this.runId}]};saveBossRun(context);this.scene.start('GameplayBossRunScene',{context});return;}if(!wrong.length&&!this.remediationQuestId&&(!this.practice||this.campaignReplay)&&advanceCampaignPlay(this,this.level.levelId,'03F',playsDone,playsRequired))return;this.scene.start(wrong.length?'SummaryRetryScene':'VictoryScene',{result});},this.reduced);
    // Let the final token settle (180ms), then open the gate fully.
    this.openGate();
  }
  private openGate(){
    if(!this.reduced)this.feedback!.delay(200,()=>this.doors.forEach((door,i)=>this.feedback!.tween({targets:door,x:door.x+(i?1:-1)*(this.cityGate()?210:300),...(this.cityGate()?{alpha:0}:{}),duration:650,ease:'Sine.easeInOut'})));
    else this.doors.forEach((door,i)=>{door.setX(this.scale.width/2+(i?300:-300));if(this.cityGate())door.setAlpha(0);});
  }
  private keydown(e: KeyboardEvent) {
    if (this.settled) return;
    if (e.key === 'Escape'){this.back();return;}
    const shapes=this.trayShapes(),index = Number(e.key) - 1; if (index >= 0 && index < shapes.length && this.tokens.get(shapes[index])?.visible) this.select(shapes[index]);
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      this.focusedSlot = (this.focusedSlot + 1) % this.round.slots.length;
      this.targets.forEach((target, id) => target.setAlpha(id === this.round.slots[this.focusedSlot] ? 1 : .75));
    }
    if (e.key === 'Enter' && this.selected) this.place(this.selected, this.round.slots[this.focusedSlot]);
  }
  private cancelDrag() { const drag = this.activeDrag; this.activeDrag = undefined; if (drag) this.returnHome(drag.shape); this.selected = undefined; this.targets.forEach(t => t.setScale(1)); if (!this.settled) this.resetHint(); }
  applyReducedMotion(){const next=prefersReducedMotion();if(next===this.reduced)return;this.reduced=next;if(next&&this.settled){this.tweens.killAll();this.doors.forEach((door,i)=>{door.setX(this.scale.width/2+(i?300:-300));if(this.cityGate())door.setAlpha(0);});this.feedback?.skipMotion();}else this.resize();}
  private resize() { if(this.settled)return;this.activeDrag = undefined; this.selected = undefined; this.neneReset?.remove(); this.tweens.killAll(); this.children.removeAll(true); this.draw(); if (!this.settled) this.resetHint(); }
  private back() { if(leavePinned(this))return; soundService.stopVoice(); soundService.playPop(); this.scene.start('WorldMapScene', { view: 'region-level-path' }); }
}
