// How the grumps attack. Each grump has its own list of moves (FIGHTS, at the end of grumps3.js); bosses get extra ones when they are half beaten.
// Two rules hold for every move at every level: the shield beats it, and so does a jump.
//
// Dashes come for the hero:   lunge (a leap), boo (see-through), hops (boing, boing, boing), roll, spin, dig (under the ground), swoop (drops out of the sky), zip (now you see me...), beam (a big ray)
// Volleys send things over:   shoot, skip (bounces along), lob (high in the air), rain (falls on the hero), mini (a parade of babies), boomer (comes back!), giant (one huge one)
// And the rest:               wave and stomp and quake (rolling along the ground), dance (just being silly: free bonks!)
const DASH = { lunge: { D: .62, snd: 'zoom' }, boo: { D: .85, snd: 'boo' }, hops: { D: 1.05, snd: 'boing' }, roll: { D: .9, snd: 'zoom' }, spin: { D: .95, snd: 'zoom' }, dig: { D: 1.25, snd: 'dig' }, swoop: { D: 1.3, snd: 'whistle' }, zip: { D: 1, snd: 'pop' }, beam: { D: 1.1, snd: 'charge' } }; // D: seconds. It lands at 80% of that
const VOLLEY = { shoot: { gap: .85 }, skip: { gap: .95, v: .9 }, lob: { gap: 1, less: 1, T: 1.15 }, rain: { gap: .85, T: 1.05 }, mini: { gap: .8, v: .85 }, boomer: { gap: .9, one: true, wait: 1.1 }, giant: { gap: .9, one: true, v: .72, wait: .6, wind: .55 } }; // gap: rest between shots. v: how fast. T: seconds in the air. wind: a moment to blow it up
const slowK = () => Math.max(F.V.floor, 1 + .2 * Math.max(F.ease, save.ez[F.lvl]) - .04 * F.lv); // eases off after a knockdown, speeds up after a perfect win
const dashTime = () => DASH[F.e.kind].D * F.V.lunge * slowK();

function nextMove() {
  const { g, V } = F, taught = save.tut >= 4, list = F.half && g.rage.length ? [...g.rage, ...g.moves] : g.moves, n = F.nAtk++;
  if (save.tut === 1) return 'shoot'; if (save.tut === 3 && F.i > 0) return 'lunge'; if (!taught) return n % 2 ? 'lunge' : 'shoot';
  let m = V.mix ? pick(list) : pickN(list, n - (F.halfN || 0)); if (m === 'dance' && F.last === 'dance') m = list[0]; return F.last = m;
}
function updEnemy(dt) {
  const { h, e, g, V } = F, taught = save.tut >= 4, home = homeE(); e.t += dt; e.vx *= Math.exp(-dt * 7); e.x += e.vx * dt; e.x = Math.min(e.x, homeE() + 70); e.rot = lerp(e.rot, 0, kd(dt, 8)); e.beam = 0; e.mark = 0;
  if (e.st !== 'dash') { e.sink = lerp(e.sink || 0, 0, kd(dt, 12)); e.turn = 0; e.flip = 1; e.pop = lerp(e.pop === undefined ? 1 : e.pop, 1, kd(dt, 14)); }
  if (e.st === 'idle') {
    e.x += (home - e.x) * kd(dt, 3); e.y = lerp(e.y, 0, kd(dt, 12)); e.sw = lerp(e.sw, 0, kd(dt, 8)); e.mode = 'grump';
    const wait = save.tut === 0 || h.st === 'super' || h.st === 'down' || h.st === 'hurt' || (save.tut === 2 && h.meter >= 100) || F.shots.some(s => !s.mine && (s.arc || s.boom || s.big)); if (!wait) e.next -= dt; // slow ones land first, so two things never arrive together
    if (e.next <= 0) {
      e.kind = nextMove(); e.t = 0; e.boo = false; if (e.kind === 'dance') { e.st = 'dance'; Snd.play('giggle'); word(pick(['NYAH!', 'LA LA!', 'HA HA!']), e.x - g.rad - 34, Math.max(L.top + 90, g.top - 6), 20); return; }
      e.st = 'tell'; e.faked = false; e.warn = g.tell * V.tell * slowK() * (e.chain ? .75 : 1); Snd.play('uhoh');
    }
  } else if (e.st === 'dance') { // no attack at all, just a wiggle
    e.mode = 'happy'; e.y = -Math.abs(Math.sin(e.t * 9)) * 26; e.rot = Math.sin(e.t * 9) * .16; e.x += (home - e.x) * kd(dt, 6); if (e.t > 1.7) { e.y = 0; rest(); }
  } else if (e.st === 'tell') {
    e.mode = 'tell'; e.x += (home + 34 - e.x) * kd(dt, 6); e.sw = lerp(e.sw, 1, kd(dt, 5));
    if (e.t > e.warn && taught && !e.faked && Math.random() < V.fake) { e.st = 'fake'; e.t = 0; Snd.play('giggle'); }
    else if (e.t > e.warn) { e.t = 0; e.n = 0; e.due = 0; e.judged = false; e.missed = false; e.x0 = e.x; if (DASH[e.kind]) { e.st = 'dash'; e.boo = e.kind === 'boo'; Snd.play(DASH[e.kind].snd); } else if (VOLLEY[e.kind]) { e.st = 'volley'; if (e.kind === 'giant') { e.due = VOLLEY.giant.wind * V.lunge * slowK(); Snd.play('charge'); } } else { e.st = e.kind; if (e.kind !== 'wave') Snd.play('jump'); } }
  } else if (e.st === 'fake') { // just kidding! a hop and a giggle, then the real one
    e.mode = 'happy'; e.sw = lerp(e.sw, 0, kd(dt, 14)); const k = clamp(e.t / .42, 0, 1); e.x += (home - e.x) * kd(dt, 6); e.y = -Math.sin(k * Math.PI) * 34; if (k >= 1) { e.y = 0; e.st = 'tell'; e.t = 0; e.faked = true; e.warn = Math.max(.3, e.warn * .8); Snd.play('uhoh'); }
  } else if (e.st === 'volley') volley(dt);
  else if (e.st === 'dash') dash(dt);
  else if (e.st === 'wave') {
    e.mode = 'tell'; e.sw = lerp(e.sw, e.t < .18 ? 1 : -.4, kd(dt, 16)); if (!e.n && e.t > .18) { e.n = 1; e.sq = .25; F.shake = 5; Snd.play('splash'); roller('wave', -255); } if (e.t > .18 + .9 * V.every) rest(true);
  } else if (e.st === 'stomp' || e.st === 'quake') { // up... and THUD (a quake does it twice)
    const D = .55 * V.lunge * slowK(), full = e.st === 'quake' ? 2 : 1, each = D + .3 * slowK(), t = e.t - e.n * each, k = clamp(t / D, 0, 1); e.mode = 'tell'; if (e.n < full && t > 0) { e.y = -Math.sin(k * Math.PI) * 130; if (k >= 1) { e.n++; e.y = 0; e.sq = .42; F.shake = 14; Snd.play('boom'); spray('puff', e.x, -6, 10, 260, { col: '#fff', g: 0, s: 15 }); roller('shock', -330); } } else e.y = 0; if (e.t > full * each + .6 * V.every) rest(true);
  } else if (e.st === 'dizzy') { e.mode = 'dizzy'; e.sw = lerp(e.sw, 0, kd(dt, 8)); e.x += (home - e.x) * kd(dt, 5); e.y = lerp(e.y, 0, kd(dt, 9)); e.rot = Math.sin(e.t * 6) * .09; if (e.t > V.dizzy) rest(); }
  else if (e.st === 'stun') { e.mode = 'hurt'; e.x += (home - e.x) * kd(dt, 9); e.y = lerp(e.y, 0, kd(dt, 12)); if (h.st !== 'super') rest(); else if (SUPERS[F.id].grab) SUPERS[F.id].grab(e, h.t, home, g); } // grab: some super moves toss the grump about
}
const roller = (kind, v) => F.shots.push({ kind, x: F.e.x - F.g.rad - 24, y: -24, vx: v * F.V.speed / slowK(), t: 0, last: true });

function dash(dt) {
  const { h, e, g } = F, D = dashTime(), k = clamp(e.t / D, 0, 1), near = homeH() + g.rad + 26, q = clamp(k / .8, 0, 1), past = clamp((k - .8) / .2, 0, 1), sky = -L.top + 320; e.mode = 'tell';
  if (e.kind === 'lunge' || e.kind === 'boo') { e.x = lerp(e.x0, near, e.boo ? ease(k) : k); e.y = -Math.sin(k * Math.PI) * 74; e.rot = -k * .22; }
  else if (e.kind === 'hops') { const n = Math.floor(q * 3 - .001); e.x = lerp(e.x0, near, k); e.y = q < 1 ? -Math.abs(Math.sin(q * 3 * Math.PI)) * 66 : 0; e.rot = Math.sin(q * 3 * Math.PI) * -.12; if (n > e.n) { e.n = n; e.sq = .26; Snd.play('boing'); } }
  else if (e.kind === 'roll') { e.x = lerp(e.x0, near, k); e.y = -Math.abs(Math.sin(k * 14)) * 7; e.turn = -k * TAU * 2; }
  else if (e.kind === 'spin') { e.x = lerp(e.x0, near, ease(k)); e.y = -12; e.flip = Math.cos(e.t * 34); if (Math.random() < .5) P('puff', e.x + rnd(-g.rad, g.rad), -rnd(20), { vx: rnd(-90, 90), vy: -60, s: 9, col: '#fff', life: .4 }); }
  else if (e.kind === 'dig') { // down the hole, along under the grass, and up!
    e.sink = k < .2 ? k / .2 : k < .68 ? 1 : 1 - clamp((k - .68) / .12, 0, 1); e.x = lerp(e.x0, near, ease((k - .2) / .48)); e.y = -Math.sin(past * Math.PI) * 46; if (e.sink > .1 && Math.random() < .6) P('puff', e.x + rnd(-40, 40), -4, { vx: rnd(-60, 60), vy: rnd(-150, -50), g: 500, s: rnd(5, 10), col: '#a8744a', life: .5 }); if (k > .68 && !e.n) { e.n = 1; Snd.play('pop'); }
  } else if (e.kind === 'swoop') { // way up out of sight; the shadow shows where it will land
    e.y = k < .25 ? -sky * ease(k / .25) : k < .6 ? -sky : -sky * (1 - Math.pow((k - .6) / .2, 2)) * (k < .8 ? 1 : 0); e.x = lerp(e.x0, near - 18, ease((k - .2) / .4)); e.mark = k < .8 ? clamp((k - .15) / .55, 0, 1) : 0; if (k > .6 && !e.n) { e.n = 1; Snd.play('zoom'); } if (k >= .8 && e.n === 1) { e.n = 2; e.sq = .45; F.shake = 16; Snd.play('boom'); spray('puff', e.x, -6, 12, 280, { col: '#fff', g: 0, s: 16 }); } }
  else if (e.kind === 'zip') { // poof! ...poof!
    const was = e.pop; e.pop = k < .14 ? 1 - k / .14 : k < .46 ? 0 : popIn((k - .46) / .16); e.x = k < .3 ? e.x0 : near + 6 - q * 6; e.y = -Math.sin(past * Math.PI) * 30; if (k >= .14 && !e.n) { e.n = 1; spray('puff', e.x0, g.cy, 12, 220, { col: '#e8dcff', g: 0, s: 18 }); } if (k >= .46 && e.n === 1) { e.n = 2; Snd.play('pop'); spray('puff', near, g.cy, 12, 220, { col: '#e8dcff', g: 0, s: 18 }); } if (was === undefined) e.pop = 1; }
  else if (e.kind === 'beam') { e.x += (homeE() + 30 - e.x) * kd(dt, 8); e.sw = lerp(e.sw, 1, kd(dt, 8)); e.beam = k; if (k >= .8) { F.shake = Math.max(F.shake, 6); if (!e.n) { e.n = 1; Snd.play('laser'); Snd.play('boom'); } } }
  if (save.tut === 3 && F.i > 0 && k > .45 && h.y > -4 && h.st !== 'shield') { F.lesson = 'jump'; F.lt = 0; F.asked = 0; Snd.say('Jump! Press the green button!'); return; }
  if (k >= .8 && !e.judged) { // here it comes: shield, jump, or ouch
    e.judged = true; if (h.st === 'shield') { blocked(); if (e.kind === 'beam') e.back = .3; knock('BOING!', 'boing'); dmg(7, { big: true, word: false, snd: 'clang' }); return; } if (h.y < -28 || h.st === 'jump' || h.st === 'dive' || h.grace > 0) e.missed = true; else hurtHero();
  }
  if (k >= 1) { if (e.missed) { e.missed = false; knock('OOPS!', 'boing'); } else rest(true); }
}
function volley(dt) {
  const { h, e, g, V } = F, v = VOLLEY[e.kind], many = Math.max(1, Math.min(V.more ? 5 : 4, g.shots + V.more + (F.half && F.i > 1 ? 1 : 0) - (F.ease > 1 ? 1 : 0))), n = v.one ? 1 : Math.max(1, many - (v.less || 0)), sp = V.speed / slowK(); e.mode = 'tell'; e.x += (homeE() + 14 - e.x) * kd(dt, 3);
  if (e.n < n && e.t > e.due) {
    e.n++; e.due = e.t + v.gap * V.gap * slowK() * (V.mix && save.tut >= 4 ? pick([.65, 1, 1.3]) : 1); e.sw = -.3; e.sq = .18; const s = { x: e.x - g.rad - 14, y: -64, vx: -285 * (v.v || 1) * sp, t: 0, last: e.n === n };
    if (v.T) Object.assign(s, { arc: e.kind, T: v.T * (.4 + .6 / sp), x0: s.x, y0: g.cy - 20, tx: h.x + 6 }); else if (e.kind === 'boomer') s.boom = 1; else if (e.kind === 'giant') s.big = true; else if (e.kind === 'mini') { s.kind = 'mini'; s.y = 0; } else if (e.kind === 'skip') s.skip = true;
    F.shots.push(s); Snd.play(g.shot === 'stink' ? 'toot' : e.kind === 'mini' ? 'giggle' : 'shoot');
  }
  e.sw = lerp(e.sw, 1, kd(dt, 6)); if (e.n >= n && e.t > e.due + (.5 + (v.wait || 0)) * V.every) rest(true);
}
function rest(more) { // 'more': an attack just ended, so a harder grump may go straight into another
  const e = F.e, V = F.V; e.st = 'idle'; e.t = 0; e.boo = false; if (e.chick) { e.chick = false; Snd.play('pop'); spray('puff', e.x, F.g.cy, 14, 300, { col: '#e8c9ff', g: 0, s: 20 }); } if (more && save.tut >= 4 && e.chain < V.chain[1] && Math.random() < V.chain[0]) { e.chain++; e.next = .25; return; }
  e.chain = 0; e.next = F.g.every * V.every * slowK() * rnd(.85, 1.15);
}
const blocked = () => { const h = F.h; h.blocked = true; h.t = Math.min(h.t, .3); h.wear = F.V.timed ? 0 : Math.max(0, h.wear - .8); };
function knock(w, snd) { const e = F.e; e.st = 'dizzy'; e.t = 0; Snd.play(snd); word(w, e.x, F.g.top * .8 + e.y, 32); }

/* --- things in the air --- */
const open_ = h => h.y > -20 && h.vy >= 0 && h.buf !== 'jump' && h.grace <= 0 && h.st !== 'super' && h.inv <= 0; // nothing is keeping the hero safe right now
function bat(s) { // the shield sends it right back
  const h = F.h; blocked(); s.mine = true; s.arc = s.boom = null; s.x = h.x + 44; s.y = s.kind === 'mini' ? -30 : -64; s.vx = 760; Snd.play('clang'); spray('star', s.x, s.y, 8, 300); P('ring', s.x, s.y, { s: 80, col: '#8ff0ff', life: .3 }); if (save.tut === 1) { save.tut = 2; store(); }
}
function yay(s) { s.cheer = true; const h = F.h; if (h.y < -20) { word('YAY!', h.x, h.y - 190, 26); h.meter = Math.min(100, h.meter + 8); } }
function updShots(dt) {
  const { h, e, g } = F, ouch = s => { s.dead = true; hurtHero(); spray('drop', s.x, s.y, 9, 260, { col: g.col }); };
  for (const s of F.shots) {
    s.t += dt;
    if (s.mine) { s.x += s.vx * dt; if (s.x > e.x - g.rad * .5) { s.dead = true; dmg(s.big ? 9 : 5, { big: true, type: 'drop', col: g.col }); if ((s.last || s.big) && F.phase === 'fight' && e.st !== 'stun') { e.st = 'dizzy'; e.t = 0; } } continue; }
    if (s.arc) { // coming down on the hero: only the landing counts
      const k = clamp(s.t / s.T, 0, 1); if (k < .75) s.tx = lerp(s.tx, h.x + 6, kd(dt, 5)); s.x = s.arc === 'lob' ? lerp(s.x0, s.tx, k) : s.tx; s.y = s.arc === 'lob' ? lerp(s.y0, -44, k) - Math.sin(k * Math.PI) * Math.min(200, -L.top - 150) : lerp(L.top - 60, -44, k * k);
      if (k >= 1) { if (h.st === 'shield') bat(s); else if (open_(h)) ouch(s); else { s.dead = true; Snd.play('splash'); spray('drop', s.x, -8, 9, 240, { col: g.col }); yay(s); } } continue;
    }
    s.x += s.vx * dt;
    if (s.boom === 2) { // on its way home
      s.y = lerp(s.y, s.low ? -64 : -205, kd(dt, 6)); if (s.x > e.x - g.rad * .5) { s.dead = true; dmg(5, { big: true, word: false }); if (F.phase === 'fight' && e.st !== 'stun') knock('OOPS!', 'boing'); continue; } if (!s.low) continue;
    } else if (s.t < .35) s.x = Math.max(s.x, h.x + 43); // launched right in his face: hold it a moment so there is always time to react
    if (s.skip) s.y = -40 - Math.abs(Math.sin((s.x - h.x) / 105 * Math.PI)) * 88; else if (!s.kind && !s.boom) s.y = (s.big ? -72 : -64) + Math.sin(s.t * 7) * 5;
    if (save.tut === 1 && s.x < h.x + 118 && h.st !== 'shield' && h.y > -20) { F.lesson = 'shield'; F.lt = 0; F.asked = 0; h.st = 'idle'; h.t = 0; held = {}; Snd.say('Press the blue shield!'); return; }
    if (s.x < h.x + 42 && s.x > h.x - 34) { if (h.st === 'shield') bat(s); else if (open_(h)) ouch(s); }
    if (!s.mine && !s.cheer && s.boom !== 2 && s.x < h.x - 60) yay(s);
    if (s.boom === 1 && s.x < h.x - 100) { s.boom = 2; s.low = F.V.mix; s.vx = -s.vx; Snd.play('swish'); } // it comes back! On the easier levels it sails over the hero's head
    if (s.x < F.camX - 700) s.dead = true;
  }
  F.shots = F.shots.filter(s => !s.dead);
}

/* --- drawing them --- */
const GRUMPSNAP = i => still('pal' + i, 1, () => GRUMPS[i].draw('happy', i, 0), i); // a saved picture of a friend, 300 x 320 with its feet at 0
const crossSnap = i => still('mad' + i, 1, () => GRUMPS[i].draw('grump', i, 0), i);
function drawMarks() { // where something is about to land
  const { h, e } = F, ring = (x, k) => { const p = 1 + .08 * Math.sin(T * 22); ell(x, -2, (20 + 34 * k) * p, (6 + 8 * k) * p, 'rgba(255,59,78,.35)', 0); c.beginPath(); c.ellipse(x, -2, (20 + 34 * k) * p, (6 + 8 * k) * p, 0, 0, TAU); c.lineWidth = 4.5; c.strokeStyle = '#ff3b4e'; c.stroke(); };
  F.shots.forEach(s => { if (s.arc) ring(s.tx, clamp(s.t / s.T, 0, 1)); }); if (e.mark) ring(h.x + 10, e.mark * 1.5);
}
function drawShots() {
  const { g } = F; F.shots.forEach(s => {
    if (s.kind === 'mini') { const z = 66 / -g.top; at(s.x, s.y - Math.abs(Math.sin(s.t * 11)) * 16, s.mine ? s.t * 14 : Math.sin(s.t * 11) * .12, z, z, () => crossSnap(F.i)); return; }
    const z = s.big ? 2.1 * Math.min(1, .5 + s.t * 2.5) : 1.12, rot = s.mine ? s.t * 14 : s.arc === 'rain' ? -Math.PI / 2 : s.boom ? s.t * -15 : 0; at(s.x, s.y, rot, z, z, () => SHOTS[s.kind || g.shot](s.t));
  });
}
function drawBeam() { // a thin line first, then the big ray, low enough to hop over
  const { h, e, g } = F; if (!(e.beam > 0) && !(e.back > 0)) return; const x1 = e.x - g.rad * .72, y = -44, half = VW / L.S / 2 + 60, x2 = F.camX + L.shift + F.push - half, k = e.beam, col = shade(g.col.length === 7 ? g.col : '#ffe14d', .35);
  if (k > 0 && k < .8) { const q = k / .8, r = 8 + 26 * q + Math.sin(T * 40) * 2; line([[x1, y], [x2, y]], 5 + 3 * Math.sin(T * 30), 'rgba(255,59,78,.55)'); ell(x1, y, r * 1.35, r * 1.35, 'rgba(255,255,255,.45)', 0); ell(x1, y, r, r, col, 5); ell(x1, y, r * .5, r * .5, '#fff', 0); }
  else { const w = 40 + Math.sin(T * 60) * 5, end = h.st === 'shield' ? h.x + 62 : x2; line([[x1, y], [end, y]], w + 11); line([[x1, y], [end, y]], w, col); line([[x1, y], [end, y]], w * .42, '#fff'); burst(x1, y, 36, '#fff', 5, T * 9); if (h.st === 'shield') burst(end, y, 40, '#fff6a8', 5, T * 12); }
}
