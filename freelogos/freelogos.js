/* The logo wall. When one is taken, add its number to SOLD in ../js/common.js. */
{
  const wall = $('#wall'), dlg = $('#viewer'), src = n => `img/${String(n).padStart(3, '0')}.webp`;
  wall.innerHTML = Array.from({ length: LOGOS }, (_, i) => { const n = i + 1, s = SOLD.includes(n); return `<li><button type="button" data-n="${n}" class="${s ? 'sold' : ''}" aria-label="Logo ${n}${s ? ', sold' : ''}"><img src="${src(n)}" width="480" height="480" alt="" ${n > 24 ? 'loading="lazy"' : ''} decoding="async"></button></li>`; }).join('');
  const B = $$('button', wall); let cur = 1;
  const cols = () => getComputedStyle(wall).gridTemplateColumns.split(' ').length;
  const order = () => $$('button', wall).map(b => +b.dataset.n);
  B.forEach(b => {
    b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') SFX.play('fader', ([...wall.children].indexOf(b.parentElement) % cols()) / cols()); });
    b.addEventListener('pointerdown', () => { SFX.play('down'); SFX.buzz(8); });
    b.addEventListener('click', () => open(+b.dataset.n));
  });

  function fill(n) {
    cur = n; const s = SOLD.includes(n); $$('img', dlg).forEach(i => i.src = src(n)); $('#vImg').alt = `Logo ${n}`;
    $('#vName').textContent = `Logo ${n}`; $('#vNote').textContent = s ? 'This one has found its business.' : 'Free for your business. Write to me and it can be yours.';
    const a = $('#vAsk'); a.hidden = s; a.href = `mailto:hola@17x.in?subject=${encodeURIComponent(`I'd like logo ${n}`)}&body=${encodeURIComponent(`Hi! I'd like logo ${n} from ${location.origin}${location.pathname}#${n}\n\nMy business: `)}`;
    history.replaceState(null, '', '#' + n);
    if (!calm) $('.v-tile').animate([{ transform: 'rotateY(-70deg) scale(.7)' }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.2,1.7,.4,1)' });
  }
  function open(n) { fill(n); if (!dlg.open) dlg.showModal(); SFX.play('pop', n % 12); }
  function step(d) { const o = order(); fill(o[(o.indexOf(cur) + d + o.length) % o.length]); SFX.play('stop', 1); SFX.buzz(8); }
  $('#vPrev').addEventListener('click', () => step(-1)); $('#vNext').addEventListener('click', () => step(1));
  $('.close', dlg).addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
  dlg.addEventListener('close', () => { SFX.play('up'); history.replaceState(null, '', location.pathname); $(`[data-n="${cur}"]`, wall)?.focus(); });
  const vm = $('.v-main'), tile = $('.v-tile');
  if (!calm) { vm.addEventListener('pointermove', e => { const r = vm.getBoundingClientRect(); tile.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 34 + 'deg'); tile.style.setProperty('--rx', (.5 - (e.clientY - r.top) / r.height) * 34 + 'deg'); }); vm.addEventListener('pointerleave', () => { tile.style.removeProperty('--rx'); tile.style.removeProperty('--ry'); }); }

  /* shuffle: every tile flies to its new home */
  $('#shuffle').addEventListener('click', () => {
    const li = [...wall.children], from = new Map(li.map(l => [l, l.getBoundingClientRect()]));
    for (let i = li.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [li[i], li[j]] = [li[j], li[i]]; }
    wall.append(...li); SFX.play('fling'); SFX.buzz([10, 30, 10]);
    if (calm) return;
    li.forEach((l, i) => { const a = from.get(l), b = l.getBoundingClientRect(); if (b.top > innerHeight + 200 && a.top > innerHeight + 200) return; const d = Math.min(i, 40) * 11; l.animate([{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px) rotate(${Math.random() * 60 - 30}deg)` }, { transform: 'none' }], { duration: 620, delay: d, fill: 'backwards', easing: 'cubic-bezier(.3,1.25,.5,1)' }); if (i < 24) setTimeout(() => SFX.play('knock', .35, .8 + i * .05), d + 430); });
  });
  const n = +location.hash.slice(1); if (n >= 1 && n <= LOGOS) open(n);
}
