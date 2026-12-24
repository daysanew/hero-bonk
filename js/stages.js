// Backdrops. Each is painted once to a hidden canvas, then reused every frame.
// W,H: size. G: where the ground starts. u: size unit, so things look right on any screen.
function sky(W, G, stops) { const g = c.createLinearGradient(0, 0, 0, G); stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s)); c.fillStyle = g; c.fillRect(0, 0, W, G + 4); }
function ground(W, H, G, top, bot, lip) { const g = c.createLinearGradient(0, G, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, G - 2, W, H - G + 4); c.fillStyle = lip; c.fillRect(0, G - 2, W, 7); }
function hills(W, G, base, amp, per, ph, col) { c.beginPath(); c.moveTo(0, G + 4); for (let x = 0; x <= W + 8; x += 8) c.lineTo(x, G - base - amp * (Math.sin(x / per + ph) + .4 * Math.sin(x / per * 2.3 + ph * 2))); c.lineTo(W, G + 4); c.closePath(); c.fillStyle = col; c.fill(); }
function cloud(x, y, s, col = '#fff') { c.fillStyle = col; [[0, 0, 26], [28, 4, 20], [-28, 5, 19], [12, -14, 20], [-13, -10, 17]].forEach(([a, b, r]) => { c.beginPath(); c.arc(x + a * s, y + b * s, r * s, 0, TAU); c.fill(); }); }
function rainbow(x, y, R, w) { RAINBOW.slice(0, 6).forEach((q, i) => { c.beginPath(); c.arc(x, y, R - i * w, Math.PI, TAU); c.lineWidth = w + 1; c.lineCap = 'butt'; c.strokeStyle = q; c.stroke(); }); }
const tri = (x, y, w, h, col) => { c.beginPath(); c.moveTo(x - w, y); c.lineTo(x, y - h); c.lineTo(x + w, y); c.closePath(); c.fillStyle = col; c.fill(); };
const rect = (x, y, w, h, col, r = 0) => { if (r) boxPath(x, y, w, h, r); else { c.beginPath(); c.rect(x, y, w, h); } c.fillStyle = col; c.fill(); };
const dot = (x, y, r, col) => { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = col; c.fill(); };
const seeded = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
function flower(x, y, s, col) { line([[x, y], [x, y - 12 * s]], 2.5 * s, '#1f9a3f'); for (let i = 0; i < 5; i++) dot(x + Math.cos(i * TAU / 5) * 5 * s, y - 15 * s + Math.sin(i * TAU / 5) * 5 * s, 4 * s, col); dot(x, y - 15 * s, 3.4 * s, '#fff3a0'); }

const STAGES = [
  { song: 'a', sun: '#ffe14d', cloud: '#fff', paint(W, H, G, u) { // meadow
      sky(W, G, ['#2fa0ff', '#7fd4ff', '#d8f7ff']); rainbow(W * .5, G - 10 * u, Math.min(W * .56, G * .72), 13 * u);
      hills(W, G, 70 * u, 22 * u, 90 * u, 1, '#8fe08a'); hills(W, G, 34 * u, 16 * u, 60 * u, 3, '#54cf62');
      const r = seeded(7); for (let i = 0; i < W / (74 * u); i++) { const x = (i + r()) * 74 * u, s = (.7 + r() * .5) * u; rect(x - 5 * s, G - 44 * s, 10 * s, 46 * s, '#9a6236'); [[0, -66, 24], [-17, -52, 18], [17, -52, 18]].forEach(([a, b, q]) => dot(x + a * s, G + b * s, q * s, i % 3 === 1 ? '#ff9ac9' : '#2cb552')); }
      ground(W, H, G, '#6be04f', '#26a644', '#b4f77a'); for (let i = 0; i < W * H / 9000; i++) flower(r() * W, G + 24 * u + r() * (H - G), (.7 + r() * .6) * u, pick(['#ff5fb4', '#fff', '#ffd23e', '#b77dff']));
    } },
  { song: 'b', sun: '#fff06a', cloud: '#fff', paint(W, H, G, u) { // laundry day
      sky(W, G, ['#ff9ad8', '#ffc9e6', '#fff1c9']);
      ['#ffb35c', '#7fd6ff', '#ff8fb0', '#a6e67a', '#c7a2ff'].forEach((q, i, a) => { const w = Math.max(W / a.length, 110 * u), x = i * w, h = (120 + (i % 2) * 46) * u; if (x > W) return; rect(x + 5 * u, G - h, w - 10 * u, h, q); c.beginPath(); c.moveTo(x - 2 * u, G - h); c.lineTo(x + w / 2, G - h - 48 * u); c.lineTo(x + w + 2 * u, G - h); c.fillStyle = shade(q, -.3); c.fill(); [.28, .66].forEach(k => { rect(x + w * k - 11 * u, G - h + 20 * u, 26 * u, 30 * u, '#fff', 5 * u); rect(x + w * k - 7 * u, G - h + 24 * u, 18 * u, 22 * u, '#8fe0ff', 3 * u); }); });
      const y = G - 212 * u, sag = 20 * u; c.beginPath(); c.moveTo(-10, y); c.quadraticCurveTo(W / 2, y + sag * 2, W + 10, y); c.lineWidth = 3 * u; c.strokeStyle = '#7a4a86'; c.stroke();
      const n = Math.ceil(W / (62 * u)); for (let i = 0; i < n; i++) { const x = (i + .5) * W / n, k = x / W, yy = y + 4 * sag * k * (1 - k), q = RAINBOW[i % 7], s = u; if (i % 3 === 0) { rect(x - 17 * s, yy, 34 * s, 38 * s, q, 4 * s); rect(x - 27 * s, yy, 54 * s, 14 * s, q, 4 * s); star(x, yy + 22 * s, 8 * s, '#fff', 0); } else if (i % 3 === 1) { rect(x - 15 * s, yy, 13 * s, 40 * s, q, 3 * s); rect(x + 2 * s, yy, 13 * s, 40 * s, q, 3 * s); rect(x - 15 * s, yy, 30 * s, 15 * s, q, 3 * s); } else { rect(x - 7 * s, yy, 13 * s, 34 * s, q, 4 * s); rect(x - 17 * s, yy + 24 * s, 23 * s, 13 * s, q, 6 * s); rect(x - 7 * s, yy + 7 * s, 13 * s, 5 * s, '#fff'); } }
      for (let x = 0; x < W; x += 26 * u) { rect(x + 2 * u, G - 48 * u, 21 * u, 50 * u, '#fff', 5 * u); tri(x + 12.5 * u, G - 46 * u, 10.5 * u, 11 * u, '#fff'); } rect(0, G - 34 * u, W, 7 * u, '#e4d5f2'); rect(0, G - 15 * u, W, 7 * u, '#e4d5f2');
      ground(W, H, G, '#a5e84c', '#4bb03a', '#d8ff8a'); const r = seeded(3); for (let i = 0; i < 9; i++) flower(r() * W, G + 26 * u + r() * (H - G), u, '#ff5fb4');
    } },
  { song: 'a', sun: '#fff06a', cloud: '#fff', paint(W, H, G, u) { // beach
      sky(W, G, ['#19b4ff', '#74dcff', '#fff0c2']); const hz = G - 74 * u;
      const g = c.createLinearGradient(0, hz, 0, G); g.addColorStop(0, '#0d8fe0'); g.addColorStop(1, '#4ff0e0'); c.fillStyle = g; c.fillRect(0, hz, W, G - hz);
      const r = seeded(11); for (let i = 0; i < W / 26; i++) { const x = r() * W, y = hz + 8 * u + r() * (G - hz - 18 * u); line([[x, y], [x + 16 * u, y]], 3 * u, 'rgba(255,255,255,.6)'); }
      c.save(); c.translate(W * .62, hz + 10 * u); c.scale(u, u); rect(-2, -54, 4, 50, '#8a5a34'); c.beginPath(); c.moveTo(4, -54); c.lineTo(40, -12); c.lineTo(4, -12); c.fillStyle = '#ff3b4e'; c.fill(); c.beginPath(); c.moveTo(-5, -50); c.lineTo(-30, -12); c.lineTo(-5, -12); c.fillStyle = '#fff'; c.fill(); c.beginPath(); c.moveTo(-36, -7); c.lineTo(44, -7); c.lineTo(30, 10); c.lineTo(-26, 10); c.fillStyle = '#9b4dff'; c.fill(); c.restore();
      const palm = (x, s, d) => { c.save(); c.translate(x, G + 6); c.scale(s * d, s); curve(0, 0, 8, -90, 36, -160, 17, '#b0713a'); for (let i = 1; i < 8; i++) curve(-6 + i * i * .5, -i * 20, 4 + i * i * .5, -i * 20 + 5, 14 + i * i * .5, -i * 20, 3, '#8a5228'); ['#1fa850', '#2cc863', '#1fa850', '#2cc863', '#1fa850'].forEach((q, i) => { const a = -2.9 + i * .7; c.beginPath(); c.moveTo(36, -160); const ex = 36 + Math.cos(a) * 84, ey = -146 + Math.sin(a) * 50; c.quadraticCurveTo(36 + Math.cos(a) * 50, -200 + Math.sin(a) * 30, ex, ey); c.quadraticCurveTo(36 + Math.cos(a) * 34, -164 + Math.sin(a) * 24, 36, -160); c.fillStyle = q; c.fill(); }); dot(30, -152, 9, '#7a4524'); dot(44, -150, 9, '#8f552e'); c.restore(); };
      palm(W * .07, u, 1); palm(W * .95, u * 1.15, -1);
      ground(W, H, G, '#ffe08a', '#ffb95c', '#fff3c4'); for (let i = 0; i < W * H / 12000; i++) { const x = r() * W, y = G + 26 * u + r() * (H - G); if (i % 3) dot(x, y, 2.5 * u, '#eda24a'); else star(x, y, 9 * u, pick(['#ff7a5c', '#ff5fb4', '#9b7dff']), 0, r() * 3); }
    } },
  { song: 'b', sun: '#ffe27a', cloud: '#ffd3ec', paint(W, H, G, u) { // big city at sundown
      sky(W, G, ['#5b3df0', '#ff5fa8', '#ffb35c']); const r = seeded(5);
      [['#b04fd0', 1.25, 52], ['#6a3bc4', 1, 66], ['#3b2a96', .62, 78]].forEach(([q, k, w], l) => { for (let x = -20 * u; x < W; x += w * u) { const h = (90 + r() * 130) * k * u; rect(x, G - h, (w - 5) * u, h + 4, q); if (r() < .35) rect(x + w * .4 * u, G - h - 22 * u, 5 * u, 24 * u, q); if (l) for (let a = 9; a < w - 18; a += 15) for (let b = 12; b < h / u - 12; b += 19) if (r() < .62) rect(x + a * u, G - h + b * u, 8 * u, 10 * u, pick(['#ffe27a', '#ffd23e', '#8ff0ff', '#ff9ad8']), 1.5 * u); } });
      ground(W, H, G, '#6a5cc8', '#3f2f92', '#a59bff'); for (let x = 0; x < W; x += 74 * u) rect(x + 14 * u, G + 40 * u, 44 * u, 8 * u, '#ffd23e', 4 * u);
    } },
  { song: 'a', sun: '#fffbe0', cloud: '#eaf6ff', snow: true, paint(W, H, G, u) { // snowy mountain
      sky(W, G, ['#3a2fb8', '#4f8cff', '#a8ecff']);
      [['#5cffc0', .2], ['#7de8ff', .29], ['#d08cff', .38]].forEach(([q, k], i) => { c.save(); c.globalAlpha = .45; c.beginPath(); for (let x = 0; x <= W; x += 12) c.lineTo(x, G * k + Math.sin(x / (70 * u) + i * 2) * 18 * u); c.lineWidth = 24 * u; c.lineCap = 'round'; c.strokeStyle = q; c.stroke(); c.restore(); });
      const m = (x, w, h, q) => { tri(x, G, w, h, q); c.beginPath(); c.moveTo(x, G - h); c.lineTo(x + w * .34, G - h * .66); c.lineTo(x + w * .16, G - h * .72); c.lineTo(x, G - h * .6); c.lineTo(x - w * .16, G - h * .73); c.lineTo(x - w * .34, G - h * .66); c.closePath(); c.fillStyle = '#fff'; c.fill(); };
      for (let x = 40 * u; x < W + 100 * u; x += 190 * u) { m(x, 130 * u, 230 * u, '#7c8cf0'); m(x + 100 * u, 105 * u, 165 * u, '#9db4ff'); }
      hills(W, G, 20 * u, 8 * u, 60 * u, 1, '#d8efff'); const r = seeded(9); for (let i = 0; i < W / (56 * u); i++) { const x = (i + r() * .7) * 56 * u, s = (.7 + r() * .5) * u; rect(x - 4 * s, G - 12 * s, 8 * s, 14 * s, '#7a4a2c'); [0, 1, 2].forEach(j => { tri(x, G - (10 + j * 19) * s, (28 - j * 6) * s, 34 * s, '#119a72'); tri(x, G - (29 + j * 19) * s, (11 - j * 2) * s, 15 * s, '#fff'); }); }
      ground(W, H, G, '#ffffff', '#a9d8ff', '#e2f5ff'); for (let i = 0; i < W * H / 14000; i++) { const x = r() * W, y = G + 24 * u + r() * (H - G); curve(x, y, x + 18 * u, y - 9 * u, x + 36 * u, y, 4 * u, '#c4e6ff'); }
    } },
  { song: 'boss', sun: '#ffb52e', cloud: '#d97bff', embers: true, paint(W, H, G, u) { // dragon's castle
      sky(W, G, ['#3d1a8f', '#c22f9c', '#ff7a3c', '#ffd23e']); const r = seeded(4); for (let i = 0; i < 26; i++) star(r() * W, r() * G * .4, (3 + r() * 4) * u, '#fff6b8', 0);
      const v = W * .16; c.beginPath(); c.moveTo(v - 130 * u, G); c.lineTo(v - 26 * u, G - 170 * u); c.lineTo(v + 26 * u, G - 170 * u); c.lineTo(v + 130 * u, G); c.fillStyle = '#7a2a6a'; c.fill(); c.beginPath(); c.moveTo(v - 26 * u, G - 172 * u); c.lineTo(v + 26 * u, G - 172 * u); c.lineTo(v + 34 * u, G - 128 * u); c.lineTo(v + 16 * u, G - 146 * u); c.lineTo(v + 6 * u, G - 106 * u); c.lineTo(v - 8 * u, G - 142 * u); c.lineTo(v - 30 * u, G - 122 * u); c.fillStyle = '#ff9a1f'; c.fill();
      c.save(); c.translate(W * .7, G + 2); c.scale(u * 1.1, u * 1.1); const st = '#6f59d9', dk = '#5a45bd';
      const tower = (x, w, h, f) => { rect(x - w / 2, -h, w, h, st); rect(x + w / 6, -h, w / 3, h, dk); tri(x, -h + 2, w * .72, 52, f); line([[x, -h - 48], [x, -h - 74]], 3, '#fff'); tri(x + 11, -h - 60, 11, 14, '#ffd23e'); rect(x - 6, -h + 18, 12, 20, '#ffe27a', 6); };
      tower(-86, 42, 150, '#ff3b7e'); tower(86, 42, 150, '#ff3b7e'); rect(-86, -96, 172, 96, st); for (let x = -80; x < 80; x += 24) rect(x, -110, 14, 16, st); tower(0, 58, 206, '#ff3b7e'); rect(-24, -58, 48, 58, '#3d1a5f', 22); rect(-24, -28, 48, 28, '#3d1a5f'); c.restore();
      hills(W, G, 12 * u, 9 * u, 40 * u, 2, '#8a2f7a');
      ground(W, H, G, '#a83f8a', '#5a1f7a', '#ffb35c'); for (let i = 0; i < W * H / 14000; i++) { const x = r() * W, y = G + 24 * u + r() * (H - G); c.beginPath(); c.ellipse(x, y, 20 * u, 7 * u, 0, 0, TAU); c.fillStyle = i % 2 ? '#ff8a3c' : '#c456a6'; c.fill(); }
    } }
];
