// Who is playing? Four places, each with its own save. A grown-up can wipe one to start over.
const players = () => { let n = 0; for (let i = 0; i < SLOTS; i++) if (readSlot(i)) n++; return n; };
const SLOTCOL = ['#ff5f7a', '#2fa8ff', '#3bd65c', '#ffb52e'];
const PLAYERS = {
  enter() { this.t = 0; this.ask = null; this.look(); Snd.song('title'); },
  look() { this.all = []; for (let i = 0; i < SLOTS; i++) { const d = readSlot(i); this.all.push(d ? tidy(d) : null); } this.old = this.all.map((s, i) => !s && !!readSlot(slotKey(i) + '-old')); },
  update(dt) { this.t += dt; },
  draw() {
    drawBg('pick'); const W = VW - safe.l - safe.r, H = VH - safe.t - safe.b, port = L.port, top = safe.t + (port ? 76 : 60), cols = port ? 2 : 4, rows = SLOTS / cols, cw = (W - 16) / cols, ch = Math.min((H - (top - safe.t) - 14) / rows, cw * 1.6);
    txt('WHO IS PLAYING?', VW / 2 + (port ? 18 : 0), safe.t + (port ? 38 : 32), port ? 25 : 30, '#fff', { max: W - 110, wob: 2, t: T });
    this.all.forEach((s, i) => {
      const x = safe.l + 8 + (i % cols + .5) * cw, y = top + (Math.floor(i / cols) + .5) * ch + (port ? 0 : Math.max(0, (H - (top - safe.t) - ch) / 2 - 8)), pw = cw - 14, ph = ch - 14, on = i === slot && !!s, q = popIn((this.t - i * .06) / .35), dn = hot({ id: 'pl' + i, x, y, w: cw, h: ch, main: on, fire: () => this.choose(i) });
      at(x, y, 0, q * (dn ? .95 : 1), q * (dn ? .95 : 1), () => {
        boxPath(-pw / 2, -ph / 2, pw, ph, 24); c.save(); c.fillStyle = s ? shade(SLOTCOL[i], .35) : 'rgba(255,255,255,.28)'; c.fill(); c.clip(); if (s) rays(0, ph * .05, pw + ph, T * .35 + i, ['rgba(255,255,255,.55)', 'rgba(255,255,255,0)'], 16); ell(0, ph * .5, pw * .75, ph * .2, s ? SLOTCOL[i] : 'rgba(255,255,255,.25)', 0); c.restore(); boxPath(-pw / 2, -ph / 2, pw, ph, 24); paint(null, on ? 15 : 6); if (on) { c.lineWidth = 8; c.strokeStyle = '#ffe14d'; c.stroke(); }
        if (!s) { const r = Math.min(pw, ph) * .2; ell(0, 0, r * 1.5, r * 1.5, '#2ecc57', 6); line([[-r * .75, 0], [r * .75, 0]], 19); line([[0, -r * .75], [0, r * .75]], 19); line([[-r * .75, 0], [r * .75, 0]], 9, '#fff'); line([[0, -r * .75], [0, r * .75]], 9, '#fff'); return; }
        const z = Math.min(pw / 190, ph / 330), n = s.wins.filter(Boolean).length; at(0, ph * .5 - 26 * z, 0, z, z, () => drawHero(s.hero, heroPose(s.hero, 'idle', 0, 0, T + i), colOf(s.hero, s), T + i, { wear: wearOf(s.hero, s) }));
        const b = Math.min(1.1, z * 1.1), ty = -ph / 2 + 30 * b; star(-pw * .5 + 34 * b, ty, 21 * b, '#ffe14d', 4.5); txt(String(n), -pw * .5 + 78 * b, ty, 25 * b, '#fff');
      });
      const br = Math.max(17, Math.min(24, pw * .13)); // little buttons in the corner: wipe, or bring back what was wiped
      if (s) button({ id: 'wipe' + i, x: x + pw / 2 - br * 1.25, y: y - ph / 2 + br * 1.25, r: br, fire: () => this.wipe(i) }, '#b9a8e8', TRASH); else if (this.old[i]) button({ id: 'undo' + i, x: x + pw / 2 - br * 1.25, y: y - ph / 2 + br * 1.25, r: br, fire: () => this.bringBack(i) }, '#ffb52e', UNDO);
    });
    button({ id: 'back', x: safe.l + 36, y: safe.t + 36, r: 24, fire() { go(TITLE); } }, '#ff8a1f', ICON.back); if (this.ask) this.drawAsk();
  },
  choose(i) {
    const fresh = !readSlot(i); loadSlot(i); store(); Snd.play('ready'); Snd.say(fresh ? 'New player! Pick your hero!' : HEROES[save.hero].say); go(PICK);
  },
  wipe(i) { // a sum keeps small fingers from wiping anything by accident
    const a = 3 + Math.floor(rnd(6)), b = 4 + Math.floor(rnd(5)), right = a * b, set = [right]; while (set.length < 4) { const w = right + pick([-12, -10, -7, -5, -3, 2, 4, 6, 9, 11]); if (w > 0 && !set.includes(w)) set.push(w); } set.sort(() => Math.random() - .5); this.ask = { i, a, b, right, set, t: T }; Snd.say('Grown ups only! Start this player over?');
  },
  drawAsk() {
    hits = []; const q = this.ask, s = this.all[q.i], port = L.port, w = Math.min(VW * .92, 470), h = port ? Math.min(VH * .66, 470) : Math.min(VH * .92, 350), x = VW / 2, y = VH / 2, k = popIn((T - q.t) / .3); c.fillStyle = 'rgba(40,16,90,.8)'; c.fillRect(0, 0, VW, VH); if (!s) { this.ask = null; return; }
    at(x, y, 0, k, k, () => { box(-w / 2, -h / 2, w, h, 28, '#fff3fb', 7); txt('START OVER?', 0, -h * .39, h * .09, '#ff5f7a', { max: w * .62 }); const z = h * .34 / 230; at(-w * .24, h * .11, 0, z, z, () => drawHero(s.hero, heroPose(s.hero, 'idle', 0, 0, T), colOf(s.hero, s), T, { wear: wearOf(s.hero, s) })); star(w * .06, -h * .14, h * .06, '#ffe14d', 4.5); txt(String(s.wins.filter(Boolean).length), w * .18, -h * .14, h * .075, '#ffb52e'); txt('GROWN UPS', w * .13, h * .0, h * .045, '#9b4dff', { max: w * .4 }); txt(q.a + ' X ' + q.b + ' = ?', w * .13, h * .09, h * .075, '#2f86ff', { max: w * .5 }); });
    q.set.forEach((n, j) => { const bw = w * .21, bx = x + (j - 1.5) * w * .235, by = y + h * .31, dn = hot({ id: 'n' + j, x: bx, y: by, w: bw + 8, h: h * .2, fire: () => this.answer(n) }); box(bx - bw / 2, by - h * .08 + (dn ? 3 : 0), bw, h * .16, 16, '#ffe14d', 5.5); txt(String(n), bx, by + (dn ? 3 : 0), h * .075, '#fff', { max: bw * .8 }); });
    button({ id: 'no', x: x + w / 2 - 34, y: y - h / 2 + 34, r: 23, fire: () => { this.ask = null; } }, '#ff5f7a', () => { line([[-16, -16], [16, 16]], 17); line([[16, -16], [-16, 16]], 17); line([[-16, -16], [16, 16]], 8, '#fff'); line([[16, -16], [-16, 16]], 8, '#fff'); });
  },
  answer(n) {
    const q = this.ask; this.ask = null; if (n !== q.right) { Snd.play('locked'); Snd.say('Nope! Nothing was changed.'); return; }
    try { localStorage.setItem(slotKey(q.i) + '-old', localStorage.getItem(slotKey(q.i))); localStorage.removeItem(slotKey(q.i)); } catch (e) { return; } if (q.i === slot) loadSlot(slot); this.look(); Snd.play('splash'); Snd.say('All clean! Ready for a new start.');
  },
  bringBack(i) { try { localStorage.setItem(slotKey(i), localStorage.getItem(slotKey(i) + '-old')); localStorage.removeItem(slotKey(i) + '-old'); } catch (e) { return; } if (i === slot) loadSlot(i); this.look(); Snd.play('ready'); Snd.say('Welcome back!'); },
  tap(x, y) { if (this.ask) return; spray('star', x, y, 6, 220); Snd.play('pop'); }
};
const TRASH = () => { svg('M-20 -12H20L16 30H-16Z', '#fff', 6); box(-26, -22, 52, 11, 4, '#fff', 6); box(-9, -31, 18, 10, 4, '#fff', 5.5); [-7, 7].forEach(x => line([[x, -2], [x * .85, 20]], 5)); };
const UNDO = () => { c.beginPath(); c.arc(2, 4, 19, -2.5, 2.2); c.lineCap = 'round'; c.lineWidth = 17; c.strokeStyle = OUT; c.stroke(); c.lineWidth = 7; c.strokeStyle = '#fff'; c.stroke(); poly([[-30, -10], [-4, -14], [-16, 10]], '#fff', 5.5); };
