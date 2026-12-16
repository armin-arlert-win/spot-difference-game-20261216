// Senja Kembar — sound: tiny WebAudio synth, no audio files.
// Every effect is a short oscillator envelope so the game loads nothing over the network.
let ctx = null;
let muted = false;

function audioCtx() {
  if (ctx) return ctx;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  } catch {
    return null;
  }
  return ctx;
}

function tone(freq, dur, type, gain, when = 0, slideTo = null) {
  if (muted) return;
  const ac = audioCtx();
  if (!ac) return;
  try {
    const t0 = ac.currentTime + when;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g).connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  } catch {
    // Sound is garnish; a blocked context must never break the game.
  }
}

export function unlockAudio() {
  const ac = audioCtx();
  if (ac && ac.state === 'suspended') ac.resume().catch(() => {});
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

export function isMuted() {
  return muted;
}

// A bright two-note chime when a difference is found.
export function soundFind() {
  tone(880, 0.14, 'sine', 0.16);
  tone(1318.5, 0.22, 'sine', 0.14, 0.07);
}

// A low buzz when the click lands on nothing.
export function soundMiss() {
  tone(160, 0.18, 'sawtooth', 0.08, 0, 90);
}

// A soft shimmer when a hint fires.
export function soundHint() {
  tone(1568, 0.1, 'sine', 0.07);
  tone(2093, 0.16, 'sine', 0.06, 0.08);
}

// A rising arpeggio when a level is cleared.
export function soundWin() {
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.25, 'triangle', 0.14, i * 0.09));
}

// A short tick when the timer drops under ten seconds.
export function soundTick() {
  tone(1200, 0.05, 'square', 0.04);
}

// A gentle click for buttons.
export function soundClick() {
  tone(660, 0.06, 'sine', 0.08);
}
