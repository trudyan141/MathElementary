import type Phaser from 'phaser';

/** Keep the last Canvas frame visible while start/restart loads the next scene.
 * Installed per game, leaving launch/pause/resume overlays and loader errors intact.
 * Copy once per handoff, never read back pixels or copy on every gameplay frame.
 */
export function installSceneHandoff(game: Phaser.Game): void {
  const canvas = game.canvas;
  const context = canvas.getContext('2d');
  if (!context) return;
  let held: HTMLCanvasElement | undefined;
  let target: Phaser.Scene | undefined;
  let pointerEnabled = true;
  let epoch = 0, started = 0;
  let ready: (() => void) | undefined;
  let firstRender: (() => void) | undefined;
  let keyboardEnabled: boolean | undefined;

  const release = () => {
    const locked = !!held || !!firstRender;
    if (ready) target?.events.off('create', ready);
    target?.events.off('destroy', release);
    game.events.off('prerender', beforeRender);
    if (firstRender) game.events.off('postrender', firstRender);
    firstRender = undefined; ready = undefined; target = undefined;
    if (!locked) return;
    if (held) held.width = held.height = 0;
    held = undefined;
    game.input.enabled = pointerEnabled;
    if (game.input.keyboard && keyboardEnabled !== undefined) {
      game.input.keyboard.enabled = keyboardEnabled;
    }
  };

  const beforeRender = () => {
    if (!held) return;
    held.width = held.height = 0; held = undefined;
    const currentEpoch = epoch, key = target?.sys?.settings.key;
    firstRender = () => {
      if (epoch !== currentEpoch) return;
      game.input.enabled = pointerEnabled;
      if (game.input.keyboard && keyboardEnabled !== undefined) game.input.keyboard.enabled = keyboardEnabled;
      target?.events.off('destroy', release); target = undefined; firstRender = undefined;
      game.events.emit('scenehandoffready', { key, durationMs: performance.now() - started });
    };
    game.events.once('postrender', firstRender);
  };

  const hold = (destination: Phaser.Scene) => {
    epoch++; game.events.off('prerender', beforeRender);
    if (firstRender) { game.events.off('postrender', firstRender); firstRender = undefined;
      game.input.enabled = pointerEnabled; if (game.input.keyboard && keyboardEnabled !== undefined) game.input.keyboard.enabled = keyboardEnabled; }
    started = performance.now(); game.events.emit('scenehandoff', { key: destination.sys?.settings.key, started });
    // A create() may redirect to another scene: retain the same frame and transfer
    // readiness to that destination instead of releasing it for the redirector.
    if (ready) target?.events.off('create', ready);
    target?.events.off('destroy', release);
    if (!held) {
      held = document.createElement('canvas');
      held.width = canvas.width;
      held.height = canvas.height;
      const copy = held.getContext('2d');
      if (!copy) { held = undefined; return; }
      copy.drawImage(canvas, 0, 0);
      pointerEnabled = game.input.enabled;
      keyboardEnabled = game.input.keyboard?.enabled;
      game.input.enabled = false;
      if (game.input.keyboard) game.input.keyboard.enabled = false;
    }
    target = destination;
    // CREATE follows synchronous UI construction, including missing-art retry UI.
    ready = () => { game.events.once('prerender', beforeRender); };
    destination.events.once('create', ready);
    destination.events.once('destroy', release);
  };

  const restoreMethods: (() => void)[] = [];
  for (const scene of game.scene.scenes) {
    const plugin = scene.scene;
    const start = plugin.start;
    const restart = plugin.restart;
    plugin.start = function (key, data) {
      const destination = key === undefined ? scene : this.manager.getScene(key);
      if (destination) hold(destination);
      return start.call(this, key, data);
    };
    plugin.restart = function (data) {
      hold(scene);
      return restart.call(this, data);
    };
    restoreMethods.push(() => { plugin.start = start; plugin.restart = restart; });
  }

  const render = () => {
    if (!held) return;
    context.save();
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.globalAlpha = 1;
    context.globalCompositeOperation = 'source-over';
    context.drawImage(held, 0, 0, canvas.width, canvas.height);
    context.restore();
  };
  game.events.on('postrender', render);
  game.events.once('destroy', () => {
    release();
    game.events.off('postrender', render);
    restoreMethods.forEach(restore => restore());
  });
}
