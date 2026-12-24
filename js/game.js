// Hero Bonk: screens, fighting, and input.
const cv = document.getElementById('game'), g2 = cv.getContext('2d');
let VW = 0, VH = 0, DPR = 1, safe = { t: 0, r: 0, b: 0, l: 0 }, L = {}, T = 0, maxDPR = 2; // T = running clock

/* ---------- saved progress ---------- */
const save = { hero: 'super', cols: {}, wins: [], tut: 0, lvl: 0, mute: false, seen: [], wear: {}, spark: 'star', pal: null };
try { Object.assign(save, JSON.parse(localStorage.getItem('hero-bonk') || '{}')); } catch (e) { /* private mode */ }
if (!HEROES[save.hero]) save.hero = 'super';
const store = () => { try { localStorage.setItem('hero-bonk', JSON.stringify(save)); } catch (e) { /* private mode */ } };
const N = GRUMPS.length, WORLDS = [{ say: 'Rainbow Land!', bg: 'map' }, { say: 'Wild Island!', bg: 'map1' }, { say: 'Spooky Castle! Boo!', bg: 'map2' }, { say: 'Outer space! Blast off!', bg: 'map3' }], worldOf = i => Math.floor(i / 6); // six grumps to a world, the last one is the boss
const fill = a => { a = Array.isArray(a) ? a : []; while (a.length < N) a.push(0); return a; }; save.wins = fill(save.wins); if (!save.wear || typeof save.wear !== 'object') save.wear = {}; if (!SPARKS[save.spark]) save.spark = 'star';
const hues = []; for (let i = 0; i < 48; i++) { const f = n => { const k = (n + i / 4) % 12; return Math.round(255 * (.6 - .4 * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); }; hues.push('#' + f(0) + f(8) + f(4)); }
const paintOf = q => q === 'rainbow' ? hues[Math.floor(T * 14) % 48] : q, colOf = id => paintOf(SUITS[save.cols[id] === undefined ? HEROES[id].col : save.cols[id]]);
wearOf = id => { const w = save.wear[id] || {}; return { trim: w.trim === undefined ? null : w.trim === 13 ? hues[(Math.floor(T * 14) + 24) % 48] : SUITS[w.trim], hat: HATS[w.hat] ? w.hat : null, face: FACES[w.face] ? w.face : null }; };
const beaten = () => { let n = 0; while (n < N && save.wins[n]) n++; return n; };
const locked = id => (HEROES[id].unlock || 0) > beaten();
Snd.muted = save.mute;

/* ---------- how spicy: 1 to 4 peppers ---------- */
// hp: monster health. tell: warning before an attack. every: rest between attacks. gap, speed: shots. lunge: charge time. dizzy: seconds dizzy after a block.
// more: extra shots. mix: random attacks and rhythm. chain: chance and most follow-up attacks. fake: chance of a pretend attack. floor: fastest the self-adjusting may go.
// hold: seconds a shield lasts (0 = forever). timed: only a well-timed shield is free. tired: wait before the next shield. loon: seconds between balloons.
const LEVELS = [
  { name: 'EASY', say: 'One pepper! Easy!', col: '#2ecc57', hp: 1, tell: 1, every: 1, gap: 1, speed: 1, lunge: 1, dizzy: 2.4, more: 0, mix: false, chain: [0, 0], fake: 0, floor: .68, hold: 0, timed: false, tired: 0, loon: 9 },
  { name: 'MEDIUM', say: 'Two peppers! Medium!', col: '#ffb52e', hp: 1.3, tell: .82, every: .75, gap: .9, speed: 1.15, lunge: .92, dizzy: 2.2, more: 0, mix: false, chain: [0, 0], fake: 0, floor: .72, hold: 0, timed: false, tired: 0, loon: 9 },
  { name: 'HARD', say: 'Three peppers! Hard!', col: '#ff7a1f', hp: 1.7, tell: .55, every: .6, gap: .75, speed: 1.4, lunge: .75, dizzy: 1.8, more: 1, mix: true, chain: [.45, 1], fake: 0, floor: .8, hold: 1.6, timed: false, tired: .7, loon: 14 },
  { name: 'EXPERT', say: 'Four peppers! Super spicy!', col: '#ff3b4e', hp: 2.2, tell: .36, every: .45, gap: .65, speed: 1.75, lunge: .62, dizzy: 1.4, more: 1, mix: true, chain: [.65, 2], fake: .35, floor: .85, hold: .45, timed: true, tired: .5, loon: 22 }
];
save.lvl = clamp(Math.round(save.lvl) || 0, 0, 3);
if (!Array.isArray(save.lw) || save.lw.length !== 4) save.lw = LEVELS.map((_, i) => i ? [] : save.wins.slice()); // wins per level
save.lw = save.lw.map(fill);
if (!Array.isArray(save.ez) || save.ez.length !== 4) save.ez = [save.ease || 0, 0, 0, 0]; // how much each level has eased off (or sped up) for this player
delete save.ease;
const best = i => { for (let l = 3; l >= 0; l--) if (save.lw[l][i]) return l + 1; return 0; }; // most peppers this monster was beaten on
function pepper(x, y, z, on = true) { // about 30 wide, 40 tall at z = 1
  at(x, y, .35, z, z, () => { svg('M-9 -9Q0 -15 9 -9Q12 8 -2 22Q-9 27 -13 21Q-5 14 -9 -9Z', on ? '#ff3b4e' : '#9a8fc0', 5); if (on) curve(3, -4, 4, 5, -1, 12, 3.5, '#ffb0b8'); svg('M-10 -8Q-6 -16 -2 -14Q-2 -20 4 -24Q8 -23 6 -19Q3 -17 3 -14Q8 -15 10 -8Q0 -4 -10 -8Z', on ? '#2ecc57' : '#7d72a6', 4); });
}
const peppers = (n, x, y, z, all) => { const m = all ? 4 : n; for (let i = 0; i < m; i++) pepper(x + (i - (m - 1) / 2) * 29 * z, y, z, i < n); };

/* ---------- layout ---------- */
function resize() {
  VW = window.innerWidth; VH = window.innerHeight; DPR = Math.min(window.devicePixelRatio || 1, maxDPR);
  cv.width = Math.round(VW * DPR); cv.height = Math.round(VH * DPR);
  const s = getComputedStyle(document.getElementById('safe')); safe = { t: parseFloat(s.paddingTop) || 0, r: parseFloat(s.paddingRight) || 0, b: parseFloat(s.paddingBottom) || 0, l: parseFloat(s.paddingLeft) || 0 };
  const port = VH > VW * 1.05, k = port ? clamp(Math.min(VW / 390, VH / 720), .72, 1.7) : clamp(VH / 390, .8, 1.5), B = VH - safe.b, R = VW - safe.r, l = safe.l;
  L = port ? {
    port, k, GY: B - 292 * k, btns: { hit: { x: R - 96 * k, y: B - 102 * k, r: 76 * k }, shield: { x: l + 66 * k, y: B - 74 * k, r: 50 * k }, jump: { x: l + 66 * k, y: B - 190 * k, r: 50 * k }, super: { x: VW / 2 - 6 * k, y: B - 218 * k, r: 45 * k } }
  } : {
    port, k, GY: B - 58 * k, btns: { hit: { x: R - 82 * k, y: B - 84 * k, r: 67 * k }, shield: { x: l + 58 * k, y: B - 146 * k, r: 47 * k }, jump: { x: l + 142 * k, y: B - 58 * k, r: 47 * k }, super: { x: R - 60 * k, y: B - 210 * k, r: 43 * k } }
  };
  L.S = port ? Math.min(VW / 470, (L.GY - safe.t - 90) / 300) : Math.min(VW / 620, (L.GY - safe.t - 44) / 262, 2.4);
  L.top = -(L.GY + 26 * L.S - safe.t) / L.S; L.shift = port ? 0 : 26; // highest visible point in fight units
  L.u = clamp(Math.min(VW, VH) / 400, .75, 2);
  bgKey = '';
}
let bgCv = document.createElement('canvas'), bgKey = '';
function drawBg(i) {
  const key = i + '|' + VW + '|' + VH, G = typeof i === 'number' ? L.GY : VH * .74;
  if (key !== bgKey) {
    bgKey = key; bgCv.width = cv.width; bgCv.height = cv.height; const x = bgCv.getContext('2d'); x.scale(DPR, DPR);
    withCtx(x, () => typeof i === 'number' ? STAGES[i].paint(VW, VH, G, L.u) : MENUBG[i](VW, VH, G, L.u));
  }
  c.drawImage(bgCv, 0, 0, VW, VH);
}
const MENUBG = {
  map(W, H) {
    const u = L.u; sky(W, H, ['#25b6ff', '#8be4ff', '#d3f9c4']); const r = seeded(21);
    for (let i = 0; i < W * H / 15000; i++) cloud(r() * W, r() * H, (.5 + r() * .7) * u, '#e9f9ff');
  },
  map1(W, H) { // leaves and palms
    const u = L.u, r = seeded(22); sky(W, H, ['#18b8c8', '#6fe0a8', '#e8f7a0']); for (let i = 0; i < W * H / 9000; i++) frond(r() * W, r() * H, (.4 + r() * .6) * u, r() < .5 ? 1 : -1, ['rgba(20,140,80,.35)', 'rgba(60,190,90,.35)', 'rgba(255,255,255,.2)'][i % 3]);
  },
  map2(W, H) { // moonlight and bats
    const u = L.u, r = seeded(23); sky(W, H, ['#2a1f6a', '#6a3fa8', '#d87ac0']); starry(W, H, r, 110); dot(W * .2, H * .2, 46 * u, '#fff3c0'); dot(W * .2 - 12 * u, H * .2 - 8 * u, 8 * u, '#f2dfa0'); dot(W * .2 + 16 * u, H * .2 + 12 * u, 11 * u, '#f2dfa0');
    for (let i = 0; i < W * H / 26000; i++) { const x = r() * W, y = r() * H, s = (.5 + r() * .6) * u; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 14 * s, y - 16 * s, x + 30 * s, y - 8 * s); c.quadraticCurveTo(x + 18 * s, y - 2 * s, x + 14 * s, y + 8 * s); c.quadraticCurveTo(x, y + 2 * s, x - 14 * s, y + 8 * s); c.quadraticCurveTo(x - 18 * s, y - 2 * s, x - 30 * s, y - 8 * s); c.quadraticCurveTo(x - 14 * s, y - 16 * s, x, y); c.fillStyle = 'rgba(30,16,70,.5)'; c.fill(); }
  },
  map3(W, H) { // stars and planets
    const u = L.u, r = seeded(24); sky(W, H, ['#0d0a3a', '#2f1f86', '#8a3fb8']); starry(W, H * 1.1, r, 220); planet(W * .16, H * .3, 30 * u, '#ff9a5c', '#ffc48a', '#ffe3a8'); planet(W * .84, H * .56, 24 * u, '#4fd2ff', '#a8ecff'); planet(W * .3, H * .74, 18 * u, '#8dff9a', '#4fc97a'); planet(W * .6, H * .1, 16 * u, '#ff7ab8', '#ffc0dc', '#fff');
  },
  pick(W, H) { const g = c.createLinearGradient(0, 0, W, H); ['#ff5fb4', '#9b4dff', '#2f86ff'].forEach((q, i) => g.addColorStop(i / 2, q)); c.fillStyle = g; c.fillRect(0, 0, W, H); const r = seeded(8); for (let i = 0; i < 40; i++) star(r() * W, r() * H, 5 + r() * 12, 'rgba(255,255,255,.18)', 0, r() * 3); }
};

/* ---------- buttons and touch ---------- */
let hits = [], press = {}, held = {}, keyHeld = {}; // press: pointer id -> button
function hot(b) { hits.push(b); const p = Object.values(press).some(q => q.id === b.id) || keyHeld[b.id]; return p; }
function findHit(x, y) {
  let best = null, bd = 1;
  for (const b of hits) { const d = b.r ? Math.hypot(x - b.x, y - b.y) / (b.r * (b.pad || 1.22)) : (Math.abs(x - b.x) < b.w / 2 && Math.abs(y - b.y) < b.h / 2 ? .9 : 9); if (d < bd) { bd = d; best = b; } }
  return best;
}
cv.addEventListener('pointerdown', ev => {
  ev.preventDefault(); Snd.unlock(); if (wipe) return; const b = findHit(ev.clientX, ev.clientY);
  if (b) { press[ev.pointerId] = b; if (b.down) b.down(); else Snd.play('tap'); } else if (screen.tap) screen.tap(ev.clientX, ev.clientY);
});
const release = (ev, ok) => { Snd.unlock(); const b = press[ev.pointerId]; delete press[ev.pointerId]; if (b) { if (b.up) b.up(); if (ok && b.fire && !wipe) b.fire(); } };
window.addEventListener('pointerup', ev => release(ev, true)); window.addEventListener('pointercancel', ev => release(ev, false));
['contextmenu', 'gesturestart', 'dblclick', 'selectstart'].forEach(n => document.addEventListener(n, e => e.preventDefault()));
document.addEventListener('touchmove', e => e.preventDefault(), { passive: false }); document.addEventListener('touchend', () => Snd.unlock());
const KEYS = { ArrowRight: 'hit', KeyX: 'hit', KeyF: 'hit', ArrowUp: 'jump', Space: 'jump', ArrowDown: 'shield', ArrowLeft: 'shield', KeyZ: 'shield', KeyS: 'super', Enter: 'super' };
window.addEventListener('keydown', ev => {
  const k = KEYS[ev.code]; if (ev.code === 'Escape' && screen === FIGHT && F.phase === 'fight') F.paused = !F.paused; if (!k) return; ev.preventDefault(); Snd.unlock(); if (ev.repeat || wipe) return;
  const m = hits.find(h => h.main); if (m && (k === 'super' || k === 'jump' || k === 'hit')) { Snd.play('tap'); m.fire(); return; }
  if (screen === FIGHT) { keyHeld[k] = true; act(k); }
});
window.addEventListener('keyup', ev => { const k = KEYS[ev.code]; if (k) { delete keyHeld[k]; held[k] = false; } });
document.addEventListener('visibilitychange', () => { if (document.hidden) { Snd.sleep(); press = {}; held = {}; keyHeld = {}; if (screen === FIGHT && F.phase === 'fight') F.paused = true; } else Snd.unlock(); });
window.addEventListener('resize', resize); window.addEventListener('orientationchange', () => setTimeout(resize, 250));

function button(b, col, icon, o = {}) { // big squishy round button
  const p = hot(b), r = b.r, d = p ? r * .1 : 0, s = o.pulse ? 1 + .07 * Math.sin(T * 9) : 1;
  if (o.glow) { c.save(); c.globalAlpha = .75; burst(b.x, b.y, r * (1.42 + .1 * Math.sin(T * 9)), '#fff6a8', 0, T * 1.2, 12); c.restore(); }
  at(b.x, b.y, 0, s, s, () => {
    ell(0, r * .12, r, r, shade(col, -.38), 5); ell(0, d - r * .03, r, r, col, 5); c.save(); c.globalAlpha *= .4; ell(-r * .1, d - r * .6, r * .55, r * .2, '#fff', 0); c.restore();
    at(0, d - r * .03, 0, r / 50, r / 50, icon);
  });
}
const ICON = {
  play: () => svg('M-14 -24L26 0L-14 24Z', '#fff', 6), pause: () => { box(-17, -20, 12, 40, 4, '#fff', 5); box(5, -20, 12, 40, 4, '#fff', 5); },
  hit: () => { box(-27, -20, 50, 42, 15, '#fff', 6); [-10, 3].forEach(x => line([[x, -18], [x, -2]], 4.5)); box(-30, -2, 34, 18, 9, '#fff', 5.5); [[34, -24, 46, -34], [37, -6, 52, -8], [34, 12, 47, 20]].forEach(q => line([[q[0], q[1]], [q[2], q[3]]], 5, '#ffe14d')); },
  shield: () => { svg('M-25 -24Q0 -36 25 -24V4Q22 26 0 35Q-22 26 -25 4Z', '#fff', 6); star(0, 0, 14, '#ffd23e', 4.5); },
  jump: () => { svg('M0 -34L26 -6H11V8H-11V-6H-26Z', '#fff', 6); line([[-14, 18], [14, 21], [-14, 27], [14, 31]], 9); line([[-14, 18], [14, 21], [-14, 27], [14, 31]], 4, '#fff'); },
  map: () => { svg('M-28 -18L-9 -26L9 -18L28 -26V18L9 26L-9 18L-28 26Z', '#fff', 5.5); line([[-9, -24], [-9, 16]], 4); line([[9, -16], [9, 24]], 4); star(18, 0, 8, '#ff3b4e', 0); },
  sound: () => { svg('M-28 -10H-14L4 -24V24L-14 10H-28Z', '#fff', 5.5); if (Snd.muted) { line([[14, -10], [32, 10]], 6); line([[32, -10], [14, 10]], 6); } else { curve(13, -10, 20, 0, 13, 10, 5); curve(21, -18, 33, 0, 21, 18, 5); } },
  back: () => svg('M14 -24L-26 0L14 24Z', '#fff', 6), lock: () => { c.beginPath(); c.arc(0, -8, 14, Math.PI, 0); c.lineTo(14, 4); c.moveTo(-14, -8); c.lineTo(-14, 4); c.lineWidth = 14; c.strokeStyle = OUT; c.stroke(); c.lineWidth = 6; c.strokeStyle = '#dfe8f8'; c.stroke(); box(-24, -4, 48, 36, 9, '#ffd23e', 5.5); ell(0, 12, 6, 6, OUT, 0); },
  heart: () => heart(0, 0, 26, '#fff', 6)
};
function soundBtn(x, y, r) { button({ id: 'snd', x, y, r, fire() { Snd.muted = save.mute = !Snd.muted; store(); } }, '#31c8ff', ICON.sound); }
function hand(x, y, side) { // pointing glove, shows what to press (side: comes in from the right)
  const b = Math.abs(Math.sin(T * 5)) * 16; at(x + (side ? b : 0), y - (side ? 0 : b), side ? 1.45 : .12, L.k * 1.15, L.k * 1.15, () => { box(-9, -46, 18, 48, 9, '#fff', 5.5); box(-22, -84, 50, 48, 17, '#fff', 5.5); line([[8, -40], [8, -52]], 4.5); box(-32, -72, 24, 17, 8, '#fff', 5.5); box(-18, -100, 42, 20, 7, '#ff3b4e', 5.5); });
}

/* ---------- particles ---------- */
let parts = [];
function P(type, x, y, o = {}) { if (parts.length < 240) parts.push({ type, x, y, vx: 0, vy: 0, g: 0, life: .7, t: 0, s: 10, rot: 0, vr: 0, col: '#fff', ...o }); }
const spray = (type, x, y, n, sp, o = {}) => { for (let i = 0; i < n; i++) { const a = rnd(TAU), q = sp * rnd(.4, 1); P(type, x, y, { vx: Math.cos(a) * q, vy: Math.sin(a) * q - sp * .3, col: pick(RAINBOW), rot: rnd(6), vr: rnd(-9, 9), s: rnd(9, 17), life: rnd(.45, .9), g: 500, ...o }); } };
const WORDS = ['POW!', 'BAM!', 'BONK!', 'WHAM!', 'BOOP!', 'ZOOM!', 'KABOOM!'];
const word = (s, x, y, size = 40) => {
  if (screen === FIGHT) { const half = VW / L.S / 2 - 6, mid = F.camX + L.shift + F.push, w = txtW(s, 1) * .5 + .62; size = Math.min(size, half * .92 / w); x = clamp(x, mid - half + w * size, mid + half - w * size); } // keep the whole bubble on the screen
  P('word', x, y, { s: size, txt: s, col: pick(['#ffd23e', '#ff5fb4', '#4fe0ff', '#8dff5c', '#ff8a1f']), life: .85, vy: -60, rot: rnd(-.2, .2) });
};
function updParts(dt) { parts = parts.filter(p => (p.t += dt) < p.life); parts.forEach(p => { p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt; }); }
function drawParts() {
  for (const p of parts) {
    const k = p.t / p.life; c.save(); c.globalAlpha = clamp((1 - k) * 2.5, 0, 1); c.translate(p.x, p.y);
    if (p.type === 'word') { const s = popIn(p.t / .18); c.rotate(p.rot); c.scale(s, s); burst(0, 0, txtW(p.txt, p.s) * .5 + p.s * .55, p.col, 6, .2, 13); txt(p.txt, 0, 0, p.s, '#fff', { tilt: .07 }); }
    else { c.rotate(p.rot); if (p.type === 'star' || SPARKS[p.type]) sparkle(p.type, p.s, p.col); else if (p.type === 'conf') rect(-p.s / 2, -p.s / 3, p.s, p.s * .66 * Math.abs(Math.cos(p.t * 8 + p.vr)) + 1, p.col); else if (p.type === 'puff') ell(0, 0, p.s * (1 + k), p.s * (1 + k), p.col, 0); else if (p.type === 'drop') ell(0, 0, p.s * .6, p.s * .6, p.col, 3); else if (p.type === 'ring') { c.beginPath(); c.arc(0, 0, p.s * (.3 + k), 0, TAU); c.lineWidth = 13 * (1 - k) + 2; c.strokeStyle = p.col; c.stroke(); } }
    c.restore();
  }
}
const confetti = (x0, x1, y, n = 26) => { for (let i = 0; i < n; i++) P('conf', rnd(x0, x1), y - rnd(60), { vx: rnd(-50, 50), vy: rnd(60, 180), g: 60, s: rnd(9, 16), life: rnd(1.6, 2.8), vr: rnd(-6, 6), rot: rnd(6), col: pick(RAINBOW) }); };

/* ---------- moving between screens ---------- */
let screen, wipe = null;
function go(s, ...a) { if (wipe) return; wipe = { t: 0, done: false, col: pick(RAINBOW), s, a }; Snd.play('zoom'); }
function setScreen(s, ...a) { parts = []; hits = []; press = {}; held = {}; keyHeld = {}; screen = s; if (s.enter) s.enter(...a); }

/* ---------- title ---------- */
const TITLE = {
  enter() { this.t = 0; Snd.song('title'); const a = HERO_IDS.filter(id => !locked(id)); while (a.length > 4) a.splice(Math.floor(rnd(a.length)), 1); this.who = a; },
  update(dt) { this.t += dt; },
  draw() {
    const cx = VW / 2, G = VH * (L.port ? .7 : .8), R = Math.hypot(VW, VH);
    c.fillStyle = '#ffd23e'; c.fillRect(0, 0, VW, VH); rays(cx, VH * .42, R, T * .12, ['#ff5fb4', '#ffd23e', '#ff8a1f', '#ffd23e', '#9b4dff', '#ffd23e', '#2fa8ff', '#ffd23e', '#3bd65c', '#ffd23e'], 20);
    ell(cx, G + VH * .5, VW * .95, VH * .53, '#4fd65a', 6);
    const s = L.port ? Math.min(VW / 330, VH / 640) : Math.min(VW / 760, VH / 400), H4 = this.who;
    H4.forEach((id, i) => {
      const x = cx + (i - 1.5) * (L.port ? 78 : 118) * s, d = clamp((this.t - i * .13) / .5, 0, 1), y = G + 22 * s + (i === 1 || i === 2 ? 12 * s : 0) - (1 - ease(d)) * VH, st = (T * .5 + i * .27) % 1 < .32 ? 'win' : 'idle', z = s * (L.port ? .68 : .92);
      ell(x, G + 24 * s + (i === 1 || i === 2 ? 12 * s : 0), 40 * z, 9 * z, 'rgba(30,60,30,.3)', 0); at(x, y, 0, z, z, () => { const p = heroPose(id, 'idle', 0, 0, T + i), w = heroPose(id, 'win', 0, 0, T + i); if (st === 'win') { p.y = w.y; p.sq = w.sq; p.hr = w.hr; } drawHero(id, p, colOf(id), T + i, { eye: heroEye(st) }); }); // hop on the spot, arms in, so nobody covers a friend
    });
    const ts = L.port ? Math.min(VW * .19, 92) : Math.min(VH * .2, 110), q = popIn(this.t / .45);
    if (L.port) { at(cx, safe.t + VH * .14, -.05, q, q, () => txt('HERO', 0, 0, ts, ['#ff3b4e', '#2f86ff', '#2ecc57', '#ff8a1f'], { wob: 4, t: T, tilt: .06, drop: ts * .1, max: VW * .86 })); at(cx, safe.t + VH * .14 + ts * 1.45, .04, q, q, () => txt('BONK!', 0, 0, ts * 1.12, ['#ffffff'], { wob: 4, t: T + 1, tilt: .06, drop: ts * .1, max: VW * .92 })); }
    else at(cx, safe.t + VH * .17, -.02, q, q, () => txt('HERO BONK!', 0, 0, ts, ['#ff3b4e', '#2f86ff', '#2ecc57', '#ff8a1f', '#fff'], { wob: 4, t: T, tilt: .06, drop: ts * .1, max: VW * .72 }));
    const r = L.port ? Math.min(74 * L.k, VH * .1) : 50 * L.k;
    button({ id: 'play', main: true, x: L.port ? cx : VW - safe.r - r * 1.7, y: VH - safe.b - r * 1.5, r, fire() { goFull(); Snd.say('Pick your hero!'); go(PICK); } }, '#2ecc57', ICON.play, { pulse: true, glow: true });
    soundBtn(VW - safe.r - 36, safe.t + 36, 24);
  },
  tap(x, y) { spray('star', x, y, 8, 260); Snd.play('pop'); }
};
function goFull() { // hide the browser bars on phones that allow it
  try { if (matchMedia('(pointer:coarse)').matches && !document.fullscreenElement && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen({ navigationUI: 'hide' }).catch(() => {}); } catch (e) { /* fine without */ }
}

/* ---------- pick a hero ---------- */
const sprites = {};
function snap(draw) { const s = document.createElement('canvas'); s.width = 450; s.height = 480; const x = s.getContext('2d'); x.translate(225, 435); x.scale(1.5, 1.5); withCtx(x, draw); return s; }
const showSnap = s => c.drawImage(s, -150, -290, 300, 320);
function silhouette(key, draw) { // solid dark shape of something not met yet
  if (!sprites[key]) { const s = sprites[key] = snap(draw), x = s.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#3a2a66'; x.fillRect(0, 0, 450, 480); }
  showSnap(sprites[key]);
}
function still(key, look, draw, ph) { // a saved picture that breathes a little: a whole wall of moving characters is too much for older phones. look: redraw when this changes
  if (!sprites[key] || sprites[key].look !== look) { sprites[key] = snap(draw); sprites[key].look = look; } const q = Math.sin(T * 3 + ph) * .018; at(0, 0, 0, 1 - q, 1 + q, () => showSnap(sprites[key]));
}
const PICK = {
  enter() { this.t = 0; this.pt = 9; this.wig = {}; Snd.song('title'); if (locked(save.hero)) save.hero = 'super'; },
  update(dt) { this.t += dt; this.pt += dt; },
  draw() {
    drawBg('pick'); const m = 10, top = safe.t + (L.port ? 66 : 8), l = safe.l + m, W = VW - safe.l - safe.r - m * 2, foot = (L.port ? 118 : 96) * L.k, H = VH - safe.b - foot - top;
    const cols = L.port ? 3 : 8, rows = Math.ceil(HERO_IDS.length / cols), cw = W / cols, ch = H / rows;
    HERO_IDS.forEach((id, i) => {
      const last = Math.floor(i / cols) === rows - 1 ? (rows * cols - HERO_IDS.length) / 2 : 0, x = l + (i % cols + last + .5) * cw, y = top + (Math.floor(i / cols) + .5) * ch, on = save.hero === id, lk = locked(id), col = colOf(id), pw = cw - 12, ph = ch - 12, s0 = popIn((this.t - i * .03) / .35), p = hot({ id: 'h' + id, x, y, w: cw, h: ch, fire: () => this.choose(id) });
      const wg = this.wig[id] ? Math.sin(T * 40) * 5 * Math.max(0, 1 - (T - this.wig[id]) * 2.5) : 0;
      at(x + wg, y, 0, s0 * (p ? .95 : 1), s0 * (p ? .95 : 1), () => {
        boxPath(-pw / 2, -ph / 2, pw, ph, 18); c.save(); c.fillStyle = lk ? '#8d7bc4' : shade(col === '#454a6b' ? '#8fa0ff' : col, .55); c.fill(); c.clip(); if (on) rays(0, ph * .1, pw + ph, T * .5, ['rgba(255,255,255,.75)', 'rgba(255,255,255,0)'], 16); ell(0, ph * .5, pw * .7, ph * .2, lk ? '#7464a8' : shade(col, .1), 0); c.restore();
        boxPath(-pw / 2, -ph / 2, pw, ph, 18); paint(null, on ? 15 : 6); if (on) { c.lineWidth = 8; c.strokeStyle = '#ffe14d'; c.stroke(); }
        const z = Math.min(pw / 175, ph / 262), st = on ? (this.pt < 1.3 ? 'win' : 'idle') : 'idle';
        at(0, ph * .5 - 24 * z, 0, z, z, () => { if (lk) silhouette('h' + id, () => drawHero(id, heroPose(id, 'idle', 0, 0, 0), col, 0)); else if (on) drawHero(id, heroPose(id, st, 0, 0, T), col, T, { eye: heroEye(st) }); else still('still' + id, save.cols[id] + JSON.stringify(save.wear[id]), () => drawHero(id, heroPose(id, 'idle', 0, 0, 0), col, 1), i); });
        if (lk) at(0, -4, 0, z * 1.3, z * 1.3, ICON.lock);
      });
    });
    const k = L.k, dr = (L.port ? 40 : 36) * k, dx = L.port ? VW - safe.r - 58 * k : VW / 2 + 10 * k; // dress up!
    button({ id: 'dress', x: dx, y: VH - safe.b - (L.port ? 56 : 46) * k, r: dr, fire() { go(DRESS); Snd.say('Dress up time!'); } }, '#ff5fb4', () => { at(-4, 30, .1, .46, .46, () => HATS.party.draw(T)); at(-6, 20, 0, .8, .8, () => FACES.shades.draw(T)); }, { pulse: Math.floor(T / 3) % 3 === 0 });
    const pr = (L.port ? 48 : 40) * k; button({ id: 'go', main: true, x: L.port ? VW / 2 : VW - safe.r - pr * 1.4, y: VH - safe.b - pr * 1.17, r: pr, fire() { Snd.say(pick(["Let's go!", 'Hero time!', "Let's bonk some grumps!"])); go(MAP); } }, '#2ecc57', ICON.play, { pulse: true, glow: true });
    if (L.port) txt('PICK A HERO', VW / 2, safe.t + 36, 25, '#fff', { max: VW - 150, wob: 2, t: T });
    const by = L.port ? safe.t + 34 : VH - safe.b - 44 * k; button({ id: 'back', x: safe.l + 36 * (L.port ? 1 : k), y: by, r: 24 * (L.port ? 1 : k), fire() { go(TITLE); } }, '#ff8a1f', ICON.back);
    if (L.port) soundBtn(VW - safe.r - 36, safe.t + 34, 24);
  },
  choose(id) {
    if (locked(id)) { this.wig[id] = T; Snd.play('locked'); Snd.say('Beat ' + GRUMPS[HEROES[id].unlock - 1].say.replace(/[!.].*/, '') + ' to get this hero!'); return; }
    if (save.hero === id && this.pt > .6) { Snd.play('giggle'); }
    save.hero = id; store(); this.pt = 0; Snd.play('ready'); Snd.say(HEROES[id].say);
  }
};

/* ---------- the map ---------- */
function nodePos(i) { // i: 0 to 5, places in one world
  if (L.port) { const top = safe.t + 128, bot = VH - safe.b - 142; return { x: VW * (i % 2 ? .7 : .3), y: lerp(bot, top, i / 5) }; }
  return { x: lerp(safe.l + 140, VW - safe.r - 74, i / 5), y: safe.t + (VH - safe.t - safe.b) * (i % 2 ? .4 : .68) };
}
const MAP = {
  enter(from, world) { // from: the grump just beaten, so the hero walks on from there. world: just looking around
    this.t = 0; this.menu = false; this.wig = {}; const n = Math.min(beaten(), N - 1); this.w = world === undefined ? worldOf(n) : world; const off = this.w * 6, fresh = from !== undefined && worldOf(from) !== this.w;
    this.to = clamp(n - off, 0, 5); this.pos = from === undefined || fresh ? this.to : clamp(from - off, 0, 5); Snd.song('map');
    if (fresh) setTimeout(() => { if (screen === MAP) { Snd.play('win'); Snd.say('A new world! ' + WORLDS[this.w].say); } }, 500); else if (from === undefined && !save.wins[0]) setTimeout(() => screen === MAP && Snd.say('Tap the green slime!'), 700);
  },
  update(dt) { this.t += dt; if (this.t > .8) this.pos += clamp(this.to - this.pos, -dt * 1.3, dt * 1.3); },
  draw() {
    const w0 = this.w * 6, n = beaten() - w0; drawBg(WORLDS[this.w].bg); const R = L.port ? Math.min(VW * .15, (VH - 270) / 11.2) : Math.min((VW - 220) / 11.5, VH * .15);
    for (let i = 0; i < 5; i++) { const a = nodePos(i), b = nodePos(i + 1); for (let q = 1; q < 14; q++) { const k = q / 14, w = Math.sin(k * Math.PI) * 16 * (i % 2 ? 1 : -1); const x = lerp(a.x, b.x, k) + (L.port ? 0 : w), y = lerp(a.y, b.y, k) + (L.port ? w : 0); ell(x, y, 7 * L.u, 6 * L.u, i < n ? RAINBOW[q % 7] : '#fff', 4); } }
    GRUMPS.slice(w0, w0 + 6).forEach((g, i) => {
      const id = w0 + i, p = nodePos(i), won = save.wins[id], open = i <= n, next = i === n, s = popIn((this.t - i * .07) / .35) * (next ? 1 + .05 * Math.sin(T * 6) : 1), wg = this.wig[id] ? Math.sin(T * 40) * 5 * Math.max(0, 1 - (T - this.wig[id]) * 2.5) : 0;
      const dn = hot({ id: 'n' + i, x: p.x, y: p.y, r: R * 1.15, main: i === Math.round(this.to), fire: () => this.pick(id) });
      at(p.x + wg, p.y, 0, s * (dn ? .92 : 1), s * (dn ? .92 : 1), () => {
        if (next) burst(0, 0, R * 1.5, '#fff6a8', 0, T * .6, 14);
        ell(0, R * .62, R * 1.18, R * .62, '#c9853f', 5.5); ell(0, R * .46, R * 1.18, R * .56, open ? g.col === '#bfe6ff' ? '#6fb8ff' : shade(g.col, .15) : '#a7b3cc', 5.5); ell(-R * .3, R * .3, R * .5, R * .16, 'rgba(255,255,255,.35)', 0);
        const z = R * 1.75 / Math.max(190, -g.top * 1.12);
        at(0, R * .62, 0, z, z, () => open ? g.draw(won ? 'happy' : 'grump', T + i, 0) : silhouette('g' + id, () => g.draw('grump', 0, 0)));
        if (!open) at(0, 0, 0, R / 62, R / 62, ICON.lock);
        if (won) { star(R * .95, -R * .6, R * .36, '#ffe14d', 4.5, Math.sin(T * 2 + i) * .2); peppers(best(id), 0, R * 1.08, R / 58); }
      });
    });
    if (n >= 0) { const f = Math.floor(this.pos), a = nodePos(f), b = nodePos(Math.min(5, f + 1)), k = ease(this.pos - f), mv = Math.abs(this.to - this.pos) > .01 && this.t > .8, z = R / 125, st = mv ? 'run' : 'idle', side = L.port ? lerp(f % 2 ? 1 : -1, (f + 1) % 2 ? 1 : -1, k) : 0;
      const hx = L.port ? lerp(a.x, b.x, k) - side * R * 1.75 : lerp(a.x, b.x, k) - R * 1.35, hy = lerp(a.y, b.y, k) + R * .95;
      at(hx, hy, 0, z, z, () => { ell(0, 0, 34, 9, 'rgba(20,40,90,.3)', 0); drawHero(save.hero, heroPose(save.hero, st, 0, 0, T), colOf(save.hero), T); }); }
    if (beaten() === 0 && this.w === 0 && this.t > 1) hand(nodePos(0).x + R * .2, nodePos(0).y - R * .7);
    const r = 27 * (L.port ? 1 : L.k), by = safe.t + r * 1.5, bx = safe.l + r * 1.5; // change hero, sound
    button({ id: 'swap', x: bx, y: by, r: r * 1.12, fire() { go(PICK); } }, shade(colOf(save.hero), .3), () => at(-4, 104, 0, .82, .82, () => { c.save(); c.beginPath(); c.rect(-60, -240, 130, 145); c.clip(); drawHero(save.hero, heroPose(save.hero, 'idle', 0, 0, 0), colOf(save.hero), 0, { noweapon: true, wear: { ...wearOf(save.hero), hat: null } }); c.restore(); }));
    soundBtn(VW - safe.r - 36, by, 24);
    if (n >= 6) button({ id: 'fin', x: L.port ? VW / 2 : bx, y: L.port ? by : by + r * 2.9, r: r * 1.1, fire: () => { go(FINALE, undefined, this.w); } }, '#ff5fb4', trophy, { pulse: beaten() === N });
    const ar = L.port ? 27 : 24 * L.k, ay = VH - safe.b - ar - (L.port ? 14 : 10), arrow = (d, x) => { const to = this.w + d; if (to < 0 || to >= WORLDS.length) return; const lk = beaten() < to * 6, wg = this.wig['w' + d] ? Math.sin(T * 40) * 5 * Math.max(0, 1 - (T - this.wig['w' + d]) * 2.5) : 0; // to the next world
      button({ id: 'w' + d, x: x + wg, y: ay, r: ar, fire: () => { if (lk) { this.wig['w' + d] = T; Snd.play('locked'); Snd.say('Beat ' + GRUMPS[to * 6 - 1].say.replace(/[!.].*/, '') + ' to go there!'); } else { go(MAP, undefined, to); Snd.say(WORLDS[to].say); } } }, lk ? '#8a7fb0' : '#ffb52e', () => { if (lk) ICON.lock(); else at(0, 0, 0, d, 1, ICON.play); }, { pulse: !lk && d > 0 && n >= 6 && beaten() < (to + 1) * 6 }); };
    arrow(-1, safe.l + ar + 14); arrow(1, L.port ? safe.l + ar * 3 + 28 : VW - safe.r - ar - 14);
    { // how spicy? tap to change
      const z = L.port ? Math.min(1.1, VW / 390) : L.k * .92, w = 142 * z, h = 50 * z, x = L.port ? VW - safe.r - w / 2 - 14 : VW / 2, y = L.port ? VH - safe.b - h / 2 - 18 : safe.t + h / 2 + 8, dn = hot({ id: 'spice', x, y, w: w + 16, h: h + 16, fire: () => { this.menu = true; this.mt = T; Snd.say('How spicy?'); } });
      at(x, y, 0, dn ? .94 : 1, dn ? .94 : 1, () => { box(-w / 2, -h / 2 + 5 * z, w, h, h / 2, '#a83a10', 5); box(-w / 2, -h / 2, w, h, h / 2, LEVELS[save.lvl].col, 5); peppers(save.lvl + 1, 0, 0, z * .98, true); });
    }
    if (this.menu) this.drawMenu();
  },
  drawMenu() {
    hits = []; c.fillStyle = 'rgba(40,16,90,.78)'; c.fillRect(0, 0, VW, VH);
    const W = VW - safe.l - safe.r, H = VH - safe.t - safe.b, cw = L.port ? Math.min(W * .84, 420) : Math.min(W * .23, 230), ch = L.port ? Math.min(H * .19, 150) : Math.min(H * .74, 300);
    LEVELS.forEach((v, i) => {
      const x = safe.l + W / 2 + (L.port ? 0 : (i - 1.5) * (cw + W * .012)), y = safe.t + H / 2 + (L.port ? (i - 1.5) * (ch + H * .025) : 0), on = i === save.lvl, dn = hot({ id: 'lv' + i, x, y, w: cw, h: ch, main: on, fire: () => { if (save.lvl !== i) { save.lvl = i; store(); } this.menu = false; Snd.play('ready'); Snd.say(v.say); } }), q = popIn((T - this.mt - i * .05) / .25) * (dn ? .95 : 1);
      at(x, y, 0, q, q, () => {
        boxPath(-cw / 2, -ch / 2, cw, ch, 26); c.fillStyle = v.col; c.fill(); paint(null, on ? 15 : 6); if (on) { c.lineWidth = 8; c.strokeStyle = '#ffe14d'; c.stroke(); }
        const mood = ['happy', 'grump', 'tell', 'tell'][i], fx = L.port ? -cw / 2 + ch * .5 : 0, fy = L.port ? 0 : -ch * .23, fr = L.port ? ch * .34 : Math.min(cw * .32, ch * .21), tx = L.port ? cw * .18 : 0, sh = i === 3 ? Math.sin(T * 40) * 1.5 : 0;
        if (i === 3) for (let j = -1; j < 2; j++) { const f = fr * (.75 + .12 * Math.sin(T * 13 + j * 2)); c.beginPath(); c.moveTo(fx + j * fr * .6 - fr * .34, fy - fr * .6); c.quadraticCurveTo(fx + j * fr * .6 - fr * .2, fy - fr * .7 - f * .5, fx + j * fr * .7, fy - fr * .72 - f); c.quadraticCurveTo(fx + j * fr * .6 + fr * .3, fy - fr * .7 - f * .4, fx + j * fr * .6 + fr * .34, fy - fr * .6); c.closePath(); paint('#ffd23e', 4); }
        ell(fx + sh, fy, fr, fr, ['#8df06a', '#ffe14d', '#ff9f5c', '#ff6a5c'][i], 5); at(fx + sh, fy - fr * .1, 0, fr / 58, fr / 58, () => gface(0, 0, 1.1, mood, T, {}));
        txt(v.name, tx, L.port ? -ch * .2 : ch * .13, L.port ? ch * .22 : ch * .1, '#fff', { max: cw * (L.port ? .5 : .8) }); peppers(i + 1, tx, L.port ? ch * .2 : ch * .34, Math.min(1.1, L.port ? ch / 105 : cw / 150), true);
      });
    });
  },
  pick(i) {
    if (i > beaten()) { this.wig[i] = T; Snd.play('locked'); Snd.say('Not yet! Bonk ' + GRUMPS[beaten()].say + ' first!'); return; }
    go(FIGHT, i);
  },
  tap(x, y) { if (this.menu) { this.menu = false; Snd.play('tap'); return; } spray('puff', x, y, 6, 120, { col: '#fff', g: 0 }); Snd.play('pop'); }
};
function trophy() { [-1, 1].forEach(d => { c.beginPath(); c.ellipse(d * 20, -14, 11, 12, 0, 0, TAU); c.lineWidth = 12; c.strokeStyle = OUT; c.stroke(); c.lineWidth = 5; c.strokeStyle = '#ffd23e'; c.stroke(); }); box(-5, 6, 10, 18, 2, '#ffd23e', 5); box(-17, 20, 34, 11, 4, '#ff8a1f', 5); svg('M-21 -31H21Q21 10 0 12Q-21 10 -21 -31Z', '#ffd23e', 5.5); star(0, -12, 10, '#fff', 3.5); }

/* ---------- the fight ---------- */
let F = null;
const kd = (dt, r) => 1 - Math.exp(-dt * r);
const FIGHT = {
  enter(i) {
    const g = GRUMPS[i], V = LEVELS[save.lvl], lv = Math.min(save.lw[save.lvl][i], 3), hp = g.hp * V.hp * (1 + lv * .08); // each replay is a touch tougher, but never more than the next level
    F = {
      i, g, lv, V, lvl: save.lvl, id: save.hero, get col() { return colOf(this.id); }, phase: 'intro', pt: 0, camX: 0, shake: 0, stop: 0, hits: 0, hurts: 0, lesson: null, lt: 0, asked: 0, paused: false, shots: [], loons: [], loonT: V.loon * .78, ease: 0, ev: 0, nAtk: 0, half: false,
      h: { x: -420, y: 0, vy: 0, st: 'run', t: 0, n: 0, ct: 0, hearts: 5, inv: 0, meter: 0, pose: { ...P0 }, buf: null, bufT: 0, sc: 1, jumps: 0, spin: 0, taps: 0, wear: 0, tired: 0, blocked: false, grace: 0, stomps: 2, rest: 0 },
      e: { x: 118, y: -700, vx: 0, hp, max: hp, show: hp, st: 'drop', t: 0, next: 2.4, chain: 0, sq: 0, rot: 0, sw: 0, n: 0, mode: 'grump', kind: 'shoot' }
    };
    if (g.boss && L.port) F.push = 20; else F.push = 0; // keep more of the big dragon on screen
    Snd.song(STAGES[i].song); setTimeout(() => screen === FIGHT && F.phase === 'intro' && Snd.say(g.say), 350);
  },
  update(dt) { if (!F.paused) updFight(dt); },
  draw() { drawFight(); },
  tap(x, y) {
    if (F.paused) return; if (F.h.st === 'down') { getUp(); return; }
    const wx = (x - VW / 2) / L.S + F.camX + L.shift + F.push, wy = (y - L.GY) / L.S - 26;
    for (const b of F.loons) if (Math.hypot(wx - b.x, wy - b.y) < 62) return popLoon(b);
    const sx = VW * .8, sy = safe.t + 118 * L.u; if (!STAGES[F.i].inside && Math.hypot(x - sx, y - sy) < 60 * L.u) { F.sunT = 1.2; Snd.play('giggle'); return; }
    if (F.phase === 'win') { spray('star', wx, wy, 8, 260); Snd.play('pop'); return; }
    if (Math.abs(wx - F.e.x) < F.g.rad + 25 && wy > F.g.top - 30 && wy < 30) act('hit', true); else if (Math.abs(wx - F.h.x) < 60 && wy > -220 && wy < 30) act('jump', true);
  }
};
const homeH = () => HEROES[F.id].ranged ? -138 : -122, homeE = () => F.g.boss ? 126 : 118;

function act(k, tapOnly) { // a button was pressed
  const h = F.h; if (F.paused) return; if (!tapOnly) held[k] = true; if (F.phase !== 'fight') return;
  if (h.st === 'down') return getUp();
  if (F.lesson) { if (k === F.lesson || (F.lesson === 'shield' && k === 'jump') || (F.lesson === 'jump' && k === 'shield')) { save.tut = F.lesson === 'shield' ? 2 : 4; store(); F.lesson = null; Snd.play('ready'); } else { Snd.play('tap'); return; } }
  if (h.st === 'super') return;
  if (k === 'super') { if (h.meter >= 100) startSuper(); else Snd.play('locked'); return; }
  if (h.st === 'hurt') { h.buf = k; h.bufT = .5; return; }
  if (k === 'shield') { if (h.st === 'shield' && F.V.hold) return; if (h.tired > 0) { Snd.play('locked'); held.shield = false; return; } if (h.y > -4) { h.st = 'shield'; h.t = 0; h.y = 0; h.blocked = false; if (F.V.timed) h.wear = 0; Snd.play('shield'); } else { h.buf = k; h.bufT = .6; } }
  if (k === 'jump') { if (h.y > -4 || h.jumps < 2) { if (h.y < -4) h.spin = 1; h.jumps = h.y > -4 ? 1 : h.jumps + 1; h.st = 'jump'; h.t = 0; h.vy = -760; h.y = Math.min(h.y, -5); Snd.play('jump'); spray('puff', h.x, h.y, 5, 120, { col: '#fff', g: 0, life: .4 }); } else if (!(h.buf === 'hit' && h.stomps < 1)) { h.buf = k; h.bufT = .35; } } // pressed a bit early: jump again on landing. A hit that is already waiting goes first, so bouncing about still gets somewhere
  if (k === 'hit') {
    if (h.st === 'jump' && h.y < -30 && h.stomps > 0) { h.stomps--; h.st = 'dive'; h.t = 0; h.y0 = h.y; h.x0 = h.x; Snd.play('swish'); }
    else if (h.st === 'idle' || h.st === 'shield') startHit(); else { h.buf = 'hit'; h.bufT = h.st === 'jump' ? .7 : .3; } // out of stomps: comes down swinging instead
  }
}
const jetOf = id => HEROES[id].jet || { col: '#4fd2ff', hi: '#e3faff', ball: '#ff5fb4' }; // what squirts out
function startHit() { const h = F.h; h.n = h.ct > 0 ? h.n % 3 + 1 : 1; h.st = 'hit'; h.t = 0; h.done = false; h.buf = null; Snd.play('swish'); }
function getUp() {
  const h = F.h; if (h.t < .5) return; h.taps++; h.hearts = Math.min(5, h.taps); Snd.play('heart'); spray('heart', h.x, -90, 4, 220, { col: '#ff5fb4' }); if (navigator.vibrate) navigator.vibrate(15);
  if (h.taps >= 5) { h.st = 'idle'; h.t = 0; h.inv = 2.5; h.meter = 100; h.pose.y = 0; Snd.play('ready'); Snd.say(pick(["You're back! Go hero!", 'Super power is ready!', 'Heroes never give up!'])); P('ring', h.x, -80, { s: 180, col: '#ffd23e', life: .5 }); spray('star', h.x, -80, 16, 420); F.e.next = 2.6; F.e.st = 'idle'; }
}
function hurtHero(x) {
  const h = F.h; if (h.inv > 0 || h.st === 'super' || h.st === 'down' || F.phase !== 'fight') return;
  h.hearts--; F.hurts++; h.inv = 1.5; h.st = 'hurt'; h.t = 0; h.y = 0; h.vy = 0; h.meter = Math.min(100, h.meter + 14); F.shake = 10; F.stop = .07; Snd.play('ouch'); spray('star', h.x + 20, -90, 7, 260); word(pick(['OOF!', 'OUCH!', 'WHOA!']), h.x + 14, Math.max(L.top + 70, -232), 24); if (navigator.vibrate) navigator.vibrate(60);
  if (h.hearts <= 0) { h.st = 'down'; h.t = 0; h.taps = 0; F.shots = []; F.ease = Math.min(3, F.ease + 1); save.ez[F.lvl] = Math.min(3, save.ez[F.lvl] + 1); store(); Snd.play('uhoh'); setTimeout(() => screen === FIGHT && F.h.st === 'down' && Snd.say('Tap, tap, tap to get up!'), 450); }
}
function dmg(n, o = {}) {
  const e = F.e, h = F.h; if (F.phase !== 'fight') return; const y = e.y + F.g.cy + rnd(-22, 22), x = e.x - F.g.rad * .45 + rnd(-12, 12);
  if (e.st === 'dizzy') n *= 1.5; if (h.st === 'super') n *= 1.6; e.hp -= n; e.sq = o.big ? .34 : .2; e.hurtT = .22; F.hits++; if (h.st !== 'super') { const was = h.meter; h.meter = Math.min(100, h.meter + n * 3.4); if (was < 100 && h.meter >= 100) { Snd.play('ready'); if (save.tut >= 3) Snd.say('Super!', { polite: true }); else if (save.tut === 2) Snd.say('Super power! Press the star!'); } }
  spray(o.type || save.spark, x, y, o.big ? 11 : 5, o.big ? 430 : 280, o.col ? { col: o.col } : {}); P('ring', x, y, { s: o.big ? 95 : 48, col: '#fff', life: .26 });
  if (o.big) { F.shake = Math.max(F.shake, 9); F.stop = .06; if (o.word !== false) word(o.word || pick(WORDS), e.x + rnd(5, 30), Math.max(L.top + 95, F.g.top - 24 + e.y), 27); if (navigator.vibrate) navigator.vibrate(22); } Snd.play(o.snd || (o.big ? 'big' : 'bonk'));
  if (!F.half && e.hp < e.max * .5) { F.half = true; e.hop = 1; Snd.play(F.g.vs); }
  if (e.hp <= 0) win();
}
function win() {
  const e = F.e; e.hp = 0; F.phase = 'win'; F.pt = 0; F.shots = []; F.lesson = null; e.chick = false; e.boo = false; e.st = 'ko'; e.t = 0; F.slow = .7; Snd.play('boom'); F.first = !save.wins[F.i]; F.before = beaten(); save.wins[F.i]++; F.newBest = F.lvl > 0 && F.lvl + 1 > best(F.i); save.lw[F.lvl][F.i]++; if (!F.hurts) save.ez[F.lvl] = Math.max(-1, save.ez[F.lvl] - 1); store();
}

/* --- super moves: timeline of [time, what happens] --- */
const ev = (t, f) => [t, f], big = (n, w, o) => () => dmg(n, { big: true, word: w, ...o });
const SUPERS = {
  super: { dur: 2.75, shout: 'Super... punch!', ev: [ev(.62, () => Snd.play('zoom')), ev(1, big(3, false)), ev(1.35, big(3, false)), ev(1.7, big(3, false)), ev(2.25, () => { big(7, 'KABOOM!', { snd: 'boom' })(); P('ring', F.e.x, -20, { s: 240, col: '#ffd23e', life: .5 }); F.shake = 16; })] },
  ninja: { dur: 2.6, shout: 'Ninja power!', ev: [ev(.42, () => { spray('puff', F.h.x, -80, 14, 220, { col: '#e8dcff', g: 0, s: 20 }); Snd.play('pop'); }), ...[0, 1, 2, 3, 4].map(i => ev(.72 + i * .24, () => { Snd.play('swish'); dmg(2, { col: RAINBOW[i] }); })), ev(2.1, big(6, 'HIYA!'))] },
  army: { dur: 3, shout: 'Send the plane!', ev: [ev(.1, () => Snd.play('whistle')), ev(.6, () => Snd.play('zoom')), ...[0, 1, 2, 3, 4].map(i => ev(1.25 + i * .25, () => { dmg(i === 4 ? 4 : 3, { big: i % 2 === 0, word: i === 4 ? 'SPLASH!' : false, type: 'drop', col: '#4fd2ff', snd: 'splash' }); }))] },
  knight: { dur: 2.5, shout: 'Giant sword!', ev: [ev(.1, () => Snd.play('ready')), ev(1.45, () => { big(16, 'KABOOM!', { snd: 'boom' })(); F.shake = 18; Snd.play('clang'); P('ring', F.e.x, -20, { s: 260, col: '#ffd23e', life: .5 }); })] },
  pirate: { dur: 3, shout: 'Fire the cannon!', ev: [1, 1.55, 2.1].flatMap((t, i) => [ev(t, () => { Snd.play('boom'); F.shake = 9; spray('puff', F.h.x + 128, -62, 8, 200, { col: '#fff', g: 0, s: 16 }); }), ev(t + .2, () => { big(i === 2 ? 6 : 5, i === 2 ? 'SPLAT!' : false, { type: 'drop', col: pick(['#ff3b4e', '#2ecc57']), snd: 'splash' })(); })]) },
  dino: { dur: 2.9, shout: 'Roar!', ev: [ev(.75, () => Snd.play('roar')), ...[.95, 1.2, 1.45].map(t => ev(t, () => { P('ring', F.h.x + 120, -250, { s: 260, col: pick(RAINBOW), life: .6 }); dmg(2.5); F.shake = 9; })), ev(2.1, () => { big(8, 'STOMP!', { snd: 'boom' })(); F.shake = 20; P('ring', F.e.x, -10, { s: 260, col: '#ff8a1f', life: .5 }); })] }
};
function startSuper() {
  const h = F.h, e = F.e; h.st = 'super'; h.t = 0; h.meter = 0; h.y = 0; h.vy = 0; h.spin = 0; F.ev = 0; F.shots.forEach(s => spray('puff', s.x, s.y, 6, 160, { col: '#fff', g: 0 })); F.shots = []; e.st = 'stun'; e.boo = false; e.t = 0; e.sw = 0; Snd.play('charge'); Snd.say(SUPERS[F.id].shout, { rate: 1.15 }); if (save.tut < 3) { save.tut = 3; store(); }
}

function updFight(dt) {
  const { h, e, g } = F; F.pt += dt; if (F.sunT > 0) F.sunT -= dt;
  if (F.stop > 0) { F.stop -= dt; return; }
  if (F.phase === 'win' && F.slow > 0) { F.slow -= dt; dt *= .35; }
  F.shake = Math.max(0, F.shake - dt * 34); e.show = lerp(e.show, e.hp, kd(dt, 9));
  F.camX = lerp(F.camX, clamp((h.x + e.x) / 2, -26, 26) * (F.phase === 'intro' ? 0 : 1), kd(dt, 4));

  if (F.phase === 'intro') {
    h.x = Math.min(homeH(), -420 + F.pt * 420); h.st = h.x < homeH() ? 'run' : 'win'; h.t += dt;
    if (F.pt > .35 && e.st === 'drop') { e.y = Math.min(0, e.y + 2100 * dt); if (e.y >= 0) { e.st = 'idle'; e.sq = .5; F.shake = 14; Snd.play(g.vs); spray('puff', e.x, -8, 12, 260, { col: '#fff', g: 0, s: 16 }); } }
    if (F.pt > 2.3) { F.phase = 'fight'; h.st = 'idle'; h.t = 0; F.fightT = 0; Snd.play('ready'); if (save.tut === 0) Snd.say('Press the red button to bonk!'); else Snd.say('Bonk!'); }
  }
  // lessons pause the world until the right button is pressed
  if (F.lesson) { F.lt += dt; if (F.lt > 4) { F.lt = 0; if (++F.asked > 2) { act(F.lesson, true); return; } // still stuck? the hero shows how
      Snd.say(F.lesson === 'shield' ? 'Press the blue shield!' : 'Press the green jump button!'); } easePose(dt); return; }

  if (F.phase === 'fight') { F.fightT += dt; updHero(dt); if (F.phase === 'fight') updEnemy(dt); updShots(dt); updLoons(dt); if (save.tut === 0 && F.hits >= 4) { save.tut = 1; store(); e.next = .5; Snd.say(pick(['Good bonking!', 'Nice!'])); } }
  if (F.phase === 'win') updWin(dt);
  e.sq = lerp(e.sq, 0, kd(dt, 9)); if (e.hurtT > 0) e.hurtT -= dt;
  easePose(dt);
}
function easePose(dt) {
  const h = F.h, tgt = heroPose(F.id, h.st === 'super' ? superPose() : h.st, h.t, h.n, T), r = kd(dt, h.st === 'hit' || h.st === 'hurt' || h.st === 'dive' ? 34 : h.st === 'shield' ? 26 : 15);
  const was = h.pose.u + h.pose.r, v = h.neck || (h.neck = { hr: 0, hx: 0, hy: 0, hq: 0 }), d = Math.min(dt, .033);
  for (const k in tgt) if (!(k in v)) h.pose[k] = lerp(h.pose[k], tgt[k], r);
  v.hr -= clamp(h.pose.u + h.pose.r - was, -.3, .3) * 7; // the head is springy: it trails behind when the body snaps, then settles
  for (const k in v) { v[k] += ((tgt[k] - h.pose[k]) * 420 - v[k] * 24) * d; h.pose[k] += v[k] * d; }
}
const superPose = () => { const t = F.h.t; if (SUPERS[F.id].draw) return 'idle'; if (F.id === 'dino') return t > 1.6 && t < 2.1 ? 'jump' : 'power'; if (F.id === 'knight') return t < 1.3 ? 'power' : 'hit'; if (F.id === 'super') return t < .6 ? 'power' : 'fly'; return 'power'; };

function updHero(dt) {
  const { h, e, g, V } = F; if (h.tired > 0) h.tired -= dt; h.grace -= dt;
  if (V.hold) { // harder levels: the bubble wears out, but every block freshens it up
    if (h.st === 'shield') { h.up = true; h.wear += dt; if (h.wear >= V.hold) { h.grace = .1; h.st = 'idle'; h.t = 0; h.up = false; h.wear = 0; held.shield = false; h.tired = V.timed && h.blocked ? 0 : V.tired; if (h.tired) { Snd.play('pop'); spray('puff', h.x + 8, -84, 8, 200, { col: shade(F.col, .45), g: 0, s: 14, life: .4 }); } } }
    else { if (h.up && V.timed && !h.blocked) h.tired = V.tired; h.up = false; h.wear = Math.max(0, h.wear - dt); }
  }
  h.t += dt; h.inv -= dt; h.ct -= dt; h.bufT -= dt; const reach = HEROES[F.id].ranged ? null : e.x - g.rad - (HEROES[F.id].weapon ? 84 : 66);
  if (h.spin > 0) h.spin = Math.max(0, h.spin - dt * 2.4);
  if (h.y > -4 && h.st !== 'jump' && h.st !== 'dive') { h.rest += dt; if (h.rest > (V.hold ? 1.4 : 1)) h.stomps = V.hold ? 1 : 2; } else h.rest = 0; // stomps come back only after standing on the ground for a while, so nobody can bounce forever
  if (h.st === 'idle') {
    if (h.t > .3) h.x += (homeH() - h.x) * kd(dt, 3.4); if (h.buf && h.bufT > 0) { const k = h.buf; h.buf = null; const was = held[k]; act(k); held[k] = was; } else if (held.shield && h.tired <= 0) { h.st = 'shield'; h.t = 0; h.blocked = false; if (F.V.timed) h.wear = 0; } else if (held.hit && h.t > .1) startHit();
  } else if (h.st === 'hit') {
    if (reach !== null) h.x += (Math.max(reach, homeH() - 30) - h.x) * kd(dt, 24); const last = h.n === 3, when = last ? .2 : .1;
    if (!h.done && h.t > when) { h.done = true; const jt = HEROES[F.id].ranged ? jetOf(F.id) : null; if (jt && last) { spray(jt.type || 'drop', e.x - g.rad * .4, g.cy, 14, 380, { col: jt.ball }); } dmg(last ? 2 : 1, { big: last, snd: jt ? jt.snd || 'splash' : undefined, type: jt && !jt.type ? 'drop' : undefined, col: jt ? jt.col : undefined }); if (last && e.st === 'idle') e.vx = 330; }
    if (h.st === 'hit' && h.t > (last ? .46 : .24)) { h.st = 'idle'; h.t = 0; h.ct = .6; }
  } else if (h.st === 'jump') {
    h.vy += 1700 * dt; h.y += h.vy * dt; h.x += (homeH() - h.x) * kd(dt, 2); if (h.y >= 0) { h.y = 0; h.vy = 0; h.jumps = 0; h.spin = 0; h.st = 'idle'; h.t = 0; h.pose.sq = .8; h.grace = .1; } // a blink of safety on landing, so jumping again always works
  } else if (h.st === 'dive') {
    const k = clamp(h.t / .2, 0, 1), tx = e.x - 20; h.x = lerp(h.x0, tx, k); h.y = lerp(h.y0, g.top * .8, k); if (k >= 1) { dmg(3, { big: true, word: 'BOING!', snd: 'boing' }); if (F.phase === 'fight') { h.st = 'jump'; h.t = 0; h.vy = -520; h.jumps = 1; h.spin = 1; } }
  } else if (h.st === 'shield') { h.x += (homeH() - h.x) * kd(dt, 2.5); if (h.t > .95 && !held.shield) { h.st = 'idle'; h.t = 0; h.grace = .1; } }
  else if (h.st === 'hurt') { h.x += (homeH() - 26 - h.x) * kd(dt, 8); if (h.t > .5) { h.st = 'idle'; h.t = 0; } }
  else if (h.st === 'down') h.x += (homeH() - h.x) * kd(dt, 5);
  else if (h.st === 'super') {
    const s = SUPERS[F.id]; while (F.ev < s.ev.length && h.t >= s.ev[F.ev][0]) { s.ev[F.ev++][1](); if (F.phase !== 'fight') break; }
    h.x += (homeH() - h.x) * kd(dt, 8); if (h.t >= s.dur || F.phase !== 'fight') { h.st = 'idle'; h.t = 0; h.inv = 1; if (F.phase === 'fight') { e.st = 'dizzy'; e.t = .8; } }
  }
}
const slowK = () => Math.max(F.V.floor, 1 + .2 * Math.max(F.ease, save.ez[F.lvl]) - .04 * F.lv); // eases off after a knockdown, speeds up after a perfect win
const MOVES = [['shoot', 'lunge'], ['shoot', 'lunge', 'wave'], ['shoot', 'boo', 'lunge'], ['shoot', 'stomp', 'lunge']]; // each world has a trick of its own. wave and stomp roll along the ground, boo is a charge while see-through
function updEnemy(dt) {
  const { h, e, g, V } = F, taught = save.tut >= 4; e.t += dt; e.vx *= Math.exp(-dt * 7); e.x += e.vx * dt; e.x = Math.min(e.x, homeE() + 70); e.rot = lerp(e.rot, 0, kd(dt, 8));
  const home = homeE();
  if (e.st === 'idle') {
    e.x += (home - e.x) * kd(dt, 3); e.y = lerp(e.y, 0, kd(dt, 12)); e.sw = lerp(e.sw, 0, kd(dt, 8)); e.mode = 'grump';
    const wait = save.tut === 0 || h.st === 'super' || h.st === 'down' || h.st === 'hurt' || (save.tut === 2 && h.meter >= 100); if (!wait) e.next -= dt;
    if (e.next <= 0) { e.st = 'tell'; e.t = 0; e.faked = false; e.warn = g.tell * V.tell * slowK() * (e.chain ? .75 : 1); e.boo = false; e.kind = save.tut === 1 ? 'shoot' : save.tut === 3 && F.i > 0 ? 'lunge' : !taught ? F.nAtk % 2 ? 'lunge' : 'shoot' : V.mix ? pick(MOVES[worldOf(F.i)]) : pickN(MOVES[worldOf(F.i)], F.nAtk); F.nAtk++; Snd.play('uhoh'); }
  } else if (e.st === 'tell') {
    e.mode = 'tell'; e.x += (home + 34 - e.x) * kd(dt, 6); e.sw = lerp(e.sw, 1, kd(dt, 5)); if (e.t > e.warn && taught && !e.faked && Math.random() < V.fake) { e.st = 'fake'; e.t = 0; Snd.play('giggle'); } else if (e.t > e.warn) { e.t = 0; e.n = 0; e.due = 0; e.judged = false; e.x0 = e.x; e.st = e.kind; if (e.kind === 'boo') { e.st = 'lunge'; e.boo = true; Snd.play('boo'); } else if (e.kind === 'lunge') Snd.play('zoom'); else if (e.kind === 'stomp') Snd.play('jump'); }
  } else if (e.st === 'fake') { // just kidding! a hop and a giggle, then the real one
    e.mode = 'happy'; e.sw = lerp(e.sw, 0, kd(dt, 14)); const k = clamp(e.t / .42, 0, 1); e.x += (home - e.x) * kd(dt, 6); e.y = -Math.sin(k * Math.PI) * 34; if (k >= 1) { e.y = 0; e.st = 'tell'; e.t = 0; e.faked = true; e.warn = Math.max(.3, e.warn * .8); Snd.play('uhoh'); }
  } else if (e.st === 'shoot') {
    e.mode = 'tell'; const n = Math.max(1, Math.min(V.more ? 5 : 4, g.shots + V.more + (F.half && F.i > 1 ? 1 : 0) - (F.ease > 1 ? 1 : 0)));
    if (e.n < n && e.t > e.due) { e.n++; e.due = e.t + .85 * V.gap * slowK() * (V.mix && taught ? pick([.65, 1, 1.3]) : 1); e.sw = -.3; e.sq = .18; F.shots.push({ x: e.x - g.rad - 14, y: -64, vx: -285 * V.speed / slowK(), t: 0, last: e.n === n }); Snd.play(g.shot === 'stink' ? 'toot' : 'shoot'); }
    e.sw = lerp(e.sw, 1, kd(dt, 6)); if (e.n >= n && e.t > e.due + .5 * V.every) rest(true);
  } else if (e.st === 'wave') {
    e.mode = 'tell'; e.sw = lerp(e.sw, e.t < .18 ? 1 : -.4, kd(dt, 16)); if (!e.n && e.t > .18) { e.n = 1; e.sq = .25; F.shake = 5; Snd.play('splash'); F.shots.push({ kind: 'wave', x: e.x - g.rad - 26, y: -24, vx: -255 * V.speed / slowK(), t: 0, last: true }); } if (e.t > .18 + .9 * V.every) rest(true);
  } else if (e.st === 'stomp') { // up... and THUD
    const D = .55 * V.lunge * slowK(), k = clamp(e.t / D, 0, 1); e.mode = 'tell'; if (!e.n) e.y = -Math.sin(k * Math.PI) * 130; if (!e.n && k >= 1) { e.n = 1; e.y = 0; e.sq = .42; F.shake = 14; Snd.play('boom'); spray('puff', e.x, -6, 10, 260, { col: '#fff', g: 0, s: 15 }); F.shots.push({ kind: 'shock', x: e.x - g.rad - 20, y: -24, vx: -330 * V.speed / slowK(), t: 0, last: true }); } if (e.t > D + .8 * V.every) rest(true);
  } else if (e.st === 'lunge') {
    const D = (e.boo ? .85 : .62) * V.lunge * slowK(), k = clamp(e.t / D, 0, 1), tx = homeH() + g.rad + 26; e.mode = 'tell'; e.x = lerp(e.x0, tx, e.boo ? ease(k) : k); e.y = -Math.sin(k * Math.PI) * 74; e.rot = -k * .22;
    if (save.tut === 3 && F.i > 0 && k > .45 && h.y > -4 && h.st !== 'shield') { F.lesson = 'jump'; F.lt = 0; F.asked = 0; Snd.say('Jump! Press the green button!'); return; }
    if (k >= .8 && !e.judged) { e.judged = true; if (h.st === 'shield') { blocked(); knock('BOING!', 'boing'); dmg(7, { big: true, word: false, snd: 'clang' }); } else if (h.y < -28 || h.st === 'jump' || h.st === 'dive' || h.grace > 0) { e.missed = true; } else hurtHero(); }
    if (k >= 1 && e.st === 'lunge') { if (e.missed) { e.missed = false; knock('OOPS!', 'boing'); } else rest(true); }
  } else if (e.st === 'dizzy') { e.mode = 'dizzy'; e.sw = lerp(e.sw, 0, kd(dt, 8)); e.x += (home - e.x) * kd(dt, 5); e.y = lerp(e.y, 0, kd(dt, 9)); e.rot = Math.sin(e.t * 6) * .09; if (e.t > V.dizzy) rest(); }
  else if (e.st === 'stun') { e.mode = 'hurt'; e.x += (home - e.x) * kd(dt, 9); e.y = lerp(e.y, 0, kd(dt, 12)); if (h.st !== 'super') rest(); }
}
function rest(more) { // 'more': an attack just ended, so a harder monster may go straight into another
  const e = F.e, V = F.V; e.st = 'idle'; e.t = 0; e.boo = false; if (e.chick) { e.chick = false; Snd.play('pop'); spray('puff', e.x, F.g.cy, 14, 300, { col: '#e8c9ff', g: 0, s: 20 }); } if (more && save.tut >= 4 && e.chain < V.chain[1] && Math.random() < V.chain[0]) { e.chain++; e.next = .25; return; }
  e.chain = 0; e.next = F.g.every * V.every * slowK() * rnd(.85, 1.15);
}
const blocked = () => { const h = F.h; h.blocked = true; h.t = Math.min(h.t, .3); h.wear = F.V.timed ? 0 : Math.max(0, h.wear - .8); };
function knock(w, snd) { const e = F.e; e.st = 'dizzy'; e.t = 0; Snd.play(snd); word(w, e.x, F.g.top * .8 + e.y, 32); }
function updShots(dt) {
  const { h, e, g } = F;
  for (const s of F.shots) {
    s.t += dt; s.x += s.vx * dt; if (s.vx < 0 && s.t < .35) s.x = Math.max(s.x, h.x + 43); /* launched right in his face: hold it a moment so there is always time to react */ if (s.vx < 0 && !s.kind) s.y = -64 + Math.sin(s.t * 7) * 5;
    if (s.vx < 0) {
      if (save.tut === 1 && s.x < h.x + 118 && h.st !== 'shield' && h.y > -20) { F.lesson = 'shield'; F.lt = 0; F.asked = 0; h.st = 'idle'; h.t = 0; held = {}; Snd.say('Press the blue shield!'); return; }
      if (s.x < h.x + 42 && s.x > h.x - 34) {
        if (h.st === 'shield') { blocked(); s.vx = 760; Snd.play('clang'); spray('star', s.x, s.y, 8, 300); P('ring', s.x, s.y, { s: 80, col: '#8ff0ff', life: .3 }); if (save.tut === 1) { save.tut = 2; store(); } }
        else if (h.y > -20 && h.vy >= 0 && h.buf !== 'jump' && h.grace <= 0 && h.st !== 'super' && h.inv <= 0) { s.dead = true; hurtHero(); spray('drop', s.x, s.y, 9, 260, { col: g.col }); }
      }
      if (s.x < h.x - 60 && !s.cheer) { s.cheer = true; if (h.y < -20) { word('YAY!', h.x, h.y - 190, 26); h.meter = Math.min(100, h.meter + 8); } }
      if (s.x < F.camX - 700) s.dead = true;
    } else if (s.x > e.x - g.rad * .5) { s.dead = true; const last = s.last; dmg(5, { big: true, type: 'drop', col: g.col }); if (last && F.phase === 'fight' && e.st !== 'stun') { e.st = 'dizzy'; e.t = 0; } }
  }
  F.shots = F.shots.filter(s => !s.dead);
}
function updLoons(dt) { // helpful balloons drift by: tap to pop
  F.loonT -= dt; const h = F.h; if (F.loonT <= 0 && !F.loons.length && h.st !== 'down') { F.loonT = F.V.loon; const half = VW / L.S / 2; F.loons.push({ x: half + 60, y: Math.max(-rnd(255, 280), L.top + 100), t: 0, kind: h.hearts <= 3 ? 'heart' : 'star', half }); }
  F.loons.forEach(b => { b.t += dt; b.x -= dt * 62; b.y += Math.sin(b.t * 3) * .5; if (b.x < -b.half - 80) b.dead = true; }); F.loons = F.loons.filter(b => !b.dead);
}
function popLoon(b) {
  const h = F.h; b.dead = true; F.loons = F.loons.filter(q => q !== b); Snd.play('pop'); Snd.play('heart'); spray(b.kind, b.x, b.y, 12, 320, b.kind === 'heart' ? { col: '#ff5fb4' } : {}); if (F.phase !== 'fight') return; if (b.kind === 'heart') h.hearts = Math.min(5, h.hearts + 2); else h.meter = Math.min(100, h.meter + 40);
}
function updWin(dt) {
  const { h, e } = F; e.t += dt; h.t += dt; if (h.st !== 'win' && e.t > .25) { h.st = 'win'; h.y = 0; h.spin = 0; } h.x += (homeH() + 20 - h.x) * kd(dt, 4); e.x += (homeE() - e.x) * kd(dt, 4);
  if (h.y < 0) h.y = Math.min(0, h.y + 700 * dt);
  if (e.st === 'ko') { e.mode = 'dizzy'; e.sw = lerp(e.sw, 0, kd(dt, 6)); e.y = lerp(e.y, 0, kd(dt, 8)); e.rot = Math.sin(e.t * 8) * .14; if (e.t > 1 && !F.cloud) { F.cloud = { x: e.x, y: F.g.top + 30, t: 0 }; Snd.play('toot'); } if (e.t > 1.7) { e.st = 'happy'; e.t = 0; e.mode = 'happy'; Snd.play('win'); spray('heart', e.x, F.g.cy, 12, 380, { col: '#ff5fb4' }); Snd.say(pick(['You did it! ', 'Hooray! ', 'Way to go! ']) + 'Now we are friends!'); } }
  else { e.y = -Math.abs(Math.sin(T * 6 + .5)) * 22; e.rot = Math.sin(T * 6) * .07; e.sq = Math.cos(T * 12) * .04; F.confT = (F.confT || 0) - dt; if (F.confT < 0) { F.confT = .45; const w = VW / L.S / 2; confetti(-w, w, -L.GY / L.S, 14); } }
  if (F.cloud) { F.cloud.t += dt; F.cloud.x += dt * 90; F.cloud.y -= dt * (90 + F.cloud.t * 160); }
}
function afterWin() { // every new friend brings a prize; bosses get a party first
  const now = beaten(), got = now > F.before ? prizeAt(now) : undefined;
  if (F.first && F.g.boss) go(FINALE, got, worldOf(F.i)); else if (got) go(UNLOCK, got, F.i); else go(MAP, F.first ? F.i : undefined, F.first ? undefined : worldOf(F.i));
}

/* --- drawing the fight --- */
function trail(x1, y1, x2, y2, w) { const a = Math.atan2(y2 - y1, x2 - x1), nx = -Math.sin(a), ny = Math.cos(a); for (let i = 0; i < 6; i++) { const o = (i - 2.5) * w; line([[x1 + nx * o, y1 + ny * o], [x2 + nx * o, y2 + ny * o]], w + 1, RAINBOW[i]); } }
function drawSuper(behind) {
  const { h, e, g } = F, t = h.t, half = VW / L.S / 2 + 130, H = (st, x, y, o = {}) => at(x, y, o.rot || 0, o.s || 1, o.s || 1, () => drawHero(F.id, heroPose(F.id, st, o.t || 0, 3, T), o.col || F.col, T, { eye: 'fierce', ...o }));
  if (behind) return; if (SUPERS[F.id].draw) return SUPERS[F.id].draw(h, e, g, t, half, H);
  if (F.id === 'super') {
    if (t < .6) H('power', h.x, -Math.sin(t * 5) * 8, { eye: 'yell' }); else if (t < .85) { const y = -(t - .6) / .25 * 900; trail(h.x, 0, h.x, y - 40, 9); at(h.x, y, 0, 1, 1, () => drawHero(F.id, heroPose(F.id, 'power', 0, 0, T), F.col, T, { eye: 'yell' })); }
    [[.86, -230, 40], [1.21, -20, -190], [1.56, -170, -60]].forEach(([s, y1, y2], i) => { const k = (t - s) / .3; if (k > 0 && k < 1.5) { const d = i % 2 ? -1 : 1, x = lerp(-half * d, half * d, k), y = lerp(y1 - 60, y2 - 40, k), back = Math.max(0, k - .7), tx = lerp(-half * d, half * d, back), ty = lerp(y1 - 60, y2 - 40, back); trail(tx, ty, x, y, 10); if (k < 1) at(x, y + 80, 0, d, 1, () => drawHero(F.id, heroPose(F.id, 'fly', 0, 0, T), F.col, T, { eye: 'fierce' })); } });
    if (t > 2) { const k = clamp((t - 2) / .25, 0, 1), y = lerp(-900, g.top * .72, k * k), b = clamp((t - 2.25) / .5, 0, 1); if (k < 1) { trail(e.x - 10, -900, e.x - 10, y - 130, 10); at(e.x - 10, y, 0, 1, 1, () => drawHero(F.id, { ...heroPose(F.id, 'dive', 0, 0, T), r: 0 }, F.col, T, { eye: 'fierce' })); } else at(lerp(e.x - 10, h.x, b), lerp(y, 0, b) - Math.sin(b * Math.PI) * 130, -b * TAU, 1, 1, () => drawHero(F.id, heroPose(F.id, 'jump', 0, 0, T), F.col, T, { eye: 'happy' })); }
  } else if (F.id === 'ninja') {
    if (t < .42) H('power', h.x, 0); [0, 1, 2, 3, 4].forEach(i => { const s = .55 + i * .24, k = (t - s) / .36; if (t > .42 && k < 1) { const q = clamp(k, 0, 1), x = lerp(h.x - 50 + i * 24, half, q * q), y = -Math.sin(q * Math.PI) * (40 + i * 26); c.save(); if (k < 0) c.globalAlpha = .9; H(k < 0 ? 'idle' : 'hit', x, y, { col: SUITS[[0, 1, 3, 4, 5][i]], t: .3 }); c.restore(); } });
    if (t > 1.85) { const k = clamp((t - 1.85) / .25, 0, 1), b = clamp((t - 2.15) / .4, 0, 1); H('hit', lerp(lerp(-half, e.x - g.rad - 40, k), h.x, b), -Math.sin(k * Math.PI) * 90, { t: .3 }); if (t > 2.08 && t < 2.35) { [[-70, -170, 70, -20], [70, -170, -70, -20]].forEach(q => { line([[e.x + q[0], q[1]], [e.x + q[2], q[3]]], 22, OUT); line([[e.x + q[0], q[1]], [e.x + q[2], q[3]]], 12, '#fff'); }); } }
  } else if (F.id === 'army') {
    H('power', h.x, 0, { eye: 'happy' }); const x = lerp(-half - 100, half + 160, clamp((t - .45) / 2.1, 0, 1)), y = Math.max(-285, L.top + 96) + Math.sin(t * 5) * 8;
    [0, 1, 2, 3, 4].forEach(i => { const s = .85 + i * .25, k = (t - s) / .4; if (k > 0 && k < 1) { const bx = lerp(lerp(-half - 100, half + 160, (s - .45) / 2.1), e.x + (i - 2) * 18, k), by = lerp(y + 24, g.cy, k * k); ell(bx, by, 20, 24, RAINBOW[i], 5); ell(bx - 6, by - 9, 5, 4, '#fff', 0); } });
    at(x, y, 0, 1.15, 1.15, () => { const m = F.col; poly([[-92, -10], [-104, -52], [-72, -48], [-58, -14]], shade(m, -.2), 5.5); svg('M-96 -12Q-20 -38 58 -26Q92 -18 90 2Q86 24 40 26Q-40 24 -96 0Z', m, 5.5); svg('M6 -26Q14 -52 42 -48Q58 -42 58 -26Z', '#a8ecff', 5); star(-28, 0, 14, '#fff', 4); box(-14, 4, 62, 15, 7, shade(m, .25), 5); ell(94, 0, 7, 34 * Math.abs(Math.sin(T * 40)) + 5, '#fff', 4); ell(92, 0, 9, 9, '#ffd23e', 5); });
  } else if (F.id === 'knight') {
    const k = ease(t / 1), down = clamp((t - 1.3) / .15, 0, 1), up = clamp((t - 1.9) / .4, 0, 1), sc = lerp(1 + k * 2.9, 1, up), a = lerp(-1.45 + Math.sin(t * 24) * .02 * k, -.12, down), p = down ? { ...P0, ax: 52, ay: -76, u: .16, fx: 34, gx: -30 } : heroPose(F.id, 'power', 0, 0, T), hp = handAt(p);
    drawHero2(p, { noweapon: true, eye: down ? 'fierce' : 'yell' }); at(h.x + hp[0] * (2 - p.sq), hp[1] * p.sq, a, 1, 1, () => { c.save(); if (up < 1) { c.globalAlpha = .55; box(-6, -34 * sc * .5, 96 * sc, 34 * sc, 40, '#fff3a0', 0); } c.restore(); sword(sc, '#fff6c8', F.col); ell(0, 0, 14, 14, '#8fa0c0', 4.5); });
    if (!down) for (let i = 0; i < 5; i++) star(h.x + 40 + Math.sin(T * 5 + i * 1.3) * 60, -170 - i * 44 * k, 11, RAINBOW[i], 4, T * 3);
  } else if (F.id === 'pirate') {
    const k = ease(t / .6), out = ease((t - 2.55) / .4); H('power', h.x, 0, { eye: t > .9 ? 'happy' : 'yell' }); const rec = [1, 1.55, 2.1].reduce((a, s) => t > s && t < s + .25 ? Math.sin((t - s) / .25 * Math.PI) : a, 0), cx = lerp(-half - 40, h.x + 70, k) - rec * 24 - out * (half + 200);
    [1, 1.55, 2.1].forEach(s => { const q = (t - s) / .2; if (q > 0 && q < 1) at(lerp(cx + 70, e.x - 20, q), lerp(-66, g.cy, q), q * 7, 1, 1, () => { ell(0, 0, 32, 25, '#2ecc57', 5.5); [-14, 0, 14].forEach(x => curve(x - 3, -20, x + 5, 0, x - 3, 20, 5, '#15803a')); }); });
    at(cx, 0, 0, 1, 1, () => { at(0, -52, -.12, 1, 1, () => { svg('M-46 -22Q-60 0 -46 22L58 27V-27Z', '#4a4668', 6); box(48, -32, 20, 64, 8, '#ffd23e', 5.5); ell(-56, 0, 9, 9, '#4a4668', 5); box(-18, -25, 10, 50, 4, '#ffd23e', 4); }); ell(-8, -22, 26, 24, '#b0713a', 6); ell(-8, -22, 8, 8, '#ffd23e', 4); for (let i = 0; i < 4; i++) line([[-8 + Math.cos(i * TAU / 4 + t * 4) * 9, -22 + Math.sin(i * TAU / 4 + t * 4) * 9], [-8 + Math.cos(i * TAU / 4 + t * 4) * 22, -22 + Math.sin(i * TAU / 4 + t * 4) * 21]], 4); });
  } else if (F.id === 'dino') {
    const k = t < 2.3 ? popIn(t / .7) : 1 - ease((t - 2.3) / .5), sc = 1 + Math.min(1.05, (-L.top - 60) / 205 - 1) * k, j = t > 1.6 && t < 2.1 ? (t - 1.6) / .5 : 0, a = t > 2.1 && t < 2.4 ? 1 : j; H(j ? 'jump' : 'power', h.x + a * 90 - (t > 2.4 ? 0 : 0), -Math.sin(j * Math.PI) * 120, { s: sc, eye: 'fierce', mouth: 'yell' });
  }
}
function drawHero2(p, o) { at(F.h.x, 0, 0, 1, 1, () => drawHero(F.id, p, F.col, T, o)); }

function drawFight() {
  const { h, e, g } = F, st = STAGES[F.i], u = L.u, S = L.S; drawBg(F.i);
  { // smiling sun, drifting clouds
    if (!st.inside) { const x = VW * .8, y = safe.t + 118 * u, r = (st.moon ? 34 : 27) * u, gl = F.sunT > 0; c.save(); c.globalAlpha = st.moon ? .22 : .5; if (st.moon) ell(x, y, r * 1.5, r * 1.5, st.sun, 0); else burst(x, y, r * 1.75, st.sun, 0, T * .3, 12); c.restore(); ell(x, y, r, r, st.sun, 0); if (st.moon) [[-19, -17, 6], [20, 15, 7], [16, -21, 4]].forEach(([a, b, q]) => ell(x + a * u, y + b * u, q * u, q * u, 'rgba(120,80,60,.16)', 0)); at(x, y, gl ? Math.sin(T * 20) * .2 : 0, u * .5, u * .5, () => { [-14, 14].forEach(q => gl ? curve(q - 7, 0, q, -12, q + 7, 0, 5, '#b8621b') : ell(q, -5, 4.5, 7, '#b8621b', 0)); curve(-14, 10, 0, gl ? 32 : 24, 14, 10, 5, '#b8621b'); }); }
    for (let i = 0; i < 3; i++) { const w = VW + 200 * u; if (st.cloud) cloud(((i * 217 * u + T * (7 + i * 4)) % w) - 100 * u, safe.t + (104 + i * 47) * u, (.72 + i * .2) * u, st.cloud); }
    if (st.night) for (let i = 0; i < 14; i++) star((i * 149.3 + 40) % VW, safe.t + (70 + (i * 83.7) % 210) * u, (2 + i % 3) * u * (.5 + .5 * Math.sin(T * 3 + i * 1.9)), '#fff', 0, T * .3 + i);
    if (st.snow || st.embers || st.float) for (let i = 0; i < 26; i++) { const x = (i * 137.5 + Math.sin(T + i) * 26 + VW * 2) % VW, k = (i * .137 + T * (.05 + i % 4 * .014)) % 1; dot(x, (st.snow ? k : 1 - k) * L.GY, (2 + i % 3) * u, st.snow ? '#fff' : pickN(st.float || ['#ffd23e', '#ff8a1f', '#ff5fb4'], i)); }
  }
  const sup = h.st === 'super' && F.phase === 'fight'; if (sup) { const a = Math.min(1, h.t * 4, (SUPERS[F.id].dur - h.t) * 4); rays(VW / 2, L.GY - 90 * S, Math.hypot(VW, VH), T * .5, RAINBOW, 14, Math.max(0, a) * .8); c.save(); c.globalAlpha = Math.max(0, a); ground2(); c.restore(); }
  c.save(); c.translate(VW / 2 + (F.shake ? rnd(-1, 1) * F.shake * .6 : 0), L.GY + (F.shake ? rnd(-1, 1) * F.shake * .6 : 0)); c.scale(S, S); c.translate(-F.camX - L.shift - F.push, 26);
  // shadows
  const sh = (x, y, w) => { c.save(); c.globalAlpha = .28 * clamp(1 + y / 420, .3, 1); ell(x, -1, w * clamp(1 + y / 520, .4, 1), 11, '#1a0f33', 0); c.restore(); }; sh(e.x, e.y, g.rad * 1.15); if (!sup) sh(h.x, h.y, 42);
  // the grump
  const mode = e.hurtT > 0 && F.phase === 'fight' && e.st !== 'dizzy' ? 'hurt' : e.mode, jit = e.st === 'tell' ? Math.sin(T * 50) * 3 : 0, sq = 1 - e.sq, hopY = F.phase === 'fight' && e.st === 'idle' ? -Math.abs(Math.sin(T * 4)) * 5 : 0, tg = e.st === 'tell' ? 1.06 : 1;
  at(e.x + jit + (e.hurtT > 0 ? 9 : 0), e.y + hopY, e.rot, (2 - sq) * tg, sq * tg, () => { if (e.boo && e.st === 'lunge') { const k = e.t / (.85 * F.V.lunge * slowK()); c.globalAlpha = k > .72 ? 1 : .28; } if (e.chick) chicken(mode, T); else g.draw(mode, T, e.sw); });
  if (mode === 'dizzy') for (let i = 0; i < 4; i++) { const a = T * 4 + i * TAU / 4; star(e.x + Math.cos(a) * 52, g.top - 6 + e.y + Math.sin(a) * 13, 11, '#ffe14d', 4, a); }
  if (e.st === 'tell') { const p = popIn(e.t / .2) * (1 + .1 * Math.sin(T * 16)); at(e.x - 6, g.top - 40, 0, p, p, () => { burst(0, 0, 36, '#ff3b4e', 5.5, T, 10); txt('!', 0, 0, 34, '#fff'); }); }
  // the hero, and the little buddy behind
  if (L.port) drawPal(Math.max(homeH() - 62, 38 - VW / L.S / 2 + F.camX + L.shift + F.push), 0, .32, F.phase === 'win' || h.st === 'super'); else drawPal(homeH() - 78, -74, .32, F.phase === 'win' || h.st === 'super', true);
  if (sup) drawSuper(); else {
    const beast = HEROES[F.id].beast, sp = h.spin > 0 ? (1 - h.spin) * TAU : h.st === 'hit' && beast && h.n === 3 ? clamp(h.t / .34, 0, 1) * TAU : 0, blink = h.inv > 0 && h.st !== 'hurt' && F.phase === 'fight'; c.save(); if (blink) c.globalAlpha = .6 + .3 * Math.sin(T * 12);
    c.translate(h.x, h.y); if (sp) { c.translate(0, -80); if (beast && h.st === 'hit') c.scale(Math.cos(sp) || .1, 1); else c.rotate(sp); c.translate(0, 80); }
    drawHero(F.id, h.pose, F.col, T, { eye: heroEye(h.st) }); c.restore();
    if (h.st === 'hit') drawSwing();
    if (h.st === 'shield') { const left = F.V.hold ? 1 - h.wear / F.V.hold : 1, k = popIn(h.t / .16) * (F.V.hold && !F.V.timed ? .72 + .28 * left : 1); c.save(); if (F.V.hold && !F.V.timed && left < .4) c.translate(Math.sin(T * 60) * 3, 0); c.globalAlpha = .42; ell(h.x + 8, -84, 92 * k, 100 * k, shade(F.col, .45), 0); c.globalAlpha = .95; ell(h.x + 8, -84, 92 * k, 100 * k, null, 6); c.beginPath(); c.arc(h.x + 8, -84, 80 * k, -2.5, -1.7); c.lineWidth = 9; c.strokeStyle = '#fff'; c.stroke(); c.restore(); }
    if (h.st === 'down') for (let i = 0; i < 4; i++) { const a = T * 4 + i * TAU / 4; star(h.x + 5 + Math.cos(a) * 46, -168 + Math.sin(a) * 12, 10, RAINBOW[i], 4, a); }
  }
  F.shots.forEach(s => at(s.x, s.y, s.vx > 0 ? s.t * 14 : 0, 1.12, 1.12, () => SHOTS[s.kind || g.shot](s.t)));
  if (F.cloud && F.cloud.t < 2.6) at(F.cloud.x, F.cloud.y, Math.sin(T * 9) * .15, 1, 1, () => { [[0, 0, 28], [26, 6, 20], [-26, 6, 20], [10, -16, 20], [-12, -14, 18]].forEach(q => ell(q[0], q[1], q[2], q[2], '#5a4a78', 5)); [[0, 0, 26], [22, 6, 18], [-22, 6, 18]].forEach(q => ell(q[0], q[1], q[2], q[2], '#5a4a78', 0)); [-11, 11].forEach(x => ell(x, 0, 7, 8, '#fff', 0)); [-9, 9].forEach(x => ell(x, 2, 3.5, 4, OUT, 0)); line([[-21, -14], [-5, -6]], 6); line([[21, -14], [5, -6]], 6); curve(-9, 20, 0, 10, 9, 20, 4.5); });
  F.loons.forEach(b => { curve(b.x, b.y + 34, b.x + Math.sin(T * 4) * 12, b.y + 58, b.x, b.y + 82, 4); ell(b.x, b.y, 34, 38, b.kind === 'heart' ? '#ff8fc8' : '#7de8ff', 5.5); if (b.kind === 'heart') heart(b.x, b.y, 17, '#ff3b4e', 4); else star(b.x, b.y, 19, '#ffe14d', 4.5); ell(b.x - 14, b.y - 18, 7, 5, '#fff', 0, -.6); });
  drawParts(); c.restore();
  drawHud();
}
const pickN = (a, i) => a[i % a.length];
function ground2() { const g = c.createLinearGradient(0, L.GY, 0, VH); g.addColorStop(0, '#ffe14d'); g.addColorStop(1, '#ff8a1f'); c.fillStyle = g; c.fillRect(0, L.GY - 2, VW, VH - L.GY + 4); }
function drawSwing() { // slash arcs, punches and water jets
  const { h, e, g } = F, last = h.n === 3, t0 = last ? .13 : .05, k = (h.t - t0) / (last ? .2 : .14), x = h.x, y = h.y;
  if (HEROES[F.id].ranged) {
    const J = jetOf(F.id); if (!last) { if (h.t > .04 && h.t < .2) { const x1 = x + 88, y1 = y - 74, x2 = lerp(x1, e.x - g.rad * .4, clamp((h.t - .04) / .06, 0, 1)), my = (y1 + g.cy) / 2 - 18; curve(x1, y1, (x1 + x2) / 2, my, x2, g.cy, 26, OUT); curve(x1, y1, (x1 + x2) / 2, my, x2, g.cy, 17, J.col); curve(x1, y1 - 3, (x1 + x2) / 2, my - 3, x2, g.cy - 3, 5, J.hi); } }
    else { const q = clamp((h.t - .08) / .12, 0, 1); if (q < 1) { const bx = lerp(x - 30, e.x - g.rad * .4, q), by = lerp(y - 150, g.cy, q) - Math.sin(q * Math.PI) * 50; ell(bx, by, 27, 30, J.ball, 5.5); ell(bx - 8, by - 11, 7, 5, '#fff', 0); } }
    return;
  }
  if (k <= 0 || k >= 1) return; c.save(); c.globalAlpha = 1 - k * k; const fist = !HEROES[F.id].weapon && !HEROES[F.id].beast, col = pickN(['#ffe14d', '#7de8ff', '#ff8fd0'], h.n - 1);
  if (fist && h.n < 3) { [-20, 0, 20].forEach((o, i) => line([[x + 20 - k * 20, y - 90 + o], [x + 66, y - 90 + o * .6]], i === 1 ? 11 : 7, i === 1 ? '#fff' : col)); }
  else { const a = h.n === 2 ? [1, -1.3] : last && fist ? [1.2, -1.5] : [-1.9, .7], R = last ? 132 : 108, s = lerp(a[0], a[1], clamp(k * 1.6 - .5, 0, 1)), f = lerp(a[0], a[1], clamp(k * 1.8, 0, 1)); [[0, 24, col], [-13, 9, '#fff']].forEach(([o, w, q]) => { c.beginPath(); c.arc(x + 6, y - 84, R + o, s, f, h.n === 2 || (last && fist)); c.lineWidth = w; c.lineCap = 'round'; c.strokeStyle = q; c.stroke(); }); }
  c.restore();
}
function drawHud() {
  const { h, e, g } = F, k = L.port ? Math.min(1, VW / 390) : L.k, top = safe.t + 26 * k, l = safe.l + 24 * k, r = VW - safe.r, pr = 21 * k, cx = VW / 2;
  for (let i = 0; i < 5; i++) { const on = i < h.hearts, low = on && h.hearts <= 2; heart(l + i * 27 * k, top, (13 + (low ? 2 * Math.sin(T * 8) : 0)) * k, on ? '#ff3b4e' : 'rgba(42,24,70,.35)', 4); if (on) ell(l + (i * 27 - 5) * k, top - 5 * k, 3.4 * k, 2.4 * k, '#fff', 0); }
  const bw = Math.min(VW * .29, 250 * k), bx = r - bw - 38 * k, q = clamp(e.show / e.max, 0, 1); // grump-o-meter: empty it to make a friend
  box(bx, top - 11 * k, bw, 22 * k, 11 * k, '#3a2466', 4.5); if (q > .01) box(bx + 3, top - 11 * k + 3, (bw - 6) * q, 22 * k - 6, 8 * k, q > .5 ? '#ff8a1f' : '#ff3b4e', 0); if (q > .08) box(bx + 9, top - 6 * k, (bw - 18) * q, 4 * k, 2, 'rgba(255,255,255,.55)', 0);
  ell(r - 24 * k, top, 20 * k, 20 * k, e.hp > 0 ? g.col : '#ffe14d', 4.5); at(r - 24 * k, top - 3 * k, 0, .42 * k, .42 * k, () => gface(0, 0, 1, e.hp <= 0 ? 'happy' : 'grump', T, { tooth: false }));
  if (F.lvl) { const z = .52 * k; peppers(F.lvl + 1, r - 12 * k - (F.lvl + 1) * 14.5 * z, top + 38 * k, z); }
  if (F.phase === 'intro') { const p = popIn((F.pt - .75) / .3), o = clamp((2.35 - F.pt) * 6, 0, 1); if (F.pt > .75 && o > 0) { c.save(); c.globalAlpha = o; at(cx, L.port ? safe.t + VH * .19 : VH * .25, -.03, p, p, () => txt(g.name, 0, 0, L.port ? 50 : 54 * L.k, [shade(g.col, .25), '#fff'], { max: VW * .82, tilt: .05, wob: 3, t: T, drop: 6 })); c.restore(); } }
  if (F.phase === 'win') {
    if (F.pt > 2.6) at(cx, L.port ? safe.t + VH * .18 : VH * .2, 0, popIn((F.pt - 2.6) / .35), popIn((F.pt - 2.6) / .35), () => txt('YOU WIN!', 0, 0, L.port ? 54 : 58 * L.k, RAINBOW, { max: VW * .86, wob: 7, t: T, tilt: .05, drop: 6 }));
    if (F.newBest && F.pt > 3) { const z = popIn((F.pt - 3) / .35); at(L.port ? cx : L.btns.jump.x - 20 * L.k, L.port ? safe.t + VH * .18 + 74 : VH * .56, 0, z, z, () => peppers(F.lvl + 1, 0, 0, 1.15 + .06 * Math.sin(T * 7))); }
    if (F.pt > 3.4) button({ id: 'next', main: true, x: L.port ? cx : L.btns.hit.x, y: L.port ? VH - safe.b - 120 * L.k : L.btns.hit.y, r: (L.port ? 72 : 60) * L.k, fire: afterWin }, '#2ecc57', ICON.play, { pulse: true, glow: true });
    return;
  }
  // big play buttons
  const B = L.btns, danger = !F.lesson && (e.st === 'tell' || e.st === 'lunge' || F.shots.some(s => s.vx < 0 && s.x > h.x - 20)), dn = id => ({ id, ...B[id], down: () => act(id), up: () => { held[id] = false; } }), full = h.meter >= 100;
  if (F.lesson) { c.fillStyle = 'rgba(30,12,60,.5)'; c.fillRect(0, 0, VW, VH); }
  if (h.st === 'down') {
    const n = B.hit; button({ id: 'hit', x: L.port ? cx : n.x, y: L.port ? VH - safe.b - 130 * L.k : n.y, r: n.r * 1.12, pad: 9, down: getUp }, '#ff5fb4', ICON.heart, { pulse: true, glow: true }); if (h.t > .6) hand((L.port ? cx : n.x) + 10, (L.port ? VH - safe.b - 130 * L.k : n.y) - n.r * .55);
  } else {
    button(dn('hit'), '#ff3b4e', ICON.hit, { glow: save.tut === 0 && F.phase === 'fight' }); button(dn('jump'), '#2ecc57', ICON.jump, { pulse: danger, glow: danger || F.lesson === 'jump' }); button(dn('shield'), '#2f86ff', ICON.shield, { pulse: danger, glow: danger || F.lesson === 'shield' });
    const s = dn('super'), a = h.meter / 100; button(s, full ? pickN(RAINBOW, Math.floor(T * 3)) : '#8a7fb0', () => star(0, 2, 32, full ? '#ffe14d' : '#cfc8e6', 6, full ? Math.sin(T * 6) * .2 : 0), { pulse: full, glow: full });
    if (!full) { c.beginPath(); c.arc(s.x, s.y, s.r + 1, -Math.PI / 2, -Math.PI / 2 + TAU * a); c.lineWidth = 8 * L.k; c.lineCap = 'butt'; c.strokeStyle = '#ffd23e'; if (a > .01) c.stroke(); }
    if (F.phase === 'fight') { const t = F.lesson ? B[F.lesson] : save.tut === 0 ? B.hit : full && save.tut === 2 ? B.super : null; if (t) hand(t.x + t.r * (F.lesson ? .6 : .1), t.y - t.r * (F.lesson ? 0 : .55), !!F.lesson); }
  }
  if (!F.paused) button({ id: 'pause', x: cx - (L.port ? 4 : 0), y: top + 3 * k, r: pr, pad: 1.15, fire() { if (F.phase === 'fight') { F.paused = true; held = {}; } } }, '#9b4dff', ICON.pause);
  else {
    hits = []; c.fillStyle = 'rgba(40,16,90,.72)'; c.fillRect(0, 0, VW, VH); const z = Math.min(1.5, Math.min(VW, VH) / 390), y = VH * .5;
    button({ id: 'res', main: true, x: cx, y, r: 70 * z, fire() { F.paused = false; } }, '#2ecc57', ICON.play, { pulse: true, glow: true });
    button({ id: 'map', x: cx - 130 * z, y: y + 20 * z, r: 42 * z, fire() { go(MAP); } }, '#ff8a1f', ICON.map); soundBtn(cx + 130 * z, y + 20 * z, 42 * z);
  }
}

/* ---------- new hero! ---------- */
const UNLOCK = {
  enter(id, from) { // a hero, or something to wear like 'hat:cowboy'
    const [tab, item] = id.split(':'); this.from = from; this.tab = item && tab; this.item = item; this.id = item ? save.hero : id; this.t = 0; Snd.song('title'); Snd.play('win'); setTimeout(() => screen === UNLOCK && Snd.say(item ? 'A present! ' + (tab === 'hat' ? HATS : FACES)[item].say : 'New hero! ' + HEROES[id].say), 500);
  },
  update(dt) { this.t += dt; this.n = (this.n || 0) - dt; if (this.n < 0) { this.n = .5; confetti(0, VW, -10, 12); } },
  draw() {
    const cx = VW / 2, cy = VH * .52, z = Math.min(VW / 260, VH / 400); c.fillStyle = '#ff5fb4'; c.fillRect(0, 0, VW, VH); rays(cx, cy, Math.hypot(VW, VH), T * .4, ['#ffd23e', '#ff5fb4', '#ff8a1f', '#ff5fb4'], 20);
    const k = popIn(this.t / .5), st = 'win'; ell(cx, cy + 100 * z, 90 * z, 20 * z, 'rgba(60,10,60,.3)', 0); at(cx, cy + 98 * z, 0, z * k * (this.tab === 'hat' || wearOf(this.id).hat ? .84 : 1), z * k * (this.tab === 'hat' || wearOf(this.id).hat ? .84 : 1), () => drawHero(this.id, heroPose(this.id, st, 0, 0, T), colOf(this.id), T, { eye: 'happy', wear: this.item ? { ...wearOf(this.id), [this.tab]: this.item } : undefined }));
    txt(this.item ? 'A PRESENT!' : HEROES[this.id].name, cx, safe.t + VH * .11, Math.min(64, VH * .12), RAINBOW, { max: VW * .85, wob: 5, t: T, drop: 6 }); drawParts();
    const r = 50 * L.k; button({ id: 'ok', main: true, x: L.port ? cx : VW - safe.r - r * 1.5, y: VH - safe.b - r * 1.4, r, fire: () => { save.hero = this.id; if (this.item) save.wear[this.id] = { ...save.wear[this.id], [this.tab]: this.item }; store(); go(MAP, beaten() < N ? this.from : undefined); } }, '#2ecc57', ICON.play, { pulse: true, glow: true });
  },
  tap(x, y) { spray('star', x, y, 10, 300); Snd.play('pop'); }
};

/* ---------- everyone is friends ---------- */
const FINALE = {
  enter(got, w = 0) { // w: the world that was just finished
    this.got = got; this.w = w; this.t = 0; this.n = 0; Snd.song('title'); Snd.play('win'); setTimeout(() => screen === FINALE && Snd.say(w === WORLDS.length - 1 ? 'You are the champion of everything! Everybody is your friend now! Tap to make fireworks!' : 'You are the champion of ' + WORLDS[w].say.replace(/!.*/, '') + '! Tap to make fireworks!'), 700);
  },
  update(dt) { this.t += dt; this.n -= dt; if (this.n < 0) { this.n = .9; this.boom(rnd(VW), rnd(VH * .1, VH * .4)); } },
  boom(x, y) { const q = pick(RAINBOW); for (let i = 0; i < 18; i++) { const a = i * TAU / 18; P('star', x, y, { vx: Math.cos(a) * 190, vy: Math.sin(a) * 190, g: 110, s: 9, col: i % 2 ? q : '#fff6a8', life: 1.1, vr: 4 }); } P('ring', x, y, { s: 110, col: q, life: .5 }); },
  draw() {
    const G = VH * (L.port ? .54 : .72), cx = VW / 2; sky(VW, VH, ['#2b1a80', '#8a35d6', '#ff6fb0']); for (let i = 0; i < 40; i++) dot((i * 97.3) % VW, (i * 53.7) % (VH * .6), 1.5 + (i % 3), 'rgba(255,255,255,.8)'); ell(cx, VH * 1.12, VW * 1.1, VH - G + VH * .22, '#4fd65a', 6); drawParts();
    const z = L.port ? VW / 640 : Math.min(VW / 1540, VH / 480), sp = L.port ? 3 : 6;
    GRUMPS.slice(this.w * 6, this.w * 6 + 6).forEach((g, i) => { const row = Math.floor(i / sp), x = cx + ((i % sp) - (sp - 1) / 2) * 200 * z + (L.port ? 0 : i < 3 ? -105 : 105) * z, y = G + (L.port ? row * 215 - 40 : 20) * z, j = Math.abs(Math.sin(T * 5 + i)) * 24 * z; ell(x, y, 70 * z, 13 * z, 'rgba(20,60,30,.35)', 0); at(x, y - j, Math.sin(T * 5 + i) * .07, z * .92, z * .92, () => g.draw('happy', T + i, 0)); });
    const hz = z * 1.25, hy = G + (L.port ? 400 : 118) * z; at(cx, hy, 0, hz, hz, () => { ell(0, 0, 44, 11, 'rgba(20,60,30,.35)', 0); const p = heroPose(save.hero, 'win', 0, 0, T); drawHero(save.hero, p, colOf(save.hero), T, { eye: 'happy', noweapon: true }); at(p.ax + 6, p.y + p.ay - 22, .15, 1, 1, trophy); });
    txt('CHAMPION!', cx, safe.t + VH * .12, Math.min(70, VH * .13), RAINBOW, { max: VW * .86, wob: 6, t: T, tilt: .04, drop: 6 });
    const r = 44 * L.k; if (this.t > 2) button({ id: 'ok', main: true, x: L.port ? cx : VW - safe.r - r * 1.5, y: VH - safe.b - r * 1.35, r, fire: () => { this.got ? go(UNLOCK, this.got, this.w * 6 + 5) : go(MAP, undefined, this.w); } }, '#2ecc57', ICON.play, { pulse: true });
  },
  tap(x, y) { this.boom(x, y); Snd.play('boom'); }
};

/* ---------- main loop ---------- */
function tick(dt) {
  T += dt; if (screen === FIGHT && F.paused) dt = 0;
  screen.update(dt); updParts(screen === FIGHT && (F.stop > 0) ? 0 : dt);
  if (wipe) { wipe.t += Math.max(dt, .001); if (!wipe.done && wipe.t > .32) { wipe.done = true; setScreen(wipe.s, ...wipe.a); } if (wipe.t > .68) wipe = null; }
}
function render() {
  c = g2; c.setTransform(DPR, 0, 0, DPR, 0, 0); c.globalAlpha = 1; hits = []; screen.draw(); if (screen === TITLE || screen === MAP) drawParts();
  if (wipe) { const R = Math.hypot(VW, VH) * .62, k = wipe.t < .32 ? wipe.t / .32 : 1 - (wipe.t - .32) / .36; c.beginPath(); c.arc(VW / 2, VH / 2, R * ease(k), 0, TAU); paint(wipe.col, 14); if (k > .5) star(VW / 2, VH / 2, 90 * k, '#fff', 8, T * 5); }
}
let lastT = 0, slowN = 0;
function frame(now) {
  const raw = now - lastT, dt = clamp(raw / 1000, 0, .034); lastT = now;
  if (raw > 24 && raw < 120) { if (++slowN > 150 && maxDPR > 1.5) { maxDPR = 1.5; resize(); } } else if (slowN > 0) slowN -= .5; // older phone: draw a bit softer, play smoother
  requestAnimationFrame(frame); if (!HB.manual) { tick(dt); render(); } } // ask for the next frame first, so one bad frame can't freeze the game
const HB = window.HB = { manual: false, save, act, tick, render, set: (n, ...a) => setScreen({ TITLE, PICK, DRESS, MAP, FIGHT, UNLOCK, FINALE }[n], ...a), get F() { return F; }, get hits() { return hits; }, get screen() { return Object.entries({ TITLE, PICK, DRESS, MAP, FIGHT, UNLOCK, FINALE }).find(e => e[1] === screen)[0]; }, run(sec, bot) { for (let i = 0; i < sec * 60; i++) { if (bot) bot(i); tick(1 / 60); } render(); } };
resize(); setScreen(TITLE); requestAnimationFrame(frame);
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
