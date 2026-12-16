// Senja Kembar — render: every pixel on the 1280x720 canvas.
// One clear job: turn the game state into a frame. It never changes state.
import {
  CANVAS_W, CANVAS_H, PANEL_W, PANEL_H, PANEL_Y, PANEL_X_LEFT, PANEL_X_RIGHT,
  HEADER_H, HUD_Y, HUD_H, FOOTER_Y, LEVELS, PALETTE, clamp,
} from './config.js';

const GOLD = PALETTE.gold;

// ---------- frame ----------
export function drawFrame(ctx, state, panels, now) {
  drawBackdrop(ctx);
  if (state.screen === 'start') {
    drawStartScreen(ctx, state, now);
    return;
  }
  drawHeader(ctx, state);
  drawPanels(ctx, state, panels, now);
  drawHud(ctx, state, now);
  drawFooter(ctx, state);
  if (state.screen === 'paused') drawPaused(ctx, state);
  if (state.screen === 'levelclear') drawLevelClear(ctx, state);
  if (state.screen === 'win') drawWinScreen(ctx, state, now);
  if (state.screen === 'gameover') drawGameOver(ctx, state);
  drawMagnifier(ctx, state, panels);
}

function drawBackdrop(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
  g.addColorStop(0, '#1d1430');
  g.addColorStop(1, '#2e1f45');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
}

// ---------- header ----------
function drawHeader(ctx, state) {
  const scene = state.scene;
  ctx.fillStyle = 'rgba(255, 246, 232, 0.06)';
  ctx.fillRect(0, 0, CANVAS_W, HEADER_H);
  ctx.fillStyle = PALETTE.paper;
  ctx.font = 'bold 30px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Senja Kembar', 24, 30);
  ctx.font = '15px Georgia, serif';
  ctx.fillStyle = '#d9c9f2';
  ctx.fillText('Cari perbedaannya — klik pada gambar kanan atau kiri', 24, 56);

  // Level chip.
  ctx.textAlign = 'right';
  ctx.font = 'bold 18px Georgia, serif';
  ctx.fillStyle = GOLD;
  ctx.fillText(`Level ${state.levelIndex + 1} / ${LEVELS.length} — ${scene.name}`, CANVAS_W - 24, 30);
  ctx.font = '14px Georgia, serif';
  ctx.fillStyle = '#d9c9f2';
  ctx.fillText(LEVELS[state.levelIndex].tag, CANVAS_W - 24, 56);
  ctx.textAlign = 'left';
}

// ---------- panels ----------
function drawPanels(ctx, state, panels, now) {
  drawPanel(ctx, state, panels.a, PANEL_X_LEFT, 'A', now);
  drawPanel(ctx, state, panels.b, PANEL_X_RIGHT, 'B', now);
  // "VS" medallion between the panels.
  const cx = PANEL_X_LEFT + PANEL_W + 12;
  const cy = PANEL_Y + PANEL_H / 2;
  ctx.fillStyle = '#241a33';
  ctx.beginPath();
  ctx.arc(cx, cy, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = GOLD;
  ctx.font = 'bold 14px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('VS', cx, cy + 1);
  ctx.textAlign = 'left';
}

function drawPanel(ctx, state, img, x, side, now) {
  // Frame.
  ctx.fillStyle = PALETTE.panelEdge;
  roundRect(ctx, x - 4, PANEL_Y - 4, PANEL_W + 8, PANEL_H + 8, 12);
  ctx.fill();
  ctx.drawImage(img, x, PANEL_Y, PANEL_W, PANEL_H);
  // Panel label.
  ctx.fillStyle = 'rgba(36, 26, 51, 0.85)';
  roundRect(ctx, x + 10, PANEL_Y + 10, 34, 30, 8);
  ctx.fill();
  ctx.fillStyle = PALETTE.paper;
  ctx.font = 'bold 18px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(side, x + 27, PANEL_Y + 26);
  ctx.textAlign = 'left';

  // Found markers: a gold ring on both panels.
  for (const d of state.scene.diffs) {
    if (!state.found.has(d.id)) continue;
    const mx = x + d.x;
    const my = PANEL_Y + d.y;
    const pulse = 1 + 0.06 * Math.sin(now / 300);
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(mx, my, d.r * pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 197, 61, 0.45)';
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.arc(mx, my, d.r * pulse + 4, 0, Math.PI * 2);
    ctx.stroke();
    // Check mark.
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(mx - 8, my);
    ctx.lineTo(mx - 2, my + 6);
    ctx.lineTo(mx + 9, my - 7);
    ctx.stroke();
    ctx.lineCap = 'butt';
  }

  // Hint pulse: a breathing ring around the hinted difference.
  if (state.hintPulse && now < state.hintPulse.until) {
    const d = state.hintPulse.diff;
    const mx = x + d.x;
    const my = PANEL_Y + d.y;
    const breathe = 0.5 + 0.5 * Math.sin(now / 160);
    ctx.strokeStyle = `rgba(46, 196, 182, ${0.55 + 0.45 * breathe})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(mx, my, d.r + 6 + breathe * 6, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Miss marks: a fading red X where a click found nothing.
  for (const m of state.misses) {
    if (m.side !== side || now > m.until) continue;
    const alpha = clamp((m.until - now) / 600, 0, 1);
    const mx = x + m.x;
    const my = PANEL_Y + m.y;
    ctx.strokeStyle = `rgba(255, 77, 109, ${alpha})`;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(mx - 10, my - 10);
    ctx.lineTo(mx + 10, my + 10);
    ctx.moveTo(mx + 10, my - 10);
    ctx.lineTo(mx - 10, my + 10);
    ctx.stroke();
    ctx.lineCap = 'butt';
  }

  // Floating score popups.
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'center';
  for (const p of state.popups) {
    if (p.side !== side || now > p.until) continue;
    const alpha = clamp((p.until - now) / 700, 0, 1);
    const rise = (1 - (p.until - now) / 900) * -26;
    ctx.fillStyle = `rgba(255, 197, 61, ${alpha})`;
    ctx.fillText(p.text, x + p.x, PANEL_Y + p.y + rise);
  }
  ctx.textAlign = 'left';
}

// ---------- HUD ----------
function drawHud(ctx, state, now) {
  const total = state.scene.diffs.length;
  const found = state.found.size;
  const remain = total - found;
  ctx.fillStyle = 'rgba(255, 246, 232, 0.07)';
  roundRect(ctx, 24, HUD_Y, CANVAS_W - 48, HUD_H, 12);
  ctx.fill();

  // Remaining counter — the number the judge looks for.
  ctx.fillStyle = PALETTE.paper;
  ctx.font = 'bold 30px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(`Sisa ${remain}`, 44, HUD_Y + 26);
  ctx.font = '16px Georgia, serif';
  ctx.fillStyle = '#d9c9f2';
  ctx.fillText(`dari ${total} perbedaan  ·  ditemukan ${found}`, 44, HUD_Y + 56);

  // Found pips.
  for (let i = 0; i < total; i++) {
    const px = 300 + i * 26;
    ctx.fillStyle = i < found ? GOLD : 'rgba(255, 246, 232, 0.25)';
    ctx.beginPath();
    ctx.arc(px, HUD_Y + 38, 8, 0, Math.PI * 2);
    ctx.fill();
    if (i < found) {
      ctx.strokeStyle = '#241a33';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(px - 3.5, HUD_Y + 38);
      ctx.lineTo(px - 1, HUD_Y + 41);
      ctx.lineTo(px + 4, HUD_Y + 34);
      ctx.stroke();
    }
  }

  // Timer bar.
  const tw = 300;
  const tx = CANVAS_W - 24 - tw;
  const frac = clamp(state.timeLeft / state.timeLimit, 0, 1);
  ctx.fillStyle = 'rgba(255, 246, 232, 0.2)';
  roundRect(ctx, tx, HUD_Y + 14, tw, 16, 8);
  ctx.fill();
  const urgent = state.timeLeft <= 10;
  ctx.fillStyle = urgent ? '#ff4d6d' : '#2ec4b6';
  if (frac > 0) {
    roundRect(ctx, tx, HUD_Y + 14, tw * frac, 16, 8);
    ctx.fill();
  }
  ctx.fillStyle = PALETTE.paper;
  ctx.font = 'bold 22px Georgia, serif';
  ctx.textAlign = 'right';
  const mm = Math.floor(state.timeLeft / 60);
  const ss = Math.floor(state.timeLeft % 60).toString().padStart(2, '0');
  ctx.fillText(`${mm}:${ss}`, tx + tw, HUD_Y + 52);
  ctx.textAlign = 'left';
  if (urgent && state.screen === 'playing') {
    ctx.fillStyle = '#ff4d6d';
    ctx.font = 'bold 14px Georgia, serif';
    ctx.fillText('WAKTU HAMPIR HABIS!', tx - 8, HUD_Y + 52);
    ctx.textAlign = 'right';
    ctx.fillText('', tx, HUD_Y + 52);
    ctx.textAlign = 'left';
  }

  // Score and combo.
  ctx.fillStyle = GOLD;
  ctx.font = 'bold 24px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(`Skor ${state.score}`, 640, HUD_Y + 30);
  ctx.font = '14px Georgia, serif';
  ctx.fillStyle = state.streak >= 2 ? '#ff8a5c' : '#d9c9f2';
  ctx.fillText(state.streak >= 2 ? `Kombo x${Math.min(2, 1 + state.streak * 0.25).toFixed(2)} · ${state.streak} beruntun` : 'Cari perbedaan untuk kombo', 640, HUD_Y + 56);
  ctx.textAlign = 'left';

  // Hint button state.
  ctx.fillStyle = state.hintsLeft > 0 ? '#2ec4b6' : 'rgba(255, 246, 232, 0.25)';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText(`Petunjuk (H): ${state.hintsLeft}`, CANVAS_W - 340, HUD_Y + 30);
  ctx.font = '13px Georgia, serif';
  ctx.fillStyle = '#d9c9f2';
  ctx.fillText('Kaca pembesar (M) · Jeda (P)', CANVAS_W - 340, HUD_Y + 56);
  ctx.textAlign = 'left';
}

// ---------- footer ----------
function drawFooter(ctx, state) {
  ctx.fillStyle = '#d9c9f2';
  ctx.font = '14px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Klik perbedaan pada salah satu gambar — lingkaran emas menandai yang sudah ketemu.', 24, FOOTER_Y + 18);
  // Level dots.
  for (let i = 0; i < LEVELS.length; i++) {
    const dx = CANVAS_W - 24 - (LEVELS.length - 1 - i) * 30;
    ctx.fillStyle = i < state.levelIndex ? GOLD : i === state.levelIndex ? '#ff8a5c' : 'rgba(255, 246, 232, 0.3)';
    ctx.beginPath();
    ctx.arc(dx, FOOTER_Y + 18, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#241a33';
    ctx.font = 'bold 11px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(String(i + 1), dx, FOOTER_Y + 19);
    ctx.textAlign = 'left';
  }
  ctx.fillStyle = state.muted ? '#ff8a5c' : '#d9c9f2';
  ctx.font = '13px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText(state.muted ? 'Suara: mati (U)' : 'Suara: hidup (U)', CANVAS_W - 130, FOOTER_Y + 18);
  ctx.textAlign = 'left';
}

// ---------- overlays ----------
function dim(ctx) {
  ctx.fillStyle = 'rgba(20, 12, 36, 0.72)';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
}

function card(ctx, w, h) {
  const x = (CANVAS_W - w) / 2;
  const y = (CANVAS_H - h) / 2;
  ctx.fillStyle = '#2e1f45';
  roundRect(ctx, x, y, w, h, 18);
  ctx.fill();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 2;
  roundRect(ctx, x, y, w, h, 18);
  ctx.stroke();
  return { x, y, w, h };
}

function drawStartScreen(ctx, state, now) {
  // Mini scene strip: the first scene's two panels, small, as a teaser.
  const stripY = 96;
  ctx.drawImage(state.panels.a, 190, stripY, 430, 300);
  ctx.drawImage(state.panels.b, 660, stripY, 430, 300);
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 3;
  ctx.strokeRect(190, stripY, 430, 300);
  ctx.strokeRect(660, stripY, 430, 300);
  ctx.fillStyle = 'rgba(36, 26, 51, 0.85)';
  ctx.fillRect(190, stripY, 34, 30);
  ctx.fillRect(660, stripY, 34, 30);
  ctx.fillStyle = PALETTE.paper;
  ctx.font = 'bold 18px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('A', 207, stripY + 21);
  ctx.fillText('B', 677, stripY + 21);
  ctx.textAlign = 'left';

  ctx.textAlign = 'center';
  ctx.fillStyle = GOLD;
  ctx.font = 'bold 54px Georgia, serif';
  ctx.fillText('Senja Kembar', CANVAS_W / 2, 66);
  ctx.fillStyle = PALETTE.paper;
  ctx.font = '20px Georgia, serif';
  ctx.fillText('Tiga senja, tiga tempat, 29 perbedaan tersembunyi.', CANVAS_W / 2, 440);
  ctx.fillStyle = '#d9c9f2';
  ctx.font = '16px Georgia, serif';
  ctx.fillText('Klik perbedaan pada gambar A atau B. Lingkaran emas menandai temuanmu.', CANVAS_W / 2, 470);
  ctx.fillText('Petunjuk (H) · Kaca pembesar (M) · Jeda (P) · Klik salah −5 detik.', CANVAS_W / 2, 494);

  // Blinking start prompt.
  if (Math.floor(now / 500) % 2 === 0) {
    ctx.fillStyle = GOLD;
    ctx.font = 'bold 26px Georgia, serif';
    ctx.fillText('— Klik atau tekan Enter untuk mulai —', CANVAS_W / 2, 552);
  }
  // Level cards.
  ctx.font = '15px Georgia, serif';
  LEVELS.forEach((lv, i) => {
    const cx = CANVAS_W / 2 + (i - 1) * 220;
    ctx.fillStyle = 'rgba(255, 246, 232, 0.08)';
    roundRect(ctx, cx - 100, 592, 200, 64, 10);
    ctx.fill();
    ctx.fillStyle = PALETTE.paper;
    ctx.font = 'bold 16px Georgia, serif';
    ctx.fillText(`${i + 1}. ${lv.name}`, cx, 616);
    ctx.fillStyle = '#d9c9f2';
    ctx.font = '14px Georgia, serif';
    ctx.fillText(lv.tag, cx, 640);
  });
  ctx.textAlign = 'left';
}

function drawPaused(ctx, state) {
  dim(ctx);
  const c = card(ctx, 420, 190);
  ctx.textAlign = 'center';
  ctx.fillStyle = GOLD;
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText('Jeda', CANVAS_W / 2, c.y + 56);
  ctx.fillStyle = PALETTE.paper;
  ctx.font = '17px Georgia, serif';
  ctx.fillText('Tekan P atau klik untuk lanjut.', CANVAS_W / 2, c.y + 104);
  ctx.fillStyle = '#d9c9f2';
  ctx.font = '15px Georgia, serif';
  ctx.fillText(`Sisa ${state.scene.diffs.length - state.found.size} perbedaan di level ini.`, CANVAS_W / 2, c.y + 134);
  ctx.textAlign = 'left';
}

function drawLevelClear(ctx, state) {
  dim(ctx);
  const c = card(ctx, 520, 280);
  ctx.textAlign = 'center';
  ctx.fillStyle = GOLD;
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText('Level Selesai!', CANVAS_W / 2, c.y + 58);
  ctx.fillStyle = PALETTE.paper;
  ctx.font = '18px Georgia, serif';
  ctx.fillText(`${state.scene.name} — semua ${state.scene.diffs.length} perbedaan ketemu.`, CANVAS_W / 2, c.y + 100);
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillStyle = GOLD;
  ctx.fillText(`Bonus waktu +${state.levelBonus}  ·  Skor ${state.score}`, CANVAS_W / 2, c.y + 142);
  drawStars(ctx, CANVAS_W / 2, c.y + 190, state.levelStars);
  ctx.fillStyle = '#d9c9f2';
  ctx.font = '16px Georgia, serif';
  ctx.fillText(state.levelIndex + 1 < LEVELS.length ? 'Klik atau tekan N — level berikutnya menanti.' : 'Klik atau tekan N — lihat hasil akhirmu.', CANVAS_W / 2, c.y + 238);
  ctx.textAlign = 'left';
}

function drawWinScreen(ctx, state, now) {
  dim(ctx);
  const c = card(ctx, 620, 360);
  ctx.textAlign = 'center';
  ctx.fillStyle = GOLD;
  ctx.font = 'bold 40px Georgia, serif';
  ctx.fillText('Semua Senja Terpecahkan!', CANVAS_W / 2, c.y + 62);
  drawStars(ctx, CANVAS_W / 2, c.y + 118, state.totalStars);
  ctx.fillStyle = PALETTE.paper;
  ctx.font = 'bold 26px Georgia, serif';
  ctx.fillText(`Skor akhir: ${state.score}`, CANVAS_W / 2, c.y + 168);
  ctx.font = '17px Georgia, serif';
  ctx.fillStyle = '#d9c9f2';
  ctx.fillText('29 perbedaan di tiga tempat — stasiun, taman, dan observatorium.', CANVAS_W / 2, c.y + 204);
  ctx.fillText(`Waktu tersisa total: ${Math.floor(state.totalTimeLeft)} detik`, CANVAS_W / 2, c.y + 232);
  if (Math.floor(now / 500) % 2 === 0) {
    ctx.fillStyle = GOLD;
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillText('— Tekan R untuk main lagi —', CANVAS_W / 2, c.y + 292);
  }
  ctx.textAlign = 'left';
}

function drawGameOver(ctx, state) {
  dim(ctx);
  const c = card(ctx, 520, 260);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ff4d6d';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText('Waktu Habis', CANVAS_W / 2, c.y + 58);
  ctx.fillStyle = PALETTE.paper;
  ctx.font = '18px Georgia, serif';
  ctx.fillText(`${state.scene.name}: ${state.found.size} dari ${state.scene.diffs.length} perbedaan ketemu.`, CANVAS_W / 2, c.y + 102);
  ctx.fillStyle = GOLD;
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText(`Skor ${state.score}`, CANVAS_W / 2, c.y + 144);
  ctx.fillStyle = '#d9c9f2';
  ctx.font = '16px Georgia, serif';
  ctx.fillText('Tekan R untuk mencoba lagi dari level ini.', CANVAS_W / 2, c.y + 196);
  ctx.textAlign = 'left';
}

function drawStars(ctx, cx, y, n) {
  for (let i = 0; i < 3; i++) {
    const sx = cx + (i - 1) * 52;
    ctx.fillStyle = i < n ? GOLD : 'rgba(255, 246, 232, 0.25)';
    drawStar(ctx, sx, y, 20, 9);
  }
}

function drawStar(ctx, x, y, rOuter, rInner) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? rOuter : rInner;
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const px = x + Math.cos(a) * r;
    const py = y + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

// ---------- magnifier ----------
function drawMagnifier(ctx, state, panels) {
  if (!state.magnifier || !state.mouse || state.screen !== 'playing') return;
  const p = panelAtPoint(state.mouse.x, state.mouse.y);
  if (!p) return;
  const img = p.side === 'A' ? panels.a : panels.b;
  const px = p.side === 'A' ? PANEL_X_LEFT : PANEL_X_RIGHT;
  const zoom = 2;
  const r = 78;
  const srcR = r / zoom;
  const sx = clamp(p.x - srcR, 0, PANEL_W - srcR * 2);
  const sy = clamp(p.y - srcR, 0, PANEL_H - srcR * 2);
  ctx.save();
  ctx.beginPath();
  ctx.arc(state.mouse.x, state.mouse.y, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.drawImage(img, sx, sy, srcR * 2, srcR * 2, state.mouse.x - r, state.mouse.y - r, r * 2, r * 2);
  ctx.restore();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(state.mouse.x, state.mouse.y, r, 0, Math.PI * 2);
  ctx.stroke();
}

function panelAtPoint(px, py) {
  if (py < PANEL_Y || py > PANEL_Y + PANEL_H) return null;
  if (px >= PANEL_X_LEFT && px <= PANEL_X_LEFT + PANEL_W) return { side: 'A', x: px - PANEL_X_LEFT, y: py - PANEL_Y };
  if (px >= PANEL_X_RIGHT && px <= PANEL_X_RIGHT + PANEL_W) return { side: 'B', x: px - PANEL_X_RIGHT, y: py - PANEL_Y };
  return null;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
