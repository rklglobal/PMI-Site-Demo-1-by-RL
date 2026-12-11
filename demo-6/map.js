import { createEngine, CITIES } from './engine.js?v=18';

/* Particle map of PMI's offices (Demo 2 / Demo 3 map). Tap a state to move in, tap a pin for its window.
   Office details come from the current site's Contact Us and Careers pages. */
const LOCINFO = {
  'Port Lavaca': { st: 'Texas', hq: true, img: 'office-port-lavaca.jpg', rows: [['Address', '2392 State Hwy 35 N, Port Lavaca, TX 77979'], ['Phone', '361.893.5390'], ['Fabrication shop', '11,200 SF'], ['Coatings facility', '16,000 SF covered · 200-acre site']], q: '2392 State Hwy 35 N, Port Lavaca, TX 77979' },
  'Corpus Christi': { img: 'office-a.jpg', st: 'Texas', rows: [['Address', '5825 Hopkins Rd, Corpus Christi, TX 78469'], ['Phone', '361.289.1851'], ['Fabrication shop', '15,000 SF']], q: '5825 Hopkins Rd, Corpus Christi, TX 78469' },
  'Victoria': { img: 'office-b.jpg', st: 'Texas', rows: [] },
  'Freeport': { img: 'office-a.jpg', st: 'Texas', rows: [['Address', '1949 Victoria St, Freeport, TX 77541'], ['Phone', '979.480.2977'], ['Fabrication shop', '5,800 SF']], q: '1949 Victoria St, Freeport, TX 77541' },
  'Deer Park': { img: 'office-b.jpg', st: 'Texas', rows: [['Hiring center', '1803 Center St. Suite C, Deer Park, TX 77536'], ['Phone', '281.842.8900']], q: '1803 Center St Suite C, Deer Park, TX 77536' },
  'Houston': { img: 'office-a.jpg', st: 'Texas', rows: [['Address', '3710 Pasadena Blvd, Pasadena, TX 77503'], ['Phone', '281.842.8900'], ['Fabrication shop', '8,500 SF']], q: '3710 Pasadena Blvd, Pasadena, TX 77503' },
  'Lake Charles': { img: 'office-b.jpg', st: 'Louisiana', rows: [['Address', '3188 Carbide Dr, Sulphur, LA 70665'], ['Phone', '225.399.2223']], q: '3188 Carbide Dr, Sulphur, LA 70665' },
  'Baton Rouge': { img: 'office-b.jpg', st: 'Louisiana', rows: [['Address', '7300 LA-3214, Convent, LA 70723'], ['Phone', '225.399.2223'], ['Fabrication shop', '6,500 SF'], ['Coatings facility', '26,000 SF under roof'], ['Accreditation', 'AMPP QP3 enclosed shop']], q: '7300 LA-3214, Convent, LA 70723' },
  'Mobile': { img: 'office-c.jpg', st: 'Alabama', rows: [['Address', '6590 Half Mile Road, Irvington, AL 36544'], ['Phone', '251.620.6683']], q: '6590 Half Mile Road, Irvington, AL 36544' },
  'Clarendon, Jamaica': { img: 'office-c.jpg', st: 'International', rows: [['Address', '1289 Mineral Heights, May Pen, Clarendon'], ['Phone', '876.902.4184 · 876.986.7711']] },
};
const CITY_ST = ['TX', 'TX', 'TX', 'TX', 'TX', 'TX', 'LA', 'LA', 'AL', 'JM'];
const PL = [[13, -6], [-13, -8, 1], [-14, -30, 1], [14, -19], [14, -40], [-14, -40, 1], [-14, -44], [-8, -58], [14, -26], [14, -22]];
const HOME = [-0.24, 0.1];   // centre of Texas–Alabama plus the Jamaica inset, in map units
const FOCUS = { TX: 'Texas', LA: 'Louisiana', AL: 'Alabama', JM: 'Jamaica' };
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const touch = matchMedia('(pointer:coarse)').matches;
const tel = t => t.split('·').map(x => `<a href="tel:+1${x.replace(/\D/g, '')}">${x.trim()}</a>`).join(' · ');

export function initMap(loc) {
  let engine;
  try { const cv = document.createElement('canvas'); cv.id = 'scene'; cv.setAttribute('aria-hidden', 'true'); document.body.prepend(cv); engine = createEngine(cv, { keys: ['map'], n: innerWidth < 760 ? 170000 : 320000 }); }
  catch (e) { loc.classList.add('nomap'); return; }
  const stage = $('.loc-stage', loc), pinsEl = $('.pins', loc), hit = $('.map-hit', loc), pop = $('.pop', loc), hint = $('.map-hint', loc);
  let pins = [], focus = null, popK = -1, active = false, built = false;
  const ink = () => document.documentElement.dataset.pmiMode === 'dark' ? engine.setInk(0.86, 0.88, 0.9) : engine.setInk(0.07, 0.075, 0.09);
  ink(); new MutationObserver(ink).observe(document.documentElement, { attributes: true, attributeFilter: ['data-pmi-mode'] });

  $('.chips2', loc).innerHTML = `<button data-s="" class="on">All</button>` + Object.entries(FOCUS).map(([c, n]) => `<button data-s="${c}">${n}</button>`).join('');
  $('.loc-list', loc).innerHTML = CITIES.map(([n], k) => `<li><button data-k="${k}" class="${LOCINFO[n].hq ? 'hq' : ''}">${n.replace(', Jamaica', '')}<small>${LOCINFO[n].hq ? 'HQ' : CITY_ST[k]}</small></button></li>`).join('');
  pinsEl.innerHTML = CITIES.map(([n], k) => `<div class="pin${LOCINFO[n].hq ? ' hq' : ''}"><button style="--d:${k * 0.07}s" aria-label="${n}"><svg viewBox="0 0 24 32"><path d="M12 31C12 31 2 18.5 2 11.5a10 10 0 0 1 20 0C22 18.5 12 31 12 31z"/><circle cx="12" cy="11.5" r="3.6" stroke="none"/></svg></button><span style="left:${PL[k][0]}px;top:${PL[k][1]}px${PL[k][2] ? ';transform:translate(-100%,-50%)' : ''}">${n.replace(', Jamaica', '')}</span></div>`).join('');
  pins = $$('.pin', loc);
  const showPins = () => pins.forEach(p => { p.classList.remove('show'); const b = p.querySelector('button'); b.style.animation = 'none'; b.offsetWidth; b.style.animation = ''; setTimeout(() => p.classList.add('show'), 1500); });
  function hintText() { hint.textContent = focus ? (touch ? 'Drag to move · pinch to zoom · double tap to reset' : 'Drag to move · ctrl + scroll to zoom · double click to reset') : (touch ? 'Tap a state or a pin' : 'Click a state or a pin'); loc.classList.toggle('zoomed', engine.map.tk > 1.05); }
  hintText();
  const cityPt = k => engine.SH.map && engine.SH.map.city(CITIES[k][1], CITIES[k][2]);
  function setFocus(code) {
    closePop(); const m = engine.map; $$('.chips2 button', loc).forEach(b => b.classList.toggle('on', b.dataset.s === (code || '')));
    if (!code || !engine.SH.map) { focus = null; m.tx = HOME[0]; m.ty = HOME[1]; m.tk = 1; hintText(); return; }
    const pts = CITIES.map((c, k) => k).filter(k => CITY_ST[k] === code).map(cityPt), xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), r = stage.getBoundingClientRect(), p1 = engine.ppu() / m.k;
    const fitK = pts.length > 1 ? Math.min(r.width * 0.6 / ((x1 - x0) * p1), r.height * 0.55 / ((y1 - y0) * p1 * 0.95)) : 2.6;
    window.PMI_SND && PMI_SND.whoosh(); focus = code; m.tx = (x0 + x1) / 2; m.ty = (y0 + y1) / 2; m.tk = Math.max(1.4, Math.min(code === 'TX' ? 1.9 : 2.6, fitK)); hintText();
  }
  $$('.chips2 button', loc).forEach(b => b.onclick = () => setFocus(b.dataset.s || null));
  $$('.loc-list button', loc).forEach(b => b.onclick = () => { const k = +b.dataset.k; if (focus !== CITY_ST[k]) setFocus(CITY_ST[k]); setTimeout(() => openPop(k), 650); });
  $$('.mz button', loc).forEach(b => b.onclick = () => { const m = engine.map, z = b.dataset.z; if (z === 'home') { setFocus(null); return; } m.tk = Math.max(1, Math.min(5, m.tk * (z === 'in' ? 1.5 : 1 / 1.5))); if (m.tk <= 1.01) setFocus(null); else { focus = focus || 'free'; hintText(); } });
  pins.forEach((p, k) => p.querySelector('button').addEventListener('click', e => { e.stopPropagation(); if (popK === k) { closePop(); return; } openPop(k); }));
  function openPop(k) {
    const [n] = CITIES[k], info = LOCINFO[n]; popK = k; pins.forEach((p, j) => p.classList.toggle('sel', j === k)); $$('.loc-list button', loc).forEach(b => b.classList.toggle('sel', +b.dataset.k === k));
    const rows = info.rows.map(([a, b]) => `<li><span>${a}</span><b>${a === 'Phone' ? tel(b) : b}</b></li>`).join('');
    pop.innerHTML = `<button class="pop-x" aria-label="Close">×</button><div class="pop-ph"><img src="${info.img}" alt="">${info.hq ? '' : '<span class="pop-tag">Placeholder photo</span>'}<div class="pop-t"><p>${info.hq ? '<i>HQ</i>' : ''}${info.st}</p><h4>${n.replace(', Jamaica', '')}</h4></div></div><div class="pop-b">${rows ? `<ul>${rows}</ul>` : `<p style="margin:0 0 14px">PMI location serving the region.</p>`}<div style="display:flex;gap:8px;flex-wrap:wrap">${info.q ? `<a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(info.q)}">Directions</a>` : ''}<a class="btn ln" href="mailto:bids@palaciosmarineindustrial.com?subject=${encodeURIComponent('Quote request – ' + n)}">Request a Quote</a></div></div>`;
    window.PMI_SND && PMI_SND.open(); pop.querySelector('.pop-x').onclick = closePop; pop.classList.add('open'); pop.setAttribute('aria-hidden', false); placePop();
  }
  function closePop() { if (popK < 0) return; window.PMI_SND && PMI_SND.close(); popK = -1; pop.classList.remove('open'); pop.setAttribute('aria-hidden', true); pins.forEach(p => p.classList.remove('sel')); $$('.loc-list button', loc).forEach(b => b.classList.remove('sel')); }
  function placePop() { if (popK < 0) return; const lr = loc.getBoundingClientRect(), p = pins[popK], x = p._x - lr.left, y = p._y - lr.top, W = pop.offsetWidth, H = pop.offsetHeight; let px = Math.min(lr.width - W - 10, Math.max(10, x - W / 2)), py = y - 48 - H; const sr = stage.getBoundingClientRect(); if (py < 10 || (lr.width < 700 && y - 48 - H < sr.top - lr.top)) py = Math.min(lr.height - H - 10, y + 14); pop.style.transform = `translate(${px.toFixed(1)}px,${py.toFixed(1)}px)`; pop.style.setProperty('--pt', pop.style.transform); }
  engine.U.uOrb.value.set(HOME[0], HOME[1] + 0.05, 0);
  let hqSet = false, live = 0;
  engine.onFrame(() => {
    if (!active || !engine.SH.map) return; const sr = stage.getBoundingClientRect();
    if (!hqSet) { const h = cityPt(0); engine.U.uHQ.value.set(h[0], h[1]); hqSet = true; }
    // bands and pulse fade out as you zoom into a state, back in at full view
    live += ((engine.map.k < 1.15 ? 1 : 0) - live) * 0.05; engine.U.uLive.value = live;
    pins.forEach((p, k) => { const [x, y] = engine.project(cityPt(k)); p._x = x; p._y = y; const out = x < sr.left + 6 || x > sr.right - 6 || y < sr.top + 30 || y > sr.bottom - 2; p.style.visibility = out ? 'hidden' : ''; p.style.transform = `translate(${(x - sr.left).toFixed(1)}px,${(y - sr.top).toFixed(1)}px)`; });
    placePop();
  });
  // draw only while the map is on screen; the particles fly in the first time it shows
  engine.setStage(null); Object.assign(engine.map, { x: HOME[0], tx: HOME[0], y: HOME[1], ty: HOME[1] });
  new IntersectionObserver(es => es.forEach(e => {
    active = e.isIntersecting;
    if (active) { engine.setStage(stage, { flat: true, clip: stage, zoom: 0.6, snap: !built }); if (!built) { built = true; engine.place(); showPins(); deep(400); } }
    else { engine.setStage(null); closePop(); }
  }), { threshold: 0.01 }).observe(loc);
  // gestures: tap a state, drag to pan once zoomed, pinch / ctrl+wheel to zoom, double tap to reset
  const g = { down: false, x: 0, y: 0, moved: false, pinch: null };
  hit.addEventListener('pointerdown', e => { g.down = true; g.x = e.clientX; g.y = e.clientY; g.moved = false; g.id = e.pointerId; });
  addEventListener('pointermove', e => { if (!g.down || g.pinch || e.pointerId !== g.id) return; const dx = e.clientX - g.x, dy = e.clientY - g.y; if (!g.moved && Math.hypot(dx, dy) < 6) return; g.moved = true; const m = engine.map; if (m.tk <= 1.05) return; const u = 1 / engine.ppu(); m.tx -= dx * u; m.ty += dy * u / 0.955; m.x = m.tx; m.y = m.ty; g.x = e.clientX; g.y = e.clientY; });
  addEventListener('pointerup', e => { if (!g.down || e.pointerId !== g.id) return; g.down = false; if (g.moved || g.pinch) return;
    const p = engine.unproject(e.clientX, e.clientY); if (!p || !engine.SH.map) return; const code = engine.SH.map.state(p[0], p[1]); closePop(); if (code && FOCUS[code] && code !== focus) setFocus(code); });
  let lastTap = 0;
  hit.addEventListener('dblclick', e => { e.preventDefault(); setFocus(null); });
  hit.addEventListener('touchstart', e => { if (e.touches.length === 2) { const [a, b] = e.touches; g.pinch = { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), k: engine.map.tk }; } else { const now = performance.now(); if (now - lastTap < 300) { setFocus(null); lastTap = 0; } else lastTap = now; } }, { passive: true });
  hit.addEventListener('touchmove', e => { if (!g.pinch || e.touches.length < 2) return; e.preventDefault(); const [a, b] = e.touches, d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); engine.map.tk = Math.max(1, Math.min(5, g.pinch.k * d / g.pinch.d)); focus = focus || 'free'; hintText(); }, { passive: false });
  hit.addEventListener('touchend', e => { if (e.touches.length < 2 && g.pinch) { setTimeout(() => { g.pinch = null; }, 50); if (engine.map.tk <= 1.02) setFocus(null); } });
  hit.addEventListener('wheel', e => { if (!e.ctrlKey) return; e.preventDefault(); const m = engine.map; m.tk = Math.max(1, Math.min(5, m.tk * Math.exp(-e.deltaY * 0.01))); if (m.tk <= 1.01) setFocus(null); else { focus = focus || 'free'; hintText(); } }, { passive: false });
  addEventListener('pointerdown', e => { if (popK >= 0 && !e.target.closest('.pop') && !e.target.closest('.pin') && !e.target.closest('.loc-list')) closePop(); });
  function deep(wait) { const h = /^#loc-(\d+)$/.exec(location.hash); if (!h) return; const k = +h[1]; if (!CITIES[k]) return; setTimeout(() => { setFocus(CITY_ST[k]); setTimeout(() => { openPop(k); setTimeout(() => { const r = pop.getBoundingClientRect(); if (r.bottom > innerHeight - 16) scrollBy({ top: r.bottom - innerHeight + 24, behavior: 'smooth' }); }, 150); }, 700); }, wait); }
  if (/^#loc-\d+$/.test(location.hash)) stage.scrollIntoView({ block: 'end' });
  addEventListener('hashchange', () => { if (/^#loc-\d+$/.test(location.hash)) { stage.scrollIntoView({ behavior: 'smooth', block: 'end' }); deep(built ? 600 : 400); } });
  ['office-port-lavaca.jpg','office-a.jpg','office-b.jpg','office-c.jpg'].forEach(s => { const im = new Image(); im.src = s; });
  window.__map = { engine, setFocus, openPop };
}
const el = document.querySelector('.mapsec'); if (el) initMap(el);
