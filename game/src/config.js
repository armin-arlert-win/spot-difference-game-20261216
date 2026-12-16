// Senja Kembar — configuration: layout, timings, scoring and palette.
// One clear job: every number the rest of the game agrees on lives here.
export const CANVAS_W = 1280;
export const CANVAS_H = 720;

// Two side-by-side picture panels.
export const PANEL_W = 604;
export const PANEL_H = 420;
export const PANEL_Y = 84;
export const PANEL_GAP = 24;
export const PANEL_X_LEFT = 24;
export const PANEL_X_RIGHT = PANEL_X_LEFT + PANEL_W + PANEL_GAP;

// Header and HUD strips.
export const HEADER_H = 72;
export const HUD_Y = 524;
export const HUD_H = 76;
export const FOOTER_Y = 616;

// Click tolerance around a difference centre, in scene pixels.
export const HIT_RADIUS = 36;
// Seconds lost on a wrong click.
export const MISS_PENALTY_SEC = 5;
// Hints per level.
export const HINTS_PER_LEVEL = 3;
// Points per find, multiplied by the combo (1 + streak * 0.25, capped at 2x).
export const FIND_POINTS = 100;
export const COMBO_CAP = 2;
// Time bonus at level clear: seconds left * this.
export const TIME_BONUS_PER_SEC = 5;

// Level list: id, display name, time limit, difficulty label.
export const LEVELS = [
  { id: 'station', name: 'Stasiun Senja', time: 150, tag: 'Mudah · 7 perbedaan' },
  { id: 'garden', name: 'Taman Bunga Senja', time: 150, tag: 'Sedang · 10 perbedaan' },
  { id: 'observatory', name: 'Observatorium Senja', time: 120, tag: 'Sulit · 12 perbedaan' },
];

// Palette: dusk tones shared by every scene so the three panels feel like one game.
export const PALETTE = {
  ink: '#241a33',
  paper: '#fff6e8',
  gold: '#ffc53d',
  goldDeep: '#e89b0c',
  coral: '#ff7a59',
  teal: '#2ec4b6',
  plum: '#7b2fbe',
  cream: '#ffe9c9',
  panelEdge: '#3a2b52',
};

export function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

// Deterministic pseudo-random from a seed, so a shot query always paints the same sky.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
