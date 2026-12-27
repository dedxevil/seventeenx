/* The hero: a spring-column liquid surface, buoyant toys and the 1x-17x dial. */
{
  const vat = $('#vat'), cv = $('#tank'), cx = cv.getContext('2d');
  const giant = $$('#giant span'), dial = $('#dial'), cap = $('#dialCap'), out = $('#dialOut');
  let W = 0, H = 0, dpr = 1, level = 0, power = 4, boil = 0, shake = 0, time = 0;
  let col = [], vel = [], step = 9;
  const drops = [], bubs = [], rings = [];
  const toys = TOYS.map((t, i) => {
    const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(toySvg(t, 360));
    return { ...t, img, i, k: t.r, x: 0, y: 0, vx: 0, vy: 0, a: 0, w: 0, sub: 0, hold: false };
  });

  const restLevel = () => H * (.63 - (power - 1) / 16 * .12);
  function size() {
    const first = !W, ow = W, oh = H;
    W = vat.clientWidth; H = vat.clientHeight; dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = W * dpr; cv.height = H * dpr;
    const n = Math.ceil(W / step) + 2;
    if (col.length !== n) { col = Array(n).fill(0); vel = Array(n).fill(0); }
    const base = clamp(Math.min(W, H * 1.3) * .066, 30, 68);
    toys.forEach((t, i) => {
      t.R = base * t.k;
      if (first) {
        t.x = W * (.08 + .84 * ((i * 3 % toys.length) + .5) / toys.length); t.a = Math.random() - .5;
        t.y = calm ? H * .63 : -80 - i * 110; t.w = (Math.random() - .5) * 5;
      } else { t.x *= W / ow; t.y *= H / oh; }
    });
    if (first) level = restLevel();
  }
  new ResizeObserver(size).observe(vat); size();

  const idx = x => clamp(Math.round(x / step), 0, col.length - 1);
  const surf = x => level + col[idx(x)];
  function hit(x, v, wide = 3) {
    const c = idx(x);
    for (let i = -wide; i <= wide; i++) if (vel[c + i] !== undefined) vel[c + i] += v * (1 - Math.abs(i) / (wide + 1));
  }
  function splash(x, power) {
    if (calm) return;
    const y = surf(x), n = Math.min(26, 4 + power * .03);
    for (let i = 0; i < n; i++) drops.push({ x: x + (Math.random() - .5) * 46, y: y - 4, vx: (Math.random() - .5) * power * .75, vy: -Math.random() * power * .75 - 60, r: 2 + Math.random() * 6 });
    if (drops.length > 260) drops.splice(0, drops.length - 260);
  }

  function sim(dt) {
    const target = boil > 0 ? H * .14 : restLevel();
    level += (target - level) * (1 - Math.exp(-dt * (boil > 0 ? 3.4 : 1.5)));
    const n = col.length;
    // surface waves
    const c2 = 900 * 60 / 50, stiff = 9;
    for (let i = 0; i < n; i++) {
      const l = col[i ? i - 1 : 0], r = col[i < n - 1 ? i + 1 : i];
      vel[i] += ((l + r - 2 * col[i]) * c2 - col[i] * stiff) * dt; vel[i] *= 1 - 1.1 * dt;
    }
    // splashes move liquid around, they never add any
    const mc = col.reduce((p, q) => p + q, 0) / n, mv = vel.reduce((p, q) => p + q, 0) / n;
    for (let i = 0; i < n; i++) { vel[i] -= mv; col[i] = clamp(col[i] - mc + vel[i] * dt, -H * .3, H * .3); }
    if (!calm) {
      const e = power / 17;
      if (Math.random() < dt * (2 + e * e * 34 + (boil > 0 ? 60 : 0))) hit(Math.random() * W, (Math.random() - .5) * (90 + e * e * 520 + (boil > 0 ? 900 : 0)), 4 + Math.random() * 6 | 0);
    }

    for (const t of toys) {
      const s = surf(t.x), sub = clamp((t.y + t.R - s) / (2 * t.R), 0, 1);
      if (!t.hold) {
        const slope = (surf(t.x + t.R) - surf(t.x - t.R)) / (2 * t.R);
        t.vy += (1700 - 1700 * 1.75 * sub) * dt;
        t.vx += slope * 900 * sub * dt;
        const d = Math.exp(-(.15 + 3.2 * sub) * dt);
        t.vx *= d; t.vy *= d;
        t.x += t.vx * dt; t.y += t.vy * dt;
      }
      t.w += (-Math.sin(t.a) * 9 * sub + t.vx * .012 * sub) * dt; t.w *= Math.exp(-(.3 + 1.8 * sub) * dt); t.a += t.w * dt;
      // crossing the surface
      const inn = sub > .12;
      if (inn !== t.inn) {
        const sp = Math.abs(t.vy);
        if (sp > 130) { hit(t.x, t.vy * .55, Math.round(t.R / step)); splash(t.x, sp); SFX.play('plop', clamp(sp / 1300, .1, 1)); }
        t.inn = inn;
      } else if (sub > 0 && sub < 1) hit(t.x, t.vy * dt * 1.6, 3);
      // walls
      const wall = (axis, v, at) => { t[axis] = at; if (Math.abs(t[v]) > 160) SFX.play('knock', clamp(Math.abs(t[v]) / 1200, .1, 1), .7); t.w += (axis === 'x' ? t.vy : -t.vx) * .003; t[v] *= -.55; };
      if (t.x < t.R && t.vx <= 0) wall('x', 'vx', t.R); if (t.x > W - t.R && t.vx >= 0) wall('x', 'vx', W - t.R);
      if (t.y > H - t.R && t.vy > 0) wall('y', 'vy', H - t.R); if (t.y < -H && t.vy < 0) t.vy = 0;
    }
    for (let i = 0; i < toys.length; i++) for (let j = i + 1; j < toys.length; j++) {
      const a = toys[i], b = toys[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, m = (a.R + b.R) * .93;
      if (d >= m) continue;
      const nx = dx / d, ny = dy / d, p = m - d, ia = a.hold ? 0 : 1, ib = b.hold ? 0 : 1, sum = ia + ib || 1;
      a.x -= nx * p * ia / sum; a.y -= ny * p * ia / sum; b.x += nx * p * ib / sum; b.y += ny * p * ib / sum;
      const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
      if (rv < 0) {
        const J = -1.6 * rv / sum; a.vx -= J * nx * ia; a.vy -= J * ny * ia; b.vx += J * nx * ib; b.vy += J * ny * ib;
        const tw = ((b.vx - a.vx) * -ny + (b.vy - a.vy) * nx) * .003; a.w += tw; b.w += tw;
        if (-rv > 90) SFX.play('knock', clamp(-rv / 1000, .08, 1), (a.tone + b.tone) / 2);
      }
    }
    for (let i = drops.length; i--;) {
      const p = drops[i]; p.vy += 1700 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.vy > 0 && p.y > surf(p.x)) { hit(p.x, p.r * 6, 1); drops.splice(i, 1); }
    }
    for (let i = bubs.length; i--;) {
      const b = bubs[i]; b.y -= (50 + b.r * 9) * dt; b.x += Math.sin(time * 4 + b.p) * 14 * dt;
      if (b.y < surf(b.x) + b.r) { rings.push({ x: b.x, r: b.r, t: 0 }); hit(b.x, -b.r * 5, 1); if (Math.random() < .3) SFX.play('bubble', b.r / 16); bubs.splice(i, 1); }
    }
    for (let i = rings.length; i--;) if ((rings[i].t += dt * 3.4) > 1) rings.splice(i, 1);
  }

  function liquid(off, amp, phase, fill) {
    cx.beginPath(); cx.moveTo(0, H);
    for (let i = 0; i < col.length; i++) cx.lineTo(i * step, level + off + col[i] * amp + (calm ? 0 : Math.sin(i * .11 + time * 1.3 + phase) * 4));
    cx.lineTo(W, H); cx.closePath(); cx.fillStyle = fill; cx.fill();
  }
  let gBack, gFront, gKey = '';
  function draw() {
    const heat = clamp((power - 9) / 8, 0, 1), key = W + '|' + H + '|' + (level / 6 | 0) + '|' + power;
    if (key !== gKey) {
      gKey = key;
      const mix = (a, b) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * heat)).join()}`;
      gFront = cx.createLinearGradient(0, level, 0, H);
      gFront.addColorStop(0, mix([214, 105, 232], [255, 84, 118]) + ')'); gFront.addColorStop(1, 'rgb(74,30,122)');
      gBack = mix([236, 170, 246], [255, 164, 170]) + ')';
    }
    const sx = shake ? (Math.random() - .5) * shake : 0, sy = shake ? (Math.random() - .5) * shake : 0;
    cx.setTransform(dpr, 0, 0, dpr, sx * dpr, sy * dpr);
    cx.clearRect(-30, -30, W + 60, H + 60);
    cx.globalAlpha = .75; liquid(-15, .6, 2, gBack); cx.globalAlpha = 1;
    for (const t of toys) if (!t.hold) toy(t);
    cx.globalAlpha = .58; liquid(0, 1, 0, gFront); cx.globalAlpha = 1;
    // lit edge of the surface
    cx.beginPath();
    for (let i = 0; i < col.length; i++) cx.lineTo(i * step, level + col[i] + (calm ? 0 : Math.sin(i * .11 + time * 1.3) * 4));
    cx.strokeStyle = 'rgba(255,255,255,.75)'; cx.lineWidth = 3; cx.stroke();
    cx.lineWidth = 2; cx.strokeStyle = 'rgba(255,255,255,.6)';
    for (const b of bubs) { cx.beginPath(); cx.arc(b.x, b.y, b.r, 0, 7); cx.fillStyle = 'rgba(255,255,255,.16)'; cx.fill(); cx.beginPath(); cx.arc(b.x, b.y, b.r * .68, 3.4, 4.6); cx.stroke(); }
    for (const r of rings) { cx.globalAlpha = 1 - r.t; cx.beginPath(); cx.ellipse(r.x, surf(r.x), r.r * (1 + r.t * 2), r.r * .4 * (1 + r.t), 0, 0, 7); cx.stroke(); }
    cx.globalAlpha = 1; cx.fillStyle = heat > .5 ? '#ff6d8e' : '#d269e6';
    for (const p of drops) { cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 7); cx.fill(); }
    for (const t of toys) if (t.hold) toy(t, 1.1);
  }
  function toy(t, s = 1) {
    if (!t.img.complete) return;
    cx.save(); cx.translate(t.x, t.y); cx.rotate(t.a); cx.scale(s, s); cx.drawImage(t.img, -t.R, -t.R, t.R * 2, t.R * 2); cx.restore();
  }

  let acc = 0;
  whileVisible(vat, dt => {
    time += dt; boil = Math.max(0, boil - dt); shake = boil > 0 && !calm ? 9 * Math.min(1, boil) : 0;
    const e = power / 17;
    if (!calm && bubs.length < 90 && Math.random() < dt * (1.6 + e * e * 26 + (boil > 0 ? 60 : 0))) bubs.push({ x: Math.random() * W, y: H + 20, r: 3 + Math.random() * (6 + e * 13), p: Math.random() * 7 });
    acc = Math.min(acc + dt, .05);
    while (acc > 1 / 120) { sim(1 / 120); acc -= 1 / 120; }
    draw();
  });

  /* ---- hands ---- */
  const at = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const under = (x, y) => toys.findLast(t => Math.hypot(t.x - x, t.y - y) < t.R * 1.08);
  let held = null, px = 0, py = 0, pt = 0, moved = 0;
  // Let the page scroll on touch, unless the finger is on a toy.
  cv.addEventListener('touchstart', e => { const r = cv.getBoundingClientRect(), f = e.touches[0]; if (under(f.clientX - r.left, f.clientY - r.top)) e.preventDefault(); }, { passive: false });
  cv.addEventListener('pointerdown', e => {
    const [x, y] = at(e), t = under(x, y); px = x; py = y; pt = e.timeStamp; moved = 0;
    if (t) { held = t; t.hold = true; t.vx = t.vy = 0; t.ox = t.x - x; t.oy = t.y - y; cv.setPointerCapture(e.pointerId); cv.style.cursor = 'grabbing'; SFX.play('grab'); SFX.buzz(8); }
    else if (y > surf(x) - 20) { hit(x, 620, 5); splash(x, 420); SFX.play('plop', .45); }
  });
  cv.addEventListener('pointermove', e => {
    const [x, y] = at(e), dt = Math.max(4, e.timeStamp - pt) / 1000, vx = (x - px) / dt, vy = (y - py) / dt;
    if (held) {
      moved += Math.hypot(x - px, y - py);
      held.x = clamp(x + held.ox, held.R, W - held.R); held.y = clamp(y + held.oy, held.R * .5, H - held.R);
      held.vx = held.vx * .6 + clamp(vx, -2600, 2600) * .4; held.vy = held.vy * .6 + clamp(vy, -2600, 2600) * .4; held.w += vx * .00035;
    } else {
      if (Math.abs(y - surf(x)) < 60) hit(x, clamp(vy * .16 + Math.abs(vx) * .05, -170, 170), 3);
      cv.style.cursor = under(x, y) ? 'grab' : '';
    }
    px = x; py = y; pt = e.timeStamp;
  });
  const drop = e => {
    if (!held) return;
    const t = held; held = null; t.hold = false; cv.style.cursor = '';
    if (e.timeStamp - pt > 90) t.vx = t.vy = 0;
    if (Math.hypot(t.vx, t.vy) > 500) SFX.play('fling');
    if (e.type === 'pointerup' && moved < 6) { SFX.play('pop', t.i); goTo(t.id); }
  };
  cv.addEventListener('pointerup', drop); cv.addEventListener('pointercancel', drop);
  function goTo(id) { document.getElementById(id).scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' }); }

  /* ---- dial ---- */
  const ang = v => -135 + (v - 1) / 16 * 270;
  $('.ticks', dial).innerHTML = Array.from({ length: 17 }, (_, i) => `<line x1="100" y1="${i % 4 ? 11 : 5}" x2="100" y2="20" transform="rotate(${ang(i + 1)} 100 100)"/>`).join('');
  const tickEls = $$('line', dial);
  function set(v, quiet) {
    v = clamp(Math.round(v), 1, 17); const ch = v !== power; power = v;
    cap.style.setProperty('--a', ang(v) + 'deg'); out.textContent = v + 'x';
    dial.setAttribute('aria-valuenow', v); dial.setAttribute('aria-valuetext', v + 'x');
    tickEls.forEach((t, i) => t.classList.toggle('lit', i < v));
    giant.forEach((g, i) => { g.style.fontVariationSettings = `"wdth" ${78 + v * 2.3}, "wght" ${620 + v * 16}`; g.style.transitionDelay = i * 35 + 'ms'; });
    if (ch && !quiet) { SFX.play('detent', v); SFX.buzz(v === 17 ? [30, 30, 90] : 6); if (v === 17) over(); }
  }
  let cooling;
  function over() {
    boil = 2.3; SFX.play('boil'); clearTimeout(cooling);
    if (!calm) for (const t of toys) { t.vy -= 700 + Math.random() * 900; t.vx += (Math.random() - .5) * 1200; t.w += (Math.random() - .5) * 16; }
    dial.classList.add('hot');
    // the dial winds itself back down, one click at a time
    const wind = () => { if (dialing) { cooling = setTimeout(wind, 400); return; } if (power > 4) { set(power - 1); cooling = setTimeout(wind, 70); } else dial.classList.remove('hot'); };
    cooling = setTimeout(wind, 2500);
  }
  let dialing = false, fine = 0, pa = 0;
  const angle = e => { const r = dial.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI; };
  drag(dial, {
    start(e) { dialing = true; fine = power; pa = angle(e); dial.focus({ preventScroll: true }); SFX.play('down'); clearTimeout(cooling); },
    move(e) { const a = angle(e); let d = a - pa; if (d > 180) d -= 360; if (d < -180) d += 360; pa = a; fine = clamp(fine + d / 270 * 16, 1, 17); if (Math.round(fine) !== power) set(fine); },
    end() { dialing = false; SFX.play('up'); if (power === 17) { const b = boil; cooling = setTimeout(() => { if (power === 17) { set(4); dial.classList.remove('hot'); } }, Math.max(600, b * 1000)); } }
  });
  dial.addEventListener('keydown', e => {
    const d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 4, PageDown: -4 }[e.key];
    if (d) set(power + d); else if (e.key === 'Home') set(1); else if (e.key === 'End') set(17); else return;
    e.preventDefault();
  });
  set(4, true);
}
