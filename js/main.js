/* Page-wide behaviour: sound switch, button feel, stretchy titles, glassware. */

/* Paste the full profile URLs here to turn the dedrevil plate into links. */
const SOCIAL = { X: '', Instagram: '' };

/* sound switch */
{
  const b = $('#sound'), paint = () => b.setAttribute('aria-checked', SFX.on);
  const flip = () => { const v = !SFX.on; if (v) { SFX.set(true); SFX.play('rocker', true); } else { SFX.play('rocker', false); setTimeout(() => SFX.set(false), 90); } setTimeout(paint, v ? 0 : 95); };
  b.addEventListener('click', flip); paint();
  addEventListener('keydown', e => {
    if (e.target.matches('input') || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key.toLowerCase() === 'm') flip();
    if (e.key >= '1' && e.key <= '8') ring($$('#glass button')[e.key - 1], e.key - 1);
  });
}

/* projects whose domain does not resolve right now: remove data-down in the HTML to bring the button back */
$$('a[data-down]').forEach(a => { const s = document.createElement('span'); s.className = 'down'; s.textContent = 'Full site offline for now. This one works.'; a.replaceWith(s); });

/* every key has a press and a release */
$$('.key').forEach(k => {
  k.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') SFX.play('hover'); });
  k.addEventListener('pointerdown', () => { SFX.play('down'); SFX.buzz(8); });
  k.addEventListener('pointerup', () => SFX.play('up'));
  k.addEventListener('keydown', e => { if (e.key === 'Enter') SFX.play('down'); });
});

/* titles squash and stretch around the pointer */
$$('.flex').forEach(h => {
  const txt = h.textContent; h.setAttribute('aria-label', txt);
  h.innerHTML = [...txt].map(c => `<span aria-hidden="true">${c === ' ' ? '&nbsp;' : c}</span>`).join('');
  if (calm) return;
  const L = $$('span', h); let last = -1;
  h.addEventListener('pointermove', e => {
    const r = h.getBoundingClientRect(), x = (e.clientX - r.left) / Math.max(1, L.at(-1).getBoundingClientRect().right - r.left) * L.length;
    L.forEach((s, i) => { const d = Math.abs(i + .5 - x), w = Math.exp(-d * d / 2.2); s.style.fontVariationSettings = `"wdth" ${72 + w * 78}, "wght" ${620 + w * 280}`; });
    const n = clamp(x | 0, 0, L.length - 1); if (n !== last) { last = n; SFX.play('fader', n / L.length); }
  });
  h.addEventListener('pointerleave', () => { last = -1; L.forEach(s => s.style.fontVariationSettings = ''); });
});

/* machines drop onto the bench the first time they are seen */
if (!calm) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    e.target.animate([{ transform: 'translateY(-70px) rotate(-3deg)', easing: 'cubic-bezier(.5,0,.9,.6)' }, { transform: 'translateY(0) rotate(0) scale(1.03,.95)', offset: .42 }, { transform: 'translateY(-12px) rotate(.8deg)', offset: .66 }, { transform: 'none' }], { duration: 620 });
    setTimeout(() => SFX.play('land'), 250);
  }), { threshold: .35 });
  $$('.rig').forEach(r => io.observe(r));
}

/* playable glassware */
const SHAPES = [
  ['M38 8h24v52l30 84q6 20-14 20H22q-20 0-14-20l30-84z', .5], ['M36 8h28v132q0 24-14 24t-14-24z', .72], ['M40 8h20v58a50 50 0 1 1-20 0z', .45], ['M14 30h72v122q0 12-12 12H26q-12 0-12-12z', .62],
  ['M40 8h20v66l28 70q6 20-12 20H24q-18 0-12-20l28-70z', .38], ['M34 8h32v136q0 20-16 20t-16-20z', .55], ['M41 8h18v52a52 52 0 1 1-18 0z', .6], ['M18 44h64v108q0 12-12 12H30q-12 0-12-12z', .42]];
const LIQ = ['#ff5a5f', '#ffdd00', '#2fc98b', '#d269e6', '#8fd2ff', '#ff9a3d', '#8be05a', '#ffc2f4'];
const glass = $('#glass');
glass.innerHTML = SHAPES.map(([d, l], i) => `<button type="button" aria-label="Glass ${i + 1}"><svg viewBox="0 0 100 172"><clipPath id="g${i}"><path d="${d}"/></clipPath><path d="${d}" fill="#fff" fill-opacity=".14"/><g clip-path="url(#g${i})"><g class="liq"><path d="M-60 ${172 - l * 150}h220v240h-220z" fill="${LIQ[i]}"/><path d="M-60 ${172 - l * 150}h220v7h-220z" fill="#fff" fill-opacity=".5"/></g></g><path d="${d}" fill="none" stroke="#fff" stroke-width="4.5" stroke-linejoin="round"/><path d="M${i % 4 === 3 ? 10 : 32} ${i === 3 ? 30 : i === 7 ? 44 : 8}h${i % 4 === 3 ? 80 : 36}" stroke="#fff" stroke-width="7" stroke-linecap="round"/></svg></button>`).join('');
function ring(b, i) {
  if (!b) return; SFX.play('glass', i); SFX.buzz(5); if (calm) return;
  const s = i % 2 ? 1 : -1;
  b.firstChild.animate([{ transform: 'none' }, { transform: `rotate(${9 * s}deg)` }, { transform: `rotate(${-6 * s}deg)` }, { transform: `rotate(${3 * s}deg)` }, { transform: 'none' }], { duration: 700, easing: 'ease-out' });
  $('.liq', b).animate([{ transform: 'none' }, { transform: `rotate(${-20 * s}deg)` }, { transform: `rotate(${14 * s}deg)` }, { transform: `rotate(${-8 * s}deg)` }, { transform: `rotate(${3 * s}deg)` }, { transform: 'none' }], { duration: 1300, easing: 'ease-out' });
}
{
  let over = -1; const B = $$('button', glass);
  const strum = e => { const n = B.findIndex(b => { const r = b.getBoundingClientRect(); return e.clientX >= r.left && e.clientX < r.right && e.clientY >= r.top && e.clientY <= r.bottom; }); if (n !== over) { over = n; if (n >= 0) ring(B[n], n); } };
  glass.addEventListener('pointerdown', e => { over = -1; strum(e); });
  glass.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' || e.buttons) strum(e); });
  glass.addEventListener('pointerleave', () => over = -1);
  B.forEach((b, i) => b.addEventListener('click', e => { if (!e.detail) ring(b, i); }));
}

/* social plate */
{ const l = Object.entries(SOCIAL).filter(([, u]) => u); if (l.length) $('#social').innerHTML = '<b>dedrevil</b> on ' + l.map(([n, u]) => `<a href="${u}" rel="me">${n}</a>`).join(' and '); }
