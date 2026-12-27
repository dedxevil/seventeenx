/* GoodScroll: a feed where every swipe is a new micro-game. */
{
  const rig = $('#rigScroll'), phone = $('.phone', rig), screen = $('.feed', rig), nextKey = $('.next', rig), streakEl = $('#streak'), say = $('.sr', rig);
  const rnd = (a, b) => a + Math.random() * (b - a);

  /* each game: build(stage, api) returns { frame(dt), tap(target) } */
  const GAMES = [
    { name: 'Stop it on yellow', bg: '#4a2e6f', build(el, api) {
      const z = rnd(18, 82); let t = rnd(0, 6), x = 0;
      el.innerHTML = `<div class="g-bar"><i style="left:${z}%"></i><b></b></div>`; const b = $('b', el);
      return { frame(dt) { t += dt * 2.7; x = 50 + Math.sin(t) * 48; b.style.left = x + '%'; }, tap() { Math.abs(x - z) < 9.5 ? api.win('Bullseye') : api.lose('Missed'); } };
    } },
    { name: 'Pop them all', bg: '#0f8f6a', build(el, api) {
      const D = Array.from({ length: 6 }, (_, i) => ({ x: 20 + i % 3 * 30, y: i < 3 ? 26 : 68, p: rnd(0, 6), i }));
      el.innerHTML = D.map(d => `<button type="button" class="g-dot" aria-label="Bubble ${d.i + 1}" style="left:${d.x}%;top:${d.y}%"></button>`).join('');
      const B = $$('button', el); let t = 0, left = 6;
      return { frame(dt) { t += dt; D.forEach((d, i) => B[i].style.transform = `translate(-50%,-50%) translate(${Math.sin(t * 2 + d.p) * 13}px,${Math.cos(t * 1.6 + d.p) * 22}px)`); },
        tap(b) { const i = B.indexOf(b); if (i < 0 || b.disabled) return; b.disabled = true; SFX.play('pop', 6 - left); SFX.buzz(8); if (!--left) api.win('All popped'); } };
    } },
    { name: 'Tap when it turns green', bg: '#c42a3c', build(el, api) {
      el.innerHTML = '<div class="g-lamp">Wait</div>'; const l = el.firstChild; let t = rnd(1.1, 2.8), at = 0;
      return { frame(dt) { if (!at && (t -= dt) <= 0) { at = performance.now(); l.classList.add('go'); l.textContent = 'Tap!'; SFX.play('detent', 12); } }, tap() { at ? api.win(Math.round(performance.now() - at) + ' ms') : api.lose('Too soon'); } };
    } },
    { name: 'Find the odd one', bg: '#1f3fb8', build(el, api) {
      const odd = Math.random() * 9 | 0, h = rnd(0, 360) | 0;
      el.innerHTML = `<div class="g-grid">${Array.from({ length: 9 }, (_, i) => `<button type="button" aria-label="Tile ${i + 1}" style="background:hsl(${h} 85% ${i === odd ? 78 : 65}%)"></button>`).join('')}</div>`;
      const B = $$('button', el);
      return { tap(b) { const i = B.indexOf(b); if (i < 0) return; i === odd ? api.win('Sharp eyes') : api.lose('Not that one'); } };
    } },
    { name: 'Hop the spikes', bg: '#2a1245', build(el, api) {
      el.innerHTML = '<canvas width="280" height="300"></canvas>'; const c = el.firstChild.getContext('2d'), F = 232;
      let y = F, v = 0, d = 0, a = 0; const S = [330, 540, 720, 940];
      const paint = () => {
        c.clearRect(0, 0, 280, 300); c.fillStyle = '#7440b0'; c.fillRect(0, F + 16, 280, 60); c.fillStyle = '#ff5a5f';
        for (const s of S) { const x = s - d; c.beginPath(); c.moveTo(x - 13, F + 16); c.lineTo(x, F - 16); c.lineTo(x + 13, F + 16); c.fill(); }
        c.save(); c.translate(58, y); c.rotate(a); c.fillStyle = '#ffdd00'; c.beginPath(); c.roundRect(-16, -16, 32, 32, 8); c.fill(); c.fillStyle = '#2a1245'; c.fillRect(1, -7, 4, 8); c.fillRect(9, -7, 4, 8); c.restore();
      };
      paint();
      return { frame(dt) {
        d += 175 * dt; v += 1900 * dt; y = Math.min(F, y + v * dt); if (y >= F) { v = 0; a = 0; } else a += 5 * dt; paint();
        if (S.some(s => Math.abs(s - d - 58) < 19 && y > F - 24)) api.lose('Ouch'); else if (d > S[3]) api.win('Cleared');
      }, tap() { if (y >= F) { v = -640; SFX.play('fling'); } } };
    } }
  ];

  const cards = new Map(); let p = 0, vel = 0, target = 0, held = false, streak = 0, active = null, ticks = 0;
  const mod = n => ((n % GAMES.length) + GAMES.length) % GAMES.length;
  function fill(card) {
    const G = GAMES[mod(card.i)]; card.state = 'play'; card.el.classList.remove('done', 'won');
    const end = (won, txt) => {
      if (card.state !== 'play') return; card.state = won ? 'won' : 'lost'; card.rest = performance.now();
      card.el.classList.add('done'); card.el.classList.toggle('won', won);
      $('.verdict b', card.el).textContent = txt; $('.verdict span', card.el).textContent = won ? 'Swipe up for the next game' : 'Tap to try again, or swipe up';
      streak = won ? streak + 1 : 0; streakEl.textContent = streak; say.textContent = txt;
      SFX.play(won ? 'win' : 'err'); SFX.buzz(won ? [15, 30, 15] : 50);
      if (won && !calm) streakEl.animate([{ transform: 'scale(1.8) rotate(-12deg)' }, { transform: 'none' }], { duration: 380, easing: spring });
    };
    card.game = G.build($('.stage', card.el), { win: t => end(true, t), lose: t => end(false, t) });
  }
  function sync() {
    const near = Math.round(p);
    for (let i = near - 1; i <= near + 1; i++) if (!cards.has(i)) {
      const G = GAMES[mod(i)], el = document.createElement('div'); el.className = 'reelgame'; el.style.background = G.bg;
      el.innerHTML = `<h4>${G.name}</h4><div class="stage"></div><div class="verdict"><b></b><span></span></div>`; screen.append(el);
      const c = { i, el }; cards.set(i, c); fill(c);
    }
    for (const [i, c] of cards) {
      if (Math.abs(i - near) > 1) { c.el.remove(); cards.delete(i); continue; }
      const o = i - p; c.el.style.transform = `translateY(${o * 100}%) scale(${1 - Math.min(1, Math.abs(o)) * .08})`; c.el.inert = i !== near;
    }
    active = cards.get(near);
  }
  function go(d) { target = Math.round(target) + d; SFX.play('fling'); SFX.buzz(8); }
  sync();

  whileVisible(phone, dt => {
    const before = p;
    if (!held) { if (calm) { p = target; vel = 0; } else { vel += (target - p) * 210 * dt; vel *= Math.exp(-21 * dt); p += vel * dt; if (Math.abs(target - p) < .001 && Math.abs(vel) < .01) { p = target; vel = 0; } } }
    if (Math.round(before) !== Math.round(p)) SFX.play('stop', 1);
    const k = Math.floor(p * 7); if (k !== ticks) { ticks = k; if (held) SFX.play('ratchet', .5); }
    sync();
    phone.style.setProperty('--t', clamp((p - before) / dt * -1.6, -9, 9) + 'deg');
    if (Math.abs(p - active.i) < .04 && !held && active.state === 'play') active.game.frame?.(dt);
  });

  const tap = t => { if (active.state === 'play') active.game.tap(t); else if (active.state === 'lost' && performance.now() - active.rest > 350) { fill(active); SFX.play('up'); } };
  let y0 = 0, p0 = 0, ly = 0, lt = 0, sp = 0, moved = false, hit = null;
  drag(screen, {
    start(e) { y0 = ly = e.clientY; lt = e.timeStamp; p0 = p; sp = 0; moved = false; hit = e.target; SFX.play('hover'); },
    move(e) {
      if (!moved && Math.abs(e.clientY - y0) > 10) { moved = held = true; }
      if (!moved) return;
      sp = sp * .5 + (ly - e.clientY) / Math.max(4, e.timeStamp - lt) * .5; ly = e.clientY; lt = e.timeStamp;
      p = clamp(p0 + (y0 - e.clientY) / screen.clientHeight, p0 - 1, p0 + 1); vel = 0;
    },
    end(e) {
      if (!moved) { if (e.type === 'pointerup') tap(hit.closest('button') || hit); return; }
      held = false; const base = Math.round(p0), dir = Math.abs(sp) > .35 ? Math.sign(sp) : Math.abs(p - p0) > .28 ? Math.sign(p - p0) : 0;
      target = base; if (dir) go(dir);
    }
  });
  // keyboard and assistive tech clicks arrive with detail 0; pointer taps are handled above
  screen.addEventListener('click', e => { if (!e.detail) tap(e.target.closest('button') || e.target); });
  phone.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); go(e.key === 'ArrowDown' ? 1 : -1); }
    else if (e.key === ' ' && e.target === phone) { e.preventDefault(); if (!e.repeat) tap(phone); }
  });
  nextKey.addEventListener('click', () => go(1));
}
