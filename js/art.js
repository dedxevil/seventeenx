/* Shared drawings. Light always comes from the upper left. */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const pick = a => a[Math.random() * a.length | 0];

const TOYS = [
  { id: 'toools', r: 1.12, tone: .7, svg: `
    <g transform="rotate(-24 40 40)"><rect x="33" y="12" width="13" height="50" rx="5" fill="#dfe6ee"/><path d="M26 14a14 14 0 0 1 8-10v11h11V4a14 14 0 1 1-19 10z" fill="#dfe6ee"/><path d="M41 28h5v34h-5z" fill="#a9b6c6"/></g>
    <g transform="rotate(16 78 40)"><rect x="73" y="18" width="10" height="46" rx="4" fill="#a4552a"/><path d="M58 8h34q8 0 8 12h-10l-4 5H58z" fill="#76879c"/><path d="M58 8h34q4 0 6 5H58z" fill="#a3b3c5"/></g>
    <rect x="8" y="50" width="104" height="60" rx="11" fill="#ff8a1f"/><path d="M8 88h104v11a11 11 0 0 1-11 11H19A11 11 0 0 1 8 99z" fill="#dd6507"/>
    <rect x="4" y="44" width="112" height="24" rx="9" fill="#ffb14e"/><path d="M12 48h92" stroke="#ffd899" stroke-width="4" stroke-linecap="round"/>
    <rect x="48" y="58" width="24" height="22" rx="5" fill="#4a2e6f"/><rect x="55" y="65" width="10" height="8" rx="3" fill="#ffdd00"/>` },
  { id: 'freelogos', r: 1, tone: 1.1, svg: `
    <rect x="8" y="8" width="104" height="104" rx="26" fill="#2a1245"/><path d="M8 74v12a26 26 0 0 0 26 26h52a26 26 0 0 0 26-26V74c-20 22-84 22-104 0z" fill="#1a082e"/>
    <path d="M32 32h28v28H32z" fill="#ffdd00"/><path d="M60 32h28a28 28 0 0 1-28 28z" fill="#ff7bd8"/><circle cx="46" cy="75" r="14" fill="#5fe3c4"/><path d="M60 60h28v28H60z" fill="#fff"/>
    <path d="M24 18h50" stroke="#6b4596" stroke-width="5" stroke-linecap="round"/>` },
  { id: 'numsnake', r: 1.1, tone: .9, svg: `
    <rect x="18" y="38" width="42" height="38" rx="8" fill="#ef3e52"/><rect x="62" y="38" width="42" height="38" rx="8" fill="#4ba3f0"/><rect x="18" y="78" width="42" height="36" rx="8" fill="#ffc531"/><rect x="62" y="78" width="42" height="36" rx="8" fill="#8a4fd0"/>
    <path d="m31 49 16 16m0-16L31 65M73 57h20M31 96h16M75 96h16M83 88v16" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="83" cy="48" r="3.4" fill="#fff"/><circle cx="83" cy="66" r="3.4" fill="#fff"/>
    <path d="M10 104c-10-22 14-28 40-28s60 0 56-20c-3-14-30-10-44-14S42 20 58 15" fill="none" stroke="#138a4d" stroke-width="16" stroke-linecap="round"/>
    <path d="M9 100c-7-20 16-26 41-27s58 0 54-18c-3-12-29-9-43-13S41 18 57 12" fill="none" stroke="#35c873" stroke-width="9" stroke-linecap="round"/>
    <ellipse cx="66" cy="15" rx="19" ry="13" fill="#35c873"/><path d="M49 20c8 9 28 9 35-1-2 7-10 10-19 10-8 0-14-3-16-9z" fill="#138a4d"/><circle cx="69" cy="11" r="5.5" fill="#fff"/><circle cx="71" cy="11" r="2.7" fill="#1a082e"/><path d="M84 17h9l5-4m-5 4 5 4" stroke="#ef3e52" stroke-width="3" fill="none" stroke-linecap="round"/>` },
  { id: 'zelfy', r: .98, tone: 1.6, svg: `
    <path d="M60 2c6 36 18 50 58 58-40 8-52 22-58 58C54 82 42 68 2 60 42 52 54 38 60 2z" fill="#ffdd00"/><path d="M118 60c-40 8-52 22-58 58-3-18-7-30-15-39 24-1 50-6 73-19z" fill="#f2a900"/><path d="M56 26c-4 16-10 23-24 28" stroke="#fff6b8" stroke-width="5" fill="none" stroke-linecap="round"/>` },
  { id: 'goodscroll', r: 1.08, tone: 1.2, svg: `
    <rect x="26" y="3" width="68" height="114" rx="16" fill="#2a1245"/><path d="M26 88v13a16 16 0 0 0 16 16h36a16 16 0 0 0 16-16V88z" fill="#1a082e"/><rect x="33" y="12" width="54" height="94" rx="9" fill="#ff5a5f"/><path d="M33 74h54v23a9 9 0 0 1-9 9H42a9 9 0 0 1-9-9z" fill="#ffdd00"/>
    <path d="m46 40 14-14 14 14M46 56l14-14 14 14" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M45 90h14m-7-7v14" stroke="#2a1245" stroke-width="6" stroke-linecap="round"/><circle cx="70" cy="93" r="4.500" fill="#2a1245"/><circle cx="78" cy="85" r="4.500" fill="#2a1245"/><path d="M40 8h22" stroke="#6b4596" stroke-width="4" stroke-linecap="round"/>` },
  { id: 'freeboard', r: 1, tone: 1.35, svg: `
    <g fill="#0fd76a"><path d="M58 58V8a30 30 0 0 0-30 30v20z"/><path d="M62 58h50a30 30 0 0 0-30-30H62z"/><path d="M62 62v50a30 30 0 0 0 30-30V62z"/><path d="M58 62H8a30 30 0 0 0 30 30h20z"/></g><g fill="#079a4c"><path d="M58 58V34L30 58z"/><path d="M62 58h24L62 30z"/><path d="M62 62v24l28-24z"/><path d="M58 62H34l24 28z"/></g><circle cx="60" cy="60" r="8" fill="#fff"/>` },
  { id: 'patchcat', r: 1.06, tone: .8, svg: `
    <path d="M12 54 16 10q1-7 7-2l22 18q15-4 30 0L97 8q6-5 7 2l4 44q4 56-48 56T12 54z" fill="#7fdb4c"/><path d="M108 58q2 52-48 52T12 58c10 38 86 38 96 0z" fill="#4faf23"/><path d="m22 20 3 18 12-8zM98 20l-3 18-12-8z" fill="#c9f7ab"/>
    <path d="M10 50q50 9 100 0" stroke="#1d1626" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M36 53q24 4 48 0 2 34-24 34T36 53z" fill="#1d1626"/><path d="M46 78q14-12 28 0-6 9-14 9t-14-9z" fill="#ff5a7a"/><circle cx="40" cy="41" r="5" fill="#1d1626"/><path d="M22 18 108 50" stroke="#1d1626" stroke-width="5"/><path d="M66 29q15-4 29 5 0 23-16 24-15-3-13-29z" fill="#1d1626"/><path d="M71 34q8-2 14 1" stroke="#6a5a80" stroke-width="3" stroke-linecap="round" fill="none"/>` }
];
const toySvg = (t, size = 120) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="${size}" height="${size}">${t.svg}</svg>`;

/* Circular drag helper used by every slider-like control. */
function drag(el, { start, move, end }) {
  el.addEventListener('pointerdown', e => {
    if (e.button) return;
    if (start && start(e) === false) return;
    el.setPointerCapture(e.pointerId);
    const mv = ev => move && move(ev);
    const up = ev => { el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); end && end(ev); };
    el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  });
}
/* Runs a frame loop only while the element is on screen. */
function whileVisible(el, frame) {
  let id = 0, prev = 0, seen = false;
  const loop = t => { const dt = Math.min(.05, (t - prev) / 1000 || .016); prev = t; frame(dt, t / 1000); id = requestAnimationFrame(loop); };
  const sync = () => { const go = seen && !document.hidden; if (go && !id) { prev = performance.now(); id = requestAnimationFrame(loop); } else if (!go && id) { cancelAnimationFrame(id); id = 0; } };
  new IntersectionObserver(es => { seen = es.at(-1).isIntersecting; sync(); }).observe(el);
  document.addEventListener('visibilitychange', sync);
}
