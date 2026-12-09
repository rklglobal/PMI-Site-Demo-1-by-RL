import * as THREE from 'three';
import { buildSet, CITIES } from './models.js?v=1';

/* Particle engine (from Demo 3), trimmed for Demo 6: builds only the keys it is given (Demo 6 uses the map).
   Particle engine for Demo 3. One fixed canvas sits behind the page. Sections that show a model carry a
   .stage element; the engine fits the model into whichever stage is on screen, so the model scrolls with
   the page like any other content. Opaque sections cover the canvas; when no stage is visible the engine
   stops drawing. */
export const KEYS = ['plant', 'mech', 'shop', 'civil', 'soft', 'clean', 'pipe', 'fac', 'rail', 'map'];
export { CITIES };

export function createEngine(canvas, opts = {}) {
  const mobile = innerWidth < 760, N = opts.n || (mobile ? 120000 : 220000), K0 = opts.keys || KEYS;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'high-performance' });
  const DPR = Math.min(devicePixelRatio, 2); renderer.setPixelRatio(DPR);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100); camera.position.z = 7.2;
  const group = new THREE.Group(), spin = new THREE.Group(); group.add(spin); scene.add(group);
  const SH = {}, R = Math.random;

  // build the hero refinery first, everything else a little later so the page opens fast
  Object.assign(SH, buildSet(N, [K0[0]]));
  const queue = K0.slice(1); const later = () => { const k = queue.shift(); if (!k) return; Object.assign(SH, buildSet(N, [k])); if (pendingKey === k) setShape(k); setTimeout(later, 30); };
  setTimeout(later, 2600);

  const geo = new THREE.BufferGeometry(), rnd = new Float32Array(N * 4); for (let i = 0; i < N * 4; i++) rnd[i] = R();
  const scatter = new Float32Array(N * 3); for (let i = 0; i < N * 3; i++) scatter[i] = (R() - 0.5) * 14;
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
  geo.setAttribute('aFrom', new THREE.BufferAttribute(scatter, 3));
  geo.setAttribute('aTo', new THREE.BufferAttribute(SH[K0[0]].pos.slice(), 3));
  geo.setAttribute('aT0', new THREE.BufferAttribute(new Float32Array(N), 1));
  geo.setAttribute('aT1', new THREE.BufferAttribute(SH[K0[0]].tint.slice(), 1));
  geo.setAttribute('aRnd', new THREE.BufferAttribute(rnd, 4));
  const U = { uInk: { value: new THREE.Vector3(0.07, 0.075, 0.09) }, uT: { value: 0 }, uTime: { value: 0 }, uPix: { value: 1 }, uMouse: { value: new THREE.Vector2(9, 9) }, uAspect: { value: 1 }, uSize: { value: 0.0085 }, uScale: { value: 1 }, uMin: { value: DPR * 0.8 }, uIntro: { value: 0 }, uFlat: { value: 0 }, uFade: { value: 0 }, uC: { value: new THREE.Vector3(0, 0, 1) }, uLive: { value: 0 }, uOrb: { value: new THREE.Vector3(0, 0, 0) }, uHQ: { value: new THREE.Vector2(99, 99) } };
  const mat = new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false,
    vertexShader: `
      attribute vec3 aFrom, aTo; attribute vec4 aRnd; attribute float aT0, aT1;
      uniform float uT, uTime, uPix, uAspect, uSize, uScale, uMin, uIntro, uFlat, uFade, uLive; uniform vec3 uC, uOrb; uniform vec2 uHQ; varying float vP; uniform vec2 uMouse; varying float vA; varying float vTint; varying float vR;
      void main(){
        vec2 rad = aFrom.xy - uC.xy; float dl = mix(aRnd.x, clamp(length(rad) / uC.z, 0.0, 1.0) * 0.9 + aRnd.x * 0.1, uIntro), dls = mix(0.8, 0.45, uIntro);
        float t = clamp(uT * (1.0 + dls) - dl * dls, 0.0, 1.0);
        float e = t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
        e = mix(e, 1.0 - pow(1.0 - t, 3.0), uIntro);
        vec3 p = mix(aFrom, aTo, e);
        if (uIntro > 0.5) {      // opening: the logo breaks up from the centre outward, gathers into a turning cloud, then builds the refinery
          float th = aRnd.x * 6.2832 + uTime * 2.6, cr = (0.18 + aRnd.y * 0.95) * (1.0 + 0.2 * sin(uTime * 9.0 + aRnd.z * 40.0));
          vec3 nrg = vec3(uC.xy + vec2(cos(th), sin(th)) * cr, (aRnd.z - 0.5) * 0.9);
          float ia = smoothstep(0.0, 0.26, t), ib = smoothstep(0.44, 1.0, t); ib = ib * ib * (3.0 - 2.0 * ib);
          p = mix(mix(aFrom, nrg, ia), aTo, ib);
        }
        float burst = sin(3.14159 * e) * (1.0 - 0.72 * uIntro);
        float ang = burst * (0.6 + aRnd.y) * 1.6; float c = cos(ang), s = sin(ang);
        p.xz = mat2(c, -s, s, c) * p.xz;
        p += burst * vec3((aRnd.w - 0.35) * 3.2, sin(aRnd.y * 6.283 + uTime) * 0.5 + (aRnd.z - 0.5) * 1.2, (aRnd.y - 0.5) * 2.0);
        float loose = step(0.97, aRnd.w) * (1.0 - uFlat);      // a few loose particles orbit the model as a dust ring (not on the map)
        float oa = uTime * (0.08 + aRnd.x * 0.12) + aRnd.y * 6.283, orad = 2.1 + aRnd.z * 1.2;
        vec3 orb = vec3(cos(oa) * orad, sin(oa * 0.7 + aRnd.x * 6.0) * 0.5 + (aRnd.z - 0.5) * 1.4, sin(oa) * orad * 0.8);
        p = mix(p, orb, loose * (1.0 - burst * 0.5));
        // Demo 6 map: the map is alive. ~7% of the particles leave the map and circle it in drifting elliptical bands,
        // every map particle turns on its own small orbit, and a pulse rolls out from Port Lavaca (HQ) across the coast.
        float fl = uFlat * uLive * smoothstep(0.6, 1.0, e);
        float band = step(0.94, aRnd.w) * fl;
        // Demo 2's dust belt, wrapped round the whole map: a thick, soft belt tilted toward the viewer, passing in front of the map below and behind it above
        float bt = uTime * (0.07 + aRnd.x * 0.11) + aRnd.y * 6.2832, br = 2.75 + aRnd.z * 0.5 + 0.12 * sin(aRnd.x * 40.0);
        vec3 bp = vec3(uOrb.x + cos(bt) * br * 1.0, uOrb.y - sin(bt) * br * 0.58 + sin(bt * 2.0 + aRnd.x * 6.0) * 0.08 + (aRnd.w - 0.97) * 4.0, sin(bt) * br * 0.32);
        p = mix(p, bp, band * smoothstep(0.0, 1.0, (e - 0.6) * 2.5));
        float behind = band * smoothstep(0.1, -0.5, bp.z);
        float mo = (1.0 - band) * uFlat * (0.004 + aRnd.z * 0.009);
        float ma = uTime * (0.5 + aRnd.y * 1.3) * (aRnd.x > 0.5 ? 1.0 : -1.0) + aRnd.x * 60.0;
        p.xy += mo * vec2(cos(ma), sin(ma * 1.07));
        float hd = length(aTo.xy - uHQ), cyc = mod(uTime, 4.0), ph = cyc * 1.35;      // a wave leaves Port Lavaca (HQ) every 4 s
        float ring = exp(-pow(hd - ph, 2.0) * 60.0) * (1.0 - smoothstep(1.2, 5.2, ph)) * smoothstep(0.0, 0.08, ph);
        float core = exp(-hd * hd * 260.0) * (0.55 + 0.45 * exp(-cyc * 3.0));                       // HQ glows and flares as each wave leaves
        vP = (1.0 - band) * uFlat * uLive * max(ring, core);
        p += 0.0025 * vec3(sin(uTime * 1.3 + aRnd.x * 40.0), cos(uTime * 1.1 + aRnd.y * 40.0), sin(uTime * 0.9 + aRnd.z * 40.0));
        vTint = mix(aT0, aT1, e) * (1.0 - loose) * (1.0 - band) * (1.0 - uFlat * uLive) + band * step(0.985, aRnd.x);   // the pins mark the cities on the map, so the red city dots step aside
        p += min(vTint, 1.0) * 0.008 * vec3(sin(uTime * 9.0 + aRnd.x * 50.0), cos(uTime * 8.0 + aRnd.y * 50.0), sin(uTime * 7.0 + aRnd.z * 50.0)) * (1.0 - uFlat);
        float spark = clamp(vTint - 2.0, 0.0, 1.0); vR = aRnd.y;
        p += spark * 0.012 * vec3(sin(uTime * 23.0 + aRnd.x * 90.0), cos(uTime * 19.0 + aRnd.y * 90.0), sin(uTime * 17.0 + aRnd.z * 90.0));
        float edge = uFade > 0.0 ? 1.0 - smoothstep(uFade * 0.72, uFade, length(p.xz)) * (1.0 - loose) : 1.0;      // soften the far edge of the ground so the model doesn't spill into the text
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        vec2 d = (gl_Position.xy / gl_Position.w - uMouse) * vec2(uAspect, 1.0);
        // mouse: a small red swirl - particles near the pointer light up red and spin around it, with only a slight push
        float md = length(d), f = smoothstep(0.07, 0.0, md);
        float sw = sin(uTime * 3.0 + aRnd.x * 6.2832) * 0.5 + 0.5, va = f * (1.4 + 0.6 * sw);      // twist the particles round the pointer like a small vortex: no empty hole
        vec2 dr = mat2(cos(va), sin(va), -sin(va), cos(va)) * d;
        gl_Position.xy += (dr - d) / vec2(uAspect, 1.0) * gl_Position.w;
        vP = max(vP, f * f * (0.7 + 0.3 * sw) * step(0.35, aRnd.z));
        float sz = uSize * uScale * (0.6 + aRnd.z * 0.9) * (1.0 - band * 0.25 + vP * 0.7 + burst * 0.5 + min(vTint, 1.0) * 0.3 + clamp(vTint - 1.0, 0.0, 1.0) * (0.6 + 0.5 * sin(uTime * 30.0 + aRnd.x * 60.0)) + spark * (0.15 + 0.7 * step(0.0, sin(uTime * (14.0 + aRnd.z * 20.0) + aRnd.x * 60.0)))) * uPix / -mv.z;
        gl_PointSize = min(max(sz, uMin), uMin * 9.0);
        float depth = clamp((-mv.z - 5.4) / 3.6, 0.0, 1.0);
        vA = smoothstep(1.0, 3.8, -mv.z) * (0.75 + 0.25 * aRnd.x) * mix(1.0, 0.22, depth * depth) * (1.0 - loose * 0.4) * min(1.0, sz / uMin + 0.35) * mix(1.0, smoothstep(0.0, 0.05, t), uIntro) * edge * (1.0 - behind * 0.45) * (1.0 - band * 0.25 * (0.5 + 0.5 * sin(uTime * 2.0 + aRnd.z * 30.0))) + vP * 0.5;
      }`,
    fragmentShader: `varying float vA; varying float vTint; varying float vR; varying float vP; uniform vec3 uInk; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.38, d); vec3 col = mix(mix(uInk, vec3(0.89, 0.12, 0.14), clamp(vTint, 0.0, 1.0)), vec3(0.1, 0.45, 0.95), clamp(vTint - 1.0, 0.0, 1.0)); col = mix(col, mix(vec3(1.0, 0.36, 0.0), vec3(1.0, 0.74, 0.05), vR), clamp(vTint - 2.0, 0.0, 1.0)); col = mix(col, vec3(0.88, 0.19, 0.12), clamp(vP, 0.0, 1.0) * 0.6); gl_FragColor = vec4(col, a * min(1.0, vA * 0.92 + min(vTint, 1.0) * 0.4)); }`,
  });
  const cloud = new THREE.Points(geo, mat); cloud.frustumCulled = false; spin.add(cloud);

  let cur = K0[0], pendingKey = null, morph = { on: false, t0: 0, dur: 1 };
  function setShape(key, dur = 2.2) {
    if (!SH[key]) { pendingKey = key; return; } pendingKey = null; if (key === cur && !morph.on) return; cur = key;
    const a = geo.attributes, s = SH[key];
    // start from where every particle is now (mid-morph included) so quick changes never jump
    if (morph.on && U.uT.value < 1) { const k = Math.min(1, U.uT.value), F = a.aFrom.array, T = a.aTo.array; for (let i = 0; i < F.length; i++) F[i] += (T[i] - F[i]) * k; } else a.aFrom.array.set(a.aTo.array);
    a.aTo.array.set(s.pos); a.aT0.array.set(a.aT1.array); a.aT1.array.set(s.tint);
    a.aFrom.needsUpdate = a.aTo.needsUpdate = a.aT0.needsUpdate = a.aT1.needsUpdate = true;
    U.uIntro.value = 0; U.uT.value = 0; morph = { t0: performance.now(), dur: dur * 1000, on: true };
  }

  // ---- stage fitting ----
  let stage = null, view = { x: 0, y: 0, s: 0.8, ts: 0.8 }, flatK = 0, ang = 0.4, el = 0, t0 = performance.now(), running = true;
  const map = { x: 0, y: 0, k: 1, tx: 0, ty: 0, tk: 1 };
  const ppu0 = () => (innerHeight / 2) / (Math.tan(camera.fov * Math.PI / 360) * camera.position.z);
  function fit() {
    renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
    U.uAspect.value = innerWidth / innerHeight; U.uPix.value = innerHeight * DPR / (2 * Math.tan(camera.fov * Math.PI / 360));
  }
  addEventListener('resize', fit); fit();
  function stageScale(r, flat) { const p = ppu0(); return flat ? Math.min(r.width / (4.5 * p), r.height / (3.15 * p)) : Math.min(r.width / (4.7 * p), r.height / (2.9 * p)); }

  // mouse: particles part around the pointer
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') U.uMouse.value.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight * 2 - 1)); });
  document.addEventListener('pointerleave', () => U.uMouse.value.set(9, 9));

  const v = new THREE.Vector3(), onFrame = [];
  function frame() {
    requestAnimationFrame(frame);
    const now = performance.now(), dt = Math.min(0.05, (now - t0) / 1000); t0 = now;
    if (!running || !stage) { canvas.style.visibility = 'hidden'; return; }
    canvas.style.visibility = 'visible'; el += dt; U.uTime.value = el;
    if (morph.on) { const k = Math.min(1, (now - morph.t0) / morph.dur); U.uT.value = Math.max(0, k); opts.onMorph && opts.onMorph(k); if (k >= 1) { morph.on = false; U.uIntro.value = 0; } }
    const r = stage.el.getBoundingClientRect(), flat = !!stage.flat;
    { const c = (stage.clip || stage.el).getBoundingClientRect(), W = innerWidth, H = innerHeight;      // the model never draws outside its own section
      canvas.style.clipPath = `inset(${Math.max(0, c.top).toFixed(0)}px ${Math.max(0, W - c.right).toFixed(0)}px ${Math.max(0, H - c.bottom).toFixed(0)}px ${Math.max(0, c.left).toFixed(0)}px)`; }
    view.ts = stageScale(r, flat) * (stage.zoom || 1); U.uFade.value = stage.fade || 0; view.s += (view.ts - view.s) * (stage.snap ? 1 : 0.08); stage.snap = false;
    flatK += ((flat ? 1 : 0) - flatK) * 0.06; U.uFlat.value = flatK;
    map.k += (map.tk - map.k) * 0.12; map.x += (map.tx - map.x) * 0.12; map.y += (map.ty - map.y) * 0.12;
    const mk = flat ? map.k : 1;
    camera.setViewOffset(innerWidth, innerHeight, -(r.left + r.width / 2 - innerWidth / 2), -(r.top + r.height / 2 - innerHeight / 2), innerWidth, innerHeight);
    group.scale.setScalar(view.s * mk); U.uScale.value = view.s * Math.pow(mk, flat ? 0.3 : 0.6);
    if (flat) { ang += (Math.PI * 2 * Math.round(ang / (Math.PI * 2)) - ang) * 0.08; cloud.position.set(-map.x * flatK, -map.y * flatK, 0); }
    else { ang += dt * (stage.spin || 0.16); cloud.position.set(0, 0, 0); }
    group.rotation.set(0.26 + (-0.3 - 0.26) * flatK, 0, 0); spin.rotation.y = ang;
    group.updateMatrixWorld();
    onFrame.forEach(f => f(now));
    renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);

  // ---- opening: the hero logo turns into particles that form the refinery ----
  function opening(img, logoEl) {
    const r = logoEl.getBoundingClientRect(), sr = stage.el.getBoundingClientRect(), s = stageScale(sr, false) * (stage.zoom || 1); view.s = view.ts = s;
    const p = ppu0() * s, LW = r.width / p, W = 220, H = Math.round(W * img.naturalHeight / img.naturalWidth);
    const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, W, H);
    const d = x.getImageData(0, 0, W, H).data, px = [];
    for (let i = 0; i < W * H; i++) { const rr = d[i * 4], g = d[i * 4 + 1], b = d[i * 4 + 2]; if (d[i * 4 + 3] < 128) continue; if (rr > 150 && g < 100 && b < 100) px.push(i, 1); else if (rr + g + b < 330) px.push(i, 0); }
    if (px.length < 200) return false;
    // logo centre relative to the stage centre, in model units (the model group is tilted, so undo it roughly by working in the flat plane)
    const ox = (r.left + r.width / 2 - (sr.left + sr.width / 2)) / p, oy = -((r.top + r.height / 2) - (sr.top + sr.height / 2)) / p;
    const from = geo.attributes.aFrom.array, t0a = geo.attributes.aT0.array, n = px.length / 2;
    for (let i = 0; i < N; i++) { const k = (R() * n) | 0, q = px[k * 2]; from[i * 3] = ox + ((q % W + R()) / W - 0.5) * LW; from[i * 3 + 1] = oy + (0.5 - (((q / W) | 0) + R()) / H) * LW * H / W; from[i * 3 + 2] = (R() - 0.5) * 0.02; t0a[i] = px[k * 2 + 1]; }
    U.uC.value.set(ox, oy - LW * 0.04, LW * 0.55);
    geo.attributes.aFrom.needsUpdate = geo.attributes.aT0.needsUpdate = true;
    ang = 0; group.rotation.set(0, 0, 0); U.uIntro.value = 1; U.uT.value = 0; morph = { t0: performance.now() + 60, dur: 2600, on: true };
    return true;
  }

  return {
    SH, N, camera, cloud, group, U, map,
    get cur() { return cur; },
    setShape,
    assemble(dur = 2.4) { U.uIntro.value = 0; U.uT.value = 0; morph = { t0: performance.now(), dur: dur * 1000, on: true }; },
    setInk(r, g, b) { U.uInk.value.set(r, g, b); },
    U,
    setStage(el, o = {}) { if (stage && stage.el === el) { Object.assign(stage, o); return; } stage = el ? { el, ...o } : null; },
    pause(p) { running = !p; },
    opening,
    onFrame: f => onFrame.push(f),
    // screen position of a map point (model space) -> client px
    project(at) { v.set(...at).applyMatrix4(cloud.matrixWorld).project(camera); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight, v.z]; },
    // client px -> map point (model x, y) on the z = 0 plane of the map
    unproject(cx, cy) {
      const ray = new THREE.Raycaster(); ray.setFromCamera({ x: cx / innerWidth * 2 - 1, y: -(cy / innerHeight) * 2 + 1 }, camera);
      const inv = new THREE.Matrix4().copy(cloud.matrixWorld).invert(), o = ray.ray.origin.clone().applyMatrix4(inv), d = ray.ray.direction.clone().transformDirection(inv);
      if (Math.abs(d.z) < 1e-6) return null; const k = -o.z / d.z; return [o.x + d.x * k, o.y + d.y * k];
    },
    ppu() { return ppu0() * view.s * map.k; },
  };
}
