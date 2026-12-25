// Friends that come running for the monster tamer, and what the squirting and zapping heroes send out.
const friends = () => { const a = save.wins.map((n, i) => n && !(F && i === F.i) ? i : -1).filter(i => i >= 0); return a.length ? a : [0]; };

/* --- the tamer's helpers: dash in, bonk, bounce off home --- */
function callPal(big) { const a = friends(), old = F.lastPal; let i = pick(a); if (i === old) i = pick(a); F.lastPal = i; F.pals.push({ i, big, t: 0 }); }
function updPals(dt) { F.pals.forEach(p => p.t += dt); F.pals = F.pals.filter(p => p.t < .75); }
function drawPals() {
  const { h, e, g } = F; for (const p of F.pals) {
    const q = GRUMPS[p.i], z = (p.big ? 128 : 78) / Math.max(150, -q.top), hit = p.big ? .2 : .1, k = clamp(p.t / hit, 0, 1), b = clamp((p.t - hit) / (.75 - hit), 0, 1), x0 = p.big ? e.x - 210 : h.x - 40, y0 = p.big ? -330 : -34, x1 = e.x - g.rad * (p.big ? .2 : .75), y1 = p.big ? g.top * .82 : g.cy + 30;
    const x = b ? lerp(x1, h.x - 60, b) : lerp(x0, x1, k), y = b ? lerp(y1, 0, b * b) - Math.sin(b * Math.PI) * 90 : lerp(y0, y1, k); if (!b) { c.save(); c.globalAlpha = .5; line([[x0, y0 - 30], [x, y - 30]], 16, '#fff'); c.restore(); }
    c.save(); c.globalAlpha = b > .75 ? (1 - b) * 4 : 1; at(x, y, b ? -b * 5 : k * .3, -z, z, () => { c.translate(0, q.cy); if (b) c.rotate(b * 4); c.translate(0, -q.cy); q.draw(b ? 'happy' : 'tell', T, b ? 0 : 1); }); c.restore();
  }
}

/* --- hoses, wands, blasters: held up high, and nothing thin and droopy ever comes out --- */
function squirt(h, e, g, last) {
  const J = jetOf(F.id), p = h.pose, m = handAt(p), a = p.wa + p.u, reach = J.reach || 54, x1 = h.x + m[0] + Math.cos(a) * reach, y1 = h.y + m[1] + Math.sin(a) * reach, x2 = e.x - g.rad * .35, y2 = g.cy - 6;
  if (last) { const q = clamp((h.t - .08) / .12, 0, 1); if (q < 1) { const bx = lerp(h.x - 30, x2, q), by = lerp(h.y - 150, g.cy, q) - Math.sin(q * Math.PI) * 50; at(bx, by, q * 9, 1, 1, () => { if (J.type === 'star') star(0, 0, 38, J.ball, 5.5); else { ell(0, 0, 27, 30, J.ball, 5.5); ell(-8, -11, 7, 5, '#fff', 0); } }); } return; }
  const t = h.t; if (t < .03 || t > .24) return; const kind = J.kind || 'balls', dx = x2 - x1, dy = y2 - y1;
  if (kind === 'foam') { // a big wide whoosh of water and bubbles
    const k = clamp((t - .03) / .07, 0, 1), o = clamp((.24 - t) * 14, 0, 1), L_ = Math.hypot(dx, dy) * k; c.save(); c.globalAlpha = o; at(x1, y1, Math.atan2(dy, dx), 1, 1, () => {
      c.beginPath(); c.moveTo(0, -12); c.quadraticCurveTo(L_ * .5, -26, L_, -58 * k); c.quadraticCurveTo(L_ + 26, 0, L_, 58 * k); c.quadraticCurveTo(L_ * .5, 26, 0, 12); c.closePath(); paint(J.col, 6); c.beginPath(); c.moveTo(6, -5); c.quadraticCurveTo(L_ * .5, -12, L_, -32 * k); c.quadraticCurveTo(L_ + 14, 0, L_, 26 * k); c.quadraticCurveTo(L_ * .5, 8, 6, 5); c.closePath(); c.fillStyle = J.hi; c.fill();
      for (let i = 0; i < 6; i++) { const a = (i - 2.5) / 2.5, r = 15 + 6 * Math.sin(i * 2 + t * 60); ell(L_ + 14 * (1 - a * a), a * 54 * k, r, r, i % 2 ? '#fff' : J.hi, 4.5); }
      for (let i = 0; i < 9; i++) { const q = (i * .37 + t * 5) % 1, r = 7 + q * 9; ell(q * L_, Math.sin(i * 2.4) * (10 + 46 * q), r, r, '#fff', 4); }
    }); c.restore();
  } else if (kind === 'magic') { // a zigzag of magic, with stars whirling round it
    const k = clamp((t - .03) / .07, 0, 1), pts = [[x1, y1]]; for (let i = 1; i <= 6; i++) { const q = i / 6 * k; pts.push([x1 + dx * q, y1 + dy * q + (i < 6 ? (i % 2 ? -24 : 24) * (Math.floor(t * 40) % 2 ? 1 : -1) : 0)]); } line(pts, 19); line(pts, 11, J.col); line(pts, 4, '#fff'); burst(x1, y1, 24, '#fff6a8', 4.5, t * 20); for (let i = 0; i < 5; i++) { const q = (i / 5 + t * 2) % 1 * k, w = t * 30 + i * 1.7; star(x1 + dx * q + Math.cos(w) * 12, y1 + dy * q + Math.sin(w) * 34, 13, RAINBOW[(i + h.n) % 7], 4, w); }
  } else if (kind === 'rings') for (let i = 0; i < 3; i++) { const q = clamp((t - .03 - i * .03) / .09, 0, 1); if (q > 0 && q < 1) { const x = x1 + dx * q, y = y1 + dy * q, r = 15 + q * 13; ell(x, y, r * .5, r, null, 15); c.lineWidth = 7; c.strokeStyle = J.col; c.stroke(); ell(x, y, 6, 6, '#fff', 0); } } // space rings
  else for (let i = 0; i < 3; i++) { const q = clamp((t - .03 - i * .035) / .09, 0, 1); if (q > 0 && q < 1) { const x = x1 + dx * q, y = y1 + dy * q; ell(x, y, 21, 18, [J.col, '#ff9a1f', '#ff5fb4'][(i + h.n) % 3], 5); ell(x - 6, y - 6, 5, 4, '#fff', 0); } } // water balloons
}
