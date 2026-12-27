/* The machines. Each block is self-contained. GoodScroll lives in goodscroll.js. */
const spring = 'cubic-bezier(.2,1.7,.4,1)';

/* 1. Toools: real tool names from toools.in */
{
  const NAMES = ['APR Calculator', 'UPI Link Generator', 'SIP Calculator', 'Image Compressor', 'SVG Converter', 'Image Pixelator', 'SQL Formatter', 'JWT Decoder', 'YAML to Go Structs', 'Password Generator', 'Merge PDFs', 'Split PDFs', 'Stamp PDF pages', 'WhatsApp Link Generator', 'Text to Morse Code', 'Scramble Words', 'DVD Screensaver', 'Fake Windows Update', 'Hacker Screen Simulator', 'Text Repeater'];
  const COL = ['#4a2e6f', '#fff', '#ffdd00', '#c4f5e9', '#ffc2f4'];
  const rig = $('#rigTools'), box = $('.toolbox', rig), tags = $('.tags', rig);
  box.innerHTML = `<svg viewBox="0 0 320 220" aria-hidden="true">
    <path d="M36 96h248v14H36z" fill="#7c3506"/>
    <g class="lid"><path d="M108 40V26q0-14 14-14h76q14 0 14 14v14" fill="none" stroke="#4a2e6f" stroke-width="13"/><path d="M36 100V62q0-22 22-22h204q22 0 22 22v38z" fill="#e4342f"/><path d="M36 84h248v16H36z" fill="#b81d2c"/><path d="M58 52h150" stroke="#ff8a76" stroke-width="6" stroke-linecap="round"/></g>
    <path d="M26 104h268v84q0 20-20 20H46q-20 0-20-20z" fill="#e4342f"/><path d="M26 168h268v20q0 20-20 20H46q-20 0-20-20z" fill="#b81d2c"/><path d="M26 104h268v12H26z" fill="#ff6a55"/>
    <g class="latch"><rect x="136" y="92" width="48" height="42" rx="8" fill="#ffdd00"/><path d="M136 120h48v6q0 8-8 8h-32q-8 0-8-8z" fill="#d99a00"/><rect x="150" y="104" width="20" height="10" rx="5" fill="#4a2e6f"/></g>
    <rect x="48" y="138" width="66" height="30" rx="5" fill="#fff"/><path d="M56 148h50M56 158h32" stroke="#4a2e6f" stroke-width="4" stroke-linecap="round"/></svg>`;
  let bag = [], n = 0;
  const SLOTS = [[-30, -31, -7], [30, -34, 6], [-3, -47, -2], [-31, -56, 5], [31, -60, -6], [0, -71, 3]];
  function throwOne(quiet) {
    if (!bag.length) bag = [...NAMES].sort(() => Math.random() - .5);
    const [x, y, r] = SLOTS[n % 6], el = document.createElement('span'), c = COL[n % 5];
    el.className = 'tag'; el.textContent = bag.pop(); el.style.cssText = `--b:${c};--t:${c === '#4a2e6f' ? '#fff' : '#2a1245'}`;
    tags.append(el);
    const w = rig.clientWidth, h = rig.clientHeight;
    const bx = clamp(x / 100 * w, -(w - el.offsetWidth) / 2 + 4, (w - el.offsetWidth) / 2 - 4), by = y / 100 * h * .86;
    const end = `translate(-50%,0) translate(${bx}px,${by}px) rotate(${r}deg)`;
    el.style.transform = end;
    if (!calm && !quiet) el.animate([
      { transform: 'translate(-50%,0) translate(0,60px) rotate(0) scale(.3)', easing: 'cubic-bezier(.2,.7,.5,1)' },
      { transform: `translate(-50%,0) translate(${bx * .7}px,${by - 70}px) rotate(${r * 9}deg) scale(1.12)`, offset: .45, easing: 'cubic-bezier(.5,0,.7,1)' },
      { transform: `translate(-50%,0) translate(${bx}px,${by + 8}px) rotate(${-r}deg)`, offset: .8 }, { transform: end }], 620);
    n++;
    const all = $$('.tag:not(.bye)', tags);
    if (all.length > 6) { const o = all[0]; o.classList.add('bye'); setTimeout(() => o.remove(), 400); }
  }
  let shut;
  box.addEventListener('click', () => {
    SFX.play('clank'); setTimeout(() => SFX.play('fling'), 60); setTimeout(() => SFX.play('knock', .5, 1.4), 480); SFX.buzz(14);
    box.classList.add('open'); clearTimeout(shut); shut = setTimeout(() => { box.classList.remove('open'); SFX.play('stop', 1); }, 700);
    throwOne();
  });
  requestAnimationFrame(() => { throwOne(true); throwOne(true); throwOne(true); });
}

/* 2. Free logos: a slot machine */
{
  const MARKS = [
    '<circle cx="34" cy="50" r="28"/><circle cx="68" cy="50" r="28" opacity=".55"/>', '<path d="M12 12h36v36H12zM52 52h36v36H52z"/><circle cx="70" cy="30" r="18"/>',
    '<path d="M50 6c4 28 16 40 44 44-28 4-40 16-44 44-4-28-16-40-44-44 28-4 40-16 44-44z"/>', '<path d="M10 88V12l40 38 40-38v76H68V56L50 74 32 56v32z"/>',
    '<path d="M50 8a42 42 0 1 0 42 42H70A20 20 0 1 1 50 30z"/><circle cx="76" cy="24" r="14"/>', '<path d="M8 70 50 10l42 60H66L50 46 34 70z"/><path d="M20 78h60v12H20z"/>',
    '<path d="M10 10h38v80H29a19 19 0 0 1-19-19z"/><path d="M52 10h19a19 19 0 0 1 0 38H52z"/><path d="M52 52h38v19a19 19 0 0 1-19 19H52z"/>', '<path d="M50 92C6 62 4 38 20 22c14-12 26-2 30 8 4-10 16-20 30-8 16 16 14 40-30 70z"/>',
    '<path d="M8 50a42 42 0 0 1 84 0z"/><path d="M20 58h60a30 30 0 0 1-60 0z"/>'];
  const WORDS = [['lumo', 60, 900], ['Kolam', 100, 500], ['NILA', 150, 800], ['pico', 130, 300], ['Bajji', 80, 900], ['orbit', 110, 700], ['MINT', 50, 900], ['Tuk', 150, 900], ['fern', 75, 400], ['Dosa', 120, 900]];
  const PALS = [['#ffdd00', '#4a2e6f'], ['#ff5a5f', '#fff3d6'], ['#c4f5e9', '#0b5b48'], ['#1a3cff', '#fff'], ['#ffc2f4', '#b0126b'], ['#2a1245', '#8be05a'], ['#fff', '#ff5a1f']];
  const rig = $('#rigLogos'), slot = $('.slot', rig), strips = $$('.strip', rig), lever = $('.lever', rig), knob = $('.lever button', rig), say = $('.sr', rig);
  const mark = m => `<div class="cell"><svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">${m}</svg></div>`;
  const word = ([w, wd, wg]) => `<div class="cell" style="font-variation-settings:'wdth' ${wd},'wght' ${wg}">${w}</div>`;
  let cur = [MARKS[0], WORDS[0]], busy = false, pal = 0;
  const paint = () => { slot.style.setProperty('--p', PALS[pal][0]); slot.style.setProperty('--q', PALS[pal][1]); };
  const show = () => { strips[0].innerHTML = mark(cur[0]); strips[1].innerHTML = word(cur[1]); };
  const other = (a, not) => { let v; do v = pick(a); while (v === not); return v; };
  show(); paint();
  async function spin() {
    if (busy) return; busy = true; slot.classList.remove('won');
    const next = [other(MARKS, cur[0]), other(WORDS, cur[1])];
    if (!calm) await Promise.all([0, 1].map(i => {
      const N = 12 + i * 9, src = i ? WORDS : MARKS, f = i ? word : mark, items = [next[i], ...Array.from({ length: N - 1 }, () => pick(src)), cur[i]];
      strips[i].innerHTML = items.map(f).join('');
      const ms = 850 + i * 650, an = strips[i].animate([{ transform: `translateY(${-N * 100 / (N + 1)}%)` }, { transform: 'translateY(0)' }], { duration: ms, easing: 'cubic-bezier(.25,.6,.25,1.06)' });
      for (let k = 0; k < N; k++) setTimeout(() => SFX.play('reel', i), ms * (1 - Math.pow(1 - k / N, .55)));
      return an.finished.then(() => { SFX.play('stop', i * 2); SFX.buzz(12); });
    }));
    cur = next; pal = (pal + 1 + Math.random() * (PALS.length - 1) | 0) % PALS.length; show(); paint(); slot.classList.add('won');
    SFX.play('win'); say.textContent = `New logo: ${cur[1][0]}`; busy = false;
  }
  let y0 = 0, pull = 0, dragged = false, notch = 0;
  drag(knob, {
    start(e) { if (busy) return false; y0 = e.clientY; pull = 0; notch = 0; dragged = false; lever.classList.add('held'); SFX.play('down'); },
    move(e) { pull = clamp((e.clientY - y0) / (lever.clientHeight * .6), 0, 1); if (pull > .06) dragged = true; lever.style.setProperty('--y', pull); const k = pull * 9 | 0; if (k !== notch) { notch = k; SFX.play('ratchet', pull); SFX.buzz(4); } },
    end() { lever.classList.remove('held'); lever.style.setProperty('--y', 0); SFX.play('stop', 2); if (dragged && pull > .5) spin(); }
  });
  knob.addEventListener('click', () => {
    if (dragged) { dragged = false; return; }
    lever.style.setProperty('--y', 1); for (let i = 0; i < 6; i++) setTimeout(() => SFX.play('ratchet', i / 6), i * 28);
    setTimeout(() => { lever.style.setProperty('--y', 0); spin(); }, 210);
  });
}

/* 3. NumSnake: eat numbers to reach 17, avoid the crosses */
{
  const rig = $('#rigSnake'), hh = $('.handheld', rig), cv = $('canvas', rig), c = cv.getContext('2d'), msg = $('.lcd-msg', rig), curEl = $('#cur');
  const GW = 17, GH = 11, S = 30, OPS = ['+1', '+2', '+3', '+4', '+5', '-1', '-2', '×2', '÷2'];
  let body, dir, next, val, food, bad, state = 'wait', acc = 0, shut = 0, crunch = 0;
  const free = () => { let p, tries = 0; do p = { x: Math.random() * GW | 0, y: Math.random() * GH | 0 }; while (tries++ < 200 && ([...body, ...food, ...bad].some(q => q.x === p.x && q.y === p.y) || (Math.abs(p.x - body[0].x) < 3 && Math.abs(p.y - body[0].y) < 3))); return p; };
  function reset() {
    body = [{ x: 8, y: 5 }, { x: 7, y: 5 }, { x: 6, y: 5 }]; dir = next = null; val = 1; food = []; bad = [];
    for (let i = 0; i < 7; i++) food.push({ ...free(), op: OPS[i % 5] }); food[5].op = '×2'; food[6].op = '-2';
    for (let i = 0; i < 6; i++) bad.push(free()); curEl.textContent = 1;
  }
  function say(t) { msg.innerHTML = t; msg.hidden = !t; }
  function steer(x, y) {
    if (state === 'over') { if (performance.now() - shut < 450) return; reset(); state = 'wait'; }
    if (dir && dir.x === -x && dir.y === -y) return;
    next = { x, y };
    if (state === 'wait') { if (x === -1) body.reverse(); dir = next; state = 'run'; say(''); }
  }
  function end(win) { state = 'over'; shut = performance.now(); SFX.play(win ? 'win' : 'lose'); SFX.buzz(win ? [20, 40, 20] : 80); say(win ? `You made ${val}!<br>Go again` : `Ouch. You got to ${val}<br>Go again`); }
  function tick() {
    dir = next; const h = { x: (body[0].x + dir.x + GW) % GW, y: (body[0].y + dir.y + GH) % GH };
    if (bad.some(b => b.x === h.x && b.y === h.y) || body.slice(0, -1).some(b => b.x === h.x && b.y === h.y)) return end(false);
    body.unshift(h); SFX.play('step');
    const i = food.findIndex(f => f.x === h.x && f.y === h.y);
    if (i >= 0) {
      const o = food[i].op, k = +o.slice(1);
      val = Math.max(0, o[0] === '+' ? val + k : o[0] === '-' ? val - k : o[0] === '×' ? val * k : Math.floor(val / k));
      curEl.textContent = val; crunch = 1; SFX.play('eat', Math.min(val, 20)); SFX.buzz(10);
      if (!calm) curEl.animate([{ transform: 'scale(1.7)' }, { transform: 'none' }], { duration: 260, easing: spring });
      food.splice(i, 1); food.push({ ...free(), op: pick(OPS) });
      if (val >= 17) return end(true);
    }
    while (body.length > 3 + Math.min(val, 17) / 2) body.pop();
  }
  const COLS = { '+': '#2fc98b', '-': '#ff5a5f', '×': '#ffdd00', '÷': '#8fd2ff' };
  function draw(t) {
    c.fillStyle = '#201236'; c.fillRect(0, 0, 510, 330); c.fillStyle = '#2b1a47';
    for (let y = 0; y < GH; y++) for (let x = y % 2; x < GW; x += 2) c.fillRect(x * S, y * S, S, S);
    c.lineCap = 'round'; c.strokeStyle = '#ff5a5f'; c.lineWidth = 6;
    for (const b of bad) { const x = b.x * S + 15, y = b.y * S + 15; c.beginPath(); c.moveTo(x - 7, y - 7); c.lineTo(x + 7, y + 7); c.moveTo(x + 7, y - 7); c.lineTo(x - 7, y + 7); c.stroke(); }
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '700 16px Onest, sans-serif';
    food.forEach((f, i) => { const x = f.x * S + 15, y = f.y * S + 15, r = 14.5 + (calm ? 0 : Math.sin(t * 4 + i) * 1); c.fillStyle = COLS[f.op[0]]; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.fillStyle = '#201236'; c.fillText(f.op, x, y + 1); });
    for (let i = body.length; i--;) { const b = body[i]; c.fillStyle = i ? (i % 2 ? '#ff9a3d' : '#ffb86b') : '#ffdd00'; const p = i ? 3 : 1 - crunch * 4; c.beginPath(); c.roundRect(b.x * S + p, b.y * S + p, S - p * 2, S - p * 2, 9); c.fill(); }
    const h = body[0], d = dir || { x: 1, y: 0 }; c.fillStyle = '#201236';
    for (const s of [-1, 1]) { c.beginPath(); c.arc(h.x * S + 15 + d.x * 5 + d.y * s * 6, h.y * S + 15 + d.y * 5 + d.x * s * 6, 3.2, 0, 7); c.fill(); }
  }
  reset(); draw(0);
  whileVisible(hh, (dt, t) => { crunch = Math.max(0, crunch - dt * 6); if (state === 'run') { acc += dt; if (acc > .15) { acc = 0; tick(); } } draw(t); });
  const KEYS = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
  hh.addEventListener('keydown', e => { const k = KEYS[e.key]; if (!k) return; e.preventDefault(); steer(...k); const b = $(`[data-d="${k}"]`, hh); b.classList.add('on'); setTimeout(() => b.classList.remove('on'), 110); SFX.play('down'); });
  $$('.dpad button', hh).forEach(b => { const go = () => steer(...b.dataset.d.split(',').map(Number)); b.addEventListener('pointerdown', () => { SFX.play('down'); SFX.buzz(6); go(); }); b.addEventListener('pointerup', () => SFX.play('up')); b.addEventListener('click', e => { if (!e.detail) go(); }); });
  let sx, sy;
  drag($('.lcd', hh), { start(e) { sx = e.clientX; sy = e.clientY; }, move(e) { const x = e.clientX - sx, y = e.clientY - sy; if (Math.hypot(x, y) < 22) return; sx = e.clientX; sy = e.clientY; Math.abs(x) > Math.abs(y) ? steer(Math.sign(x), 0) : steer(0, Math.sign(y)); } });
}

/* 4. Zelfy: an instant camera with a mind of its own */
{
  const LOOKS = [
    ['Pop art', '#ff5a5f', '#ffdd00', '#4a2e6f', '#fff', 'dots'], ['Blueprint', '#1d4ed8', '#1d4ed8', '#1d4ed8', '#dbe8ff', 'line'], ['Clay', '#ffc9a3', '#e58b5a', '#8a3f22', '#fff0e0', ''],
    ['Alien', '#201236', '#8be05a', '#4a9a25', '#ffdd00', 'alien'], ['Royalty', '#6b1f3a', '#f2b98a', '#2a1245', '#ffdd00', 'crown'], ['Pixel', '#8fd2ff', '#ffb48a', '#4a2e6f', '#fff', 'pixel']];
  const rig = $('#rigZelfy'), cam = $('.camera', rig), prints = $('.prints', rig), say = $('.sr', rig);
  cam.innerHTML = `<svg viewBox="0 0 320 230" aria-hidden="true">
    <rect x="16" y="34" width="288" height="180" rx="34" fill="#fff"/><path d="M16 150h288v30q0 34-34 34H50q-34 0-34-34z" fill="#dfe3f3"/>
    <path d="M16 118h288v10H16z" fill="#ff5a5f"/><path d="M16 128h288v10H16z" fill="#ffdd00"/><path d="M16 138h288v10H16z" fill="#2fc98b"/>
    <g class="shoot"><rect x="236" y="16" width="44" height="30" rx="10" fill="#ff5a5f"/><path d="M244 23h22" stroke="#ffb1b0" stroke-width="5" stroke-linecap="round"/></g><rect x="228" y="34" width="60" height="12" rx="6" fill="#c5cbe2"/>
    <rect x="36" y="54" width="62" height="38" rx="10" fill="#4a2e6f"/><path class="bulb" d="M42 60h50v26H42z" fill="#c4f5e9"/><rect x="232" y="60" width="46" height="34" rx="9" fill="#4a2e6f"/><path d="M240 68h14" stroke="#9f86c4" stroke-width="5" stroke-linecap="round"/>
    <circle cx="164" cy="116" r="70" fill="#c5cbe2"/><circle cx="160" cy="112" r="68" fill="#4a2e6f"/><circle cx="160" cy="112" r="52" fill="#2a1245"/><circle class="iris" cx="160" cy="112" r="34" fill="#7440b0"/><circle cx="160" cy="112" r="16" fill="#12061f"/><path d="M122 98a42 42 0 0 1 26-26" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none"/>
    <path d="m284 168 4 12 12 4-12 4-4 12-4-12-12-4 12-4z" fill="#ffdd00"/><rect x="60" y="196" width="200" height="9" rx="4.5" fill="#4a2e6f"/></svg>`;
  function face([, bg, skin, hair, lit, fx]) {
    const L = fx === 'line', s = L ? ` stroke="${lit}" stroke-width="2.5" stroke-linejoin="round"` : '';
    if (fx === 'pixel') {
      const M = ['..hhhhhh..', '.hhhhhhhh.', '.hhsssshh.', '.hssssssh.', '.hsessesh.', '.hssssssh.', '..ssmmss..', '...ssss...', '.wwwwwwww.', 'wwwwwwwwww'], P = { h: hair, s: skin, e: '#201236', m: '#e0455e', w: lit };
      return `<svg viewBox="0 0 100 100" shape-rendering="crispEdges"><path fill="${bg}" d="M0 0h100v100H0z"/>${M.map((r, y) => [...r].map((k, x) => P[k] ? `<path fill="${P[k]}" d="M${x * 10} ${y * 10}h10v10h-10z"/>` : '').join('')).join('')}</svg>`;
    }
    const al = fx === 'alien';
    return `<svg viewBox="0 0 100 100"><path fill="${bg}" d="M0 0h100v100H0z"/>
      ${fx === 'dots' ? Array.from({ length: 49 }, (_, i) => `<circle cx="${i % 7 * 16 + 3}" cy="${(i / 7 | 0) * 16 + 3}" r="4" fill="#ff8f7a"/>`).join('') : ''}${L ? Array.from({ length: 9 }, (_, i) => `<path d="M${i * 12} 0v100M0 ${i * 12}h100" stroke="#5b83ee" stroke-width=".6"/>`).join('') : ''}
      ${al ? `<path d="M36 24 26 6M64 24 74 6" stroke="${skin}" stroke-width="4"/><circle cx="26" cy="7" r="6" fill="${lit}"/><circle cx="74" cy="7" r="6" fill="${lit}"/>` : `<path fill="${hair}"${s} d="M22 62C14 22 34 12 52 13c24 0 34 18 27 50z"/>`}
      <path fill="${lit === '#fff' ? '#2fc98b' : L ? bg : al ? '#7440b0' : lit}"${s} d="M12 100c2-20 18-24 38-24s36 4 38 24z"/><path fill="${skin}"${s} d="M42 66h16v14q-8 6-16 0z"/>
      <path fill="${skin}"${s} d="${al ? 'M20 40c0-28 60-28 60 0 0 18-18 36-30 36S20 58 20 40z' : 'M29 42c0-18 42-18 42 0 0 20-8 32-21 32S29 62 29 42z'}"/>
      ${al ? '' : `<path fill="${hair}"${s} d="M27 46c0-20 12-26 26-26s22 10 20 26c-6-4-10-8-12-14-8 8-22 8-34 14z"/>`}
      ${al ? '<ellipse cx="38" cy="46" rx="9" ry="13" fill="#201236" transform="rotate(-18 38 46)"/><ellipse cx="62" cy="46" rx="9" ry="13" fill="#201236" transform="rotate(18 62 46)"/><circle cx="36" cy="41" r="3" fill="#fff"/><circle cx="60" cy="41" r="3" fill="#fff"/>' : `<circle cx="41" cy="49" r="3" fill="${L ? lit : '#201236'}"/><circle cx="59" cy="49" r="3" fill="${L ? lit : '#201236'}"/>`}
      <path d="M42 61q8 7 16 0" fill="none" stroke="${L ? lit : '#201236'}" stroke-width="3" stroke-linecap="round"/>${fx === 'crown' ? `<path d="M27 24 24 4l14 10L50 1l12 13L76 4l-3 20z" fill="${lit}"/>` : ''}</svg>`;
  }
  let i = 0, busy = false;
  function print(quiet) {
    const L = LOOKS[i++ % LOOKS.length], el = document.createElement('div'), tilt = (Math.random() * 14 - 7).toFixed(1), side = i % 2 ? 1 : -1;
    el.className = 'print'; el.innerHTML = `<div>${face(L)}</div><b>${L[0]}</b>`;
    $$('.print', prints).forEach(p => { if (p.dataset.old) { p.classList.add('bye'); setTimeout(() => p.remove(), 400); } else { p.dataset.old = 1; p.style.transform = `translate(-50%,0) translate(${p.dataset.side * Math.min(rig.clientWidth * .33, 210)}px,-6%) rotate(${p.dataset.side * 11}deg) scale(.86)`; } });
    el.dataset.side = side; el.style.transform = `translate(-50%,0) rotate(${tilt}deg)`; prints.append(el);
    if (!calm && !quiet) { el.animate([{ transform: 'translate(-50%,-92%)' }, { transform: 'translate(-50%,-6%)', offset: .82 }, { transform: `translate(-50%,0) rotate(${tilt}deg)` }], { duration: 1150, delay: 180, fill: 'backwards', easing: 'linear' }); el.firstChild.firstChild.animate([{ opacity: 0, filter: 'saturate(0)' }, { opacity: 0, offset: .4 }, { opacity: 1, filter: 'none' }], { duration: 2400, fill: 'backwards' }); }
    say.textContent = `Printed in the ${L[0]} look`;
  }
  cam.addEventListener('click', () => {
    if (busy) return; busy = true; setTimeout(() => busy = false, 900);
    SFX.play('shutter'); SFX.play('motor'); SFX.buzz([10, 60, 14]);
    if (!calm) { rig.classList.remove('flash'); void rig.offsetWidth; rig.classList.add('flash'); }
    print(); if (!calm) setTimeout(() => SFX.play('fling'), 1100);
  });
  print(true); print(true);
}

/* 5. Freeboard: faders drive a springy chart */
{
  const D = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], v = [34, 62, 48, 81, 70], p = v.map(() => 0), s = v.map(() => 0);
  const rig = $('#rigBoard'), wrap = $('.faders', rig), sum = $('#sum'), line = $('.line', rig), area = $('.area', rig);
  wrap.innerHTML = D.map((d, i) => `<div class="fd"><div class="track" role="slider" tabindex="0" aria-orientation="vertical" aria-label="${d}" aria-valuemin="0" aria-valuemax="100"><i></i></div><span>${d}</span></div>`).join('');
  const T = $$('.track', wrap);
  const set = (i, n, quiet) => { n = clamp(Math.round(n), 0, 100); if (n !== v[i] && !quiet && (n >> 2) !== (v[i] >> 2)) { SFX.play('fader', n / 100); SFX.buzz(3); } v[i] = n; T[i].style.setProperty('--v', n / 100); T[i].setAttribute('aria-valuenow', n); };
  T.forEach((t, i) => {
    set(i, v[i], true);
    const at = e => { const r = t.getBoundingClientRect(); set(i, (1 - (e.clientY - r.top - 14) / (r.height - 28)) * 100); };
    drag(t, { start(e) { SFX.play('down'); at(e); }, move: at, end() { SFX.play('up'); } });
    t.addEventListener('keydown', e => { const d = { ArrowUp: 4, ArrowRight: 4, ArrowDown: -4, ArrowLeft: -4 }[e.key]; if (d) { e.preventDefault(); set(i, v[i] + d); } });
  });
  function draw() {
    const P = p.map((y, i) => [50 + i * 100, 184 - y * 1.62]); P.unshift([-50, P[0][1] + 12]); P.push([550, P[5][1] - 8]);
    let d = `M${P[0]}`; for (let i = 0; i < P.length - 1; i++) { const [x, y] = P[i], [X, Y] = P[i + 1]; d += `C${x + 45} ${y} ${X - 45} ${Y} ${X} ${Y}`; }
    line.setAttribute('d', d); area.setAttribute('d', d + 'V200H-50z'); sum.textContent = Math.round(p.reduce((a, b) => a + b, 0) * 17).toLocaleString();
  }
  if (calm) v.forEach((n, i) => p[i] = n);
  draw();
  whileVisible(rig, dt => { for (let i = 0; i < 5; i++) { if (calm) { p[i] = v[i]; continue; } s[i] += (v[i] - p[i]) * 190 * dt; s[i] *= Math.exp(-9 * dt); p[i] += s[i] * dt; } draw(); });
}

/* 6. Patchcat: a rope-physics patch cable and an opinionated cat */
{
  const EP = [
    ['GET', '/fish', 200, 'happy', '{ "fish": "salmon",\n  "verdict": "purr" }', 1.15], ['GET', '/dog', 404, 'puzzled', '{ "error": "no such\n  animal here" }', .95],
    ['PUT', '/bath', 500, 'angry', '{ "error": "HISSS",\n  "retry": false }', .68], ['POST', '/nap', 201, 'sleepy', '{ "status": "zzz",\n  "hours": 17 }', .8]];
  const rig = $('#rigCat'), cat = $('.cat', rig), bay = $('.bay', rig), tape = $('.tape', rig), svg = $('.cable', rig), plug = $('.plug', svg), c1 = $('.c1', svg), c2 = $('.c2', svg);
  cat.innerHTML = `<svg viewBox="0 0 220 200"><path d="M24 98 30 22q1-13 14-4l38 32q28-6 56 0l38-32q13-9 14 4l6 76q6 92-86 92T24 98z" fill="#c4f5a8"/><path d="M196 104q4 86-86 86T24 104c16 66 156 66 172 0z" fill="#5fb534"/><path d="m44 36 5 34 24-20zM176 36l-5 34-24-20z" fill="#ff9fb4"/>
    <g class="eyes"><g class="e-happy"><path d="M58 96q14-20 28 0M134 96q14-20 28 0"/></g><g class="e-idle"><circle cx="72" cy="92" r="11"/><circle cx="148" cy="92" r="11"/></g><g class="e-puzzled"><circle cx="72" cy="92" r="15"/><circle cx="148" cy="94" r="7"/></g><g class="e-angry"><path d="m54 80 34 16M166 80l-34 16"/><circle cx="74" cy="101" r="7"/><circle cx="146" cy="101" r="7"/></g><g class="e-sleepy"><path d="M58 94h28M134 94h28"/></g></g>
    <clipPath id="catHead"><path d="M24 98 30 22q1-13 14-4l38 32q28-6 56 0l38-32q13-9 14 4l6 76q6 92-86 92T24 98z"/></clipPath><path d="M20 38 146 88 206 116" clip-path="url(#catHead)" fill="none" stroke="#1d1626" stroke-width="8"/>
    <g class="patch"><path d="M119 70q29-9 58 5 4 45-27 49-33-5-31-54z" fill="#1d1626"/><path d="M127 76q14-4 28-1" stroke="#5b4a72" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M148 84a12 11 0 0 1 7 20v6h-14v-6a12 11 0 0 1 7-20z" fill="#fff"/><circle cx="143.500" cy="96" r="3" fill="#1d1626"/><circle cx="152.500" cy="96" r="3" fill="#1d1626"/><path d="M148 105v5" stroke="#1d1626" stroke-width="2"/></g>
    <path d="m102 110 8 8 8-8z" fill="#ff5a7a"/><path class="mouth" d="M88 124q11 12 22 0 11 12 22 0"/><path class="yell" d="M80 122h60q-2 46-30 46t-30-46z"/><path d="M12 112l34 4M12 134l34-5M208 112l-34 4M208 134l-34-5" stroke="#1d1626" stroke-width="4" stroke-linecap="round"/></svg>`;
  bay.innerHTML = EP.map(([m, p]) => `<button type="button" aria-label="Send ${m} ${p}"><i></i><span><b>${m}</b> ${p}</span></button>`).join('');
  const jacks = $$('button', bay), holes = $$('i', bay), N = 15;
  let pts = null, home, W, H, plugged = -1, dragging = false, tp = null, slack = 1;
  function pos(i) { const a = holes[i].getBoundingClientRect(), r = rig.getBoundingClientRect(); return [a.left - r.left + a.width / 2, a.top - r.top + a.height / 2]; }
  function size() {
    W = rig.clientWidth; H = rig.clientHeight; const cr = cat.getBoundingClientRect(), r = rig.getBoundingClientRect(), b = bay.getBoundingClientRect();
    home = [cr.left - r.left + cr.width * .5, cr.bottom - r.top - 12];
    const rest = [Math.max(home[0] + 40, b.left - r.left - 24), home[1] - 4];
    size.rest = rest; if (!dragging) tp = plugged >= 0 ? pos(plugged) : [...rest];
    if (!pts) pts = Array.from({ length: N }, (_, i) => { const x = home[0] + (tp[0] - home[0]) * i / (N - 1), y = home[1]; return [x, y, x, y]; });
  }
  new ResizeObserver(size).observe(rig); size();
  function send(i) {
    const [m, p, code, mood, body, pitch] = EP[i];
    plugged = i; tp = pos(i); SFX.play('plug'); SFX.buzz(16); jacks.forEach((j, k) => j.classList.toggle('on', k === i));
    tape.textContent = `${m} ${p}\n...`; cat.className = 'cat';
    setTimeout(() => { if (plugged !== i) return; cat.className = 'cat ' + mood; tape.textContent = `${code} ${m} ${p}\n${body}`; SFX.play(code < 300 ? 'ok' : 'err'); SFX.play('meow', pitch); if (!calm) tape.animate([{ transform: 'translateY(14px)' }, { transform: 'none' }], { duration: 300, easing: spring }); }, 330);
  }
  function pull() { if (plugged >= 0) SFX.play('unplug'); plugged = -1; cat.className = 'cat'; jacks.forEach(j => j.classList.remove('on')); }
  jacks.forEach((j, i) => j.addEventListener('click', () => { if (plugged === i) { pull(); tp = [...size.rest]; } else send(i); }));
  const near = (x, y, m) => { let b = -1, bd = m; holes.forEach((_, i) => { const [a, c] = pos(i), d = Math.hypot(a - x, c - y); if (d < bd) { bd = d; b = i; } }); return b; };
  let hov = -1;
  drag(plug, {
    start(e) { e.preventDefault(); dragging = true; pull(); SFX.play('grab'); rig.classList.add('dragging'); },
    move(e) { const r = rig.getBoundingClientRect(); tp = [clamp(e.clientX - r.left, 10, W - 10), clamp(e.clientY - r.top, 30, H - 10)]; const h = near(tp[0], tp[1], 60); if (h !== hov) { hov = h; if (h >= 0) SFX.play('hover'); jacks.forEach((j, i) => j.classList.toggle('near', i === h)); } },
    end() { dragging = false; hov = -1; rig.classList.remove('dragging'); jacks.forEach(j => j.classList.remove('near')); const h = near(tp[0], tp[1], 60); if (h >= 0) send(h); else { tp = [...size.rest]; SFX.play('stop', 0); } }
  });
  let ex, ey;
  whileVisible(rig, dt => {
    if (plugged >= 0 && !dragging) tp = pos(plugged);
    if (ex === undefined) [ex, ey] = tp;
    const k = calm ? 1 : 1 - Math.exp(-dt * (dragging ? 40 : 15)); ex += (tp[0] - ex) * k; ey += (tp[1] - ey) * k;
    const len = Math.max(150, Math.hypot(ex - home[0], ey - home[1]) * 1.16) / (N - 1);
    for (const q of pts) { const vx = (q[0] - q[2]) * .975, vy = (q[1] - q[3]) * .975; q[2] = q[0]; q[3] = q[1]; q[0] += vx; q[1] += vy + 1500 * dt * dt; }
    for (let r = 0; r < 14; r++) {
      pts[0][0] = home[0]; pts[0][1] = home[1]; pts[N - 1][0] = ex; pts[N - 1][1] = ey - 32;
      for (let i = 0; i < N - 1; i++) { const a = pts[i], b = pts[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, f = (d - len) / d / 2; a[0] += dx * f; a[1] += dy * f; b[0] -= dx * f; b[1] -= dy * f; }
    }
    pts[0][0] = home[0]; pts[0][1] = home[1]; pts[N - 1][0] = ex; pts[N - 1][1] = ey - 32;
    for (const q of pts) if (q[1] > H - 8) q[1] = H - 8;
    let d = `M${pts[0][0]} ${pts[0][1]}`; for (let i = 1; i < N - 1; i++) d += `Q${pts[i][0]} ${pts[i][1]} ${(pts[i][0] + pts[i + 1][0]) / 2} ${(pts[i][1] + pts[i + 1][1]) / 2}`; d += `L${pts[N - 1][0]} ${pts[N - 1][1]}`;
    c1.setAttribute('d', d); c2.setAttribute('d', d); plug.setAttribute('transform', `translate(${ex} ${ey})`);
  });
}
