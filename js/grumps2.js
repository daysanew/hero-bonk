// More Grumps: Wild Island, Spooky Castle and Outer Space. Same rules as grumps.js: about 200 tall, feet at 0, looking left.
const wavy = (m, sw, t, up = 60) => m === 'happy' ? up + Math.sin(t * 9) * 10 : sw * up; // how high the arms are

GRUMPS.push(
  /* ---------- Wild Island ---------- */
  {
    name: 'CHEEKY MONKEY', say: 'Cheeky monkey!', col: '#c07a3e', rad: 62, cy: -88, top: -190, hp: 100, tell: 1.3, every: 2.2, shots: 2, shot: 'banana', vs: 'giggle',
    draw(m, t, sw) {
      const w = Math.sin(t * 5) * 3, col = m === 'tell' ? '#d06a2a' : '#c07a3e', dk = '#8f5226', tan = '#ffd9a8', up = wavy(m, sw, t, 84), k = Math.sin(t * 4) * 8;
      c.beginPath(); c.moveTo(34, -34); c.bezierCurveTo(96, -20, 100, -84 + k, 76, -96 + k); c.bezierCurveTo(56, -100 + k, 58, -72 + k, 74, -76 + k); c.lineWidth = 20; c.lineCap = 'round'; c.strokeStyle = OUT; c.stroke(); c.lineWidth = 10; c.strokeStyle = col; c.stroke();
      [-26, 28].forEach(x => { limb(x * .8, -36, x, -12, 0, 17, col); ell(x - 6, -8, 24, 11, tan); }); limb(42, -84, 72, -44 - up, -24, 15, col); ell(74, -40 - up, 14, 14, tan);
      ell(2, -62, 46, 46, col, 6); ell(-6, -56, 30, 32, tan, 0);
      [-56, 52].forEach(x => { ell(x, -136 + w, 19, 21, col); ell(x, -136 + w, 10, 12, tan, 0); }); ell(-2, -136 + w, 55, 50, col, 6);
      [[-10, -190, -.2], [6, -194, .1]].forEach(([x, y, r]) => at(x, y + w, r, 1, 1, () => svg('M-8 14Q-6 -10 6 -16Q6 2 10 14Z', col)));
      svg('M-52 -138C-52 -170 -14 -172 -6 -154C2 -172 40 -170 38 -138C36 -128 34 -122 34 -112C30 -88 -44 -88 -48 -112C-48 -122 -52 -128 -52 -138Z', tan, 4.5);
      gface(-7, -142 + w, 1, m, t, { brow: dk, gap: 18 }); [-11, -3].forEach(x => ell(x, -124 + w, 2.2, 3, dk, 0));
      limb(-38, -84, -72 - sw * 22, -46 - up, 24, 15, col); ell(-74 - sw * 22, -42 - up, 14, 14, tan);
    }
  },
  {
    name: 'PRICKLES', say: 'Prickles the cactus! Ouch!', col: '#36b564', rad: 58, cy: -92, top: -196, hp: 115, tell: 1.25, every: 2.2, shots: 2, shot: 'spike', vs: 'boing',
    draw(m, t, sw) {
      const w = Math.sin(t * 5) * 3, col = m === 'tell' ? '#7fb52a' : '#36b564', lt = '#7fe08f', up = wavy(m, sw, t, 26);
      const arm = d => { c.beginPath(); c.moveTo(d * 34, -76); c.quadraticCurveTo(d * 82, -70, d * 78 - sw * 10, -112 - up); c.lineWidth = 43; c.lineCap = 'round'; c.strokeStyle = OUT; c.stroke(); c.lineWidth = 32; c.strokeStyle = col; c.stroke(); [[70, -84], [78, -104]].forEach(([x, y]) => line([[d * x - 4, y - up * .6], [d * x + 4, y - 5 - up * .6]], 3.5, '#eafff0')); };
      arm(1); arm(-1); c.beginPath(); c.moveTo(-48, -30); c.bezierCurveTo(-54, -110, -56, -186 + w, 0, -188 + w); c.bezierCurveTo(56, -186 + w, 54, -110, 48, -30); c.closePath(); paint(col, 6);
      [-24, 0, 26].forEach(x => curve(x, -168 + Math.abs(x) * .4 + w, x * 1.25, -110, x * 1.15, -44, 4.5, lt)); [[-36, -92], [-12, -74], [14, -84], [36, -66], [-34, -56], [38, -112], [10, -58]].forEach(([x, y]) => { line([[x - 5, y - 4], [x + 5, y + 4]], 3.5, '#eafff0'); line([[x + 5, y - 4], [x - 5, y + 4]], 3.5, '#eafff0'); });
      svg('M-56 -40H56L44 -2H-44Z', '#e8743a', 6); box(-62, -50, 124, 20, 8, '#ff9a5c', 5.5); [-26, 0, 26].forEach(x => ell(x, -17, 7, 7, '#ffd23e', 4));
      at(12, -190 + w, Math.sin(t * 3) * .12, 1, 1, () => { for (let i = 0; i < 6; i++) ell(Math.cos(i * TAU / 6) * 13, Math.sin(i * TAU / 6) * 10 - 6, 9, 8, '#ff5fb4', 4); ell(0, -6, 8, 7, '#ffe14d', 4); }); gface(-6, -138 + w, 1.05, m, t, { brow: '#14602f' });
    }
  },
  {
    name: 'INKY', say: 'Inky the octopus!', col: '#ff7a3c', rad: 72, cy: -84, top: -176, hp: 125, tell: 1.2, every: 2.1, shots: 2, shot: 'ink', vs: 'splash',
    draw(m, t, sw) {
      const w = Math.sin(t * 4) * 4, col = m === 'tell' ? '#ff4a3c' : '#ff7a3c', lt = '#ffc48a', up = wavy(m, sw, t, 56);
      const leg = (x, i) => { const q = Math.sin(t * 6 + i * 1.3) * 8, d = Math.sign(x); limb(x * .55, -54, x * 1.05 + q, -10, -d * 26, 19, col); ell(x * 1.05 + q, -9, 12, 9, lt, 4.5); }; [66, 40, 14, -14, -40, -66].forEach(leg);
      const arm = d => { const x = d * 88 - (d < 0 ? sw * 26 : 0), y = -64 - up; limb(d * 54, -64, x, y, d * 36, 18, col); ell(x, y, 12, 11, lt, 4.5); }; arm(1);
      c.beginPath(); c.moveTo(-56, -52); c.bezierCurveTo(-92, -108, -62, -172 + w, 0, -172 + w); c.bezierCurveTo(62, -172 + w, 92, -108, 56, -52); c.quadraticCurveTo(0, -30, -56, -52); c.closePath(); paint(col, 6);
      [[-34, -146, 11], [-14, -160, 7], [44, -126, 9], [52, -104, 6], [30, -152, 6]].forEach(([x, y, r]) => ell(x, y + w, r, r * .8, '#ffa070', 0)); gface(-10, -106 + w * .6, 1.2, m, t, { brow: '#9a2f10' }); arm(-1);
    }
  },
  {
    name: 'CHOMPER', say: 'Chomper the shark!', col: '#6f9bd6', rad: 66, cy: -96, top: -206, hp: 135, tell: 1.2, every: 2, shots: 2, shot: 'fish', vs: 'roar',
    draw(m, t, sw) {
      const w = Math.sin(t * 5) * 3, col = '#6f9bd6', dk = '#4a74b0', open = m === 'tell' ? 26 : m === 'happy' ? 18 : m === 'grump' ? 7 : 12, up = wavy(m, sw, t, 50), k = Math.sin(t * 5) * 8;
      poly([[52, -36], [104, -76 + k], [92, -36 + k], [108, -6 + k], [70, -14]], dk, 5.5); poly([[34, -150], [92, -176], [62, -108]], dk, 5.5); [-24, 26].forEach(x => { limb(x, -30, x, -12, 0, 18, col); ell(x - 7, -8, 26, 11, '#ffd23e'); });
      at(50, -92, -.5 - up * .018, 1, 1, () => svg('M-6 -12Q40 -10 50 26Q18 26 -8 12Z', dk));
      c.beginPath(); c.moveTo(-34, -30); c.bezierCurveTo(-52, -84, -48, -110, -44, -130); c.lineTo(-92, -152 + w); c.quadraticCurveTo(-112, -166 + w, -90, -176 + w); c.bezierCurveTo(-46, -206 + w, 30, -214 + w, 56, -150); c.bezierCurveTo(74, -98, 70, -52, 44, -26); c.quadraticCurveTo(4, -14, -34, -30); c.closePath(); paint(col, 6);
      c.beginPath(); c.moveTo(-32, -32); c.bezierCurveTo(-48, -84, -42, -108, -38, -124); c.quadraticCurveTo(14, -110, 20, -70); c.quadraticCurveTo(20, -34, 6, -24); c.quadraticCurveTo(-14, -24, -32, -32); c.closePath(); paint('#f2f8ff', 4.5);
      c.beginPath(); c.moveTo(-88, -152 + w); c.quadraticCurveTo(-40, -138 + w, 6, -146 + w); c.quadraticCurveTo(0, -124 + open, -34, -122 + open); c.quadraticCurveTo(-76, -124 + open, -88, -152 + w); c.closePath(); paint('#a3213f', 5); [-74, -58, -42, -26, -10].forEach((x, i) => { const y = -147 + w + Math.sin(i / 4 * Math.PI) * 4; poly([[x - 8, y], [x + 8, y], [x, y + 13]], '#fff', 3.5); });
      [40, 48, 56].forEach((x, i) => curve(x - 6, -120 + i * 3, x - 12, -104, x - 6, -88 - i * 3, 4.5, dk)); gface(-22, -174 + w, .95, m, t, { nomouth: true, r: 14, brow: '#27477a' }); [-92, -84].forEach(x => ell(x, -164 + w, 2.5, 3, OUT, 0));
      at(-42 - sw * 10, -84, .5 + up * .02, -1, 1, () => svg('M-6 -12Q40 -10 50 26Q18 26 -8 12Z', dk));
    }
  },
  {
    name: 'LAVA LUMP', say: 'Lava Lump! Hot hot hot!', col: '#ff6a2a', rad: 70, cy: -80, top: -176, hp: 145, tell: 1.15, every: 2, shots: 3, shot: 'lava', vs: 'boom',
    draw(m, t, sw) {
      const w = Math.sin(t * 4) * 4, glow = m === 'tell' ? '#ffe14d' : '#ff8a1f', rock = '#5b4663', up = wavy(m, sw, t, 60), f = Math.sin(t * 17) * 6;
      svg(`M-34 -156Q-40 ${-186 + f} -22 ${-204 + f}Q-18 -184 -8 -182Q-6 ${-208 - f} 10 ${-220 - f}Q12 -190 24 -184Q32 ${-196 + f} 42 ${-196 + f}Q46 -176 36 -154Z`, '#ff6a2a'); ell(2, -164, 20, 16, '#ffd23e', 0);
      const arm = d => { const x = d * 86 - (d < 0 ? sw * 22 : 0), y = -46 - up; limb(d * 48, -82, x, y, d * 20, 20, glow); poly([[x - 22, y - 8], [x - 8, y - 22], [x + 14, y - 18], [x + 22, y + 4], [x + 6, y + 20], [x - 16, y + 16]], rock); }; arm(1);
      [-32, 34].forEach(x => poly([[x - 28, 0], [x - 22, -22], [x + 14, -26], [x + 28, 0]], rock)); poly([[-62, -30], [-70, -92], [-46, -146 + w], [4, -164 + w], [52, -142 + w], [72, -88], [60, -28], [0, -14]], rock, 6);
      [[[-66, -70], [-40, -58], [-30, -36], [-44, -24]], [[66, -96], [44, -78], [50, -54], [30, -40], [34, -22]], [[-30, -36], [2, -46], [30, -40]], [[-20, -154], [-10, -140], [8, -144]], [[52, -138], [38, -124]]].forEach(p => { line(p, 10, '#ff5a1f'); line(p, 5, glow); });
      gface(-6, -104 + w * .6, 1.12, m, t, { brow: '#ff5a1f' }); arm(-1);
    }
  },
  {
    name: 'T REX', say: 'The mighty T Rex! Roar!', col: '#4cc35a', rad: 86, cy: -108, top: -234, hp: 200, tell: 1.1, every: 1.8, shots: 3, shot: 'drum', vs: 'roar', boss: true,
    draw(m, t, sw) {
      const w = Math.sin(t * 4) * 4, col = m === 'tell' ? '#8fc92e' : '#4cc35a', dk = '#2b8f43', open = m === 'tell' ? 32 : m === 'happy' ? 20 : m === 'grump' ? 7 : 14, k = Math.sin(t * 5) * 9;
      c.beginPath(); c.moveTo(30, -96); c.quadraticCurveTo(86, -76, 128, -86 + k); c.quadraticCurveTo(104, -30, 26, -34); c.closePath(); paint(col, 6); [[62, -80], [84, -78 + k * .4], [104, -80 + k * .7]].forEach(([x, y]) => poly([[x - 9, y + 4], [x + 3, y - 18], [x + 10, y + 5]], '#ff8a1f', 4.5));
      [[-24, 1], [40, 1]].forEach(([x]) => { ell(x + 6, -36, 27, 30, dk, 6); box(x - 30, -20, 54, 20, 10, dk, 5.5); [-24, -8, 8].forEach(q => poly([[x + q - 8, -2], [x + q - 1, -14], [x + q + 6, -1]], '#fff', 3)); });
      c.beginPath(); c.moveTo(-48, -44); c.bezierCurveTo(-62, -96, -46, -140, -24, -166 + w); c.lineTo(40, -166 + w); c.bezierCurveTo(66, -120, 74, -72, 54, -38); c.quadraticCurveTo(4, -18, -48, -44); c.closePath(); paint(col, 6);
      c.beginPath(); c.moveTo(-42, -46); c.bezierCurveTo(-54, -92, -42, -120, -30, -138); c.quadraticCurveTo(6, -110, 12, -76); c.quadraticCurveTo(12, -46, -2, -32); c.quadraticCurveTo(-26, -34, -42, -46); c.closePath(); paint('#fff0b0', 4.5); [-110, -88, -66].forEach(y => curve(-46, y, -20, y + 8, 4, y, 4, '#d9bb5c'));
      [[52, -160], [64, -130], [70, -100]].forEach(([x, y]) => poly([[x - 12, y - 10], [x + 17, y - 8], [x - 2, y + 15]], '#ff8a1f', 5));
      at(0, w, 0, 1, 1, () => {
        c.beginPath(); c.moveTo(10, -146); c.lineTo(-88, -152 + open); c.quadraticCurveTo(-106, -134 + open, -82, -124 + open); c.quadraticCurveTo(-34, -112 + open * .4, 8, -128); c.closePath(); paint(dk, 5.5); c.beginPath(); c.moveTo(-94, -164); c.lineTo(-86, -146 + open); c.quadraticCurveTo(-36, -138 + open * .7, 6, -150); c.closePath(); paint('#a3213f', 4.5);
        c.beginPath(); c.moveTo(48, -160); c.bezierCurveTo(62, -232, 0, -242, -28, -220); c.quadraticCurveTo(-64, -218, -96, -202); c.quadraticCurveTo(-120, -188, -104, -162); c.quadraticCurveTo(-50, -148, 12, -150); c.quadraticCurveTo(38, -146, 48, -160); c.closePath(); paint(col, 6);
        [-92, -76, -60, -44, -28].forEach((x, i) => poly([[x - 7, -161 + i * 1.5], [x + 7, -159 + i * 1.5], [x, -143]], '#fff', 3.5)); [[-94, -188], [-82, -193]].forEach(([x, y]) => ell(x, y, 3.5, 4.5, OUT, 0)); [[24, -212, 8], [36, -194, 6], [20, -194, 5]].forEach(([x, y, r]) => ell(x, y, r, r * .8, dk, 0)); gface(-12, -206, .98, m, t, { nomouth: true, r: 15, brow: '#175c2a' });
      });
      const up = m === 'happy' ? 16 + Math.sin(t * 14) * 10 : sw * 14; [[-6, 6], [0, 0]].forEach(([dx, dy]) => { limb(-34 + dx, -110 + dy, -64 + dx - sw * 12, -98 + dy - up, 12, 11, col); ell(-66 + dx - sw * 12, -98 + dy - up, 8, 7, dk, 4); }); // tiny silly arms
    }
  },
  /* ---------- Spooky Castle ---------- */
  {
    name: 'BOO BOO', say: 'Boo Boo the ghost! Boo!', col: '#c9b8ff', rad: 60, cy: -98, top: -186, hp: 115, tell: 1.25, every: 2.1, shots: 2, shot: 'ghosty', vs: 'boo',
    draw(m, t, sw) {
      const f = Math.sin(t * 3) * 8 - 14, w = Math.sin(t * 6) * 5, up = wavy(m, sw, t, 56), col = m === 'tell' ? '#ffd3ea' : '#f4efff';
      at(0, f, 0, 1, 1, () => {
        limb(46, -96, 78, -84 - up, -14, 20, col); c.beginPath(); c.moveTo(-54, -20); c.bezierCurveTo(-68, -90, -62, -170, 0, -172); c.bezierCurveTo(62, -170, 68, -90, 60, -30); c.quadraticCurveTo(66 + w, 4, 84 + w, 0); c.quadraticCurveTo(52, 16, 36, -8); c.quadraticCurveTo(24, 14, 8, -4); c.quadraticCurveTo(-8, 16, -24, -4); c.quadraticCurveTo(-42, 14, -54, -20); c.closePath(); paint(col, 6);
        ell(-30, -146, 13, 8, '#fff', 0, -.6); c.save(); c.globalAlpha *= .5; curve(-44, -34, 0, -20, 48, -40, 12, '#c9b8ff'); c.restore(); gface(-8, -112, 1.12, m, t, { brow: '#6a4fb8', tooth: false }); limb(-48, -62, -82 - sw * 18, -58 - up, 14, 20, col);
        at(20, -168, .2, 1, 1, () => { poly([[-2, 0], [-22, -14], [-20, 12]], '#ff5fb4', 4.5); poly([[2, 0], [22, -14], [20, 12]], '#ff5fb4', 4.5); ell(0, 0, 7, 7, '#ffd23e', 4); });
      });
    }
  },
  {
    name: 'PUMPKIN PETE', say: 'Pumpkin Pete!', col: '#ff8a1f', rad: 72, cy: -78, top: -166, hp: 125, tell: 1.2, every: 2.1, shots: 2, shot: 'candy', vs: 'boing',
    draw(m, t, sw) {
      const w = Math.sin(t * 5) * 3, col = m === 'tell' ? '#ff6a1f' : '#ff8a1f', dk = '#e0661a', up = wavy(m, sw, t, 66);
      const arm = d => { const x = d * 98 - (d < 0 ? sw * 16 : 0), y = -46 - up; limb(d * 60, -72, x, y, d * 16, 9, '#3a9a4a'); [[-10, -8], [0, -14], [10, -8]].forEach(([a, b]) => limb(x, y, x + a, y + b, 0, 6, '#3a9a4a')); }; arm(1);
      [-24, 26].forEach(x => { limb(x, -26, x, -10, 0, 9, '#3a9a4a'); ell(x - 6, -7, 21, 10, '#6a4fb8'); });
      ell(-50, -76 + w, 34, 52, dk, 6); ell(50, -76 + w, 34, 52, dk, 6); ell(-26, -76 + w, 36, 57, col, 5); ell(26, -76 + w, 36, 57, col, 5); ell(0, -76 + w, 34, 60, shade('#ff8a1f', .14), 4.5); ell(-42, -106 + w, 10, 7, '#ffd0a0', 0, -.8);
      svg('M-10 -130Q-14 -158 8 -168L24 -158Q10 -148 14 -128Z', '#3a9a4a'); curve(12, -140, 40, -162, 50, -140, 9); curve(12, -140, 40, -162, 50, -140, 4, '#6fdc6a');
      gface(-6, -92 + w, 1.2, m, t, { brow: '#7a2f0a' }); arm(-1);
    }
  },
  {
    name: 'WRAPPY', say: 'Wrappy the mummy!', col: '#ece0c4', rad: 60, cy: -96, top: -198, hp: 135, tell: 1.2, every: 2, shots: 2, shot: 'roll', vs: 'toot',
    draw(m, t, sw) {
      const w = Math.sin(t * 4) * 3, col = m === 'tell' ? '#ffe2b0' : '#f3ead2', st = '#cdbb94', up = wavy(m, sw, t, 40), wob = Math.sin(t * 5) * 6;
      const arm = d => { const x = -d * 0 + (d < 0 ? -92 - sw * 14 : 76), y = -84 - up; limb(d * 38, -84, x, y, d * 6, 24, col); [.35, .6, .85].forEach(k => { const a = lerp(d * 36, x, k), b = lerp(-84, y, k); line([[a - 4, b - 12], [a + 4, b + 12]], 4, st); }); }; arm(1);
      [-24, 26].forEach(x => { box(x - 18, -44, 36, 44, 12, col, 5.5); [-32, -18].forEach(y => line([[x - 16, y], [x + 16, y - 5]], 4, st)); }); box(-46, -124, 92, 92, 26, col, 6); [[-108, 6], [-90, -5], [-72, 6], [-54, -4]].forEach(([y, d]) => line([[-43, y], [43, y + d]], 4.5, st));
      c.beginPath(); c.moveTo(40, -60); c.quadraticCurveTo(70, -50 + wob, 84, -20 + wob); c.lineWidth = 17; c.lineCap = 'round'; c.strokeStyle = OUT; c.stroke(); c.lineWidth = 8; c.strokeStyle = col; c.stroke();
      ell(-2, -146 + w, 53, 50, col, 6); [[-184, 5, 34], [-172, -5, 46], [-112, 6, 42], [-102, -4, 28]].forEach(([y, d, x]) => line([[-x - 2, y + w], [x - 2, y + d + w]], 4.5, st)); svg(`M-50 ${-160 + w}Q-2 ${-172 + w} 46 ${-160 + w}Q50 ${-140 + w} 44 ${-128 + w}Q-2 ${-120 + w} -50 ${-128 + w}Q-54 ${-144 + w} -50 ${-160 + w}Z`, '#6a5aa0', 4.5);
      gface(-8, -146 + w, 1, m, t, { nomouth: true, brow: '#3f2f6a' }); gmouth(-8, -114 + w, m, true); arm(-1);
    }
  },
  {
    name: 'BATTY', say: 'Batty the bat!', col: '#8a5ad6', rad: 66, cy: -110, top: -194, hp: 145, tell: 1.15, every: 2, shots: 3, shot: 'sonic', vs: 'whistle',
    draw(m, t, sw) {
      const f = Math.sin(t * 8) * 8 - 18, flap = Math.sin(t * 16) * .28 + (m === 'happy' ? .2 : sw * .35), col = m === 'tell' ? '#b04fd0' : '#8a5ad6', dk = '#5e35a8';
      at(0, f, 0, 1, 1, () => {
        [1, -1].forEach(d => at(d * 38, -108, -d * flap, d, 1, () => { c.beginPath(); c.moveTo(0, -14); c.quadraticCurveTo(40, -62, 84, -52); c.quadraticCurveTo(76, -22, 88, 4); c.quadraticCurveTo(66, -8, 54, 18); c.quadraticCurveTo(40, 2, 24, 26); c.quadraticCurveTo(14, 10, -4, 18); c.closePath(); paint(dk, 5.5); curve(4, -10, 44, -36, 80, -48, 4); curve(4, -4, 36, -10, 54, 12, 4); }));
        [-18, 18].forEach(x => { limb(x, -54, x - 2, -36, 0, 9, dk); [-8, 0, 8].forEach(q => line([[x - 2, -36], [x - 2 + q, -27]], 5)); });
        [[-32, -.3], [28, .3]].forEach(([x, r]) => at(x, -160, r, 1, 1, () => { svg('M-18 14L0 -34L18 14Z', col, 5.5); svg('M-9 12L0 -16L9 12Z', '#ff9ad8', 0); })); ell(0, -108, 56, 60, col, 6); ell(-4, -82, 34, 26, '#c9a8ff', 0);
        gface(-6, -126, 1.12, m, t, { brow: '#331466', nomouth: true }); gmouth(-6, -94, m, false); if (m !== 'dizzy') [-16, 3].forEach(x => poly([[x - 2, -98], [x + 8, -98], [x + 3, -86]], '#fff', 3)); [[-46, -104], [34, -104]].forEach(([x, y]) => ell(x, y, 8, 5, '#ff8fd0', 0));
      });
    }
  },
  {
    name: 'RATTLES', say: 'Rattles the skeleton!', col: '#dfe6f5', rad: 60, cy: -96, top: -206, hp: 155, tell: 1.1, every: 1.9, shots: 3, shot: 'bone', vs: 'rattle',
    draw(m, t, sw) {
      const w = Math.sin(t * 6) * 4, j = Math.sin(t * 12) * 2, col = m === 'tell' ? '#ffe9c4' : '#f6f8ff', up = wavy(m, sw, t, 72), bone = (x1, y1, x2, y2) => { limb(x1, y1, x2, y2, 0, 10, col); [[x1, y1], [x2, y2]].forEach(([x, y]) => ell(x, y, 9, 9, col, 4)); };
      const arm = d => { const x = d * 82 - (d < 0 ? sw * 16 : 0), y = -52 - up; bone(d * 40, -110, d * 62, -84 - up * .3); bone(d * 62, -84 - up * .3, x, y); ell(x, y, 13, 12, col, 4.5); }; arm(1);
      [-24, 26].forEach(x => { bone(x * .8, -46, x, -14); ell(x - 7, -8, 24, 10, '#ff3b4e'); }); bone(0, -122, 0, -46); [[-106, 38], [-90, 34], [-74, 27]].forEach(([y, x]) => { curve(-x, y + j, 0, y - 12, x, y + j, 17); curve(-x, y + j, 0, y - 12, x, y + j, 8, col); }); box(-26, -56, 54, 17, 8, col, 5);
      svg(`M-54 ${-152 + w}C-58 ${-206 + w} 52 ${-208 + w} 50 ${-152 + w}C50 ${-134 + w} 38 ${-132 + w} 36 ${-122 + w}Q34 ${-108 + w} 18 ${-108 + w}H-26Q-40 ${-108 + w} -40 ${-122 + w}C-42 ${-134 + w} -54 ${-134 + w} -54 ${-152 + w}Z`, col, 6);
      [-26, 14].forEach(x => ell(x, -156 + w, 21, 20, '#5a4a8a', 0)); gface(-6, -156 + w, 1.02, m, t, { nomouth: true, gap: 20, r: 12, brow: '#3b2a6a' }); poly([[-9, -134 + w], [-4, -142 + w], [1, -134 + w]], '#5a4a8a', 3); if (m === 'happy' || m === 'tell') gmouth(-4, -124 + w, m, false); else { line([[-28, -120 + w], [22, -120 + w]], 4.5); [-18, -8, 2, 12].forEach(x => line([[x, -126 + w], [x, -114 + w]], 4)); }
      at(30, -196 + w, .3, 1, 1, () => { svg('M-26 4Q-24 -26 0 -26Q24 -26 26 4Z', '#2ecc57'); box(-38, 0, 76, 10, 5, '#2ecc57', 4.5); box(-25, -6, 50, 7, 2, '#ffd23e', 0); }); arm(-1);
    }
  },
  {
    name: 'BIG FRANK', say: 'Big Frank the monster!', col: '#7bc46a', rad: 84, cy: -110, top: -236, hp: 215, tell: 1.1, every: 1.75, shots: 3, shot: 'zap', vs: 'roar', boss: true,
    draw(m, t, sw) {
      const w = Math.sin(t * 3.5) * 4, col = m === 'tell' ? '#a8c93a' : '#7bc46a', dk = '#4f8f4a', up = m === 'happy' ? 96 + Math.sin(t * 8) * 12 : 18 + sw * 60;
      const arm = d => { const x = d * 104 - (d < 0 ? sw * 14 : 0), y = -56 - up; limb(d * 62, -132, x, y, d * 18, 34, '#6a4fb8'); ell(x, y, 24, 21, col, 5.5); line([[x - 8, y - 8], [x - 8, y + 2]], 4); line([[x + 2, y - 9], [x + 2, y + 1]], 4); }; arm(1);
      [-34, 36].forEach(x => { box(x - 24, -56, 48, 44, 8, '#4a5fa8', 6); box(x - 40, -24, 68, 24, 10, '#3b3550', 6); });
      box(-70, -152, 140, 108, 26, '#6a4fb8', 6); svg('M-26 -150L-4 -104L20 -150Z', '#f6f2ff', 4.5); poly([[-4, -122], [-22, -136], [-22, -110]], '#ff3b4e', 4.5); poly([[-4, -122], [14, -136], [14, -110]], '#ff3b4e', 4.5); [-86, -66].forEach(y => ell(-4, y, 5, 5, '#ffd23e', 3.5)); at(42, -76, .15, 1, 1, () => { box(-15, -15, 30, 30, 5, '#ff8a1f', 4.5); [[-15, -6, -22, -6], [15, 6, 22, 6], [4, 15, 4, 22]].forEach(q => line([[q[0], q[1]], [q[2], q[3]]], 3.5)); });
      [-1, 1].forEach(d => { box(d * 62 - 13, -178 + w, 26, 14, 4, '#c9d3ea', 5); box(d * 74 - 6, -184 + w, 12, 26, 4, '#c9d3ea', 5); }); box(-58, -230 + w, 114, 96, 20, col, 6);
      svg(`M-64 ${-196 + w}L-60 ${-236 + w}Q-2 ${-250 + w} 58 ${-236 + w}L62 ${-196 + w}L44 ${-208 + w}L30 ${-196 + w}L14 ${-208 + w}L-2 ${-196 + w}L-18 ${-208 + w}L-34 ${-196 + w}L-48 ${-208 + w}Z`, '#33283f'); gface(-8, -178 + w, 1.12, m, t, { brow: '#33283f' }); line([[26, -164 + w], [44, -148 + w]], 4, dk); [[28, -154], [36, -148]].forEach(([x, y]) => line([[x + 4, y - 8 + w], [x - 3, y + 2 + w]], 3.5, dk)); arm(-1);
      if (m === 'tell') [-88, 86].forEach(x => at(x, -176 + w, t * 20, 1, 1, () => sparkle('bolt', 13, '#ffe14d')));
    }
  },
  /* ---------- Outer Space ---------- */
  {
    name: 'ZORP', say: 'Zorp the alien!', col: '#8de03a', rad: 60, cy: -90, top: -190, hp: 130, tell: 1.2, every: 2, shots: 2, shot: 'zgoo', vs: 'boing',
    draw(m, t, sw) {
      const w = Math.sin(t * 5) * 4, col = m === 'tell' ? '#c9e02a' : '#8de03a', dk = '#4f9a1e', up = wavy(m, sw, t, 70);
      const arm = d => { const x = d * 80 - (d < 0 ? sw * 20 : 0), y = -40 - up; limb(d * 34, -76, x, y, d * 26, 11, col); [-9, 0, 9].forEach(q => ell(x + q, y - (q ? 4 : 9), 7, 7, col, 4)); }; arm(1);
      [-24, 0, 26].forEach((x, i) => { limb(x * .7, -34, x * 1.2, -10, 0, 12, col); ell(x * 1.2 - 5, -7, 17, 9, dk); }); svg('M-36 -84Q-46 -30 -34 -24Q2 -12 38 -24Q48 -30 38 -84Z', '#9b4dff', 6); star(0, -52, 13, '#ffe14d', 4.5);
      [[-34, -8], [0, -20], [34, -8]].forEach(([x, y], i) => { const q = Math.sin(t * 4 + i) * 4; limb(x * .7, -150 + w, x + q, -178 + y + w, 0, 7, col); ell(x + q, -182 + y + w, 9, 9, '#ff5fb4', 4.5); }); c.beginPath(); c.moveTo(-64, -128 + w); c.bezierCurveTo(-66, -182 + w, 66, -182 + w, 64, -128 + w); c.bezierCurveTo(60, -66 + w, -60, -66 + w, -64, -128 + w); c.closePath(); paint(col, 6);
      [[-46, -118, 5], [50, -120, 6], [44, -106, 4]].forEach(([x, y, r]) => ell(x, y + w, r, r, dk, 0)); gface(-6, -128 + w, 1, m, t, { gap: 27, r: 12, brow: '#2f6a10', nomouth: true }); gmouth(-6, -104 + w, m, true); // and one eye in the middle
      const y = -150 + w; if (m === 'hurt') { line([[-15, y - 6], [3, y + 6]], 5); line([[3, y - 6], [-15, y + 6]], 5); } else { ell(-6, y, 13, 14, '#fff', 4.5); if (m === 'dizzy') spiral(-6, y, 10, t * 7, 3); else { ell(-9, y + 2, 5.5, 6.5, OUT, 0); ell(-11, y, 2, 2, '#fff', 0); } } arm(-1);
    }
  },
  {
    name: 'CHEESY', say: 'Cheesy the moon mouse!', col: '#b9a8d8', rad: 60, cy: -84, top: -184, hp: 140, tell: 1.2, every: 2, shots: 2, shot: 'cheese', vs: 'giggle',
    draw(m, t, sw) {
      const w = Math.sin(t * 6) * 3, col = m === 'tell' ? '#d8a8c4' : '#b9a8d8', pk = '#ff9ac9', up = wavy(m, sw, t, 62), k = Math.sin(t * 4) * 10;
      c.beginPath(); c.moveTo(34, -24); c.bezierCurveTo(86, 0, 92, -56 + k, 108, -62 + k); c.lineWidth = 16; c.lineCap = 'round'; c.strokeStyle = OUT; c.stroke(); c.lineWidth = 7; c.strokeStyle = pk; c.stroke(); limb(38, -76, 72, -42 - up, -18, 14, col); ell(74, -40 - up, 12, 12, '#fff');
      [-24, 26].forEach(x => ell(x - 6, -8, 25, 11, '#fff')); ell(2, -52, 46, 44, '#f2f6ff', 6); ell(-4, -46, 24, 24, '#c9d3ea', 4); ['#ff3b4e', '#ffd23e', '#2ecc57'].forEach((q, i) => ell(-15 + i * 11, -48, 4, 4, q, 0)); box(-40, -94, 82, 12, 6, '#8fa0c0', 5);
      [-46, 46].forEach(x => { ell(x, -164 + w, 30, 30, col, 6); ell(x, -163 + w, 18, 18, pk, 0); }); ell(0, -130 + w, 54, 46, col, 6); ell(-26, -112 + w, 30, 20, '#f0e6ff', 0); gface(-6, -138 + w, 1, m, t, { nomouth: true, brow: '#5a3f8a' }); ell(-52, -122 + w, 10, 8, pk, 4.5); [[-40, -112], [-40, -104]].forEach(([x, y], i) => line([[x + 14, y + w], [x - 22, y - 4 + i * 9 + w]], 3)); gmouth(-22, -106 + w, m, false); if (m !== 'happy') box(-29, -104 + w, 13, 11, 2, '#fff', 3);
      limb(-38, -74, -74 - sw * 18, -42 - up, 18, 14, col); ell(-76 - sw * 18, -40 - up, 12, 12, '#fff');
    }
  },
  {
    name: 'WOBBLES', say: 'Wobbles the flying saucer!', col: '#4fd2ff', rad: 78, cy: -104, top: -192, hp: 150, tell: 1.15, every: 1.9, shots: 3, shot: 'hoop', vs: 'laser',
    draw(m, t, sw) {
      const f = Math.sin(t * 4) * 8 - 20, r = Math.sin(t * 3) * .07 - sw * .12, hot = m === 'tell';
      c.save(); c.globalAlpha *= .3 + .1 * Math.sin(t * 9); poly([[-30, -70 + f], [30, -70 + f], [58, 0], [-58, 0]], hot ? '#ff9a5c' : '#fff6a8', 0); c.restore();
      at(0, -96 + f, r, 1, 1, () => {
        [-34, 34].forEach(x => { limb(x, 14, x * 1.3, 40, 0, 7, '#8fa0c0'); ell(x * 1.3, 42, 11, 7, '#ffd23e', 4.5); });
        ell(-2, -36, 44, 40, '#8de03a', 5); gface(-8, -52, .74, m, t, { nomouth: false, brow: '#2f6a10', tooth: false }); [-22, 18].forEach(x => { line([[x, -72], [x * 1.3, -88]], 5); ell(x * 1.3, -90, 6, 6, '#ff5fb4', 4); });
        c.beginPath(); c.moveTo(-58, -4); c.bezierCurveTo(-60, -104, 60, -104, 58, -4); c.closePath(); c.fillStyle = 'rgba(160,235,255,.32)'; c.fill(); paint(null, 6); curve(-42, -34, -38, -66, -16, -76, 6, 'rgba(255,255,255,.85)');
        c.beginPath(); c.moveTo(-98, 4); c.bezierCurveTo(-60, -20, 60, -20, 98, 4); c.bezierCurveTo(60, 34, -60, 34, -98, 4); c.closePath(); paint(hot ? '#ff7a5c' : '#b9c6de', 6); ell(0, -4, 66, 9, 'rgba(255,255,255,.5)', 0); [-68, -34, 0, 34, 68].forEach((x, i) => ell(x, 10 - Math.abs(x) * .08, 8, 7, RAINBOW[(i + Math.floor(t * 6)) % 7], 4));
      });
    }
  },
  {
    name: 'ROCKY', say: 'Rocky the space rock!', col: '#a58a78', rad: 74, cy: -88, top: -182, hp: 165, tell: 1.1, every: 1.9, shots: 3, shot: 'meteor', vs: 'boom',
    draw(m, t, sw) {
      const w = Math.sin(t * 4) * 3, col = m === 'tell' ? '#c9785a' : '#a58a78', dk = '#7d6455', lt = '#cdb5a4', up = wavy(m, sw, t, 74);
      const rock = (x, y, r) => { poly([[x - r, y - r * .2], [x - r * .5, y - r * .9], [x + r * .5, y - r * .85], [x + r, y], [x + r * .5, y + r * .85], [x - r * .6, y + r * .8]], col, 5.5); ell(x - r * .3, y - r * .35, r * .3, r * .2, lt, 0); }; const arm = d => { rock(d * 74, -88 - up * .4, 17); rock(d * 98 - (d < 0 ? sw * 18 : 0), -50 - up, 25); }; arm(1); [-34, 36].forEach(x => rock(x, -20, 25));
      poly([[-60, -42], [-78, -96 + w], [-56, -150 + w], [-14, -176 + w], [36, -168 + w], [70, -128 + w], [76, -76 + w], [52, -36], [-4, -26]], col, 6); [[42, -138, 14, 10], [-50, -72, 10, 8], [54, -84, 9, 8], [20, -52, 13, 8]].forEach(([x, y, a, b]) => { ell(x, y + w, a, b, dk, 4); ell(x + 2, y + 2 + w, a * .6, b * .55, '#62493c', 0); }); ell(-36, -146 + w, 15, 8, lt, 0, -.5);
      [['#31c8ff', -8, -178, -.2], ['#ff5fb4', 16, -180, .15]].forEach(([q, x, y, r]) => at(x, y + w, r, 1, 1, () => { svg('M-9 12L-8 -12L0 -28L9 -10L9 12Z', q, 5); line([[-1, -20], [0, 8]], 3, '#fff'); })); gface(-10, -112 + w, 1.2, m, t, { brow: '#4a342a' }); arm(-1);
    }
  },
  {
    name: 'WIGGLES', say: 'Wiggles the space worm!', col: '#ff5fb4', rad: 66, cy: -96, top: -204, hp: 175, tell: 1.1, every: 1.85, shots: 3, shot: 'stars', vs: 'toot',
    draw(m, t, sw) {
      const cols = ['#ff5fb4', '#9b4dff'], n = 7, open = m === 'tell' ? 1.25 : 1; ell(18, -5, 72, 15, '#5a3a9a', 6); ell(18, -9, 52, 8, '#2b1a55', 0);
      for (let i = 0; i < n; i++) { const k = i / (n - 1), x = 26 + Math.sin(k * 3.4 + .3) * 26 - k * 26 + Math.sin(t * 4 + i * .8) * 6 * k, y = -14 - k * 116, r = 38 + k * 6; ell(x, y, r, 25, cols[i % 2], 6); ell(x - r * .4, y - 8, 8, 5, 'rgba(255,255,255,.45)', 0); }
      const x = 2 + Math.sin(t * 4 + 5.6) * 6 - sw * 14, y = -146; [-26, 26].forEach((d, i) => { const q = Math.sin(t * 5 + i) * 5; limb(x + d * .7, y - 34, x + d + q, y - 58, 0, 8, cols[0]); star(x + d + q, y - 62, 13, '#ffe14d', 4.5, t); });
      ell(x, y, 58 * open, 48, cols[0], 6); ell(x - 26, y - 24, 14, 8, '#ffb3dc', 0, -.5); gface(x - 8, y - 12, 1.12, m, t, { brow: '#7a1f6a' }); [[-30, -34], [30, -34]].forEach(([a]) => limb(a + 20, -76, a * 2.1 + 6 - (a < 0 ? sw * 20 : 0), -72 - (m === 'happy' ? 28 + Math.sin(t * 9) * 8 : sw * 24), 10, 9, '#ffd23e'));
    }
  },
  {
    name: 'ROBOT KING', say: 'The giant robot king!', col: '#ffb52e', rad: 88, cy: -112, top: -246, hp: 235, tell: 1.05, every: 1.7, shots: 4, shot: 'gear', vs: 'clang', boss: true,
    draw(m, t, sw) {
      const w = Math.sin(t * 6) * 2.5, hot = m === 'tell', gold = '#ffb52e', st = '#8fa0c0', red = '#ff3b4e', up = m === 'happy' ? 84 + Math.sin(t * 9) * 10 : sw * 70, f = Math.sin(t * 25) * 6;
      svg('M-52 -150Q92 -164 104 -34Q92 -20 80 -34Q66 -18 50 -34Z', '#c2264a', 6); [-36, 38].forEach(x => { box(x - 18, -56, 36, 34, 6, st, 5.5); svg(`M${x - 34} 0L${x - 24} -28H${x + 22}L${x + 32} 0Z`, gold, 6); });
      const arm = d => { const x = d * 108 - (d < 0 ? sw * 26 : 0), y = -56 - up; ell(d * 70, -134, 24, 22, gold, 6); limb(d * 74, -120, x, y + 8, d * 14, 20, st); at(x, y, 0, 1, 1, () => { ell(0, 0, 27, 25, gold, 6); [-12, 0, 12].forEach(q => line([[q, -4], [q, 12]], 4.5)); ell(-8, -14, 8, 4, '#ffe9b0', 0); }); }; arm(1);
      box(-68, -158 + w, 136, 104, 22, gold, 6); box(-60, -152 + w, 120, 14, 7, '#ffd98a', 0); ell(-4, -98 + w, 32, 32, '#3b3550', 5.5); ell(-4, -98 + w, 22 + (hot ? f * .5 : 0), 22 + (hot ? f * .5 : 0), hot ? '#ff6a5c' : m === 'happy' ? '#8dff5c' : '#4fd2ff', 0); ell(-11, -106 + w, 7, 5, '#fff', 0); [[-56, -66], [50, -66], [50, -132], [-56, -132]].forEach(([x, y]) => ell(x, y + w, 5, 5, st, 3.5));
      box(-18, -170 + w, 36, 18, 4, st, 5); box(-60, -232 + w, 118, 72, 18, st, 6); box(-50, -222 + w, 96, 54, 14, '#1d2f5c', 5); svg(`M-46 ${-230 + w}L-54 ${-270 + w}L-26 ${-252 + w}L-1 ${-278 + w}L24 ${-252 + w}L52 ${-270 + w}L44 ${-230 + w}Z`, '#ffd23e', 6); [[-54, -270], [-1, -278], [52, -270]].forEach(([x, y]) => ell(x, y + w, 6, 6, red, 4)); [-24, 0, 24].forEach((x, i) => ell(x, -241 + w, 5, 5, ['#31c8ff', red, '#2ecc57'][i], 3.5));
      const col = m === 'happy' ? '#8dff9a' : hot ? '#ff6a5c' : '#ffe14d', y = -200 + w; if (m === 'dizzy') [-22, 18].forEach(x => spiral(x, y, 12, t * 7, 4, col)); else if (m === 'hurt') { line([[-32, y - 9], [-16, y], [-32, y + 9]], 5.5, col); line([[28, y - 9], [12, y], [28, y + 9]], 5.5, col); } else if (m === 'happy') { curve(-32, y + 4, -22, y - 15, -12, y + 4, 6, col); curve(8, y + 4, 18, y - 15, 28, y + 4, 6, col); } else { svg(`M-36 ${y - 12}L-10 ${y - 3}L-12 ${y + 7}H-32Z`, col, 0); svg(`M32 ${y - 12}L6 ${y - 3}L8 ${y + 7}H28Z`, col, 0); }
      if (m === 'happy') curve(-16, y + 14, -2, y + 28, 12, y + 14, 5, col); else line([[-20, y + 22], [-12, y + 15], [-4, y + 22], [4, y + 15], [12, y + 22], [18, y + 16]], 4.5, col); arm(-1);
    }
  }
);

Object.assign(SHOTS, {
  banana(t) { c.save(); c.rotate(-t * 9); svg('M-22 -14C-20 14 6 28 26 10C28 8 26 4 22 5C6 8 -8 -2 -12 -18C-14 -24 -22 -22 -22 -14Z', '#ffe14d', 5.5); curve(-14, 0, -4, 14, 14, 13, 3.5, '#e0a81f'); c.restore(); },
  spike(t) { starPath(0, 0, 31, 21, 11, -t * 6); paint('#36b564', 5); ell(0, 0, 16, 16, '#7fe08f', 0); [-6, 6].forEach(x => ell(x, -2, 3, 4, OUT, 0)); curve(-6, 9, 0, 4, 6, 9, 3.5); },
  ink(t) { const q = Math.sin(t * 14) * 3; ell(0, 0, 25 + q, 23 - q, '#3a2f7a', 5.5); ell(20, 13, 8, 7, '#3a2f7a', 4.5); ell(24, -12, 6, 6, '#3a2f7a', 4.5); ell(-8, -8, 7, 5, '#8f83e0', 0, -.5); },
  fish(t) { const q = Math.sin(t * 22) * 7; poly([[18, 0], [36, -14 + q], [36, 14 + q]], '#ff8a1f', 5); ell(0, 0, 26, 17, '#ff8a1f', 5.5); ell(-12, -4, 7, 7, '#fff', 3.5); ell(-14, -3, 3, 3.5, OUT, 0); curve(2, -12, 9, 0, 2, 12, 4, '#ffd23e'); },
  lava(t) { const f = Math.sin(t * 20) * 5; svg(`M-24 0C-24 -26 6 -28 ${36 + f} -14L26 -4L${44 - f} 4L24 8L${34 + f} 18C6 28 -24 24 -24 0Z`, '#ff5a1f', 5.5); poly([[-20, 0], [-12, -15], [6, -14], [14, 0], [5, 14], [-12, 14]], '#5b4663', 4.5); line([[-14, -4], [-2, 2], [6, -6]], 3.5, '#ffe14d'); },
  drum(t) { c.save(); c.rotate(-t * 8); box(8, -5, 30, 10, 5, '#fff', 4.5); [-6, 6].forEach(y => ell(38, y, 7, 7, '#fff', 4.5)); ell(-6, 0, 24, 20, '#b0602a', 5.5); ell(-12, -8, 8, 5, '#e09a5c', 0); c.restore(); },
  ghosty(t) { const q = Math.sin(t * 12) * 3; svg('M-22 18C-28 -30 24 -34 24 0Q24 12 36 16Q26 24 14 16Q6 24 -2 16Q-12 26 -22 18Z', '#f4efff', 5); [-10, 6].forEach(x => ell(x, -5, 4, 6, OUT, 0)); ell(-2, 7 + q * .3, 5, 5, OUT, 0); },
  candy(t) { c.save(); c.rotate(-t * 7); [-1, 1].forEach(d => poly([[d * 16, 0], [d * 34, -13], [d * 34, 13]], '#ffe14d', 4.5)); ell(0, 0, 20, 20, '#ff5fb4', 5.5); [-8, 2].forEach(x => curve(x, -15, x + 9, 0, x, 15, 5, '#fff')); c.restore(); },
  roll(t) { c.save(); c.rotate(-t * 8); ell(0, 0, 25, 25, '#fff', 5.5); ell(0, 0, 9, 9, '#c9a47a', 4.5); c.restore(); const q = Math.sin(t * 14) * 6; c.beginPath(); c.moveTo(6, -24); c.quadraticCurveTo(34, -30 + q, 58, -18 - q); c.lineWidth = 14; c.strokeStyle = OUT; c.lineCap = 'round'; c.stroke(); c.lineWidth = 7; c.strokeStyle = '#fff'; c.stroke(); }, // the toilet paper kind
  sonic(t) { [0, 1, 2].forEach(i => { c.beginPath(); c.arc(16 + i * 14, 0, 28 - i * 7 + Math.sin(t * 20 + i) * 2, Math.PI * .68, Math.PI * 1.32); c.lineWidth = 12; c.lineCap = 'round'; c.strokeStyle = OUT; c.stroke(); c.lineWidth = 6; c.strokeStyle = ['#ff9ad8', '#c9a8ff', '#8ff0ff'][i]; c.stroke(); }); },
  bone(t) { c.save(); c.rotate(-t * 10); limb(-18, 0, 18, 0, 0, 11, '#fff'); [[-20, -7], [-20, 7], [20, -7], [20, 7]].forEach(([x, y]) => ell(x, y, 9, 9, '#fff', 4.5)); line([[-18, 0], [18, 0]], 10, '#fff'); c.restore(); },
  zap(t) { burst(0, 0, 30 + Math.sin(t * 30) * 3, '#8ff0ff', 5, t * 9, 9); sparkle('bolt', 17, '#ffe14d'); },
  zgoo(t) { const q = Math.sin(t * 14) * 3; ell(0, 0, 25 + q, 24 - q, '#c05cff', 5.5); [[-8, -8, 7], [9, 4, 6], [-6, 10, 4]].forEach(([x, y, r]) => { ell(x, y, r, r, '#e6b3ff', 3.5); }); },
  cheese(t) { c.save(); c.rotate(-.25 + Math.sin(t * 9) * .3); svg('M-28 8L18 -22Q30 -14 28 8V20H-28Z', '#ffd23e', 5.5); line([[-26, 8], [27, 8]], 4); [[-10, 14, 4], [12, 14, 4.5], [12, -5, 5]].forEach(([x, y, r]) => ell(x, y, r, r * .8, '#e0a81f', 3)); c.restore(); },
  hoop(t) { const q = Math.abs(Math.sin(t * 7)) * 8; ell(0, 0, 16 + q, 26, null, 17); c.lineWidth = 8; c.strokeStyle = pickN(RAINBOW, Math.floor(t * 12)); c.stroke(); },
  meteor(t) { const f = Math.sin(t * 22) * 6; svg(`M-10 -24L${46 + f} -12L30 -2L${54 - f} 8L-10 24Z`, '#ff8a1f', 5.5); svg('M0 -14L30 -4L18 4L0 14Z', '#ffe14d', 0); c.save(); c.rotate(-t * 6); poly([[-22, -6], [-12, -22], [10, -20], [21, -2], [12, 19], [-12, 19]], '#a58a78', 5.5); ell(-4, -6, 6, 5, '#7d6455', 0); ell(7, 6, 4, 4, '#7d6455', 0); c.restore(); },
  stars(t) { star(0, 0, 31, '#ffe14d', 5.5, -t * 7); [-7, 7].forEach(x => ell(x, -3, 3.5, 5, OUT, 0)); curve(-6, 8, 0, 3, 6, 8, 3.5); },
  gear(t) { c.save(); c.rotate(-t * 7); for (let i = 0; i < 8; i++) at(0, 0, i * TAU / 8, 1, 1, () => box(-7, -31, 14, 16, 3, '#ffb52e', 5)); ell(0, 0, 23, 23, '#ffb52e', 5); ell(0, 0, 8, 8, '#3b3550', 4.5); c.restore(); },
  // attacks that roll along the ground
  wave(t) { const q = Math.sin(t * 12) * 3; c.save(); c.scale(-1, 1); c.beginPath(); c.moveTo(-44, 26); c.bezierCurveTo(-40, -30 - q, 4, -44 - q, 26, -20); c.quadraticCurveTo(4, -22, 0, -4); c.quadraticCurveTo(18, 14, 52, 26); c.closePath(); paint('#31b8ff', 5.5); curve(-28, 12, -20, -16, 4, -24, 6, '#d6f6ff'); [[-10, -36], [12, -34], [28, -22]].forEach(([x, y], i) => ell(x, y - Math.abs(q), 7, 6, '#fff', 3.5)); c.restore(); },
  shock(t) { const q = Math.sin(t * 25) * 4; svg(`M-38 26L-30 ${-8 + q}L-18 8L-6 ${-34 - q}L8 2L22 ${-20 + q}L42 26Z`, '#ffe14d', 5.5); svg('M-20 24L-6 -8L6 14L18 4L26 24Z', '#ff8a1f', 0); }
});
