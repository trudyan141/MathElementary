import Phaser from 'phaser';
import { LOADING_BOOT_ASSETS, missingImages, queueMissingImages } from './loadingAssets';

/** Load only the art required to DISPLAY 00C, before landing's pack. */
export class LoadingBootstrapScene extends Phaser.Scene {
  constructor() { super('LoadingBootstrapScene'); }

  preload(): void {
    const { width, height } = this.scale;
    // Nền màu kem ấm áp đồng bộ toàn game
    this.add.rectangle(width / 2, height / 2, width, height, 0xFFF8EE);

    const card = this.add.graphics();
    card.fillStyle(0xFFFFFF, 0.95);
    card.lineStyle(4, 0x5C3D2E, 1);
    card.fillRoundedRect(width / 2 - 200, height / 2 - 55, 400, 110, 24);
    card.strokeRoundedRect(width / 2 - 200, height / 2 - 55, 400, 110, 24);

    this.add.text(width / 2, height / 2, '🌱 Đang mở khu rừng cổ tích…', {
      fontFamily: 'Nunito, sans-serif',
      fontSize: '24px',
      fontStyle: '800',
      color: '#5C3D2E',
      padding: { top: 10, bottom: 10 },
    }).setOrigin(0.5);

    queueMissingImages(this, LOADING_BOOT_ASSETS);
  }

  create(): void {
    if (missingImages(this, LOADING_BOOT_ASSETS).length === 0) {
      this.scene.start('InitialLoadingScene');
      return;
    }
    // Do not enter a scene with missing boot textures or false readiness.
    this.children.removeAll(true);
    const { width, height } = this.scale;
    this.add.rectangle(width / 2, height / 2, width, height, 0xFFF8EE);
    this.add.text(width / 2, height * 0.42, 'Khu rừng chưa mở được.\nHãy thử lại nhé!', {
      fontFamily: 'Nunito, sans-serif', fontSize: '36px', fontStyle: '800', color: '#5C3D2E',
      align: 'center', padding: { top: 16, bottom: 16 },
    }).setOrigin(0.5);
    if (this.textures.exists('cta_play_plate')) {
      this.add.image(width / 2, height * 0.6, 'cta_play_plate').setDisplaySize(420, 225);
    }
    const retry = this.add.text(width / 2, height * 0.6, 'THỬ LẠI', {
      fontFamily: 'Nunito, sans-serif', fontSize: '32px', fontStyle: '900',
      color: '#5C3D2E', align: 'center', fixedWidth: 360, fixedHeight: 150,
      padding: { top: 50, bottom: 20 },
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });
    retry.once('pointerup', () => this.scene.restart());
    const onEnter = () => this.scene.restart();
    this.input.keyboard?.once('keydown-ENTER', onEnter);
    this.events.once('shutdown', () => this.input.keyboard?.off('keydown-ENTER', onEnter));
  }
}
