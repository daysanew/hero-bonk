// Super moves for the heroes in heroes2.js. ev: timeline of [time, what happens]. draw: replaces the hero while the move plays.
// h: hero, e: grump, g: its description, t: seconds in, half: half the visible width, H(pose, x, y, options): draws the hero.
const boom = (n, w, x = 0) => () => { big(n, w, { snd: 'boom' })(); F.shake = 18; P('ring', F.e.x + x, -20, { s: 250, col: '#ffd23e', life: .5 }); };
const jet = (x1, y1, x2, y2, up, w, col, hi) => { const mx = (x1 + x2) / 2, my = Math.min(y1, y2) - up; curve(x1, y1, mx, my, x2, y2, w + 10, OUT); curve(x1, y1, mx, my, x2, y2, w, col); curve(x1, y1 - w * .2, mx, my - w * .2, x2, y2 - w * .2, w * .28, hi); };

Object.assign(SUPERS, {
  karate: {
    dur: 2.8, shout: 'Hi ya! A hundred kicks!', ev: [ev(.45, () => Snd.play('zoom')), ...[0, 1, 2, 3, 4, 5].map(i => ev(.65 + i * .17, () => { Snd.play('swish'); dmg(1.6, { big: i % 3 === 2, word: false }); })), ev(2.15, boom(6.5, 'HIYA!'))],
    draw(h, e, g, t, half, H) {
      const near = e.x - g.rad - 62;
      if (t < .45) return H('power', h.x, -Math.sin(t * 7) * 6, { eye: 'yell' });
      if (t < 1.72) { const i = Math.floor((t - .55) / .17), x = lerp(h.x, near, clamp((t - .45) / .12, 0, 1)); [2, 1].forEach(q => { c.save(); c.globalAlpha = .3; H('hit', x - q * 22, 0, { t: .3 }); c.restore(); }); at(x, 0, 0, 1, 1, () => drawHero(F.id, heroPose(F.id, 'hit', .3, [1, 3, 2][Math.max(0, i) % 3], T), F.col, T, { eye: 'fierce' })); [[-60, 0], [-104, .5], [-140, .2]].forEach(([y, p], k) => { const q = (t * 7 + p) % 1; c.save(); c.globalAlpha = 1 - q; ell(near + 84 + q * 30, y, 20, 15, pickN(RAINBOW, i + k), 4.5); c.restore(); }); return; }
      const up = clamp((t - 1.72) / .2, 0, 1), k = clamp((t - 1.95) / .2, 0, 1), b = clamp((t - 2.3) / .4, 0, 1), y = -Math.sin(up * Math.PI / 2) * 190 * (1 - k * k) - Math.sin(b * Math.PI) * 90, x = lerp(lerp(lerp(near, near - 90, up), e.x - 66, k), h.x, b);
      if (k > 0 && k < 1) trail(near - 90, -240, x + 30, y - 70, 10); H(b > 0 ? 'jump' : 'hit', x, y, { t: .3, rot: b > 0 ? -b * TAU : .15 * k });
    }
  },
  monk: {
    dur: 2.8, shout: 'Whirl, twirl, tornado!', ev: [ev(.2, () => Snd.play('charge')), ...[0, 1, 2, 3, 4, 5].map(i => ev(1 + i * .18, () => { Snd.play('swish'); dmg(1.5, { col: '#c9f6ff' }); })), ev(2.25, boom(7, 'WHOOSH!'))],
    draw(h, e, g, t, half, H) {
      const f = Math.min(1, t * 2.5) * (t > 2.4 ? 1 - ease((t - 2.4) / .4) : 1), y = -26 * f + Math.sin(t * 5) * 5 * f; c.save(); c.globalAlpha = .5 * f; burst(h.x + 4, y - 90, 104, '#fff3a0', 0, t, 14); c.restore();
      at(h.x, y, 0, 1, 1, () => drawHero(F.id, { ...heroPose(F.id, 'idle', 0, 0, T), fx: 22, fy: -16, gx: -20, gy: -16, ax: 62, ay: -96 }, F.col, T, { eye: t < 2.2 ? 'shut' : 'happy', mouth: 'open', noweapon: true })); at(h.x + 66, y - 96, t * 26, 1, 1, () => HEROES.monk.weapon({}, 1));
      const k = clamp((t - .7) / .5, 0, 1), o = clamp((2.6 - t) * 3, 0, 1); if (k > 0 && o > 0) { const x = lerp(h.x + 100, e.x, ease(k)); c.save(); c.globalAlpha = o; for (let i = 0; i < 9; i++) { const q = i / 8, yy = -8 - q * 250 * k, r = (26 + q * 78) * k, a = t * 13 + i * .9; ell(x + Math.sin(a) * 12, yy, r, r * .24, 'rgba(200,246,255,.34)', 5); curve(x + Math.sin(a) * 12 - r * .6, yy, x, yy + r * .26, x + Math.sin(a) * 12 + r * .5, yy, 5, '#fff'); } for (let i = 0; i < 6; i++) { const a = t * 9 + i * 1.05; star(x + Math.cos(a) * 84, -40 - i * 36, 10, RAINBOW[i], 4, a); } c.restore(); }
    }
  },
  octo: {
    dur: 2.9, shout: 'Eight arms! Bonk bonk bonk!', ev: [ev(.4, () => { Snd.play('splash'); F.shake = 8; }), ...[0, 1, 2, 3, 4, 5].map(i => ev(1 + i * .2, () => { dmg(1.7, { big: i % 2 === 1, word: false }); F.shake = 6; })), ev(2.3, boom(6.5, 'BONK BONK!'))],
    draw(h, e, g, t, half, H) {
      const k = popIn((t - .4) / .4) * (t > 2.45 ? 1 - ease((t - 2.45) / .4) : 1), a = SUITS[Math.floor(T * 6) % 6]; if (k > .02) [-1, 1, -1.7, 1.7, -2.3, 2.3].forEach((d, i) => { const s = 1 + i * .2, q = (t - s) / .2, all = t > 2.2 && t < 2.45, hit = all ? 1 : q > -.6 && q < .5 ? Math.max(0, 1 - Math.abs(q + .02) * 2.2) : 0, bx = e.x + d * 52, tx = lerp(bx + d * 34 + Math.sin(t * 6 + i) * 12, e.x + d * 12, hit), ty = lerp(-250 - (i % 2) * 24, g.top * .86, hit) * k; const col = RAINBOW[i]; curve(bx, 0, bx + d * 66, -130 * k, tx, ty, 42, OUT); curve(bx, 0, bx + d * 66, -130 * k, tx, ty, 32, col); ell(tx, ty, 20, 19, shade(col, .4), 5); ell(bx, 0, 30, 9, '#5a3a9a', 5); });
      H('win', h.x, 0, { eye: t < 1 ? 'yell' : 'happy' });
    }
  },
  fire: {
    dur: 3.1, shout: 'Fire truck to the rescue!', ev: [ev(.05, () => Snd.play('siren')), ...[0, 1, 2, 3, 4].map(i => ev(1.1 + i * .22, () => dmg(2, { big: i % 2 === 0, word: false, type: 'bubble', snd: 'splash' }))), ev(2.35, () => { big(6.5, 'SPLOOSH!', { type: 'bubble', snd: 'splash' })(); F.shake = 14; })],
    draw(h, e, g, t, half, H) {
      const x = lerp(-half - 160, h.x - 6, ease(t / .75)) - ease((t - 2.65) / .45) * (half + 260), y = Math.sin(t * 30) * 1.5, sp = clamp((t - .95) / .15, 0, 1) * clamp((2.6 - t) * 6, 0, 1);
      if (sp > 0) jet(x + 78, -168, e.x - 10, g.cy, 50, 30 + Math.sin(t * 40) * 4, '#4fd2ff', '#e3faff');
      at(x, y, 0, 1, 1, () => {
        box(-128, -92, 150, 74, 8, '#ff3b4e', 6); box(18, -110, 84, 92, 14, '#ff3b4e', 6); box(48, -98, 46, 40, 8, '#a8ecff', 5); box(-128, -46, 230, 10, 2, '#fff', 0); [-112, -76, -40].forEach(q => box(q, -82, 28, 26, 4, '#c9d3ea', 4.5));
        line([[-122, -106], [6, -106]], 13); line([[-122, -106], [6, -106]], 5, '#ffd23e'); line([[-122, -120], [6, -120]], 13); line([[-122, -120], [6, -120]], 5, '#ffd23e'); for (let q = -110; q < 6; q += 19) line([[q, -106], [q, -120]], 5, '#ffd23e'); ell(44, -118, 12, 10, Math.floor(t * 8) % 2 ? '#4fa0ff' : '#ffd23e', 5); ell(76, -118, 12, 10, Math.floor(t * 8) % 2 ? '#ffd23e' : '#4fa0ff', 5); ell(98, -36, 8, 9, '#fff3a0', 4.5);
        [-84, 58].forEach(q => { ell(q, -16, 24, 24, '#3b3550', 6); ell(q, -16, 10, 10, '#c9d3ea', 4.5); line([[q, -16], [q + Math.cos(-x * .05) * 9, -16 + Math.sin(-x * .05) * 9]], 3.5); }); at(0, -112, 0, .74, .74, () => drawHero(F.id, heroPose(F.id, 'idle', 0, 0, T), F.col, T, { eye: 'happy' }));
      });
    }
  },
  builder: {
    dur: 2.9, shout: 'Wrecking ball!', ev: [ev(.1, () => Snd.play('whistle')), ev(1.05, () => { big(5, false, { snd: 'boom' })(); F.shake = 14; }), ev(1.65, () => { big(5, false, { snd: 'boom' })(); F.shake = 14; }), ev(2.25, boom(6.5, 'SMASH!'))],
    draw(h, e, g, t, half, H) {
      const k = clamp((t - .3) / .75, 0, 1), sw = t < 1.05 ? lerp(-1.35, 0, k * k) : t < 2.25 ? -Math.abs(Math.sin((t - 1.05) / .6 * Math.PI)) * .75 : -Math.sin(clamp((t - 2.25) / .6, 0, 1) * Math.PI * .6) * 1.5, py = L.top - 60, len = -py + g.cy, px = e.x - g.rad * .5 - 26, x = px + Math.sin(sw) * len, y = py + Math.cos(sw) * len;
      line([[px, py], [x, y]], 13); line([[px, py], [x, y]], 5, '#ffd23e'); at(x, y, sw, 1, 1, () => { box(-12, -66, 24, 20, 5, '#8fa0c0', 5); ell(0, 0, 50, 50, '#5a5f80', 6.5); ell(-17, -19, 14, 10, '#a9b0cf', 0, -.6); }); gfaceBall(x, y);
      H('power', h.x, 0, { eye: t > 2.2 ? 'happy' : 'yell' });
    }
  },
  shark: {
    dur: 2.7, shout: 'Surf\'s up!', ev: [ev(.2, () => Snd.play('splash')), ev(.7, () => Snd.play('zoom')), ...[0, 1, 2, 3].map(i => ev(1.15 + i * .15, () => dmg(2.4, { big: i % 2 === 0, word: false, type: 'bubble', snd: 'splash' }))), ev(1.85, () => { big(7, 'CHOMP!', { snd: 'splash', type: 'bubble' })(); F.shake = 16; })],
    draw(h, e, g, t, half, H) {
      const k = clamp((t - .3) / 1.75, 0, 1), x = lerp(-half - 220, half + 260, k * k * .35 + k * .65), b = clamp((t - 2.05) / .5, 0, 1), s = Math.sin(t * 9) * 5;
      if (t < .3) return H('power', h.x, 0, { eye: 'yell' });
      if (k < 1) { [[70, '#1780d8', 1.1], [0, '#31b8ff', 1]].forEach(([o, col, z]) => at(x - o, 0, 0, z, z, () => { c.beginPath(); c.moveTo(-280, 24); c.bezierCurveTo(-190, -30, -100, -200 + s, 40, -206 + s); c.bezierCurveTo(130, -208 + s, 156, -130, 112, -108); c.quadraticCurveTo(100, -150, 54, -138); c.bezierCurveTo(24, -100, 80, -10, 150, 24); c.closePath(); paint(col, 6.5); })); [[-140, -76], [-70, -150], [4, -196], [70, -206], [122, -176], [128, -128]].forEach(([a, y], i) => ell(x + a, y + s + Math.sin(t * 12 + i) * 4, 19, 16, '#fff', 5)); curve(x - 170, -20, x - 80, -140, x + 14, -164 + s, 9, '#c9f2ff');
        at(x - 6, -196 + s, -.12, 1, 1, () => { svg('M-84 -8Q0 14 92 -18Q84 10 0 16Q-70 14 -84 -8Z', '#ffd23e', 5.5); drawHero(F.id, { ...heroPose(F.id, 'win', 0, 0, T), y: 0, sq: 1, fx: 34, gx: -32 }, F.col, T, { eye: 'happy' }); }); }
      else H('jump', lerp(-half - 60, h.x, ease(b)), -Math.sin(b * Math.PI) * 80, { eye: 'happy' });
    }
  },
  wizard: {
    dur: 2.9, shout: 'Abra cadabra! Chicken!', ev: [ev(.1, () => Snd.play('charge')), ev(1.05, () => { F.e.chick = true; Snd.play('cluck'); big(5, 'POOF!', { snd: 'magic' })(); spray('puff', F.e.x, F.g.cy, 18, 330, { col: '#e8c9ff', g: 0, s: 22 }); }), ...[0, 1, 2].map(i => ev(1.5 + i * .25, () => { Snd.play('magic'); dmg(2.2); })), ev(2.35, () => { big(5.5, 'BOK BOK!', { snd: 'cluck' })(); })],
    draw(h, e, g, t, half, H) {
      H('power', h.x, -Math.abs(Math.sin(t * 5)) * 6, { eye: t > 1.1 ? 'happy' : 'yell' }); const x0 = h.x + 82, y0 = -196; c.save(); c.globalAlpha = .8; burst(x0, y0, 34 + Math.sin(t * 20) * 6, '#fff3a0', 0, t * 3, 10); c.restore();
      const k = clamp((t - .5) / .55, 0, 1); if (k > 0 && k < 1) for (let i = 0; i < 9; i++) { const q = clamp(k * 1.3 - i * .035, 0, 1), a = q * 13 + i; star(lerp(x0, e.x, q) + Math.cos(a) * 20, lerp(y0, g.cy, q) + Math.sin(a) * 20 - Math.sin(q * Math.PI) * 40, 15 - i, RAINBOW[i % 7], 4, a); }
      if (t > 1.5 && t < 2.4) for (let i = 0; i < 5; i++) { const a = t * 8 + i * TAU / 5; star(e.x + Math.cos(a) * 86, -70 + Math.sin(a) * 60, 11, RAINBOW[i], 4, a); }
    }
  },
  robot: {
    dur: 3, shout: 'Robot, transform!', ev: [ev(.15, () => Snd.play('clang')), ev(.45, () => Snd.play('clang')), ev(.7, () => Snd.play('ready')), ...[1.05, 1.25, 1.45].map(t => ev(t, () => { Snd.play('laser'); dmg(3, { big: true, word: false, snd: 'laser' }); F.shake = 7; })), ev(2.15, boom(7.5, 'KA POW!'))],
    draw(h, e, g, t, half, H) {
      const step = [.1, .3, .5, .7].filter(q => t > q).length / 4, k = t < 2.5 ? step : 1 - ease((t - 2.5) / .4), sc = 1 + Math.min(1.05, (-L.top - 60) / 205 - 1) * k, jig = t < .8 ? Math.sin(t * 90) * 3 : 0, fly = clamp((t - 1.85) / .3, 0, 1), back = clamp((t - 2.2) / .25, 0, 1), out = fly * (1 - back);
      if (t > .98 && t < 1.65) [11, 34].forEach(q => { const y = -131 * sc; line([[h.x + (q - 4) * sc, y], [e.x - 10, g.cy]], 22); line([[h.x + (q - 4) * sc, y], [e.x - 10, g.cy]], 12, '#ff5f7a'); line([[h.x + (q - 4) * sc, y], [e.x - 10, g.cy]], 4, '#fff'); });
      H(t < 1.75 ? 'power' : 'idle', h.x + jig, 0, { s: sc, eye: 'fierce', mouth: t > 1.7 ? 'yell' : 'fierce' });
      if (t > 1.75 && t < 2.5) { const x0 = h.x + 44 * sc, y0 = -76 * sc, x = lerp(x0, e.x - g.rad * .5, out), y = lerp(y0, g.cy, out); if (out > .02) { line([[x0, y0], [x, y]], 18); line([[x0, y0], [x, y]], 9, '#b9c6de'); } at(x, y, 0, sc, sc, () => { ell(0, 0, 25, 22, F.col, 5); [-8, 2].forEach(q => line([[6, q], [20, q]], 4)); if (fly < 1) poly([[-22, -10], [-46 - Math.sin(t * 60) * 8, 0], [-22, 10]], '#ff8a1f', 4.5); }); }
    }
  },
  astro: {
    dur: 3, shout: 'Five, four, three, two, one... blast off!', ev: [ev(.35, () => { Snd.play('boom'); spray('puff', F.h.x, -6, 16, 300, { col: '#fff', g: 0, s: 22 }); F.shake = 10; }), ev(1.3, () => Snd.play('whistle')), ev(1.95, () => { big(12, 'KABOOM!', { snd: 'boom' })(); F.shake = 24; P('ring', F.e.x, -20, { s: 290, col: '#ff8a1f', life: .6 }); spray('puff', F.e.x, -20, 18, 420, { col: '#ffd9a0', g: 0, s: 24 }); }), ev(2.3, big(4, false))],
    draw(h, e, g, t, half, H) {
      const rocket = (x, y, r) => at(x, y, r, 1.05, 1.05, () => { const f = 26 + Math.sin(t * 50) * 10; svg(`M-20 -4L0 ${34 + f}L20 -4Z`, '#ff8a1f', 5.5); svg(`M-10 -4L0 ${14 + f * .7}L10 -4Z`, '#ffe14d', 0); [-1, 1].forEach(d => poly([[d * 26, -56], [d * 58, -6], [d * 24, -14]], '#ff3b4e', 5.5)); svg('M-32 -8C-42 -80 -26 -140 0 -172C26 -140 42 -80 32 -8Z', '#f4f6ff', 6); svg('M-23 -128C-16 -148 -8 -162 0 -172C8 -162 16 -148 23 -128Q0 -118 -23 -128Z', '#ff3b4e', 5); box(-34, -24, 68, 13, 5, F.col === '#f4f6ff' ? '#4fa0ff' : F.col, 5); ell(0, -86, 22, 22, '#a8ecff', 5.5); c.save(); c.beginPath(); c.arc(0, -86, 19, 0, TAU); c.clip(); at(-4, -86, 0, .42, .42, () => { ell(0, 0, 43, 41, SKIN, 6); eyes(t > 1.3 ? 'fierce' : 'happy', T); mouth('yell'); }); c.restore(); });
      if (t < .35) { rocket(h.x, 0, Math.sin(t * 80) * .03); return; } if (t < 1.2) { const y = -(t - .35) * (t - .35) * 1700; trail(h.x, 0, h.x, y, 9); rocket(h.x, y, 0); return; }
      const k = clamp((t - 1.35) / .6, 0, 1), b = clamp((t - 2.05) / .55, 0, 1); if (k < 1) { const x = lerp(-half * .5, e.x, k), y = lerp(-820, g.cy, k * k), a = Math.atan2(g.cy + 820, e.x + half * .5) + Math.PI / 2; if (k > 0) { trail(-half * .5, -820, x, y, 9); rocket(x, y, a); } } else H(b < 1 ? 'jump' : 'win', lerp(e.x - 20, h.x, b), lerp(g.cy, 0, b) - Math.sin(b * Math.PI) * 150, { eye: 'happy', rot: -b * TAU });
    }
  }
});
function gfaceBall(x, y) { gface(x + 4, y - 6, .72, 'tell', T, { tooth: false, nomouth: true }); }
function chicken(m, t) { // what the wizard turns grumps into
  const w = Math.sin(t * 9) * 4, f = Math.abs(Math.sin(t * 14)) * .5; [-12, 16].forEach(x => { line([[x, -30], [x, -4]], 10); line([[x, -30], [x, -4]], 4.5, '#ff8a1f'); [-12, 0, 9].forEach(q => { line([[x, -5], [x + q, 0]], 8); line([[x, -5], [x + q, 0]], 3.5, '#ff8a1f'); }); });
  poly([[34, -70], [76, -112 + w], [70, -84 + w], [84, -74 + w], [48, -46]], '#fff', 5.5); c.beginPath(); c.moveTo(-34, -118 + w); c.bezierCurveTo(-34, -146 + w, 12, -146 + w, 12, -116 + w); c.bezierCurveTo(14, -90, 58, -98, 56, -62); c.bezierCurveTo(54, -22, -30, -16, -40, -56); c.quadraticCurveTo(-42, -84, -34, -118 + w); c.closePath(); paint('#fff', 6);
  svg(`M-26 ${-136 + w}Q-34 ${-154 + w} -20 ${-152 + w}Q-16 ${-166 + w} -6 ${-154 + w}Q6 ${-160 + w} 4 ${-138 + w}Z`, '#ff3b4e'); poly([[-34, -120 + w], [-60, -110 + w], [-34, -102 + w]], '#ffb52e', 5); ell(-36, -92 + w, 7, 11, '#ff3b4e', 4.5); at(16, -66, -f, 1, 1, () => svg('M-14 -14Q26 -20 34 8Q8 22 -12 8Z', '#eaf0ff', 5)); gface(-12, -118 + w, .52, m === 'happy' ? 'happy' : m === 'hurt' ? 'hurt' : 'dizzy', t, { nomouth: true, r: 15, gap: 18 });
}
