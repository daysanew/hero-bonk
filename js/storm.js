// The grump cloud: it slips away after every fight, until the very last one. Then every friend made along the way piles on top of it.
function drawCloud(x, y, z, t, mode = 'grump') { if (z > .02) at(x, y, Math.sin(t * 3) * .05, z, z, () => GRUMPS[CLOUD].draw(mode, t, 0, { dry: true })); }

function startPile() {
  const who = save.wins.map((n, i) => n && i !== CLOUD ? i : -1).filter(i => i >= 0), rows = []; if (!who.length) who.push(0); for (let left = who.length, w = 9; left > 0; w = Math.max(2, w - 1)) { rows.push(Math.min(w, left)); left -= w; }
  const step = 35, cx = L.shift + F.push + (L.port ? 24 : 40), spots = []; rows.forEach((n, r) => { for (let j = 0; j < n; j++) spots.push({ x: (j - (n - 1) / 2) * 41 + (r % 2 ? 4 : -4), y: -r * step, r }); });
  F.phase = 'pile'; F.zoom = 1; F.sun = 0; F.slow = 0; F.loons = []; F.pals = []; F.pile = { st: 0, t: 0, cx, who, spots, high: -(rows.length - 1) * step - 44, out: [], next: 0, down: 0, y: 0, sq: 0, size: 1, puff: 0 }; Snd.song('none'); F.h.st = 'win'; F.h.y = 0; F.h.vy = 0; F.h.spin = 0; F.h.inv = 0;
}
function pileTap() { const p = F.pile; if (!p) return; if (p.st === 2) { p.next = 0; p.hurry = (p.hurry || 0) + 1; Snd.play('pop'); } }
const toPile = (n, say) => { const p = F.pile; p.st = n; p.t = 0; if (say) Snd.say(say); };
function updPile(dt) {
  const { h, e } = F, p = F.pile; p.t += dt; h.t += dt; p.sq = lerp(p.sq, 0, kd(dt, 9)); if (p.st < 3 || p.st > 4) h.x += (homeH() - h.x) * kd(dt, 3);
  if (p.st > 0) F.zoom = lerp(F.zoom, Math.min(1, -L.top / (232 - p.high)), kd(dt, 2.2)); // step back so the whole heap fits, with the hero on top
  const half = VW / L.S / 2 / F.zoom;
  if (p.st === 0) { // woozy
    p.x = e.x; p.mode = 'dizzy'; p.rot = Math.sin(p.t * 7) * .1; if (p.t > 1.5) { toPile(1, 'Oh no! The grump cloud is running away!'); word('UH OH!', e.x - 20, Math.max(L.top + 90, -250), 32); Snd.play('whistle'); }
  } else if (p.st === 1) { // up, up and nearly away
    const k = ease(p.t / 2.2); p.mode = 'hurt'; p.x = lerp(e.x, p.cx, k) + Math.sin(p.t * 6) * 14 * k; p.y = -k * Math.min(110, -L.top - 200) + Math.sin(p.t * 8) * 5; p.rot = Math.sin(p.t * 9) * .06; if (p.t > 2.6) { toPile(2, 'Come on, friends! Get that cloud!'); Snd.play('siren'); Snd.song('final'); }
  } else if (p.st === 2) { // here they come!
    p.next -= dt; p.x = lerp(p.x, p.cx, kd(dt, 4)); p.y = lerp(p.y, p.down ? 0 : -70, kd(dt, p.down ? 7 : 1)); p.rot = Math.sin(p.t * 14) * .05; const n = p.out.length;
    if (n < p.who.length && p.next <= 0) { p.next = Math.max(.13, .34 - n * .009); const s = p.spots[n], side = n % 2 ? 1 : -1; p.out.push({ i: p.who[n], s, t: 0, side, x0: p.cx + side * (half + 90), sq: 0, land: false }); if (n % 4 === 0) Snd.play('jump'); }
    if (p.down === p.who.length && p.out.every(q => q.t > .7)) { toPile(3, 'Now you, hero! Jump!'); h.st = 'jump'; h.t = 0; p.hx = h.x; Snd.play('jump'); }
  } else if (p.st === 3) { // and the hero goes on top
    const k = clamp((p.t - .5) / .75, 0, 1); h.x = lerp(p.hx, p.cx, k); h.y = lerp(0, p.high + 14, k) - Math.sin(k * Math.PI) * 120; h.spin = k > .1 && k < .95 ? 1 - k : 0; if (k >= 1) { toPile(4); h.st = 'win'; h.spin = 0; F.shake = 26; p.sq = .5; Snd.play('boom'); word('KABOOM!', p.cx, Math.max(L.top + 100, p.high - 90), 46); P('ring', p.cx, -30, { s: 300, col: '#ffd23e', life: .6 }); spray('star', p.cx, -60, 24, 520); if (navigator.vibrate) navigator.vibrate(80); }
  } else if (p.st === 4) { // pfffffffft
    const k = clamp((p.t - .6) / 2.8, 0, 1); p.size = 1 - ease(k); F.sun = ease((p.t - 1.4) / 2.2); if (p.t > .6 && k < 1) { p.puff -= dt; F.shake = Math.max(F.shake, 5); if (p.puff < 0) { p.puff = .05; for (let i = 0; i < 2; i++) { const d = pick([-1, 1]); P('puff', p.cx + d * rnd(60, 180), -rnd(10, 120), { vx: d * rnd(80, 260), vy: -rnd(40, 200), g: -60, s: rnd(12, 26), life: rnd(.7, 1.3), col: pick(['#fff', '#e8e0ff', '#c9bcf0']) }); } } if (!p.toot || p.t > p.toot) { p.toot = p.t + .5; Snd.play('toot'); } }
    if (p.t > 1.6 && !p.said) { p.said = true; Snd.song('title'); Snd.say('Pfffft! The grump is all gone!'); }
    h.y = p.high * (1 - .3 * ease(k)) + 14; if (p.t > 3.9) { toPile(5); p.hx = h.x; p.hy = h.y; h.st = 'jump'; h.t = 0; Snd.play('win'); }
  } else { // a tiny happy cloud is all that is left
    const k = clamp(p.t / .8, 0, 1); if (k < 1) { h.y = lerp(p.hy, 0, k * k) - Math.sin(k * Math.PI) * 60; h.x = lerp(p.hx, homeH(), k); h.spin = 1 - k; } else { h.y = 0; h.spin = 0; if (h.st !== 'win') { h.st = 'win'; h.t = 0; } }
    if (!p.pop && p.t > .7) { p.pop = p.t; Snd.play('pop'); Snd.play('magic'); spray('heart', p.cx, p.high - 40, 14, 380, { col: '#ff5fb4' }); Snd.say('Look! A happy little cloud! Now everybody is friends!'); } p.conf = (p.conf || 0) - dt; if (p.conf < 0) { p.conf = .4; confetti(-half, half, -L.GY / L.S / F.zoom, 14); }
    if (F.phase === 'pile' && p.t > 2) { F.phase = 'win'; F.pt = 2.4; e.st = 'happy'; e.mode = 'happy'; }
  }
  for (const q of p.out) { q.t += dt; q.sq = lerp(q.sq, 0, kd(dt, 10)); if (!q.land && q.t > .55) { q.land = true; p.down++; q.sq = .4; p.sq = Math.min(.4, p.sq + .16); p.mode = 'hurt'; F.shake = Math.max(F.shake, 5); if (p.down % 2) Snd.play(p.down % 6 === 1 ? GRUMPS[q.i].vs : 'boing'); spray('puff', p.cx + q.s.x, q.s.y - 8, 4, 160, { col: '#d9cdf5', g: 0, s: 11 }); if (p.down === 1) word('OOF!', p.cx, Math.max(L.top + 90, -240), 34); } }
}
function drawPile() {
  const { h } = F, p = F.pile, n = p.who.length, full = p.down / n, sag = p.st >= 4 ? 1 - .3 * ease(1 - p.size) : 1; // sag: the heap sinks as the cloud under it goes flat
  if (p.size > .02) { const sx = (1 + .95 * full + p.sq * .4) * (.25 + .75 * p.size), sy = (1 - .48 * full - p.sq * .3) * p.size; ell(p.x, -1, 118 * sx * (1 + p.y / 300), 12, 'rgba(26,15,51,.28)', 0); at(p.x + (p.st > 2 ? Math.sin(T * 40) * 3 : 0), p.y, p.rot || 0, sx, sy, () => GRUMPS[CLOUD].draw(p.mode, T, p.st === 2 ? .5 + .5 * Math.sin(T * 13) : 0, { dry: true, flat: full })); }
  const one = q => { const g = GRUMPS[q.i], z = 74 / Math.max(150, -g.top), k = clamp(q.t / .55, 0, 1), party = p.st === 5, x1 = p.cx + q.s.x, y1 = q.s.y * sag, j = party ? Math.abs(Math.sin(T * 6 + q.i * 1.3)) * 13 : Math.sin(T * 5 + q.i) * 1.5, x = lerp(q.x0, x1, k), y = lerp(-40, y1, k) - Math.sin(k * Math.PI) * Math.min(190, -L.top * .5) - (k >= 1 ? j : 0); at(x, y, k < 1 ? q.side * (1 - k) * -5 : Math.sin(T * 4 + q.i) * .06, z * (1 + q.sq * .7) * (q.s.x > 0 ? 1 : -1), z * (1 - q.sq), () => GRUMPSNAP(q.i)); };
  p.out.filter(q => q.land).sort((a, b) => b.s.r - a.s.r).forEach(one); p.out.filter(q => !q.land).forEach(one);
  if (p.st === 2 || p.st === 3 || (p.st === 4 && p.t < .8)) { if (full > .4) [-1, 1].forEach(d => { const a = Math.sin(T * 15 + d) * 14, x = p.cx + d * 226, y = -76 + a; limb(p.cx + d * 190, -34, x, y, d * 14, 20, '#6a5a98'); ell(x, y, 17, 16, '#6a5a98', 5.5); }); } // help! let me out!
  if (p.st >= 3 && p.st < 5 || p.st === 5 && p.t < .8) { c.save(); c.translate(h.x, h.y); if (h.spin > 0) { c.translate(0, -80); c.rotate((1 - h.spin) * TAU); c.translate(0, 80); } drawHero(F.id, h.pose, F.col, T, { eye: 'happy' }); c.restore(); }
  if (p.pop) { const z = .4 * popIn((p.t - p.pop) / .4), y = Math.max((VH * (L.port ? .3 : .47) - L.GY) / L.S / F.zoom, p.high * .7 - 26) + Math.sin(T * 2.5) * 6; at(p.cx + Math.sin(T * 1.2) * 26, y, Math.sin(T * 2.5) * .08, z, z, () => GRUMPS[CLOUD].draw('happy', T, 0)); }
}
function drawPileHud() {
  const p = F.pile; if (p.st !== 2 || p.out.length >= p.who.length) return; const port = L.port, r = (port ? 74 : 60) * L.k, x = port ? VW / 2 : L.btns.hit.x, y = port ? VH - safe.b - 120 * L.k : L.btns.hit.y;
  button({ id: 'pile', x, y, r, pad: 1.5, down: pileTap }, '#ff5fb4', () => at(0, 0, 0, .62, .62, () => { [[-24, 14], [24, 14], [0, -18]].forEach(([a, b], i) => at(a, b, 0, .3, .3, () => { c.translate(0, 78); GRUMPS[[0, 2, 24][i]].draw('happy', T + i, 0); })); }), { pulse: true, glow: true }); if (p.t > 1) hand(x + 10, y - r * .6);
}
function drawSunny() { // blue sky fading in over the storm
  c.save(); c.setTransform(DPR, 0, 0, DPR, 0, 0); c.globalAlpha = F.sun; const u = L.u, G = L.GY; sky(VW, G, ['#2fa0ff', '#8fdcff', '#fff6d0']); rainbow(VW * .5, G - 6 * u, Math.min(VW * .6, G * .74), 15 * u); const x = VW * .82, y = safe.t + 122 * u, r = 30 * u; c.save(); c.globalAlpha *= .5; burst(x, y, r * 1.8, '#ffe14d', 0, T * .3, 12); c.restore(); ell(x, y, r, r, '#ffe14d', 0); [-7, 7].forEach(q => ell(x + q * u, y - 3 * u, 2.6 * u, 4 * u, '#b8621b', 0)); curve(x - 8 * u, y + 6 * u, x, y + 15 * u, x + 8 * u, y + 6 * u, 3 * u, '#b8621b');
  for (let i = 0; i < 4; i++) cloud(((i * 190 * u + T * 9) % (VW + 180 * u)) - 90 * u, safe.t + (80 + i % 2 * 60) * u, (.7 + i % 3 * .2) * u, '#fff'); const s = seeded(5); puffs(VW, G - 22 * u, u, s, '#e6f4ff', 52); const g = c.createLinearGradient(0, G, 0, VH); g.addColorStop(0, '#fff'); g.addColorStop(1, '#a8dcff'); c.fillStyle = g; c.fillRect(0, G - 2, VW, VH - G + 4); puffs(VW, G + 6 * u, u * .5, s, '#fff', 56); c.restore();
}
