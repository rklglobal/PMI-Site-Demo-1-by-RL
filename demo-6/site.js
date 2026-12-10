/* PMI Demo 6 — shared behaviour: header, menus, theme, side rail, reveals, counters, slide-in panel with drawing diagrams. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const H = document.documentElement;
const PMI = window.PMI = window.PMI || {};
const SND = k => { const s = window.PMI_SND; s && s[k] && s[k](); };

/* ---------- icons (24px line icons) ---------- */
const I = PMI.I = {
  plan: '<path d="M9 3h6v3H9z"/><path d="M7 4H5v17h14V4h-2"/><path d="M8 11h8M8 15h5"/>',
  box: '<path d="M3 7l9-4 9 4-9 4z"/><path d="M3 7v10l9 4 9-4V7M12 11v10"/>',
  weld: '<path d="M4 20l7-7"/><path d="M14 4l6 6-4 1-3-3z"/><path d="M17 15l1.5 1.5M19 13l2 .5M15 17l.5 2"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  gauge: '<path d="M4 18a8 8 0 1116 0"/><path d="M12 18l4-6"/><circle cx="12" cy="18" r="1.4"/>',
  doc: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13l2 2 4-4"/>',
  qual: '<path d="M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 13.5L7 22l5-3 5 3-1.5-8.5M9.5 9l2 2 3.5-3.5"/>',
  star: '<path d="M12 3l2.6 5.6 6 .8-4.4 4.2 1.1 6L12 16.8 6.7 19.6l1.1-6L3.4 9.4l6-.8z"/>',
  book: '<path d="M4 4h7a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-7"/><path d="M20 4v14h-7"/>',
  code: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5"/>',
  loop: '<path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v4h-4"/>',
  metal: '<path d="M3 15l4-8h10l4 8z"/><path d="M3 15v3h18v-3M8 11h8"/>',
  mech: '<path d="M3 16h7a3 3 0 0 0 3-3V8a3 3 0 0 1 3-3h5M3 13v6M21 2v6"/>',
  shop: '<path d="M3 21V9l9-5 9 5v12M3 13h18M9 21v-5h6v5"/>',
  civil: '<path d="M3 20h18M5 20v-3h9v3M8 17v-4h4l2-6 5 3-2 3M17 13l2 4"/>',
  soft: '<path d="M5 3v18M19 3v18M5 8h14M5 15h14M5 15l14-7"/>',
  clean: '<path d="M4 21V8a8 3 0 0 1 16 0v13M4 8a8 3 0 0 0 16 0M4 14a8 3 0 0 0 16 0M9 3v2M15 3v2"/>',
  pipe: '<path d="M3 13v6M21 13v6M3 16h5l4-2 4 2h5M12 14V7M8 7h8"/>',
  fac: '<path d="M3 21h18M5 21V8l7-4 7 4v13M9 21v-5h6v5M9 11h.01M15 11h.01"/>',
  rail: '<path d="M4 15V9a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v6zM2 15h20M7 19a1.6 1.6 0 1 0 0-.01M17 19a1.6 1.6 0 1 0 0-.01M11 6V4h2v2"/>',
  home: '<path d="M3 11l9-7 9 7M5 9.5V20h14V9.5M10 20v-5h4v5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
  check: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  factory: '<path d="M3 21V11l5 3V11l5 3V7h4l1 14z"/><path d="M3 21h18"/>',
  pin: '<path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.4"/>',
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0M16 4.5a3 3 0 0 1 0 6M18 20a6 6 0 0 0-3-5.2"/>',
  mail: '<path d="M3 6h18v12H3z"/><path d="M3 7l9 6 9-6"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  hand: '<path d="M7 11V5a1.5 1.5 0 0 1 3 0v5M10 10V3.5a1.5 1.5 0 0 1 3 0V10M13 10V4.5a1.5 1.5 0 0 1 3 0V12M16 9a1.5 1.5 0 0 1 3 0v4a8 8 0 0 1-8 8h-1a6 6 0 0 1-5-2.7L3 15.5a1.5 1.5 0 0 1 2.5-1.7L7 16"/>',
  cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5M22 9v6"/>',
  clip: '<path d="M9 3h6v3H9z"/><path d="M7 4H5v17h14V4h-2"/><path d="M9 12l2 2 4-4"/>',
  tool: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8 6.2 21l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  pair: '<circle cx="8" cy="7" r="3"/><circle cx="16" cy="7" r="3"/><path d="M2 20a6 6 0 0 1 12 0M10 20a6 6 0 0 1 12 0"/>',
  chart: '<path d="M3 21h18M6 17V11M11 17V6M16 17v-8M21 17v-3"/>',
  audit: '<circle cx="10" cy="10" r="6"/><path d="M14.5 14.5L20 20M7.5 10l2 2 3-3.5"/>',
  hands: '<path d="M2 12l4-4 4 2 4-2 4 4M6 8l6 6 6-6M12 14l-3 3M14 16l-2 2"/>',
  dollar: '<path d="M12 3v18M16 7.5C16 5.6 14.2 5 12 5s-4 .9-4 3 2 2.6 4 3 4 1 4 3-1.8 3-4 3-4-.7-4-2.6"/>',
  plus: '<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zM12 9v6M9 12h6"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="1"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  grow: '<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',
  truck: '<path d="M2 6h11v10H2zM13 10h5l3 3v3h-8"/><circle cx="6" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>',
  respect: '<path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/><path d="M9 11.5l2 2 4-4"/>',
  medal: '<circle cx="12" cy="15" r="5"/><path d="M8.5 11.5L6 3h4l2 5 2-5h4l-2.5 8.5"/>',
  cert: '<path d="M4 4h16v12H4z"/><path d="M8 8h8M8 11h5"/><circle cx="17" cy="17" r="3"/><path d="M15.5 19.5L15 23l2-1 2 1-.5-3.5"/>',
  dl: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
};
const svg = PMI.svg = k => `<svg viewBox="0 0 24 24">${(I[k] || I.info).replace(/<(path|circle|rect)/g, '<$1 pathLength="1"')}</svg>`;
$$('[data-ic]').forEach(el => { if (!el.innerHTML.trim()) el.innerHTML = svg(el.dataset.ic); });

/* ---------- theme: light by default; the choice carries from page to page for this visit ---------- */
const tg = $('#tg');
const syncTg = () => tg && tg.setAttribute('aria-checked', H.dataset.pmiMode === 'dark');
syncTg();
tg && tg.addEventListener('click', () => { SND('open'); H.classList.add('tt'); H.dataset.pmiMode = H.dataset.pmiMode === 'dark' ? 'light' : 'dark'; syncTg(); try { sessionStorage.setItem('pmi6-mode', H.dataset.pmiMode); } catch (e) {} setTimeout(() => H.classList.remove('tt'), 500); });


/* ---------- header: compacts on scroll, red progress line ---------- */
const hd = $('#hd'), prog = $('.prog');
const onScroll = () => { const y = scrollY, max = document.documentElement.scrollHeight - innerHeight; hd.classList.toggle('sm', y > 60); prog && prog.style.setProperty('--p', max > 0 ? Math.min(1, y / max) : 0); };
addEventListener('scroll', onScroll, { passive: true }); onScroll();
// home "Scroll to explore": glides to the next section, fades once the visitor starts scrolling
const cue = document.querySelector('.cue');
if (cue) {
  const nx = cue.closest('section').nextElementSibling;
  cue.addEventListener('click', e => { e.preventDefault(); if (nx) scrollTo({ top: nx.getBoundingClientRect().top + scrollY - (document.querySelector('header')?.offsetHeight || 0), behavior: 'smooth' }); });
  const fade = () => cue.classList.toggle('gone', scrollY > 60); addEventListener('scroll', fade, { passive: true }); fade();
}

/* ---------- menus: hover on desktop; first tap opens on touch; full-screen menu on phones ---------- */
const nav = $('#nav'), mb = $('#mb'), touch = matchMedia('(hover:none)'), small = () => document.documentElement.clientWidth <= 1380;
$$('.nav>div').forEach((d, k) => d.style.setProperty('--k', k));
const closeDD = () => $$('.nav>div.op').forEach(d => d.classList.remove('op'));
const fit = dd => { if (small() || dd.classList.contains('mega')) return; dd.style.left = ''; const W = document.documentElement.clientWidth, r = dd.getBoundingClientRect(), m = 12; if (r.right > W - m) dd.style.left = (parseFloat(getComputedStyle(dd).left) - (r.right - (W - m))) + 'px'; };
$$('.nav>div').forEach(d => { const a = $('a.t', d), dd = $('.dd', d); if (!dd) return;
  d.addEventListener('mouseenter', () => { fit(dd); if (!small()) SND('open'); });
  a.addEventListener('click', e => { if (!touch.matches && !small()) return; e.preventDefault(); if (small()) { const o = d.classList.contains('op'); closeDD(); if (!o) d.classList.add('op'); SND(o ? 'close' : 'open'); return; } if (d.classList.contains('op')) { location.href = a.href; return; } closeDD(); d.classList.add('op'); fit(dd); }); });
const setMenu = o => { if (o !== hd.classList.contains('open')) SND(o ? 'open' : 'close'); hd.classList.toggle('open', o); document.body.classList.toggle('menu', o); mb.setAttribute('aria-expanded', o); if (o) document.documentElement.style.setProperty('--navtop', hd.getBoundingClientRect().bottom + 'px'); else closeDD(); };
mb && mb.addEventListener('click', e => { e.stopPropagation(); setMenu(!hd.classList.contains('open')); });
document.addEventListener('click', e => { if (!nav.contains(e.target)) { closeDD(); if (small() && hd.classList.contains('open') && !hd.contains(e.target)) setMenu(false); } });
addEventListener('keydown', e => { if (e.key === 'Escape') { closeDD(); if (hd.classList.contains('open')) setMenu(false); } });
let lastW = innerWidth; addEventListener('resize', () => { if (innerWidth !== lastW) { lastW = innerWidth; closeDD(); if (!small()) setMenu(false); } });

/* ---------- page transitions between Demo 6 pages ---------- */
document.addEventListener('click', e => { const a = e.target.closest('a[href]'); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
  const u = new URL(a.href, location.href); if (u.origin !== location.origin || u.pathname === location.pathname || !/\.html$|\/$/.test(u.pathname) || !u.pathname.includes('/demo-6/')) return;
  e.preventDefault(); document.body.classList.add('leaving'); setTimeout(() => location.href = a.href, 300); });
addEventListener('pageshow', e => { if (e.persisted) document.body.classList.remove('leaving'); });

/* ---------- side rail: one icon per section, scroll-spy ---------- */
const secs = $$('[data-rail]');
if (secs.length > 2) {
  const rail = document.createElement('nav'); rail.className = 'rail'; rail.setAttribute('aria-label', 'On this page');
  rail.innerHTML = secs.map((s, i) => `<button data-k="${i}" aria-label="${s.dataset.rail}">${svg(s.dataset.railIc || 'info')}<span>${s.dataset.rail}</span></button>`).join('');
  document.body.appendChild(rail);
  const btns = $$('button', rail);
  btns.forEach((b, i) => b.onclick = () => secs[i].scrollIntoView({ behavior: 'smooth' }));
  let idle;
  const spy = () => {
    const mid = innerHeight * 0.42; let k = 0;
    secs.forEach((s, i) => { if (s.getBoundingClientRect().top <= mid) k = i; });
    if (spy.k !== undefined && spy.k !== k) SND('whoosh'); spy.k = k;
    btns.forEach((b, i) => b.classList.toggle('on', i === k));
    // light icons over dark sections (hero photos, dark bands)
    const rr = rail.getBoundingClientRect(), y = rr.top + rr.height / 2; const under = document.elementsFromPoint(innerWidth - 4, y).find(el => el !== rail && !rail.contains(el));
    const dk = under && under.closest('.hero,.cta,.ft,.pc,[data-dark]'); rail.classList.toggle('dk', !!dk);
    // hide over the footer
    const ft = $('.ft'); rail.classList.toggle('gone', !!ft && ft.getBoundingClientRect().top < innerHeight * 0.6);
    rail.classList.remove('idle'); clearTimeout(idle); idle = setTimeout(() => rail.classList.add('idle'), 1800);
  };
  addEventListener('scroll', spy, { passive: true }); addEventListener('resize', spy); spy();
  rail.addEventListener('pointerenter', () => clearTimeout(idle));
}

/* ---------- reveals, counters, stamps, bars ---------- */
const count = el => { const to = +el.dataset.to, fr = el.dataset.from ? +el.dataset.from : 0, dur = 1600, t0 = performance.now(), fmt = n => el.dataset.sep ? Math.round(n).toLocaleString('en-US') : Math.round(n);
  const step = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4); el.textContent = fmt(fr + (to - fr) * e); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); };
const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const t = e.target; t.classList.add('in'); if (t.dataset.to) count(t); io.unobserve(t); }), { threshold: 0.15, rootMargin: '0px 0px -30px 0px' });
const watch = () => $$('[data-r],.rule,[data-to],.stamp,.bars,.val,.split .pic').forEach(el => { if (!el.classList.contains('in')) io.observe(el); });
PMI.watch = watch; watch();

/* hero headline: keep each line on one line */
const fitH1 = () => { const h = $('.hero h1'); if (!h) return; h.style.fontSize = ''; const W = h.clientWidth; let f = parseFloat(getComputedStyle(h).fontSize); const wide = () => $$('.ln>span', h).some(sp => { const r = document.createRange(); r.selectNodeContents(sp); return r.getBoundingClientRect().width > W; }); while (wide() && f > 18) { f -= 1; h.style.fontSize = f + 'px'; } };
(document.fonts ? document.fonts.ready : Promise.resolve()).then(fitH1); addEventListener('resize', fitH1);

/* industries strip: hover / tap to open */
$$('.ind').forEach(st => { const it = $$('a', st); const on = a => it.forEach(x => x.classList.toggle('on', x === a)); it.forEach(a => { a.addEventListener('mouseenter', () => on(a)); a.addEventListener('focus', () => on(a)); a.addEventListener('click', e => { if (!a.classList.contains('on')) { e.preventDefault(); on(a); } }); }); });

/* tabs */
$$('[data-tabs]').forEach(w => { const bs = $$('.tabs button', w), ps = $$('.tp', w); bs.forEach((b, i) => b.onclick = () => { bs.forEach((x, j) => x.classList.toggle('on', i === j)); ps.forEach((x, j) => { x.classList.toggle('on', i === j); if (i === j) $$('.chips span', x).forEach(c => { c.style.animation = 'none'; c.offsetWidth; c.style.animation = ''; }); }); }); });

/* ---------- slide-in panel with self-drawing line diagrams (Demo 2 / Demo 5) ---------- */
function diagram(icon, items, off = 0) {
  const n = innerWidth < 640, X0 = n ? 52 : 92, BX = n ? 24 : 38, RX = n ? 96 : 190, RW = n ? 354 : 490, VW = n ? 460 : 700;
  const rh = 62, Hh = Math.max(items.length * rh, 150), mid = Hh / 2; let s = `<svg class="dia" viewBox="0 0 ${VW} ${Hh}" style="max-width:${VW}px">`;
  s += `<g class="ic" style="--i:${off}" transform="translate(${n ? 6 : 18} ${mid - (n ? 20 : 30)}) scale(${n ? 1.7 : 2.5})">${I[icon] || I.info}</g>`;
  items.forEach((t, i) => { const y = rh * i + rh / 2, up = y < mid, flat = Math.abs(y - mid) < 1;
    const d = flat ? `M${X0} ${mid}H${RX}` : `M${X0} ${mid}H${X0 + BX}a12 12 0 0 ${up ? 0 : 1} 12 ${up ? -12 : 12}V${up ? y + 12 : y - 12}a12 12 0 0 ${up ? 1 : 0} 12 ${up ? -12 : 12}H${RX}`;
    s += `<path class="br" style="--i:${off + i + 1}" pathLength="1" d="${d}"/><rect style="--i:${off + i + 1}" x="${RX}" y="${y - 22}" width="${RW}" height="44" rx="6"/><text style="--i:${off + i + 1}" x="${RX + 14}" y="${y + 5}">${t}</text>`; });
  return s + '</svg>';
}
PMI.diagram = diagram;
PMI.head = (eb, t) => `<p class="eb rv">${eb}</p><h3 class="rv" id="cdt" style="--i:1">${t}</h3>`;
PMI.P = (t, i = 2) => `<p class="rv" style="--i:${i}">${t}</p>`;
PMI.SH = (t, i) => `<h4 class="sh rv" style="--i:${i}">${t}</h4>`;
const std = x => (x.img ? `<div class="pimg rv" style="--i:0"><img src="${x.img}" alt=""></div>` : '') + PMI.head(x.eb, x.h) + (x.p ? PMI.P(x.p) : '') + diagram(x.ic, x.l, 3) + (x.act || '');
PMI.sets = PMI.sets || {};
const cd = $('#cd'), cdb = $('#cdb'); let cur = null, last = null;
const fitDia = () => $$('.dia', cdb).forEach(sv => {
  const T = $$('text', sv); T.forEach(t => { t.style.fontSize = ''; if (!t.dataset.raw) t.dataset.raw = t.textContent; });
  const lay = f => { let ok = true; T.forEach(t => { const r = t.previousElementSibling, x = +t.getAttribute('x'), max = +r.getAttribute('width') - 28, cy = +r.dataset.cy || (+r.getAttribute('y') + 22); r.dataset.cy = cy;
      t.style.fontSize = f ? f + 'px' : ''; t.textContent = t.dataset.raw; r.setAttribute('height', 44); r.setAttribute('y', cy - 22); t.setAttribute('y', cy + 5);
      if (t.getComputedTextLength() <= max) return;
      const w = t.dataset.raw.split(' '); let best = null; for (let k = 1; k < w.length; k++) { const a = w.slice(0, k).join(' '), b = w.slice(k).join(' '), d = Math.abs(a.length - b.length); if (!best || d < best.d) best = { a, b, d }; }
      const fs = parseFloat(getComputedStyle(t).fontSize), lh = fs * 1.25; t.textContent = '';
      [best.a, best.b].forEach((txt, j) => { const sp = document.createElementNS('http://www.w3.org/2000/svg', 'tspan'); sp.setAttribute('x', x); sp.setAttribute('dy', j ? lh : 0); sp.textContent = txt; t.appendChild(sp); });
      t.setAttribute('y', cy - lh / 2 + fs * 0.35); r.setAttribute('height', Math.max(44, lh * 2 + 18)); r.setAttribute('y', cy - Math.max(44, lh * 2 + 18) / 2);
      if ($$('tspan', t).some(sp => sp.getComputedTextLength() > max)) ok = false; }); return ok; };
  let f = parseFloat(getComputedStyle(T[0]).fontSize); if (!lay(0)) { while (f > 10 && !lay(f -= 0.5)); }
});
const show = (g, i) => { const L = PMI.sets[g]; i = (i + L.length) % L.length; cur = { g, i }; const x = L[i];
  cdb.innerHTML = (x.html ? x.html() : std(x)) + (L.length > 1 ? `<div class="nv"><button data-nav="-1">← ${L[(i - 1 + L.length) % L.length].t}</button><button data-nav="1">${L[(i + 1) % L.length].t} →</button></div>` : '');
  cdb.scrollTop = 0; fitDia(); cd.classList.remove('go'); void cd.offsetWidth; cd.classList.add('go'); };
const openP = (g, i, btn) => { SND('open'); last = btn; show(g, i); cd.classList.add('open'); document.body.style.overflow = 'hidden'; setTimeout(() => $('.x', cd).focus({ preventScroll: true }), 50); };
const closeP = () => { if (cd.classList.contains('open')) SND('close'); cd.classList.remove('open'); document.body.style.overflow = ''; last && last.focus({ preventScroll: true }); };
if (cd) {
  document.addEventListener('click', e => { const n = e.target.closest('[data-nav]'); if (n && cd.contains(n)) { show(cur.g, cur.i + +n.dataset.nav); return; }
    const b = e.target.closest('[data-g]'); if (b && PMI.sets[b.dataset.g]) { e.preventDefault(); openP(b.dataset.g, +b.dataset.i, b); return; } if (e.target.closest('[data-close]')) closeP(); });
  addEventListener('keydown', e => { if (!cd.classList.contains('open')) return; if (e.key === 'Escape') closeP(); if (e.key === 'ArrowRight') show(cur.g, cur.i + 1); if (e.key === 'ArrowLeft') show(cur.g, cur.i - 1); });
}
})();

// page transitions: release the hero once the intro/wipe clears; cover the page before leaving for another page
(() => {
  const d = document.documentElement;
  if (d.classList.contains('pt-hold')) setTimeout(() => d.classList.remove('pt-hold'), d.classList.contains('pt-full') ? 1500 : 260);
  setTimeout(() => d.classList.remove('pt-full', 'pt-in'), 2400);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href]'); if (!a || a.target || a.hasAttribute('download')) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || !/\.html$|\/$/.test(u.pathname) || (u.pathname === location.pathname && u.search === location.search)) return;
    e.preventDefault(); d.classList.remove('pt-full', 'pt-in'); d.classList.add('pt-out');
    setTimeout(() => { location.href = a.href; }, 400);
  });
  addEventListener('pageshow', e => { if (e.persisted) d.classList.remove('pt-out', 'pt-hold'); });
})();

