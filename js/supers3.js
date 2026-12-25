// Super moves for the heroes in heroes3.js. Same idea as supers2.js.
// grab(e, t, home): called while the move plays, for supers that toss the grump about.
const chug = (x, y, w, h) => { for (let i = 0; i < 3; i++) { const q = (T * 3 + i / 3) % 1; c.save(); c.globalAlpha *= 1 - q; ell(x - q * w, y - q * h, 9 + q * 13, 8 + q * 11, '#fff', 4); c.restore(); } };
const lassoAt = (x, y, rx, ry, a) => { [[13, OUT], [6, '#ffe0a0']].forEach(([w, q]) => { c.beginPath(); c.ellipse(x, y, rx, ry, a, 0, TAU); c.lineWidth = w; c.strokeStyle = q; c.stroke(); }); };
const football = (x, y, r, a) => at(x, y, a, r / 40, r / 40, () => { ell(0, 0, 40, 40, '#fff', 6); const pent = (x, y, s, o) => { const p = []; for (let i = 0; i < 5; i++) { const q = o + i * TAU / 5; p.push([x + Math.cos(q) * s, y + Math.sin(q) * s]); } poly(p, '#3b3550', 0); }; pent(0, 0, 14, -Math.PI / 2); c.save(); c.beginPath(); c.arc(0, 0, 37, 0, TAU); c.clip(); for (let i = 0; i < 5; i++) { const q = -Math.PI / 2 + i * TAU / 5; line([[Math.cos(q) * 14, Math.sin(q) * 14], [Math.cos(q) * 28, Math.sin(q) * 28]], 3.5); pent(Math.cos(q) * 36, Math.sin(q) * 36, 13, q + Math.PI); } c.restore(); });
function raceCar(x, y, d, col, rider) {
  at(x, y, 0, d, 1, () => {
    chug(-128, -26, 70, 16); box(-126, -78, 16, 46, 4, col, 5.5); box(-138, -88, 40, 13, 5, '#ffe14d', 5); c.save(); c.translate(-8, -34); rider(); c.restore();
    svg('M-122 -22C-122 -52 -84 -56 -52 -54L-38 -42H22L40 -52C80 -50 124 -40 140 -18L138 -10H-120Z', col, 6); svg('M34 -50Q30 -68 18 -72L26 -46Z', '#a8ecff', 4.5); line([[-104, -24], [118, -24]], 7, '#fff'); ell(66, -34, 15, 13, '#fff', 4.5); line([[62, -38], [67, -41], [67, -28]], 4.5); ell(132, -22, 6, 7, '#fff6a8', 4);
    [-82, 84].forEach(q => { ell(q, -20, 27, 27, '#3b3550', 6); ell(q, -20, 13, 13, '#ffd23e', 4.5); const a = T * 30; line([[q + Math.cos(a) * 11, -20 + Math.sin(a) * 11], [q - Math.cos(a) * 11, -20 - Math.sin(a) * 11]], 4); });
  });
}
function mammoth(x, y, lift, rider) { // lift: 0 to 1, front feet in the air
  at(x, y, 0, 1, 1, () => {
    const s = Math.sin(T * 10) * 6, b = '#a8653a', d = '#7f4726'; c.translate(-70, 0); c.rotate(-lift * .42); c.translate(70, 0); curve(-96, -120, -128, -96, -118 + s, -62, 13); curve(-96, -120, -128, -96, -118 + s, -62, 6, b);
    [[-44, d], [44, d], [-74, b], [16, b]].forEach(([q, k], i) => { box(q - 17, -62 - (i % 2 ? lift * 8 : 0), 36, 62, 11, k, 5.5); [-9, 1, 11].forEach(j => ell(q + j, -5 - (i % 2 ? lift * 8 : 0), 4.5, 5, '#fff3d6', 0)); });
    c.save(); c.translate(-26, -146); rider(); c.restore(); svg('M-104 -60C-118 -140 -70 -168 -10 -164C40 -166 66 -140 62 -72L50 -52L38 -66L24 -46L8 -62L-8 -44L-26 -62L-44 -44L-60 -62L-80 -46Z', b, 6);
    const r = Math.sin(T * 7) * 8 - lift * 60; curve(112, -98, 148, -60, 138 + lift * 20, -24 + r, 35); curve(112, -98, 148, -60, 138 + lift * 20, -24 + r, 25, b); ell(84, -122, 46, 48, b, 6); svg('M44 -154C52 -196 104 -202 122 -158Q104 -168 96 -152Q84 -168 74 -150Q60 -164 44 -154Z', d, 5.5); ell(50, -118, 20, 30, d, 5.5); [[92, -124], [114, -122]].forEach(([q, w]) => { ell(q, w, 8, 10, '#fff', 4); ell(q + 2, w, 4, 6, OUT, 0); }); [[82, -84], [106, -84]].forEach(([q, w]) => { curve(q, w, q + 24, w + 38, q + 60, w + 8, 18); curve(q, w, q + 24, w + 38, q + 60, w + 8, 9, '#fff3d6'); });
  });
}
function chopper(x, y, open, len) { // open: 0 to 1, how wide the claw is
  const s = Math.abs(Math.sin(T * 50)); line([[x, y + 34], [x, y + len]], 10); line([[x, y + 34], [x, y + len]], 4, '#c9d3ea');
  at(x, y + len, 0, 1, 1, () => { [-1, 1].forEach(d => { [[14, OUT], [6, '#ffd23e']].forEach(([w, q]) => { c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(d * (54 + open * 26), 2, d * (46 + open * 34), 42); c.lineTo(d * (24 + open * 40), 62); c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.strokeStyle = q; c.stroke(); }); }); ell(0, 0, 13, 12, '#ff8a1f', 5); });
  at(x, y, Math.sin(T * 5) * .04, 1, 1, () => { svg('M-52 -12L-122 -22V-6L-50 10Z', '#2f6fe0', 5.5); poly([[-128, -44], [-110, -44], [-106, -6], [-124, -2]], '#ffd23e', 5); ell(-117, -26, 5 + s * 17, 5 + (1 - s) * 17, '#e8f0ff', 4); line([[-30, 46], [44, 46]], 11); line([[-30, 46], [44, 46]], 5, '#c9d3ea'); [-14, 28].forEach(q => line([[q, 28], [q, 46]], 5)); ell(6, 2, 66, 35, '#2f86ff', 6); c.save(); c.beginPath(); c.ellipse(6, 2, 63, 32, 0, 0, TAU); c.clip(); box(-70, 6, 160, 9, 0, '#fff', 0); c.restore(); svg('M26 -30C62 -28 72 -8 70 4H28Z', '#a8ecff', 5); star(-14, 0, 14, '#ffd23e', 4.5); line([[4, -34], [4, -48]], 8); ell(4, -50, 100 * (.35 + .65 * s), 6, '#e8f0ff', 4.5); ell(6, 38, 9, 7, Math.floor(T * 8) % 2 ? '#ff3b4e' : '#4fa0ff', 4); });
}
const amp = (x, k, s) => at(x, 0, 0, k * s, k * s, () => { const b = 1 + .16 * Math.abs(Math.sin(T * 14)); box(-44, -190, 88, 190, 12, '#3b3550', 6.5); box(-36, -182, 72, 174, 8, '#5a5078', 0); [[-138, 27], [-56, 33]].forEach(([y, r]) => { ell(0, y, r * b, r * b, '#ffd23e', 5.5); ell(0, y, r * .66 * b, r * .66 * b, '#3b3550', 4.5); ell(0, y, r * .26, r * .26, '#ff5fb4', 0); }); });

Object.assign(SUPERS, {
  tamer: {
    dur: 3.1, shout: 'Come on, friends! Charge!', ev: [ev(.1, () => Snd.play('horn')), ev(.7, () => { Snd.play('zoom'); const a = friends().slice(); a.sort(() => Math.random() - .5); F.herd = [0, 1, 2, 3, 4, 5, 6].map(i => a[i % a.length]); const b = a.filter(i => GRUMPS[i].boss); F.chief = b.length ? pick(b) : a[0]; }), ...[0, 1, 2, 3, 4, 5].map(i => ev(1.05 + i * .17, () => { dmg(1.6, { big: i % 3 === 2, word: false, snd: i % 2 ? 'boing' : undefined }); F.shake = 7; })), ev(2.5, boom(7, 'KABOOM!'))],
    draw(h, e, g, t, half, H) {
      H(t < .7 || t > 2.7 ? 'win' : 'power', h.x, 0, { eye: t > 2.5 ? 'happy' : 'yell' }); if (t < .7) for (let i = 0; i < 3; i++) { const q = (t * 3 + i / 3) % 1; c.save(); c.globalAlpha = 1 - q; c.beginPath(); c.arc(h.x + 90, -150, 20 + q * 80, -.9, .7); c.lineWidth = 9; c.strokeStyle = '#fff'; c.stroke(); c.restore(); } if (!F.herd) return;
      F.herd.forEach((id, i) => { const k = (t - .72 - i * .15) / .75; if (k <= 0 || k >= 1) return; const q = GRUMPS[id], z = 104 / Math.max(150, -q.top), x = lerp(-half - 60, half + 80, k), y = -Math.abs(Math.sin(k * 14 + i)) * 26 - (i % 3) * 5; ell(x, 0, 40, 8, 'rgba(26,15,51,.25)', 0); at(x, y, .16 + Math.sin(k * 28) * .1, -z, z, () => GRUMPSNAP(id)); chug(x - 44, -10, 40, 14); });
      const k = clamp((t - 2.15) / .35, 0, 1), b = clamp((t - 2.6) / .4, 0, 1); if (k > 0 && b < 1) { const q = GRUMPS[F.chief], z = 215 / Math.max(180, -q.top), y = lerp(-1000, g.top * .62, k * k) * (1 - b) - Math.sin(b * Math.PI) * 160; at(lerp(e.x, -half - 120, b * b), y, -b * 5, -z, z, () => { c.translate(0, q.cy); if (b) c.rotate(b); c.translate(0, -q.cy); q.draw('happy', T, 0); }); }
    }
  },
  cowboy: {
    dur: 3, shout: 'Yee haw! Gotcha!', ev: [ev(.15, () => Snd.play('swish')), ev(.45, () => Snd.play('swish')), ev(.9, () => { dmg(2, { word: false, big: true, snd: 'boing' }); }), ...[1.5, 1.95].map(t => ev(t, () => { big(4, false, { snd: 'boom' })(); F.shake = 13; spray('puff', F.e.x, -6, 9, 240, { col: '#fff', g: 0, s: 15 }); })), ev(2.5, boom(7, 'YEE HAW!'))],
    grab(e, t, home) { if (t > 2.5 && t < 2.7) e.rot = 0; if (t < 1.05 || t > 2.5) return; const n = t < 1.5 ? 0 : t < 1.95 ? 1 : 2, a = [1.05, 1.5, 1.95][n], k = (t - a) / [.45, .45, .55][n], s = Math.sin(k * Math.PI); e.y = -s * [110, 120, 170][n]; e.x = home + [-34, 22, 0][n] * s; e.rot = [-1, 1, -1][n] * (n === 2 ? k * TAU : s * .5); },
    draw(h, e, g, t, half, H) {
      const hx = h.x + 62, hy = t < 1 ? -150 : -110 - Math.abs(Math.sin((t - 1) * 7)) * 40; if (t < .75) { const a = t * 20; lassoAt(hx + Math.cos(a) * 14, -232 + Math.sin(a) * 5, 64, 17, Math.sin(a) * .1); line([[hx, hy], [hx + Math.cos(a) * 14 - 40, -226]], 10); line([[hx, hy], [hx + Math.cos(a) * 14 - 40, -226]], 4.5, '#ffe0a0'); }
      else { const k = clamp((t - .75) / .17, 0, 1), gone = t > 2.55, x = lerp(hx, e.x, k), y = lerp(-232, g.cy + e.y, k) - Math.sin(k * Math.PI) * 30; if (!gone) { curve(hx, hy, (hx + x) / 2, (hy + y) / 2 - 24, x - g.rad * .7, y, 11); curve(hx, hy, (hx + x) / 2, (hy + y) / 2 - 24, x - g.rad * .7, y, 5, '#ffe0a0'); lassoAt(x, y, Math.max(40, g.rad * .92 * k + 20), 19, e.rot); } }
      H(t > 2.55 ? 'win' : t < .8 ? 'power' : 'hit', h.x, 0, { t: Math.sin(t * 7) > 0 ? .3 : .02, noweapon: true, eye: t > 2.5 ? 'happy' : 'yell' });
    }
  },
  soccer: {
    dur: 2.9, shout: 'He shoots! He scores!', ev: [ev(.55, () => { Snd.play('boing'); F.shake = 6; }), ev(1, () => Snd.play('zoom')), ev(1.22, () => { big(5, 'POW!')(); F.shake = 12; }), ev(1.66, () => Snd.play('boing')), ev(1.86, () => { big(4.5, false)(); F.shake = 12; }), ev(2.4, boom(7, 'GOAL!'))],
    draw(h, e, g, t, half, H) {
      const bx = h.x + 104, r = 46; let x = bx, y = -r, k; if (t < .55) y = lerp(-700, -r, (t / .55) * (t / .55)); else if (t < 1.02) y = -r - Math.abs(Math.sin((t - .55) * 8)) * 34 * (1.02 - t) * 2; else if (t < 1.22) { k = (t - 1.02) / .2; x = lerp(bx, e.x - 40, k); y = lerp(-r, g.cy, k); } else if (t < 1.66) { k = (t - 1.22) / .44; x = lerp(e.x - 40, h.x + 24, k); y = lerp(g.cy, -196, k) - Math.sin(k * Math.PI) * 90; } else if (t < 1.86) { k = (t - 1.66) / .2; x = lerp(h.x + 24, e.x - 30, k); y = lerp(-196, g.cy - 20, k); } else if (t < 2.4) { k = (t - 1.86) / .54; x = lerp(e.x - 30, e.x, k); y = lerp(g.cy - 20, g.top, k) - Math.sin(k * Math.PI) * 330; } else { k = clamp((t - 2.4) / .5, 0, 1); x = lerp(e.x, half + 140, k); y = lerp(g.top, -40, k) - Math.sin(k * Math.PI) * 120; }
      if ((t > 1.02 && t < 1.22) || (t > 1.66 && t < 1.86)) trail(x - 130, t < 1.3 ? -40 : -180, x - 20, y, 9); football(x, y, t > 1.86 && t < 2.4 ? r * (1 + .5 * Math.sin((t - 1.86) / .54 * Math.PI / 2)) : t >= 2.4 ? r * 1.5 : r, t * 9);
      if (t < .98) H('idle', h.x, 0, { eye: 'fierce' }); else if (t < 1.35) H('hit', h.x + 20, 0, { t: t < 1.02 ? .02 : .3 }); else if (t < 2) H('jump', h.x, -Math.sin(clamp((t - 1.35) / .6, 0, 1) * Math.PI) * 60, { eye: 'yell' }); else H('win', h.x, 0, { eye: 'happy' });
      if (t > 2.4) [-1, 1].forEach(d => { const q = popIn((t - 2.4) / .2); line([[e.x + d * 118, 0], [e.x + d * 118, -236 * q]], 14); line([[e.x + d * 118, 0], [e.x + d * 118, -236 * q]], 7, '#fff'); if (d > 0) { line([[e.x - 118, -236 * q], [e.x + 118, -236 * q]], 14); line([[e.x - 118, -236 * q], [e.x + 118, -236 * q]], 7, '#fff'); } });
    }
  },
  racer: {
    dur: 3, shout: 'Three, two, one, vroom!', ev: [ev(.1, () => Snd.play('vroom')), ev(.62, () => Snd.play('zoom')), ev(.86, () => { big(4.5, 'BEEP BEEP!', { snd: 'boom' })(); F.shake = 14; }), ev(1.3, () => Snd.play('vroom')), ev(1.56, () => { big(4.5, false, { snd: 'boom' })(); F.shake = 14; }), ev(1.95, () => Snd.play('vroom')), ev(2.4, boom(7, 'CRASH!'))],
    grab(e, t, home) { [[.86, 1], [1.56, -1]].forEach(([a, d]) => { const k = (t - a) / .4; if (k > 0 && k < 1) { e.y = -Math.sin(k * Math.PI) * 90; e.rot = d * k * TAU; } else if (k >= 1 && k < 1.3) e.rot = 0; }); if (t > 1.27 && t < 1.5 || t > 2) e.y = lerp(e.y, 0, .3); },
    draw(h, e, g, t, half, H) {
      const far = half + 200, ride = (x, y, d, r = 0) => at(x, y, r, 1, 1, () => raceCar(0, 0, d, F.col, () => drawHero(F.id, { ...heroPose(F.id, 'idle', 0, 0, T), ax: 34, ay: -72 }, F.col, T, { eye: 'fierce', noweapon: true })));
      if (t < .58) return ride(h.x + 10 - t * 26, Math.sin(t * 70) * 2, 1); let k = (t - .58) / .52; if (k < 1) { trail(-far, -40, lerp(h.x, far, k) - 120, -40, 9); return ride(lerp(h.x, far, k), 0, 1); }
      k = (t - 1.22) / .6; if (k > 0 && k < 1) { trail(far, -40, lerp(far, -far, k) + 120, -40, 9); return ride(lerp(far, -far, k), 0, -1); } // back the other way
      k = (t - 1.92) / .48; if (k > 0 && k < 1) return ride(lerp(-far, e.x, k), lerp(0, g.top * .72, k) - Math.sin(k * Math.PI) * 170, 1, lerp(-.5, .5, k)); // and over the ramp
      k = clamp((t - 2.4) / .5, 0, 1); if (t > 2.4) { if (k < 1) ride(lerp(e.x, far, k), lerp(g.top * .72, 0, k) - Math.sin(k * Math.PI) * 90, 1, .3 * (1 - k)); H('win', h.x, lerp(-500, 0, k * k), { eye: 'happy' }); }
    }
  },
  caveman: {
    dur: 3.1, shout: 'Unga bunga! Mammoth!', ev: [ev(.15, () => Snd.play('trumpet')), ...[1.15, 1.6, 2.05].map((t, i) => ev(t, () => { big(4, i === 1 ? 'STOMP!' : false, { snd: 'boom' })(); F.shake = 17; P('ring', F.e.x - 30, -8, { s: 200, col: '#ffd9a0', life: .4 }); })), ev(2.5, boom(6, 'UNGA!'))],
    draw(h, e, g, t, half, H) {
      const near = Math.min(h.x + 40, e.x - g.rad - 80), out = ease((t - 2.7) / .4), x = lerp(-half - 180, near, ease(t / .85)) - out * (half + 260), st = [.92, 1.37, 1.82, 2.27].reduce((a, s) => t > s && t < s + .24 ? Math.sin((t - s) / .24 * Math.PI) : a, 0), last = t > 2.27 && t < 2.6 ? 1 : 0;
      mammoth(x + st * 34, t < .85 || out ? -Math.abs(Math.sin(t * 11)) * 12 : 0, st, () => at(0, 8, 0, .78, .78, () => drawHero(F.id, heroPose(F.id, last ? 'hit' : 'power', .3, 1, T), F.col, T, { eye: t > 2.5 ? 'happy' : 'yell' })));
      if (out > .5) H('jump', h.x, -(1 - out) * 160, { eye: 'happy' });
    }
  },
  drago: {
    dur: 2.9, shout: 'Rainbow fire!', ev: [ev(.25, () => Snd.play('roar')), ...[0, 1, 2, 3, 4, 5].map(i => ev(.95 + i * .2, () => { dmg(1.7, { big: i % 2 === 1, word: false, col: RAINBOW[i], snd: 'splash' }); F.shake = 6; })), ev(2.3, boom(6.5, 'ROAR!'))],
    draw(h, e, g, t, half, H) {
      const up = ease(t / .7) * (1 - ease((t - 2.4) / .45)), y = -46 * up + Math.sin(t * 9) * 7 * up, mx = h.x + 48, my = y - 132, k = clamp((t - .75) / .25, 0, 1), o = clamp((2.35 - t) * 5, 0, 1);
      if (up > .05) [-1, 1].forEach(d => at(h.x - 14, y - 92, d * .12 + Math.sin(t * 16) * .5 * d, up * (d > 0 ? .8 : 1) * 1.25, up * 1.25 * (d > 0 ? -.75 : 1), () => { svg('M0 6C-20 -40 -56 -74 -112 -78C-98 -58 -106 -38 -118 -22C-92 -26 -80 -14 -76 4C-58 -8 -44 -4 -34 10C-22 0 -10 2 0 14Z', wearOf(F.id).trim || ALT[F.col] || '#ffd23e', 5.5); curve(-4, 2, -40, -44, -100, -68, 4); curve(-4, 6, -34, -16, -72, -2, 4); }));
      if (k > 0 && o > 0) { c.save(); c.globalAlpha = o; for (let i = 0; i < 26; i++) { const q = (i / 26 + t * 2.2) % 1; if (q > k) continue; const s = (10 + q * 46) * (1 + .15 * Math.sin(i * 7)), w = Math.sin(i * 2.4 + t * 6) * q * 46, x = lerp(mx, e.x + 10, q), yy = lerp(my, g.cy, q) + w; ell(x, yy, s + 4, s * .86 + 4, OUT, 0); } for (let i = 0; i < 26; i++) { const q = (i / 26 + t * 2.2) % 1; if (q > k) continue; const s = (10 + q * 46) * (1 + .15 * Math.sin(i * 7)), w = Math.sin(i * 2.4 + t * 6) * q * 46; ell(lerp(mx, e.x + 10, q), lerp(my, g.cy, q) + w, s, s * .86, RAINBOW[i % 7], 0); } for (let i = 0; i < 12; i++) { const q = (i / 12 + t * 2.6) % 1; if (q < k) ell(lerp(mx, e.x, q), lerp(my, g.cy, q), 6 + q * 22, 5 + q * 18, '#fff6c8', 0); } c.restore(); }
      H(t < .75 ? 'power' : t > 2.35 ? 'win' : 'idle', h.x, y, { eye: t > 2.35 ? 'happy' : 'fierce', mouth: t > .7 && t < 2.35 ? 'yell' : undefined });
    }
  },
  rocker: {
    dur: 3.1, shout: 'Let\'s rock!', ev: [ev(.3, () => { Snd.play('boom'); F.shake = 10; }), ev(.5, () => { Snd.play('boom'); F.shake = 10; }), ev(.75, () => Snd.play('rock')), ...[0, 1, 2, 3, 4, 5].map(i => ev(1.05 + i * .22, () => { dmg(1.7, { big: i % 2 === 1, word: false, type: 'note' }); F.shake = 7; })), ev(2.5, () => { boom(6.5, 'ROCK ON!')(); Snd.play('rock'); })],
    grab(e, t) { if (t > .9 && t < 2.45) { const q = t * 14; e.y = -Math.abs(Math.sin(q)) * 36; e.rot = Math.sin(q) * .3; } }, // can't help dancing
    draw(h, e, g, t, half, H) {
      const out = ease((t - 2.75) / .3), a = popIn((t - .15) / .25) * (1 - out), b = popIn((t - .35) / .25) * (1 - out), s = L.port ? .72 : .9; if (a > .02) amp(h.x - 62, a, s); if (b > .02) amp(h.x + 82, b, s * .84);
      H(t < .8 || t > 2.5 ? 'win' : 'idle', h.x + 6, t > .8 && t < 2.5 ? -Math.abs(Math.sin(t * 14)) * 20 : 0, { eye: t > 2.4 ? 'happy' : 'yell', rot: t > .8 && t < 2.5 ? Math.sin(t * 14) * .12 : 0 });
      if (t > .95 && t < 2.6) { for (let i = 0; i < 3; i++) { const q = (t * 2.4 + i / 3) % 1; c.save(); c.globalAlpha = 1 - q; c.beginPath(); c.arc(h.x + 100, -92, 24 + q * 190, -.62, .55); c.lineWidth = 13; c.strokeStyle = RAINBOW[(i * 2 + Math.floor(t * 2)) % 7]; c.stroke(); c.restore(); } for (let i = 0; i < 7; i++) { const q = (i / 7 + t * 1.4) % 1; at(lerp(h.x + 80, e.x + 10, q), -100 - Math.sin(q * Math.PI) * 60 + Math.sin(q * 16 + i) * 24, Math.sin(t * 9 + i) * .3, 1, 1, () => sparkle('note', 24, RAINBOW[i])); } }
    }
  },
  police: {
    dur: 3.2, shout: 'Send the helicopter!', ev: [ev(.05, () => Snd.play('siren')), ev(.95, () => { dmg(2, { big: true, word: false, snd: 'clang' }); }), ev(1.62, () => { big(5, false, { snd: 'boom' })(); F.shake = 15; }), ev(2.45, boom(9, 'KER PLOP!'))],
    grab(e, t) { const k = t < 1.62 ? t > 1 ? t < 1.45 ? ease((t - 1) / .45) * 90 : 90 * (1 - Math.pow((t - 1.45) / .17, 2)) : 0 : t > 1.8 && t < 2.45 ? t < 2.25 ? ease((t - 1.8) / .45) * 150 : 150 * (1 - Math.pow((t - 2.25) / .2, 2)) : 0; e.y = -Math.max(0, k); if (k > 1) e.rot = Math.sin(t * 18) * .14; },
    draw(h, e, g, t, half, H) {
      const x = lerp(-half - 160, e.x, ease(t / .75)) + ease((t - 2.55) / .55) * (half + 220), y = Math.max(L.top + 74, g.top - 230) + Math.sin(t * 6) * 6, shut = (t > .95 && t < 1.45) || (t > 1.8 && t < 2.25), reach = g.top + 6, up = shut ? e.y : 0, len = Math.max(50, lerp(60, reach - y, clamp((t - .7) / .25, 0, 1) * (1 - clamp((t - 2.45) / .3, 0, 1))) + up); chopper(x, y, shut ? 0 : 1, len);
      H(t > 2.45 ? 'win' : 'power', h.x, 0, { eye: t > 2.4 ? 'happy' : 'yell' });
    }
  },
  mega: {
    dur: 3.2, shout: 'Mega! Hero! Power!', ev: [ev(.1, () => Snd.play('charge')), ...[0, 1, 2, 3, 4].map(i => ev(.85 + i * .2, () => { dmg(2.2, { big: i % 2 === 0, word: false, type: 'bolt', snd: 'laser' }); F.shake = 12; if (i % 2 === 0) Snd.play('thunder'); })), ev(1.95, () => Snd.play('zoom')), ev(2.2, () => { big(5, false, { snd: 'boom' })(); F.shake = 20; }), ev(2.55, boom(8, 'MEGA BONK!'))],
    draw(h, e, g, t, half, H) {
      const up = ease(t / .6) * (1 - ease((t - 2.65) / .45)), y = -72 * up + Math.sin(t * 7) * 6 * up; if (up > .05) { c.save(); c.globalAlpha = .55 * up; burst(h.x + 4, y - 88, 118 + Math.sin(t * 24) * 9, '#fff6a8', 0, t * 2, 15); c.globalAlpha = .8 * up; for (let i = 0; i < 8; i++) { const a = t * 5 + i * TAU / 8; star(h.x + 4 + Math.cos(a) * 108, y - 88 + Math.sin(a) * 100, 11, RAINBOW[i % 7], 4, a * 2); } c.restore(); }
      for (let i = 0; i < 5; i++) { const q = t - .83 - i * .2; if (q > 0 && q < .17) { const x = e.x + [-30, 36, 0, -44, 26][i], top = L.top - 40, p = [[x + 40, top]]; for (let j = 1; j < 6; j++) p.push([x + (j % 2 ? -34 : 30) * (1 - j / 6), lerp(top, g.cy, j / 5)]); line(p, 34); line(p, 22, '#ffe14d'); line(p, 9, '#fff'); burst(x, g.cy, 54, '#fff6a8', 5, t * 9); } }
      const k = clamp((t - 2) / .18, 0, 1), o = clamp((2.75 - t) * 6, 0, 1); if (k > 0 && o > 0) { const x1 = h.x + 74, y1 = y - 92, x2 = lerp(x1, e.x + 10, k), y2 = lerp(y1, g.cy, k), w = o * (1 + .12 * Math.sin(t * 60)); line([[x1, y1], [x2, y2]], 96 * w); RAINBOW.slice(0, 6).forEach((q, i) => line([[x1, y1 + (i - 2.5) * 14 * w], [x2, y2 + (i - 2.5) * 14 * w]], 15 * w, q)); line([[x1, y1], [x2, y2]], 18 * w, '#fff'); burst(x2, y2, 78 * w, '#fff', 5.5, t * 8); }
      if (t > 1.95 && t < 2.7) at(h.x, y, 0, 1, 1, () => drawHero(F.id, { ...heroPose(F.id, 'idle', 0, 0, T), ax: 74, ay: -98, bx: 68, by: -84, u: .1, fx: 30, gx: -28 }, F.col, T, { eye: 'fierce', mouth: 'yell' })); else H(t > 2.65 ? 'win' : 'power', h.x, y, { eye: t > 2.6 ? 'happy' : 'yell' });
    }
  }
});
