const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { EventEmitter } = require('node:events');
const ts = require('../apps/game/node_modules/typescript');
const moduleStub = { exports: {} };
const source = ts.transpileModule(fs.readFileSync('apps/game/src/services/sceneHandoff.ts', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;
let copies = 0, paints = 0;
const buffers = [];
const context = { save() {}, restore() {}, setTransform() {}, drawImage() { paints++; } };
const body = { appendChild(node) { node.parentNode = this; }, removeChild(node) { node.parentNode = undefined; } };
const document = { body, addEventListener() {}, removeEventListener() {}, createElement() {
  const buffer = { width: 0, height: 0, style: {}, setAttribute() {}, remove() { this.parentNode = undefined; }, getContext: () => ({ drawImage() { copies++; } }) };
  buffers.push(buffer); return buffer;
} };
const window = { addEventListener() {}, removeEventListener() {} };
vm.runInNewContext(source, { module: moduleStub, exports: moduleStub.exports, document, window, performance, setTimeout: callback=>{const id=++nextTimer;deadlineTimers.set(id,callback);return id;},clearTimeout:id=>deadlineTimers.delete(id) });
const deadlineTimers = new Map(); let nextTimer = 0;
const queue = [];
const game = {
  canvas: { width: 1920, height: 1080, getContext: () => context, getBoundingClientRect: () => ({left:0,top:0,width:1920,height:1080}) },
  renderer: { config: { clearBeforeRender: true } },
  scale: new EventEmitter(),
  input: { enabled: true, keyboard: { enabled: false } },
  events: new EventEmitter(),
  scene: { scenes: [], getScene(key) { return this.scenes.find(s => s.key === key); } },
};
for (const key of ['map', 'closet', 'retry']) {
  const scene = { key, events: new EventEmitter() };
  scene.scene = {
    manager: game.scene,
    start(key = scene.key, data) { queue.push({ key, data }); return this; },
    restart(data) { queue.push({ key: scene.key, data }); return this; },
    launch(key) { queue.push({ overlay: key }); return this; },
  };
  game.scene.scenes.push(scene);
}
const [map, closet, retry] = game.scene.scenes;
const originalStart = map.scene.start;
moduleStub.exports.installSceneHandoff(game);
const data = { chosenAvatarId: 'chosen-child', view: 'region-level-path' };
assert.equal(map.scene.start('closet', data), map.scene);
assert.equal(queue[0].data, data);
assert.equal(copies, 1);
assert.equal(buffers[0].parentNode, body, 'Show the captured frame above the game canvas during preload');
assert.equal(buffers[0].style.pointerEvents, 'none');
assert.equal(game.input.enabled, false);
map.events.emit('shutdown');
for (let frame = 0; frame < 30; frame++) game.events.emit('postrender');
assert.equal(paints, 0, 'Snapshot is not repainted into the game canvas while waiting');
assert.equal(copies, 1, 'No per-frame snapshot copies');
game.canvas.width = 2560;
game.scale.emit('resize'); game.events.emit('prerender');
assert.equal(paints, 0, 'Resize only repositions the static snapshot layer');
// Loader complete must not release before create has constructed UI.
closet.events.emit('loadcomplete');
assert.equal(game.input.enabled, false);
closet.events.emit('create');
assert.equal(game.input.enabled, false, 'Input waits for first rendered destination frame');
game.events.emit('prerender'); game.events.emit('postrender');
assert.equal(game.input.enabled, true);
assert.equal(game.input.keyboard.enabled, false, 'Restore prior keyboard setting');
assert.equal(buffers[0].parentNode, undefined, 'Remove the snapshot layer after the destination first render');
assert.equal(buffers[0].width, 0, 'Release backing storage after handoff');
const before = paints; game.events.emit('postrender'); assert.equal(paints, before);
// Cached start completes in the same tick without an added loading delay.
closet.scene.start('map'); map.events.emit('create'); game.events.emit('prerender'); game.events.emit('postrender');
assert.equal(game.input.enabled, true);
// Failed assets still create existing retry UI; it must become interactive.
closet.scene.restart(); closet.events.emit('create'); game.events.emit('prerender'); game.events.emit('postrender');
assert.equal(game.input.enabled, true);
// Redirect during create transfers readiness to the final scene.
map.scene.start('closet'); closet.scene.start('retry'); closet.events.emit('create');
assert.equal(game.input.enabled, false);
retry.events.emit('create'); game.events.emit('prerender'); game.events.emit('postrender'); assert.equal(game.input.enabled, true);
// Overlay launch has no snapshot or input side effects.
const copyCount = copies; map.scene.launch('pause');
assert.equal(copies, copyCount); assert.equal(game.input.enabled, true);
map.scene.start('closet');
let recover=[...deadlineTimers.values()].at(-1);document.hidden=true;recover();assert.equal(game.input.enabled,false,'Hidden tab keeps the handoff pending');
document.hidden=false;recover=[...deadlineTimers.values()].at(-1);recover();assert.equal(game.input.enabled,true,'Abnormal handoff eventually releases input');assert.equal(buffers.at(-1).width,0);
map.scene.start('closet');const stale=[...deadlineTimers.values()].at(-1);closet.scene.start('retry');stale();assert.equal(game.input.enabled,false,'Old timeout cannot unlock a newer redirect');
retry.events.emit('create');game.events.emit('postrender');assert.equal(game.input.enabled,true);
map.scene.start('closet'); game.events.emit('destroy');
assert.equal(game.input.enabled, true);
assert.equal(game.events.listenerCount('postrender'), 0);
assert.equal(closet.events.listenerCount('create'), 0);
assert.equal(map.scene.start, originalStart);
console.log('PASS: cold/cached scene handoff, resize, retry, redirect, input settings, overlay isolation and cleanup.');

const harness = require('./check-counting-loop.cjs');
const { WorldMapScene } = harness.load(harness.root + '/apps/game/src/scenes/WorldMapScene.ts');
function view() { return {
  depth: 0, visible: false, alpha: 0,
  setDepth(v) { this.depth = v; return this; },
  setVisible(v) { this.visible = v; return this; },
  setAlpha(v) { this.alpha = v; return this; },
}; }
for (const reducedMotion of [false, true]) {
  const outgoing = view(), incoming = view(); let tween, finished = 0;
  const scene = { input: { enabled: true }, reducedMotion, tweens: { add(config) { tween = config; return {remove(){}}; } }, time:{delayedCall(){return {remove(){}};}} };
  WorldMapScene.prototype.revealMapView.call(scene, outgoing, incoming, () => finished++);
  if (!reducedMotion) {
    assert.equal(outgoing.visible, true); assert.equal(outgoing.alpha, 1);
    assert.equal(incoming.visible, true); assert.ok(incoming.depth > outgoing.depth);
    assert.equal(scene.input.enabled, false);
    assert.equal(tween.targets, incoming, 'Only incoming view fades; outgoing remains opaque');
    tween.onComplete();
  } else assert.equal(tween, undefined);
  assert.equal(incoming.alpha, 1); assert.equal(outgoing.visible, false);
  assert.equal(scene.input.enabled, true); assert.equal(finished, 1);
}
console.log('PASS: map view reveal never fades outgoing to clear; reduced-motion switches immediately.');
