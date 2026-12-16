// Senja Kembar — Scene 3: Observatorium Senja (dusk star observatory).
// One clear job: paint this scene and name its 12 differences.
import { mulberry32 } from '../config.js';

export const observatory = {
  id: 'observatory',
  name: 'Observatorium Senja',
  count: 12,
  diffs: [
    { id: 'moon', x: 442, y: 88, r: 28, label: 'Fase bulan di jendela' },
    { id: 'telescope', x: 302, y: 176, r: 30, label: 'Arah teleskop' },
    { id: 'saturn', x: 152, y: 98, r: 28, label: 'Cincin planet gantung' },
    { id: 'book', x: 72, y: 198, r: 26, label: 'Warna buku di rak' },
    { id: 'lamp', x: 482, y: 258, r: 28, label: 'Lampu meja menyala' },
    { id: 'steam', x: 382, y: 326, r: 26, label: 'Uap dari cangkir' },
    { id: 'chart', x: 520, y: 148, r: 28, label: 'Garis rasi di peta' },
    { id: 'rugstar', x: 302, y: 388, r: 26, label: 'Bintang di karpet' },
    { id: 'clock', x: 122, y: 66, r: 26, label: 'Jam dinding' },
    { id: 'cattail', x: 362, y: 378, r: 26, label: 'Ekor kucing' },
    { id: 'windowstar', x: 500, y: 108, r: 24, label: 'Bintang di jendela' },
    { id: 'pencil', x: 330, y: 318, r: 24, label: 'Pensil di meja' },
  ],

  paint(ctx, side) {
    const W = 604, H = 420;
    const rnd = mulberry32(37);

    // --- Room wall ---
    const wall = ctx.createLinearGradient(0, 0, 0, 420);
    wall.addColorStop(0, '#2b1b4d');
    wall.addColorStop(1, '#4a2b5e');
    ctx.fillStyle = wall;
    ctx.fillRect(0, 0, W, 420);

    // Floor.
    ctx.fillStyle = '#6b4a2f';
    ctx.fillRect(0, 330, W, 90);
    ctx.fillStyle = '#7d5a3a';
    for (let y = 344; y < 420; y += 18) ctx.fillRect(0, y, W, 2);

    // --- Wall clock (difference 'clock': 9:00 vs 3:30) ---
    ctx.fillStyle = '#fff6e8';
    ctx.beginPath();
    ctx.arc(122, 66, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#241a33';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(122, 66, 22, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(122, 66);
    if (side === 'A') { ctx.lineTo(122, 50); ctx.moveTo(122, 66); ctx.lineTo(110, 66); }
    else { ctx.lineTo(122, 82); ctx.moveTo(122, 66); ctx.lineTo(134, 66); }
    ctx.stroke();

    // --- Hanging planet mobile (difference 'saturn': ring on A only) ---
    ctx.strokeStyle = 'rgba(255, 246, 232, 0.6)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(152, 40);
    ctx.lineTo(152, 78);
    ctx.stroke();
    ctx.fillStyle = '#e8b64c';
    ctx.beginPath();
    ctx.arc(152, 98, 16, 0, Math.PI * 2);
    ctx.fill();
    if (side === 'A') {
      ctx.strokeStyle = '#ffd98a';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(152, 98, 26, 7, -0.35, 0, Math.PI * 2);
      ctx.stroke();
    }
    // Small moon ball on the mobile.
    ctx.strokeStyle = 'rgba(255, 246, 232, 0.6)';
    ctx.beginPath();
    ctx.moveTo(196, 40);
    ctx.lineTo(196, 62);
    ctx.stroke();
    ctx.fillStyle = '#c9d6dd';
    ctx.beginPath();
    ctx.arc(196, 74, 9, 0, Math.PI * 2);
    ctx.fill();

    // --- Bookshelf, left ---
    ctx.fillStyle = '#3a2347';
    ctx.fillRect(36, 150, 90, 180);
    ctx.fillStyle = '#5d3a1a';
    ctx.fillRect(42, 158, 78, 8);
    ctx.fillRect(42, 214, 78, 8);
    ctx.fillRect(42, 270, 78, 8);
    const shelfColors = ['#ff4d6d', '#2ec4b6', '#ffd23d', '#c77dff', '#ff8a3d'];
    for (let s = 0; s < 3; s++) {
      const y0 = 166 + s * 56;
      for (let b = 0; b < 5; b++) {
        // One book changes colour between sides (difference 'book').
        let c = shelfColors[(b + s) % shelfColors.length];
        if (s === 0 && b === 1) c = side === 'A' ? '#ff4d6d' : '#2f9e44';
        ctx.fillStyle = c;
        ctx.fillRect(48 + b * 14, y0, 12, 48 - (b % 2) * 6);
      }
    }
    // Globe on the bottom shelf.
    ctx.fillStyle = '#4d8dff';
    ctx.beginPath();
    ctx.arc(81, 306, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#57a75a';
    ctx.beginPath();
    ctx.arc(76, 302, 6, 0, Math.PI * 2);
    ctx.arc(86, 310, 5, 0, Math.PI * 2);
    ctx.fill();

    // --- Big arched window with the night sky ---
    ctx.fillStyle = '#241a33';
    ctx.beginPath();
    ctx.moveTo(380, 300);
    ctx.lineTo(380, 110);
    ctx.quadraticCurveTo(480, 30, 580, 110);
    ctx.lineTo(580, 300);
    ctx.closePath();
    ctx.fill();
    const night = ctx.createLinearGradient(0, 40, 0, 300);
    night.addColorStop(0, '#0f1030');
    night.addColorStop(1, '#3d2b63');
    ctx.fillStyle = night;
    ctx.beginPath();
    ctx.moveTo(390, 300);
    ctx.lineTo(390, 114);
    ctx.quadraticCurveTo(480, 44, 570, 114);
    ctx.lineTo(570, 300);
    ctx.closePath();
    ctx.fill();
    // Stars in the window.
    ctx.fillStyle = '#fff6e8';
    const winStars = [[410, 90], [430, 140], [470, 70], [520, 90], [545, 140], [400, 180], [560, 200], [452, 200], [516, 240], [428, 250]];
    for (const [sx, sy] of winStars) {
      ctx.beginPath();
      ctx.arc(sx, sy, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
    // One extra star on side A (difference 'windowstar').
    if (side === 'A') {
      ctx.beginPath();
      ctx.arc(500, 108, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(500, 100);
      ctx.lineTo(500, 116);
      ctx.moveTo(492, 108);
      ctx.lineTo(508, 108);
      ctx.strokeStyle = '#fff6e8';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    // Moon (difference 'moon': full on A, crescent on B).
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath();
    ctx.arc(442, 88, 20, 0, Math.PI * 2);
    ctx.fill();
    if (side === 'B') {
      ctx.fillStyle = '#3d2b63';
      ctx.beginPath();
      ctx.arc(452, 82, 17, 0, Math.PI * 2);
      ctx.fill();
    }
    // Window frame bars.
    ctx.strokeStyle = '#241a33';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(480, 44);
    ctx.lineTo(480, 300);
    ctx.moveTo(390, 170);
    ctx.lineTo(570, 170);
    ctx.stroke();

    // --- Star chart poster, right wall (difference 'chart': lines on A only) ---
    ctx.fillStyle = '#fff6e8';
    ctx.fillRect(500, 120, 72, 58);
    ctx.strokeStyle = '#241a33';
    ctx.lineWidth = 2;
    ctx.strokeRect(500, 120, 72, 58);
    ctx.fillStyle = '#241a33';
    const chartDots = [[512, 134], [530, 128], [548, 140], [560, 132], [524, 158], [544, 164], [558, 156]];
    if (side === 'A') {
      ctx.strokeStyle = '#7b2fbe';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(512, 134);
      ctx.lineTo(530, 128);
      ctx.lineTo(548, 140);
      ctx.lineTo(560, 132);
      ctx.moveTo(524, 158);
      ctx.lineTo(544, 164);
      ctx.lineTo(558, 156);
      ctx.stroke();
    }
    ctx.fillStyle = '#241a33';
    for (const [dx, dy] of chartDots) {
      ctx.beginPath();
      ctx.arc(dx, dy, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // --- Telescope (difference 'telescope': tilted up on A, level on B) ---
    ctx.fillStyle = '#2b2b3a';
    ctx.fillRect(286, 250, 34, 80);
    ctx.fillStyle = '#3a3a4d';
    ctx.beginPath();
    ctx.arc(303, 252, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.save();
    ctx.translate(303, 240);
    ctx.rotate(side === 'A' ? -0.5 : -0.12);
    ctx.fillStyle = '#c9a227';
    ctx.fillRect(0, -9, 96, 18);
    ctx.fillStyle = '#8a6d1f';
    ctx.fillRect(82, -12, 22, 24);
    ctx.fillStyle = '#9db8c4';
    ctx.beginPath();
    ctx.arc(104, 0, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // --- Desk with lamp, charts and cup ---
    ctx.fillStyle = '#5d3a1a';
    ctx.fillRect(340, 300, 220, 12);
    ctx.fillRect(352, 312, 10, 48);
    ctx.fillRect(538, 312, 10, 48);
    // Open star chart on the desk.
    ctx.fillStyle = '#fff6e8';
    ctx.fillRect(352, 282, 70, 18);
    ctx.strokeStyle = '#7b2fbe';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(362, 296);
    ctx.lineTo(378, 288);
    ctx.lineTo(394, 296);
    ctx.lineTo(410, 288);
    ctx.stroke();
    // Pencil on the desk — side A only (difference 'pencil').
    if (side === 'A') {
      ctx.fillStyle = '#ffd23d';
      ctx.fillRect(318, 316, 26, 5);
      ctx.fillStyle = '#ff8a3d';
      ctx.beginPath();
      ctx.moveTo(344, 316);
      ctx.lineTo(350, 318.5);
      ctx.lineTo(344, 321);
      ctx.closePath();
      ctx.fill();
    }
    // Desk lamp (difference 'lamp': glowing on A, dark on B).
    ctx.fillStyle = '#241a33';
    ctx.fillRect(478, 268, 6, 34);
    ctx.fillStyle = side === 'A' ? '#ffd23d' : '#5c5470';
    ctx.beginPath();
    ctx.moveTo(462, 268);
    ctx.lineTo(500, 268);
    ctx.lineTo(492, 246);
    ctx.lineTo(470, 246);
    ctx.closePath();
    ctx.fill();
    if (side === 'A') {
      const glow = ctx.createRadialGradient(481, 256, 4, 481, 256, 46);
      glow.addColorStop(0, 'rgba(255, 233, 168, 0.9)');
      glow.addColorStop(1, 'rgba(255, 233, 168, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(481, 256, 46, 0, Math.PI * 2);
      ctx.fill();
    }
    // Coffee cup (difference 'steam': steam curls on A only).
    ctx.fillStyle = '#ff7a59';
    ctx.fillRect(372, 330, 22, 20);
    ctx.fillStyle = '#c94f36';
    ctx.fillRect(372, 330, 22, 5);
    ctx.strokeStyle = '#ff7a59';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(396, 340, 6, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
    if (side === 'A') {
      ctx.strokeStyle = 'rgba(255, 246, 232, 0.85)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(378, 326);
      ctx.quadraticCurveTo(374, 316, 380, 308);
      ctx.moveTo(388, 326);
      ctx.quadraticCurveTo(392, 314, 386, 306);
      ctx.stroke();
    }

    // --- Rug (difference 'rugstar': star in the middle on A only) ---
    ctx.fillStyle = '#7b2fbe';
    ctx.beginPath();
    ctx.ellipse(302, 388, 130, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#9d4edd';
    ctx.beginPath();
    ctx.ellipse(302, 388, 104, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    if (side === 'A') {
      ctx.fillStyle = '#ffd23d';
      drawStar(ctx, 302, 388, 12, 5);
    }

    // --- Cat sleeping on the rug (difference 'cattail': curled on A, flat on B) ---
    ctx.fillStyle = '#3a2b52';
    ctx.beginPath();
    ctx.ellipse(362, 382, 24, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(382, 376, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(377, 369);
    ctx.lineTo(379, 360);
    ctx.lineTo(383, 368);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#3a2b52';
    ctx.lineWidth = 5;
    ctx.beginPath();
    if (side === 'A') {
      ctx.moveTo(340, 384);
      ctx.quadraticCurveTo(326, 372, 338, 364);
    } else {
      ctx.moveTo(340, 386);
      ctx.lineTo(318, 388);
    }
    ctx.stroke();

    // Dust motes for texture.
    ctx.fillStyle = 'rgba(255, 246, 232, 0.35)';
    for (let i = 0; i < 12; i++) {
      ctx.beginPath();
      ctx.arc(200 + rnd() * 380, 60 + rnd() * 240, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
  },
};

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
