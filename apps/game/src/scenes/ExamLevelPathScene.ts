import { examRequest, openExamItem } from '../services/examRuntime';
import Phaser from 'phaser';
import { gameApi } from '../services/api';
import { soundService } from '../services/audio';
import { prefersReducedMotion } from '../services/preferences';
import { HERO_IDS, art, gameButton, loadShared, numberDisplay } from '../ui/gameplayArt';

const COMMON_KEYS = [
  'loading_forest_clearing',
  'close_button',
  'cta_play_plate',
  'wooden_sign',
  'number_glyphs',
  'chibi_star_sparkle',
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
  private heroSprite?: Phaser.GameObjects.Image;
  private isExamCompleted = false;

  constructor() {
    super('ExamLevelPathScene');
  }

  init(data: { exam?: ExamData; completedItemIndex?: number;mode?:string;runId?:string }) {
    this.mode=data.mode||'first';this.runId=data.runId;this.busy=false;this.isExamCompleted=false;this.completedIndices=new Set();this.requiredIndices=new Set();this.currentIndex=0;this.pathObjects=[];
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

    const minutes = this.exam.rewardConfig?.suggestedTimeMinutes || 15;
    if (this.timerSecondsRemaining === 900) {
      this.timerSecondsRemaining = minutes * 60;
    }
  }

  preload() {
    const heroKeys = HERO_IDS.includes(this.heroId as typeof HERO_IDS[number])
      ? [this.heroId, this.heroId + '_celebrate']
      : [];
    loadShared(this, [...COMMON_KEYS, ...heroKeys]);
  }

  create() {
    const { width, height } = this.scale;
    const cx = width / 2;

    // 1. Background Trường Thi Cổ Tích
    const bg = this.add.image(cx, height / 2, 'loading_forest_clearing');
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
    art(this, cx - 720, height - 90, 'nene_wave', 240).setOrigin(0.5, 1);

    // 6. Vẽ Con Đường Level Path Quanh Co & $N$ Node Câu Hỏi
    this.drawExamLevelPath(cx, height);

    // 7. Giọng nói Nene hướng dẫn
    soundService.speakPrompt('Chào mừng bé đến với Trường Thi Toán Học. Bé chạm vào từng trạm để làm bài nhé!');

    // 8. Lắng nghe Resize & Shutdown
    this.scale.off('resize', this.handleResize, this);
    this.scale.on('resize', this.handleResize, this);
    this.events.once('shutdown', () => {
      this.scale.off('resize', this.handleResize, this);
      if (this.timerEvent) this.timerEvent.destroy();
      soundService.stopVoice();
    });

    if(this.exam.assignmentId)void this.refreshProgress();

  }

  private drawExamLevelPath(cx: number, height: number) {
    const offset=Math.floor(Math.min(this.currentIndex,Math.max(0,this.exam.items.length-1))/8)*8;
    const items = this.exam.items.slice(offset,offset+8);
    const total = items.length;
    if (total === 0) return;

    const pathPoints: { x: number; y: number }[] = [];
    const startX = cx - 500;
    const endX = cx + 550;
    const stepX = (endX - startX) / Math.max(1, total - 1);

    for (let i = 0; i < total; i++) {
      const px = startX + i * stepX;
      // Đường cong hình sin mềm mại
      const py = height * 0.62 + Math.sin(i * 1.3) * 110;
      pathPoints.push({ x: px, y: py });
    }

    // 6.1. Vẽ đường nối nét đứt viền nâu sô-cô-la #5C3D2E
    this.pathObjects.forEach(o=>o.destroy());this.pathObjects=[];this.heroSprite?.destroy();
    const graphics = this.add.graphics();this.pathObjects.push(graphics);
    graphics.lineStyle(10, 0x5C3D2E, 0.45);
    for (let i = 0; i < pathPoints.length - 1; i++) {
      graphics.beginPath();
      graphics.moveTo(pathPoints[i].x, pathPoints[i].y);
      graphics.lineTo(pathPoints[i + 1].x, pathPoints[i + 1].y);
      graphics.strokePath();
    }

    // 6.2. Vẽ từng Node Câu Hỏi
    pathPoints.forEach((pt, localIndex) => {
      const index=offset+localIndex;
      const item = items[localIndex];
      const isCompleted = this.completedIndices.has(index);
      const isCurrent = index === this.currentIndex;
      const isUnlocked = this.requiredIndices.has(index)&&index <= this.currentIndex&&!isCompleted;

      const nodeContainer = this.add.container(pt.x, pt.y);this.pathObjects.push(nodeContainer);

      // Đĩa đá / gỗ nền node
      const plate = art(this, 0, 0, 'cta_play_plate', 90).setDisplaySize(110, 85);
      nodeContainer.add(plate);

      if (isCompleted) {
        // Đã hoàn thành: Hiện ngôi sao vàng lấp lánh
        const star = art(this, 0, -5, 'chibi_star_sparkle', 65);
        nodeContainer.add(star);
      } else {
        // Số thứ tự câu hỏi
        const num = numberDisplay(this, 0, -2, index + 1, 45);
        nodeContainer.add(num);
      }

      // Tương tác chạm Node
      nodeContainer.setSize(120, 100).setInteractive({ useHandCursor: isUnlocked });
      nodeContainer.on('pointerup', () => {
        if (isUnlocked) {
          this.handleNodeClick(index, item);
        } else {
          soundService.playPop();
          soundService.speakPrompt('Bé hãy hoàn thành câu trước đã nhé!');
        }
      });

      // Squash and stretch hover
      if (!this.reduced && isUnlocked) {
        nodeContainer.on('pointerover', () => nodeContainer.setScale(1.08));
        nodeContainer.on('pointerout', () => nodeContainer.setScale(1));
      }

      // 6.3. Nhân vật Chibi của bé đứng tại Node hiện tại (Rule 6: Character Continuity)
      if (isCurrent && !this.isExamCompleted) {
        const heroKey = HERO_IDS.includes(this.heroId as typeof HERO_IDS[number])
          ? this.heroId
          : this.heroId;
        this.heroSprite = art(this, pt.x, pt.y - 45, heroKey, 150).setOrigin(0.5, 1);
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
  }

  private async handleNodeClick(index:number,_item:ExamItemPayload){
    if(this.busy||this.completedIndices.has(index)||!this.requiredIndices.has(index))return;this.busy=true;
    try{await openExamItem(this,this.exam,index,this.mode,this.runId);}catch{this.busy=false;soundService.speakPrompt('Câu hỏi chưa mở được. Con thử lại nhé.');}
  }

  private async refreshProgress(){
    const assignmentId=this.exam.assignmentId,runId=this.runId,mode=this.mode;
    try{const result=await examRequest(assignmentId,{action:'read',runId});if(!this.sys.isActive()||this.exam.assignmentId!==assignmentId||this.runId!==runId||this.mode!==mode)return;this.outcomes=result.outcomes;
      this.requiredIndices=new Set(this.exam.items.map((item,i)=>result.requiredItemIds.includes(item.itemId)?i:-1).filter(i=>i>=0));
      this.completedIndices=new Set(this.exam.items.map((item,i)=>result.completedItemIds.includes(item.itemId)?i:-1).filter(i=>i>=0));
      if(this.mode==='first')this.runId=result.firstRun?.run_id;
      this.currentIndex=this.exam.items.findIndex((_,i)=>this.requiredIndices.has(i)&&!this.completedIndices.has(i));if(this.currentIndex<0)this.currentIndex=this.exam.items.length;
      this.drawExamLevelPath(this.scale.width/2,this.scale.height);
      if(this.requiredIndices.size>0&&[...this.requiredIndices].every(i=>this.completedIndices.has(i))&&!this.isExamCompleted)this.showExamVictory(this.scale.width/2,this.scale.height);
    }catch{soundService.speakPrompt('Chưa đọc được kết quả. Con quay lại thư và thử lại nhé.');}
  }
  private showExamVictory(cx:number,height:number){
    if(this.isExamCompleted)return;this.isExamCompleted=true;
    const panel=this.add.container(cx,height/2);panel.add(art(this,0,0,'wooden_sign',520).setDisplaySize(1000,650));
    panel.add(this.add.text(0,-220,this.mode==='first'?'Bé đã hoàn thành lượt đầu':'Bé đã hoàn thành lượt luyện',{fontSize:'34px',color:'#5C3D2E'}).setOrigin(.5));
    panel.add(art(this,0,-80,this.heroId+'_celebrate',210));
    const message=this.add.text(0,70,'Kết quả được giữ theo phiên bản đề.',{fontSize:'26px',color:'#5C3D2E'}).setOrigin(.5);panel.add(message);
    panel.add(gameButton(this,0,155,'Hoàn tất',async()=>{if(this.busy)return;this.busy=true;const ok=this.mode==='practice'||await gameApi.completeExam(this.exam.assignmentId);this.busy=false;if(ok){soundService.speakPrompt('Kết quả đã được lưu.');this.scene.start('RemediationQuestScene');}else message.setText('Chưa xác nhận được. Con thử lại nhé.');},this.reduced,320));
    const retry=this.exam.items.findIndex(item=>this.outcomes[item.itemId]===false);
    if(retry>=0)panel.add(gameButton(this,-240,255,'Làm lại câu sai',()=>{this.isExamCompleted=false;this.mode='retry';this.runId=undefined;this.currentIndex=retry;this.completedIndices.clear();this.requiredIndices=new Set(this.exam.items.map((item,i)=>this.outcomes[item.itemId]===false?i:-1).filter(i=>i>=0));void this.handleNodeClick(retry,this.exam.items[retry]);},this.reduced,360));
    panel.add(gameButton(this,240,255,'Luyện lại',()=>{this.isExamCompleted=false;this.mode='practice';this.runId=undefined;this.completedIndices.clear();this.requiredIndices=new Set(this.exam.items.map((_,i)=>i));this.currentIndex=0;void this.handleNodeClick(0,this.exam.items[0]);},this.reduced,300));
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
    this.timerEvent?.destroy();
    this.isExamCompleted=false;
    this.pathObjects=[];
    this.tweens.killAll();
    this.children.removeAll(true);
    this.create();
  }
}
