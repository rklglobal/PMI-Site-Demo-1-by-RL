"""Original calm piano piece for PMI Demo 6 ("Port Lavaca Morning"). Synthesized from scratch: no samples, no borrowed melody.
66 BPM, D major, slow broken chords in the left hand, a sparse singing melody, long reverb. Loops seamlessly."""
import numpy as np
from scipy.signal import fftconvolve
SR = 44100
rng = np.random.default_rng(7)
BPM = 66; BEAT = 60 / BPM
def hz(m): return 440 * 2 ** ((m - 69) / 12)

cache = {}
def note(m, vel, dur):
    """piano-like tone: inharmonic partials with per-partial decay, soft hammer, gentle detune"""
    key = (m, round(vel, 2), round(dur, 2))
    if key in cache: return cache[key]
    f0 = hz(m); n = int((dur + 2.5) * SR); t = np.arange(n) / SR
    B = 0.0004 * (f0 / 261) ** 0.5
    out = np.zeros(n)
    bright = 0.35 + 0.65 * vel
    for k in range(1, 14):
        fk = f0 * k * np.sqrt(1 + B * k * k)
        if fk > 12000: break
        amp = (1 / k ** (1.35 - 0.4 * bright)) * (0.9 if k % 2 else 1.0)
        dec = (0.55 + 2.2 * (f0 / 440) ** 0.6) * (1 + 0.55 * (k - 1))   # higher partials die faster
        for d in (-0.6, 0.6):                                           # two slightly detuned strings
            out += amp * 0.5 * np.sin(2 * np.pi * (fk + d * k * 0.05) * t + rng.random() * 6.28) * np.exp(-t * dec)
    # second, slower decay stage (piano "aftersound")
    out *= 0.75 + 0.25 * np.exp(-t * 0.8)
    att = np.minimum(1, t / 0.004)
    # damper: release after the note length
    rel = np.where(t < dur, 1.0, np.exp(-(t - dur) * 6))
    hammer = rng.standard_normal(n) * np.exp(-t * 300) * 0.02 * vel
    y = (out * att * rel + hammer) * vel
    cache[key] = y
    return y

# ---- composition ----
# progression (2 bars each, 4/4): Dmaj9 – Bm7(add11) – Gmaj7 – Asus4→A ; second half: Em9 – F#m7 – Gmaj7(#11) – Asus2
P = [
  ([50, 57, 64, 66, 69], [74, 76]),   # D  (D A E F# A)
  ([47, 54, 62, 64, 69], [73, 71]),   # Bm7 add11
  ([43, 50, 57, 62, 66], [71, 74]),   # Gmaj7
  ([45, 52, 57, 62, 64], [69, 73]),   # Asus4 -> A
  ([40, 47, 54, 59, 66], [71, 69]),   # Em9
  ([42, 49, 57, 61, 64], [69, 68]),   # F#m7
  ([43, 50, 57, 61, 66], [66, 69]),   # Gmaj7#11
  ([45, 52, 59, 61, 64], [64, 66]),   # Asus2
]
# melody lines per 2-bar chord, (beat offset, midi, length in beats, velocity); four passes with variation
MEL = [
  [[(0, 78, 3, .55), (3, 76, 1, .4), (4, 74, 2, .45), (6, 73, 2, .35)],
   [(0, 74, 2, .5), (2, 73, 1, .35), (3, 71, 3, .45), (6, 69, 2, .3)],
   [(1, 71, 1, .4), (2, 74, 2, .5), (4, 78, 3, .5), (7, 76, 1, .35)],
   [(0, 76, 4, .5), (4, 73, 2, .4), (6, 69, 2, .35)],
   [(0, 71, 2, .45), (2, 74, 2, .45), (4, 79, 3, .55), (7, 78, 1, .35)],
   [(0, 76, 3, .5), (3, 73, 1, .35), (4, 69, 4, .4)],
   [(0, 74, 2, .45), (2, 78, 2, .5), (4, 81, 3, .55), (7, 79, 1, .35)],
   [(0, 78, 2, .5), (2, 76, 2, .4), (4, 73, 4, .4)]],
]
# pass 2: melody an octave-flavoured variation; pass 3: sparse (just chords + few notes); pass 4: = pass 1 softer
def vary(line, kind):
    if kind == 'sparse': return [n for i, n in enumerate(line) if i in (0, len(line) - 1)]
    if kind == 'soft': return [(b, m, l, v * 0.8) for b, m, l, v in line]
    if kind == 'high': return [(b, m + (12 if m < 76 else 0), l, v * 0.75) for b, m, l, v in line]
    return line
PASSES = ['none', 'base', 'high', 'sparse', 'base', 'soft']   # first pass is chords only (intro)

events = []   # (time s, midi, dur s, vel)
bar = 4 * BEAT; t0 = 0
for pi, kind in enumerate(PASSES):
    for ci, (ch, _) in enumerate(P):
        start = t0 + ci * 2 * bar
        lo, *up = ch
        # left hand: low root on 1, broken chord in eighths rising and falling, two bars
        pat = [lo, up[0], up[1], up[2], up[3], up[2], up[1], up[0]]
        for bb in range(2):
            s = start + bb * bar
            events.append((s, lo - 12 if pi in (2, 4) else lo, bar * 1.8, .5))
            for k, m in enumerate(pat):
                v = .26 + .08 * (k == 0) + rng.random() * .04
                if kind == 'sparse' and k % 2: continue
                events.append((s + k * BEAT / 2 + rng.normal(0, .006), m, BEAT * 1.6, v))
        if kind != 'none':
            for b, m, l, v in vary(MEL[0][ci], kind):
                events.append((start + b * BEAT + rng.normal(0, .01), m, l * BEAT * 1.1, v))
    t0 += len(P) * 2 * bar
TOTAL = t0
print('length %.1f s' % TOTAL)

N = int((TOTAL + 8) * SR)
L = np.zeros(N); R = np.zeros(N)
for t, m, d, v in events:
    y = note(m, v, d); i = int(t * SR); j = min(N, i + len(y))
    pan = np.clip((m - 60) / 40, -0.6, 0.6)
    L[i:j] += y[:j - i] * (1 - pan) * 0.5; R[i:j] += y[:j - i] * (1 + pan) * 0.5

# hall reverb: decaying noise IR, darker over time
ir_n = int(3.2 * SR); ti = np.arange(ir_n) / SR
def ir(seed):
    r = np.random.default_rng(seed).standard_normal(ir_n) * np.exp(-ti * 2.1)
    # simple low-pass that closes over time
    out = np.copy(r); a = 0.0
    for k in range(1, ir_n, 1): pass
    return r
from scipy.signal import butter, lfilter
b, a = butter(2, 3500 / (SR / 2))
irL = lfilter(b, a, ir(1)); irR = lfilter(b, a, ir(2))
irL /= np.abs(irL).sum() ** .5 * 18; irR /= np.abs(irR).sum() ** .5 * 18
wetL = fftconvolve(L, irL)[:N]; wetR = fftconvolve(R, irR)[:N]
L = L * 0.78 + wetL * 0.55; R = R * 0.78 + wetR * 0.55
# warmth: gentle low-pass + tiny high shelf cut
b, a = butter(2, 7500 / (SR / 2)); L = lfilter(b, a, L); R = lfilter(b, a, R)

# seamless loop: fold the reverb tail past TOTAL back onto the start
n = int(TOTAL * SR); tail = N - n
L[:tail] += L[n:]; R[:tail] += R[n:]; L = L[:n]; R = R[:n]
st = np.stack([L, R], 1)
st /= np.abs(st).max() / 0.85
# soft fade-in only for the very first play would break the loop, so the intro pass is quiet chords instead
import wave
pcm = (st * 32767).astype(np.int16)
with wave.open('/tmp/pmi-piano.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print('ok')
