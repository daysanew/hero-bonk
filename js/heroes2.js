// More heroes. Same body and same rules as heroes.js; each only brings its own costume.
// weapon: swings it. ranged: squirts or zaps from far away (jet = what comes out). beast: bites and tail-spins. kick: ends the combo with a flying kick.
const HAIR = 'M-42 -14C-50 -50 -12 -66 14 -54C34 -62 48 -44 40 -36C48 -30 44 -20 40 -18C26 -34 4 -26 -16 -26C-30 -26 -30 -12 -42 -14Z';
const bald = (q, col = SKIN) => { ell(0, 0, 43, 41, col); ell(-32 + q * .6, 6, 7, 9, col, 4); };
function toothyHood(k, q, path) { // a kid peeking out of an animal hood
  svg(path, k.m); box(-14 + q, -18, 56, 52, 20, SKIN, 4.5); [2, 16, 30, 44].forEach(x => poly([[x - 6, -18], [x + 6, -18], [x, -6]], '#fff', 3.5));
}

Object.assign(HEROES, {
  karate: {
    say: 'Karate kid! Hi-ya!', name: 'KARATE KID', col: 10, kick: true, leg: k => k.m, boot: () => SKIN, arm: k => k.m, hand: () => SKIN,
    back() { }, headBack: HEROES.ninja.headBack, collar: k => k.m,
    body(k) {
      poly([[1, -100], [21, -100], [11, -78]], SKIN, 4); line([[0, -98], [14, -64]], 5, k.d); line([[24, -96], [6, -66]], 5, k.d);
      line([[8, -54], [2, -34]], 13); line([[8, -54], [2, -34]], 6, k.a); line([[11, -54], [17, -36]], 13); line([[11, -54], [17, -36]], 6, k.a); box(-28, -62, 57, 12, 4, k.a, 4.5); box(4, -64, 13, 16, 4, k.a, 4);
    },
    head(k, eye, t, q) {
      bald(q); svg('M-43 0C-58 -40 -32 -62 2 -60C36 -62 54 -38 45 -10C40 -22 34 -26 26 -26L20 -16L12 -27L4 -16L-4 -27C-16 -26 -26 -20 -28 -6C-32 4 -40 6 -43 0Z', '#33283f'); ell(-32 + q * .6, 7, 7, 9, SKIN, 4);
      c.save(); c.beginPath(); c.ellipse(0, 0, 49, 46, 0, 0, TAU); c.clip(); c.beginPath(); c.moveTo(-54, -18); c.quadraticCurveTo(0, -38, 54, -18); c.lineTo(54, -31); c.quadraticCurveTo(0, -51, -54, -31); c.closePath(); paint(k.a, 4.5); c.restore();
    }
  },
  monk: {
    say: 'Monk!', name: 'MONK', col: 1, unlock: 8, leg: k => k.m, boot: () => '#8a5a34', arm: () => SKIN, hand: () => SKIN, collar: () => SKIN,
    back(k, t) { const w = Math.sin(t * 5) * 4; c.beginPath(); c.moveTo(-18, -92); c.quadraticCurveTo(-42, -60, -40 + w, -26); c.lineTo(-16, -34); c.closePath(); paint(k.m); },
    body(k) {
      c.beginPath(); c.moveTo(-4, -104); c.quadraticCurveTo(28, -106, 31, -84); c.lineTo(30, -70); c.quadraticCurveTo(10, -76, -4, -104); c.closePath(); paint(SKIN, 4);
      line([[-10, -98], [28, -66]], 5, k.d); [[-16, -92], [-10, -82], [-1, -75], [9, -72], [19, -76], [26, -85]].forEach(([x, y]) => ell(x, y, 5.5, 5.5, '#9a4f22', 3.5)); box(-28, -60, 56, 11, 4, k.a, 4.5);
    },
    head(k, eye, t, q) { bald(q); ell(-12, -25, 14, 7, '#ffe6cb', 0, -.5); if (eye === 'open') [4, 27].forEach(x => curve(x - 7 + q, -17, x + q, -22, x + 7 + q, -17, 4, '#7a5230')); },
    weapon: (k, s) => at(0, 0, 0, s, s, () => { box(-46, -6, 132, 12, 6, '#b0713a', 5); [-50, 74].forEach(x => box(x, -8.5, 16, 17, 5, '#ffd23e', 4.5)); })
  },
  octo: {
    say: 'Octopus kid! Eight arms!', name: 'OCTOPUS KID', col: 6, unlock: 10, hat: [0, -26], leg: k => k.m, boot: k => k.d, arm: k => k.m, hand: k => k.l, collar: k => k.d,
    back(k, t) { [[-14, -78, -82, -92], [-16, -64, -84, -46], [-10, -54, -58, -14], [16, -56, 62, -32]].forEach(([x, y, ex, ey], i) => { const w = Math.sin(t * 6 + i * 1.6) * 9, v = Math.cos(t * 6 + i * 1.6) * 7; limb(x, y, ex + v, ey + w, i === 3 ? -30 : 34, 13, k.m); ell(ex + v, ey + w, 7, 7, k.l, 4); }); },
    body(k) { ell(10, -70, 16, 24, k.l, 0); [-84, -73].forEach(y => { ell(5, y, 3.5, 3.5, k.d, 0); ell(16, y, 3.5, 3.5, k.d, 0); }); box(-28, -61, 57, 12, 5, k.a, 4.5); ell(10, -55, 9, 9, k.l, 4); },
    head(k, eye, t, q) {
      svg('M-39 22C-66 -26 -46 -76 0 -76C46 -76 64 -26 42 22Q30 42 20 32Q10 44 0 33Q-12 44 -20 32Q-32 40 -39 22Z', k.m); [[-26, -46, 9], [-6, -60, 7], [-40, -20, 6]].forEach(([x, y, r]) => ell(x, y, r, r * .8, k.l, 0));
      [4, 27].forEach((x, i) => ell(x + q, -3, 11 - i, 13, '#fff', 4)); ell(-10 + q, 12, 7, 4.5, '#ffb3d6', 0); ell(38 + q, 12, 5, 4, '#ffb3d6', 0);
    }
  },
  fire: {
    say: 'Fire fighter!', name: 'FIREFIGHTER', col: 0, unlock: 12, ranged: true, jet: { kind: 'foam', reach: 52, col: '#4fd2ff', hi: '#e3faff', ball: '#4fd2ff' }, leg: k => k.d, boot: () => '#3b3550', arm: k => k.m, hand: () => '#3b3550', collar: k => k.d,
    back() { box(-51, -100, 25, 54, 11, '#ffd23e'); box(-44, -108, 11, 10, 3, '#8fa0c0', 4); },
    body(k) { box(-28, -80, 59, 9, 1, '#fff6a8', 0); box(-26, -71, 56, 4, 1, '#c9d3ea', 0); line([[10, -98], [10, -46]], 4.5, k.d); box(-28, -60, 56, 11, 4, '#3b3550', 4.5); box(4, -62, 13, 15, 3, '#ffd23e', 4); },
    head(k, eye, t, q) {
      bald(q); if (k.hat) return svg(HAIR, '#8a4a22'); svg('M-43 6C-50 -14 -44 -24 -30 -24L-24 -6Q-34 8 -43 6Z', '#8a4a22'); ell(-31 + q * .6, 8, 7, 9, SKIN, 4);
      svg('M-42 -16C-48 -72 44 -76 46 -20Q0 -34 -42 -16Z', k.m); curve(-6, -66, 2, -46, 2, -28, 6, k.d); curve(-26, -56, -18, -40, -20, -24, 5, k.d); svg('M-70 -4Q-52 -30 6 -31Q54 -30 58 -14Q58 -6 48 -10Q8 -24 -34 -8Q-58 4 -70 -4Z', k.m);
      at(20 + q, -42, 0, 1, 1, () => { svg('M-13 -13Q0 -20 13 -13V3Q10 13 0 17Q-10 13 -13 3Z', '#ffd23e', 4.5); star(0, 0, 7, '#fff', 0); });
    },
    weapon: (k, s) => at(0, 0, 0, s, s, () => { curve(-34, 26, -30, 2, -6, 0, 17); curve(-34, 26, -30, 2, -6, 0, 9, '#ffe9b0'); box(-10, -9, 38, 18, 6, '#ff8a1f', 4.5); svg('M26 -8L50 -14V14L26 8Z', '#ffd23e', 4.5); })
  },
  builder: {
    say: 'Builder!', name: 'BUILDER', col: 2, unlock: 14, leg: () => '#4a68b8', boot: () => '#b0713a', arm: () => '#5aa5ff', hand: () => '#a0683a', collar: () => '#5aa5ff',
    back() { },
    body(k) { box(1, -100, 17, 50, 2, '#5aa5ff', 0); [[-3, -98], [19, -98]].forEach(([x, y]) => line([[x, y], [x, -52]], 4)); box(-28, -80, 29, 8, 1, '#f2f6ff', 0); box(20, -80, 11, 8, 1, '#f2f6ff', 0); box(-28, -61, 57, 12, 4, '#8a5a34', 4.5); box(-20, -62, 14, 20, 4, '#b0713a', 4); box(12, -62, 12, 17, 4, '#b0713a', 4); },
    head(k, eye, t, q) {
      bald(q); if (k.hat) return svg(HAIR, '#e0912f'); svg('M-43 8C-52 -14 -44 -24 -28 -24L-24 -4Q-34 10 -43 8Z', '#e0912f'); ell(-31 + q * .6, 8, 7, 9, SKIN, 4);
      svg('M-44 -16C-48 -74 44 -76 46 -20Q0 -32 -44 -16Z', k.m); svg('M-8 -30C-14 -52 -10 -66 -2 -70L10 -70C14 -60 14 -46 12 -31Z', k.l, 4.5); svg('M-50 -10Q-46 -24 0 -30Q54 -30 64 -14Q64 -6 54 -10Q6 -22 -40 -6Q-52 -2 -50 -10Z', k.m);
    },
    weapon: (k, s) => at(0, 0, 0, s, s, () => { box(-12, -6, 78, 12, 5, '#b0713a', 5); box(50, -27, 31, 54, 8, '#c9d3ea', 5.5); box(54, -22, 8, 42, 4, '#f2f6ff', 0); })
  },
  shark: {
    say: 'Shark kid! Chomp chomp!', name: 'SHARK KID', col: 4, unlock: 16, beast: true, low: 4, turn: .5, hat: [-2, -26], leg: k => k.m, boot: k => k.d, arm: k => k.m, hand: k => k.d, collar: k => k.m,
    back(k, t) { const w = Math.sin(t * 6) * 10; poly([[-78, -50 + w], [-112, -92 + w], [-104, -48 + w], [-116, -14 + w]], k.m); c.beginPath(); c.moveTo(-8, -86); c.quadraticCurveTo(-52, -70, -92, -58 + w); c.quadraticCurveTo(-90, -44 + w, -84, -40 + w); c.quadraticCurveTo(-50, -34, -6, -38); c.closePath(); paint(k.m); poly([[-44, -70], [-52, -98], [-22, -78]], k.d); },
    body(k) { ell(11, -70, 17, 27, '#f2f8ff', 0); [-84, -72, -60].forEach(y => curve(0, y, 11, y + 5, 23, y, 3, '#b9d2ea')); },
    head(k, eye, t, q) {
      svg('M-34 -44C-34 -74 -22 -92 2 -98C-4 -80 4 -66 14 -56Z', k.m); toothyHood(k, q, 'M-42 10C-54 -58 8 -70 40 -46Q66 -36 78 -20Q62 -10 48 -15Q20 -20 0 -14L-4 38Q-38 40 -42 10Z');
      [-36, -28, -20].forEach(x => curve(x, -4, x - 5, 8, x, 20, 4, k.d)); ell(26, -38, 8, 9, '#fff', 4); ell(28, -37, 3.6, 5, OUT, 0); ell(-14, -46, 11, 6, k.l, 0, -.5); curve(60, -28, 63, -27, 65, -25, 4);
    }
  },
  wizard: {
    say: 'Wizard! Abra cadabra!', name: 'WIZARD', col: 5, unlock: 18, ranged: true, jet: { kind: 'magic', reach: 58, col: '#ff7df0', hi: '#fff', ball: '#ffe14d', type: 'star', snd: 'magic' }, leg: k => k.d, boot: () => '#7a4a2c', arm: k => k.m, hand: () => SKIN, collar: k => k.a,
    back() { },
    body(k) { svg('M-28 -56L29 -56L39 -22Q28 -14 20 -22Q10 -13 1 -21Q-10 -13 -18 -21Q-28 -14 -37 -22Z', k.m); star(-14, -34, 7, k.a, 0); star(20, -36, 6, k.a, 0); star(-16, -78, 6, k.a, 0); box(-28, -61, 57, 11, 4, k.a, 4.5); },
    head(k, eye, t, q) {
      bald(q); svg('M-42 -4C-48 26 -30 40 -8 46Q10 78 26 48Q46 34 43 4Q34 9 16 7Q-2 9 -22 2Q-30 -14 -42 -4Z', '#f6f2ff', 4.5); [4, 27].forEach(x => curve(x - 9 + q, -15, x + q, -23, x + 9 + q, -15, 6, '#f6f2ff'));
      if (k.hat) return svg(HAIR, '#f6f2ff'); svg('M-36 -22Q-24 -66 -46 -106Q14 -96 40 -24Q0 -36 -36 -22Z', k.m); star(6, -58, 11, k.a, 4); star(-20, -76, 6, k.a, 0); svg('M-62 -14Q-40 -34 2 -34Q46 -34 64 -18Q62 -6 48 -11Q6 -24 -40 -8Q-58 -2 -62 -14Z', k.m);
    },
    weapon: (k, s) => at(0, 0, 0, s, s, () => { box(-20, -5, 66, 10, 5, '#8a5a34', 4.5); star(56, 0, 17, '#ffe14d', 4.5, .3); })
  },
  robot: {
    say: 'Robot! Beep boop!', name: 'ROBOT', col: 8, unlock: 20, hat: [0, -8], leg: () => '#b9c6de', boot: k => k.m, arm: () => '#b9c6de', hand: k => k.m, collar: () => '#8fa0c0',
    back(k) { box(-46, -92, 22, 38, 7, '#8fa0c0'); [-84, -72, -60].forEach(y => line([[-43, y], [-32, y]], 4)); },
    body(k, t = 0) { box(-10, -90, 38, 28, 7, '#24508a', 4.5); heart(9, -77, 9, '#ff5f7a', 3); box(-28, -59, 56, 11, 4, '#8fa0c0', 4.5); [-18, 22].forEach(x => ell(x, -53, 3, 3, OUT, 0)); },
    head(k, eye, t, q) {
      line([[-4, -40], [-4, -58]], 7); ell(-4, -62, 9, 9, Math.floor(t * 3) % 2 ? '#ffe14d' : k.a, 4.5); box(-42, -43, 85, 83, 20, k.m, 5.5); box(-34, -37, 60, 9, 4, k.l, 0); ell(-42, 2, 9, 14, k.a, 4.5);
      box(-18 + q, -22, 57, 54, 15, '#d3f7ff', 4.5); [-10, 2, 14].forEach(x => line([[-34, x], [-26, x]], 3.5, k.d));
    }
  },
  astro: {
    say: 'Astronaut! Blast off!', name: 'ASTRONAUT', col: 10, unlock: 22, hat: [0, -5], ranged: true, jet: { kind: 'rings', col: '#8dff5c', hi: '#fff', ball: '#8dff5c', type: 'star', snd: 'laser' }, leg: k => k.m, boot: k => k.a, arm: k => k.m, hand: k => k.a, collar: () => '#8fa0c0',
    back(k, t) { const f = Math.sin(t * 22) * 5; svg('M-46 -46L-38 -26L-30 -46Z', '#ff8a1f', 4.5); ell(-38, -42 + f * .3, 5, 8, '#ffe14d', 0); box(-53, -100, 29, 55, 10, '#c9d3ea'); box(-47, -92, 17, 9, 3, k.a, 4); },
    body(k) { box(-4, -88, 30, 22, 5, '#c9d3ea', 4.5); ['#ff3b4e', '#ffd23e', '#2ecc57'].forEach((q, i) => ell(3 + i * 8, -81, 3, 3, q, 0)); box(1, -75, 20, 5, 2, '#4fd2ff', 0); box(-28, -60, 56, 10, 4, k.a, 4.5); box(-26, -92, 14, 9, 2, '#2f86ff', 3.5); },
    head(k, eye, t, q) { ell(0, -2, 48, 46, k.m); ell(-40, 2, 9, 13, k.a, 4.5); box(-20 + q, -28, 63, 58, 25, '#ffd9b3', 5); ell(-20, -32, 12, 6, '#fff', 0, -.6); curve(22 + q, -20, 34 + q, -18, 36 + q, -6, 5, 'rgba(255,255,255,.9)'); },
    weapon: (k, s) => at(0, 0, 0, s, s, () => { box(-14, -11, 44, 22, 10, '#ff5fb4', 4.5); [8, 20].forEach(x => box(x, -14, 7, 28, 3, '#ffe14d', 4)); ell(40, 0, 11, 11, '#8dff5c', 4.5); })
  }
});
HERO_IDS.push(...Object.keys(HEROES).filter(id => !HERO_IDS.includes(id)));
