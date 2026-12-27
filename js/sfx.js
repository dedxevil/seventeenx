/* Every sound on the site is synthesized here. No audio files. */
const SFX = (() => {
  let ac, out, verb, noiseBuf;
  let on = true;
  try { on = localStorage.getItem('17x-sound') !== 'off'; } catch {}

  function boot() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ac = new AC();
    const comp = ac.createDynamicsCompressor();
    comp.threshold.value = -16; comp.ratio.value = 5; comp.attack.value = .002; comp.release.value = .12;
    out = ac.createGain(); out.gain.value = on ? .8 : 0;
    out.connect(comp).connect(ac.destination);

    noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const n = noiseBuf.getChannelData(0);
    for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1;

    // small tiled-room reverb
    const len = ac.sampleRate * .9, ir = ac.createBuffer(2, len, ac.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = ir.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 4);
    }
    const conv = ac.createConvolver(); conv.buffer = ir;
    verb = ac.createGain(); verb.gain.value = .22;
    verb.connect(conv).connect(out);
  }
  // Browsers only allow audio after a gesture, so unlock on the first one.
  for (const e of ['pointerdown', 'pointerup', 'keydown', 'touchend']) addEventListener(e, boot, { capture: true, passive: true });
  document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : ac.resume(); });

  const ready = () => ac && on && ac.state === 'running';
  const rnd = (a, b) => a + Math.random() * (b - a);

  function env(g, t, vol, a, d) {
    g.gain.setValueAtTime(.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(vol, .0002), t + a);
    g.gain.exponentialRampToValueAtTime(.0001, t + a + d);
  }
  function tone({ f = 440, to, type = 'sine', vol = .2, a = .002, d = .1, at = 0, wet = 0 }) {
    const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + a + d);
    env(g, t, vol, a, d);
    o.connect(g).connect(out);
    if (wet) { const w = ac.createGain(); w.gain.value = wet; g.connect(w).connect(verb); }
    o.start(t); o.stop(t + a + d + .03);
  }
  function noise({ f = 2000, to, q = 1, type = 'bandpass', vol = .2, a = .001, d = .05, at = 0, wet = 0 }) {
    const t = ac.currentTime + at, s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = noiseBuf; s.loop = true;
    b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, t);
    if (to) b.frequency.exponentialRampToValueAtTime(to, t + a + d);
    env(g, t, vol, a, d);
    s.connect(b).connect(g).connect(out);
    if (wet) { const w = ac.createGain(); w.gain.value = wet; g.connect(w).connect(verb); }
    s.start(t, Math.random() * .8); s.stop(t + a + d + .03);
  }

  const SCALE = [0, 2, 4, 7, 9];
  const note = i => 523.25 * Math.pow(2, (SCALE[((i % 5) + 5) % 5] + 12 * Math.floor(i / 5)) / 12);

  const lib = {
    down() { noise({ f: 1700, q: 1.2, vol: .28, d: .018 }); tone({ f: 190, to: 90, vol: .3, d: .05 }); },
    up() { noise({ f: 3400, q: 1.6, vol: .16, d: .014 }); tone({ f: 320, to: 210, vol: .12, d: .03 }); },
    hover() { noise({ f: 5200, q: 4, vol: .035, d: .008 }); },
    detent(i = 1) { noise({ f: 2600 + i * 130, q: 3, vol: .3, d: .012 }); tone({ f: 150 + i * 16, to: 90, type: 'triangle', vol: .24, d: .035 }); },
    rocker(v) { noise({ f: v ? 2400 : 1500, vol: .35, d: .02 }); tone({ f: v ? 240 : 150, to: 80, vol: .3, d: .05 }); if (v) { tone({ f: 660, vol: .08, at: .07, d: .12, wet: .6 }); tone({ f: 990, vol: .08, at: .14, d: .2, wet: .6 }); } },
    bubble(v = .5) { const f = rnd(260, 900); tone({ f, to: f * rnd(1.8, 2.6), vol: .05 + .09 * v, a: .006, d: rnd(.04, .1), wet: .4 }); },
    plop(v = .5) { const f = 420 - v * 230; tone({ f, to: f * 2.7, vol: .1 + .28 * v, a: .006, d: .09 + v * .07, wet: .5 }); noise({ f: 900, to: 2600, q: .7, vol: .05 + .2 * v, a: .008, d: .1 + v * .22, wet: .5 }); },
    knock(v = .5, p = 1) { tone({ f: 330 * p, to: 180 * p, type: 'triangle', vol: .3 * v, d: .06, wet: .3 }); noise({ f: 1500 * p, q: 2, vol: .22 * v, d: .016 }); },
    grab() { tone({ f: 300, to: 520, vol: .12, d: .06 }); },
    boil() {
      noise({ f: 160, to: 1900, q: .5, type: 'lowpass', vol: .7, a: .5, d: 1.8, wet: .7 });
      tone({ f: 48, to: 150, type: 'sawtooth', vol: .16, a: .5, d: 1.1 }); tone({ f: 85, to: 34, vol: .7, a: .01, d: .8, at: .5 });
      for (let i = 0; i < 34; i++) { const f = rnd(200, 1100); tone({ f, to: f * 2.2, vol: .09, a: .005, d: .07, at: .25 + Math.random() * 2, wet: .4 }); }
    },
    clank() { for (const [f, v] of [[820, .12], [1240, .1], [2170, .07], [3310, .04]]) tone({ f: f * rnd(.97, 1.03), type: 'triangle', vol: v, d: .16, wet: .5 }); noise({ f: 3000, vol: .25, d: .03 }); },
    fling() { noise({ f: 500, to: 2600, q: 1.5, vol: .13, a: .05, d: .12 }); },
    ratchet(p = 0) { noise({ f: 1900 + p * 900, q: 3, vol: .25, d: .014 }); tone({ f: 130 + p * 70, vol: .14, d: .025 }); },
    reel(p = 0) { tone({ f: 420 + p * 60, type: 'square', vol: .035, d: .014 }); noise({ f: 3600, q: 3, vol: .09, d: .008 }); },
    stop(i = 0) { tone({ f: 160 + i * 30, to: 70, vol: .4, d: .09 }); noise({ f: 1100, vol: .28, d: .03 }); },
    win() { [0, 2, 4, 5, 7].forEach((n, i) => tone({ f: note(n), type: 'triangle', vol: .15, d: .22, at: i * .07, wet: .7 })); },
    eat(v = 1) { tone({ f: 330 + v * 28, type: 'square', vol: .07, d: .05 }); tone({ f: 495 + v * 42, type: 'square', vol: .07, d: .08, at: .05 }); },
    lose() { [392, 330, 262, 165].forEach((f, i) => tone({ f, to: f * .9, type: 'square', vol: .08, d: .13, at: i * .12 })); },
    step() { tone({ f: 95, type: 'square', vol: .022, d: .012 }); },
    shutter() { noise({ f: 2800, q: .8, vol: .5, d: .02 }); noise({ f: 1700, q: .8, vol: .45, d: .035, at: .085 }); tone({ f: 130, to: 65, vol: .4, d: .07, at: .085 }); },
    motor() { tone({ f: 112, to: 128, type: 'sawtooth', vol: .055, a: .04, d: .85, at: .2 }); noise({ f: 1300, q: 5, vol: .07, a: .05, d: .85, at: .2 }); },
    pop(i = 0) { const f = note(i) / 2; tone({ f: f * .6, to: f * 1.4, vol: .28, a: .003, d: .06 }); tone({ f, type: 'triangle', vol: .16, d: .2, at: .03, wet: .6 }); },
    fader(v = .5) { tone({ f: 260 + v * 620, type: 'triangle', vol: .06, d: .04, wet: .3 }); noise({ f: 4200, q: 2, vol: .035, d: .01 }); },
    plug() { noise({ f: 1500, vol: .45, d: .025 }); tone({ f: 170, to: 70, vol: .45, d: .07 }); noise({ f: 5200, q: 6, vol: .1, d: .06, at: .03 }); },
    unplug() { tone({ f: 200, to: 420, vol: .25, d: .045 }); noise({ f: 2400, vol: .2, d: .02 }); },
    ok() { tone({ f: 784, type: 'triangle', vol: .13, d: .1, wet: .5 }); tone({ f: 1175, type: 'triangle', vol: .13, d: .22, at: .09, wet: .5 }); },
    err() { tone({ f: 140, type: 'sawtooth', vol: .12, d: .13 }); tone({ f: 105, type: 'sawtooth', vol: .13, d: .26, at: .16 }); },
    meow(mood = 1) {
      const t = ac.currentTime + .22, o = ac.createOscillator(), g = ac.createGain(), d = mood < .8 ? .75 : .5;
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(430 * mood, t); o.frequency.linearRampToValueAtTime(740 * mood, t + d * .3); o.frequency.linearRampToValueAtTime(390 * mood, t + d);
      g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.34, t + .07); g.gain.setValueAtTime(.34, t + d * .5); g.gain.exponentialRampToValueAtTime(.0001, t + d);
      for (const [a, b, c, q] of [[520, 1050, 620, 6], [2100, 1500, 950, 8]]) {
        const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = q;
        f.frequency.setValueAtTime(a, t); f.frequency.linearRampToValueAtTime(b, t + d * .4); f.frequency.linearRampToValueAtTime(c, t + d);
        o.connect(f).connect(g);
      }
      g.connect(out); g.connect(verb); o.start(t); o.stop(t + d + .05);
    },
    grind() { noise({ f: 210, to: 130, q: .8, type: 'lowpass', vol: .5, a: .12, d: 1.9 }); tone({ f: 58, to: 49, type: 'sawtooth', vol: .09, a: .1, d: 1.9 }); let t = 0; for (let i = 0; i < 15; i++) { noise({ f: rnd(520, 900), q: 2.5, vol: .22 * (1 - i / 18), a: .02, d: .06, at: t }); t += .075 + i * .009; } },
    glass(i = 0) { const f = note(i); for (const [m, v, d] of [[1, .17, 1.3], [2.32, .06, .6], [4.25, .035, .3], [6.6, .018, .14]]) tone({ f: f * m, vol: v, d, wet: .8 }); noise({ f: 6200, q: 3, vol: .05, d: .01 }); },
    land() { tone({ f: 88, to: 46, vol: .3, d: .11 }); noise({ f: 360, vol: .16, d: .045 }); }
  };

  const last = {};
  function play(name, ...args) {
    if (!ready()) return;
    const now = performance.now();
    if (now - (last[name] || 0) < 16) return; // never stack identical hits in one frame
    last[name] = now;
    lib[name](...args);
  }
  const buzz = p => { if (on && navigator.vibrate && navigator.userActivation?.hasBeenActive) navigator.vibrate(p); };
  function set(v) {
    on = v;
    try { localStorage.setItem('17x-sound', v ? 'on' : 'off'); } catch {}
    if (ac) out.gain.setTargetAtTime(v ? .8 : 0, ac.currentTime, .01);
  }
  return { play, buzz, set, get on() { return on; }, get state() { return ac ? ac.state : 'locked'; } };
})();
