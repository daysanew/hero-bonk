// All sound is made on the fly: there are no audio files to load.
const Snd = (() => {
  let ac, music, sfx, noiseBuf, song = null, step = 0, nextT = 0, muted = false, voice = null;
  const AC = window.AudioContext || window.webkitAudioContext;
  function unlock() {
    if (!AC) return;
    if (!ac) {
      ac = new AC(); const comp = ac.createDynamicsCompressor(); comp.connect(ac.destination);
      music = ac.createGain(); music.gain.value = .3; music.connect(comp); sfx = ac.createGain(); sfx.gain.value = .7; sfx.connect(comp);
      noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      setInterval(sched, 60);
    }
    if (ac.state !== 'running' && !document.hidden) ac.resume().catch(() => {});
  }
  function tone(f0, f1, dur, type = 'sine', vol = .3, delay = 0, when = 0, bus = sfx) {
    if (!ac || muted) return; const t = when || ac.currentTime + delay, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(bus); o.start(t); o.stop(t + dur + .02);
  }
  function noise(dur, freq, vol = .3, type = 'lowpass', f1 = 0, when = 0, bus = sfx) {
    if (!ac || muted) return; const t = when || ac.currentTime, s = ac.createBufferSource(), g = ac.createGain(), f = ac.createBiquadFilter();
    s.buffer = noiseBuf; f.type = type; f.frequency.setValueAtTime(freq, t); if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(bus); s.start(t, Math.random() * .3); s.stop(t + dur + .02);
  }
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  const arp = (ns, gap, dur, type, vol, d0 = 0) => ns.forEach((n, i) => tone(hz(n), hz(n), dur, type, vol, d0 + i * gap));
  const S = {
    tap: () => tone(520, 880, .1, 'triangle', .35),
    swish: () => noise(.13, 900, .22, 'bandpass', 3200),
    bonk: () => { tone(rnd(300, 420), 90, .15, 'triangle', .7); noise(.06, 1800, .3); },
    big: () => { tone(260, 45, .34, 'triangle', .9); noise(.2, 1000, .5); tone(900, 300, .12, 'square', .1, .02); },
    splash: () => { noise(.22, 700, .45, 'bandpass', 2600); tone(600, 1200, .09, 'sine', .15, .04); },
    boing: () => { tone(180, 520, .13, 'sine', .5); tone(520, 260, .16, 'sine', .4, .12); },
    jump: () => tone(260, 760, .22, 'square', .13),
    shield: () => { tone(700, 740, .3, 'triangle', .3); tone(1050, 1100, .25, 'sine', .2, .03); },
    clang: () => { tone(1300, 1250, .35, 'square', .1); tone(1870, 1840, .4, 'triangle', .25); tone(200, 90, .12, 'triangle', .5); },
    ouch: () => { tone(420, 170, .24, 'sawtooth', .16); tone(300, 120, .2, 'triangle', .3); },
    uhoh: () => { tone(330, 330, .13, 'square', .13); tone(262, 262, .22, 'square', .13, .16); },
    shoot: () => tone(240, 700, .18, 'sine', .4),
    pop: () => { tone(900, 200, .08, 'square', .22); noise(.05, 3000, .3); },
    ready: () => arp([72, 76, 79, 84], .06, .2, 'triangle', .3),
    charge: () => { tone(120, 900, .7, 'sawtooth', .13); tone(240, 1800, .7, 'sine', .15); },
    boom: () => { noise(.55, 500, .9); tone(130, 32, .5, 'sine', .9); },
    zoom: () => noise(.4, 400, .4, 'bandpass', 4000),
    roar: () => { for (let i = 0; i < 3; i++) tone(150 - i * 22, 60, .8, 'sawtooth', .2, i * .03); noise(.8, 700, .35); },
    toot: () => { for (let i = 0; i < 9; i++) tone(130 - i * 5 + (i % 2) * 24, 90, .06, 'sawtooth', .28, i * .05); },
    heart: () => arp([76, 83], .08, .2, 'sine', .4),
    giggle: () => arp([79, 83, 81, 86, 84], .08, .09, 'triangle', .3),
    locked: () => { tone(200, 180, .1, 'square', .15); tone(160, 140, .14, 'square', .15, .11); },
    win: () => { arp([67, 72, 76, 79], .11, .25, 'square', .16); arp([84, 84, 84], .16, .4, 'square', .16, .48); arp([64, 67, 72], .16, .5, 'triangle', .3, .48); },
    magic: () => arp([84, 91, 88, 96], .05, .22, 'sine', .3),
    laser: () => tone(1500, 220, .2, 'square', .13),
    boo: () => { tone(420, 620, .3, 'sine', .35); tone(620, 300, .5, 'sine', .35, .28); },
    rattle: () => { for (let i = 0; i < 7; i++) tone(rnd(700, 1200), 500, .05, 'square', .13, i * .06); },
    cluck: () => { [0, .12, .24].forEach(d => tone(620, 420, .08, 'square', .14, d)); tone(520, 980, .22, 'square', .14, .38); },
    siren: () => { for (let i = 0; i < 4; i++) tone(i % 2 ? 560 : 760, i % 2 ? 560 : 760, .24, 'square', .12, i * .24); },
    baa: () => { for (let i = 0; i < 8; i++) tone(i % 2 ? 430 : 350, i % 2 ? 350 : 430, .08, 'sawtooth', .13, i * .07); },
    thunder: () => { noise(.12, 5000, .6, 'highpass'); noise(.95, 420, .9, 'lowpass', 60); tone(90, 28, .9, 'sawtooth', .3, .04); },
    dig: () => { for (let i = 0; i < 6; i++) { tone(rnd(110, 170), 60, .08, 'triangle', .4, i * .09); } noise(.55, 500, .35, 'bandpass', 900); },
    horn: () => { tone(233, 236, .22, 'sawtooth', .17); tone(349, 352, .5, 'sawtooth', .17, .2); tone(175, 176, .5, 'triangle', .3, .2); },
    trumpet: () => { tone(380, 900, .22, 'sawtooth', .16); tone(900, 640, .4, 'sawtooth', .16, .2); tone(450, 320, .4, 'square', .08, .2); },
    vroom: () => { tone(70, 260, .5, 'sawtooth', .25); tone(105, 390, .5, 'square', .1); noise(.45, 300, .3, 'lowpass', 1400); },
    rock: () => { [[52, 0], [52, .14], [55, .28], [57, .46]].forEach(([n, d]) => [0, 7, 12].forEach(q => tone(hz(n + q), hz(n + q), .2, 'sawtooth', .1, d))); },
    whistle: () => { tone(1900, 2100, .12, 'sine', .25); tone(2100, 2500, .35, 'sine', .25, .14); }
  };
  // Little 4-bar tunes. Numbers are notes of the major scale; 0 is a rest.
  const SONGS = {
    title: { bpm: 126, key: 60, ch: [1, 4, 5, 1], mel: [1, 1, 5, 5, 3, 0, 5, 0, 6, 6, 8, 6, 4, 0, 6, 0, 5, 5, 7, 7, 9, 0, 7, 0, 8, 0, 5, 0, 3, 0, 0, 0], w: 'square' },
    map: { bpm: 104, key: 65, ch: [1, 6, 4, 5], mel: [5, 0, 3, 0, 5, 0, 8, 0, 6, 0, 3, 0, 6, 0, 8, 0, 6, 0, 4, 0, 6, 0, 8, 0, 7, 0, 5, 0, 9, 0, 7, 0], w: 'triangle', soft: 1 },
    a: { bpm: 138, key: 60, ch: [1, 5, 6, 4], mel: [3, 5, 8, 5, 3, 5, 8, 0, 2, 5, 7, 5, 2, 5, 7, 0, 3, 6, 8, 6, 3, 6, 8, 0, 4, 6, 8, 10, 9, 8, 6, 0], w: 'square' },
    b: { bpm: 144, key: 58, ch: [6, 4, 1, 5], mel: [6, 0, 6, 8, 10, 0, 8, 0, 4, 0, 4, 6, 8, 0, 6, 0, 5, 0, 5, 8, 10, 0, 8, 0, 9, 0, 7, 0, 5, 0, 7, 9], w: 'square' },
    c: { bpm: 132, key: 62, ch: [1, 1, 4, 5], mel: [1, 0, 3, 5, 0, 5, 3, 0, 5, 0, 6, 8, 0, 6, 5, 0, 6, 0, 8, 6, 0, 4, 6, 0, 7, 5, 0, 7, 9, 0, 7, 5], w: 'triangle' },
    d: { bpm: 140, key: 57, ch: [6, 5, 4, 5], mel: [6, 0, 8, 0, 10, 8, 6, 0, 5, 0, 7, 0, 9, 7, 5, 0, 4, 0, 6, 0, 8, 6, 4, 0, 5, 7, 9, 0, 12, 0, 9, 0], w: 'square' },
    e: { bpm: 118, key: 58, ch: [6, 6, 3, 3], mel: [6, 0, 0, 10, 0, 9, 10, 0, 6, 0, 0, 8, 0, 7, 8, 0, 3, 0, 5, 0, 7, 0, 5, 0, 10, 9, 8, 7, 6, 0, 3, 0], w: 'triangle' },
    f: { bpm: 136, key: 63, ch: [1, 3, 4, 5], mel: [8, 0, 5, 0, 3, 5, 8, 0, 7, 0, 5, 0, 3, 5, 7, 0, 6, 0, 8, 0, 11, 0, 8, 6, 9, 0, 7, 0, 5, 7, 9, 12], w: 'square' },
    g: { bpm: 142, key: 64, ch: [1, 6, 4, 5], mel: [5, 5, 3, 5, 8, 0, 5, 0, 6, 6, 5, 6, 8, 0, 6, 0, 4, 4, 6, 8, 10, 0, 8, 0, 9, 8, 7, 5, 7, 0, 5, 0], w: 'square' },
    h: { bpm: 122, key: 62, ch: [1, 4, 1, 5], mel: [3, 0, 5, 6, 0, 5, 3, 0, 4, 0, 6, 8, 0, 6, 4, 0, 5, 0, 8, 10, 0, 8, 5, 0, 7, 0, 9, 7, 0, 5, 2, 0], w: 'triangle' },
    i: { bpm: 134, key: 59, ch: [6, 3, 4, 5], mel: [6, 0, 10, 0, 8, 9, 10, 0, 7, 0, 10, 0, 7, 5, 3, 0, 4, 0, 8, 0, 6, 8, 11, 0, 9, 0, 7, 9, 12, 0, 9, 0], w: 'square' },
    final: { bpm: 162, key: 57, ch: [6, 4, 5, 6], mel: [6, 6, 10, 6, 13, 0, 10, 0, 4, 4, 8, 4, 11, 0, 8, 0, 5, 5, 9, 5, 12, 0, 9, 11, 13, 12, 10, 8, 6, 0, 10, 0], w: 'sawtooth' },
    boss: { bpm: 154, key: 55, ch: [6, 6, 4, 5], mel: [6, 6, 0, 6, 8, 0, 6, 0, 10, 10, 0, 8, 6, 0, 8, 0, 8, 8, 0, 6, 4, 0, 6, 8, 9, 0, 7, 0, 12, 11, 9, 7], w: 'sawtooth' }
  };
  const SC = [0, 2, 4, 5, 7, 9, 11], deg = n => { n--; return SC[n % 7] + 12 * Math.floor(n / 7); };
  function sched() {
    if (!ac || ac.state !== 'running' || !SONGS[song] || muted) return;
    const s = SONGS[song], dt = 30 / s.bpm; if (nextT < ac.currentTime) nextT = ac.currentTime + .05;
    while (nextT < ac.currentTime + .22) {
      const i = step % 32, b = i % 8, ch = s.ch[i >> 3], loop = (step >> 5) % 4, n = s.mel[i];
      if (n && !(loop === 3 && b % 2)) { const f = hz(s.key + 12 + deg(n)); tone(f, f, dt * 1.5, s.w, s.soft ? .3 : .14, 0, nextT, music); }
      if (b % 2 === 0) { const f = hz(s.key - 24 + deg(ch) + (b === 6 ? 7 : 0)); tone(f, f, dt * 1.6, 'triangle', .6, 0, nextT, music); }
      else [0, 2, 4].forEach(k => { const f = hz(s.key + deg(ch + k)); tone(f, f, dt * .7, 'triangle', .12, 0, nextT, music); });
      if (!s.soft) { if (b === 0 || b === 4) tone(150, 42, .14, 'sine', .8, 0, nextT, music); if (b === 2 || b === 6) noise(.1, 1600, .3, 'highpass', 0, nextT, music); }
      noise(.03, 7000, b % 2 ? .12 : .06, 'highpass', 0, nextT, music);
      nextT += dt; step++;
    }
  }
  const synth = window.speechSynthesis;
  function pickVoice() {
    const v = synth.getVoices().filter(v => /^en/i.test(v.lang)); if (!v.length) return;
    voice = v.find(x => /samantha|google us english|aria|jenny|ava/i.test(x.name)) || v.find(x => /en.US/i.test(x.lang) && x.localService) || v[0];
  }
  if (synth) { pickVoice(); if (synth.addEventListener) synth.addEventListener('voiceschanged', pickVoice); }
  let ducks = 0;
  function say(text, o = {}) { // reads things aloud, since our player can't read yet
    if (muted || !synth) return;
    try {
      if (o.polite && synth.speaking) return;
      synth.cancel(); const u = new SpeechSynthesisUtterance(text); if (voice) u.voice = voice; u.lang = 'en-US'; u.rate = o.rate || 1; u.pitch = o.pitch || 1.25;
      if (ac) {
        const id = ++ducks, up = () => { if (id === ducks) music.gain.setTargetAtTime(.3, ac.currentTime, .2); };
        music.gain.setTargetAtTime(.12, ac.currentTime, .05); u.onend = u.onerror = up; setTimeout(up, 4000);
      }
      synth.speak(u);
    } catch (e) { /* no voice on this phone: the pictures still tell the story */ }
  }
  return {
    unlock, say, play: n => S[n](),
    song: n => { if (song !== n) { song = n; step = 0; nextT = 0; } },
    get muted() { return muted; }, set muted(v) { muted = v; if (v && synth) synth.cancel(); },
    sleep: () => { if (ac) ac.suspend().catch(() => {}); if (synth) synth.cancel(); }
  };
})();
