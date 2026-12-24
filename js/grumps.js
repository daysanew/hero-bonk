// The Grumps: silly monsters in a bad mood. Bonk the grump out and they turn into friends.
// mode: grump | tell (about to attack) | hurt | dizzy | happy

function gface(x, y, s, mode, t, o = {}) { // looking left
  const gap = o.gap || 19, R = o.r || 14, ex = [-gap, gap];
  at(x, y, 0, s, s, () => {
    if (mode === 'happy') {
      ex.forEach(e => { ell(e, 0, R, R + 2, '#fff', 4.5); ell(e - 2, 1, R * .6, R * .7, OUT, 0); ell(e - 5, -4, R * .25, R * .3, '#fff', 0); });
      if (!o.nomouth) { ell(-gap - 16, 20, 9, 6, '#ff8fb8', 0); ell(gap + 14, 20, 9, 6, '#ff8fb8', 0); }
    } else if (mode === 'hurt') { line([[-gap - 9, -8], [-gap + 7, 0], [-gap - 9, 8]], 6); line([[gap + 9, -8], [gap - 7, 0], [gap + 9, 8]], 6); }
    else if (mode === 'dizzy') ex.forEach(e => { ell(e, 0, R, R + 1, '#fff', 4.5); spiral(e, 0, R - 3, t * 7, 3); });
    else {
      const big = mode === 'tell' ? 1.18 : 1;
      ex.forEach((e, i) => {
        ell(e, 0, R * big, (R + 1) * big, '#fff', 4.5); ell(e - 4, 3, 5, 6, OUT, 0); ell(e - 6, 1, 1.8, 2, '#fff', 0);
        const d = i ? 1 : -1; line([[e + d * (R + 3), -R * big - 5], [e - d * (R - 3), -R * big + 7]], 8, o.brow || OUT);
      });
    }
    if (!o.nomouth) gmouth(0, 28, mode, o.tooth !== false);
  });
}
function gmouth(x, y, mode, tooth) {
  if (mode === 'happy') { c.beginPath(); c.moveTo(x - 18, y - 6); c.quadraticCurveTo(x, y - 2, x + 18, y - 6); c.quadraticCurveTo(x + 14, y + 18, x, y + 18); c.quadraticCurveTo(x - 14, y + 18, x - 18, y - 6); c.closePath(); paint('#a3213f', 4.5); ell(x, y + 11, 8, 4.5, '#ff7d92', 0); if (tooth) box(x - 6, y - 5, 11, 7, 2, '#fff', 0); }
  else if (mode === 'tell') { ell(x, y + 6, 15, 13, '#a3213f', 4.5); if (tooth) { poly([[x - 9, y - 3], [x - 1, y - 5], [x - 5, y + 5]], '#fff', 3); poly([[x + 9, y - 3], [x + 1, y - 5], [x + 5, y + 5]], '#fff', 3); } }
  else if (mode === 'hurt' || mode === 'dizzy') { c.beginPath(); c.moveTo(x - 16, y + 4); c.bezierCurveTo(x - 8, y - 8, x - 4, y + 14, x + 3, y + 3); c.quadraticCurveTo(x + 9, y - 6, x + 16, y + 4); paint(null, 5); }
  else { curve(x - 16, y + 10, x, y - 10, x + 16, y + 10, 5.5); if (tooth) poly([[x + 4, y + 1], [x + 13, y + 6], [x + 7, y - 8]], '#fff', 3.5); }
}

const GRUMPS = [
  {
    name: 'GLOOP', say: 'Gloop the slime', col: '#6fe03a', rad: 62, cy: -62, top: -128, hp: 80, tell: 1.4, every: 2.5, shots: 1, shot: 'goo', vs: 'boing',
    draw(m, t, sw) {
      const w = Math.sin(t * 5) * 4, w2 = Math.cos(t * 5) * 4, g = m === 'tell' ? '#a8e02c' : '#6fe03a';
      c.beginPath(); c.moveTo(-72, -4); c.bezierCurveTo(-84 - w, -60, -56, -122 + w, 0, -124 + w); c.bezierCurveTo(56, -122 + w, 84 + w, -60, 72, -4);
      c.quadraticCurveTo(56, 8 + w2 * .5, 40, -2); c.quadraticCurveTo(20, 9 - w2 * .5, 0, -1); c.quadraticCurveTo(-22, 9 + w2 * .5, -42, -2); c.quadraticCurveTo(-60, 8, -72, -4); c.closePath(); paint(g, 6);
      c.beginPath(); c.moveTo(-62, -12); c.quadraticCurveTo(0, 6, 62, -12); c.quadraticCurveTo(70, -34, 66, -46); c.quadraticCurveTo(0, -16, -67, -46); c.quadraticCurveTo(-70, -30, -62, -12); c.closePath(); c.fillStyle = 'rgba(20,120,30,.22)'; c.fill();
      ell(-34, -100 + w, 15, 8, '#e4ffcf', 0, -.6); ell(-52, -80 + w, 5, 7, '#e4ffcf', 0, .3);
      [[34, -28, 7], [48, -48, 4], [-46, -24, 5]].forEach(([x, y, r]) => ell(x, y + w2, r, r, '#b6f78f', 0));
      curve(4, -122 + w, 8, -146 + w, 20 + w * 2, -150 + w, 7); ell(24 + w * 2, -152 + w, 11, 11, '#ff5fb4', 4.5);
      [[-1, -70], [1, 70]].forEach(([d, x]) => { const y = -44 - sw * 50; limb(x * .85, -40, x + d * 14 - sw * 16, y + (d > 0 ? 8 : 0), 20, 13, g); });
      gface(-8, -72 + w * .6, 1.08, m, t, { brow: '#1f7a2a' });
    }
  },
  {
    name: 'STINKY SOCK', say: 'Stinky Sock! Pee yew!', col: '#ff9ad0', rad: 58, cy: -92, top: -190, hp: 95, tell: 1.35, every: 2.3, shots: 1, shot: 'stink', vs: 'toot',
    draw(m, t, sw) {
      const w = Math.sin(t * 4) * 5, open = m === 'tell' ? 26 : m === 'happy' ? 16 : m === 'hurt' ? 12 : 5 + 3 * Math.sin(t * 5);
      if (m !== 'happy') [[-20, 0], [24, 1.4], [62, 2.6]].forEach(([x, q]) => { const y = -196 - ((t * 22 + q * 20) % 34); c.save(); c.globalAlpha *= clamp((230 + y) / 24, 0, 1); c.beginPath(); c.moveTo(x, y + 26); c.bezierCurveTo(x - 14, y + 14, x + 14, y + 6, x, y - 8); paint(null, 9); c.strokeStyle = '#9be04a'; c.lineWidth = 5; c.stroke(); c.restore(); });
      c.beginPath(); c.moveTo(-4, 0); c.lineTo(66, 0); c.bezierCurveTo(74, -60, 78 + w, -110, 66 + w, -146); c.bezierCurveTo(52 + w, -196, -6, -194, -40, -172 + w * .4); c.bezierCurveTo(-74, -160 + w * .4, -88, -140, -76, -122); c.quadraticCurveTo(-40, -112, -8, -112); c.bezierCurveTo(-2, -80, -8, -40, -4, 0); c.closePath(); paint('#fff3f8', 6);
      c.save(); c.clip();
      [['#ff5fb4', -30], ['#31c8ff', -58], ['#ffd23e', -86]].forEach(([col, y]) => { c.beginPath(); c.moveTo(-20, y); c.quadraticCurveTo(34, y + 12, 90, y - 4); c.lineWidth = 13; c.strokeStyle = col; c.stroke(); });
      ell(64 + w, -160, 34, 34, '#ff9ad0', 5); ell(-84, -138, 34, 28, '#ff9ad0', 5); c.restore();
      c.beginPath(); c.moveTo(-6, -108); c.quadraticCurveTo(-40, -110, -68, -112 + open * .4); c.quadraticCurveTo(-78, -88 + open, -46, -86 + open); c.quadraticCurveTo(-14, -82 + open * .6, 0, -84); c.closePath(); paint('#ff9ad0', 5.5);
      c.beginPath(); c.moveTo(-4, -108); c.lineTo(-68, -114); c.quadraticCurveTo(-44, -102 + open, -4, -92 + open * .4); c.closePath(); paint(m === 'grump' ? '#7d2247' : '#a3213f', 4.5);
      box(0, -10, 70, 14, 6, '#ffd23e', 5);
      at(38, -40, .2, 1, 1, () => { box(-14, -14, 28, 28, 5, '#8ad84f', 4.5); line([[-14, -6], [-20, -6]], 3); line([[14, 6], [20, 6]], 3); line([[4, -14], [4, -20]], 3); });
      gface(-10, -158 + w * .4, 1, m, t, { nomouth: true, gap: 20, r: 15, brow: '#7d2247' });
    }
  },
  {
    name: 'CRABBY', say: 'Crabby the crab', col: '#ff5a3c', rad: 72, cy: -62, top: -140, hp: 110, tell: 1.25, every: 2.2, shots: 2, shot: 'bubble', vs: 'boing',
    draw(m, t, sw) {
      const w = Math.sin(t * 6) * 3, col = m === 'tell' ? '#ff3a2a' : '#ff6a3c', snap = m === 'tell' ? .55 : .25 + .18 * Math.sin(t * 7);
      [-1, 1].forEach(d => [0, 1, 2].forEach(i => { const x = d * (34 + i * 13), q = Math.sin(t * 9 + i * 1.7) * 4; limb(d * 26, -30, x + d * 10 + q, -4, -26 * d, 8, shade(col, -.25)); }));
      const claw = (x, y, d, rot) => at(x, y, rot, d, 1, () => {
        at(0, 0, -snap, 1, 1, () => { c.beginPath(); c.moveTo(-10, 12); c.bezierCurveTo(-40, 4, -40, -44, -2, -48); c.quadraticCurveTo(-14, -28, 0, -14); c.closePath(); paint(col, 5.5); });
        at(0, 0, snap, 1, 1, () => { c.beginPath(); c.moveTo(-6, 14); c.bezierCurveTo(36, 12, 40, -34, 8, -46); c.quadraticCurveTo(14, -26, -2, -12); c.closePath(); paint(col, 5.5); });
      });
      const up = m === 'happy' ? 44 + Math.sin(t * 10) * 8 : sw * 40;
      limb(56, -52, 88, -74 - up, -20, 13, col); claw(92, -84 - up, 1, .3);
      [-20, 18].forEach(x => limb(x, -80, x - 2, -112 + w, 0, 9, col));
      ell(0, -52 + w * .4, 72, 44, col, 6); ell(0, -30, 46, 16, '#ffc48a', 0); ell(-34, -78 + w * .4, 16, 7, '#ffb39a', 0, -.4); [[40, -66, 6], [52, -52, 4], [28, -76, 4]].forEach(([x, y, r]) => ell(x, y, r, r, '#ffb39a', 0));
      if (m === 'hurt') [-20, 20].forEach(x => ell(x, -120 + w, 16, 16, '#fff', 4.5)); gface(0, -120 + w, 1, m, t, { nomouth: true, gap: 20, r: 16, brow: '#8a1c1c' }); gmouth(-6, -54, m, true);
      if (m === 'happy') { ell(-44, -56, 9, 6, '#ff9fc0', 0); ell(34, -56, 9, 6, '#ff9fc0', 0); }
      limb(-56, -50, -88 - sw * 14, -60 - up * .8, 20, 13, col); claw(-92 - sw * 14, -70 - up * .8, -1, -.3 - sw * .8);
    }
  },
  {
    name: 'CLANK', say: 'Clank the robot', col: '#38c6e8', rad: 66, cy: -92, top: -196, hp: 125, tell: 1.2, every: 2.1, shots: 2, shot: 'glove', vs: 'clang',
    draw(m, t, sw) {
      const w = Math.sin(t * 7) * 2, hot = m === 'tell';
      box(-56, -34, 112, 34, 17, '#5a5f80', 6); [-36, -12, 12, 36].forEach(x => { ell(x, -17, 9, 9, '#c9d3ea', 4); line([[x, -17], [x + Math.cos(-t * 6) * 6, -17 + Math.sin(-t * 6) * 6]], 3); });
      const glove = (x, y, d) => { ell(x, y, 21, 19, '#ff3b4e', 5.5); ell(x - d * 6, y - 15, 9, 8, '#ff3b4e', 4.5); ell(x - 7, y - 8, 6, 4, '#ffb0b8', 0); };
      const spring = (x1, y1, x2, y2) => { const n = 9, p = []; for (let i = 0; i <= n; i++) { const k = i / n, o = i % 2 ? 8 : -8; p.push([lerp(x1, x2, k), lerp(y1, y2, k) + (i && i < n ? o : 0)]); } line(p, 10); line(p, 4.5, '#ffd23e'); };
      const up = m === 'happy' ? -60 + Math.sin(t * 10) * 10 : 0;
      spring(50, -84, 86, -76 + up); glove(90, -76 + up, 1);
      box(-50, -118 + w, 100, 86, 16, '#38c6e8', 6); box(-50, -118 + w, 100, 18, 9, '#8fe8ff', 0); box(-32, -88 + w, 64, 38, 8, '#24508a', 4.5);
      ['#ff3b4e', '#ffd23e', '#3bd65c'].forEach((q, i) => ell(-18 + i * 18, -77 + w, 6, 6, Math.floor(t * 4) % 3 === i ? '#fff' : q, 3));
      box(-24, -64 + w, 48, 7, 3, '#8fe8ff', 0);
      box(-14, -130 + w, 28, 16, 4, '#5a5f80', 5);
      box(-54, -196 + w, 108, 70, 20, hot ? '#ff8a3c' : '#ffd23e', 6); [[-60, 1], [52, 1]].forEach(([x]) => box(x, -172 + w, 9, 24, 4, '#ff3b4e', 4.5));
      box(-42, -186 + w, 84, 50, 14, '#1d2f5c', 5);
      line([[0, -196 + w], [0, -214 + w]], 6); ell(0, -220 + w, 10, 10, hot ? (Math.sin(t * 9) > 0 ? '#ff3b4e' : '#ffb0b8') : '#3bd65c', 5);
      const col = m === 'happy' ? '#7dffa0' : hot ? '#ff6a5c' : '#7de8ff', y = -166 + w; // screen face
      if (m === 'dizzy') [-18, 18].forEach(x => spiral(x, y, 11, t * 7, 4, col));
      else if (m === 'hurt') { line([[-26, y - 8], [-12, y], [-26, y + 8]], 5, col); line([[26, y - 8], [12, y], [26, y + 8]], 5, col); }
      else if (m === 'happy') { curve(-27, y + 4, -18, y - 14, -9, y + 4, 6, col); curve(9, y + 4, 18, y - 14, 27, y + 4, 6, col); }
      else { [-18, 18].forEach(x => box(x - 8, y - 4, 15, 14, 3, col, 0)); line([[-29, y - 14], [-10, y - 6]], 6, col); line([[29, y - 14], [10, y - 6]], 6, col); }
      if (m === 'happy') curve(-13, y + 12, 0, y + 28, 13, y + 12, 5, col); else line([[-14, y + 22], [-7, y + 16], [0, y + 22], [7, y + 16], [14, y + 22]], 4, col);
      spring(-50, -84, -78 - sw * 46, -80 + up); glove(-84 - sw * 46, -80 + up, -1);
    }
  },
  {
    name: 'BIG YETI', say: 'Big Yeti', col: '#bfe6ff', rad: 74, cy: -100, top: -206, hp: 140, tell: 1.15, every: 2, shots: 2, shot: 'snow', vs: 'roar',
    draw(m, t, sw) {
      const w = Math.sin(t * 4) * 4, fur = '#f2faff';
      [-1, 1].forEach(d => at(d * 46, -168 + w, d * .5, d, 1, () => { c.beginPath(); c.moveTo(-12, 4); c.quadraticCurveTo(4, -30, 34, -34); c.quadraticCurveTo(30, -4, 10, 14); c.closePath(); paint('#ffb52e', 5); }));
      [-34, 34].forEach(x => { ell(x, -10, 32, 15, '#5bb8f5', 6); [-16, 0, 16].forEach(q => ell(x + q - 4, -5, 5, 5, '#d8f1ff', 3)); });
      const up = m === 'happy' ? 124 + Math.sin(t * 9) * 12 : sw * 124;
      const arm = (d) => { limb(d * 64, -108, d * 94, -52 - up, 14 * d, 32, fur); ell(d * 97, -46 - up * 1.04, 20, 18, '#5bb8f5', 5.5); };
      arm(1);
      c.beginPath(); const N = 26; // shaggy outline
      for (let i = 0; i <= N; i++) { const a = -Math.PI / 2 + i / N * TAU, j = i % 2 ? 1 : 1.1, rx = 72 * j * (1 + .1 * Math.sin(a)), ry = 96 * j; const x = Math.cos(a) * rx, y = -102 + Math.sin(a) * ry + (Math.sin(a) < 0 ? w : 0); i ? c.quadraticCurveTo(x * 1.03, y + 3, x, y) : c.moveTo(x, y); }
      c.closePath(); paint(fur, 6);
      [[-40, -44], [-14, -34], [16, -36], [42, -48]].forEach(([x, y]) => line([[x - 7, y - 7], [x, y], [x + 7, y - 7]], 4.5, '#b3d9f2'));
      ell(-8, -142 + w, 54, 42, '#7fd0ff', 5); ell(-36, -166 + w, 14, 7, '#d8f1ff', 0, -.5);
      gface(-10, -150 + w, 1.05, m, t, { brow: '#1f5fa8' });
      [[-22, -192, .1], [4, -200, -.1], [26, -190, -.3]].forEach(([x, y, r]) => at(x, y + w, r, 1, 1, () => { c.beginPath(); c.moveTo(-14, 14); c.quadraticCurveTo(-8, -14, 8, -20); c.quadraticCurveTo(6, 0, 16, 14); paint(fur, 5); }));
      arm(-1);
    }
  },
  {
    name: 'DRAGON', say: 'The big dragon!', col: '#a259ff', rad: 84, cy: -104, top: -226, hp: 185, tell: 1.1, every: 1.8, shots: 3, shot: 'fire', vs: 'roar', boss: true,
    draw(m, t, sw) {
      const w = Math.sin(t * 4) * 4, flap = Math.sin(t * 6) * .22, col = '#a259ff', dk = '#7a35d6', open = m === 'tell' ? 24 : m === 'happy' ? 14 : m === 'grump' ? 3 : 9;
      const wing = (x, y, s, rot) => at(x, y, rot + flap, s, s, () => { c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(20, -88, 96, -104); c.quadraticCurveTo(84, -76, 100, -56); c.quadraticCurveTo(76, -52, 76, -26); c.quadraticCurveTo(52, -32, 44, -6); c.quadraticCurveTo(22, -10, 0, 0); c.closePath(); paint('#ff9a3c', 5.5); curve(4, -8, 34, -70, 90, -98, 4); curve(6, -6, 44, -44, 74, -30, 4); });
      wing(34, -120 + w, .92, .1);
      c.beginPath(); c.moveTo(20, -56); c.quadraticCurveTo(78, -14, 106, -44 + w); c.quadraticCurveTo(118, -66, 112, -84 + w * 1.5); c.quadraticCurveTo(136, -40, 116, -14); c.quadraticCurveTo(80, 10, 10, -2); c.closePath(); paint(col, 6);
      poly([[98, -72 + w * 1.5], [116, -110 + w * 1.5], [130, -70 + w * 1.5]], '#ffd23e', 5);
      [[-30, 1], [36, 1]].forEach(([x]) => { ell(x, -12, 30, 16, dk, 6); [-16, -4, 8].forEach(q => poly([[x + q - 10, -2], [x + q - 2, -14], [x + q + 2, -1]], '#fff', 3)); });
      c.beginPath(); c.moveTo(-54, -34); c.bezierCurveTo(-66, -96, -46, -140, -26, -168 + w); c.lineTo(34, -168 + w); c.bezierCurveTo(52, -128, 82, -86, 62, -30); c.quadraticCurveTo(4, 0, -54, -34); c.closePath(); paint(col, 6);
      c.beginPath(); c.moveTo(-46, -34); c.bezierCurveTo(-58, -88, -42, -122, -30, -142); c.quadraticCurveTo(4, -110, 14, -70); c.quadraticCurveTo(18, -34, 2, -18); c.quadraticCurveTo(-26, -18, -46, -34); c.closePath(); paint('#ffe07a', 4.5);
      [-112, -88, -64, -42].forEach((y, i) => curve(-44 + (i === 0 ? 8 : -4), y, -16, y + 10, 4 + i * 3, y, 4, '#e8b23c'));
      [[46, -150], [62, -118], [70, -86]].forEach(([x, y]) => poly([[x - 12, y - 12], [x + 20, y - 8], [x - 2, y + 16]], '#ffd23e', 5));
      at(0, w, 0, 1, 1, () => { // head
        [[4, -224, .1], [34, -218, .45]].forEach(([x, y, r]) => at(x, y, r, 1, 1, () => { c.beginPath(); c.moveTo(-10, 20); c.quadraticCurveTo(-4, -16, 14, -30); c.quadraticCurveTo(20, 0, 12, 22); c.closePath(); paint('#ffe9b0', 5); }));
        c.beginPath(); c.moveTo(-16, -150); c.lineTo(-88, -156 + open); c.quadraticCurveTo(-104, -140 + open, -84, -132 + open); c.quadraticCurveTo(-40, -122 + open * .5, -10, -140); c.closePath(); paint(dk, 5.5);
        if (open > 5) { c.beginPath(); c.moveTo(-88, -162); c.lineTo(-84, -150 + open); c.quadraticCurveTo(-40, -144 + open * .7, -8, -150); c.closePath(); paint('#a3213f', 4.5); if (m === 'tell') ell(-58, -150 + open * .4, 14 + 3 * Math.sin(t * 20), 9, '#ffb52e', 0); }
        c.beginPath(); c.moveTo(46, -160); c.bezierCurveTo(60, -226, -8, -232, -28, -204); c.quadraticCurveTo(-60, -204, -88, -194); c.quadraticCurveTo(-112, -184, -100, -160); c.quadraticCurveTo(-50, -148, 10, -148); c.quadraticCurveTo(36, -146, 46, -160); c.closePath(); paint(col, 6);
        [[-86, -182], [-72, -186]].forEach(([x, y]) => ell(x, y, 4, 5, OUT, 0)); [-88, -70, -52].forEach(x => poly([[x - 6, -160], [x + 6, -158], [x, -146]], '#fff', 3.5));
        gface(-8, -198, .98, m, t, { nomouth: true, gap: 19, r: 15, brow: '#4a1a8f' }); ell(30, -178, 9, 6, '#ff8fd0', 0);
      });
      const up = m === 'happy' ? 6 + Math.sin(t * 9) * 12 : sw * 6, out = m === 'happy' ? 24 : sw * 26;
      limb(-40, -96, -78 - out, -88 - up, 20, 16, col); ell(-80 - out, -88 - up, 14, 13, dk, 5);
      wing(48, -112 + w, 1.12, .45);
    }
  }
];

// What they throw. Drawn at 0,0; about 26 in radius.
const SHOTS = {
  goo(t) { ell(0, 0, 25 + Math.sin(t * 14) * 3, 24 - Math.sin(t * 14) * 3, '#6fe03a', 5.5); ell(-8, -9, 7, 5, '#e4ffcf', 0, -.5); ell(10, 8, 4, 4, '#b6f78f', 0); },
  stink(t) { [[-13, 4, 15], [12, 6, 16], [0, -9, 18]].forEach(([x, y, r]) => ell(x, y, r, r, '#a9d84a', 5.5)); [[-13, 4, 14], [12, 6, 15], [0, -9, 17]].forEach(([x, y, r]) => ell(x, y, r, r, '#b6e34e', 0)); [-8, 8].forEach(x => ell(x, -4, 3, 4.5, OUT, 0)); curve(-7, 9, 0, 3, 7, 9, 3.5); },
  bubble(t) { ell(0, 0, 25, 25, 'rgba(150,235,255,.75)', 5); ell(-8, -9, 7, 5, '#fff', 0, -.6); ell(9, 9, 4, 4, '#ff9fe0', 0); },
  glove(t) { ell(3, 0, 26, 22, '#ff3b4e', 5.5); ell(-2, -16, 11, 9, '#ff3b4e', 5); box(20, -14, 14, 28, 5, '#fff', 5); ell(-9, -5, 6, 4, '#ffb0b8', 0); at(38, 0, 0, 1, 1, () => poly([[0, -8], [18 + Math.sin(t * 30) * 7, 0], [0, 8]], '#ffb52e', 4)); },
  snow(t) { ell(0, 0, 25, 25, '#fff', 5.5); c.save(); c.rotate(-t * 7); ell(9, 8, 9, 6, '#cfe9fb', 0); ell(-9, -6, 6, 5, '#cfe9fb', 0); c.restore(); },
  fire(t) { const f = Math.sin(t * 24) * 6; c.beginPath(); c.moveTo(-26, 0); c.bezierCurveTo(-26, -30, 10, -30, 46 + f, -8); c.quadraticCurveTo(34, 0, 48 - f, 10); c.bezierCurveTo(10, 32, -26, 28, -26, 0); c.closePath(); paint('#ff6a2a', 5.5); ell(-3, 0, 17, 14, '#ffb52e', 0); ell(-8, 0, 9, 8, '#fff2a8', 0); }
};
