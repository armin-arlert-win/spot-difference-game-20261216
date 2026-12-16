// Senja Kembar — Scene 2: Taman Bunga Senja (dusk flower garden).
// One clear job: paint this scene and name its 10 differences.
import { mulberry32 } from '../config.js';

export const garden = {
  id: 'garden',
  name: 'Taman Bunga Senja',
  count: 10,
  diffs: [
    { id: 'butterfly', x: 120, y: 92, r: 28, label: 'Warna kupu-kupu' },
    { id: 'fountain', x: 302, y: 148, r: 30, label: 'Tinggi pancuran air' },
    { id: 'flowerbed', x: 200, y: 362, r: 26, label: 'Bunga di bedengan' },
    { id: 'apples', x: 92, y: 178, r: 28, label: 'Buah di pohon' },
    { id: 'cushion', x: 500, y: 302, r: 28, label: 'Warna bantal bangku' },
    { id: 'stone', x: 302, y: 392, r: 26, label: 'Batu pijakan di jalan' },
    { id: 'fountainbird', x: 330, y: 118, r: 26, label: 'Burung di air mancur' },
    { id: 'hat', x: 470, y: 282, r: 26, label: 'Topi di bangku' },
    { id: 'snail', x: 250, y: 398, r: 24, label: 'Siput di jalan setapak' },
    { id: 'moon', x: 540, y: 58, r: 26, label: 'Bulan sabit di langit' },
  ],

  paint(ctx, side) {
    const W = 604, H = 420;
    const rnd = mulberry32(23);

    // --- Dusk sky ---
    const sky = ctx.createLinearGradient(0, 0, 0, 240);
    sky.addColorStop(0, '#1d2b53');
    sky.addColorStop(0.5, '#7e57c2');
    sky.addColorStop(0.85, '#ff9e7d');
    sky.addColorStop(1, '#ffd6a5');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, 240);

    // Early stars.
    ctx.fillStyle = 'rgba(255, 246, 232, 0.9)';
    for (let i = 0; i < 18; i++) {
      const sx = 20 + rnd() * 560;
      const sy = 12 + rnd() * 110;
      ctx.beginPath();
      ctx.arc(sx, sy, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Setting sun, left.
    ctx.fillStyle = '#ffcf7d';
    ctx.beginPath();
    ctx.arc(84, 196, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ff9d4d';
    ctx.beginPath();
    ctx.arc(84, 196, 21, 0, Math.PI * 2);
    ctx.fill();

    // Moon crescent, top right — only on side A (difference 'moon').
    if (side === 'A') {
      ctx.fillStyle = '#fff6e8';
      ctx.beginPath();
      ctx.arc(540, 58, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#7e57c2';
      ctx.beginPath();
      ctx.arc(548, 52, 15, 0, Math.PI * 2);
      ctx.fill();
    }

    // --- Distant hedge ---
    ctx.fillStyle = '#3d6b4f';
    ctx.fillRect(0, 210, W, 40);
    ctx.fillStyle = '#35604a';
    for (let x = 8; x < W; x += 46) {
      ctx.beginPath();
      ctx.arc(x, 214, 22, Math.PI, 0);
      ctx.fill();
    }

    // --- Big tree, left (difference 'apples': 3 vs 2) ---
    ctx.fillStyle = '#5d3a1a';
    ctx.fillRect(84, 150, 18, 120);
    ctx.fillStyle = '#2f7d32';
    ctx.beginPath();
    ctx.arc(92, 128, 62, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#388e3c';
    ctx.beginPath();
    ctx.arc(52, 152, 36, 0, Math.PI * 2);
    ctx.arc(132, 152, 36, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ff4d6d';
    ctx.beginPath();
    ctx.arc(66, 150, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(112, 132, 7, 0, Math.PI * 2);
    ctx.fill();
    if (side === 'A') {
      ctx.beginPath();
      ctx.arc(96, 168, 7, 0, Math.PI * 2);
      ctx.fill();
    }

    // --- Small tree, right ---
    ctx.fillStyle = '#5d3a1a';
    ctx.fillRect(540, 176, 14, 94);
    ctx.fillStyle = '#2f7d32';
    ctx.beginPath();
    ctx.arc(547, 158, 44, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffb703';
    ctx.beginPath();
    ctx.arc(528, 146, 6, 0, Math.PI * 2);
    ctx.arc(564, 166, 6, 0, Math.PI * 2);
    ctx.fill();

    // --- Greenhouse, back left ---
    ctx.fillStyle = 'rgba(255, 246, 232, 0.9)';
    ctx.fillRect(180, 176, 90, 62);
    ctx.fillStyle = '#2ec4b6';
    ctx.beginPath();
    ctx.moveTo(176, 178);
    ctx.lineTo(225, 150);
    ctx.lineTo(274, 178);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#241a33';
    ctx.lineWidth = 2;
    ctx.strokeRect(180, 176, 90, 62);
    ctx.beginPath();
    ctx.moveTo(225, 176);
    ctx.lineTo(225, 238);
    ctx.moveTo(180, 206);
    ctx.lineTo(270, 206);
    ctx.stroke();
    ctx.fillStyle = '#ff7a59';
    ctx.beginPath();
    ctx.arc(200, 222, 6, 0, Math.PI * 2);
    ctx.arc(244, 224, 6, 0, Math.PI * 2);
    ctx.fill();

    // --- Lawn ---
    ctx.fillStyle = '#4c9a52';
    ctx.fillRect(0, 250, W, 170);
    ctx.fillStyle = '#57a75a';
    for (let i = 0; i < 40; i++) {
      const gx = rnd() * W;
      const gy = 258 + rnd() * 150;
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx - 3, gy - 9);
      ctx.lineTo(gx + 3, gy - 9);
      ctx.closePath();
      ctx.fill();
    }

    // --- Stone path from bottom to fountain ---
    ctx.fillStyle = '#d9c9a8';
    ctx.beginPath();
    ctx.moveTo(262, 420);
    ctx.lineTo(284, 300);
    ctx.lineTo(320, 300);
    ctx.lineTo(342, 420);
    ctx.closePath();
    ctx.fill();
    // Stepping stones: the middle one only on side A (difference 'stone').
    ctx.fillStyle = '#b8a67e';
    ctx.beginPath();
    ctx.ellipse(302, 336, 26, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    if (side === 'A') {
      ctx.beginPath();
      ctx.ellipse(302, 392, 26, 9, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // --- Snail on the path (difference 'snail': present on side A only) ---
    if (side === 'A') {
      ctx.fillStyle = '#8d6e63';
      ctx.beginPath();
      ctx.ellipse(250, 400, 12, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ff8a5c';
      ctx.beginPath();
      ctx.arc(250, 394, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ff8a5c';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(244, 388);
      ctx.lineTo(242, 382);
      ctx.moveTo(250, 387);
      ctx.lineTo(250, 381);
      ctx.stroke();
    }

    // --- Fountain, centre ---
    ctx.fillStyle = '#9db8c4';
    ctx.beginPath();
    ctx.ellipse(302, 268, 72, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#7fa8b8';
    ctx.beginPath();
    ctx.ellipse(302, 266, 56, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c9d6dd';
    ctx.fillRect(292, 196, 20, 66);
    ctx.beginPath();
    ctx.ellipse(302, 196, 26, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    // Water arcs: tall on A, short on B (difference 'fountain').
    ctx.strokeStyle = 'rgba(190, 230, 245, 0.95)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    if (side === 'A') {
      ctx.moveTo(302, 192);
      ctx.quadraticCurveTo(262, 128, 232, 178);
      ctx.moveTo(302, 192);
      ctx.quadraticCurveTo(342, 128, 372, 178);
    } else {
      ctx.moveTo(302, 192);
      ctx.quadraticCurveTo(276, 158, 258, 188);
      ctx.moveTo(302, 192);
      ctx.quadraticCurveTo(328, 158, 346, 188);
    }
    ctx.stroke();
    ctx.fillStyle = 'rgba(190, 230, 245, 0.9)';
    for (const [dx, dy] of [[-52, 150], [52, 150], [-30, 168], [30, 168]]) {
      ctx.beginPath();
      ctx.arc(302 + dx, 120 + dy - 96, 3, 0, Math.PI * 2);
      ctx.fill();
    }
    // Bird perched on the fountain rim — side A only (difference 'fountainbird').
    if (side === 'A') {
      ctx.fillStyle = '#3a6ea5';
      ctx.beginPath();
      ctx.ellipse(330, 116, 10, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(338, 110, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffb703';
      ctx.beginPath();
      ctx.moveTo(342, 110);
      ctx.lineTo(348, 112);
      ctx.lineTo(342, 114);
      ctx.closePath();
      ctx.fill();
    }

    // --- Flower beds ---
    drawFlowerBed(ctx, 40, 330, 170, side, 'flowerbed');
    drawFlowerBed(ctx, 400, 330, 170, side, null);

    // --- Bench, right (differences 'cushion' and 'hat') ---
    ctx.fillStyle = '#6b4a2f';
    ctx.fillRect(452, 296, 96, 10);
    ctx.fillRect(452, 312, 96, 8);
    ctx.fillRect(460, 320, 8, 36);
    ctx.fillRect(532, 320, 8, 36);
    ctx.fillStyle = side === 'A' ? '#ff4d6d' : '#2ec4b6';
    ctx.fillRect(458, 282, 84, 14);
    // Straw hat on the bench — side A only (difference 'hat').
    if (side === 'A') {
      ctx.fillStyle = '#e8c96a';
      ctx.beginPath();
      ctx.ellipse(470, 280, 18, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(470, 274, 9, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#c94f36';
      ctx.fillRect(461, 272, 18, 4);
    }

    // --- Butterfly (difference 'butterfly': orange vs blue) ---
    const bc = side === 'A' ? '#ff8a3d' : '#4d8dff';
    ctx.fillStyle = bc;
    ctx.beginPath();
    ctx.ellipse(112, 88, 10, 13, -0.5, 0, Math.PI * 2);
    ctx.ellipse(128, 88, 10, 13, 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#241a33';
    ctx.fillRect(118, 86, 3, 14);
    // Second butterfly, always there.
    ctx.fillStyle = '#ffd23d';
    ctx.beginPath();
    ctx.ellipse(430, 120, 8, 10, -0.5, 0, Math.PI * 2);
    ctx.ellipse(444, 120, 8, 10, 0.5, 0, Math.PI * 2);
    ctx.fill();

    // Bees.
    ctx.fillStyle = '#241a33';
    for (const [bx, by] of [[240, 96], [360, 80]]) {
      ctx.beginPath();
      ctx.ellipse(bx, by, 7, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffd23d';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(bx - 2, by - 4);
      ctx.lineTo(bx - 2, by + 4);
      ctx.moveTo(bx + 2, by - 4);
      ctx.lineTo(bx + 2, by + 4);
      ctx.stroke();
    }
  },
};

function drawFlowerBed(ctx, x, y, w, side, missingId) {
  ctx.fillStyle = '#5d3a1a';
  ctx.fillRect(x, y, w, 26);
  const colors = ['#ff4d6d', '#ffd23d', '#c77dff', '#ff8a3d', '#4d8dff'];
  for (let i = 0; i < 7; i++) {
    const fx = x + 14 + i * 23;
    // One flower missing on side B (difference 'flowerbed').
    if (missingId && side === 'B' && i === 3) continue;
    ctx.strokeStyle = '#2f7d32';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(fx, y + 26);
    ctx.lineTo(fx, y + 8);
    ctx.stroke();
    ctx.fillStyle = colors[i % colors.length];
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(fx + Math.cos(a) * 6, y + Math.cos(a) * 0 + 2 + Math.sin(a) * 6, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#fff6e8';
    ctx.beginPath();
    ctx.arc(fx, y + 2, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
}
