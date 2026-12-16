// Senja Kembar — input: pointer and keyboard.
// One clear job: turn clicks, keys and the magnifier into game actions.
// The game owns the state; this module only translates raw events.
import { PANEL_W, PANEL_H, PANEL_Y, PANEL_X_LEFT, PANEL_X_RIGHT } from './config.js';

// Which panel (if any) a canvas point falls in, and the scene point inside it.
export function panelAt(px, py) {
  if (py < PANEL_Y || py > PANEL_Y + PANEL_H) return null;
  if (px >= PANEL_X_LEFT && px <= PANEL_X_LEFT + PANEL_W) {
    return { side: 'A', x: px - PANEL_X_LEFT, y: py - PANEL_Y };
  }
  if (px >= PANEL_X_RIGHT && px <= PANEL_X_RIGHT + PANEL_W) {
    return { side: 'B', x: px - PANEL_X_RIGHT, y: py - PANEL_Y };
  }
  return null;
}

export function canvasPoint(evt, canvas) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  return {
    x: (evt.clientX - rect.left) * scaleX,
    y: (evt.clientY - rect.top) * scaleY,
  };
}

// Keyboard map, shared by the game and the help text.
export const KEYS = {
  hint: ['h', 'H'],
  magnifier: ['m', 'M'],
  pause: ['p', 'P', 'Escape'],
  mute: ['u', 'U'],
  next: ['n', 'N'],
  restart: ['r', 'R'],
};

export function keyAction(key) {
  if (KEYS.hint.includes(key)) return 'hint';
  if (KEYS.magnifier.includes(key)) return 'magnifier';
  if (KEYS.pause.includes(key)) return 'pause';
  if (KEYS.mute.includes(key)) return 'mute';
  if (KEYS.next.includes(key)) return 'next';
  if (KEYS.restart.includes(key)) return 'restart';
  return null;
}
