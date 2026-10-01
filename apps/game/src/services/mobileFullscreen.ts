/**
 * Dịch vụ Quản lý Toàn Màn hình (Fullscreen) dành riêng cho Thiết bị Di Động (Mobile / Tablet)
 *
 * Yêu cầu:
 * - Khi mở trên thiết bị di động (điện thoại, máy tính bảng), tự động ép toàn màn hình (fullscreen)
 *   để ẩn thanh địa chỉ URL bar của trình duyệt, mang lại trải nghiệm game 100% không gian cho bé.
 * - KHÔNG áp dụng cho thiết bị máy tính để bàn (Desktop / Laptop).
 * - Tương thích chuẩn W3C Fullscreen API & Webkit tiền tố trên iOS/iPadOS/Android.
 */

import type Phaser from 'phaser';

/**
 * Kiểm tra xem thiết bị hiện tại có phải là thiết bị di động (Mobile / Tablet) hay không.
 * Đảm bảo KHÔNG kích hoạt nhầm trên Desktop (Windows / macOS / Linux PC).
 */
export function isMobileDevice(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return false;
  }

  const ua = navigator.userAgent || '';

  // 1. Kiểm tra User Agent di động chuẩn
  const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|mobile|CriOS|FxiOS/i.test(ua);
  if (isMobileUA) {
    return true;
  }

  // 2. iPadOS trên các dòng iPad mới (Apple gửi UA là "Macintosh" nhưng có nhiều điểm chạm cảm ứng)
  const isIPad = /Macintosh/i.test(ua) && navigator.maxTouchPoints > 1;
  if (isIPad) {
    return true;
  }

  // 3. Thiết bị màn hình cảm ứng thuần không có chuột (pointer: coarse và hover: none)
  const isCoarseTouchOnly =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(pointer: coarse)').matches &&
    window.matchMedia('(hover: none)').matches;
  if (isCoarseTouchOnly) {
    return true;
  }

  return false;
}

/**
 * Kiểm tra xem trình duyệt hiện tại đã ở chế độ Fullscreen hay chưa.
 */
export function isFullscreen(): boolean {
  if (typeof document === 'undefined') return false;
  const doc = document as Document & {
    webkitFullscreenElement?: Element;
    mozFullScreenElement?: Element;
    msFullscreenElement?: Element;
  };
  return !!(
    doc.fullscreenElement ||
    doc.webkitFullscreenElement ||
    doc.mozFullScreenElement ||
    doc.msFullscreenElement
  );
}

/**
 * Thực hiện yêu cầu Toàn Màn hình (Fullscreen) trên thiết bị di động.
 * Tự động bỏ qua nếu là thiết bị Desktop.
 */
export function requestMobileFullscreen(): void {
  // Chỉ áp dụng cho mobile, Desktop TUYỆT ĐỐI không làm
  if (!isMobileDevice()) {
    return;
  }

  if (isFullscreen()) {
    return;
  }

  const docEl = document.documentElement as HTMLElement & {
    webkitRequestFullscreen?: (options?: FullscreenOptions) => Promise<void>;
    mozRequestFullScreen?: () => Promise<void>;
    msRequestFullscreen?: () => Promise<void>;
  };

  const options: FullscreenOptions = { navigationUI: 'hide' };

  try {
    if (docEl.requestFullscreen) {
      docEl.requestFullscreen(options).catch(() => {
        // Trình duyệt có thể từ chối nếu chưa có cử chỉ người dùng trực tiếp trong frame này
      });
    } else if (docEl.webkitRequestFullscreen) {
      docEl.webkitRequestFullscreen(options);
    } else if (docEl.mozRequestFullScreen) {
      docEl.mozRequestFullScreen();
    } else if (docEl.msRequestFullscreen) {
      docEl.msRequestFullscreen();
    }
  } catch {
    // Không ném lỗi ra ngoài
  }

  // Khắc phục thanh địa chỉ trên mobile Safari / iOS bằng cách cuộn nhẹ
  try {
    window.scrollTo(0, 1);
    setTimeout(() => {
      window.scrollTo(0, 0);
    }, 60);
  } catch {
    // Bỏ qua lỗi nếu môi trường không cho phép cuộn
  }
}

/**
 * Cài đặt bộ lắng nghe tự động ép Fullscreen cho thiết bị di động:
 * 1. Gọi ngay khi nạp trang (nếu browser hỗ trợ tự kích hoạt hoặc PWA).
 * 2. Bắt ngay cử chỉ chạm đầu tiên của bé (pointerdown, touchstart, click) để kích hoạt Fullscreen hợp lệ theo chính sách bảo mật trình duyệt.
 * 3. Tự động kiểm tra và duy trì Fullscreen khi bé chạm chơi game hoặc xoay màn hình.
 * 4. Đồng bộ lại kích thước và refresh Phaser scale khi trạng thái fullscreen thay đổi.
 */
export function setupMobileFullscreen(game?: Phaser.Game): void {
  if (typeof window === 'undefined' || !isMobileDevice()) {
    return;
  }

  // 1. Thử vào Fullscreen ngay khi khởi động
  requestMobileFullscreen();

  // 2. Lắng nghe cử chỉ chạm của người dùng
  const onUserInteraction = () => {
    if (!isFullscreen()) {
      requestMobileFullscreen();
    }
  };

  const gestureEvents = ['pointerdown', 'touchstart', 'touchend', 'click'] as const;
  gestureEvents.forEach((evt) => {
    window.addEventListener(evt, onUserInteraction, { passive: true, capture: true });
  });

  // 3. Lắng nghe sự kiện xoay màn hình
  window.addEventListener('orientationchange', () => {
    setTimeout(requestMobileFullscreen, 150);
    setTimeout(requestMobileFullscreen, 400);
  });

  // 4. Nếu có truyền instance game, gắn listener vào canvas và đồng bộ Scale
  if (game) {
    game.events.on('ready', () => {
      game.canvas?.addEventListener('pointerdown', onUserInteraction, { passive: true });
      game.canvas?.addEventListener('touchstart', onUserInteraction, { passive: true });
    });

    const onFullscreenChange = () => {
      setTimeout(() => {
        if (game.scale) {
          game.scale.refresh();
        }
      }, 100);
    };

    document.addEventListener('fullscreenchange', onFullscreenChange);
    document.addEventListener('webkitfullscreenchange', onFullscreenChange);
  }
}
