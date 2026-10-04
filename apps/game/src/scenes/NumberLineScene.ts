import { LessonScene } from './LessonScene';
import { art, framedArt, numberDisplay } from '../ui/gameplayArt';
import { placeGesture } from '../ui/placeGesture';
import Phaser from 'phaser';

export class NumberLineScene extends LessonScene {
  private stones: Phaser.GameObjects.Container[] = [];
  private streamContainer!: Phaser.GameObjects.Container;
  private minScrollX = 0;
  private maxScrollX = 0;
  private contentWidth = 0;
  private missingIndices: number[] = [];
  private leftIndicator?: Phaser.GameObjects.Container;
  private rightIndicator?: Phaser.GameObjects.Container;

  constructor() {
    super('03B', 'nf_008', ['number_stone', 'forest_stream']);
  }

  protected extraArt() {
    return [this.heroId + '_jump_land'];
  }

  protected renderQuestion() {
    const q = this.session.current;
    const cx = this.scale.width / 2;
    const sequence = q.data.sequence as (number | null)[];
    this.stones = [];
    this.missingIndices = [];

    // Tìm tất cả các vị trí thiếu (hỗ trợ cả 1 ô và nhiều ô)
    sequence.forEach((val, idx) => {
      if (val === null) this.missingIndices.push(idx);
    });

    const stoneSpacing = 270;
    const sidePadding = 260;
    const count = sequence.length;
    this.contentWidth = Math.max(this.scale.width, (count - 1) * stoneSpacing + sidePadding * 2);

    const firstStoneX = this.contentWidth <= this.scale.width ? (this.scale.width - (count - 1) * stoneSpacing) / 2 : sidePadding;

    // Tính toán biên cuộn
    if (this.contentWidth <= this.scale.width) {
      const offset = (this.scale.width - this.contentWidth) / 2;
      this.minScrollX = offset;
      this.maxScrollX = offset;
    } else {
      this.minScrollX = this.scale.width - this.contentWidth;
      this.maxScrollX = 0;
    }

    // Đưa dòng suối và các hòn đá vào streamContainer
    this.stage.x = 0;
    this.stage.y = 0;
    this.streamContainer = this.add.container(0, 0);
    this.stage.add(this.streamContainer);

    // Dòng suối mở rộng phủ trọn toàn bộ chiều dài dãy đá
    const streamPieces = Math.ceil(this.contentWidth / 1150) + 1;
    for (let i = 0; i < streamPieces; i++) {
      const streamSeg = art(this, i * 1150 + 600, 670, 'forest_stream', 290).setDisplaySize(1250, 290);
      this.streamContainer.add(streamSeg);
    }

    // Vùng cảm ứng kéo trượt dòng suối bằng tay
    const dragZone = this.add.zone(this.scale.width / 2, 650, this.scale.width, 240).setInteractive({ useHandCursor: true });
    let isDragging = false;
    let dragStartX = 0;
    let startContainerX = 0;

    dragZone.on('pointerdown', (p: Phaser.Input.Pointer) => {
      if (this.contentWidth <= this.scale.width) return;
      isDragging = true;
      dragStartX = p.x;
      startContainerX = this.streamContainer.x;
    });

    const moveStream = (p: Phaser.Input.Pointer) => {
      if (!isDragging || this.contentWidth <= this.scale.width) return;
      const dx = p.x - dragStartX;
      this.streamContainer.x = Phaser.Math.Clamp(startContainerX + dx, this.minScrollX - 60, this.maxScrollX + 60);
      this.updateIndicators();
    };
    this.input.on('pointermove', moveStream);

    const finishDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      const clamped = Phaser.Math.Clamp(this.streamContainer.x, this.minScrollX, this.maxScrollX);
      if (this.streamContainer.x !== clamped) {
        this.tweens.add({ targets: this.streamContainer, x: clamped, duration: 220, ease: 'Back.easeOut', onUpdate: () => this.updateIndicators() });
      }
      this.updateIndicators();
    };
    this.input.on('pointerup', finishDrag);
    this.stage.addAt(dragZone, 0);
    this.streamContainer.once('destroy', () => {
      this.input.off('pointermove', moveStream);
      this.input.off('pointerup', finishDrag);
    });

    // Dựng các hòn đá trên dòng suối
    sequence.forEach((value, index) => {
      const stoneX = firstStoneX + index * stoneSpacing;
      const stone = this.add.container(stoneX, 650);
      stone.add(framedArt(this, 0, 0, 'number_stone', 'idle', 155));
      const solved = this.session.questions.find(question => question.data.stoneIndex === index && (this.session.outcomes.get(question.id) === true || !this.session.active.some(active => active.id === question.id)));
      if (value !== null || solved) {
        stone.add(numberDisplay(this, 0, -12, value ?? Number(solved!.expected), 65));
      } else {
        stone.add(this.add.text(0, -12, '?', {fontFamily:'Nunito',fontSize:'65px',fontStyle:'bold',color:'#FFF0B5',stroke:'#5C3D2E',strokeThickness:6}).setOrigin(.5));
      }
      this.streamContainer.add(stone);
      this.stones.push(stone);
    });

    // Tạo chỉ báo định hướng 2 bên mép màn hình khi ô thiếu ở ngoài tầm nhìn
    this.setupFloatingIndicators();

    // Hòn đá thiếu mục tiêu
    const primaryTargetIndex = Number(this.session.current.data.stoneIndex ?? this.missingIndices[0] ?? 0);
    const target = this.stones[primaryTargetIndex];

    // Khay 3 đáp án cố định ở đáy màn hình
    q.options.forEach((value, index) => {
      const tile = this.add.container(cx + (index - 1) * 260, 910);
      tile.add([framedArt(this, 0, 0, 'number_stone', 'idle', 130), numberDisplay(this, 0, -8, Number(value), 65)]);
      this.options.push(tile);
      placeGesture(
        this,
        tile,
        target,
        () => {
          if (this.busy || this.settled) return false;
          this.answer(value);
          return value === q.expected;
        },
        this.reduced,
        {
          width: 240,
          height: 210,
          onDrag: (p: Phaser.Input.Pointer) => this.handleEdgeAutoPan(p),
        }
      );
    });

    // Initial Auto-Focus: Đưa hòn đá thiếu vào ngay chính giữa màn hình
    this.focusStone(primaryTargetIndex, 0);
  }

  protected draw() {
    super.draw();
    // Đưa Bé Chibi và Nene vào streamContainer để cùng cuộn đồng bộ với dòng suối
    if (this.stones.length > 0 && this.streamContainer) {
      this.streamContainer.add(this.hero);
      this.streamContainer.add(this.nene);
      this.hero.x = this.stones[this.session.index === 0 ? 0 : Math.max(0, Number(this.session.current.data.stoneIndex) - 1)].x;
      this.hero.y = 595;
      this.nene.x = this.hero.x - 150;
      this.nene.y = 560;
    }
    this.updateIndicators();
  }

  private focusStone(index: number, duration: number = 500) {
    if (!this.stones[index] || !this.streamContainer) return;
    const targetX = this.stones[index].x;
    const idealScrollX = this.scale.width / 2 - targetX;
    const clampedScrollX = Phaser.Math.Clamp(idealScrollX, this.minScrollX, this.maxScrollX);

    if (duration <= 0) {
      this.streamContainer.x = clampedScrollX;
      this.updateIndicators();
    } else {
      this.tweens.add({
        targets: this.streamContainer,
        x: clampedScrollX,
        duration,
        ease: 'Cubic.easeOut',
        onUpdate: () => this.updateIndicators(),
        onComplete: () => this.updateIndicators(),
      });
    }
  }

  private handleEdgeAutoPan(p: Phaser.Input.Pointer) {
    if (this.contentWidth <= this.scale.width) return;
    const leftEdge = this.scale.width * 0.16;
    const rightEdge = this.scale.width * 0.84;

    if (p.x < leftEdge) {
      const factor = (leftEdge - p.x) / leftEdge;
      this.streamContainer.x = Phaser.Math.Clamp(this.streamContainer.x + 12 * (1 + factor), this.minScrollX, this.maxScrollX);
      this.updateIndicators();
    } else if (p.x > rightEdge) {
      const factor = (p.x - rightEdge) / (this.scale.width - rightEdge);
      this.streamContainer.x = Phaser.Math.Clamp(this.streamContainer.x - 12 * (1 + factor), this.minScrollX, this.maxScrollX);
      this.updateIndicators();
    }
  }

  private setupFloatingIndicators() {
    this.leftIndicator?.destroy();
    this.rightIndicator?.destroy();

    const makeIndicator = (isLeft: boolean) => {
      const x = isLeft ? 80 : this.scale.width - 80;
      const c = this.add.container(x, 650);
      c.setDepth(20);

      const bg = this.add.graphics();
      bg.fillStyle(0x5c3d2e, 0.92);
      bg.fillRoundedRect(-36, -36, 72, 72, 20);
      bg.fillStyle(0xf4e8c1, 1);
      bg.fillRoundedRect(-31, -31, 62, 62, 16);
      c.add(bg);

      const arrow = this.add.text(0, -2, isLeft ? '◀ ?' : '? ▶', {
        fontFamily: 'Nunito',
        fontSize: '24px',
        color: '#5C3D2E',
        fontStyle: 'bold',
      }).setOrigin(0.5);
      c.add(arrow);

      c.setSize(72, 72).setInteractive({ useHandCursor: true });
      c.on('pointerup', () => {
        const primaryTargetIndex = Number(this.session.current.data.stoneIndex ?? this.missingIndices[0] ?? 0);
        this.focusStone(primaryTargetIndex, 400);
      });

      this.tweens.add({
        targets: c,
        scaleX: 1.08,
        scaleY: 1.08,
        duration: 550,
        yoyo: true,
        repeat: -1,
      });

      c.setVisible(false);
      return c;
    };

    this.leftIndicator = makeIndicator(true);
    this.rightIndicator = makeIndicator(false);
  }

  private updateIndicators() {
    if (!this.streamContainer || this.missingIndices.length === 0) {
      this.leftIndicator?.setVisible(false);
      this.rightIndicator?.setVisible(false);
      return;
    }

    const primaryTargetIndex = Number(this.session.current?.data.stoneIndex ?? this.missingIndices[0]);
    const targetStone = this.stones[primaryTargetIndex];
    if (!targetStone) return;

    const screenX = this.streamContainer.x + targetStone.x;
    if (screenX < 80) {
      this.leftIndicator?.setVisible(true);
      this.rightIndicator?.setVisible(false);
    } else if (screenX > this.scale.width - 80) {
      this.leftIndicator?.setVisible(false);
      this.rightIndicator?.setVisible(true);
    } else {
      this.leftIndicator?.setVisible(false);
      this.rightIndicator?.setVisible(false);
    }
  }

  applyReducedMotion() {
    super.applyReducedMotion();
    if (this.reduced && this.session.finished && this.hero && this.stones.length > 0) {
      this.hero.x = this.stones.at(-1)!.x;
      this.hero.y = 595;
      this.nene.x = this.hero.x - 150;
      this.nene.y = 555;
      this.focusStone(this.stones.length - 1, 0);
    }
  }

  protected afterAnswer(correct: boolean) {
    if (!correct) return;
    const currentQ = this.session.active[this.session.index - 1];
    const missing = Number(currentQ.data.stoneIndex);
    if (missing !== -1 && this.stones[missing]) {
      this.stones[missing].list[1]?.destroy();
      this.stones[missing].add(numberDisplay(this, 0, -12, Number(currentQ.expected), 65));
    }

    // Ẩn chỉ báo khi đã điền đúng
    this.leftIndicator?.setVisible(false);
    this.rightIndicator?.setVisible(false);

    const endIndex = this.session.finished ? this.stones.length - 1 : Math.max(missing, Number(this.session.current.data.stoneIndex) - 1);

    if (this.reduced) {
      this.hero.x = this.stones[endIndex].x;
      this.nene.x = this.hero.x - 150;
      this.focusStone(endIndex, 0);
      return;
    }

    const jump = (index: number) => {
      if (this.reduced) {
        this.hero.x = this.stones[endIndex].x;
        this.hero.y = 595;
        this.nene.x = this.hero.x - 150;
        this.nene.y = 555;
        this.focusStone(endIndex, 0);
        return;
      }
      if (index > endIndex) return;

      const start = this.hero.x;
      const end = this.stones[index].x;
      const t = { p: 0 };

      this.hero.destroy();
      this.hero = framedArt(this, start, 595, this.heroId + '_jump_land', 'jump', 265).setOrigin(0.5, 1);
      this.streamContainer.add(this.hero);

      // Jump-Tracking Auto-Scroll: Trượt suối đồng nhịp theo từng bước nhảy của Bé
      const nextStoneScreenX = this.streamContainer.x + end;
      if (nextStoneScreenX > this.scale.width * 0.65 || nextStoneScreenX < this.scale.width * 0.35) {
        const targetScroll = Phaser.Math.Clamp(this.scale.width / 2 - end, this.minScrollX, this.maxScrollX);
        this.feedback!.tween({
          targets: this.streamContainer,
          x: targetScroll,
          duration: 480,
          ease: 'Sine.easeInOut',
          onUpdate: () => this.updateIndicators(),
        });
      }

      this.feedback!.tween({
        targets: t,
        p: 1,
        duration: 480,
        ease: 'Sine.easeInOut',
        onUpdate: () => {
          this.hero.x = start + (end - start) * t.p;
          this.hero.y = 595 - 180 * 4 * t.p * (1 - t.p);
          this.nene.x = this.hero.x - 150;
          this.nene.y = this.hero.y - 40;
        },
        onComplete: () => {
          this.hero.destroy();
          this.hero = framedArt(this, end, 595, this.heroId + '_jump_land', 'land', 255).setOrigin(0.5, 1);
          this.streamContainer.add(this.hero);

          const stone = this.stones[index];
          stone.list[0].destroy();
          stone.addAt(framedArt(this, 0, 0, 'number_stone', 'land', 135), 0);

          const dust = art(this, end, 615, 'chibi_star_sparkle', 32);
          this.streamContainer.add(dust);
          this.feedback!.tween({
            targets: dust,
            y: 590,
            alpha: 0,
            duration: 220,
            onComplete: () => dust.destroy(),
          });
          this.feedback!.tween({ targets: stone, scaleX: 1.05, scaleY: 0.93, duration: 100, yoyo: true });
          this.feedback!.delay(100, () => {
            if (stone.active) {
              stone.list[0].destroy();
              stone.addAt(framedArt(this, 0, 0, 'number_stone', 'settled', 155), 0);
            }
            jump(index + 1);
          });
        },
      });
    };

    jump(Math.max(1, this.stones.findIndex(stone => stone.x === this.hero.x) + 1));
  }
}
