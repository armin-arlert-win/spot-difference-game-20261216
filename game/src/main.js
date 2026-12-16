// Senja Kembar — main: state machine, game loop and wiring.
// One clear job: own the state, run the clock, and connect input to render.
import { PANEL_W, PANEL_H, LEVELS, FIND_POINTS, COMBO_CAP, MISS_PENALTY_SEC, TIME_BONUS_PER_SEC, HINTS_PER_LEVEL, clamp } from './config.js';
import { SCENES, paintPanel, diffAt } from './scenes.js';
import { panelAt, canvasPoint, keyAction } from './input.js';
import { drawFrame } from './render.js';
import { shotFromUrl, applyShot } from './shots.js';
import { unlockAudio, toggleMute, soundFind, soundMiss, soundHint, soundWin, soundTick, soundClick } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

// Offscreen panel canvases: each scene side is painted once per level,
// markers and effects are drawn on top every frame.
const panelA = document.createElement('canvas');
const panelB = document.createElement('canvas');
panelA.width = PANEL_W;
panelA.height = PANEL_H;
panelB.width = PANEL_W;
panelB.height = PANEL_H;

const state = {
  screen: 'start',
  levelIndex: 0,
  scene: SCENES[0],
  found: new Set(),
  score: 0,
  streak: 0,
  hintsLeft: HINTS_PER_LEVEL,
  timeLimit: LEVELS[0].time,
  timeLeft: LEVELS[0].time,
  muted: false,
  magnifier: false,
  mouse: null,
  hintPulse: null,
  popups: [],
  misses: [],
  levelBonus: 0,
  levelStars: 0,
  totalStars: 0,
  totalTimeLeft: 0,
  frozen: false,
  panels: { a: panelA, b: panelB },
  lastTickSecond: -1,
};

function repaintPanels() {
  paintPanel(panelA.getContext('2d'), state.scene, 'A');
  paintPanel(panelB.getContext('2d'), state.scene, 'B');
}

function startLevel(index) {
  state.levelIndex = index;
  state.scene = SCENES[index];
  state.found = new Set();
  state.streak = 0;
  state.hintsLeft = HINTS_PER_LEVEL;
  state.timeLimit = LEVELS[index].time;
  state.timeLeft = LEVELS[index].time;
  state.hintPulse = null;
  state.popups = [];
  state.misses = [];
  state.lastTickSecond = -1;
  state.screen = 'playing';
  repaintPanels();
}

function startGame() {
  state.score = 0;
  state.totalStars = 0;
  state.totalTimeLeft = 0;
  startLevel(0);
}

function starsFor(timeLeft, timeLimit) {
  if (timeLeft >= timeLimit * 0.6) return 3;
  if (timeLeft >= timeLimit * 0.3) return 2;
  return 1;
}

function levelCleared() {
  const bonus = Math.round(state.timeLeft) * TIME_BONUS_PER_SEC;
  state.levelBonus = bonus;
  state.score += bonus;
  state.levelStars = starsFor(state.timeLeft, state.timeLimit);
  state.totalStars += state.levelStars;
  state.totalTimeLeft += state.timeLeft;
  state.screen = 'levelclear';
  soundWin();
}

function nextLevel() {
  if (state.levelIndex + 1 < SCENES.length) startLevel(state.levelIndex + 1);
  else state.screen = 'win';
}

function useHint() {
  if (state.screen !== 'playing' || state.hintsLeft <= 0) return;
  const remaining = state.scene.diffs.filter((d) => !state.found.has(d.id));
  if (remaining.length === 0) return;
  const pick = remaining[Math.floor(Math.random() * remaining.length)];
  state.hintsLeft -= 1;
  state.hintPulse = { diff: pick, until: performance.now() + 2600 };
  soundHint();
}

function onFind(d, side, x, y) {
  state.found.add(d.id);
  state.streak += 1;
  const mult = Math.min(COMBO_CAP, 1 + (state.streak - 1) * 0.25);
  const pts = Math.round(FIND_POINTS * mult);
  state.score += pts;
  state.popups.push({ side, x, y: y - d.r - 6, text: `+${pts}`, until: performance.now() + 900 });
  soundFind();
  if (state.found.size === state.scene.diffs.length) levelCleared();
}

function onMiss(side, x, y) {
  state.streak = 0;
  state.timeLeft = Math.max(0, state.timeLeft - MISS_PENALTY_SEC);
  state.misses.push({ side, x, y, until: performance.now() + 600 });
  soundMiss();
}

function handleClick(px, py) {
  unlockAudio();
  if (state.screen === 'start') { soundClick(); startGame(); return; }
  if (state.screen === 'paused') { state.screen = 'playing'; soundClick(); return; }
  if (state.screen === 'levelclear') { soundClick(); nextLevel(); return; }
  if (state.screen === 'win' || state.screen === 'gameover') { soundClick(); startGame(); return; }
  if (state.screen !== 'playing') return;
  const hit = panelAt(px, py);
  if (!hit) return;
  const d = diffAt(state.scene, hit.x, hit.y);
  if (d && !state.found.has(d.id)) onFind(d, hit.side, hit.x, hit.y);
  else if (!d) onMiss(hit.side, hit.x, hit.y);
  // Clicking an already-found difference does nothing: no penalty for re-taps.
}

canvas.addEventListener('pointerdown', (evt) => {
  const p = canvasPoint(evt, canvas);
  state.mouse = p;
  handleClick(p.x, p.y);
});
canvas.addEventListener('pointermove', (evt) => {
  state.mouse = canvasPoint(evt, canvas);
});
canvas.addEventListener('pointerleave', () => {
  state.mouse = null;
});
canvas.addEventListener('contextmenu', (evt) => evt.preventDefault());

window.addEventListener('keydown', (evt) => {
  if (evt.key === 'Enter' && state.screen === 'start') { unlockAudio(); startGame(); return; }
  const action = keyAction(evt.key);
  if (!action) return;
  if (action === 'hint') useHint();
  else if (action === 'magnifier') { state.magnifier = !state.magnifier; soundClick(); }
  else if (action === 'pause') {
    if (state.screen === 'playing') { state.screen = 'paused'; soundClick(); }
    else if (state.screen === 'paused') { state.screen = 'playing'; soundClick(); }
  } else if (action === 'mute') { state.muted = toggleMute(); }
  else if (action === 'next' && state.screen === 'levelclear') nextLevel();
  else if (action === 'restart' && (state.screen === 'win' || state.screen === 'gameover')) startGame();
});

// ---------- loop ----------
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  if (state.screen === 'playing' && !state.frozen) {
    state.timeLeft -= dt;
    const sec = Math.ceil(state.timeLeft);
    if (state.timeLeft <= 10 && sec !== state.lastTickSecond && state.timeLeft > 0) {
      state.lastTickSecond = sec;
      soundTick();
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      state.screen = 'gameover';
      soundMiss();
    }
  }
  // Expire transient effects.
  state.popups = state.popups.filter((p) => now < p.until);
  state.misses = state.misses.filter((m) => now < m.until);
  if (state.hintPulse && now > state.hintPulse.until) state.hintPulse = null;
  drawFrame(ctx, state, state.panels, now);
  requestAnimationFrame(frame);
}

// ---------- boot ----------
repaintPanels();
// Handle for play-testing from the console: window.__senja.found, .score, .screen.
window.__senja = state;
const shot = shotFromUrl();
if (shot) {
  applyShot(state, shot);
  repaintPanels();
}
requestAnimationFrame(frame);
