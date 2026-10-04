import Phaser from 'phaser';
import { retryMissingArt } from '../ui/artFallback';
import { art, gameButton, loadShared } from '../ui/gameplayArt';
import { soundService } from '../services/audio';
import { prefersReducedMotion } from '../services/preferences';
import {
  canInstallMobileApp, canRequestMobileFullscreen, installMobileApp, isAppleMobile,
  isEmbeddedBrowser, isFullscreen, isStandalone, MOBILE_DISPLAY_CHANGE,
  requestMobileFullscreen, setMobileHelpOpen,
} from '../services/mobileFullscreen';

const KEYS = ['parchment_modal', 'close_button', 'cta_play_plate', 'rotate_device_hint'];
/** On-demand parent sheet shared by landing, family and pause; never changes the current lesson. */
export class MobileDisplayHelpScene extends Phaser.Scene {
  private owner = '';
  private page: 'screen' | 'save' = 'screen';
  private message = '';
  private ownerInput = true;
  private ownerKeyboard = true;
  private ownsPause = false;
  private closing = false;
  constructor() { super('MobileDisplayHelpScene'); }
  init(data: { owner: string }) {
    this.owner = data.owner; this.page = 'screen'; this.message = ''; this.ownsPause = false; this.closing = false;
  }
  preload() { loadShared(this, KEYS); }
  create() {
    const owner = this.scene.get(this.owner);
    if (!owner || !this.scene.isActive(this.owner)) { this.scene.stop(); return; }
    this.ownerInput = owner.input.enabled;
    this.ownerKeyboard = owner.input.keyboard?.enabled ?? true;
    owner.input.enabled = false;
    if (owner.input.keyboard) owner.input.keyboard.enabled = false;
    this.scene.pause(this.owner);
    this.ownsPause = true;
    setMobileHelpOpen(true);
    this.scene.bringToTop();
    this.scale.on('resize', this.draw, this);
    window.addEventListener(MOBILE_DISPLAY_CHANGE, this.onDisplayChange);
    this.input.keyboard?.on('keydown-ESC', this.close, this);
    this.events.once('shutdown', () => {
      this.closing = true;
      this.scale.off('resize', this.draw, this);
      window.removeEventListener(MOBILE_DISPLAY_CHANGE, this.onDisplayChange);
      this.input.keyboard?.off('keydown-ESC', this.close, this);
      setMobileHelpOpen(false);
      if (this.ownsPause && this.scene.isPaused(this.owner)) {
        owner.input.enabled = this.ownerInput;
        if (owner.input.keyboard) owner.input.keyboard.enabled = this.ownerKeyboard;
        this.scene.resume(this.owner);
      }
      this.ownsPause = false;
    });
    this.draw();
  }
  private onDisplayChange = () => { if (this.sys.isActive() && !this.closing) this.draw(); };
  private setMessage(text: string) {
    if (!this.sys.isActive() || this.closing) return;
    this.message = text; this.draw();
  }
  private instructions(): string {
    if (this.page === 'save') {
      if (isStandalone()) return 'Game đang mở từ biểu tượng trên màn hình chính.\n\nBạn không cần thêm lần nữa. Hãy đóng bảng này để chơi tiếp.';
      if (isEmbeddedBrowser()) return '1. Mở menu của ứng dụng đang xem link, chọn mở bằng Safari hoặc Chrome.\n\n2. Nếu không có mục đó, sao chép link rồi dán vào trình duyệt.\n\n3. Trong trình duyệt, mở lại hướng dẫn này để lưu game.';
      if (isAppleMobile()) return '1. Trong Safari, mở menu Chia sẻ.\n\n2. Chọn “Thêm vào Màn hình chính”. Bật “Mở dưới dạng ứng dụng web” nếu có.\n\n3. Thêm xong, mở game bằng biểu tượng trên màn hình chính.';
      return '1. Chọn “THÊM GAME” nếu nút xuất hiện ở dưới.\n\n2. Nếu chưa có nút, mở menu Chrome, chọn cài ứng dụng hoặc thêm vào màn hình chính.\n\n3. Lần sau, mở game bằng biểu tượng đã thêm.';
    }
    if (isStandalone() || isFullscreen()) return 'Game đang mở ở chế độ không có thanh địa chỉ.\n\nXoay ngang điện thoại để chơi. Thanh pin hoặc thanh cử chỉ vẫn có thể hiện theo máy.\n\nĐóng bảng này để quay lại đúng chỗ đang chơi.';
    if (isEmbeddedBrowser()) return '1. Link có thể đang mở bên trong ứng dụng nhắn tin.\n\n2. Mở menu của ứng dụng, chọn mở bằng Safari hoặc Chrome. Nếu không có, sao chép link.\n\n3. Bạn vẫn có thể đóng hướng dẫn và chơi ngay ở đây.';
    if (isAppleMobile()) return '1. Xoay ngang điện thoại. Nếu chưa xoay được, tắt khóa xoay trong Trung tâm điều khiển.\n\n2. Trong Safari, mở menu Trang (hoặc ba chấm), chọn “Ẩn thanh công cụ”.\n\n3. Chạm mép dưới có thể hiện lại thanh. Bạn vẫn chơi được, không cần cài game.';
    if (canRequestMobileFullscreen()) return '1. Xoay ngang điện thoại để có chỗ chơi rộng hơn.\n\n2. Chọn “TOÀN MÀN HÌNH” ở dưới.\n\n3. Nếu trình duyệt không cho phép, bạn vẫn chơi tiếp bình thường. Bạn có thể thoát chế độ này bất cứ lúc nào.';
    return 'Trình duyệt này chưa cho phép bật toàn màn hình.\n\nBạn vẫn chơi được. Nếu muốn thử, sao chép link rồi mở bằng Chrome trên Android hoặc Safari trên iPhone.\n\nGame không tự chuyển bạn sang ứng dụng khác.';
  }
  private draw() {
    this.children.removeAll(true);
    if (retryMissingArt(this, KEYS, { owner: this.owner }, () => this.close())) return;
    const { width, height } = this.scale, cx = width / 2, cy = height / 2;
    const portrait = height > width;
    const panelWidth = Math.min(width - 80, 1640), panelHeight = Math.min(height - 260, portrait ? 1600 : 830);
    const top = cy - panelHeight / 2, bottom = cy + panelHeight / 2;
    this.add.rectangle(cx, cy, width, height, 0x2b1810, .96).setInteractive();
    art(this, cx, cy, 'parchment_modal', panelHeight).setDisplaySize(panelWidth, panelHeight);
    // Reserve the parchment interior; the wooden border is not content space.
    const innerWidth = panelWidth * .82;
    const innerTop = top + panelHeight * .15;
    const innerBottom = bottom - panelHeight * .15;
    const buttonY = innerBottom - 60;
    const hintY = buttonY - 90;
    const header = this.add.text(cx + 70, innerTop, this.page === 'screen' ? 'Chơi rộng hơn' : 'Lưu game để chơi lần sau', {
      fontFamily: 'Nunito, sans-serif', fontSize: portrait ? '48px' : '52px',
      fontStyle: 'bold', color: '#5C3D2E', align: 'center',
      wordWrap: { width: innerWidth - 180 }, padding: { top: 5, bottom: 5 },
    }).setOrigin(.5, 0);
    art(this, cx - innerWidth / 2 + 65, innerTop + header.height / 2, 'rotate_device_hint', 64);
    const bodyTop = innerTop + Math.max(header.height, 64) + 16;
    const style = { fontFamily: 'Nunito, sans-serif', fontSize: portrait ? '44px' : '38px', fontStyle: 'bold', color: '#5C3D2E', lineSpacing: 3, wordWrap: { width: innerWidth }, padding: { top: 5, bottom: 5 } };
    this.add.text(cx, bodyTop, portrait ? this.instructions() : this.instructions().replace(/\n\n/g, '\n'), style).setOrigin(.5, 0);
    this.add.text(cx, hintY, this.message || (this.page === 'save' ? 'Tiến độ trên trình duyệt khác có thể cần đăng nhập lại.' : 'Dành cho cha mẹ • Đóng bảng để chơi tiếp'), {
      ...style, fontSize: '30px', align: 'center',
    }).setOrigin(.5);
    const buttonWidth = Math.min(portrait ? 380 : 560, innerWidth * .44);
    const offset = innerWidth * .25;
    const canFullscreen = this.page === 'screen' && !isStandalone() && !isFullscreen() && canRequestMobileFullscreen();
    const showFullscreen = this.page === 'screen' && !isStandalone() && !isFullscreen();
    const canInstall = this.page === 'save' && canInstallMobileApp();
    gameButton(this, cx - offset, buttonY, showFullscreen ? 'TOÀN MÀN HÌNH' : canInstall ? 'THÊM GAME' : 'SAO CHÉP LINK', () => {
      soundService.unlock();
      if (canFullscreen) {
        void requestMobileFullscreen().then(result => this.setMessage(result === 'denied' || result === 'unavailable'
          ? 'Trình duyệt chưa cho phép. Bạn vẫn chơi được nhé.' : 'Đã mở chế độ không có thanh địa chỉ.'));
      } else if (showFullscreen) {
        if (isAppleMobile()) {
          this.page = 'save';
          this.setMessage('Safari chưa hỗ trợ bật trực tiếp. Thêm game vào Màn hình chính rồi mở lại nhé.');
        } else {
          this.setMessage('Trình duyệt chưa hỗ trợ bật trực tiếp. Bạn vẫn có thể lưu game để mở riêng.');
        }
      } else if (canInstall) {
        void installMobileApp().then(result => this.setMessage(result === 'accepted' ? 'Hãy mở biểu tượng game trên màn hình chính.'
          : result === 'dismissed' ? 'Bạn có thể thêm sau. Game vẫn chơi bình thường.' : 'Hãy dùng menu trình duyệt để thêm game.'));
      } else {
        const link = window.location.origin + '/';
        if (!navigator.clipboard?.writeText) { this.setMessage('Mở menu trình duyệt và chọn sao chép liên kết nhé.'); return; }
        void navigator.clipboard.writeText(link).then(() => this.setMessage('Đã sao chép link. Dán vào Safari hoặc Chrome nhé.'),
          () => this.setMessage('Mở menu trình duyệt và chọn sao chép liên kết nhé.'));
      }
    }, prefersReducedMotion(), buttonWidth);
    gameButton(this, cx + offset, buttonY, this.page === 'screen' ? 'LƯU GAME' : 'HƯỚNG DẪN', () => {
      this.page = this.page === 'screen' ? 'save' : 'screen'; this.message = ''; this.draw();
    }, prefersReducedMotion(), buttonWidth);
    const safeX = Math.round(Math.max(90, Math.min(220, (width - 1920) * .15 + 90)));
    const close = this.add.container(safeX, 110);
    close.add(art(this, 0, 0, 'close_button', 76));
    close.setSize(88, 88).setInteractive({ useHandCursor: true });
    close.on('pointerdown', () => { if (!prefersReducedMotion()) close.setScale(1.1, .9); });
    close.on('pointerout', () => close.setScale(1));
    close.on('pointerup', () => { close.setScale(1); this.close(); });
  }
  private close() { if (this.closing) return; this.closing = true; soundService.playPop(); this.scene.stop(); }
}
