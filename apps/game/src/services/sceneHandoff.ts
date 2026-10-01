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
  let keyboardEnabled: boolean | undefined;

  const release = () => {
    target?.events.off('create', release);
    target?.events.off('destroy', release);
    target = undefined;
    if (!held) return;
    held.width = held.height = 0;
    held = undefined;
    game.input.enabled = pointerEnabled;
    if (game.input.keyboard && keyboardEnabled !== undefined) {
      game.input.keyboard.enabled = keyboardEnabled;
    }
  };

  const hold = (destination: Phaser.Scene) => {
    // A create() may redirect to another scene: retain the same frame and transfer
    // readiness to that destination instead of releasing it for the redirector.
    target?.events.off('create', release);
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
    destination.events.once('create', release);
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
