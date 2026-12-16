// Senja Kembar — scene registry: the three dusk scenes in play order.
// One clear job: know the scenes, find one by id, and paint a panel.
import { station } from './scenes/station.js';
import { garden } from './scenes/garden.js';
import { observatory } from './scenes/observatory.js';

export const SCENES = [station, garden, observatory];

export function getScene(id) {
  return SCENES.find((s) => s.id === id) || SCENES[0];
}

// Paint one panel of a scene into ctx (already sized PANEL_W x PANEL_H).
export function paintPanel(ctx, scene, side) {
  ctx.save();
  ctx.clearRect(0, 0, 604, 420);
  scene.paint(ctx, side);
  ctx.restore();
}

// The difference under a scene point, if any, within the hit radius.
export function diffAt(scene, x, y) {
  let best = null;
  let bestD = Infinity;
  for (const d of scene.diffs) {
    const dx = x - d.x;
    const dy = y - d.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist <= d.r + 10 && dist < bestD) {
      best = d;
      bestD = dist;
    }
  }
  return best;
}
