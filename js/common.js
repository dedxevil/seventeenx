/* Shared by every page: sound switch, button feel, stretchy titles, logo catalogue. */

const LOGOS = 120;
const SOLD = [20, 41]; // logo numbers that have been taken

/* sound switch */
{
  const b = $('#sound');
  b.innerHTML = '<span class="rocker-cap"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path class="waves" d="M16 8.5a5 5 0 0 1 0 7M18.6 6a8.6 8.6 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path class="cross" d="m16.5 9.5 5 5m0-5-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span>';
  const paint = () => b.setAttribute('aria-checked', SFX.on);
  const flip = () => { const v = !SFX.on; if (v) { SFX.set(true); SFX.play('rocker', true); } else { SFX.play('rocker', false); setTimeout(() => SFX.set(false), 90); } setTimeout(paint, v ? 0 : 95); };
  b.addEventListener('click', flip); paint();
  addEventListener('keydown', e => { if (!e.target.matches('input') && !e.ctrlKey && !e.metaKey && !e.altKey && e.key.toLowerCase() === 'm') flip(); });
}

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
