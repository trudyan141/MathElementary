// Capability/lifecycle regressions without a browser or environment-file access.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { EventEmitter } = require('node:events');
const ts = require('../apps/game/node_modules/typescript');
function load(file, globals, imports = {}) {
  const module = { exports: {} };
  const source = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
  }).outputText;
  vm.runInNewContext(source, { module, exports: module.exports, require: id => {
    if (!(id in imports)) throw Error('Unexpected dependency: ' + id);
    return imports[id];
  }, console, Event, ...globals }, { filename: file });
  return module.exports;
}
function harness({ apple = false, mobile = true, preview = false } = {}) {
  const modes = new Map(), window = new EventTarget(), document = new EventTarget();
  let calls = 0, reject = false;
  Object.assign(window, { innerWidth: 844, innerHeight: 390, location: { pathname: preview ? '/preview.html' : '/' },
    matchMedia(query) {
      if (!modes.has(query)) modes.set(query, Object.assign(new EventTarget(), { matches: false }));
      return modes.get(query);
    },
  });
  window.top = window.self = window;
  const classes = new Set(), styles = new Map();
  document.documentElement = { classList: { toggle(key, value) { value ? classes.add(key) : classes.delete(key); } },
    style: { setProperty: (key, value) => styles.set(key, value) },
    requestFullscreen() { calls++; if (reject) return Promise.reject(Error('Denied')); document.fullscreenElement = {}; return Promise.resolve(); },
  };
  document.fullscreenEnabled = !apple;
  const navigator = { userAgent: apple ? 'iPhone Safari' : mobile ? 'Android Chrome' : 'Macintosh Chrome', maxTouchPoints: mobile ? 1 : 0 };
  const service = load('apps/game/src/services/mobileFullscreen.ts', { window, document, navigator });
  return { service, window, document, navigator, modes, classes, styles, calls: () => calls, deny: () => { reject = true; } };
}
(async () => {
  const a = harness(), s = a.service;
  const cleanup = s.setupMobileFullscreen();
  assert.equal(cleanup, s.setupMobileFullscreen(), 'Setup must be idempotent');
  for (const event of ['pointerdown', 'touchstart', 'touchend', 'click', 'orientationchange']) a.window.dispatchEvent(new Event(event));
  assert.equal(a.calls(), 0, 'Load, touching or rotating cannot grab fullscreen');
  const request = s.requestMobileFullscreen();
  assert.equal(a.calls(), 1, 'The API call happens synchronously inside the gesture');
  assert.equal(await request, 'entered');
  a.document.fullscreenElement = null;
  a.window.dispatchEvent(new Event('click'));
  assert.equal(a.calls(), 1, 'Exiting fullscreen must not cause auto re-entry on the next tap');
  a.deny();
  assert.equal(await s.requestMobileFullscreen(), 'denied', 'Rejection is a result, never an unhandled error');
  let prompts = 0;
  const event = new Event('beforeinstallprompt', { cancelable: true });
  event.prompt = () => { prompts++; return Promise.resolve(); };
  event.userChoice = Promise.resolve({ outcome: 'dismissed' });
  a.window.dispatchEvent(event);
  assert.equal(prompts, 0, 'Install capture cannot show a prompt before the user asks');
  assert.equal(s.canInstallMobileApp(), true);
  assert.equal(await s.installMobileApp(), 'dismissed');
  assert.equal(await s.installMobileApp(), 'unavailable', 'A consumed prompt cannot be reused');
  assert.equal(prompts, 1);
  cleanup();
  const later = new Event('beforeinstallprompt', { cancelable: true });
  a.window.dispatchEvent(later);
  assert.equal(later.defaultPrevented, false, 'Teardown removes capture listeners');
  assert.equal(s.canInstallMobileApp(), false);

  const iphone = harness({ apple: true });
  assert.equal(await iphone.service.requestMobileFullscreen(), 'unavailable');
  assert.equal(iphone.calls(), 0);
  iphone.navigator.standalone = true;
  assert.equal(await iphone.service.requestMobileFullscreen(), 'already', 'Apple Home Screen is not a browser fullscreen element');
  assert.equal(iphone.service.isFullscreen(), false);
  for (const options of [{ mobile: false }, { preview: true }]) {
    const h = harness(options);
    h.service.setupMobileFullscreen();
    assert.equal(await h.service.requestMobileFullscreen(), 'unavailable');
    assert.equal(h.calls(), 0, 'Desktop and Admin preview cannot request fullscreen');
  }
  const embeddedFrame = harness(); embeddedFrame.window.top = {};
  assert.equal(await embeddedFrame.service.requestMobileFullscreen(), 'unavailable');
  const throwing = harness(); throwing.document.documentElement.requestFullscreen = () => { throw Error('Blocked'); };
  assert.equal(await throwing.service.requestMobileFullscreen(), 'denied');
  const standalone = harness(); standalone.window.matchMedia('(display-mode: fullscreen)').matches = true;
  assert.equal(await standalone.service.requestMobileFullscreen(), 'already');

  const h = harness(), viewport = load('apps/game/src/services/mobileViewport.ts', { window: h.window, document: h.document }, { './mobileFullscreen': h.service });
  // The actual usable parent has already removed the notch and gesture safe areas.
  let box = { clientWidth: 750, clientHeight: 350 };
  h.document.getElementById = () => box;
  assert.equal(viewport.getResponsiveGameDimensions().width, Math.round(1080 * 750 / 350));
  h.window.visualViewport = { width: 844, height: 300, scale: 1, offsetLeft: 0, offsetTop: 12 };
  viewport.syncMobileViewport();
  assert.equal(h.styles.get('--game-viewport-height'), '300px');
  assert.equal(h.styles.get('--game-viewport-top'), '12px');
  h.modes.get('(display-mode: standalone)').matches=true;viewport.syncMobileViewport();assert(h.classes.has('game-pwa-landscape'));h.window.innerWidth=390;h.window.innerHeight=844;viewport.syncMobileViewport();assert(!h.classes.has('game-pwa-landscape'));h.window.innerWidth=844;h.window.innerHeight=390;
  h.window.visualViewport.scale = 2; viewport.syncMobileViewport();
  assert.equal(h.styles.get('--game-viewport-height'), '390px', 'Pinch zoom must not resize the game into a smaller logical world');
  box = { clientWidth: 390, clientHeight: 750 };
  h.service.setMobileHelpOpen(true);
  assert.equal(viewport.getResponsiveGameDimensions().width, 1080);
  assert.ok(viewport.getResponsiveGameDimensions().height > 1080, 'Help remains readable in portrait');
  h.service.setMobileHelpOpen(false);
  assert.equal(viewport.getResponsiveGameDimensions().height, 1080, 'Gameplay restores its landscape layout');

  let paused = false, resumes = 0;
  const owner = { input: { enabled: true, keyboard: { enabled: false } } };
  const gameEvents = new EventEmitter();
  class Scene {
    constructor() {
      this.scene = { get: () => owner, isActive: () => !paused, pause: () => { paused = true; },
        isPaused: () => paused, resume: () => { paused = false; resumes++; }, bringToTop() {}, stop() {} };
      this.scale = new EventEmitter(); this.input = { keyboard: new EventEmitter() };
      this.events = gameEvents; this.sys = { isActive: () => true };
    }
  }
  const { MobileDisplayHelpScene } = load('apps/game/src/scenes/MobileDisplayHelpScene.ts', { window: h.window }, {
    phaser: { Scene }, '../ui/gameplayArt': {}, '../ui/artFallback': {}, '../services/audio': { soundService: { playPop() {} } },
    '../services/preferences': {}, '../services/mobileFullscreen': h.service,
  });
  const help = new MobileDisplayHelpScene(); help.init({ owner: 'PauseControlsScene' }); help.draw = () => {};
  help.create();
  assert.equal(paused, true); assert.equal(owner.input.enabled, false);
  gameEvents.emit('shutdown');
  assert.equal(resumes, 1, 'Only the scene that help paused gets resumed');
  assert.equal(owner.input.enabled, true); assert.equal(owner.input.keyboard.enabled, false, 'Preserve original input flags');
  assert.equal(h.service.isMobileHelpOpen(), false);
  console.log('PASS: gesture-only fullscreen, denied/unsupported fallback, install opt-in, standalone, preview isolation, viewport and help resume lifecycle.');
})().catch(error => { console.error(error); process.exitCode = 1; });
