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

  init(data: { exam?: ExamData; completedItemIndex?: number }) {
    this.heroId = gameApi.getChosenAvatarId();
    this.reduced = prefersReducedMotion();

    if (data.exam) {
      this.exam = data.exam;
    } else {
      // Fallback exam
      this.exam = {
        assignmentId: 'asgn_sample',
        examId: 'FIX-01',
        titleVi: 'ĐỀ KHẢO SÁT TOÁN LỚP 1',
        descriptionVi: 'Trường thi Rừng Số Học',
        rewardConfig: {
          completionStars: 3,
          completionAcorns: 50,
          hasSandTimer: true,
          suggestedTimeMinutes: 15
        },
        items: [
          { order: 1, mechanicType: 'tap_count', questionPromptVi: 'Bé hãy đếm xem có bao nhiêu quả táo đỏ nhé!' },
          { order: 2, mechanicType: 'compare_balance', questionPromptVi: 'Bé hãy so sánh xem bên nào nhiều hơn nhé!' },
          { order: 3, mechanicType: 'drag_drop', questionPromptVi: 'Bé hãy kéo quả vào đúng giỏ nhé!' },
          { order: 4, mechanicType: 'number_line', questionPromptVi: 'Bé hãy tìm số còn thiếu trên tia số nào!' },
          { order: 5, mechanicType: 'tap_count', questionPromptVi: 'Bé hãy đếm các đồ vật xinh xắn nhé!' }
        ]
      };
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
      : ['hero_boy_yellow', 'hero_boy_yellow_celebrate'];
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
    this.scale.on('resize', this.handleResize, this);
    this.events.once('shutdown', () => {
      this.scale.off('resize', this.handleResize, this);
      if (this.timerEvent) this.timerEvent.destroy();
      soundService.stopVoice();
    });

    // 9. Kiểm tra nếu đã hoàn thành tất cả các câu
    if (this.completedIndices.size === this.exam.items.length && this.exam.items.length > 0) {
      this.showExamVictory(cx, height);
    }
  }

  private drawExamLevelPath(cx: number, height: number) {
    const items = this.exam.items;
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
    const graphics = this.add.graphics();
    graphics.lineStyle(10, 0x5C3D2E, 0.45);
    for (let i = 0; i < pathPoints.length - 1; i++) {
      graphics.beginPath();
      graphics.moveTo(pathPoints[i].x, pathPoints[i].y);
      graphics.lineTo(pathPoints[i + 1].x, pathPoints[i + 1].y);
      graphics.strokePath();
    }

    // 6.2. Vẽ từng Node Câu Hỏi
    pathPoints.forEach((pt, index) => {
      const item = items[index];
      const isCompleted = this.completedIndices.has(index);
      const isCurrent = index === this.currentIndex;
      const isUnlocked = index <= this.currentIndex;

      const nodeContainer = this.add.container(pt.x, pt.y);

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
          : 'hero_boy_yellow';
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

  private handleNodeClick(index: number, item: ExamItemPayload) {
    soundService.playPop();

    // Map mechanicType sang Gameplay Scene
    let targetScene = 'Gameplay03Scene'; // TapCountScene mặc định
    if (item.mechanicType === 'compare_balance') targetScene = 'CompareBalanceScene';
    else if (item.mechanicType === 'drag_drop') targetScene = 'DragDropScene';
    else if (item.mechanicType === 'number_line') targetScene = 'NumberLineScene';
    else if (item.mechanicType === 'missing_number') targetScene = 'MissingNumberScene';

    this.scene.start(targetScene, {
      examContext: {
        exam: this.exam,
        itemIndex: index,
        totalItems: this.exam.items.length,
        itemData: item
      }
    });
  }

  private showExamVictory(cx: number, height: number) {
    this.isExamCompleted = true;
    soundService.speakPrompt('Chúc mừng bé đã xuất sắc vượt qua toàn bộ đề thi!');

    // Modal Khen Thưởng Chiến Binh Toán Học
    const victoryOverlay = this.add.container(cx, height / 2);
    const bgPlate = art(this, 0, 0, 'wooden_sign', 600).setDisplaySize(900, 520);
    victoryOverlay.add(bgPlate);

    const title = this.add.text(0, -160, 'CHIẾN BINH TOÁN HỌC XUẤT SẮC!', {
      fontFamily: "'Baloo 2', Nunito, sans-serif",
      fontSize: '36px',
      color: '#5C3D2E',
      fontStyle: 'bold'
    }).setOrigin(0.5);
    victoryOverlay.add(title);

    // Phần thưởng
    const stars = this.exam.rewardConfig?.completionStars || 3;
    const acorns = this.exam.rewardConfig?.completionAcorns || 50;

    const rewardText = this.add.text(0, -50, `Bé nhận được: ⭐ ${stars} Sao • 🌰 ${acorns} Hạt Dẻ`, {
      fontFamily: "'Baloo 2', Nunito, sans-serif",
      fontSize: '28px',
      color: '#5C3D2E',
      fontStyle: 'bold'
    }).setOrigin(0.5);
    victoryOverlay.add(rewardText);

    // Nhân vật của bé ăn mừng
    const heroKey = HERO_IDS.includes(this.heroId as typeof HERO_IDS[number])
      ? this.heroId + '_celebrate'
      : 'hero_boy_yellow_celebrate';
    const heroImg = art(this, 0, 70, heroKey, 180).setOrigin(0.5, 0.5);
    victoryOverlay.add(heroImg);

    // Nút Hoàn Tất Quay Về Hòm Thư
    const doneBtn = gameButton(this, 0, 180, 'Nhận Thưởng & Trở Về', () => {
      void gameApi.completeExam(this.exam.assignmentId);
      this.scene.start('RemediationQuestScene');
    }, this.reduced, 360);
    victoryOverlay.add(doneBtn);
  }

  private formatTime(totalSeconds: number): string {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `⏳ ${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  private handleBack() {
    soundService.playPop();
    this.scene.start('RemediationQuestScene');
  }

  private handleResize() {
    this.tweens.killAll();
    this.children.removeAll(true);
    this.create();
  }
}
