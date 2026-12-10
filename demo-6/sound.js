/* PMI Demo 6 sound: original synthesized UI sounds plus an original calm piano piece (pmi-piano.mp3, made for this site from piano.py).
   Modelled on the feel of the Heidelberg CCUS site: a tiny bright tick on hover, a crisp double tap on click,
   an airy swell when something opens, a soft breath when the section changes, and a low music bed.
   Browsers only allow sound after the visitor's first click or key press, so everything starts then.
   The speaker button in the header turns all of it on or off; the choice and the music position carry between pages. */
(() => {
const KEY = 'pmi6-snd', POS = 'pmi6-snd-t';
const S = window.PMI_SND = { ctx: null, on: true, track: null };
try { S.on = sessionStorage.getItem(KEY) !== 'off'; } catch (e) {}
let noise, ui, master, rev, lastHover = 0, lastEl = null;

function boot() {
  if (S.ctx) { S.ctx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  const ctx = S.ctx = new AC();
  master = ctx.createGain(); master.gain.value = S.on ? 1 : 0;
  const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 3;
  master.connect(comp).connect(ctx.destination);
  // short airy room
  const len = 1.4 * ctx.sampleRate, ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
  rev = ctx.createConvolver(); rev.buffer = ir; const rg = ctx.createGain(); rg.gain.value = 0.35; rev.connect(rg).connect(master);
  ui = ctx.createGain(); ui.gain.value = 0.9; ui.connect(master); const us = ctx.createGain(); us.gain.value = 0.25; ui.connect(us).connect(rev);
  const nb = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), nd = nb.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1; noise = nb;
  // music bed
  const a = S.track = new Audio('pmi-piano.mp3'); a.loop = true; a.preload = 'auto';
  try { const t = +sessionStorage.getItem(POS); if (t) a.currentTime = t; } catch (e) {}
  const mg = S.mg = ctx.createGain(); mg.gain.value = 0; ctx.createMediaElementSource(a).connect(mg).connect(ctx.destination);
  if (S.on) { a.play().catch(() => {}); mg.gain.setTargetAtTime(0.55, ctx.currentTime, 1.6); }
  sync();
}
const ok = () => S.ctx && S.on && S.ctx.state === 'running';
function tone(f0, f1, dur, g, type = 'sine', delay = 0) {
  const c = S.ctx, t = c.currentTime + delay, o = c.createOscillator(), e = c.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  e.gain.setValueAtTime(0.0001, t); e.gain.linearRampToValueAtTime(g, t + 0.006); e.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(e).connect(ui); o.start(t); o.stop(t + dur + 0.02);
}
function air(f0, f1, dur, g, q = 4, delay = 0, attack = 0.004) {
  const c = S.ctx, t = c.currentTime + delay, s = c.createBufferSource(), f = c.createBiquadFilter(), e = c.createGain();
  s.buffer = noise; f.type = 'bandpass'; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  e.gain.setValueAtTime(0.0001, t); e.gain.linearRampToValueAtTime(g, t + attack); e.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f).connect(e).connect(ui); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.02);
}
S.hover = () => { if (!ok()) return; air(7200, 9000, 0.03, 0.05, 8); tone(2400, 2600, 0.03, 0.012); };
S.click = () => { if (!ok()) return; air(9000, 11000, 0.025, 0.08, 6); air(8000, 10000, 0.03, 0.06, 6, 0.07); tone(880, 1320, 0.08, 0.03); };
S.open = () => { if (!ok()) return; air(600, 4200, 0.32, 0.05, 1.6, 0, 0.12); tone(523, 784, 0.24, 0.022, 'sine', 0.02); tone(784, 1047, 0.3, 0.014, 'sine', 0.08); };
S.close = () => { if (!ok()) return; air(3800, 600, 0.26, 0.045, 1.6, 0, 0.03); tone(784, 523, 0.18, 0.018); };
S.whoosh = () => { if (!ok()) return; air(400, 2400, 0.55, 0.04, 0.8, 0, 0.25); };
S.toggle = () => {
  S.on = !S.on; try { sessionStorage.setItem(KEY, S.on ? 'on' : 'off'); } catch (e) {}
  if (!S.ctx) boot(); const c = S.ctx; if (!c) return sync();
  c.resume(); master.gain.setTargetAtTime(S.on ? 1 : 0, c.currentTime, 0.15);
  if (S.on) { S.track.play().catch(() => {}); S.mg.gain.setTargetAtTime(0.55, c.currentTime, 0.8); setTimeout(S.click, 60); }
  else S.mg.gain.setTargetAtTime(0, c.currentTime, 0.15), setTimeout(() => !S.on && S.track.pause(), 600);
  sync();
};
function sync() { document.querySelectorAll('.sb').forEach(b => { b.classList.toggle('off', !S.on); b.classList.toggle('live', !!(S.on && S.ctx)); b.setAttribute('aria-pressed', S.on); b.setAttribute('aria-label', S.on ? 'Sound on – click to mute' : 'Sound off – click to turn on'); }); }
addEventListener('DOMContentLoaded', sync); sync();

// first click / key starts audio (browsers block it before that)
const first = e => { if (e.target.closest && e.target.closest('.sb')) return; boot(); removeEventListener('pointerdown', first, true); removeEventListener('keydown', first, true); };
addEventListener('pointerdown', first, true); addEventListener('keydown', first, true);
addEventListener('pagehide', () => { try { if (S.track) sessionStorage.setItem(POS, S.track.currentTime); } catch (e) {} });

// wire the page: hover ticks on anything clickable, taps on click
const HOV = 'a, button, .mc, .ind a, .chips2 button, .loc-list button, .pin button';
document.addEventListener('pointerover', e => {
  if (e.pointerType !== 'mouse') return; const el = e.target.closest(HOV); if (!el || el === lastEl) return;
  lastEl = el; const now = performance.now(); if (now - lastHover < 45) return; lastHover = now; S.hover();
});
document.addEventListener('pointerout', e => { const el = e.target.closest(HOV); if (el && !el.contains(e.relatedTarget)) lastEl = null; });
document.addEventListener('click', e => { if (e.target.closest('.sb')) return; if (e.target.closest(HOV)) S.click(); }, true);
})();
