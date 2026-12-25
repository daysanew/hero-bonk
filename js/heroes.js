// The heroes. All share one body with bendy arms and legs; each has its own costume and moves.
const SUITS = ['#ff3b4e', '#ff8a1f', '#ffd02e', '#2ecc57', '#2f86ff', '#9b4dff', '#ff5fb4', '#454a6b', '#17c8bf', '#a0683a', '#f4f6ff', '#a4e82a', '#e8b21c', 'rainbow'];
const ALT = { '#ff3b4e': '#ffd23e', '#ff8a1f': '#2f86ff', '#ffd02e': '#ff3b4e', '#2ecc57': '#ffd23e', '#2f86ff': '#ff3b4e', '#9b4dff': '#ffd23e', '#ff5fb4': '#31d0ff', '#454a6b': '#ff3b4e', '#17c8bf': '#ffd23e', '#a0683a': '#2ecc57', '#f4f6ff': '#ff3b4e', '#a4e82a': '#9b4dff', '#e8b21c': '#ff3b4e' };
let wearOf = () => ({}); // what a hero is dressed up in: { trim, hat, face }. The game fills this in
const SKIN = '#f7c08f', SKIN2 = '#e59f6c';

// a = front hand, b = back hand, f = front foot, g = back foot, r = whole-body tilt, u = lean from the hips (feet stay put), wa = weapon angle
// a is the far arm and b the near one: everybody is turned a little to the right, chest and face alike. hr = nod, hq = head turn (minus looks back toward us)
const P0 = { x: 0, y: 0, r: 0, u: 0, sq: 1, hx: 0, hy: 0, hr: 0, hq: 0, ax: 42, ay: -76, bx: -27, by: -58, fx: 17, fy: 0, gx: -17, gy: 0, wa: -.7 };

function eyes(mode, t) { // the kid-hero face, looking right
  const ex = [4, 27];
  if (mode === 'happy') ex.forEach(x => curve(x - 7, 1, x, -11, x + 7, 1, 5));
  else if (mode === 'shut') { line([[-3, -8], [8, -2], [-3, 4]], 5); line([[34, -8], [23, -2], [34, 4]], 5); }
  else if (mode === 'dizzy') ex.forEach(x => spiral(x, -2, 10, t * 8, 3));
  else if (mode === 'open' && t % 3.6 > 3.47) ex.forEach(x => curve(x - 7, -3, x, 3, x + 7, -3, 5)); // blink
  else {
    ex.forEach((x, i) => { ell(x, -2, 5.8 - i * .8, 8.5, OUT, 0); ell(x + 1.5, -5, 2, 2.8, '#fff', 0); });
    if (mode === 'fierce') { line([[-6, -17], [10, -12]], 5); line([[38, -17], [22, -12]], 5); }
  }
}
function mouth(mode) {
  if (mode === 'happy' || mode === 'yell') { c.beginPath(); c.moveTo(4, 12); c.quadraticCurveTo(16, 10, 28, 12); c.quadraticCurveTo(26, 30, 16, 30); c.quadraticCurveTo(6, 30, 4, 12); paint('#a3213f', 4); ell(16, 25, 6, 3.5, '#ff7d92', 0); }
  else if (mode === 'shut' || mode === 'dizzy') ell(16, 18, 6, 7, '#a3213f', 4);
  else curve(6, 14, 17, 23, 27, 12, 4.5);
}
function sword(k, blade = '#e9f2ff', guard = '#ffd23e', curved = false) { // drawn from the hand, pointing right
  if (curved) { c.beginPath(); c.moveTo(6, -8 * k); c.quadraticCurveTo(50 * k, -6 * k, 82 * k, -26 * k); c.quadraticCurveTo(66 * k, 14 * k, 6, 9 * k); c.closePath(); paint(blade, 5); }
  else { c.beginPath(); c.moveTo(6, -8 * k); c.lineTo(76 * k, -8 * k); c.lineTo(92 * k, 0); c.lineTo(76 * k, 8 * k); c.lineTo(6, 8 * k); c.closePath(); paint(blade, 5); line([[14 * k, 0], [72 * k, 0]], 3 * k, '#9fb6da'); }
  const q = Math.min(k, 1.7); box(2, -8 * k - 9 * q, 11 * q, 16 * k + 18 * q, 5, guard, 4.5);
}

const HEROES = {
  super: {
    say: 'Super hero!', name: 'SUPER HERO', col: 0, leg: k => k.m, boot: k => k.a, arm: k => k.m, hand: k => k.a,
    back(k, t) {
      const w = Math.sin(t * 7) * 7, w2 = Math.sin(t * 7 + 1.4) * 9;
      c.beginPath(); c.moveTo(10, -100); c.quadraticCurveTo(-36, -98 + w, -62, -26 + w2); c.quadraticCurveTo(-44, -30, -36, -14 + w); c.quadraticCurveTo(-24, -26, -12, -14); c.lineTo(8, -60); c.closePath(); paint(k.a);
    },
    body(k) { box(-27, -58, 54, 12, 5, k.a, 4); at(9, -70, 0, .9, 1, () => star(0, 0, 12, k.a, 4)); }, collar: k => k.a,
    head(k, eye, t, q) {
      ell(0, 0, 43, 41, SKIN);
      c.save(); c.beginPath(); c.ellipse(0, 0, 41, 39, 0, 0, TAU); c.clip(); c.translate(q, 0);
      c.beginPath(); c.moveTo(-60, -18); c.lineTo(-46, -20); c.quadraticCurveTo(10, -32, 46, -20); c.lineTo(60, -18); c.lineTo(60, 6); c.lineTo(46, 6); c.quadraticCurveTo(28, 18, 16, 6); c.quadraticCurveTo(2, 18, -14, 8); c.lineTo(-60, 4); c.closePath(); paint(k.m, 4); c.restore();
      [4, 27].forEach((x, i) => ell(x + q, -3, 9.8 - i * 1.2, 11, '#fff', 0));
      svg('M-42 -14C-50 -50 -12 -66 14 -54C34 -62 48 -44 40 -36C48 -30 44 -20 40 -18C26 -34 4 -26 -16 -26C-30 -26 -30 -12 -42 -14Z', '#5a3420');
      ell(-32 + q * .6, 6, 7, 9, SKIN, 4);
    }
  },
  ninja: {
    say: 'Ninja!', name: 'NINJA', col: 7, leg: k => k.m, boot: k => k.d, arm: k => k.m, hand: k => k.d,
    back() { },
    headBack(k, t) { [0, 1].forEach(i => { const w = Math.sin(t * 9 + i * 1.5) * 9; c.beginPath(); c.moveTo(-36, -28); c.quadraticCurveTo(-62, -38 + w + i * 14, -90, -20 + w * 1.3 + i * 18); c.lineTo(-82, -4 + w + i * 18); c.quadraticCurveTo(-58, -22 + w + i * 12, -36, -14); c.closePath(); paint(k.a, 4.5); }); ell(-41, -21, 7, 9, k.a, 4.5); },
    body(k) { line([[-14, -92], [22, -62]], 5, k.d); line([[25, -90], [0, -64]], 5, k.d); box(-28, -62, 56, 13, 5, k.a, 4.5); }, collar: k => k.d,
    head(k, eye, t, q) {
      ell(0, 0, 43, 41, k.m); ell(-14, -20, 14, 8, k.l, 0, -.5);
      box(-14 + q, -17, 56, 30, 14, SKIN, 4.5);
      c.save(); c.beginPath(); c.ellipse(0, 0, 43, 41, 0, 0, TAU); c.clip(); c.beginPath(); c.moveTo(-50, -20); c.quadraticCurveTo(0, -36, 50, -20); c.lineTo(50, -32); c.quadraticCurveTo(0, -46, -50, -32); c.closePath(); paint(k.a, 4); c.restore();
    },
    nomouth: true, weapon: (k, s) => sword(s * .92, '#eef6ff', k.a)
  },
  army: {
    say: 'Army man!', name: 'ARMY MAN', col: 3, leg: k => k.m, boot: k => k.d, arm: k => k.m, hand: k => k.l, ranged: true,
    back(k) { box(-48, -94, 28, 42, 8, k.d); ell(-35, -95, 17, 8, k.l, 4.5); },
    body(k) { line([[-12, -92], [24, -62]], 7, k.d); box(-28, -62, 56, 12, 4, k.d, 4.5); [-8, 12].forEach(x => box(x, -64, 13, 15, 4, k.l, 4)); }, collar: k => k.d,
    head(k, eye, t, q) {
      ell(0, 0, 41, 40, k.l); curve(-37 + q * .5, -12, -30 + q, 32, 4 + q * .5, 38, 5, k.d);
      if (k.hat) return svg(HAIR, k.m); c.beginPath(); c.moveTo(-50, -8); c.bezierCurveTo(-54, -66, 50, -68, 52, -14); c.quadraticCurveTo(10, -26, -50, -8); c.closePath(); paint(k.m);
      curve(-34, -30, -20, -50, 8, -51, 6, k.l); star(18 + q, -34, 11, '#fff', 4);
    },
    weapon(k, s) { at(0, 0, 0, s, s, () => { box(-30, -3, 24, 13, 5, '#ff9a1f', 4.5); box(-12, -13, 48, 21, 8, '#ff9a1f', 4.5); ell(8, -19, 17, 12, '#4fd2ff', 4.5); ell(4, -23, 5, 3, '#fff', 0); box(36, -9, 18, 11, 4, '#2f86ff', 4.5); }); }
  },
  knight: {
    say: 'Knight!', name: 'KNIGHT', col: 4, leg: () => '#b9c6de', boot: () => '#8fa0c0', arm: () => '#b9c6de', hand: () => '#8fa0c0',
    back() { },
    shieldArm(k) { svg('M-24 -26Q0 -36 24 -26V2Q22 24 0 34Q-22 24 -24 2Z', k.m); line([[0, -26], [0, 26]], 7, k.a); line([[-18, -4], [18, -4]], 7, k.a); },
    collar: () => '#b9c6de',
    body(k) { c.beginPath(); c.moveTo(-9, -98); c.lineTo(20, -98); c.lineTo(27, -46); c.lineTo(-15, -46); c.closePath(); paint(k.m, 4.5); at(10, -73, 0, .9, 1, () => star(0, 0, 11, k.a, 4)); box(-28, -60, 56, 9, 4, '#8a5a34', 4); },
    head(k, eye, t, q) {
      const w = Math.sin(t * 6) * 6;
      if (!k.hat) { c.beginPath(); c.moveTo(0, -38); c.bezierCurveTo(-4, -78, -50, -82 + w, -72, -44 + w); c.bezierCurveTo(-50, -56 + w, -34, -40, -24, -30); c.closePath(); paint(k.a); }
      ell(0, 0, 44, 42, '#dfe8f8'); ell(-18, -20, 12, 7, '#fff', 0, -.6);
      c.save(); c.translate(q, 0); box(-14, -18, 57, 44, 15, SKIN, 4.5);
      c.beginPath(); c.moveTo(-20, -14); c.quadraticCurveTo(14, -30, 47, -14); c.lineTo(45, -28); c.quadraticCurveTo(14, -48, -20, -28); c.closePath(); paint('#b9c6de', 4.5);
      ell(-22, -16, 7, 7, '#ffd23e', 4); c.restore();
    },
    weapon: (k, s) => sword(s)
  },
  pirate: {
    say: 'Pirate!', name: 'PIRATE', col: 5, unlock: 3, leg: () => '#6b4a34', boot: () => '#3b3047', arm: k => k.m, hand: () => SKIN,
    back(k, t) { const w = Math.sin(t * 5) * 4; c.beginPath(); c.moveTo(-20, -90); c.lineTo(-44 + w, -22); c.lineTo(-14, -30); c.closePath(); paint(k.m); },
    body(k) {
      box(-6, -98, 33, 50, 6, '#fff', 0); [-90, -78, -66].forEach(y => box(-6, y, 33, 6, 1, '#ff3b4e', 0));
      c.beginPath(); c.moveTo(-28, -90); c.lineTo(-6, -99); c.lineTo(-5, -44); c.lineTo(-28, -44); c.closePath(); paint(k.m, 4); box(-28, -62, 56, 12, 4, k.a, 4.5); box(6, -64, 15, 16, 4, '#ffe98a', 4);
    },
    collar: () => '#ff3b4e',
    head(k, eye, t, q) {
      const e = q * .6; ell(0, 0, 42, 40, SKIN); ell(-31 + e, 8, 7, 9, SKIN, 4); ell(-33 + e, 20, 5, 6, '#ffd23e', 3.5);
      line([[-38, -20], [27 + q, -2], [41, 3]], 4.5); ell(27 + q, -2, 11, 12, OUT, 0);
      if (k.hat) return svg(HAIR, '#5a3420'); c.beginPath(); c.moveTo(-58, -18); c.bezierCurveTo(-60, -44, -34, -40, -26, -52); c.bezierCurveTo(-14, -76, 32, -76, 40, -50); c.bezierCurveTo(46, -40, 64, -42, 58, -18); c.quadraticCurveTo(0, -38, -58, -18); c.closePath(); paint(k.m);
      c.translate(q, 0); line([[-2, -40], [24, -52]], 5, '#fff'); line([[-2, -52], [24, -40]], 5, '#fff'); ell(11, -50, 9, 8, '#fff', 0); ell(8, -51, 2.2, 2.6, OUT, 0); ell(14, -51, 2.2, 2.6, OUT, 0); c.translate(-q, 0);
    },
    oneEye: true, weapon: (k, s) => sword(s * .95, '#eef6ff', '#ffd23e', true)
  },
  dino: {
    say: 'Dinosaur! Rawr!', name: 'DINO', col: 1, unlock: 6, leg: k => k.m, boot: k => k.d, arm: k => k.m, hand: k => k.d,
    back(k, t) {
      const w = Math.sin(t * 6) * 10;
      [[-46, -58], [-68, -48], [-88, -46]].forEach(([x, y], i) => poly([[x - 9, y + 8 + w * i * .3], [x - 6, y - 14 + w * i * .4], [x + 9, y + 4 + w * i * .3]], k.a, 4));
      c.beginPath(); c.moveTo(-8, -84); c.quadraticCurveTo(-54, -58, -106, -54 + w); c.quadraticCurveTo(-66, -26, -6, -36); c.closePath(); paint(k.m);
    },
    body(k) { ell(12, -70, 15, 25, shade(k.a, .45), 0); [-84, -72, -60].forEach(y => curve(0, y, 12, y + 5, 24, y, 3, k.a)); },
    collar: k => k.m,
    head(k, eye, t, q) {
      [[-34, -40], [-46, -16], [-44, 10]].forEach(([x, y]) => poly([[x + 12, y - 8], [x - 12, y - 4], [x + 6, y + 14]], k.a, 4.5));
      c.beginPath(); c.moveTo(-42, 10); c.bezierCurveTo(-50, -56, 20, -70, 34, -46); c.bezierCurveTo(62, -48, 68, -20, 56, -14); c.quadraticCurveTo(20, -20, 0, -14); c.lineTo(-4, 38); c.quadraticCurveTo(-38, 40, -42, 10); c.closePath(); paint(k.m);
      box(-14 + q, -18, 56, 52, 20, SKIN, 4.5);
      [2, 16, 30, 44].forEach(x => poly([[x - 6, -18], [x + 6, -18], [x, -6]], '#fff', 3.5));
      ell(12, -44, 10, 11, '#fff', 4.5); ell(15, -43, 4.5, 6, OUT, 0); ell(52, -36, 3, 3, OUT, 0); ell(-20, -34, 9, 6, k.l, 0, -.7);
    },
    low: 4, turn: .5, hat: [-4, -24], beast: true
  }
};
const HERO_IDS = Object.keys(HEROES);

const NECK = [7, -96], HIP = -50; // the head turns on the neck, the body leans from the hips
function handAt(p) { const y = p.ay - HIP, a = Math.cos(p.u), b = Math.sin(p.u); return [p.ax * a - y * b, HIP + p.ax * b + y * a]; }
function drawHero(id, p, col, t, o = {}) { // feet at 0,0, facing right
  const h = HEROES[id], k = o.pal || { m: col, d: shade(col, -.32), l: shade(col, .4), a: ALT[col] || '#ffffff' }, wear = o.wear || wearOf(id); if (wear.trim) k.a = wear.trim; k.hat = !!wear.hat;
  c.save(); c.translate(p.x, p.y); c.translate(0, -70); c.rotate(p.r); c.translate(0, 70); c.scale(2 - p.sq, p.sq);
  const arm = h.arm(k), hand = h.hand(k), leg = h.leg(k), boot = h.boot(k), lean = f => { c.save(); c.translate(0, HIP); c.rotate(p.u); c.translate(0, -HIP); f(); c.restore(); };
  // back to front: cape, far arm, legs, chest, far hand, near arm, head
  lean(() => { h.back(k, t); limb(21, -86, p.ax, p.ay, 34, 14, arm); });
  [[13, p.fx, p.fy], [-11, p.gx, p.gy]].forEach(([hx, x, y]) => { limb(hx, -48, x, y - 10, -20, 17, leg); ell(x + 5, y - 7, 17, 10, boot, 4.5); });
  lean(() => {
    const suit = id === 'knight' ? '#dfe8f8' : k.m, chest = () => { c.beginPath(); c.moveTo(-10, -105); c.lineTo(15, -105); c.quadraticCurveTo(29, -102, 32, -84); c.quadraticCurveTo(33, -66, 27, -46); c.quadraticCurveTo(2, -36, -27, -46); c.quadraticCurveTo(-28, -66, -29, -86); c.quadraticCurveTo(-27, -101, -10, -105); c.closePath(); };
    chest(); paint(suit); c.save(); c.clip(); box(-40, -110, 24, 80, 0, shade(suit, -.16), 0); c.restore(); // the side of the chest that is turned away
    h.body(k);
    if (h.weapon && !o.noweapon) at(p.ax, p.ay, p.wa, 1, 1, () => h.weapon(k, o.big || 1));
    ell(p.ax, p.ay, 13.5, 13.5, hand, 4.5);
    ell(5, -91, 25, 11, h.collar(k), 4.5);
    limb(-17, -85, p.bx, p.by, 30, 15, arm); if (h.shieldArm) at(p.bx, p.by, 0, .9, .9, () => h.shieldArm(k)); else ell(p.bx, p.by, 13.5, 13.5, hand, 4.5);
    c.save(); c.translate(NECK[0] + p.hx, NECK[1] + p.hy); c.rotate(p.hr - (p.u + p.r) * .5); c.translate(1, -33); // looks ahead when the body leans, but only as far as a neck can
    const eye = o.eye || 'open', q = clamp(p.hq, -9, 3) * (h.turn || 1); if (h.headBack) h.headBack(k, t); h.head(k, eye, t, q);
    c.translate(q, h.low || 0);
    if (h.oneEye) { c.save(); c.beginPath(); c.rect(-30, -40, 45, 80); c.clip(); eyes(eye, t); c.restore(); } else eyes(eye, t);
    if (!h.nomouth) mouth(o.mouth || eye);
    if (wear.face) FACES[wear.face].draw(t); if (wear.hat) { c.translate(-q * .5 + (h.hat ? h.hat[0] : 0), h.hat ? h.hat[1] - (h.low || 0) : 0); HATS[wear.hat].draw(t); }
    c.restore();
  });
  c.restore();
}

// What the body should be doing right now. Returned values are eased toward by the game loop.
function heroPose(id, st, t, n, clock) {
  const h = HEROES[id], s = Math.sin, p = { ...P0 };
  if (h.ranged) { p.wa = -.4; p.ax = 48; p.ay = -80; p.bx = 22; p.by = -66; } if (h.shieldArm) { p.bx = -30; p.by = -62; }
  switch (st) {
    case 'idle': p.sq = 1 + .022 * s(clock * 5.5); p.ay += 4 * s(clock * 5.5); p.by += 4 * s(clock * 5.5 + 1); p.hy = 1.8 * s(clock * 5.5 - .9); p.hr = .05 * s(clock * 2.75 - .6); p.hq = -2 - 6 * ease(s(clock * .9) * 3 - 1.6); p.u = .02 * s(clock * 2.75); p.wa += .08 * s(clock * 5.5); break;
    case 'run': { const a = clock * 13; p.fx = s(a) * 30; p.fy = -Math.max(0, Math.cos(a)) * 20; p.gx = -s(a) * 30; p.gy = -Math.max(0, -Math.cos(a)) * 20; p.u = .16; p.hx = 3; p.hy = 2.5 * s(a * 2 - .8); p.hr = .07 * s(a * 2 - .8); p.y = -Math.abs(Math.cos(a)) * 6; p.ax = 38 - s(a) * 16; p.bx = -18 + s(a) * 24; break; }
    case 'hit': {
      const go = t > (n === 3 ? .13 : .06); p.hx = go ? 7 : -4; p.hy = go ? 2 : 0; p.hr = go ? .1 : -.1; p.hq = go ? 2 : -6; // wind up looking back a touch, then lead with the chin
      if (h.ranged) {
        if (n < 3 && h.summon) { p.ax = 58; p.ay = -112; p.wa = -.15; p.hr = -.12; p.bx = -40; p.by = -72; p.u = go ? .04 : -.08; } // blows the horn
        else if (n < 3 && h.jet && h.jet.kind === 'magic') { p.ax = go ? 72 : 44; p.ay = go ? -106 : -142; p.wa = go ? -.12 : -1.5; p.u = go ? .08 : -.1; p.bx = -40; p.by = -84; p.fx = 28; p.gx = -26; } // a flick of the wand
        else if (n < 3) { p.ax = go ? 44 : 54; p.ay = -98; p.wa = 0; p.u = go ? -.08 : 0; p.bx = 26; p.by = -88; p.fx = 26; p.gx = -24; } // up at the shoulder
        else if (go) { p.bx = 64; p.by = -92; p.u = .28; p.ax = 14; p.ay = -58; p.wa = .1; p.fx = 30; p.gx = -30; } else { p.bx = -66; p.by = -134; p.u = -.22; }
      } else if (h.beast) {
        if (n === 1) { p.hx = go ? 9 : -4; p.hy = go ? 4 : 0; p.hr = go ? .42 : -.3; p.u = go ? .42 : -.14; p.ax = go ? 26 : 40; p.ay = -64; p.bx = -50; p.fx = 34; p.gx = -30; }
        else if (n === 2) { if (go) { p.ax = 80; p.ay = -74; p.bx = 72; p.by = -98; p.u = .2; p.fx = 32; p.gx = -30; } else { p.ax = 76; p.ay = -130; p.bx = -64; p.by = -142; p.u = -.15; } }
        else { p.hr = -.16; p.hx = 0; p.y = -16; p.ax = 66; p.ay = -104; p.bx = -64; p.by = -104; }
      } else if (h.weapon) {
        if (n === 1) { if (go) { p.ax = 66; p.ay = -70; p.wa = .4; p.u = .18; p.fx = 32; p.gx = -28; } else { p.ax = 70; p.ay = -134; p.wa = -2; p.u = -.12; } }
        else if (n === 2) { if (go) { p.ax = 70; p.ay = -112; p.hr = -.2; p.hx = 1; p.wa = -.9; p.u = -.12; p.fx = 30; p.gx = -24; } else { p.ax = 40; p.ay = -50; p.wa = .25; p.u = .16; } }
        else if (go) { p.ax = 70; p.ay = -62; p.wa = .12; p.u = .28; p.fx = 36; p.gx = -34; } else { p.ax = 70; p.ay = -140; p.wa = -2.1; p.y = -56; p.fy = -14; p.gy = -10; p.u = -.15; }
      } else {
        if (n === 1) { p.ax = go ? 92 : 30; p.ay = go ? -86 : -72; p.u = go ? .16 : -.1; p.fx = 32; p.gx = -28; }
        else if (n === 2) { p.bx = go ? 88 : -46; p.by = go ? -84 : -76; p.ax = 30; p.ay = -62; p.u = go ? .2 : -.05; p.fx = 32; p.gx = -30; }
        else if (h.kick) { if (go) { p.fx = 92; p.fy = -66; p.gx = -16; p.gy = -14; p.y = -26; p.u = -.3; p.ax = 40; p.ay = -100; p.bx = -52; p.by = -76; p.hr = -.05; p.hx = 2; } else { p.sq = .88; p.fx = 20; p.gx = -20; p.ax = 34; p.ay = -84; p.bx = 14; p.by = -76; p.u = .14; } }
        else if (go) { p.ax = 76; p.ay = -148; p.hr = -.3; p.hx = -1; p.y = -46; p.u = -.06; p.fy = -8; p.gy = 6; } else { p.sq = .87; p.ax = 34; p.ay = -46; p.u = .2; p.fx = 26; p.gx = -26; }
      }
      break;
    }
    case 'jump': p.hr = -.16; p.hy = -2; p.fy = -16; p.fx = 26; p.gy = -8; p.gx = -24; p.ax = 78; p.ay = -124; p.bx = -66; p.by = -126; p.wa = -1; break;
    case 'dive': p.r = .5; p.hx = 5; p.hr = .06; p.fx = 40; p.fy = 0; p.gx = -14; p.gy = -20; p.ax = 68; p.ay = -92; p.bx = -58; p.by = -112; p.wa = .3; break;
    case 'shield': p.sq = .94; p.hx = -3; p.hy = 4; p.hr = .12; p.ax = 44; p.ay = -68; p.bx = h.shieldArm ? 54 : 30; p.by = -72; p.fx = 26; p.gx = -26; p.u = -.05; p.wa = h.ranged ? -.25 : -.55; break;
    case 'hurt': p.r = -.35; p.ax = 78; p.ay = -108; p.bx = -60; p.by = -112; p.fx = 34; p.fy = -14; p.hr = -.2; p.hx = -4; p.hq = -6; p.wa = -.7; break;
    case 'down': p.y = 34; p.fx = 48; p.fy = -34; p.gx = 24; p.gy = -34; p.ax = 44; p.ay = -56; p.bx = -40; p.by = -50; p.hr = .06 + .2 * s(clock * 3); p.hx = 5 * s(clock * 3); p.hq = -3 + 5 * s(clock * 3 + 1); p.hy = 3; p.wa = .05; break;
    case 'win': { const j = Math.abs(s(clock * 6)); p.y = -j * 34; p.sq = .94 + j * .08; p.ax = 78; p.ay = -128 - 8 * s(clock * 12); p.bx = -68; p.by = -130 + 8 * s(clock * 12); p.wa = -1.2 + .25 * s(clock * 6); p.hr = -.08 + .15 * s(clock * 6 - .7); p.hq = -4 + 4 * s(clock * 3); p.hy = 2 - j * 4; p.fx = 22 + j * 8; p.gx = -22 - j * 8; break; }
    case 'power': p.hr = -.22; p.hy = -1; p.ax = 76; p.ay = -138; p.bx = -46; p.by = -66; p.wa = -1.4; p.fx = 26; p.gx = -26; p.sq = 1.03; break;
    case 'fly': p.r = 1.25; p.ax = 52; p.ay = -166; p.bx = -34; p.by = -50; p.fx = 8; p.gx = -14; p.fy = 8; p.hr = -.55; p.hx = -2; break;
  }
  return p;
}
const heroEye = (st) => ({ hit: 'fierce', dive: 'fierce', shield: 'fierce', hurt: 'shut', down: 'dizzy', win: 'happy', power: 'yell', jump: 'yell', fly: 'fierce' })[st] || 'open';
