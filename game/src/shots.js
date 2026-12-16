// Senja Kembar — shots: deterministic states for the maker's screenshots.
// One clear job: turn ?shot=start|play|play2|end into a frozen game state
// so screenshots/ shows the game at its best, every time.
//   ?shot=start  — title screen with both panels as a teaser
//   ?shot=play   — level 1 mid-hunt: 3 found (gold rings), 4 still hidden
//   ?shot=play2  — level 2 mid-hunt: 4 found, 6 still hidden
//   ?shot=end    — win screen with three stars
// The timer never runs in a shot, so the frame is stable for capture.
import { SCENES } from './scenes.js';

export function shotFromUrl() {
  try {
    const q = new URLSearchParams(window.location.search);
    return q.get('shot');
  } catch {
    return null;
  }
}

// Apply a shot preset to a fresh state object. Returns true when a shot applied.
export function applyShot(state, shot) {
  if (!shot) return false;
  state.frozen = true;
  if (shot === 'start') {
    state.screen = 'start';
    state.levelIndex = 0;
    state.scene = SCENES[0];
    return true;
  }
  if (shot === 'play') {
    state.screen = 'playing';
    state.levelIndex = 0;
    state.scene = SCENES[0];
    state.timeLimit = 150;
    state.timeLeft = 98;
    state.score = 350;
    state.streak = 3;
    state.hintsLeft = 2;
    markFound(state, SCENES[0].diffs.slice(0, 3));
    return true;
  }
  if (shot === 'play2') {
    state.screen = 'playing';
    state.levelIndex = 1;
    state.scene = SCENES[1];
    state.timeLimit = 150;
    state.timeLeft = 121;
    state.score = 940;
    state.streak = 2;
    state.hintsLeft = 1;
    markFound(state, SCENES[1].diffs.slice(0, 4));
    return true;
  }
  if (shot === 'end') {
    state.screen = 'win';
    state.levelIndex = 2;
    state.scene = SCENES[2];
    state.score = 2840;
    state.totalStars = 3;
    state.totalTimeLeft = 87;
    markFound(state, SCENES[2].diffs);
    return true;
  }
  return false;
}

function markFound(state, diffs) {
  for (const d of diffs) state.found.add(d.id);
}
