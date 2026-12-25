// Even more Grumps: Candy Land, Splash Bay and Stormy Sky, and the grump cloud behind it all. Same rules as grumps.js: about 200 tall, feet at 0, looking left.
const mitt = (x, y, r, col) => ell(x, y, r, r * .94, col, 4.5);

GRUMPS.push(
  /* ---------- Candy Land ---------- */
  {
    name: 'GUMMY', say: 'Gummy the gummy bear!', col: '#ff4f6d', rad: 60, cy: -88, top: -188, hp: 135, tell: 1.25, every: 2.1, shots: 2, shot: 'gummy', vs: 'boing',
    draw(m, t, sw) {
      const w = Math.sin(t * 5) * 4, col = m === 'tell' ? '#ff7a2f' : '#ff4f6d', lt = '#ff9fb0', up = wavy(m, sw, t, 62);
      const arm = d => { const x = d * 74 - (d < 0 ? sw * 20 : 0), y = -52 - up; limb(d * 42, -78, x, y, d * 16, 27, col); ell(x - 3, y - 4, 7, 5, lt, 0); }; arm(1);
      [-27, 28].forEach(x => { ell(x, -20, 25, 22, col); ell(x - 6, -12, 15, 11, lt, 4); });
      ell(0, -62, 50, 45, col, 6); ell(-6, -56, 29, 28, lt, 0); [[-41, -168], [40, -168]].forEach(([x, y]) => { ell(x, y + w, 21, 20, col); ell(x - 2, y + 2 + w, 10, 9, lt, 0); });
      ell(0, -128 + w, 57, 49, col, 6); ell(-32, -154 + w, 13, 7, '#ffd9e0', 0, -.6); ell(42, -112 + w, 5, 10, '#ffd9e0', 0, .3); [[30, -46], [16, -28], [-34, -88]].forEach(([x, y]) => ell(x, y, 4, 4, '#ffd9e0', 0));
      ell(-10, -110 + w, 24, 17, lt, 4); gface(-9, -138 + w, 1, m, t, { brow: '#8f1230', nomouth: true, gap: 21 }); ell(-12, -119 + w, 8, 6, '#8f1230', 0); gmouth(-11, -106 + w, m, true); arm(-1);
    }
  },
  {
    name: 'DIZZY DONUT', say: 'Dizzy Donut!', col: '#ff8fd0', rad: 68, cy: -94, top: -176, hp: 145, tell: 1.2, every: 2, shots: 2, shot: 'donut', vs: 'giggle',
    draw(m, t, sw) {
      const w = Math.sin(t * 5) * 3, col = m === 'tell' ? '#ff6ab0' : '#ff9ad8', up = wavy(m, sw, t, 62);
      const arm = d => { const x = d * 96 - (d < 0 ? sw * 14 : 0), y = -62 - up; limb(d * 62, -90, x, y, d * 18, 10, '#fff'); mitt(x, y, 14, '#fff'); }; arm(1);
      [-24, 26].forEach(x => { limb(x, -34, x, -12, 0, 10, '#fff'); ell(x - 7, -8, 23, 11, '#31c8ff'); });
      ell(0, -96 + w, 72, 70, '#e0a45c', 6); c.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU, r = 62 + Math.sin(a * 7) * 5; c.lineTo(Math.cos(a) * r, -98 + w + Math.sin(a) * r * .96); } c.closePath(); paint(col, 5);
      [[-44, -128, .5], [-20, -148, 1.4], [16, -146, .3], [44, -124, 2], [52, -92, 1], [42, -62, .2], [12, -46, 1.8], [-22, -46, .8], [-48, -66, 2.4]].forEach(([x, y, a], i) => at(x, y + w, a, 1, 1, () => box(-8, -3.5, 16, 7, 3.5, RAINBOW[i % 7], 3)));
      ell(-7, -87 + w, 17, 15, '#a86a2f', 5); ell(-5, -85 + w, 11, 9, '#7a4418', 0); gface(-8, -114 + w, 1.02, m, t, { brow: '#a02c74', nomouth: true, gap: 26 }); gmouth(-6, -64 + w, m, true); arm(-1);
    }
  },
  {
    name: 'CAPTAIN CUPCAKE', say: 'Captain Cupcake!', col: '#7fe0d0', rad: 64, cy: -92, top: -204, hp: 155, tell: 1.2, every: 2, shots: 2, shot: 'cherry', vs: 'boing',
    draw(m, t, sw) {
      const w = Math.sin(t * 4.5) * 4, icing = m === 'tell' ? '#ff9ac0' : '#8ff0e0', dk = '#4fc9b8', up = wavy(m, sw, t, 58);
      const arm = d => { const x = d * 88 - (d < 0 ? sw * 18 : 0), y = -44 - up; limb(d * 50, -64, x, y, d * 18, 13, '#ffd23e'); mitt(x, y, 14, '#fff'); }; arm(1);
      [-24, 26].forEach(x => ell(x - 6, -8, 24, 11, '#ff5fb4')); svg('M-62 -82L-46 -12Q0 -4 46 -12L62 -82Z', '#ffd23e', 6); [-34, -12, 12, 34].forEach(x => line([[x * 1.25, -76], [x, -14]], 4.5, '#e0932a'));
      [[-46, -88, 24], [46, -88, 24], [-20, -82, 24], [20, -82, 24], [0, -84, 24]].forEach(([x, y, r]) => ell(x, y + w * .3, r, r * .9, icing, 5.5));
      svg(`M-62 ${-94 + w * .5}C-66 ${-140 + w} -40 ${-160 + w} -30 ${-164 + w}C-30 ${-186 + w} -10 ${-194 + w} 6 ${-194 + w}C22 ${-190 + w} 34 ${-178 + w} 34 ${-162 + w}C58 ${-150 + w} 66 ${-124 + w} 62 ${-94 + w * .5}Q0 ${-70 + w * .5} -62 ${-94 + w * .5}Z`, icing, 6); curve(-28, -160 + w, 4, -146 + w, 33, -160 + w, 5, dk); curve(20, -122 + w, 44, -122 + w, 58, -132 + w, 5, dk);
      [[-46, -112, 1], [48, -108, .4], [22, -176, 2], [-14, -178, .6], [44, -146, 1.3]].forEach(([x, y, a], i) => at(x, y + w, a, 1, 1, () => box(-7, -3, 14, 6, 3, RAINBOW[(i * 2) % 7], 2.5)));
      ell(4, -204 + w, 15, 14, '#ff3b4e', 5); ell(-1, -209 + w, 4, 3, '#fff', 0); curve(6, -217 + w, 12, -232 + w, 24, -232 + w, 5, '#2f8a3f'); gface(-8, -124 + w, 1.05, m, t, { brow: '#1f7a6d' }); arm(-1);
    }
  },
  {
    name: 'LOLLY SWIRL', say: 'Lolly Swirl!', col: '#ffb02e', rad: 58, cy: -110, top: -208, hp: 165, tell: 1.15, every: 1.95, shots: 3, shot: 'cane', vs: 'whistle',
    draw(m, t, sw) {
      const w = Math.sin(t * 4) * 4, up = wavy(m, sw, t, 64), sp = t * (m === 'tell' ? 9 : m === 'dizzy' ? 4 : 1.2);
      const arm = d => { const x = d * 76 - (d < 0 ? sw * 24 : 0), y = -40 - up; limb(d * 8, -58, x, y, d * 20, 10, '#fff'); mitt(x, y, 14, '#ff5fb4'); }; arm(1);
      [-20, 22].forEach(x => { limb(x * .3, -24, x, -10, 0, 10, '#fff'); ell(x - 6, -8, 22, 10, '#ff5fb4'); }); limb(0, -84, 0, -26, 0, 15, '#fff'); [-72, -54, -36].forEach(y => line([[-7, y + 5], [7, y - 5]], 6, '#ff5fb4'));
      poly([[-2, -68], [-30, -84], [-28, -54]], '#31c8ff', 5); poly([[2, -68], [30, -84], [28, -54]], '#31c8ff', 5); ell(0, -69, 8, 8, '#ffd23e', 4.5);
      at(0, -142 + w, 0, 1, 1, () => { ell(0, 0, 64, 62, '#fff', 6); c.save(); c.beginPath(); c.arc(0, 0, 60, 0, TAU); c.clip(); for (let i = 0; i < 8; i++) { const a = sp + i * TAU / 8; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(Math.cos(a) * 40, Math.sin(a) * 40, Math.cos(a + .75) * 70, Math.sin(a + .75) * 70); c.lineTo(Math.cos(a + 1.15) * 70, Math.sin(a + 1.15) * 70); c.quadraticCurveTo(Math.cos(a + .4) * 40, Math.sin(a + .4) * 40, 0, 0); c.closePath(); c.fillStyle = ['#ff5f7a', '#ffc23e', '#5fd65a', '#5fc8ff'][i % 4]; c.fill(); } c.restore(); ell(0, 0, 64, 62, null, 6); ell(-8, 6, 40, 34, 'rgba(255,255,255,.8)', 0); });
      gface(-9, -146 + w, 1.05, m, t, { brow: '#a02c50' }); arm(-1);
    }
  },
  {
    name: 'POPPY CORN', say: 'Poppy the popcorn!', col: '#ffe08a', rad: 64, cy: -90, top: -196, hp: 175, tell: 1.1, every: 1.9, shots: 3, shot: 'popcorn', vs: 'rattle',
    draw(m, t, sw) {
      const j = m === 'tell' ? 9 : 4, up = wavy(m, sw, t, 58);
      const arm = d => { const x = d * 90 - (d < 0 ? sw * 18 : 0), y = -50 - up; limb(d * 50, -78, x, y, d * 18, 13, '#ff3b4e'); mitt(x, y, 14, '#fff'); }; arm(1);
      [-24, 26].forEach(x => { limb(x, -20, x, -10, 0, 12, '#ff3b4e'); ell(x - 6, -8, 24, 11, '#2f86ff'); });
      [[-42, -142, 23], [40, -140, 24], [-22, -164, 24], [22, -166, 23], [0, -178, 21], [0, -146, 28]].forEach(([x, y, r], i) => { const q = Math.abs(Math.sin(t * 7 + i * 1.7)) * j; ell(x, y - q, r, r * .92, '#fff3c4', 5); ell(x + 6, y + 3 - q, r * .45, r * .4, '#ffd76a', 0); ell(x - 7, y - 7 - q, r * .3, r * .25, '#fff', 0); });
      c.beginPath(); c.moveTo(-62, -140); c.lineTo(62, -140); c.lineTo(46, -14); c.lineTo(-46, -14); c.closePath(); paint('#fff', 6); c.save(); c.clip(); [-52, -18, 18, 52].forEach(x => { c.beginPath(); c.moveTo(x * 1.12 - 10, -142); c.lineTo(x * 1.12 + 10, -142); c.lineTo(x * .8 + 8, -10); c.lineTo(x * .8 - 8, -10); c.closePath(); c.fillStyle = '#ff3b4e'; c.fill(); }); c.restore();
      c.beginPath(); for (let i = 0; i <= 8; i++) c.lineTo(-64 + i * 16, i % 2 ? -146 : -130); c.lineTo(63, -140); c.lineTo(-63, -140); c.closePath(); paint('#fff', 4.5); ell(-6, -84, 45, 36, '#fff', 5); gface(-8, -92, 1.02, m, t, { brow: '#8f1230' }); arm(-1);
    }
  },
  {
    name: 'GINGER KING', say: 'The giant Ginger King!', col: '#c9803e', rad: 86, cy: -108, top: -246, hp: 250, tell: 1.05, every: 1.7, shots: 3, shot: 'button', vs: 'roar', boss: true,
    draw(m, t, sw) {
      const w = Math.sin(t * 4) * 4, col = m === 'tell' ? '#dc7a2f' : '#c9803e', ic = '#fff6e8', up = m === 'happy' ? 78 + Math.sin(t * 9) * 12 : 16 + sw * 62;
      svg(`M50 -140Q92 -80 ${84 + w} -14Q30 -26 -40 -14L-40 -140Z`, '#ff3b4e', 6); const arm = d => { const x = d * 104 - (d < 0 ? sw * 16 : 0), y = -62 - up; limb(d * 54, -116, x, y, d * 10, 40, col); const a = Math.atan2(y + 116, x - d * 54); at(lerp(d * 54, x, .72), lerp(-116, y, .72), a, 1, 1, () => { c.beginPath(); for (let i = -4; i <= 4; i++) c.lineTo(i % 2 ? 5 : -5, i * 5); c.lineWidth = 5; c.strokeStyle = ic; c.stroke(); }); }; arm(1);
      [-36, 36].forEach(x => { limb(x * .8, -52, x * 1.15, -24, 0, 46, col); c.beginPath(); for (let i = -4; i <= 4; i++) c.lineTo(x * 1.1 + i * 5.5, -24 + (i % 2 ? 5 : -5)); c.lineWidth = 5; c.strokeStyle = ic; c.stroke(); });
      ell(0, -90, 62, 56, col, 6); [['#ff3b4e', -116], ['#2ecc57', -90], ['#2f86ff', -64]].forEach(([q, y]) => { ell(-8, y, 11, 10, q, 4.5); ell(-11, y - 3, 3, 2.5, '#fff', 0); }); c.beginPath(); for (let i = 0; i <= 14; i++) { const a = .35 + i / 14 * 2.45; c.lineTo(Math.cos(a) * (i % 2 ? 53 : 45), -90 + Math.sin(a) * (i % 2 ? 48 : 41)); } c.lineWidth = 5; c.strokeStyle = ic; c.stroke();
      ell(0, -178 + w, 66, 56, col, 6); curve(-46, -210 + w, 2, -236 + w, 50, -208 + w, 5, ic); [-40, 34].forEach(x => ell(x, -160 + w, 10, 7, '#ff9ab8', 0)); gface(-9, -182 + w, 1.18, m, t, { brow: ic }); if (m === 'grump') line([[-16, -148 + w], [-2, -148 + w]], 0, ic);
      svg(`M-42 ${-218 + w}L-48 ${-262 + w}L-22 ${-240 + w}L2 ${-272 + w}L26 ${-240 + w}L52 ${-262 + w}L46 ${-216 + w}Q2 ${-234 + w} -42 ${-218 + w}Z`, '#ffd23e', 6); [[-48, -262, '#ff3b4e'], [2, -272, '#31c8ff'], [52, -262, '#ff3b4e']].forEach(([x, y, q]) => ell(x, y + w, 8, 8, q, 4.5)); arm(-1);
    }
  },
  /* ---------- Splash Bay ---------- */
  {
    name: 'PUFFY', say: 'Puffy the puffer fish!', col: '#ffd84a', rad: 66, cy: -88, top: -174, hp: 160, tell: 1.25, every: 2, shots: 2, shot: 'bubble', vs: 'boing',
    draw(m, t, sw) {
      const big = m === 'tell' ? 1.14 + Math.sin(t * 20) * .02 : m === 'hurt' ? .9 : 1 + Math.sin(t * 4) * .02, f = Math.sin(t * 3) * 5 - 6, col = m === 'tell' ? '#ffb02e' : '#ffd84a', fl = Math.sin(t * 12) * .3 + (m === 'happy' ? .5 : sw * .5);
      at(0, -88 + f, 0, big, big, () => {
        for (let i = 0; i < 15; i++) { const a = i / 15 * TAU + .1; at(Math.cos(a) * 62, Math.sin(a) * 58, a, 1, 1, () => poly([[-4, -10], [24, 0], [-4, 10]], '#ff9a3c', 4.5)); }
        at(62, 4, -Math.sin(t * 9) * .2, 1, 1, () => svg('M-6 -10Q26 -34 42 -28Q32 0 42 28Q24 32 -6 12Z', '#ff9a3c')); ell(0, 0, 68, 64, col, 6);
        c.save(); c.beginPath(); c.ellipse(0, 0, 65, 61, 0, 0, TAU); c.clip(); ell(-10, 48, 66, 40, '#fff6d8', 0); [[20, -48, 9], [42, -32, 7], [38, -8, 5], [-4, -54, 6]].forEach(([x, y, r]) => ell(x, y, r, r * .8, '#ff9a3c', 0)); c.restore();
        at(40, 14, fl, 1, 1, () => svg('M-4 -8Q22 -22 34 -8Q36 12 14 16Q0 14 -4 8Z', '#ff9a3c')); gface(-14, -14, 1.12, m, t, { brow: '#b85a10', nomouth: true, gap: 24 }); if (m === 'tell') ell(-18, 22, 9, 9, '#a3213f', 5); else gmouth(-16, 20, m, false); [[-54, 12], [24, 12]].forEach(([x, y]) => ell(x, y, 8, 5, '#ff9ab8', 0));
        at(-46, 22, -fl, -1, 1, () => svg('M-4 -8Q22 -22 34 -8Q36 12 14 16Q0 14 -4 8Z', '#ff9a3c'));
      });
    }
  },
  {
    name: 'JELLY BELLA', say: 'Jelly Bella the jellyfish!', col: '#c98aff', rad: 60, cy: -112, top: -200, hp: 170, tell: 1.2, every: 1.95, shots: 2, shot: 'spark', vs: 'magic',
    draw(m, t, sw) {
      const f = Math.sin(t * 3) * 8 - 6, sq = 1 + Math.sin(t * 6) * .04, col = m === 'tell' ? '#ff8ae0' : '#c98aff', lt = '#efd6ff', up = wavy(m, sw, t, 60);
      at(0, f, 0, 1, 1, () => {
        [[-34, '#ff8ae0'], [-12, '#8ff0ff'], [12, '#ff8ae0'], [34, '#8ff0ff']].forEach(([x, q], i) => { const a = Math.sin(t * 5 + i) * 12; c.beginPath(); c.moveTo(x, -100); c.bezierCurveTo(x + a + 14, -70, x - a - 14, -46, x + a, -14); c.lineWidth = 17; c.lineCap = 'round'; c.strokeStyle = OUT; c.stroke(); c.lineWidth = 9; c.strokeStyle = q; c.stroke(); });
        limb(52, -106, 80, -84 - up, 22, 12, col); ell(80, -84 - up, 11, 11, lt, 4.5);
        at(0, -100, 0, sq, 2 - sq, () => { c.beginPath(); c.moveTo(-68, 0); c.bezierCurveTo(-76, -64, -40, -98, 0, -98); c.bezierCurveTo(40, -98, 76, -64, 68, 0); for (let i = 0; i < 6; i++) { const x = 68 - i * 22.7; c.quadraticCurveTo(x - 11, 20, x - 22.7, 0); } c.closePath(); paint(col, 6); ell(-34, -66, 15, 9, '#fff', 0, -.7); [[26, -76, 8], [48, -50, 6], [44, -24, 5]].forEach(([x, y, r]) => ell(x, y, r, r, lt, 0)); });
        gface(-8, -140, 1.1, m, t, { brow: '#5a2a9a', tooth: false }); limb(-52, -106, -84 - sw * 18, -80 - up, -22, 12, col); ell(-84 - sw * 18, -80 - up, 11, 11, lt, 4.5); if (m === 'tell') [-60, 58, 4].forEach((x, i) => at(x, -194 + i * 8, t * 18 + i, 1, 1, () => sparkle('bolt', 11, '#ffe14d')));
      });
    }
  },
  {
    name: 'SHELLY', say: 'Shelly the turtle!', col: '#58c95a', rad: 70, cy: -80, top: -176, hp: 180, tell: 1.15, every: 1.95, shots: 2, shot: 'shell', vs: 'clang',
    draw(m, t, sw) {
      const w = Math.sin(t * 5) * 3, col = m === 'tell' ? '#a8c92e' : '#7fdc6a', sh = '#e0772a', up = wavy(m, sw, t, 52);
      const arm = d => { const x = d * 82 - (d < 0 ? sw * 20 : 0), y = -46 - up; limb(d * 40, -70, x, y, d * 14, 22, col); }; arm(1);
      [-28, 30].forEach(x => { ell(x, -16, 24, 18, col, 5.5); [-10, 0, 10].forEach(q => ell(x - 8 + q, -4, 4, 3, '#fff', 0)); });
      ell(14, -72, 66, 58, sh, 6); [[56, -98], [70, -66], [54, -34]].forEach(([x, y]) => poly([[x - 6, y - 14], [x + 24, y - 2], [x - 4, y + 14]], '#ffd23e', 5)); ell(-6, -66, 48, 48, '#fff0b8', 5.5); [-84, -64, -44].forEach(y => curve(-46, y, -8, y + 9, 36, y, 4, '#d9bb5c'));
      ell(-10, -134 + w, 52, 45, col, 6); ell(-34, -160 + w, 12, 7, '#d6ffc9', 0, -.6); gface(-18, -134 + w, 1.05, m, t, { }); arm(-1);
      svg(`M-50 ${-152 + w}Q-40 ${-186 + w} -4 ${-184 + w}Q34 ${-182 + w} 40 ${-148 + w}Q-6 ${-166 + w} -50 ${-152 + w}Z`, '#2f86ff', 5); star(-14, -168 + w, 9, '#fff', 0);
    }
  },
  {
    name: 'CLAMMY', say: 'Clammy the clam! Snap snap!', col: '#ff9ac0', rad: 74, cy: -74, top: -170, hp: 190, tell: 1.1, every: 1.9, shots: 3, shot: 'pearl', vs: 'pop',
    draw(m, t, sw) {
      const op = m === 'tell' ? .34 + Math.sin(t * 16) * .06 : m === 'happy' ? .3 + Math.abs(Math.sin(t * 8)) * .12 : m === 'hurt' ? .05 : .12 + Math.sin(t * 3) * .03, col = m === 'tell' ? '#ff7a9c' : '#ff9ac0', dk = '#e0689a', up = wavy(m, sw, t, 60);
      const arm = d => { const x = d * 96 - (d < 0 ? sw * 14 : 0), y = -46 - up; limb(d * 62, -58, x, y, d * 14, 11, '#ffd9b0'); mitt(x, y, 14, '#ffd9b0'); }; arm(1); [-26, 28].forEach(x => { limb(x, -20, x, -10, 0, 11, '#ffd9b0'); ell(x - 6, -8, 22, 10, '#9b4dff'); });
      ell(-4, -66, 62, 26 + op * 60, '#a3213f', 6); ell(-10, -50, 30, 12, '#ff7d92', 0); ell(-20, -62 - op * 14, 15, 15, '#fff', 4.5); ell(-25, -67 - op * 14, 4, 4, '#dfe8ff', 0);
      const fan = (dir, a) => at(64, -62, a, 1, dir, () => { c.beginPath(); c.moveTo(4, 0); c.bezierCurveTo(-6, -92, -124, -112, -140, -16); for (let i = 0; i < 5; i++) c.quadraticCurveTo(-128 + i * 26, 10, -114 + i * 27 - 4, -6); c.closePath(); paint(col, 6); [[-116, -34], [-88, -62], [-52, -70], [-20, -52]].forEach(([x, y]) => line([[-4, -10], [x, y]], 4.5, dk)); });
      fan(-.62, 0); fan(1, op); at(64, -62, op, 1, 1, () => { [-94, -52].forEach(x => limb(x, -76, x, -92, 0, 7, col)); gface(-73, -98, 1.02, m, t, { brow: '#9a2f60', nomouth: true, gap: 21, r: 15 }); }); arm(-1);
    }
  },
  {
    name: 'LUMO', say: 'Lumo the lantern fish!', col: '#3f6fd8', rad: 68, cy: -92, top: -190, hp: 200, tell: 1.1, every: 1.85, shots: 3, shot: 'glow', vs: 'boo',
    draw(m, t, sw) {
      const w = Math.sin(t * 4) * 4 - 6, col = m === 'tell' ? '#7a4fd8' : '#3f6fd8', dk = '#27489a', lamp = m === 'tell' ? '#ff7a5c' : '#fff06a', open = m === 'tell' ? 14 : m === 'happy' ? 9 : 0, k = Math.sin(t * 7) * .2;
      at(0, w, 0, 1, 1, () => {
        at(62, -84, k, 1, 1, () => svg('M-8 -14Q24 -46 46 -42Q30 0 46 38Q22 42 -8 16Z', dk, 5.5)); svg('M-8 -140Q18 -184 50 -166Q40 -140 48 -124Z', dk, 5.5);
        ell(0, -86, 72, 64, col, 6); ell(26, -122, 14, 8, '#8fb0ff', 0, .5); [[44, -92, 6], [52, -70, 5], [36, -64, 4]].forEach(([x, y, r]) => ell(x, y, r, r, '#8fb0ff', 0));
        const lx = -72 + Math.sin(t * 3) * 7, ly = -178 + Math.cos(t * 3) * 4; curve(0, -146, -24, -212, lx, ly, 13); curve(0, -146, -24, -212, lx, ly, 5, dk); c.save(); c.globalAlpha *= .4 + .2 * Math.sin(t * 8); ell(lx, ly, 32, 32, lamp, 0); c.restore(); ell(lx, ly, 15, 15, lamp, 5); ell(lx - 4, ly - 5, 4, 4, '#fff', 0);
        svg(`M-68 -74Q-24 -58 34 -72Q30 ${-34 + open} -14 ${-32 + open}Q-58 ${-34 + open} -68 -74Z`, '#a3213f', 5); [-56, -40, -24, -8, 8, 22].forEach((x, i) => poly([[x - 7, -68 + (i > 0 && i < 4 ? 3 : 0)], [x + 7, -67 + (i > 0 && i < 4 ? 3 : 0)], [x, -52]], '#fff', 3)); [-38, -18, 2].forEach(x => poly([[x - 7, -36 + open], [x + 7, -36 + open], [x, -49 + open * .6]], '#fff', 3));
        gface(-18, -104, 1.08, m, t, { brow: '#18307a', nomouth: true, gap: 22 }); at(34, -52, .3 + k + (m === 'happy' ? .4 : 0) - sw * .5, 1, 1, () => svg('M-10 -8Q22 -18 34 4Q18 20 -8 12Z', dk)); [-26, 26].forEach(x => ell(x - 4, -20, 20, 12, dk, 5));
      });
    }
  },
  {
    name: 'BIG BLUE', say: 'Big Blue the whale!', col: '#4f9ae8', rad: 92, cy: -104, top: -226, hp: 265, tell: 1.05, every: 1.65, shots: 4, shot: 'drop', vs: 'roar', boss: true,
    draw(m, t, sw) {
      const w = Math.sin(t * 3.5) * 4, col = m === 'tell' ? '#7a6fe8' : '#4f9ae8', dk = '#2f6fc0', k = Math.sin(t * 4) * 8, open = m === 'tell' ? 24 : m === 'happy' ? 16 : 2, up = m === 'happy' ? 34 + Math.sin(t * 10) * 10 : sw * 34, sp = m === 'tell' || m === 'happy' ? 1 : .5 + Math.sin(t * 2) * .2;
      [-1, 1].forEach(d => { curve(14, -194 + w, 14 + d * 4, -238 * (.86 + sp * .14), 14 + d * 34 * sp, -222 - 10 * sp + Math.sin(t * 9) * 3, 17); curve(14, -194 + w, 14 + d * 4, -238 * (.86 + sp * .14), 14 + d * 34 * sp, -222 - 10 * sp + Math.sin(t * 9) * 3, 9, '#a8ecff'); }); [-30, 14, 56].forEach((x, i) => ell(x * sp + 6, -236 + Math.abs(Math.sin(t * 6 + i)) * 12, 6, 7, '#a8ecff', 4));
      at(84, -110 + k, .1 + k * .01, 1, 1, () => { svg('M-26 34Q4 20 8 -14Q-22 -28 -20 -58Q8 -60 20 -30Q36 -56 60 -46Q56 -16 28 -8Q28 40 -16 58Z', dk, 6); });
      [-40, 34].forEach(x => ell(x, -10, 34, 14, dk, 6)); c.beginPath(); c.moveTo(-94, -92); c.bezierCurveTo(-98, -176 + w, -42, -198 + w, 10, -196 + w); c.bezierCurveTo(70, -192 + w, 98, -140, 92, -80); c.bezierCurveTo(88, -26, 40, -8, 0, -10); c.bezierCurveTo(-52, -10, -92, -36, -94, -92); c.closePath(); paint(col, 6.5);
      c.beginPath(); c.moveTo(-92, -80); c.quadraticCurveTo(-40, -62, 26, -78); c.bezierCurveTo(40, -40, 26, -14, 0, -13); c.bezierCurveTo(-52, -13, -88, -36, -92, -80); c.closePath(); paint('#e9f6ff', 5); [-66, -40, -14, 10].forEach(x => curve(x, -64, x + 3, -40, x + 12, -20, 4, '#a9cdea'));
      if (open < 9) curve(-80, -70, -34, -112, 20, -72, 7); else { c.beginPath(); c.moveTo(-92, -88); c.quadraticCurveTo(-36, -72, 32, -92); c.quadraticCurveTo(20, -72 + open, -32, -66 + open); c.quadraticCurveTo(-78, -68 + open, -92, -88); c.closePath(); paint('#a3213f', 5.5); ell(-30, -70 + open * .8, 18, 3 + open * .22, '#ff7d92', 0); }
      ell(-30, -174 + w, 20, 9, '#a9d4ff', 0, -.4); gface(-26, -128 + w * .6, 1.25, m, t, { brow: '#1f4a90', nomouth: true, gap: 26 }); [[-84, -100], [26, -106]].forEach(([x, y]) => ell(x, y, 10, 6, '#ff9ad0', 0));
      at(52, -66, -.3 - up * .02, 1, 1, () => svg('M-14 -10Q26 -8 40 34Q10 38 -16 12Z', dk, 6)); svg(`M-6 ${-192 + w}Q8 ${-200 + w} 34 ${-190 + w}`, null, 9);
    }
  },
  /* ---------- Stormy Sky ---------- */
  {
    name: 'SQUAWKER', say: 'Squawker the bird!', col: '#ff6a5c', rad: 60, cy: -88, top: -186, hp: 175, tell: 1.2, every: 1.95, shots: 2, shot: 'egg', vs: 'cluck',
    draw(m, t, sw) {
      const w = Math.sin(t * 5) * 4, col = m === 'tell' ? '#ff3b4e' : '#ff7a5c', dk = '#d0402f', open = m === 'tell' ? 14 : m === 'happy' ? 10 : m === 'hurt' ? 8 : 2, fl = m === 'happy' ? .7 + Math.sin(t * 14) * .4 : sw * .9 + Math.sin(t * 5) * .08;
      [-20, 22].forEach(x => { line([[x, -28], [x, -6]], 12); line([[x, -28], [x, -6]], 5.5, '#ffb52e'); [-14, 0, 12].forEach(q => { line([[x, -6], [x + q - 3, 0]], 10); line([[x, -6], [x + q - 3, 0]], 4.5, '#ffb52e'); }); });
      [[-.2, dk], [.1, '#ffd23e'], [.4, '#31c8ff']].forEach(([a, q]) => at(48, -60, a, 1, 1, () => svg('M-6 -9Q34 -22 54 -6Q36 14 -6 10Z', q))); at(46, -98, -fl, 1, 1, () => svg('M-8 -16Q40 -26 54 10Q40 14 36 26Q26 22 18 34Q0 26 -8 12Z', dk, 5.5));
      [[-14, -176, -.4], [4, -186, 0], [22, -178, .4]].forEach(([x, y, a], i) => at(x, y + w, a, 1, 1, () => svg('M-7 18Q-14 -14 0 -26Q14 -14 7 18Z', ['#ffd23e', col, '#31c8ff'][i]))); svg(`M-50 -70C-58 ${-140 + w} -42 ${-170 + w} 0 ${-170 + w}C44 ${-170 + w} 60 ${-120 + w} 56 -72C52 -30 28 -18 2 -18C-26 -18 -46 -34 -50 -70Z`, col, 6); ell(-10, -56, 34, 32, '#ffe3b8', 0);
      gface(-10, -130 + w, 1.08, m, t, { brow: '#8f1f14', nomouth: true, gap: 21 }); svg(`M-28 ${-108 + w + open}L6 ${-108 + w + open}L-14 ${-88 + w + open}Z`, '#e08a1f', 5); svg(`M-38 ${-114 + w}Q-10 ${-126 + w} 14 ${-112 + w}L-16 ${-92 + w}Q-34 ${-98 + w} -38 ${-114 + w}Z`, '#ffb52e', 5); at(-44, -76, fl * .55 - .25, -1, 1, () => svg('M-8 -16Q40 -26 54 10Q40 14 36 26Q26 22 18 34Q0 26 -8 12Z', dk, 5.5));
    }
  },
  {
    name: 'BAA BOLT', say: 'Baa Bolt the thunder sheep!', col: '#d9d2f5', rad: 70, cy: -82, top: -176, hp: 190, tell: 1.15, every: 1.9, shots: 2, shot: 'wool', vs: 'baa',
    draw(m, t, sw) {
      const w = Math.sin(t * 5) * 4, wool = m === 'tell' ? '#fff0a0' : '#efeaff', dk = '#4a3f78', up = wavy(m, sw, t, 16);
      [-38, -14, 26, 48].forEach((x, i) => { limb(x, -36, x + Math.sin(t * 6 + i) * 2, -8, 0, 14, dk); ell(x - 3, -6, 13, 8, '#2f2656', 4.5); }); const puffs = [[-44, -72, 30], [46, -76, 31], [-20, -46, 28], [24, -44, 29], [0, -112, 31], [36, -106, 27], [-30, -104, 26], [62, -56, 20]]; puffs.forEach(([x, y, r]) => ell(x, y, r, r, wool, 6)); puffs.forEach(([x, y, r]) => ell(x, y, r - 2, r - 2, wool, 0)); [[20, -84], [44, -62], [6, -58]].forEach(([x, y]) => curve(x - 9, y, x, y + 10, x + 9, y, 4, '#b9aee0'));
      at(34, -76, .1, 1.7, 1.7, () => sparkle('bolt', 15, '#ffe14d')); at(-34, -114 + w, 0, 1, 1, () => { [[-42, -.5, -1], [40, .5, 1]].forEach(([x, r, d]) => at(x, -10 + up * -.3, r + d * Math.sin(t * 5) * .1, 1, 1, () => ell(d * 8, 4, 19, 10, dk))); svg('M-40 -20C-42 -50 42 -50 40 -20C40 24 20 38 0 38C-20 38 -40 24 -40 -20Z', dk, 6); [[-22, -40, 17], [4, -48, 19], [26, -38, 16]].forEach(([x, y, r]) => ell(x, y, r, r * .9, wool, 5)); [[-22, -38, 15], [4, -46, 17], [26, -36, 14]].forEach(([x, y, r]) => ell(x, y, r, r * .9, wool, 0)); gface(-4, -10, 1, m, t, { brow: '#fff', nomouth: true, gap: 18 }); ell(-5, 22, 20, 12, '#8a7fc0', 0); gmouth(-5, 18, m, false); });
      if (m === 'tell') [-70, 74, 10].forEach((x, i) => at(x, -150 + i * 10, t * 15 + i, 1, 1, () => sparkle('bolt', 13, '#ffe14d')));
    }
  },
  {
    name: 'MISTER CHILL', say: 'Mister Chill the snowman! Brrr!', col: '#bfe9ff', rad: 66, cy: -88, top: -220, hp: 205, tell: 1.1, every: 1.85, shots: 3, shot: 'icicle', vs: 'whistle',
    draw(m, t, sw) {
      const w = Math.sin(t * 4) * 4, sn = m === 'tell' ? '#d0ecff' : '#fff', sd = '#cfe6fb', up = wavy(m, sw, t, 66);
      const arm = d => { const x = d * 96 - (d < 0 ? sw * 14 : 0), y = -62 - up; line([[d * 44, -94], [x, y]], 14); line([[d * 44, -94], [x, y]], 6, '#a0683a'); [-.6, 0, .6].forEach(a => { const q = Math.atan2(y + 94, x - d * 44) + a; line([[x, y], [x + Math.cos(q) * 20, y + Math.sin(q) * 20]], 11); line([[x, y], [x + Math.cos(q) * 20, y + Math.sin(q) * 20]], 4.5, '#a0683a'); }); }; arm(1);
      ell(0, -38, 64, 41, sn, 6); ell(26, -28, 26, 20, sd, 0); ell(0, -94, 49, 38, sn, 6); ell(20, -88, 20, 18, sd, 0); [-104, -86].forEach(y => ell(-10, y, 6, 6, '#3b3550', 0)); ell(-8, -42, 6, 6, '#3b3550', 0); ell(-2, -150 + w, 47, 47, sn, 6);
      gface(-9, -160 + w, .98, m, t, { brow: '#3b3550', nomouth: true }); gmouth(-2, -127 + w, m, false); poly([[-12, -150 + w], [-54, -141 + w], [-10, -138 + w]], '#ff8a1f', 4.5); curve(-40, -108 + w * .5, 0, -92, 42, -108 + w * .5, 23); curve(-40, -108 + w * .5, 0, -92, 42, -108 + w * .5, 14, '#ff3b4e'); at(30, -98, .15 + Math.sin(t * 5) * .1, 1, 1, () => { box(-9, 0, 20, 42, 5, '#ff3b4e'); line([[-6, 30], [8, 30]], 5, '#ffd23e'); });
      at(4, -188 + w, .08, 1, 1, () => { box(-32, -46, 64, 48, 6, '#454a6b'); box(-32, -14, 64, 12, 2, '#9b4dff', 4.5); ell(0, 2, 52, 9, '#454a6b'); }); arm(-1);
    }
  },
  {
    name: 'TWISTY', say: 'Twisty the tornado! Whoosh!', col: '#a8b8d8', rad: 70, cy: -98, top: -204, hp: 215, tell: 1.1, every: 1.8, shots: 3, shot: 'gust', vs: 'zoom',
    draw(m, t, sw) {
      const fast = m === 'tell' ? 16 : m === 'dizzy' ? 4 : 8, col = m === 'tell' ? '#8f9ad0' : '#b4c4e4', lt = '#e3ecff', up = wavy(m, sw, t, 60);
      const arm = d => { const x = d * 98 - (d < 0 ? sw * 12 : 0), y = -74 - up; limb(d * 48, -104, x, y, d * 20, 15, col); mitt(x, y, 15, lt); }; arm(1);
      for (let i = 0; i < 7; i++) { const q = i / 6, y = -8 - q * 172, r = 16 + q * 64, x = Math.sin(t * fast * .6 + i * .7) * (9 - q * 4); ell(x, y, r, 17 + q * 5, i % 2 ? col : shade(col, .22), 5.5); const a = t * fast + i * 1.2; curve(x + Math.cos(a) * r * .4 - r * .35, y + 5, x, y + 13, x + Math.cos(a) * r * .4 + r * .3, y + 5, 5, lt); }
      [['#ff5fb4', 0], ['#ffd23e', 2.1], ['#2ecc57', 4.2]].forEach(([q, p], i) => { const a = t * fast * .5 + p; if (Math.sin(a) > -.2) at(Math.cos(a) * (52 + i * 8), -56 - i * 46, a, 1, 1, () => i === 1 ? star(0, 0, 11, q, 4) : box(-9, -7, 18, 14, 4, q, 4)); });
      gface(-8, -146, 1.15, m, t, { brow: '#3f4a80' }); arm(-1);
    }
  },
  {
    name: 'ZIPPY ZAP', say: 'Zippy Zap the lightning bolt!', col: '#ffe14d', rad: 58, cy: -98, top: -212, hp: 225, tell: 1.05, every: 1.75, shots: 3, shot: 'bolt', vs: 'laser',
    draw(m, t, sw) {
      const j = Math.sin(t * 26) * (m === 'tell' ? 3 : 1), col = m === 'tell' ? '#ff9a1f' : '#ffe14d', up = wavy(m, sw, t, 66); c.save(); c.globalAlpha *= .35 + .15 * Math.sin(t * 12); burst(0, -108, 104, '#fff6a8', 0, t * .8, 14); c.restore();
      const arm = d => { const x = d * 80 - (d < 0 ? sw * 22 : 0), y = -56 - up, mx = lerp(d * 34, x, .5) + d * 6, my = lerp(-92, y, .5) + 14; line([[d * 30, -96], [mx, my], [x, y]], 19); line([[d * 30, -96], [mx, my], [x, y]], 10, col); mitt(x, y, 14, '#fff'); }; arm(1);
      [-20, 22].forEach(x => { limb(x * .6, -40, x, -12, 0, 12, col); ell(x - 6, -8, 23, 11, '#2f86ff'); });
      poly([[-16 + j, -212], [54 + j, -212], [30, -146], [62, -146], [-20, -16], [2, -90], [-52, -90]], col, 7); poly([[-4 + j, -202], [16 + j, -202], [-20, -106], [-34, -100]], '#fffbd0', 0); gface(0, -142, .98, m, t, { brow: '#a85a10', gap: 18 }); arm(-1);
    }
  },
  {
    name: 'THE GRUMP CLOUD', say: 'The Grump Cloud! It made everybody grumpy!', col: '#6a5a98', rad: 104, cy: -138, top: -246, hp: 320, tell: 1, every: 1.55, shots: 4, shot: 'bolt', vs: 'thunder', boss: true, sky: true,
    draw(m, t, sw, o = {}) {
      const f = Math.sin(t * 2.2) * 6 - 6, col = m === 'happy' ? '#dff3ff' : m === 'tell' ? '#7a3f8a' : '#6a5a98', dk = m === 'happy' ? '#a9d6f5' : shade(col, -.28), up = m === 'happy' ? 70 + Math.sin(t * 9) * 12 : sw * 74, j = m === 'tell' ? 4 : 0;
      if (m !== 'happy' && !o.dry) for (let i = 0; i < 9; i++) { const k = (t * 1.6 + i * .37) % 1, x = -80 + i * 20; line([[x - k * 10, lerp(-70, -8, k)], [x - 4 - k * 10, lerp(-70, -8, k) + 13]], 4.5, '#7fd0ff'); }
      const flat = o.flat || 0; at(0, f + 52 * flat, 0, 1, 1, () => { // flat: how squashed it is, at the bottom of a pile
        const arm = d => { if (flat > .4) return; const x = d * 116 - (d < 0 ? sw * 6 : 0), y = -96 - up; limb(d * 78, -128, x, y, d * 14, 27, col); ell(x, y, 23, 21, col, 6); [-9, 2].forEach(q => line([[x + q, y - 9], [x + q, y + 1]], 4.5)); }; arm(1);
        if (m !== 'happy' && flat < .4) [[-38, .1], [34, -.12]].forEach(([x, r], i) => at(x, -58, r + Math.sin(t * 9 + i) * .06, 1, 1, () => poly([[-10, -14], [16, -14], [6, 12], [20, 12], [-12, 50], [-4, 20], [-18, 20]], m === 'tell' || Math.floor(t * 5 + i * 2) % 4 ? '#ffe14d' : '#fff', 5)));
        const P = [[-76, -100, 34], [-40, -86, 36], [2, -82, 38], [44, -88, 36], [78, -104, 32], [-64, -146, 42], [-22, -186, 46], [30, -188, 48], [70, -146, 40], [0, -136, 60]], pj = P.map(([x, y, r], i) => [x + Math.sin(t * 30 + i) * j, y + Math.sin(t * 3 + i * 1.3) * 3, r]);
        pj.forEach(([x, y, r]) => ell(x, y, r, r, col, 8)); pj.forEach(([x, y, r]) => ell(x, y, r - 1, r - 1, col, 0)); [[-76, -90, 24], [-38, -74, 26], [4, -68, 28], [46, -76, 26], [78, -94, 22]].forEach(([x, y, r]) => ell(x, y, r, r * .8, dk, 0)); [[-30, -208, 16], [24, -212, 18], [-72, -160, 12]].forEach(([x, y, r]) => ell(x, y, r, r * .55, shade(col, .28), 0, -.4));
        gface(-12, -148, 1.62, m, t, { brow: m === 'happy' ? OUT : '#2a1846' }); arm(-1);
      });
    }
  }
);

Object.assign(SHOTS, {
  gummy(t) { c.save(); c.rotate(-t * 6); [[-13, -18], [13, -18]].forEach(([x, y]) => ell(x, y, 9, 9, '#2ecc57', 4.5)); [[-17, 12], [17, 12]].forEach(([x, y]) => ell(x, y, 10, 9, '#2ecc57', 4.5)); ell(0, 0, 22, 23, '#2ecc57', 5); ell(-7, -8, 6, 4, '#c4ffc9', 0, -.5); [-6, 7].forEach(x => ell(x, -3, 2.6, 3.5, OUT, 0)); c.restore(); },
  donut(t) { c.save(); c.rotate(-t * 8); ell(0, 0, 28, 28, '#e0a45c', 5.5); ell(0, 0, 23, 23, '#8a4a2a', 0); [[-14, -8], [2, -17], [15, -4], [8, 14], [-10, 13]].forEach(([x, y], i) => line([[x - 3, y], [x + 3, y + 2]], 4, RAINBOW[i])); ell(0, 0, 9, 9, '#ffe3b8', 5); c.restore(); },
  cherry(t) { curve(2, -20, 10, -36, 24, -34, 8); curve(2, -20, 10, -36, 24, -34, 3.5, '#2f9a3f'); ell(0, 0, 25, 23, '#ff3b4e', 5.5); ell(-9, -8, 7, 5, '#ffc0c6', 0, -.5); },
  cane(t) { c.save(); c.rotate(-t * 9); const s = () => { c.beginPath(); c.moveTo(0, 28); c.lineTo(0, -10); c.arc(12, -10, 12, Math.PI, TAU); c.stroke(); }; c.lineCap = 'round'; c.lineWidth = 19; c.strokeStyle = OUT; s(); c.lineWidth = 10; c.strokeStyle = '#fff'; s(); c.setLineDash([8, 11]); c.lineCap = 'butt'; c.strokeStyle = '#ff3b4e'; s(); c.restore(); },
  popcorn(t) { c.save(); c.rotate(-t * 7); [[-11, -8, 14], [11, -8, 14], [0, 11, 15]].forEach(([x, y, r]) => ell(x, y, r, r, '#fff3c4', 5)); [[-11, -8, 12], [11, -8, 12], [0, 11, 13]].forEach(([x, y, r]) => ell(x, y, r, r, '#fff3c4', 0)); ell(0, 0, 8, 7, '#ffc23e', 0); c.restore(); },
  button(t) { c.save(); c.rotate(-t * 8); ell(0, 0, 26, 26, '#2ecc57', 5.5); ell(0, 0, 17, 17, '#8df0a0', 4); [[-5, -5], [5, -5], [-5, 5], [5, 5]].forEach(([x, y]) => ell(x, y, 2.8, 2.8, OUT, 0)); c.restore(); },
  spark(t) { ell(0, 0, 24 + Math.sin(t * 30) * 3, 24 - Math.sin(t * 30) * 3, '#ff8ae0', 5.5); at(0, 0, Math.sin(t * 12) * .4, 1, 1, () => sparkle('bolt', 17, '#ffe14d')); },
  shell(t) { const q = Math.cos(t * 16); ell(0, 6, 29, 12, '#fff0b8', 5); svg('M-29 4C-28 -28 28 -28 29 4Q0 12 -29 4Z', '#e0772a', 5.5); [-14, 0, 14].forEach(x => { const a = x + q * 7; line([[a * .6, -17], [a, 3]], 4.5, '#ffd23e'); }); },
  pearl(t) { ell(0, 0, 24, 24, '#f4f0ff', 5.5); ell(6, 7, 13, 11, '#e0d0f5', 0); ell(-8, -9, 7, 6, '#fff', 0); star(12, -12, 6 + Math.sin(t * 14) * 3, '#fff', 0); },
  glow(t) { c.save(); c.globalAlpha *= .4; ell(0, 0, 38 + Math.sin(t * 20) * 4, 38 + Math.sin(t * 20) * 4, '#fff06a', 0); c.restore(); ell(0, 0, 22, 22, '#ffe14d', 5.5); ell(0, 0, 12, 12, '#fffbd0', 0); [-6, 5].forEach(x => ell(x, -2, 2.6, 4, OUT, 0)); },
  drop(t) { svg('M-26 0C-26 -24 0 -26 34 -2C0 26 -26 24 -26 0Z', '#4fc8ff', 5.5); ell(-12, -6, 6, 5, '#fff', 0); },
  egg(t) { c.save(); c.rotate(-t * 7); ell(0, 0, 28, 22, '#fff6e0', 5.5); [[-12, -5], [4, 7], [12, -8]].forEach(([x, y], i) => ell(x, y, 5, 4, ['#ff5fb4', '#31c8ff', '#ffd23e'][i], 0)); c.restore(); },
  wool(t) { c.save(); c.rotate(-t * 7); [[-12, 0, 15], [12, 0, 15], [0, -12, 15], [0, 12, 15]].forEach(([x, y, r]) => ell(x, y, r, r, '#efeaff', 5)); ell(0, 0, 21, 21, '#efeaff', 0); c.restore(); sparkle('bolt', 14, '#ffe14d'); },
  icicle(t) { svg('M30 -15Q8 -20 -40 0Q8 20 30 15Q38 0 30 -15Z', '#a8ecff', 5.5); line([[20, -5], [-16, -1]], 5, '#fff'); },
  gust(t) { [[-12, 30], [0, 40], [12, 26]].forEach(([y, r], i) => { const q = Math.sin(t * 16 + i) * 5; curve(r - 8, y, 0, y + q, -r + 4, y, 15); curve(r - 8, y, 0, y + q, -r + 4, y, 7, '#e3ecff'); }); },
  bolt(t) { at(0, 0, Math.PI / 2 + Math.sin(t * 30) * .1, 1.5, 1.5, () => sparkle('bolt', 19, '#ffe14d')); },
  hail(t) { c.save(); c.rotate(-t * 5); poly([[-20, -10], [-6, -22], [15, -17], [22, 4], [8, 21], [-14, 17]], '#d6f3ff', 5.5); line([[-8, -10], [6, -12]], 4.5, '#fff'); c.restore(); }
});

// How each grump fights. The moves are explained at the top of moves.js; rage is what a boss adds once it is half beaten.
const FIGHTS = [
  /* Rainbow Land */ 'shoot hops', 'shoot lunge skip', 'skip spin shoot', 'shoot beam lunge', 'lob roll shoot', ['shoot swoop beam', 'rain quake'],
  /* Wild Island */ 'boomer hops dance lob', 'shoot spin rain', 'wave giant lunge', 'dig shoot wave', 'lob rain stomp', ['mini quake lunge', 'swoop giant'],
  /* Spooky Castle */ 'boo zip shoot dance', 'roll skip mini', 'boomer dig shoot', 'swoop shoot spin', 'boomer rain zip', ['beam quake giant', 'boo rain'],
  /* Outer Space */ 'hops shoot beam', 'dig lob dance mini', 'swoop beam shoot', 'roll rain stomp', 'dig skip lunge', ['beam mini stomp', 'swoop giant'],
  /* Candy Land */ 'hops shoot giant', 'roll boomer dance', 'lob rain lunge', 'spin skip beam', 'mini rain hops', ['quake giant mini', 'swoop beam'],
  /* Splash Bay */ 'giant roll shoot', 'swoop beam rain', 'spin wave boomer', 'lob skip lunge', 'boo beam zip', ['wave rain swoop', 'giant quake'],
  /* Stormy Sky */ 'swoop lob dance', 'roll hops beam', 'lob giant skip', 'spin wave boomer', 'zip beam rain', ['rain beam mini', 'swoop giant wave']
];
FIGHTS.forEach((f, i) => { const [a, b] = Array.isArray(f) ? f : [f]; GRUMPS[i].moves = a.split(' '); GRUMPS[i].rage = b ? b.split(' ') : []; });
