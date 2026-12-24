// The dress-up screen: suit and trim colours, hats, silly faces, hit sparkles and a little buddy.
// Clothes are kept per hero; the sparkle and the buddy come along with everyone.
const TABS = ['suit', 'trim', 'hat', 'face', 'spark', 'pal'], TABSAY = { suit: 'Suit colors!', trim: 'More colors!', hat: 'Hats!', face: 'Funny faces!', spark: 'Bonk sparkles!', pal: 'Pick a buddy!' };
const RAINBOWDOT = r => { RAINBOW.forEach((q, i) => { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, i * TAU / 7, (i + 1.05) * TAU / 7); c.closePath(); c.fillStyle = q; c.fill(); }); ell(0, 0, r, r, null, 4.5); };
const swatch = (q, r) => { if (q === 'rainbow') RAINBOWDOT(r); else ell(0, 0, r, r, q, 4.5); ell(-r * .3, -r * .35, r * .3, r * .2, 'rgba(255,255,255,.7)', 0); };
const noThanks = r => { ell(0, 0, r, r, '#fff', 4.5); line([[-r * .5, -r * .5], [r * .5, r * .5]], 6, '#ff3b4e'); line([[r * .5, -r * .5], [-r * .5, r * .5]], 6, '#ff3b4e'); };
const DRESS = {
  enter() { this.t = 0; this.pt = 9; this.tab = this.tab || 'hat'; this.wig = {}; Snd.song('map'); },
  update(dt) { this.t += dt; this.pt += dt; },
  list() {
    const id = save.hero, w = save.wear[id] || {}, set = (k, v) => { const o = save.wear[id] = { ...save.wear[id] }; if (v === undefined) delete o[k]; else o[k] = v; };
    if (this.tab === 'suit') return SUITS.map((q, i) => ({ k: 's' + i, on: (save.cols[id] === undefined ? HEROES[id].col : save.cols[id]) === i, pick: () => save.cols[id] = i, draw: r => swatch(q, r * .8) }));
    if (this.tab === 'trim') return [{ k: 't', on: w.trim === undefined, pick: () => set('trim'), draw: r => noThanks(r * .8) }, ...SUITS.map((q, i) => ({ k: 't' + i, on: w.trim === i, pick: () => set('trim', i), draw: r => swatch(q, r * .8) }))];
    if (this.tab === 'spark') return Object.keys(SPARKS).map(s => ({ k: s, say: SPARKS[s], on: (save.spark || 'star') === s, pick: () => save.spark = s, draw: r => sparkle(s, r * .6, '#ff5fb4') }));
    if (this.tab === 'pal') return [{ k: 'p', on: save.pal === undefined || save.pal === null, pick: () => save.pal = null, draw: r => noThanks(r * .7) }, ...GRUMPS.map((g, i) => ({ k: 'p' + i, lock: !save.wins[i], why: 'Make friends with ' + g.say.replace(/[!.].*/, '') + ' first!', say: g.say, on: save.pal === i, pick: () => save.pal = i, draw: (r, lk) => { const z = r * 1.55 / Math.max(190, -g.top * 1.1); at(0, r * .74, 0, z, z, () => lk ? silhouette('g' + i, () => g.draw('grump', 0, 0)) : save.pal === i ? g.draw('happy', T, 0) : still('pal' + i, 1, () => g.draw('happy', i, 0), i)); } }))];
    const all = this.tab === 'hat' ? HATS : FACES, tab = this.tab;
    return [{ k: 'n', on: !w[tab], pick: () => set(tab), draw: r => noThanks(r * .7) }, ...Object.keys(all).map(h => { const n = needs(tab + ':' + h), lk = n > beaten(); return { k: h, lock: lk, why: 'Win ' + (n - beaten()) + ' more to get this!', say: all[h].say, on: w[tab] === h, pick: () => set(tab, h), draw: r => { const z = r / (tab === 'hat' ? 74 : 50), y = tab === 'hat' ? 62 : -4; if (lk) at(0, 0, 0, z, z, () => silhouette(tab + h, () => at(0, y - 0, 0, 1, 1, () => all[h].draw(1)))); else at(-2 * z, 0, 0, z, z, () => { c.translate(tab === 'hat' ? 0 : -12, y); all[h].draw(T); }); } }; })];
  },
  draw() {
    drawBg('pick'); const k = L.k, port = L.port, id = save.hero, top = safe.t + (port ? 62 : 10), W = VW - safe.l - safe.r, H = VH - safe.t - safe.b;
    const px = port ? VW / 2 : safe.l + W * .17, py = port ? safe.t + H * .385 : safe.t + H * .8, z = port ? Math.min(H * .3 / 225, 1.5) : Math.min(H * .62 / 225, W * .3 / 230), st = this.pt < 1.2 ? 'win' : 'idle';
    rays(px, py - 90 * z, 190 * z, T * .4, ['rgba(255,255,255,.4)', 'rgba(255,255,255,0)'], 16); ell(px, py + 2, 78 * z, 16 * z, 'rgba(50,16,90,.35)', 0); drawPal(Math.max(px - 104 * z, safe.l + 50 * z), py, z * .4, st === 'win'); at(px, py, 0, z, z, () => drawHero(id, heroPose(id, st, 0, 0, T), colOf(id), T, { eye: heroEye(st) }));
    if (this.tab === 'spark') for (let i = 0; i < 6; i++) { const q = (T * .9 + i / 6) % 1, a = i * 2.4; at(px + (70 + Math.cos(a) * 60 * q) * z, py - (90 + Math.sin(a) * 60 * q) * z, a, 1, 1, () => { c.globalAlpha = 1 - q; sparkle(save.spark, 13 * z, RAINBOW[i]); }); }
    // the six little tabs
    const ax = port ? safe.l + 10 : safe.l + W * .34, aw = port ? W - 20 : W * .66 - 10, tw = aw / 6, th = port ? 60 * k : 52 * k, ty = port ? safe.t + H * .4 + th * .62 : top + th / 2;
    TABS.forEach((n, i) => {
      const x = ax + (i + .5) * tw, on = n === this.tab, dn = hot({ id: 'tab' + n, x, y: ty, w: tw, h: th + 10, fire: () => { this.tab = n; this.t = 0; Snd.say(TABSAY[n]); } }), r = Math.min(tw, th) * .5;
      box(x - tw / 2 + 3, ty - th / 2 + (dn ? 3 : 0), tw - 6, th, 14, on ? '#ffe14d' : '#c9b0ff', 5); at(x, ty + (dn ? 3 : 0), 0, r / 40, r / 40, () => { const col = colOf(id); if (n === 'suit') { svg('M-14 -26L-34 -14L-26 4L-18 0V28H18V0L26 4L34 -14L14 -26Q0 -14 -14 -26Z', col, 5.5); } else if (n === 'trim') { star(0, 1, 30, wearOf(id).trim || ALT[col] || '#fff', 5.5); } else if (n === 'hat') at(0, 26, 0, .5, .5, () => HATS.party.draw(1)); else if (n === 'face') at(-9, 2, 0, .72, .72, () => { FACES.shades.draw(1); }); else if (n === 'spark') { sparkle('bolt', 25, '#ffe14d'); } else at(0, 28, 0, .4, .4, () => GRUMPS[0].draw('happy', T, 0)); });
    });
    // things to put on
    const items = this.list(), gy = ty + th / 2 + 10, foot = (port ? 104 : 14) * k, gh = VH - safe.b - foot - gy, gw = port ? aw : aw - 96 * k, n = items.length; let cols = 1, cell = 0; for (let q = 2; q <= 13; q++) { const s = Math.min(gw / q, gh / Math.ceil(n / q)); if (s > cell) { cell = s; cols = q; } } cell = Math.min(cell, 118 * k); const rows = Math.ceil(n / cols), x0 = ax + gw / 2 - cols * cell / 2, y0 = gy + (gh - rows * cell) * (port ? .3 : .5);
    items.forEach((it, i) => {
      const x = x0 + (i % cols + .5) * cell, y = y0 + (Math.floor(i / cols) + .5) * cell, s = popIn((this.t - i * .015) / .25), wg = this.wig[it.k] ? Math.sin(T * 40) * 5 * Math.max(0, 1 - (T - this.wig[it.k]) * 2.5) : 0;
      const dn = hot({ id: 'i' + it.k, x, y, w: cell, h: cell, fire: () => { if (it.lock) { this.wig[it.k] = T; Snd.play('locked'); Snd.say(it.why); return; } it.pick(); store(); this.pt = 0; Snd.play(this.tab === 'suit' || this.tab === 'trim' ? 'splash' : 'ready'); if (it.say) Snd.say(it.say); } });
      at(x + wg, y, 0, s * (dn ? .92 : 1), s * (dn ? .92 : 1), () => { const w = cell - 8; box(-w / 2, -w / 2, w, w, w * .22, it.lock ? '#8d7bc4' : it.on ? '#fff6b0' : '#f2eaff', it.on ? 10 : 4.5); if (it.on) { boxPath(-w / 2, -w / 2, w, w, w * .22); c.lineWidth = 5; c.strokeStyle = '#ffd23e'; c.stroke(); } it.draw(w * .46, it.lock); if (it.lock) at(w * .3, w * .28, 0, w / 190, w / 190, ICON.lock); });
    });
    const r = (port ? 44 : 38) * k, by = VH - safe.b - r * 1.18; button({ id: 'ok', main: true, x: port ? VW / 2 : VW - safe.r - r * 1.35, y: by, r, fire() { go(PICK); } }, '#2ecc57', () => { line([[-22, 2], [-7, 18], [24, -18]], 19); line([[-22, 2], [-7, 18], [24, -18]], 9, '#fff'); }, { pulse: true });
    button({ id: 'dice', x: port ? VW - safe.r - 52 * k : VW - safe.r - r * 1.35, y: port ? by : by - r * 2.5, r: r * .72, fire: () => this.surprise() }, '#ff5fb4', () => { c.rotate(-.2 + Math.sin(T * 4) * .15); box(-26, -26, 52, 52, 12, '#fff', 6); [[-12, -12], [12, 12], [0, 0], [12, -12], [-12, 12]].forEach(([x, y]) => ell(x, y, 5, 5, OUT, 0)); });
    button({ id: 'back', x: safe.l + 34, y: safe.t + 34, r: 22, fire() { go(PICK); } }, '#ff8a1f', ICON.back);
  },
  surprise() { // the dice: a whole silly outfit
    const id = save.hero, own = (tab, all) => pick(Object.keys(all).filter(h => needs(tab + ':' + h) <= beaten())); save.cols[id] = Math.floor(rnd(SUITS.length)); save.wear[id] = { trim: Math.floor(rnd(SUITS.length)), hat: own('hat', HATS) }; if (Math.random() < .6) save.wear[id].face = own('face', FACES);
    store(); this.pt = 0; Snd.play('giggle'); Snd.say(pick(['Ta da!', 'Surprise!', 'So silly!', 'Wow!']));
  },
  tap(x, y) { spray('star', x, y, 6, 220); Snd.play('pop'); }
};
function drawPal(x, y, z, happy, fly) { // a baby grump that tags along
  const g = GRUMPS[save.pal]; if (!g || !save.wins[save.pal]) return; const k = z * 175 / Math.max(150, -g.top), j = Math.abs(Math.sin(T * (happy ? 9 : 5))) * (happy ? 60 : 14) * z; if (fly) { y += Math.sin(T * 2) * 5; const b = y - j + g.top * k; curve(x, b + 6, x + Math.sin(T * 3) * 5, b - 8, x, b - 20, 4); ell(x, b - 36, 18, 20, RAINBOW[save.pal % 7], 4.5); ell(x - 6, b - 43, 5, 4, '#fff', 0); } else ell(x, y, g.rad * k * .9, 10 * z, 'rgba(26,15,51,.25)', 0); at(x, y - j, 0, -k, k, () => g.draw('happy', T, 0)); // turned to face the same way as the hero
}
