import { hopPoint } from '../models/regionPath';
import { examRequest, openExamItem } from '../services/examRuntime';
import Phaser from 'phaser';
import { gameApi } from '../services/api';
import { soundService } from '../services/audio';
import { prefersReducedMotion } from '../services/preferences';
import { HERO_IDS, art, framedArt, gameButton, loadShared, numberDisplay } from '../ui/gameplayArt';

const COMMON_KEYS = [
  'bg_exam_level_path',
  'path_step_node',
  'wooden_lock_small',
  'icon_star',
  'close_button',
  'cta_play_plate',
  'wooden_sign',
  'number_glyphs',
  'chibi_star_sparkle',
  'chibi_soft_glow',
  'icon_acorn',
  'nene_wave',
  'nene_idle'
];

interface ExamItemPayload {
  itemId: string;
  blueprintVersionId: string;
  order: number;
  blueprintId?: string;
  mechanicType: string;
  questionPromptVi: string;
  nameVi?: string;
  cognitiveLevel?: number;
  gameplayPayload?: Record<string, unknown>;
  deterministicValidation?: Record<string, unknown>;
}

interface ExamData {
  assignmentId: string;
  examId: string;
  titleVi: string;
  descriptionVi?: string;
  status?: string;
  rewardConfig?: {
    completionStars?: number;
    completionAcorns?: number;
    awardToken?: string;
    hasSandTimer?: boolean;
    suggestedTimeMinutes?: number;
  };
  items: ExamItemPayload[];
}

export class ExamLevelPathScene extends Phaser.Scene {
  private standingIndex?: number;
  private progressEpoch = 0;
  private victoryPanel?: Phaser.GameObjects.Container;
  private victoryBlocker?: Phaser.GameObjects.Rectangle;
  private celebrationTimer?: Phaser.Time.TimerEvent;
  private celebrationRestores: (()=>void)[] = [];
  private celebrationObjects: Phaser.GameObjects.GameObject[] = [];

  private positionKey() {
    const profile = gameApi.getProfile();
    return `exam-path-position:${profile.parentId}:${profile.childId}:${this.exam.assignmentId}:${this.mode}:${this.mode === 'first' ? 'first' : this.runId || 'new'}`;
  }
  private rememberPosition(index: number) {
    this.standingIndex = index;
    this.registry.set(this.positionKey(), index);
  }
  private lookTimer?:Phaser.Time.TimerEvent;
  private lookReset?:Phaser.Time.TimerEvent;
  private motionEpoch=0;
  private pathContainer?: Phaser.GameObjects.Container;
  private nodeViews: {view:Phaser.GameObjects.Container;unlocked:boolean}[]=[];
  private pathPoints:{x:number;y:number}[]=[];
  private minPan=0;
  private dragStart?:{pointerId:number;x:number;pan:number};
  private dragged=false;
  private pathObjects:Phaser.GameObjects.GameObject[]=[];
  private requiredIndices=new Set<number>();
  private mode='first';
  private runId?:string;
  private busy=false;
  private outcomes:Record<string,boolean>={};
  private heroId = '';
  private reduced = false;
  private exam!: ExamData;
  private completedIndices: Set<number> = new Set();
  private currentIndex = 0;
  private timerSecondsRemaining = 900; // 15 phút mặc định
  private timerText?: Phaser.GameObjects.Text;
  private timerEvent?: Phaser.Time.TimerEvent;
  private neneSprite?: Phaser.GameObjects.Image;
  private heroSprite?: Phaser.GameObjects.Image;
  private isExamCompleted = false;

  constructor() {
    super('ExamLevelPathScene');
  }

  init(data: { exam?: ExamData; completedItemIndex?: number; selectedItemIndex?: number;mode?:string;runId?:string }) {
    this.standingIndex=data.completedItemIndex ?? data.selectedItemIndex;this.motionEpoch++;this.progressEpoch++;
    this.mode=data.mode||'first';this.runId=data.runId;this.busy=false;this.isExamCompleted=false;this.completedIndices=new Set();this.requiredIndices=new Set();this.currentIndex=0;this.pathObjects=[];
    this.dismissVictory();
    this.heroId = gameApi.getChosenAvatarId();
    this.reduced = prefersReducedMotion();

    if (data.exam) {
      this.exam = data.exam;
    } else {
      // An absent assignment must never create a playable sample exam.
      this.exam = { assignmentId: '', examId: '', titleVi: '', items: [] };
    }

    if (data.completedItemIndex !== undefined) {
      this.completedIndices.add(data.completedItemIndex);
      this.currentIndex = Math.min(this.exam.items.length - 1, data.completedItemIndex + 1);
    }

    this.standingIndex ??= this.registry.get(this.positionKey());

    const minutes = this.exam.rewardConfig?.suggestedTimeMinutes || 15;
    if (this.timerSecondsRemaining === 900) {
      this.timerSecondsRemaining = minutes * 60;
    }
  }

  preload() {
    const heroKeys = HERO_IDS.includes(this.heroId as typeof HERO_IDS[number])
      ? [this.heroId, this.heroId + '_celebrate',this.heroId+'_jump_land',this.heroId+'_closet_turn']
      : [];
    loadShared(this, [...COMMON_KEYS, ...heroKeys]);
  }

  create() {
    const { width, height } = this.scale;
    const cx = width / 2;

    // 1. Background Trường Thi Cổ Tích
    const bg = this.add.image(cx, height / 2, 'bg_exam_level_path');
    bg.setScale(Math.max(width / bg.width, height / bg.height));

    // 2. Nút Close tròn gỗ Chibi ở góc trên bên trái (Tuân thủ Rule 12)
    const safeX = Math.round(Math.max(90, Math.min(220, (width - 1920) * 0.15 + 90)));
    const safeY = 110;
    const closeBtn = this.add.container(safeX, safeY);
    closeBtn.add(art(this, 0, 0, 'close_button', 76));
    closeBtn.setSize(100, 110).setInteractive({ useHandCursor: true });
    closeBtn.on('pointerup', () => this.handleBack());

    // 3. Header Biển Gỗ Đề Thi (Phía trên giữa)
    const sign = art(this, cx, 120, 'wooden_sign', 120);
    this.add.text(cx, 110, this.exam.titleVi || 'TRƯỜNG THI TOÁN HỌC LỚP 1', {
      fontFamily: "'Baloo 2', Nunito, sans-serif",
      fontSize: '28px',
      color: '#5C3D2E',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    // 4. Đồng Hồ Cát & Tiến Độ (Góc trên bên phải)
    const hasTimer = Boolean(this.exam.rewardConfig?.hasSandTimer);
    if (hasTimer) {
      this.timerText = this.add.text(width - 240, 110, this.formatTime(this.timerSecondsRemaining), {
        fontFamily: "'Baloo 2', Nunito, sans-serif",
        fontSize: '24px',
        color: '#5C3D2E',
        fontStyle: 'bold'
      }).setOrigin(0.5);

      this.timerEvent = this.time.addEvent({
        delay: 1000,
        loop: true,
        callback: () => {
          if (this.timerSecondsRemaining > 0) {
            this.timerSecondsRemaining--;
            if (this.timerText) this.timerText.setText(this.formatTime(this.timerSecondsRemaining));
          }
        }
      });
    }

    // 5. Chú Cáo Nene đứng ở góc trái dưới khích lệ


    // 6. Vẽ Con Đường Level Path Quanh Co & $N$ Node Câu Hỏi
    this.drawExamLevelPath(cx, height);

    // 7. Giọng nói Nene hướng dẫn
    if(!this.isExamCompleted) soundService.speakPrompt('Chào mừng bé đến với Trường Thi Toán Học. Bé chạm vào từng trạm để làm bài nhé!');

    this.input.on('pointerdown',this.beginPan,this);
    this.input.on('pointermove',this.movePan,this);
    this.input.on('pointerup',this.endPan,this);
    // 8. Lắng nghe Resize & Shutdown
    this.scale.off('resize', this.handleResize, this);
    this.scale.on('resize', this.handleResize, this);
    this.events.once('shutdown', () => {
      this.input.off('pointerdown',this.beginPan,this);
      this.input.off('pointermove',this.movePan,this);
      this.input.off('pointerup',this.endPan,this);
      this.scale.off('resize', this.handleResize, this);
      if (this.timerEvent) this.timerEvent.destroy();
      this.motionEpoch++;this.lookTimer?.remove();this.lookReset?.remove();
      this.progressEpoch++;this.cancelCelebration();
      soundService.stopVoice();
    });

    if(this.isExamCompleted)this.showExamVictory(cx,height,true);
    else if(this.exam.assignmentId)void this.refreshProgress();

  }

  private drawExamLevelPath(cx: number, height: number) {
    const items=this.exam.items;
    const total=items.length;
    if(!total)return;
    const pathPoints=items.map((_,i)=>({x:260+i*260,y:height*(.64+Math.sin(i*1.3)*.1)}));
    this.pathPoints=pathPoints;
    this.minPan=Math.min(0,this.scale.width-(pathPoints.at(-1)!.x+280));
    this.lookTimer?.remove();this.lookReset?.remove();
    this.tweens.killTweensOf([this.heroSprite,this.neneSprite,this.pathContainer]);
    this.pathContainer?.destroy();
    this.pathContainer=this.add.container(0,0);
    this.nodeViews=[];
    this.pathContainer.x=Phaser.Math.Clamp(cx-pathPoints[Math.min(this.standingIndex ?? 0,total-1)].x,this.minPan,0);

    // 6.1. Vẽ đường nối nét đứt viền nâu sô-cô-la #5C3D2E
    this.pathObjects.forEach(o=>o.destroy());this.pathObjects=[];if(this.heroSprite)this.tweens.killTweensOf(this.heroSprite);this.heroSprite?.destroy();
    if(this.neneSprite)this.tweens.killTweensOf(this.neneSprite);this.neneSprite?.destroy();
    const graphics = this.add.graphics();this.pathContainer.add(graphics);this.pathObjects.push(graphics);
    graphics.lineStyle(10, 0x5C3D2E, 0.45);
    for (let i = 0; i < pathPoints.length - 1; i++) {
      graphics.beginPath();
      graphics.moveTo(pathPoints[i].x, pathPoints[i].y);
      graphics.lineTo(pathPoints[i + 1].x, pathPoints[i + 1].y);
      graphics.strokePath();
    }

    // 6.2. Vẽ từng Node Câu Hỏi
    pathPoints.forEach((pt, localIndex) => {
      const index=localIndex;
      const item = items[localIndex];
      const isCompleted = this.completedIndices.has(index);
      const isStanding = index === Math.min(this.standingIndex ?? 0,total-1);
      const isUnlocked = this.requiredIndices.has(index)&&index <= this.currentIndex&&!isCompleted;

      const nodeContainer = this.add.container(pt.x, pt.y);this.pathObjects.push(nodeContainer);this.pathContainer!.add(nodeContainer);this.nodeViews.push({view:nodeContainer,unlocked:isUnlocked});

      // Đĩa đá / gỗ nền node
      const plate = art(this, 0, 0, 'path_step_node', 115).setDisplaySize(115, 115);
      if(!isCompleted&&!isUnlocked)plate.setTint(0xB6ADA3).setAlpha(.75);
      const sign=art(this,0,82,'wooden_sign',46).setDisplaySize(188,46);
      const label=this.add.text(0,82,item.nameVi || `Thử thách ${index+1}`,{fontFamily:"'Baloo 2', Nunito, sans-serif",fontSize:'17px',color:'#FFF8EE',stroke:'#5C3D2E',strokeThickness:3,align:'center',wordWrap:{width:174}}).setOrigin(.5);
      nodeContainer.add([sign,label]);
      nodeContainer.add(plate);

      nodeContainer.add(numberDisplay(this, 0, 38, index + 1, 28));
      if(isCompleted)nodeContainer.add(art(this,40,-35,'icon_star',28));
      if(!isCompleted&&!isUnlocked)nodeContainer.add(art(this,30,5,'wooden_lock_small',40));

      // Tương tác chạm Node
      nodeContainer.setSize(140, 180);
      if(isUnlocked)nodeContainer.setInteractive({ useHandCursor: true });
      nodeContainer.on('pointerup', () => {
        if (isUnlocked && !this.dragged && !this.busy) {
          this.handleNodeClick(index, item);
        } else {
          soundService.playPop();
          soundService.speakPrompt('Bé hãy hoàn thành câu trước đã nhé!');
        }
      });

      if (!this.reduced && isUnlocked && index === this.currentIndex) {
        this.tweens.add({ targets: plate, alpha: .72, duration: 800, yoyo: true, repeat: 2, ease: 'Sine.easeInOut' });
      }

      // Squash and stretch hover
      if (!this.reduced && isUnlocked) {
        nodeContainer.on('pointerover', () => nodeContainer.setScale(1.08));
        nodeContainer.on('pointerout', () => nodeContainer.setScale(1));
      }

      // 6.3. Nhân vật Chibi của bé đứng tại Node hiện tại (Rule 6: Character Continuity)
      if (isStanding) {
        const heroKey = HERO_IDS.includes(this.heroId as typeof HERO_IDS[number])
          ? this.heroId
          : this.heroId;
        this.heroSprite = art(this, pt.x, pt.y - 20, heroKey, 130).setOrigin(0.5, 1);
        this.neneSprite=art(this,pt.x+47,pt.y-20,'nene_idle',58).setOrigin(.5,1);
        this.pathContainer!.add([this.heroSprite,this.neneSprite]);
        if (!this.reduced) {
          // Animation thở nhún nhảy nhẹ nhàng
          this.tweens.add({
            targets: this.heroSprite,
            scaleY: this.heroSprite.scaleY * 0.94,
            scaleX: this.heroSprite.scaleX * 1.04,
            duration: 900,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
          });
        }
      }
    });
    this.cullNodes();this.startActorIdle();
  }

  private beginPan(p:Phaser.Input.Pointer){if(this.busy||this.isExamCompleted||p.y<240)return;this.dragged=false;this.dragStart={pointerId:p.id,x:p.x,pan:this.pathContainer?.x||0};}
  private movePan(p:Phaser.Input.Pointer){if(!this.dragStart||this.dragStart.pointerId!==p.id||this.busy||!this.pathContainer)return;const dx=p.x-this.dragStart.x;if(Math.abs(dx)>12)this.dragged=true;if(this.dragged){this.pathContainer.x=Phaser.Math.Clamp(this.dragStart.pan+dx,this.minPan,0);this.cullNodes();}}
  private endPan(){this.dragStart=undefined;}
  private cullNodes(){for(const {view,unlocked} of this.nodeViews){const x=view.x+(this.pathContainer?.x||0),visible=x>-160&&x<this.scale.width+160;view.setVisible(visible);if(visible&&unlocked)view.setInteractive({useHandCursor:true});else view.disableInteractive();}}

  private setHeroPose(key:string,frame?:string){
    if(!this.heroSprite)return;
    const {x,y,parentContainer}=this.heroSprite;this.tweens.killTweensOf(this.heroSprite);this.heroSprite.destroy();
    this.heroSprite=(frame?framedArt(this,x,y,key,frame,130):art(this,x,y,key,130)).setOrigin(.5,1);
    parentContainer?.add(this.heroSprite);
  }
  private startActorIdle(){
    this.lookTimer?.remove();this.lookReset?.remove();
    if(!this.heroSprite||!this.neneSprite||this.isExamCompleted)return;
    this.setHeroPose(this.heroId);
    this.tweens.killTweensOf(this.neneSprite);
    this.neneSprite.setScale(58/this.neneSprite.height);
    if(this.reduced)return;
    for(const sprite of [this.heroSprite!,this.neneSprite])this.tweens.add({targets:sprite,scaleY:sprite.scaleY*1.015,duration:1500,yoyo:true,repeat:-1,ease:'Sine.easeInOut'});
    let right=false;
    this.lookTimer=this.time.addEvent({delay:4800,loop:true,callback:()=>{if(this.busy||this.isExamCompleted)return;right=!right;this.setHeroPose(this.heroId+'_closet_turn',right?'right':'left');this.lookReset=this.time.delayedCall(800,()=>{if(!this.busy&&!this.isExamCompleted){this.startActorIdle();}});}});
  }
  private moveActors(index:number,finish:()=>void){
    const point=this.pathPoints[index],hero=this.heroSprite,nene=this.neneSprite;
    if(!point||!hero||!nene){finish();return;}
    const epoch=++this.motionEpoch,start={x:hero.x,y:hero.y},end={x:point.x,y:point.y-20};
    this.lookTimer?.remove();this.lookReset?.remove();this.tweens.killTweensOf([hero,nene,this.pathContainer]);
    const pan=Phaser.Math.Clamp(this.scale.width/2-point.x,this.minPan,0);
    const done=()=>{if(epoch!==this.motionEpoch||!this.sys.isActive())return;this.setHeroPose(this.heroId);this.rememberPosition(index);finish();};
    if(this.reduced){hero.setPosition(end.x,end.y);nene.setPosition(end.x+47,end.y);this.pathContainer?.setX(pan);this.cullNodes();done();return;}
    this.setHeroPose(this.heroId+'_jump_land','jump');
    this.heroSprite!.setFlipX(end.x<start.x);
    const sprites=[this.heroSprite!,nene],scales=sprites.map(s=>({x:s.scaleX,y:s.scaleY}));
    const squash=(factor:number)=>sprites.forEach((s,i)=>s.setScale(scales[i].x*(2-factor),scales[i].y*factor));
    soundService.playPop();squash(.94);
    this.time.delayedCall(80,()=>{
      if(epoch!==this.motionEpoch)return;squash(1);
      const motion={t:0},duration=Phaser.Math.Clamp(Math.hypot(end.x-start.x,end.y-start.y)*.65,350,550);
      this.tweens.add({targets:this.pathContainer,x:pan,duration:duration+150,ease:'Cubic.easeOut',onUpdate:()=>this.cullNodes()});
      this.tweens.add({targets:motion,t:1,duration,ease:'Linear',onUpdate:()=>{if(epoch!==this.motionEpoch)return;const p=hopPoint(start,end,motion.t,42);this.heroSprite?.setPosition(p.x,p.y);nene.setPosition(p.x+47,p.y);},onComplete:()=>{
        if(epoch!==this.motionEpoch)return;
        this.setHeroPose(this.heroId+'_jump_land','land');
        this.heroSprite!.setPosition(end.x,end.y);nene.setPosition(end.x+47,end.y);
        const dust=art(this,end.x,end.y,'chibi_star_sparkle',36);this.pathContainer?.add(dust);
        this.tweens.add({targets:dust,y:end.y-30,alpha:0,duration:220,onComplete:()=>dust.destroy()});
        const landed=this.heroSprite!,sx=landed.scaleX,sy=landed.scaleY;
        this.tweens.add({targets:landed,scaleX:sx*1.05,scaleY:sy*.95,duration:75,yoyo:true,onComplete:done});
      }});
    });
  }
  private async handleNodeClick(index:number,_item:ExamItemPayload){
    if(this.busy||this.isExamCompleted||this.completedIndices.has(index)||!this.requiredIndices.has(index)||index>this.currentIndex)return;
    this.busy=true;
    this.moveActors(index,()=>{const epoch=this.motionEpoch;void openExamItem(this,this.exam,index,this.mode,this.runId,()=>epoch===this.motionEpoch&&this.sys.isActive()).catch(()=>{if(epoch!==this.motionEpoch||!this.sys.isActive())return;this.busy=false;this.startActorIdle();soundService.speakPrompt('Câu hỏi chưa mở được. Con thử lại nhé.');});});
  }

  private async refreshProgress(){
    const epoch=++this.progressEpoch;
    const assignmentId=this.exam.assignmentId,runId=this.runId,mode=this.mode;
    try{const result=await examRequest(assignmentId,{action:'read',runId});if(epoch!==this.progressEpoch||!this.sys.isActive()||this.exam.assignmentId!==assignmentId||this.runId!==runId||this.mode!==mode)return;this.outcomes=result.outcomes;
      this.requiredIndices=new Set(this.exam.items.map((item,i)=>result.requiredItemIds.includes(item.itemId)?i:-1).filter(i=>i>=0));
      this.completedIndices=new Set(this.exam.items.map((item,i)=>result.completedItemIds.includes(item.itemId)?i:-1).filter(i=>i>=0));
      if(this.mode==='first')this.runId=result.firstRun?.run_id;
      this.currentIndex=this.exam.items.findIndex((_,i)=>this.requiredIndices.has(i)&&!this.completedIndices.has(i));if(this.currentIndex<0)this.currentIndex=this.exam.items.length;
      // Unlocking the next question never moves the actors.
      this.standingIndex ??= this.registry.get(this.positionKey());
      this.standingIndex ??= Math.max(0, ...this.completedIndices);
      this.rememberPosition(Math.max(0, Math.min(this.standingIndex, this.exam.items.length - 1)));
      this.drawExamLevelPath(this.scale.width/2,this.scale.height);
      if(this.requiredIndices.size>0&&[...this.requiredIndices].every(i=>this.completedIndices.has(i))&&!this.isExamCompleted)this.showExamVictory(this.scale.width/2,this.scale.height);
    }catch{if(epoch!==this.progressEpoch||!this.sys.isActive())return;soundService.speakPrompt('Chưa đọc được kết quả. Con quay lại thư và thử lại nhé.');}
  }
  private showExamVictory(cx:number,height:number,restore=false){
    if(this.victoryPanel?.active)return;this.isExamCompleted=true;this.lookTimer?.remove();this.lookReset?.remove();
    this.busy=false;this.dragStart=undefined;
    this.tweens.killTweensOf([this.heroSprite,this.neneSprite]);
    this.nodeViews.forEach(({view})=>view.disableInteractive());
    this.victoryBlocker=this.add.rectangle(cx,height/2,this.scale.width,height,0x25160E,.38).setDepth(99).setInteractive();
    const panel=this.add.container(cx,height/2);this.victoryPanel=panel;panel.add(art(this,0,0,'wooden_sign',520).setDisplaySize(1000,650));
    panel.setDepth(100);
    panel.add(this.add.text(0,-135,this.mode==='first'?'Bé đã hoàn thành lượt đầu':'Bé đã hoàn thành lượt luyện',{fontFamily:"'Baloo 2', Nunito, sans-serif",fontSize:'32px',color:'#5C3D2E',align:'center',wordWrap:{width:740}}).setOrigin(.5));
    const glow=art(this,0,0,'chibi_soft_glow',250).setAlpha(.6);
    const hero=art(this,-25,0,this.heroId+'_celebrate',170);
    const nene=art(this,100,30,'nene_wave',76);
    panel.add([glow,hero,nene]);
    this.celebrationObjects=[panel,glow,hero,nene];
    const message=this.add.text(0,115,'Con đã vượt qua thử thách!',{fontFamily:"'Baloo 2', Nunito, sans-serif",fontSize:'24px',color:'#5C3D2E',align:'center',wordWrap:{width:760}}).setOrigin(.5);panel.add(message);
    const retry=this.exam.items.findIndex(item=>this.outcomes[item.itemId]===false);
    panel.add(gameButton(this,retry>=0?-290:-180,230,'Hoàn tất',async()=>{if(this.busy)return;this.cancelCelebration();this.busy=true;const ok=this.mode==='practice'||await gameApi.completeExam(this.exam.assignmentId);this.busy=false;if(ok){soundService.speakPrompt('Kết quả đã được lưu.');this.scene.start('RemediationQuestScene');}else message.setText('Chưa xác nhận được. Con thử lại nhé.');},this.reduced,270));
    if(retry>=0)panel.add(gameButton(this,0,230,'Làm lại câu sai',()=>{if(this.busy)return;this.dismissVictory();this.isExamCompleted=false;this.mode='retry';this.runId=undefined;this.currentIndex=retry;this.completedIndices.clear();this.requiredIndices=new Set(this.exam.items.map((item,i)=>this.outcomes[item.itemId]===false?i:-1).filter(i=>i>=0));this.drawExamLevelPath(cx,height);void this.handleNodeClick(retry,this.exam.items[retry]);},this.reduced,270));
    panel.add(gameButton(this,retry>=0?290:180,230,'Luyện lại',()=>{if(this.busy)return;this.dismissVictory();this.isExamCompleted=false;this.mode='practice';this.runId=undefined;this.completedIndices.clear();this.requiredIndices=new Set(this.exam.items.map((_,i)=>i));this.currentIndex=0;this.drawExamLevelPath(cx,height);void this.handleNodeClick(0,this.exam.items[0]);},this.reduced,270));
    this.celebrate(panel,hero,nene,glow,restore);
  }

  private cancelCelebration() {
    this.celebrationTimer?.remove();this.celebrationTimer=undefined;
    this.celebrationObjects.forEach(object=>this.tweens?.killTweensOf(object));
    this.celebrationObjects=[];
    this.celebrationRestores.forEach(restore=>restore());this.celebrationRestores=[];
    soundService.stopVoice();
    this.victoryPanel?.setScale(1).setAlpha(1);
  }
  private dismissVictory() {
    this.cancelCelebration();
    this.victoryPanel?.destroy();this.victoryPanel=undefined;
    this.victoryBlocker?.destroy();this.victoryBlocker=undefined;
  }
  private celebrate(panel:Phaser.GameObjects.Container,hero:Phaser.GameObjects.Image,nene:Phaser.GameObjects.Image,glow:Phaser.GameObjects.Image,restore:boolean) {
    const key=`${this.positionKey()}:celebrated:${this.runId || 'first'}:${[...this.completedIndices].sort((a,b)=>a-b).join(',')}`;
    if(restore||this.registry.get(key))return;
    this.registry.set(key,true);
    for(const actor of [hero,nene]){
      const {y,scaleX,scaleY}=actor;
      this.celebrationRestores.push(()=>{if(actor.active)actor.setY(y).setScale(scaleX,scaleY);});
    }
    this.celebrationRestores.push(()=>{if(glow.active)glow.setAlpha(0);});
    panel.setAlpha(0);
    if(!this.reduced)panel.setScale(.92);
    this.tweens.add({targets:panel,alpha:1,scaleX:1,scaleY:1,duration:this.reduced?150:300,ease:this.reduced?'Linear':'Back.easeOut'});
    if(!this.reduced){
      for(const actor of [hero,nene]){
        this.tweens.add({targets:actor,y:actor.y-14,scaleX:actor.scaleX*.96,scaleY:actor.scaleY*1.04,delay:200,duration:175,yoyo:true,repeat:1,ease:'Sine.easeInOut'});
      }
      for(let i=0;i<10;i++){
        const angle=-Math.PI+(i/9)*Math.PI;
        const spark=art(this,0,0,'chibi_star_sparkle',22+(i%3)*6);
        panel.addAt(spark,2);this.celebrationObjects.push(spark);
        this.celebrationRestores.push(()=>{if(spark.active)spark.destroy();});
        this.tweens.add({targets:spark,x:Math.cos(angle)*230,y:Math.sin(angle)*105-10,alpha:0,delay:200+(i%3)*40,duration:700,ease:'Cubic.easeOut',onComplete:()=>spark.destroy()});
      }
    }
    this.tweens.add({targets:glow,alpha:0,delay:750,duration:700});
    soundService.stopVoice();soundService.playFanfare();
    this.celebrationTimer=this.time.delayedCall(750,()=>{
      if(!this.sys.isActive()||!this.isExamCompleted||this.victoryPanel!==panel)return;
      soundService.speakPrompt(this.mode==='first'?'Hoan hô! Con đã hoàn thành bài thi!':'Hoan hô! Con đã hoàn thành lượt luyện!');
    });
  }

  private formatTime(totalSeconds: number): string {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  private handleBack() {
    soundService.playPop();
    this.scene.start('RemediationQuestScene');
  }

  private handleResize() {
    this.motionEpoch++;this.lookTimer?.remove();this.lookReset?.remove();
    this.input.off('pointerdown',this.beginPan,this);
    this.input.off('pointermove',this.movePan,this);
    this.input.off('pointerup',this.endPan,this);
    this.timerEvent?.destroy();
    this.progressEpoch++;this.cancelCelebration();
    this.victoryPanel=undefined;this.victoryBlocker=undefined;this.busy=false;
    this.pathObjects=[];
    this.tweens.killAll();
    this.children.removeAll(true);
    this.create();
  }
}
