// Drawing kit: every picture in the game is made of these few shapes.
let c = null; // the canvas context everything draws into
const OUT = '#2a1846'; // outline colour
const TAU = Math.PI * 2;
const RAINBOW = ['#ff3b4e', '#ff9a1f', '#ffd93b', '#3bd65c', '#2fa8ff', '#9b4dff', '#ff5fc4'];

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];
const ease = k => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); };
const popIn = k => { k = clamp(k, 0, 1); return Math.max(0, 1 + 2.7 * Math.pow(k - 1, 3) + 1.7 * Math.pow(k - 1, 2)); }; // never below 0: a negative radius is an error

const _sh = {};
function shade(hex, a) { // a<0 darker, a>0 lighter
  const key = hex + a;
  if (_sh[key]) return _sh[key];
  const n = parseInt(hex.slice(1), 16), t = a < 0 ? 0 : 255, k = Math.abs(a);
  const f = v => Math.round(v + (t - v) * k).toString(16).padStart(2, '0');
  return _sh[key] = '#' + f(n >> 16 & 255) + f(n >> 8 & 255) + f(n & 255);
}
function withCtx(ctx, fn) { const old = c; c = ctx; try { fn(); } finally { c = old; } }
function at(x, y, rot, sx, sy, fn) { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); }

function paint(fill, lw = 5) {
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (lw) { c.lineWidth = lw; c.strokeStyle = OUT; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); }
}
function ell(x, y, rx, ry, fill, lw = 5, rot = 0) { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); paint(fill, lw); }
function boxPath(x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
function box(x, y, w, h, r, fill, lw = 5) { boxPath(x, y, w, h, r); paint(fill, lw); }
function poly(pts, fill, lw = 5) { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); paint(fill, lw); }
const _paths = {};
function svg(d, fill, lw = 5) {
  const p = _paths[d] || (_paths[d] = new Path2D(d));
  if (fill) { c.fillStyle = fill; c.fill(p); }
  if (lw) { c.lineWidth = lw; c.strokeStyle = OUT; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(p); }
}
function line(pts, w, col = OUT) { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.lineWidth = w; c.strokeStyle = col; c.lineCap = c.lineJoin = 'round'; c.stroke(); }
function curve(x1, y1, qx, qy, x2, y2, w, col = OUT) { c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(qx, qy, x2, y2); c.lineWidth = w; c.strokeStyle = col; c.lineCap = 'round'; c.stroke(); }
function limb(x1, y1, x2, y2, bend, w, col) { // a noodly arm or leg with an outline
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
  const k = bend * Math.max(0, 1 - L / 110), qx = mx - dy / L * k, qy = my + dx / L * k;
  curve(x1, y1, qx, qy, x2, y2, w + 9, OUT); curve(x1, y1, qx, qy, x2, y2, w, col);
}
function starPath(x, y, R, r, n = 5, rot = 0) {
  c.beginPath();
  for (let i = 0; i < n * 2; i++) { const a = rot - Math.PI / 2 + i * Math.PI / n, q = i % 2 ? r : R; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
  c.closePath();
}
function star(x, y, R, fill, lw = 5, rot = 0) { starPath(x, y, R, R * .5, 5, rot); paint(fill, lw); }
function burst(x, y, R, fill, lw = 5, rot = 0, n = 11) { starPath(x, y, R, R * .7, n, rot); paint(fill, lw); }
function heart(x, y, s, fill, lw = 4) {
  c.beginPath(); c.moveTo(x, y + s * .9);
  c.bezierCurveTo(x - s * 1.5, y - s * .1, x - s * .9, y - s * 1.1, x, y - s * .35);
  c.bezierCurveTo(x + s * .9, y - s * 1.1, x + s * 1.5, y - s * .1, x, y + s * .9); paint(fill, lw);
}
function spiral(x, y, r, t, w = 3, col = OUT) {
  c.beginPath(); for (let i = 0; i <= 22; i++) { const a = i * .55 + t, q = r * i / 22; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
  c.lineWidth = w; c.strokeStyle = col; c.lineCap = 'round'; c.stroke();
}
function rays(x, y, R, t, cols, n = 14, alpha = 1) {
  c.save(); c.globalAlpha *= alpha;
  for (let i = 0; i < n; i++) {
    c.beginPath(); c.moveTo(x, y); c.arc(x, y, R, t + i * TAU / n, t + (i + 1.02) * TAU / n); c.closePath();
    c.fillStyle = cols[i % cols.length]; c.fill();
  }
  c.restore();
}

// Chunky balloon letters, drawn as strokes so they look the same on every phone.
const O_ = 'M4.2 0A4.2 5 0 1 0 4.2 10A4.2 5 0 1 0 4.2 0Z', P_ = 'M0 10V0H3.5A3 3 0 0 1 3.5 6H0';
const GLYPH = {
  A: [8, 'M0 10L4 0L8 10M1.6 6.5H6.4'], B: [6.6, 'M0 0V10M0 0H3.6A2.4 2.4 0 0 1 3.6 4.8H0M3.6 4.8H4A2.6 2.6 0 0 1 4 10H0'],
  C: [7.4, 'M7.2 1.9A4.2 5 0 1 0 7.2 8.1'], D: [7.5, 'M0 0V10H2.5A5 5 0 0 0 2.5 0H0'], E: [5.8, 'M5.8 0H0V10H5.8M0 5H5'], F: [5.8, 'M5.8 0H0V10M0 5H5'],
  G: [8, 'M7.2 1.9A4.2 5 0 1 0 8 6.2H5'], H: [7, 'M0 0V10M7 0V10M0 5H7'], I: [0, 'M0 0V10'], J: [5, 'M5 0V7A2.5 3 0 0 1 0 7'],
  K: [6.6, 'M0 0V10M6.4 0L0 6M2.4 4L6.6 10'], L: [5.4, 'M0 0V10H5.4'], M: [9, 'M0 10V0L4.5 6L9 0V10'], N: [7, 'M0 10V0L7 10V0'], O: [8.4, O_],
  P: [6.5, P_], Q: [8.4, O_ + 'M5.6 7L8.4 10.4'], R: [6.8, P_ + 'M3 6L6.8 10'], S: [6.4, 'M6 1.7C5 -.6 .4 -.6 .4 2.4C.4 5.4 6.4 4.4 6.4 7.5C6.4 10.8 1 10.7 0 8.2'],
  T: [7, 'M0 0H7M3.5 0V10'], U: [7, 'M0 0V6.5A3.5 3.5 0 0 0 7 6.5V0'], V: [8, 'M0 0L4 10L8 0'], W: [11, 'M0 0L2.8 10L5.5 2L8.2 10L11 0'],
  X: [7, 'M0 0L7 10M7 0L0 10'], Y: [7.4, 'M0 0L3.7 5L7.4 0M3.7 5V10'], Z: [7, 'M0 0H7L0 10H7'], '!': [0, 'M0 0V6.2M0 9.9V10'], '?': [6, 'M0 2C.5 -1 6 -1 6 2.6C6 5 3 4.6 3 6.6M3 9.9V10'], ' ': [2, ''],
  0: [7, 'M3.5 0A3.5 5 0 1 0 3.5 10A3.5 5 0 1 0 3.5 0Z'], 1: [2.6, 'M0 2L2.6 0V10'], 2: [6, 'M0 2.4C.4 -1 6 -1 6 2.8C6 5 2 7.4 0 10H6'], 3: [6, 'M.2 1.4C1.6 -.8 5.8 -.4 5.6 2.4C5.4 4.4 3.6 4.7 2.4 4.7C4 4.7 6 5.2 6 7.2C6 10.6 1.4 10.8 0 8.6'], 4: [6.6, 'M5 10V0L0 7H6.6'], 5: [6, 'M5.6 0H.8L.4 4.6C2 3.4 6 3.6 6 6.8C6 10.4 1.4 10.8 0 8.6'], 6: [6.2, 'M5.4 .6C1.6 1.2 0 4 0 7C0 11 6.2 11 6.2 7C6.2 3.4 1 3.4 0 6.6'], 7: [6, 'M0 0H6L2 10'],
  8: [6.2, 'M3.1 4.6C0 4 .2 0 3.1 0C6 0 6.2 4 3.1 4.6C-.8 5.4 -.6 10 3.1 10C6.8 10 7 5.4 3.1 4.6Z'], 9: [6.2, 'M.8 9.4C4.6 8.8 6.2 6 6.2 3C6.2 -1 0 -1 0 3C0 6.6 5.2 6.6 6.2 3.4'], '=': [6, 'M0 3.4H6M0 7H6'], '+': [6, 'M3 2V8M0 5H6']
};
const _gl = {}, GAP = 4.1;
const glyph = ch => _gl[ch] || (_gl[ch] = new Path2D(GLYPH[ch][1]));
function txtW(s, size) { let w = -GAP; for (const ch of s) w += GLYPH[ch][0] + GAP; return w * size / 10; }
// fill: one colour, or a list to use one per letter. max: shrink to fit. wob: bounce, t: time.
function txt(s, x, y, size, fill = '#fff', o = {}) {
  let k = size / 10, W = txtW(s, size) + 5.4 * k;
  if (o.max && W > o.max) { size *= o.max / W; k = size / 10; W = o.max; }
  const passes = [[5.4, OUT, 0], [2.7, null, 0]]; if (o.drop) passes.unshift([5.4, OUT, o.drop]);
  for (const [lw, col, dy] of passes) {
    let px = x - txtW(s, size) / 2, i = 0;
    for (const ch of s) {
      const w = GLYPH[ch][0];
      if (ch !== ' ') {
        c.save(); c.translate(px + w * k / 2, y + dy + (o.wob ? Math.sin((o.t || 0) * 5 + i * .8) * o.wob : 0));
        if (o.tilt) c.rotate((i % 2 ? 1 : -1) * o.tilt); c.scale(k, k); c.translate(-w / 2, -5);
        c.lineCap = c.lineJoin = 'round'; c.lineWidth = lw; c.strokeStyle = col || (Array.isArray(fill) ? fill[i % fill.length] : fill); c.stroke(glyph(ch));
        if (!col && size > 24) { c.globalAlpha *= .5; c.lineWidth = .6; c.strokeStyle = '#fff'; c.translate(-.55, -.55); c.stroke(glyph(ch)); }
        c.restore(); i++;
      }
      px += (w + GAP) * k;
    }
  }
}
