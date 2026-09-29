/**
 * Sample Game Juice Code — phaser-game-juice Smoke Test
 * Skill under test: .agents/skills/phaser-game-juice/SKILL.md
 * Target framework: Phaser 4.2.1
 * Verification Date: 2026-09-29
 */

export class GameJuiceHelper {
  /**
   * 1. Đảm bảo Touch Hitbox >= 64px x 88px cho bàn tay trẻ nhỏ 5-7 tuổi
   */
  static applyTouchHitbox(
    sprite: Phaser.GameObjects.Sprite,
    minWidth = 64,
    minHeight = 88
  ): void {
    const currentW = sprite.width;
    const currentH = sprite.height;
    const padX = Math.max(0, (minWidth - currentW) / 2);
    const padY = Math.max(0, (minHeight - currentH) / 2);

    sprite.setInteractive(
      new Phaser.Geom.Rectangle(-padX, -padY, currentW + padX * 2, currentH + padY * 2),
      Phaser.Geom.Rectangle.Contains
    );
  }

  /**
   * 2. Hiệu ứng chạm Squash & Stretch đàn hồi
   */
  static playSquashAndStretch(
    scene: Phaser.Scene,
    target: Phaser.GameObjects.GameObject
  ): void {
    scene.tweens.add({
      targets: target,
      scaleX: 1.15,
      scaleY: 0.85,
      duration: 120,
      yoyo: true,
      ease: 'Back.easeOut'
    });
  }

  /**
   * 3. Hiệu ứng thả đúng: Nam châm tự hút (< 50px)
   */
  static checkMagneticSnap(
    itemX: number,
    itemY: number,
    slotX: number,
    slotY: number,
    threshold = 50
  ): boolean {
    const dist = Phaser.Math.Distance.Between(itemX, itemY, slotX, slotY);
    return dist < threshold;
  }
}
