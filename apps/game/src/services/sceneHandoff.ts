import type Phaser from 'phaser';

/** Keep the outgoing game frame above Phaser while the next scene preloads. */
export function installSceneHandoff(game: Phaser.Game): void {
  const canvas = game.canvas;
  const context = canvas.getContext('2d');
  if (!context || typeof document === 'undefined') return;

  let held: HTMLCanvasElement | undefined;
  let target: Phaser.Scene | undefined;
  let pointerEnabled = true;
  let epoch = 0, started = 0;
  let ready: (() => void) | undefined;
  let firstRender: (() => void) | undefined;
  let deadline: ReturnType<typeof setTimeout> | undefined;
  let keyboardEnabled: boolean | undefined;

  const restoreInput = () => {
    // Back may start a handoff on touchstart. Phaser ignores touchend/cancel while
    // InputManager is disabled, leaving the sole mobile pointer active forever.
    // Discard the outgoing gesture before accepting touches on the new scene.
    for (const pointer of game.input.pointers) pointer.reset();
    game.input.enabled = pointerEnabled;
    if (game.input.keyboard && keyboardEnabled !== undefined) game.input.keyboard.enabled = keyboardEnabled;
  };

  const positionSnapshot = () => {
    if (!held) return;
    const rect = canvas.getBoundingClientRect();
    held.style.left = `${rect.left}px`;
    held.style.top = `${rect.top}px`;
    held.style.width = `${rect.width}px`;
    held.style.height = `${rect.height}px`;
  };

  const release = () => {
    if (deadline !== undefined) clearTimeout(deadline); deadline = undefined;
    const locked = !!held || !!firstRender;
    if (ready) target?.events.off('create', ready);
    target?.events.off('destroy', release);
    if (firstRender) game.events.off('postrender', firstRender);
    if (!locked) return;
    held?.remove();
    if (held) held.width = held.height = 0;
    held = undefined; firstRender = undefined; ready = undefined; target = undefined;
    restoreInput();
  };

  const onResize = () => positionSnapshot();
  game.scale.on('resize', onResize);
  window.addEventListener('resize', onResize);
  window.addEventListener('orientationchange', onResize);
  document.addEventListener('fullscreenchange', onResize);
  document.addEventListener('webkitfullscreenchange', onResize);

  const hold = (destination: Phaser.Scene) => {
    epoch++;
    if (deadline !== undefined) clearTimeout(deadline);
    const deadlineEpoch = epoch;
    const recover = () => {
      if (epoch !== deadlineEpoch) return;
      if (document.hidden || destination.sys?.isPaused?.() || destination.sys?.isSleeping?.()) {
        deadline = setTimeout(recover, 40000); return;
      }
      const key = target?.sys?.settings.key;
      release();
      game.events.emit('scenehandofftimeout', { key, durationMs: performance.now() - started });
    };
    // Longer than the bounded loader retry; never leave pointer input locked forever.
    deadline = setTimeout(recover, 40000);
    if (firstRender) game.events.off('postrender', firstRender);
    firstRender = undefined;
    started = performance.now();
    game.events.emit('scenehandoff', { key: destination.sys?.settings.key, started });
    // A create() may redirect to another scene: transfer the same snapshot and readiness.
    if (ready) target?.events.off('create', ready);
    target?.events.off('destroy', release);
    if (!held) {
      held = document.createElement('canvas');
      held.width = canvas.width; held.height = canvas.height;
      const copy = held.getContext('2d');
      if (!copy) { held = undefined; return; }
      copy.drawImage(canvas, 0, 0);
      held.setAttribute('aria-hidden', 'true');
      Object.assign(held.style, {
        position: 'fixed', zIndex: '1000', pointerEvents: 'none',
        margin: '0', padding: '0', border: '0', borderRadius: '0',
        objectFit: 'fill',
      });
      document.body.appendChild(held);
      positionSnapshot();
      pointerEnabled = game.input.enabled;
      keyboardEnabled = game.input.keyboard?.enabled;
    }
    game.input.enabled = false;
    if (game.input.keyboard) game.input.keyboard.enabled = false;
    target = destination;
    ready = () => {
      const currentEpoch = epoch, key = target?.sys?.settings.key;
      firstRender = () => {
        if (epoch !== currentEpoch) return;
        if (deadline !== undefined) clearTimeout(deadline); deadline = undefined;
        held?.remove();
        if (held) held.width = held.height = 0;
        held = undefined;
        restoreInput();
        target?.events.off('destroy', release); target = undefined; firstRender = undefined;
        game.events.emit('scenehandoffready', { key, durationMs: performance.now() - started });
      };
      game.events.once('postrender', firstRender);
    };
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

  game.events.once('destroy', () => {
    release(); game.scale.off('resize', onResize); window.removeEventListener('resize', onResize);
    window.removeEventListener('orientationchange', onResize);
    document.removeEventListener('fullscreenchange', onResize);
    document.removeEventListener('webkitfullscreenchange', onResize);
    restoreMethods.forEach(restore => restore());
  });
}
