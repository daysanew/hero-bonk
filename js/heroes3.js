// Nine more heroes. Same rules as heroes2.js.
// summon: calls in a grump friend to do the bonking (whoever has already been beaten, or a baby slime to begin with).
Object.assign(HEROES, {
  tamer: {
    say: 'Monster tamer! Come on, friends!', name: 'MONSTER TAMER', col: 3, ranged: true, summon: true, leg: () => '#a8744a', boot: () => '#6b4a34', arm: () => SKIN2, hand: () => SKIN2, collar: k => k.a,
    back(k, t) { const w = Math.sin(t * 6) * 5; c.beginPath(); c.moveTo(-8, -96); c.quadraticCurveTo(-44, -76, -50 + w, -30); c.quadraticCurveTo(-34, -36, -26, -24 + w); c.lineTo(-6, -40); c.closePath(); paint('#ff9a3c'); [[-34, -58], [-24, -78], [-38, -42]].forEach(([x, y]) => ell(x + w * .4, y, 5, 4, '#8a4a1a', 0)); },
    body(k) { svg('M-2 -102L8 -84L18 -102L14 -46H4Z', SKIN2, 0); line([[-3, -100], [6, -48]], 4.5, k.d); line([[19, -100], [13, -48]], 4.5, k.d); box(-28, -60, 57, 11, 4, '#6b4a34', 4.5); ell(-14, -72, 6, 5, '#fff', 0); [[-21, -79], [-14, -81], [-7, -78]].forEach(([x, y]) => ell(x, y, 2.7, 3, '#fff', 0)); [0, 1, 2].forEach(i => poly([[-2 + i * 9, -91 + (i === 1 ? 4 : 0)], [6 + i * 9, -91 + (i === 1 ? 4 : 0)], [2 + i * 9, -80 + (i === 1 ? 4 : 0)]], '#fff', 3)); },
    head(k, eye, t, q) {
      bald(q, SKIN2); svg('M-43 8C-66 -8 -54 -26 -58 -44C-40 -40 -44 -64 -24 -66C-12 -84 6 -64 16 -72C36 -76 40 -54 50 -46C44 -36 50 -26 42 -18C26 -34 4 -28 -14 -27C-28 -24 -30 -4 -43 8Z', '#3b2418'); ell(-32 + q * .6, 7, 7, 9, SKIN2, 4);
      if (!k.hat) { c.save(); c.beginPath(); c.ellipse(0, 0, 50, 50, 0, 0, TAU); c.clip(); curve(-54, -16, 0, -44, 54, -20, 17); curve(-54, -16, 0, -44, 54, -20, 9, k.m); c.restore(); at(-34, -36, -.5, 1, 1, () => svg('M-6 6Q-16 -28 4 -44Q14 -22 6 6Z', '#ffd23e', 4.5)); }
      line([[35 + q, 6], [43 + q, 4]], 5, '#fff'); line([[34 + q, 13], [42 + q, 13]], 5, '#fff');
    },
    weapon: (k, s) => at(0, 0, 0, s, s, () => { svg('M-14 -6Q14 -12 32 -26Q44 -34 58 -30L56 6Q40 12 22 10Q0 12 -14 8Z', '#fff3d6', 5); ell(57, -12, 8, 19, '#a0683a', 5); [4, 22].forEach(x => line([[x, -8 - x * .4], [x + 3, 9]], 5, '#ffd23e')); })
  },
  cowboy: {
    say: 'Cowboy! Yee haw!', name: 'COWBOY', col: 9, unlock: 26, leg: () => '#4a68b8', boot: () => '#7a4a2c', arm: () => '#ff6a5c', hand: () => SKIN, collar: () => '#ff3b4e',
    back() { },
    body(k) { box(0, -100, 24, 52, 2, '#ff6a5c', 0); [-88, -76].forEach(y => ell(11, y, 2.6, 2.6, '#fff', 0)); svg('M-29 -96L0 -102L-3 -46L-28 -46Z', k.m, 4.5); svg('M20 -102L31 -86L29 -46L20 -46Z', k.m, 4.5); star(-14, -80, 9, '#ffd23e', 3.5); box(-28, -60, 57, 11, 4, '#5a3420', 4.5); ell(10, -55, 11, 8, '#ffd23e', 4); },
    head(k, eye, t, q) {
      bald(q); svg('M-43 8C-52 -14 -44 -26 -28 -26L-24 -4Q-34 10 -43 8Z', '#c9762a'); ell(-31 + q * .6, 8, 7, 9, SKIN, 4); if (k.hat) return svg(HAIR, '#c9762a');
      svg('M-36 -22C-42 -76 -22 -84 2 -70C24 -84 46 -74 40 -24Q0 -34 -36 -22Z', k.m); svg('M-39 -34Q0 -46 42 -36L41 -24Q0 -34 -37 -22Z', k.a, 4); svg('M-72 -36Q-60 -12 0 -16Q60 -14 76 -38Q50 -26 2 -28Q-46 -26 -72 -36Z', k.m);
    },
    weapon: (k, s) => at(0, 0, 0, s, s, () => { line([[0, 0], [34, -4]], 11); line([[0, 0], [34, -4]], 5, '#ffe0a0'); ell(62, -6, 28, 15, null, 12); c.lineWidth = 5.5; c.strokeStyle = '#ffe0a0'; c.stroke(); ell(35, -4, 5, 5, '#e0a85c', 3.5); })
  },
  soccer: {
    say: 'Soccer star! Goal!', name: 'SOCCER STAR', col: 4, unlock: 28, kick: true, leg: () => SKIN2, boot: k => k.a, arm: () => SKIN2, hand: () => SKIN2, collar: k => k.a,
    back() { },
    body(k) { [-22, 24].forEach(x => box(x, -103, 5, 44, 1, k.l, 0)); box(-28, -60, 57, 16, 5, '#fff', 4.5); line([[4, -90], [18, -90], [9, -68]], 7, '#fff'); },
    head(k, eye, t, q) {
      bald(q, SKIN2); [[-36, -12, 12], [-34, -30, 14], [-20, -44, 15], [0, -50, 16], [20, -45, 15], [36, -32, 13]].forEach(([x, y, r]) => ell(x, y, r, r, '#2b1c18', 5)); [[-34, -14, 10], [-30, -30, 13], [-16, -40, 14], [0, -44, 15], [18, -39, 13], [32, -30, 10]].forEach(([x, y, r]) => ell(x, y, r, r, '#3d2a24', 0)); ell(-32 + q * .6, 7, 7, 9, SKIN2, 4);
      c.save(); c.beginPath(); c.ellipse(0, -4, 48, 46, 0, 0, TAU); c.clip(); curve(-50, -16, 0, -32, 50, -18, 13); curve(-50, -16, 0, -32, 50, -18, 6, k.a); c.restore();
    }
  },
  racer: {
    say: 'Race car driver! Vroom vroom!', name: 'RACE DRIVER', col: 0, unlock: 30, hat: [0, -5], leg: k => k.m, boot: () => '#3b3550', arm: k => k.m, hand: () => '#3b3550', collar: k => k.a,
    back() { },
    body(k) { for (let y = 0; y < 5; y++) for (let x = 0; x < 2; x++) box(-24 + x * 7, -96 + y * 7, 7, 7, 0, (x + y) % 2 ? '#fff' : OUT, 0); line([[10, -98], [10, -48]], 5, k.a); ell(20, -80, 8, 8, '#fff', 3.5); line([[18, -83], [21, -84], [21, -77]], 3); box(-28, -60, 57, 9, 3, k.a, 4.5); },
    head(k, eye, t, q) { ell(0, -2, 48, 47, k.m); c.save(); c.beginPath(); c.ellipse(0, -2, 46, 45, 0, 0, TAU); c.clip(); curve(-50, -14, 4, -64, 50, -34, 15, '#fff'); curve(-50, -14, 4, -64, 50, -34, 6, k.a); c.restore(); box(-20 + q, -23, 63, 53, 22, SKIN, 5); svg('M-26 -20Q14 -44 48 -24L46 -12Q14 -30 -24 -8Z', '#4fd2ff', 4.5); ell(-37, 4, 8, 11, k.a, 4.5); },
    weapon: (k, s) => at(0, 0, 0, s, s, () => { line([[-8, 0], [54, 0]], 17); line([[-8, 0], [54, 0]], 8, '#c9d3ea'); svg('M46 -16Q76 -30 88 -12L72 -8V8L88 12Q76 30 46 16Q38 0 46 -16Z', '#c9d3ea', 5); })
  },
  caveman: {
    say: 'Caveman! Unga bunga!', name: 'CAVEMAN', col: 1, unlock: 32, leg: () => SKIN2, boot: () => SKIN2, arm: () => SKIN2, hand: () => SKIN2, collar: () => SKIN2,
    back() { },
    body(k) { c.beginPath(); c.moveTo(-2, -104); c.quadraticCurveTo(28, -106, 31, -84); c.lineTo(30, -72); c.quadraticCurveTo(8, -80, -2, -104); c.closePath(); paint(SKIN2, 4); [[-16, -86], [-4, -72], [14, -62], [-18, -62], [22, -68]].forEach(([x, y]) => ell(x, y, 5, 4, k.d, 0)); svg('M-28 -58L30 -58L36 -34L24 -42L14 -30L4 -42L-8 -30L-18 -42L-34 -32Z', k.m, 4.5); [[-14, -50], [8, -50], [24, -48]].forEach(([x, y]) => ell(x, y, 4.5, 3.5, k.d, 0)); },
    head(k, eye, t, q) {
      bald(q, SKIN2); svg('M-40 26C-60 18 -52 2 -62 -8C-50 -14 -60 -34 -50 -42C-38 -42 -40 -64 -24 -64C-14 -56 -8 -78 8 -70C16 -60 28 -76 38 -60C38 -48 54 -48 52 -32C46 -28 48 -20 42 -16C32 -32 22 -22 12 -30C2 -20 -8 -32 -16 -18C-28 -18 -26 8 -40 26Z', '#5a3420');
      if (!k.hat) at(-6, -60, -.3, 1, 1, () => { line([[-24, 0], [24, 0]], 15); [[-27, -6], [-27, 6], [27, -6], [27, 6]].forEach(([x, y]) => ell(x, y, 7, 7, '#fff', 4.5)); line([[-24, 0], [24, 0]], 7, '#fff'); });
    },
    weapon: (k, s) => at(0, 0, 0, s, s, () => { svg('M-12 -6L30 -10Q52 -30 78 -20Q96 0 78 20Q52 30 30 10L-12 6Z', '#a0683a', 5.5); [[48, -8], [66, 6], [72, -10]].forEach(([x, y]) => ell(x, y, 5, 4, '#7a4a2c', 0)); })
  },
  drago: {
    say: 'Dragon kid! Roar!', name: 'DRAGON KID', col: 5, unlock: 34, beast: true, low: 4, turn: .5, hat: [-4, -24], leg: k => k.m, boot: k => k.d, arm: k => k.m, hand: k => k.d, collar: k => k.m,
    back(k, t) {
      const w = Math.sin(t * 7) * .22, y = Math.sin(t * 6) * 9; at(-12, -92, w, 1, 1, () => { svg('M0 6C-20 -40 -56 -64 -92 -58C-84 -44 -88 -30 -98 -18C-78 -20 -70 -12 -66 2C-52 -8 -40 -4 -34 8C-22 0 -10 2 0 14Z', k.a, 5.5); curve(-4, 2, -34, -36, -84, -52, 4); curve(-4, 6, -30, -14, -62, -4, 4); });
      c.beginPath(); c.moveTo(-8, -76); c.quadraticCurveTo(-44, -50, -90, -40 + y); c.quadraticCurveTo(-54, -24, -6, -40); c.closePath(); paint(k.m); poly([[-84, -52 + y], [-116, -38 + y], [-86, -26 + y]], k.a, 5);
    },
    body(k) { ell(12, -70, 15, 25, '#fff0b0', 0); [-84, -72, -60].forEach(y => curve(0, y, 12, y + 5, 24, y, 3, '#e0b84a')); },
    head(k, eye, t, q) {
      [[-26, -50, -.5], [8, -58, .1]].forEach(([x, y, r]) => at(x, y, r, 1, 1, () => svg('M-9 8Q-12 -20 4 -36Q14 -14 10 8Z', '#fff3d6', 5))); [[-44, -22], [-47, 4]].forEach(([x, y]) => poly([[x + 12, y - 10], [x - 14, y - 4], [x + 8, y + 12]], k.a, 4.5));
      toothyHood(k, q, 'M-42 10C-52 -56 14 -68 36 -46C62 -48 72 -22 58 -14Q20 -20 0 -14L-4 38Q-38 40 -42 10Z'); ell(14, -44, 10, 11, '#fff06a', 4.5); ell(17, -43, 3.2, 7, OUT, 0); ell(56, -34, 3, 3, OUT, 0);
    }
  },
  rocker: {
    say: 'Rock star! Rock and roll!', name: 'ROCK STAR', col: 6, unlock: 36, leg: () => '#454a6b', boot: k => k.m, arm: () => '#3b3550', hand: () => SKIN, collar: () => '#3b3550',
    back() { },
    body(k) { box(0, -100, 22, 52, 2, '#fff', 0); at(11, -76, .1, 1, 1, () => sparkle('bolt', 11, '#ffe14d')); svg('M-29 -98L0 -104L-2 -46L-28 -46Z', '#3b3550', 4.5); svg('M20 -103L32 -86L29 -46L21 -46Z', '#3b3550', 4.5); [-20, -12].forEach(x => ell(x, -84, 2.6, 2.6, '#ffd23e', 0)); box(-28, -58, 57, 9, 3, k.a, 4.5); [-18, -4, 10, 22].forEach(x => ell(x, -53.5, 2.4, 2.4, '#fff', 0)); },
    head(k, eye, t, q) {
      bald(q); if (k.hat) return svg(HAIR, k.m);
      svg('M-40 -8C-62 -20 -66 -48 -58 -62C-48 -56 -46 -62 -40 -82C-28 -70 -22 -76 -10 -98C-2 -80 4 -80 20 -96C22 -76 28 -72 44 -78C42 -58 40 -46 36 -34C20 -44 -6 -44 -22 -32C-32 -26 -32 -14 -40 -8Z', k.m); curve(-44, -42, -36, -50, -30, -62, 5, k.l); curve(-8, -58, -4, -68, -4, -78, 5, k.l); ell(-32 + q * .6, 6, 7, 9, SKIN, 4); ell(-33 + q * .6, 19, 4, 5, '#ffd23e', 3.5); star(29 + q, -3, 18, k.a, 0);
    },
    weapon: (k, s) => at(0, 0, 0, s, s, () => { box(-26, -5, 56, 10, 3, '#a0683a', 4.5); box(-42, -8, 18, 16, 3, '#3b3550', 4.5); svg('M26 -10Q36 -34 52 -24Q60 -14 70 -26Q94 -30 90 -4Q94 26 70 26Q60 14 50 24Q34 32 26 10Z', k.m, 5.5); ell(58, 0, 8, 8, '#3b3550', 0); [-2.5, 2.5].forEach(y => line([[-24, y], [76, y]], 1.6, '#fff')); })
  },
  police: {
    say: 'Police officer! Stop right there!', name: 'POLICE', col: 4, unlock: 38, leg: k => k.d, boot: () => '#3b3550', arm: k => k.m, hand: () => SKIN, collar: k => k.d,
    back() { },
    body(k) { line([[12, -98], [12, -60]], 4, k.d); svg('M8 -99L17 -99L15 -90L19 -66L12 -58L6 -66L10 -90Z', '#3b3550', 3); star(-12, -80, 12, '#ffd23e', 4); box(20, -86, 9, 8, 2, k.l, 0); box(-28, -60, 57, 11, 4, '#3b3550', 4.5); box(4, -61, 14, 13, 3, '#ffd23e', 4); },
    head(k, eye, t, q) {
      bald(q); svg('M-43 8C-52 -14 -44 -24 -28 -24L-24 -4Q-34 10 -43 8Z', '#7a4a22'); ell(-31 + q * .6, 8, 7, 9, SKIN, 4); if (k.hat) return svg(HAIR, '#7a4a22');
      svg('M-44 -26C-66 -40 -54 -66 -14 -70C30 -76 62 -62 46 -28Q0 -40 -44 -26Z', k.m); svg('M-45 -30Q0 -44 47 -30L46 -14Q0 -28 -43 -14Z', k.d, 4.5); svg('M-2 -22Q40 -26 62 -10Q48 -4 2 -14Z', '#3b3550', 4.5); at(14 + q, -48, 0, 1, 1, () => { svg('M-11 -11Q0 -17 11 -11V2Q8 11 0 14Q-8 11 -11 2Z', '#ffd23e', 4); star(0, 0, 5.5, '#fff', 0); });
    },
    weapon: (k, s) => at(0, 0, 0, s, s, () => { box(-14, -5, 52, 10, 4, '#fff', 4.5); stopSign(60, 0, 32, Math.PI / 2); })
  },
  mega: {
    say: 'Mega hero! The strongest hero of all!', name: 'MEGA HERO', col: 2, unlock: 42, leg: k => k.m, boot: () => '#ff3b4e', arm: k => k.m, hand: () => '#ff3b4e', collar: () => '#ff3b4e',
    back(k, t) { const w = Math.sin(t * 7) * 8, strip = (i, lw, col) => { const y = i * 11; c.beginPath(); c.moveTo(4, -98 + i * 4); c.quadraticCurveTo(-40, -100 + y + w, -86 + i * 5, -72 + y + Math.sin(t * 7 + i * .5) * 9); c.lineWidth = lw; c.lineCap = 'round'; c.strokeStyle = col; c.stroke(); }; [0, 1, 2, 3, 4, 5].forEach(i => strip(i, 21, OUT)); [0, 1, 2, 3, 4, 5].forEach(i => strip(i, 12, RAINBOW[i])); },
    body(k) { ell(10, -74, 17, 17, '#fff', 4.5); at(10, -74, .1, .9, .9, () => sparkle('bolt', 16, '#ffb52e')); box(-28, -59, 57, 12, 5, '#ff3b4e', 4.5); star(10, -53, 9, '#fff', 3.5); },
    head(k, eye, t, q) {
      if (!k.hat) { c.save(); c.globalAlpha *= .45; burst(0, -24, 68 + Math.sin(t * 9) * 3, '#fff6a8', 0, t * .7, 12); c.restore(); } bald(q); c.save(); c.beginPath(); c.ellipse(0, 0, 41, 39, 0, 0, TAU); c.clip(); c.translate(q, 0); svg('M-60 -20Q10 -32 60 -20V6L46 6Q28 18 16 6Q2 18 -14 8L-60 4Z', '#ff3b4e', 4); c.restore(); [4, 27].forEach((x, i) => ell(x + q, -3, 9.8 - i * 1.2, 11, '#fff', 0)); if (k.hat) return svg(HAIR, '#ffe14d');
      svg('M-42 -8C-60 -18 -72 -34 -70 -46C-58 -42 -52 -50 -60 -72C-44 -64 -36 -66 -30 -96C-18 -76 -6 -78 8 -106C14 -80 22 -76 42 -90C38 -68 44 -58 58 -58C50 -46 46 -34 38 -24C22 -36 0 -32 -18 -26C-32 -24 -32 -12 -42 -8Z', '#ffe14d'); curve(-34, -48, -22, -58, -20, -74, 5, '#fffbd0'); curve(6, -54, 12, -66, 12, -84, 5, '#fffbd0');
    }
  }
});
function stopSign(x, y, r, rot = 0) { // a red sign with a hand on it: stop!
  at(x, y, 0, r / 32, r / 32, () => { const p = []; for (let i = 0; i < 8; i++) { const a = (i + .5) * TAU / 8; p.push([Math.cos(a) * 32, Math.sin(a) * 32]); } poly(p, '#ff3b4e', 5.5); at(0, 2, rot, 1, 1, () => { box(-12, -6, 22, 19, 7, '#fff', 0); [-9, -3, 3, 9].forEach((q, i) => line([[q - 1, -4], [q - 1, i % 3 ? -18 : -14]], 5, '#fff')); line([[-10, 6], [-17, -3]], 5.5, '#fff'); }); });
}
HERO_IDS.length = 0; HERO_IDS.push(...Object.keys(HEROES)); HERO_IDS.splice(4, 0, ...HERO_IDS.splice(HERO_IDS.indexOf('tamer'), 1)); // the tamer is ready from the start, so it stands with the first heroes
