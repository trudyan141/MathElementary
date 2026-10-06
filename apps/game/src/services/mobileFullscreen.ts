/** Mobile display capabilities. Only explicit Play/fullscreen gestures request fullscreen. */
type WebkitDocument = Document & { webkitFullscreenElement?: Element; webkitFullscreenEnabled?: boolean };
type WebkitElement = HTMLElement & { webkitRequestFullscreen?: (options?: FullscreenOptions) => Promise<void> | void };
interface InstallPrompt extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}
export const MOBILE_DISPLAY_CHANGE = 'mobile-display-change';
export const MOBILE_HELP_CHANGE = 'mobile-help-change';
let installPrompt: InstallPrompt | undefined;
let inFlight: Promise<FullscreenResult> | undefined;
let disposeSetup: (() => void) | undefined;
let helpOpen = false;
export type FullscreenResult = 'entered' | 'already' | 'unavailable' | 'denied';

export function isMobileDevice(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return false;
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|CriOS|FxiOS/i.test(navigator.userAgent) ||
    (/Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1) ||
    (window.matchMedia('(pointer: coarse)').matches && window.matchMedia('(hover: none)').matches);
}
export function isAppleMobile(): boolean {
  return typeof navigator !== 'undefined' && (/iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (/Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1));
}
export function isEmbeddedBrowser(): boolean {
  return typeof navigator !== 'undefined' && /FBAN|FBAV|Instagram|Zalo|Discord|Line\/|; wv\)/i.test(navigator.userAgent);
}
export function isStandalone(): boolean {
  return typeof window !== 'undefined' && (window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: fullscreen)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true);
}
export function isFullscreen(): boolean {
  return typeof document !== 'undefined' && !!(document.fullscreenElement || (document as WebkitDocument).webkitFullscreenElement);
}
export function isMobileDisplayAvailable(): boolean {
  return typeof window !== 'undefined' && isMobileDevice() && !window.location.pathname.endsWith('/preview.html') && window.self === window.top;
}
export function canRequestMobileFullscreen(): boolean {
  if (!isMobileDisplayAvailable()) return false;
  const doc = document as WebkitDocument, element = document.documentElement as WebkitElement;
  return !!((typeof element.requestFullscreen === 'function' && doc.fullscreenEnabled) || (element.webkitRequestFullscreen && doc.webkitFullscreenEnabled));
}
function notify() { window.dispatchEvent(new Event(MOBILE_DISPLAY_CHANGE)); }

/** Best effort only: the embedding app still owns the physical screen orientation. */
function requestLandscapeOrientation(): void {
  const orientation = window.screen?.orientation as (ScreenOrientation & { lock?: (value: string) => Promise<void> }) | undefined;
  if (!orientation?.lock) return;
  try { void orientation.lock('landscape').catch(() => {}); } catch { /* Unsupported by this browser/host. */ }
}

/** Invoke synchronously inside pointerup/click, before animation callbacks or network awaits. */
export function requestMobileFullscreen(): Promise<FullscreenResult> {
  if (!isMobileDisplayAvailable()) return Promise.resolve('unavailable');
  if (isFullscreen() || isStandalone()) { requestLandscapeOrientation(); return Promise.resolve('already'); }
  if (!canRequestMobileFullscreen()) return Promise.resolve('unavailable');
  if (inFlight) return inFlight;
  try {
    const element = document.documentElement as WebkitElement;
    const request = typeof element.requestFullscreen === 'function' && document.fullscreenEnabled
      ? element.requestFullscreen({ navigationUI: 'hide' })
      : element.webkitRequestFullscreen!({ navigationUI: 'hide' });
    inFlight = Promise.resolve(request).then<FullscreenResult>(() => { if (!isFullscreen()) return 'denied'; requestLandscapeOrientation(); return 'entered'; })
      .catch((): FullscreenResult => 'denied').finally(() => { inFlight = undefined; notify(); });
    return inFlight;
  } catch { return Promise.resolve('denied'); }
}
export function canInstallMobileApp(): boolean { return !!installPrompt && !isStandalone() && isMobileDisplayAvailable(); }
export async function installMobileApp(): Promise<'accepted' | 'dismissed' | 'unavailable'> {
  const prompt = installPrompt;
  if (!prompt || !canInstallMobileApp()) return 'unavailable';
  installPrompt = undefined;
  notify();
  try { await prompt.prompt(); return (await prompt.userChoice).outcome; }
  catch { return 'unavailable'; }
}
export function isMobileHelpOpen(): boolean { return helpOpen; }
export function setMobileHelpOpen(open: boolean): void {
  helpOpen = open;
  document.documentElement.classList.toggle('mobile-help-open', open);
  window.dispatchEvent(new Event(MOBILE_HELP_CHANGE));
}

/** Capture install availability, never show a prompt or request fullscreen automatically. */
export function setupMobileFullscreen(): () => void {
  if (!isMobileDisplayAvailable()) return () => {};
  if (disposeSetup) return disposeSetup;
  const onPrompt = (event: Event) => { event.preventDefault(); installPrompt = event as InstallPrompt; notify(); };
  const onInstalled = () => { installPrompt = undefined; notify(); };
  const modes = ['standalone', 'fullscreen'].map(mode => window.matchMedia(`(display-mode: ${mode})`));
  window.addEventListener('beforeinstallprompt', onPrompt);
  window.addEventListener('appinstalled', onInstalled);
  document.addEventListener('fullscreenchange', notify);
  document.addEventListener('webkitfullscreenchange', notify);
  modes.forEach(mode => mode.addEventListener('change', notify));
  disposeSetup = () => {
    window.removeEventListener('beforeinstallprompt', onPrompt);
    window.removeEventListener('appinstalled', onInstalled);
    document.removeEventListener('fullscreenchange', notify);
    document.removeEventListener('webkitfullscreenchange', notify);
    modes.forEach(mode => mode.removeEventListener('change', notify));
    installPrompt = undefined;
    disposeSetup = undefined;
    setMobileHelpOpen(false);
  };
  return disposeSetup;
}
