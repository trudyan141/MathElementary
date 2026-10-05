import { isMobileHelpOpen, isStandalone } from './mobileFullscreen';

/** The CSS shell reserves system safe areas; Phaser measures that same usable box. */
export function syncMobileViewport(): void {
  const viewport = window.visualViewport;
  const unzoomed = viewport && Math.abs(viewport.scale - 1) < .01;
  // In landscape installed mode, artwork extends behind system safe areas.
  document.documentElement.classList.toggle('game-pwa-landscape', isStandalone() && window.innerWidth > window.innerHeight);
  const style = document.documentElement.style;
  style.setProperty('--game-viewport-width', `${unzoomed ? viewport.width : window.innerWidth}px`);
  style.setProperty('--game-viewport-height', `${unzoomed ? viewport.height : window.innerHeight}px`);
  style.setProperty('--game-viewport-left', `${unzoomed ? viewport.offsetLeft : 0}px`);
  style.setProperty('--game-viewport-top', `${unzoomed ? viewport.offsetTop : 0}px`);
}
export function getResponsiveGameDimensions(): { width: number; height: number } {
  if (typeof window === 'undefined') return { width: 1920, height: 1080 };
  const box = document.getElementById('game-container');
  const w = box?.clientWidth || window.innerWidth, h = box?.clientHeight || window.innerHeight;
  // Only the parent help sheet has a portrait layout; gameplay retains its landscape contract.
  if (isMobileHelpOpen() && h > w) return { width: 1080, height: Math.round(1080 * h / Math.max(1, w)) };
  const aspect = Math.max(w, h) / Math.max(1, Math.min(w, h));
  return { width: Math.max(1920, Math.min(2560, Math.round(1080 * aspect))), height: 1080 };
}
