/* NumSnake: eat arithmetic, reach the target, hit nothing. */
{
  const cv = $('#board'), c = cv.getContext('2d'), wrap = $('#wrap'), over = $('#over'), meter = $('.meter'), pauseKey = $('#pause');
  const el = { level: $('#level'), now: $('#now'), goal: $('#goal'), best: $('#best') };
  const COL = { '+': '#2fc98b', '-': '#ff8a8d', '×': '#ffdd00', '÷': '#8fd2ff' }, SKIN = ['#ff9a3d', '#ff7bb8', '#5fe3c4', '#8fd2ff', '#ffc531'];
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  let W = 30, H = 16, S = 24, dpr = 1, level = 1, best = 1, val = 1, goal = 0, eaten = 0;
  let body = [], prev = [], dir = null, queue = [], food = [], mines = new Set(), walls = [], solid = new Set();
  let state = 'ready', acc = 0, shake = 0, crunch = 0, t = 0, bits = [], texts = [], since = 0;
  try { best = Math.max(1, +localStorage.getItem('17x-numsnake-best') || 1); } catch {}
  const key = (x, y) => x + ',' + y;

  /* board shape follows the screen; it only changes between games */
  function fit(rebuild) {
    const w = wrap.clientWidth, h = wrap.clientHeight; if (!w || !h) return;
    if (rebuild) { const cell = clamp(Math.sqrt(w * h / 480), 19, 44); W = clamp(Math.floor(w / cell), 12, 44); H = clamp(Math.floor(h / cell), 9, 34); }
    S = Math.min(w / W, h / H); dpr = Math.min(devicePixelRatio || 1, 2);
    cv.style.width = W * S + 'px'; cv.style.height = H * S + 'px'; cv.width = W * S * dpr; cv.height = H * S * dpr;
  }
  const taken = (x, y) => solid.has(key(x, y)) || mines.has(key(x, y)) || food.some(f => f.x === x && f.y === y) || body.some(b => b.x === x && b.y === y);
  const crowded = (x, y) => { for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) { const k = key((x + i + W) % W, (y + j + H) % H); if (solid.has(k) || mines.has(k)) return true; } return false; };
  function op() {
    const r = Math.random(), big = 5 + level * 2;
    return r < .62 ? ['+', R(1, big)] : r < .77 ? ['-', R(1, 5 + level)] : r < .91 ? ['×', Math.random() < .8 ? 2 : 3] : ['÷', 2];
  }
  function addFood(o = op()) { for (let i = 0; i < 300; i++) { const x = R(0, W - 1), y = R(0, H - 1); if (taken(x, y) || Math.abs(x - body[0].x) + Math.abs(y - body[0].y) < 3) continue; food.push({ x, y, o: o[0], n: o[1], born: t }); return; } }
  function build() {
    fit(true); const cx = W >> 1, cy = H >> 1;
    body = [0, 1, 2].map(i => ({ x: cx - i, y: cy })); prev = body.map(b => ({ ...b })); dir = null; queue = []; food = []; walls = []; mines = new Set(); solid = new Set(); bits = []; texts = [];
    val = 1; eaten = 0; goal = 40 + (level - 1) * 35 + R(0, 24);
    // Walls and crosses never touch, so no part of the board can be sealed off.
    const home = (x, y) => Math.abs(x - cx) < 6 && Math.abs(y - cy) < 3, area = W * H / 480;
    for (let n = Math.round(Math.min(5 + level, 13) * area), tr = 0; n > 0 && tr < 500; tr++) {
      const v = Math.random() < .5, len = R(3, Math.max(4, Math.min(v ? H - 5 : W - 6, 8))), x = R(1, W - 2 - (v ? 0 : len)), y = R(1, H - 2 - (v ? len : 0)), cells = Array.from({ length: len }, (_, i) => [x + (v ? 0 : i), y + (v ? i : 0)]);
      if (cells.some(([a, b]) => home(a, b) || crowded(a, b))) continue;
      cells.forEach(([a, b]) => solid.add(key(a, b))); walls.push({ x, y, w: v ? 1 : len, h: v ? len : 1 }); n--;
    }
    for (let n = Math.round(Math.min(7 + level * 2, 24) * area), tr = 0; n > 0 && tr < 800; tr++) { const x = R(0, W - 1), y = R(0, H - 1); if (home(x, y) || crowded(x, y)) continue; mines.add(key(x, y)); n--; }
    addFood(['+', R(2, 6)]); addFood(['+', R(4, 9)]); addFood(['×', 2]); while (food.length < Math.max(8, Math.round(11 * area))) addFood();
    paintHud(true);
  }
  function paintHud(quiet) {
    el.level.textContent = level; el.now.textContent = val; el.goal.textContent = goal; el.best.textContent = best;
    const p = clamp(Math.round(val / goal * 100), 0, 100); meter.firstElementChild.style.width = p + '%'; meter.setAttribute('aria-valuenow', p);
    if (!quiet && !calm) el.now.animate([{ transform: 'scale(1.6)' }, { transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.2,1.7,.4,1)' });
  }
  function show(h, p, b) { over.hidden = !h; if (!h) return; $('h2', over).textContent = h; $('p', over).textContent = p; $('button', over).textContent = b; $('#say').textContent = h + '. ' + p; }
  function ready() { build(); state = 'ready'; show(level > 1 ? `Level ${level}` : 'Pick a direction', `Reach ${goal}. Swipe, or use the arrow keys.`, 'Start'); }
  function start() { if (state !== 'ready') return; state = 'run'; acc = 0; show(''); }
  function press() {
    if (state === 'ready') { queue = [{ x: 1, y: 0 }]; start(); }
    else if (state === 'pause') { state = 'run'; show(''); }
    else if (performance.now() - since > 350) { if (state === 'won') level++; ready(); }
    cv.focus({ preventScroll: true });
  }
  function pause() { if (state === 'run') { state = 'pause'; show('Paused', 'Your numbers will wait.', 'Keep going'); } else if (state === 'pause') press(); }
  function steer(x, y) {
    if (state === 'pause') press();
    if (state === 'dead' || state === 'won') { if (performance.now() - since > 600) press(); return; }
    const last = queue.at(-1) || dir;
    if (last && (last.x === x && last.y === y || last.x === -x && last.y === -y)) return;
    if (queue.length > 2) return;
    if (state === 'ready') { if (x === -1) { body.reverse(); prev = body.map(b => ({ ...b })); } queue = [{ x, y }]; start(); } else queue.push({ x, y });
    SFX.play('detent', 5); SFX.buzz(5);
  }
  function burst(x, y, col, n) { if (calm) return; for (let i = 0; i < n; i++) { const a = Math.random() * 7, s = 2 + Math.random() * 9; bits.push({ x: x + .5, y: y + .5, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: .08 + Math.random() * .16, l: 1, col }); } }
  function finish(won) {
    state = won ? 'won' : 'dead'; since = performance.now(); shake = won ? 0 : 1; const h = body[0];
    burst(h.x, h.y, won ? '#ffdd00' : '#ff5a5f', won ? 60 : 34); SFX.play(won ? 'win' : 'lose'); SFX.buzz(won ? [20, 40, 20, 40, 60] : 120);
    if (won && level + 1 > best) { best = level + 1; try { localStorage.setItem('17x-numsnake-best', best); } catch {} paintHud(true); }
    setTimeout(() => { if (state === 'won') show(`${val}! Target reached`, `Level ${level + 1} has a higher target and more in the way.`, 'Next level'); else if (state === 'dead') show('Crunch', `You made it to ${val} of ${goal}.`, 'Try again'); }, calm ? 0 : 650);
  }
  function tick() {
    if (queue.length) dir = queue.shift();
    const h = { x: (body[0].x + dir.x + W) % W, y: (body[0].y + dir.y + H) % H }, k = key(h.x, h.y);
    if (solid.has(k) || mines.has(k) || body.slice(0, -1).some(b => b.x === h.x && b.y === h.y)) return finish(false);
    prev = body.map(b => ({ ...b })); body.unshift(h);
    const i = food.findIndex(f => f.x === h.x && f.y === h.y);
    if (i >= 0) {
      const f = food[i], was = val; val = f.o === '+' ? val + f.n : f.o === '-' ? Math.max(0, val - f.n) : f.o === '×' ? val * f.n : Math.floor(val / f.n);
      if (val < 1) val = 1; eaten++; crunch = 1; texts.push({ x: h.x + .5, y: h.y, s: f.o + f.n, l: 1, col: COL[f.o] }); burst(h.x, h.y, COL[f.o], 12);
      SFX.play(val >= was ? 'eat' : 'err', 1 + Math.min(1, val / goal) * 19); SFX.buzz(10); food.splice(i, 1);
      // an occasional fresh doubler keeps every level winnable
      addFood(eaten % 6 === 0 ? ['×', 2] : undefined); paintHud();
      if (val >= goal) return finish(true);
    }
    while (body.length > Math.min(3 + eaten, 40)) body.pop();
  }

  const speed = () => Math.min(7 + level * .45, 12);
  function rr(x, y, w, h, r) { c.beginPath(); c.roundRect(x * S, y * S, w * S, h * S, r * S); c.fill(); }
  function draw(f) {
    const q = shake * 9; c.setTransform(dpr, 0, 0, dpr, (Math.random() - .5) * q * dpr, (Math.random() - .5) * q * dpr);
    c.fillStyle = '#201236'; c.fillRect(-20, -20, W * S + 40, H * S + 40); c.fillStyle = '#291845'; for (let y = 0; y < H; y++) for (let x = y % 2; x < W; x += 2) c.fillRect(x * S, y * S, S, S);
    for (const w of walls) { c.fillStyle = '#8f1a2b'; rr(w.x + .06, w.y + .14, w.w - .12, w.h - .1, .28); c.fillStyle = '#ff5a5f'; rr(w.x + .06, w.y + .04, w.w - .12, w.h - .2, .28); c.fillStyle = '#ff9d95'; rr(w.x + .24, w.y + .16, w.w > 1 ? w.w - .48 : .12, w.w > 1 ? .12 : w.h - .5, .06); }
    c.lineCap = 'round'; c.strokeStyle = '#ff5a5f'; c.lineWidth = S * .19; for (const m of mines) { const [x, y] = m.split(',').map(v => (+v + .5) * S), a = S * .24; c.beginPath(); c.moveTo(x - a, y - a); c.lineTo(x + a, y + a); c.moveTo(x + a, y - a); c.lineTo(x - a, y + a); c.stroke(); }
    c.textAlign = 'center'; c.textBaseline = 'middle';
    for (const d of food) { const g = calm ? 1 : Math.min(1, (t - d.born) * 5), r = .49 * g * (1 + (calm ? 0 : Math.sin(t * 4 + d.x) * .05)), s = d.o + d.n; c.fillStyle = COL[d.o]; c.beginPath(); c.arc((d.x + .5) * S, (d.y + .5) * S, r * S, 0, 7); c.fill(); c.fillStyle = '#201236'; c.font = `700 ${S * (s.length > 2 ? .4 : .52) * g}px Onest,sans-serif`; c.fillText(s, (d.x + .5) * S, (d.y + .54) * S); }
    // body segments glide between cells; wrapping round an edge simply jumps
    const at = i => { const b = body[i], a = prev[i] || prev.at(-1) || b; return Math.abs(b.x - a.x) + Math.abs(b.y - a.y) > 1 ? b : { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f }; };
    for (let i = body.length; i--;) {
      const b = at(i);
      if (i) { c.fillStyle = SKIN[i % 5]; c.beginPath(); c.arc((b.x + .5) * S, (b.y + .5) * S, S * .45, 0, 7); c.fill(); c.fillStyle = '#201236'; c.font = `700 ${S * .44}px Onest,sans-serif`; c.fillText(i, (b.x + .5) * S, (b.y + .54) * S); continue; }
      const p = -.06 - crunch * .16, d = dir || { x: 1, y: 0 }; c.fillStyle = state === 'dead' ? '#ff5a5f' : '#ffdd00'; rr(b.x + p, b.y + p, 1 - p * 2, 1 - p * 2, .32);
      for (const s of [-1, 1]) { const x = (b.x + .5 + d.x * .16 + d.y * s * .23) * S, y = (b.y + .5 + d.y * .16 + d.x * s * .23) * S; c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, S * .17, 0, 7); c.fill(); c.fillStyle = '#201236'; c.beginPath(); c.arc(x + d.x * S * .06, y + d.y * S * .06, S * .09, 0, 7); c.fill(); }
    }
    for (const b of bits) { c.globalAlpha = Math.max(0, b.l); c.fillStyle = b.col; c.beginPath(); c.arc(b.x * S, b.y * S, b.r * S, 0, 7); c.fill(); }
    for (const x of texts) { c.globalAlpha = Math.max(0, x.l); c.fillStyle = x.col; c.font = `900 ${S * 1.05}px Anybody,sans-serif`; c.fillText(x.s, clamp(x.x, 1.2, W - 1.2) * S, Math.max(.8, x.y - (1 - x.l) * 1.6) * S); } c.globalAlpha = 1;
  }
  whileVisible(cv, dt => {
    t += dt; shake = Math.max(0, shake - dt * 2.6); crunch = Math.max(0, crunch - dt * 6);
    bits = bits.filter(b => { b.x += b.vx * dt; b.y += b.vy * dt; b.vx *= .96; b.vy *= .96; return (b.l -= dt * 1.7) > 0; }); texts = texts.filter(x => (x.l -= dt * 1.4) > 0);
    if (state === 'run') { acc += dt * speed(); while (acc >= 1 && state === 'run') { acc -= 1; tick(); } }
    draw(calm || state !== 'run' ? 1 : acc);
  });

  const K = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] };
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return; const k = K[e.key] || K[e.key.toLowerCase()];
    if (k) { e.preventDefault(); if (!e.repeat) steer(...k); } else if (e.key === ' ' && !e.target.closest('button,a')) { e.preventDefault(); state === 'run' || state === 'pause' ? pause() : press(); } else if (e.key.toLowerCase() === 'p') pause();
  });
  $('button', over).addEventListener('click', press); pauseKey.addEventListener('click', pause);
  $$('.dpad button').forEach(b => { const d = b.dataset.d.split(',').map(Number); b.addEventListener('pointerdown', () => steer(...d)); b.addEventListener('click', e => { if (!e.detail) steer(...d); }); });
  let sx, sy; drag(wrap, { start(e) { if (e.target.closest('button')) return false; sx = e.clientX; sy = e.clientY; }, move(e) { const x = e.clientX - sx, y = e.clientY - sy; if (Math.hypot(x, y) < 20) return; sx = e.clientX; sy = e.clientY; Math.abs(x) > Math.abs(y) ? steer(Math.sign(x), 0) : steer(0, Math.sign(y)); } });
  document.addEventListener('visibilitychange', () => { if (document.hidden && state === 'run') pause(); });
  new ResizeObserver(() => state === 'ready' ? ready() : fit(false)).observe(wrap);
  ready();
}
