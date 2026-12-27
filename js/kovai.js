/* Coimbatore: the Ghats, Marudhamalai, a cotton mill, palms and a working wet grinder. */
{
  const box = $('#kovai');
  const tier = (i) => {
    const w = 74 - i * 9.5, y = 128 - i * 15, x = 214 - w / 2, C = ['#ff5a5f', '#ffdd00', '#2fc98b', '#8fd2ff', '#ff9a3d'];
    return `<path d="M${x} ${y}l3-12h${w - 6}l3 12z" fill="${C[i]}"/><path d="M${x + w * .66} ${y}l-1-12h${w * .34 - 2}l3 12z" fill="#2a1245" opacity=".22"/><path d="M${x - 2} ${y}h${w + 4}v3h-${w + 4}z" fill="#fff3d6"/>` +
      Array.from({ length: 5 - (i >> 1) }, (_, k, n = 5 - (i >> 1)) => `<rect x="${x + 7 + k * (w - 18) / (n - 1 || 1)}" y="${y - 9.500}" width="4" height="8" rx="2" fill="${k === n >> 1 ? '#2a1245' : '#fff3d6'}"/>`).join('');
  };
  const palm = (x, y, s, f) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})"><g class="palm"><path d="M-4 0Q0-50 14-92l7 2Q8-48 6 0z" fill="#8a4b2a"/><g fill="#138a5a"><path d="M17-92q-30-24-52 4 26-12 52-4zM17-92q-22-38-50-24 30 2 50 24z"/><path d="M17-92q-26 0-34 32 14-22 34-32z"/></g><g fill="#2fc98b"><path d="M17-92q30-24 52 4-26-12-52-4zM17-92q18-38 48-26-30 2-48 26z"/><path d="M17-92q26 0 32 32-12-22-32-32z"/></g><circle cx="13" cy="-87" r="5" fill="#ff9a3d"/><circle cx="22" cy="-86" r="5" fill="#d9701a"/></g></g>`;

  box.innerHTML = `<svg viewBox="0 0 560 300" aria-hidden="true">
    <circle cx="336" cy="112" r="84" fill="#ff9a3d"/><circle cx="336" cy="112" r="66" fill="#ffc531"/>
    <path d="M-28 300 46 144l34 26 52-72 44 50 40-34 60 62 48-74 50 58 42-40 58 64 40-34 46 50v100z" fill="#8a55c8"/>
    <path d="m132 98 44 50-20 14-14-18-10 22-22-6zM324 102l50 58-22 6-16-20-10 14-24-10zM80 170l52-72-16 60z" fill="#a878de"/>
    <path d="M-30 300Q50 188 150 168q66-38 128 2 70 34 140 22 80-14 142 30v78z" fill="#6a35a5"/>
    <g>${[0, 1, 2, 3, 4].map(tier).join('')}<path d="M193 56q0-15 21-15t21 15z" fill="#ffdd00"/><path d="M214 41h21q0 15 0 15h-14q2-9-7-15z" fill="#d99a00"/>${[200, 214, 228].map(x => `<path d="M${x} 28l3 8a4 4 0 1 1-6 0z" fill="#fff3d6"/>`).join('')}<path d="M174 131h80v36h-80z" fill="#fff3d6"/><path d="M228 131h26v36h-26z" fill="#e3cfae"/><path d="M203 167v-20a11 11 0 0 1 22 0v20z" fill="#2a1245"/></g>
    <g class="puffs" fill="#fff">${[0, 1, 2].map(i => `<g style="--d:${-i * 1.6}s"><circle cx="78" cy="112" r="11"/><circle cx="90" cy="106" r="13"/><circle cx="101" cy="114" r="10"/></g>`).join('')}</g>
    <path d="M80 124h19l5 118H75z" fill="#ff5a5f"/><path d="M92 124h7l5 118H92z" fill="#c42a3c"/><path d="M77 120h25v9H77zM77 146h24v7H77z" fill="#fff3d6"/>
    <path d="M10 238v-24l34-24v24l34-24v24l34-24v24l34-24v110H10z" fill="#ffc2f4"/><path d="M44 190v24l-34 0zM78 190v24H44zM112 190v24H78zM146 190v24h-34z" fill="#e58fd6"/><path d="M10 250h136v50H10z" fill="#d97cc9"/>
    ${[22, 52, 82, 112].map(x => `<path d="M${x} 226h20v16H${x}z" fill="#c4f5e9"/>`).join('')}
    <path d="M-34 300Q70 246 200 262q160 18 360-14v52z" fill="#3d1a68"/>
    ${palm(174, 276, .95, 1)}${palm(518, 270, 1.35, -1)}${palm(268, 272, .7, -1)}
    <g class="grinder">
      <ellipse cx="386" cy="291" rx="96" ry="9" fill="#1a082e" opacity=".55"/>
      <path d="M312 244h148l10 40q2 10-10 10H312q-12 0-10-10z" fill="#ff5a5f"/><path d="M420 244h40l10 40q2 10-10 10h-34z" fill="#c42a3c"/><circle cx="342" cy="270" r="11" fill="#fff"/><path class="switch" d="M342 270v-9" stroke="#2a1245" stroke-width="5" stroke-linecap="round"/><path d="M366 266h34M366 275h22" stroke="#ffb1b0" stroke-width="4" stroke-linecap="round"/>
      <path d="M306 178h160l-10 62q-2 10-14 10H330q-12 0-14-10z" fill="#e6eaf2"/><path d="M424 178h42l-10 62q-2 10-14 10h-24z" fill="#aab3c6"/><path d="M320 190l7 46" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="386" cy="178" rx="81" ry="22" fill="#c5cbe2"/><ellipse cx="386" cy="179" rx="72" ry="17" fill="#76809a"/><ellipse cx="386" cy="184" rx="62" ry="12" fill="#fffaf0"/>
      <g class="stones"></g>
      <path d="M306 178a80 22 0 0 0 160 0l-1 8a80 22 0 0 1-158 0z" fill="#e6eaf2"/>
      <path d="M296 182v-46q0-12 12-12h78v10h-74q-6 0-6 6v42z" fill="#4a2e6f"/><path d="M380 120h12v46h-12z" fill="#fff"/><circle cx="386" cy="121" r="11" fill="#ffdd00"/>
    </g><g class="flecks" fill="#fffaf0"></g></svg>`;

  const stones = $('.stones', box), flecks = $('.flecks', box);
  stones.innerHTML = [0, 1].map(() => `<g><path d="M-19-14q19-10 38 0l5 26q-24 13-48 0z" fill="#8f97ab"/><path d="M6-19q8 1 13 5l5 26q-8 5-16 6z" fill="#656d84"/><ellipse cy="-14" rx="19" ry="6" fill="#c5cbd9"/><path class="mk" d="M0-14h12" stroke="#656d84" stroke-width="3" stroke-linecap="round"/></g>`).join('');
  const S = [...stones.children], M = $$('.mk', stones);
  let a = .5, speed = .9, bits = [], next = 0;
  function pose() {
    S.forEach((s, i) => { const t = a + i * Math.PI; s.setAttribute('transform', `translate(${386 + Math.cos(t) * 36} ${172 + Math.sin(t) * 7}) scale(${1 + Math.sin(t) * .07})`); M[i].setAttribute('transform', `rotate(${a * 170} 0 -14) `); });
    const front = Math.sin(a) > 0 ? S[0] : S[1]; if (stones.lastElementChild !== front) stones.append(front);
  }
  pose();
  if (!calm) whileVisible(box, dt => {
    speed += (.9 - speed) * (1 - Math.exp(-dt * .75)); a += speed * dt; pose();
    next -= dt;
    if (speed > 5 && next < 0) { next = .06; const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('r', 2.5 + Math.random() * 4); flecks.append(c); bits.push({ c, x: 386 + (Math.random() - .5) * 90, y: 172, u: (Math.random() - .5) * 190, v: -150 - Math.random() * 170 }); }
    bits = bits.filter(b => { b.v += 620 * dt; b.x += b.u * dt; b.y += b.v * dt; b.c.setAttribute('cx', b.x); b.c.setAttribute('cy', b.y); if (b.y > 300) { b.c.remove(); return false; } return true; });
  });
  box.addEventListener('pointerdown', () => SFX.play('down'));
  box.addEventListener('click', () => { speed = Math.min(speed + 13, 22); SFX.play('grind'); SFX.buzz([20, 40, 20, 40, 20, 40, 20]); });
}
