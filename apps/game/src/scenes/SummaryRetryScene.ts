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
  'leaf_particle', 'cognitive_branch', 'icon_star', 'nene_think', 'shape_circle', 'shape_square','shape_triangle','shape_rectangle', 'math_signs'];
/** Only real current-run results; unplayed cognitive levels are never assigned scores. */
export class SummaryRetryScene extends Phaser.Scene {
  private result?: LevelResult;
  private reduced = false;private answerPage=0;
  private leaving = false;
  constructor() { super('SummaryRetryScene'); }
  init(data: { result?: LevelResult } = {}) {
    this.leaving = false; this.reduced = prefersReducedMotion();
    if(data.result&&/^av_\d{3}$/.test(data.result.levelId)&&!data.result.practice&&data.result.contentVersionId===undefined){const event=gameApi.getHistory().find(event=>event.levelId===data.result!.levelId&&(event.runId||event.eventId)===data.result!.runId);data={...data,result:{...data.result,contentVersionId:event?.contentVersionId??null}};}
    const result = data.result, mapped = result && blueprintForLevel(result.levelId,result.practice,result.contentVersionId), profile = gameApi.getProfile();
    this.result = undefined;this.answerPage=0;
    if (!result || !mapped || result.screenId !== mapped.screenId || result.childId !== profile.childId || result.chosenAvatarId !== profile.chosenAvatarId ||
      !HERO_IDS.includes(result.chosenAvatarId as typeof HERO_IDS[number]) || !Number.isInteger(result.totalQuestions) || result.totalQuestions < 1 ||
      !Number.isInteger(result.correctCount) || result.correctCount < 0 || result.correctCount >= result.totalQuestions || result.stars !== 0 || result.acorns !== 0 ||
      !Array.isArray(result.incorrectQuestionIds) || result.incorrectQuestionIds.length !== result.totalQuestions - result.correctCount) return;
    const maximum=mapped.screenId==='03F'?new PuzzleGateRound(mapped.blueprint as PrebuiltLevelBlueprint).activeSlots.length:lessonQuestions(result.levelId,result.practice,0,blueprintForLevel(result.levelId,result.practice,result.contentVersionId)?.blueprint).length;if(result.totalQuestions>maximum)return;
    try { if(mapped.screenId==='03F')new PuzzleGateRound(mapped.blueprint as PrebuiltLevelBlueprint, result.incorrectQuestionIds);
      else new LessonSession(result.levelId,result.incorrectQuestionIds,result.practice,true,0,mapped.blueprint as PrebuiltLevelBlueprint); } catch { return; }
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
    const { width, height } = this.scale, cx = width / 2, result = this.result!, level = blueprintForLevel(result.levelId,result.practice,result.contentVersionId)!.blueprint;
    const bg = this.add.image(cx, height / 2, 'loading_forest_clearing'); bg.setScale(Math.max(width / bg.width, height / bg.height));
    art(this, cx, 535, 'parchment_modal', 850).setDisplaySize(1120, 850);
    art(this, cx, 185, 'wooden_sign', 120).setDisplaySize(600, 120);
    this.add.text(cx, 182, 'Cùng Nene thử lại nhé!', { fontFamily: "'Baloo 2', Nunito, sans-serif", fontSize: '38px', color: '#5C3D2E', padding: { top: 10, bottom: 10 } }).setOrigin(.5);
    const icons = ['leaf_particle', 'cognitive_branch', 'icon_star'], names = ['Nhận biết nhanh nhạy', 'Tính toán vững vàng', 'Thử thách thông minh'];
    icons.forEach((key, index) => {
      const row = this.add.container(cx, 285 + index * 92); row.add(art(this, -390, 0, key, 54));
      row.add(this.add.text(-325, -20, names[index], { fontFamily: "'Baloo 2', Nunito, sans-serif", fontSize: '23px', color: '#5C3D2E' }));
      const played = level.cognitiveLevel === index + 1;
      row.add(this.add.text(-325, 12, played ? 'Kết quả các câu trong lượt này' : 'Chưa có câu trong lượt này', { fontFamily: 'Nunito', fontSize: '19px', color: '#715845' }));
      if (played) {
        row.add(this.add.text(180,-30,'Đã làm đúng',{fontFamily:'Nunito',fontSize:'17px',color:'#5C3D2E',align:'center'}).setOrigin(.5));
        row.add(this.add.text(365,-30,'Cần thử lại',{fontFamily:'Nunito',fontSize:'17px',color:'#5C3D2E',align:'center'}).setOrigin(.5));
        row.add(numberDisplay(this,180,0,result.correctCount,38));row.add(numberDisplay(this,365,0,result.incorrectQuestionIds!.length,38));
        [180,365].forEach(x=>row.add(this.add.text(x,28,'câu',{fontFamily:'Nunito',fontSize:'17px',color:'#5C3D2E'}).setOrigin(.5)));
      }
      if (!this.reduced) { row.setAlpha(0); this.tweens.add({ targets: row, alpha: 1, duration: 220, delay: index * 140 }); }
    });

    // Đường ngăn cách mềm mại giữa điểm số và phần câu cần thử lại
    this.add.rectangle(cx, 565, 860, 2, 0xD4B896, 0.6);

    const ids=result.incorrectQuestionIds!,id=ids[this.answerPage],question=lessonQuestions(result.levelId,result.practice,0,blueprintForLevel(result.levelId,result.practice,result.contentVersionId)?.blueprint).find(q=>q.id===id);
    const prior=gameApi.getHistory().filter(e=>e.childId===result.childId&&e.runId===result.runId&&e.questionId===id&&!e.isCorrect).sort((a,b)=>a.attemptNumber-b.attemptNumber)[0];
    this.add.text(cx,605,`Câu cần thử lại ${this.answerPage+1}/${ids.length}`,{fontFamily:"'Baloo 2', Nunito, sans-serif",fontSize:'28px',fontStyle:'bold',color:'#5C3D2E'}).setOrigin(.5);
    this.add.text(cx,652,question?.prompt||'Chọn hình khớp với ô của cổng.',{fontFamily:'Nunito',fontSize:'25px',color:'#5C3D2E',align:'center',wordWrap:{width:820}}).setOrigin(.5);
    const expected=result.screenId==='03F'?(level.deterministicValidation.slotsMapping as Record<string,string>)[id]:question!.expected;
    
    // Khối hiển thị đáp án con đã chọn vs đáp án đúng (to rõ, trong suốt trên nền giấy da, không dùng khung xanh)
    this.add.text(cx-200,725,'Con đã chọn',{fontFamily:"'Baloo 2', Nunito, sans-serif",fontSize:'26px',fontStyle:'bold',color:'#715845'}).setOrigin(.5);
    this.add.text(cx+200,725,'Đáp án đúng',{fontFamily:"'Baloo 2', Nunito, sans-serif",fontSize:'26px',fontStyle:'bold',color:'#2E7D32'}).setOrigin(.5);
    const displayedAnswer=(answer:string|number|undefined)=>level.mechanicType==='select_extreme'?(level.gameplayData.options as {optionId:string;value:number}[]).find(x=>x.optionId===answer)?.value:answer;
    this.drawAnswer(cx-200,805,displayedAnswer(prior?.answer));
    this.drawAnswer(cx+200,805,displayedAnswer(expected));

    if(ids.length>1){
      gameButton(this,cx-430,765,'Trước',()=>{this.answerPage=(this.answerPage+ids.length-1)%ids.length;this.resize();},this.reduced,150);
      gameButton(this,cx+430,765,'Tiếp',()=>{this.answerPage=(this.answerPage+1)%ids.length;this.resize();},this.reduced,150);
    }
    art(this, width * .14, height - 100, result.chosenAvatarId+'_encourage', 295).setOrigin(.5, 1);
    art(this, width * .86, height - 100, 'nene_think', 225).setOrigin(.5, 1);
    gameButton(this, cx - 220, 965, 'Làm lại câu sai', () => this.retry(), this.reduced, 340);
    gameButton(this, cx + 220, 965, 'Về bản đồ', () => this.back(), this.reduced, 240);
    const close = this.add.container(Math.round(Math.max(90, Math.min(220, (width - 1920) * .15 + 90))), 110);
    close.add(art(this, 0, 0, 'close_button', 76).setDisplaySize(76, 76)); close.setSize(100, 100).setInteractive({ useHandCursor: true }).on('pointerup', () => this.back());
  }
  private drawAnswer(x:number,y:number,value:string|number|undefined){
    if(typeof value==='number'){numberDisplay(this,x,y,value,56);return;}
    if(value&&['>','<','='].includes(value)){mathSign(this,x,y,value,56);return;}
    const shape=value?.replace('shape_','');if(shape&&['circle','square','triangle','rectangle'].includes(String(shape))){art(this,x,y,'shape_'+shape,74);return;}
    this.add.text(x,y,value==='left'?'Bên trái':value==='right'?'Bên phải':value===undefined?'Chưa có dữ liệu':String(value),{fontFamily:"'Baloo 2', Nunito, sans-serif",fontSize:'28px',color:'#5C3D2E',align:'center',wordWrap:{width:180}}).setOrigin(.5);
  }
  private retry() {
    if (this.leaving || !this.result) return;
    this.leaving = true; this.scene.start('Gameplay'+this.result.screenId+'Scene', { contentVersionId:this.result.contentVersionId,practice:this.result.practice, levelId: this.result.levelId, retryQuestionIds: [...this.result.incorrectQuestionIds!],remediationQuestId:this.result.remediationQuestId });
  }
  private back() { if (this.leaving) return; this.leaving = true; this.scene.start('WorldMapScene', { view: 'region-level-path',regionId:this.result?blueprintForLevel(this.result.levelId,this.result.practice,this.result.contentVersionId)?.blueprint.worldId:'number_forest' }); }
  private resize() { this.tweens.killAll(); this.children.removeAll(true); this.draw(); }
}
