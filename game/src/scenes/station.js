// Senja Kembar — Scene 1: Stasiun Senja (twilight train station).
// One clear job: paint this scene and name its 7 differences.
// paint(ctx, side) draws panel 'A' or 'B'; the differences are the only
// things that change between the two sides.
import { mulberry32 } from '../config.js';

export const station = {
  id: 'station',
  name: 'Stasiun Senja',
  count: 7,
  diffs: [
    { id: 'clock', x: 302, y: 92, r: 30, label: 'Jarum jam stasiun' },
    { id: 'lamp', x: 92, y: 168, r: 30, label: 'Lampu peron menyala' },
    { id: 'bird', x: 438, y: 58, r: 26, label: 'Burung di langit' },
    { id: 'platform', x: 522, y: 252, r: 26, label: 'Nomor peron' },
    { id: 'bag', x: 168, y: 296, r: 30, label: 'Tas di bangku' },
    { id: 'window', x: 468, y: 246, r: 28, label: 'Jendela kereta menyala' },
    { id: 'flower', x: 556, y: 352, r: 28, label: 'Warna bunga di pot' },
  ],

  paint(ctx, side) {
    const W = 604, H = 420;
    const rnd = mulberry32(11);

    // --- Dusk sky ---
    const sky = ctx.createLinearGradient(0, 0, 0, 260);
    sky.addColorStop(0, '#2b1b4d');
    sky.addColorStop(0.45, '#7b3f8c');
    sky.addColorStop(0.8, '#ff8a5c');
    sky.addColorStop(1, '#ffc46b');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, 260);

    // Low sun, half-hidden behind the station roof.
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath();
    ctx.arc(470, 218, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ff9d4d';
    ctx.beginPath();
    ctx.arc(470, 218, 24, 0, Math.PI * 2);
    ctx.fill();

    // Clouds.
    ctx.fillStyle = 'rgba(255, 214, 170, 0.85)';
    for (const [cx, cy, cw] of [[90, 52, 120], [300, 34, 150], [520, 84, 110]]) {
      ctx.beginPath();
      ctx.ellipse(cx, cy, cw / 2, 13, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Birds: two always there, one only on side A (difference 'bird').
    drawBird(ctx, 380, 66);
    drawBird(ctx, 500, 44);
    if (side === 'A') drawBird(ctx, 438, 58);

    // Distant hills.
    ctx.fillStyle = '#5c2f6e';
    ctx.beginPath();
    ctx.moveTo(0, 250);
    ctx.quadraticCurveTo(140, 205, 300, 248);
    ctx.quadraticCurveTo(450, 285, 604, 232);
    ctx.lineTo(604, 260);
    ctx.lineTo(0, 260);
    ctx.closePath();
    ctx.fill();

    // --- Station building ---
    ctx.fillStyle = '#4a2b5e';
    ctx.fillRect(180, 120, 250, 140); // main hall
    // Roof.
    ctx.fillStyle = '#33203f';
    ctx.beginPath();
    ctx.moveTo(168, 122);
    ctx.lineTo(305, 78);
    ctx.lineTo(442, 122);
    ctx.closePath();
    ctx.fill();
    // Clock tower.
    ctx.fillStyle = '#3a2347';
    ctx.fillRect(278, 52, 54, 70);
    ctx.fillStyle = '#33203f';
    ctx.beginPath();
    ctx.moveTo(272, 54);
    ctx.lineTo(305, 30);
    ctx.lineTo(338, 54);
    ctx.closePath();
    ctx.fill();
    // Clock face (difference 'clock': hands differ).
    ctx.fillStyle = '#fff6e8';
    ctx.beginPath();
    ctx.arc(305, 92, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#241a33';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(305, 92, 24, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#241a33';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(305, 92);
    if (side === 'A') { ctx.lineTo(305, 76); ctx.moveTo(305, 92); ctx.lineTo(318, 98); }
    else { ctx.lineTo(296, 78); ctx.moveTo(305, 92); ctx.lineTo(315, 106); }
    ctx.stroke();
    ctx.fillStyle = '#241a33';
    ctx.beginPath();
    ctx.arc(305, 92, 3, 0, Math.PI * 2);
    ctx.fill();

    // Hall windows and door.
    ctx.fillStyle = '#ffd98a';
    ctx.fillRect(200, 160, 34, 46);
    ctx.fillRect(240, 160, 34, 46);
    ctx.fillRect(336, 160, 34, 46);
    ctx.fillRect(376, 160, 34, 46);
    ctx.fillStyle = '#241a33';
    ctx.fillRect(288, 176, 34, 84);
    ctx.fillStyle = '#ff7a59';
    ctx.beginPath();
    ctx.arc(305, 214, 3, 0, Math.PI * 2);
    ctx.fill();
    // Signboard.
    ctx.fillStyle = '#fff6e8';
    ctx.fillRect(196, 128, 218, 24);
    ctx.fillStyle = '#241a33';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('STASIUN SENJA', 305, 141);

    // --- Train on the right ---
    ctx.fillStyle = '#2ec4b6';
    roundRect(ctx, 420, 218, 170, 62, 10);
    ctx.fill();
    ctx.fillStyle = '#1d7f78';
    ctx.fillRect(420, 218, 170, 12);
    // Windows: four, one lit only on side A (difference 'window').
    for (let i = 0; i < 4; i++) {
      const wx = 432 + i * 40;
      const lit = side === 'A' && i === 1;
      ctx.fillStyle = lit ? '#ffe9a8' : '#23405c';
      roundRect(ctx, wx, 234, 28, 22, 5);
      ctx.fill();
    }
    // Wheels.
    ctx.fillStyle = '#241a33';
    for (const wx of [448, 500, 552]) {
      ctx.beginPath();
      ctx.arc(wx, 282, 9, 0, Math.PI * 2);
      ctx.fill();
    }
    // Track.
    ctx.strokeStyle = '#3a2b52';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 292);
    ctx.lineTo(604, 292);
    ctx.moveTo(0, 302);
    ctx.lineTo(604, 302);
    ctx.stroke();

    // --- Platform ---
    ctx.fillStyle = '#8a6fa8';
    ctx.fillRect(0, 306, W, 114);
    ctx.fillStyle = '#a58bc2';
    ctx.fillRect(0, 306, W, 8);
    // Platform edge line.
    ctx.fillStyle = '#ffc53d';
    ctx.fillRect(0, 318, W, 4);
    // Paving seams.
    ctx.strokeStyle = 'rgba(36,26,51,0.35)';
    ctx.lineWidth = 2;
    for (let x = 40; x < W; x += 76) {
      ctx.beginPath();
      ctx.moveTo(x, 322);
      ctx.lineTo(x - 14, 420);
      ctx.stroke();
    }

    // --- Lamp post (difference 'lamp': glow on side A only) ---
    ctx.fillStyle = '#241a33';
    ctx.fillRect(88, 176, 7, 150);
    ctx.fillRect(70, 168, 44, 8);
    ctx.beginPath();
    ctx.arc(92, 168, 11, 0, Math.PI * 2);
    ctx.fill();
    if (side === 'A') {
      const glow = ctx.createRadialGradient(92, 168, 4, 92, 168, 52);
      glow.addColorStop(0, 'rgba(255, 233, 168, 0.95)');
      glow.addColorStop(1, 'rgba(255, 233, 168, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(92, 168, 52, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffe9a8';
      ctx.beginPath();
      ctx.arc(92, 168, 8, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = '#5c5470';
      ctx.beginPath();
      ctx.arc(92, 168, 8, 0, Math.PI * 2);
      ctx.fill();
    }

    // --- Bench with a bag (difference 'bag': present on side A only) ---
    ctx.fillStyle = '#6b4a2f';
    ctx.fillRect(128, 292, 96, 10);
    ctx.fillRect(128, 308, 96, 8);
    ctx.fillRect(136, 316, 8, 34);
    ctx.fillRect(208, 316, 8, 34);
    if (side === 'A') {
      ctx.fillStyle = '#ff7a59';
      roundRect(ctx, 158, 262, 40, 30, 8);
      ctx.fill();
      ctx.fillStyle = '#c94f36';
      ctx.fillRect(172, 256, 12, 8);
    }

    // --- Platform sign (difference 'platform': number 1 vs 2) ---
    ctx.fillStyle = '#241a33';
    ctx.fillRect(508, 214, 28, 78);
    ctx.fillStyle = '#fff6e8';
    roundRect(ctx, 496, 196, 52, 44, 6);
    ctx.fill();
    ctx.fillStyle = '#241a33';
    ctx.font = 'bold 26px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(side === 'A' ? '1' : '2', 522, 219);

    // --- Potted plant (difference 'flower': red vs yellow bloom) ---
    ctx.fillStyle = '#c96f3b';
    ctx.beginPath();
    ctx.moveTo(540, 352);
    ctx.lineTo(572, 352);
    ctx.lineTo(566, 384);
    ctx.lineTo(546, 384);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#2f7d32';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(556, 352);
    ctx.lineTo(556, 330);
    ctx.moveTo(556, 342);
    ctx.lineTo(544, 330);
    ctx.moveTo(556, 342);
    ctx.lineTo(568, 328);
    ctx.stroke();
    ctx.fillStyle = side === 'A' ? '#ff4d6d' : '#ffd23d';
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(556 + Math.cos(a) * 8, 326 + Math.sin(a) * 8, 6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#ffb703';
    ctx.beginPath();
    ctx.arc(556, 326, 5, 0, Math.PI * 2);
    ctx.fill();

    // --- Cat sleeping by the bench ---
    ctx.fillStyle = '#3a2b52';
    ctx.beginPath();
    ctx.ellipse(268, 372, 26, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(290, 364, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(284, 356);
    ctx.lineTo(286, 346);
    ctx.lineTo(291, 355);
    ctx.closePath();
    ctx.fill();

    // Scattered leaves for texture.
    ctx.fillStyle = 'rgba(255, 197, 61, 0.8)';
    for (let i = 0; i < 14; i++) {
      const lx = 20 + rnd() * 560;
      const ly = 330 + rnd() * 80;
      ctx.beginPath();
      ctx.ellipse(lx, ly, 5, 2.5, rnd() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
  },
};

function drawBird(ctx, x, y) {
  ctx.strokeStyle = '#241a33';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(x - 9, y);
  ctx.quadraticCurveTo(x - 4, y - 7, x, y);
  ctx.quadraticCurveTo(x + 4, y - 7, x + 9, y);
  ctx.stroke();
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
