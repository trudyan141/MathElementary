import Phaser from 'phaser';
import { journalSnapshot, type RetryGroup } from '../models/journal';
import { FOREST_CATALOG, layoutPath, levelAccess } from '../models/regionPath';
import { gameApi } from '../services/api';
import { soundService } from '../services/audio';
import { prefersReducedMotion } from '../services/preferences';
import { HERO_IDS, art, framedArt, gameButton, loadShared, numberDisplay } from '../ui/gameplayArt';

const KEYS = [
  'loading_forest_clearing',
  'quest_mailbox',
  'quest_letter',
  'wicker_basket',
  'close_button',
  'cta_play_plate',
  'nene_wave',
  'number_glyphs',
  'chibi_star_sparkle',
  'icon_acorn',
  'icon_exam_scroll',
  'icon_practice_letter'
];

export class RemediationQuestScene extends Phaser.Scene {
  private inboxEntry = 0;
  private heroId = '';
  private reduced = false;
  private page = 0;
  private examPage = 0;
  private quests: RetryGroup[] = [];
  private inboxExams: any[] = [];
  private activeTab: 'exams' | 'quests' = 'exams';
  private busy = false;
  private error = false;

  constructor() {
    super('RemediationQuestScene');
  }

  init() {
    this.inboxEntry++;
    this.inboxExams = gameApi.getCachedInboxExams();
    this.heroId = gameApi.getChosenAvatarId();
    this.reduced = prefersReducedMotion();
    this.page = 0;
    this.examPage = 0;
    this.busy = false;
    this.error = !HERO_IDS.includes(this.heroId as typeof HERO_IDS[number]);
    this.quests = journalSnapshot(gameApi.getHistory()).retry;
  }

  preload() {
    loadShared(this, [...KEYS, ...(this.error ? [] : [this.heroId + '_encourage'])]);
  }

  create() {
    if (this.error) {
      gameButton(this, this.scale.width / 2, 500, 'Chọn nhân vật', () => this.scene.start('CharacterSelectScene'), true);
      return;
    }

    if ([...KEYS, this.heroId + '_encourage'].some(key => !this.textures.exists(key))) {
      gameButton(this, this.scale.width / 2, 500, 'Thử tải lại', () => this.scene.restart(), true);
      return;
    }

    this.draw();

    // Tải đề thi từ Hòm Thư
    const entry = this.inboxEntry, childId = gameApi.getProfile().childId;
    const applyInbox = (exams: any[]) => {
      if (this.sys.isActive() && entry === this.inboxEntry && gameApi.getProfile().childId === childId && !this.busy) {
        this.inboxExams = exams;
        if (this.inboxExams.length > 0) {
          this.activeTab = 'exams';
        } else if (this.quests.length > 0) {
          this.activeTab = 'quests';
        }
        this.redraw();
      }
    };
    void gameApi.fetchInboxExams(applyInbox).then(applyInbox);

    void gameApi.waitForHistory().then(() => {
      if (this.sys.isActive() && entry === this.inboxEntry && gameApi.getProfile().childId === childId && !this.busy) {
        this.quests = journalSnapshot(gameApi.getHistory()).retry;
        this.page = 0;
        this.redraw();
      }
    });

    this.scale.on('resize', this.redraw, this);
    this.input.keyboard?.on('keydown', this.key, this);

    this.events.once('shutdown', () => {
      this.scale.off('resize', this.redraw, this);
      this.input.keyboard?.off('keydown', this.key, this);
      soundService.stopVoice();
    });
  }

  private draw() {
    const { width, height } = this.scale;
    const cx = width / 2;
    const bg = this.add.image(cx, height / 2, 'loading_forest_clearing');
    bg.setScale(Math.max(width / bg.width, height / bg.height));

    const mailbox = framedArt(this, cx - 670, 560, 'quest_mailbox', (this.quests.length || this.inboxExams.length) ? 'open' : 'closed', 350);
    const letter = framedArt(this, cx, 520, 'quest_letter', 'open', 700).setDisplaySize(1020, 720);

    if (!this.reduced) {
      letter.setScale(letter.scaleX, letter.scaleY * 0.15);
      this.tweens.add({ targets: letter, scaleY: letter.scaleY / 0.15, duration: 420, ease: 'Back.easeOut' });
      if (this.quests.length || this.inboxExams.length) {
        this.tweens.add({ targets: mailbox, angle: 3, duration: 1300, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
      }
    }

    art(this, cx + 700, height - 105, this.heroId + '_encourage', 340).setOrigin(0.5, 1);
    art(this, cx + 490, height - 90, 'nene_wave', 220).setOrigin(0.5, 1);
    art(this, cx + 590, height - 60, 'wicker_basket', 115).setOrigin(0.5, 1);

    // 2 Tab Chuyển Đổi Phía Trên Hòm Thư
    const tabExam = gameButton(
      this,
      cx - 210,
      240,
      `ĐỀ THI (${this.inboxExams.length})`,
      () => {
        this.activeTab = 'exams';
        soundService.playPop();
        this.redraw();
      },
      this.reduced,
      330
    );

    const tabQuest = gameButton(
      this,
      cx + 210,
      240,
      `LUYỆN TẬP (${this.quests.length})`,
      () => {
        this.activeTab = 'quests';
        soundService.playPop();
        this.redraw();
      },
      this.reduced,
      330
    );

    for (const [tab, key] of [[tabExam, 'icon_exam_scroll'], [tabQuest, 'icon_practice_letter']] as const) {
      const label = tab.list[1] as Phaser.GameObjects.Text;
      label.setFontSize(27);
      const icon = art(this, 0, -3, key, 62);
      const groupWidth = icon.displayWidth + 12 + label.width;
      icon.setX(-groupWidth / 2 + icon.displayWidth / 2);
      label.setX(-groupWidth / 2 + icon.displayWidth + 12 + label.width / 2);
      tab.add(icon);
    }

    if (this.activeTab === 'exams') {
      tabExam.setScale(1.05);
      this.drawExamTab(cx, height);
    } else {
      tabQuest.setScale(1.05);
      this.drawQuestTab(cx, height);
    }

    // Nút Close chuẩn theo Rule 12
    const safeX = Math.round(Math.max(90, Math.min(220, (width - 1920) * 0.15 + 90)));
    const safeY = 110;
    const close = this.add.container(safeX, safeY);
    close.add(art(this, 0, 0, 'close_button', 76));
    close.setSize(100, 110).setInteractive({ useHandCursor: true }).on('pointerup', () => this.back());
  }

  private drawExamTab(cx: number, height: number) {
    const exam = this.inboxExams[this.examPage];
    if (exam) {
      this.add.text(cx, 320, exam.titleVi || 'ĐỀ KHẢO SÁT TOÁN LỚP 1', {
        fontFamily: "'Baloo 2', Nunito, sans-serif",
        fontSize: '32px',
        fontStyle: 'bold',
        color: '#5C3D2E'
      }).setOrigin(0.5);

      const itemsCount = exam.items?.length || 5;
      const stars = exam.rewardConfig?.completionStars || 3;
      const acorns = exam.rewardConfig?.completionAcorns || 50;
      const minutes = exam.rewardConfig?.suggestedTimeMinutes || 15;

      this.add.text(cx, 375, `Trường Thi: ${itemsCount} câu hỏi • Thời gian: ⏳ ${minutes} phút`, {
        fontFamily: 'Nunito',
        fontSize: '22px',
        fontStyle: 'bold',
        color: '#5C3D2E'
      }).setOrigin(0.5);

      // Biểu tượng phần thưởng
      art(this, cx - 110, 480, 'chibi_star_sparkle', 90);
      numberDisplay(this, cx - 40, 480, stars, 55);

      art(this, cx + 40, 480, 'icon_acorn', 60);
      numberDisplay(this, cx + 110, 480, acorns, 55);

      this.add.text(cx, 570, exam.status === 'completed' ? '✓ Con đã hoàn thành xuất sắc đề thi này!' : 'Con đã sẵn sàng bước vào thử thách chưa?', {
        fontFamily: 'Nunito',
        fontSize: '22px',
        color: '#5C3D2E'
      }).setOrigin(0.5);

      // Nút Vào Trường Thi
      gameButton(
        this,
        cx,
        660,
        exam.status === 'completed' ? 'Làm Lại Đề Thi' : 'Vào Trường Thi',
        () => this.startExam(exam),
        this.reduced,
        360
      );

      // Điều hướng nếu có nhiều đề
      if (this.inboxExams.length > 1) {
        gameButton(this, cx - 340, 520, 'Trước', () => this.changeExam(-1), this.reduced, 160);
        gameButton(this, cx + 340, 520, 'Tiếp', () => this.changeExam(1), this.reduced, 160);
      }

      soundService.speakPrompt('Nene có đề thi mới cho con. Con bấm vào trường thi để bắt đầu nhé!');
    } else {
      art(this, cx, 470, 'chibi_star_sparkle', 140);
      this.add.text(cx, 580, 'Hiện chưa có đề thi mới trong hòm thư.', {
        fontFamily: 'Nunito',
        fontSize: '26px',
        color: '#5C3D2E'
      }).setOrigin(0.5);
    }
  }

  private drawQuestTab(cx: number, height: number) {
    const quest = this.quests[this.page];
    this.add.text(cx, 320, quest ? 'MÌNH CÙNG LUYỆN THÊM' : 'HÔM NAY CON ĐÃ CỐ GẮNG!', {
      fontFamily: 'Nunito',
      fontSize: '34px',
      fontStyle: 'bold',
      color: '#5C3D2E'
    }).setOrigin(0.5);

    if (quest) {
      numberDisplay(this, cx, 435, Number(quest.levelId.slice(-3)), 95);
      numberDisplay(this, cx - 90, 560, quest.questionIds.length, 65);
      art(this, cx + 65, 560, 'chibi_star_sparkle', 70);
      art(this, cx - 100, 625, 'icon_acorn', 45);
      art(this, cx - 45, 625, 'icon_acorn', 45);
      numberDisplay(this, cx + 65, 625, 60, 45);

      gameButton(this, cx, 700, 'Nhận nhiệm vụ', () => this.startQuest(), this.reduced, 340);

      if (this.quests.length > 1) {
        gameButton(this, cx - 320, 560, 'Trước', () => this.change(-1), this.reduced, 180);
        gameButton(this, cx + 320, 560, 'Tiếp', () => this.change(1), this.reduced, 180);
      }

      soundService.speakPrompt('Nene có bài luyện tập cho con. Mình cùng làm lại những câu còn nhầm nhé.');
    } else {
      art(this, cx, 470, 'chibi_star_sparkle', 140);
      this.add.text(cx, 580, 'Hòm thư đang nghỉ ngơi.', {
        fontFamily: 'Nunito',
        fontSize: '30px',
        color: '#5C3D2E'
      }).setOrigin(0.5);
    }

    const p = gameApi.getProfile();
    if (levelAccess(layoutPath(FOREST_CATALOG, 1080), 'nf_008', p.completedLevels, p.isFastTrackEnabled) !== 'locked') {
      gameButton(this, cx - 650, 835, 'Xếp trứng', () => this.practice(), this.reduced, 270);
    }
  }

  private startExam(exam: any) {
    if (this.busy) return;
    this.busy = true;
    soundService.playPop();
    this.scene.start('ExamLevelPathScene', { exam });
  }

  private startQuest() {
    if (this.busy) return;
    const quest = this.quests[this.page];
    if (!quest) return;
    const current = journalSnapshot(gameApi.getHistory()).retry.find(q => q.questId === quest.questId);
    if (!current) {
      this.quests = journalSnapshot(gameApi.getHistory()).retry;
      this.page = 0;
      this.redraw();
      return;
    }
    this.busy = true;
    soundService.playPop();
    this.scene.start('Gameplay' + current.screenId + 'Scene', {
      levelId: current.levelId,
      retryQuestionIds: current.questionIds,
      remediationQuestId: current.questId,contentVersionId:current.contentVersionId
    });
  }

  private practice() {
    if (this.busy) return;
    this.busy = true;
    this.scene.start('Gameplay03DScene', { levelId: 'nf_008' });
  }

  private changeExam(delta: number) {
    if (!this.inboxExams.length) return;
    this.examPage = (this.examPage + delta + this.inboxExams.length) % this.inboxExams.length;
    this.redraw();
  }

  private change(delta: number) {
    if (!this.quests.length) return;
    this.page = (this.page + delta + this.quests.length) % this.quests.length;
    this.redraw();
  }

  private key(event: KeyboardEvent) {
    if (event.key === 'Escape') this.back();
    else if (event.key === 'Enter') {
      if (this.activeTab === 'exams' && this.inboxExams[this.examPage]) this.startExam(this.inboxExams[this.examPage]);
      else if (this.activeTab === 'quests') this.startQuest();
    }
  }

  private redraw() {
    this.tweens.killAll();
    this.children.removeAll(true);
    this.draw();
  }

  private back() {
    this.scene.start('WorldMapScene', { view: 'region-level-path' });
  }
}
