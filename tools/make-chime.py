# The correct answer chime: two notes on a tuned metal bar, C and then the
# G above it, each left to ring with a slow shimmer in a large, soft reverb.
# Built by additive synthesis. Run from the folder you want the .wav in:
#   python3 tools/make-chime.py
import numpy as np, wave
sr = 48000
# the bar's modes: ratio to the note, level (dB), decay (dB per second)
BAR = [(1.0, 0, 24), (2.0, -6, 32), (4.0, -8, 45), (7.0, -4, 70), (10.0, -7, 100)]
rng = np.random.default_rng(7)

def note(f0, dur, layers=((1, 0),)):
    t = np.arange(int(dur * sr)) / sr
    L = np.zeros_like(t); R = np.zeros_like(t)
    for mult, ldb in layers:
        for r, db, dec in BAR:
            f = f0 * mult * r
            if f > sr / 2.2: continue
            a = 10 ** ((db + ldb) / 20) * 10 ** (-dec * t / 20)
            # each mode is two tones a fraction of a hertz apart, one per side:
            # they drift in and out of phase, which is the shimmer
            L += a * np.sin(2 * np.pi * f * t)
            R += a * np.sin(2 * np.pi * (f + .7 + .15 * r) * t + 1.3)
    trem = 1 + .12 * np.sin(2 * np.pi * 4.6 * t)            # a gentle vibraphone-like pulse
    att = 1 - np.exp(-t / .003)
    return L * trem * att, R * trem * att

def reverb(x, secs=2.6, seed=0):
    n = int(secs * sr); t = np.arange(n) / sr
    ir = np.random.default_rng(seed).standard_normal(n) * np.exp(-t * 6.9 / secs)
    ir = np.convolve(ir, np.ones(3) / 3, 'same')            # soften the top of the tail
    ir[:int(.025 * sr)] = 0                                 # a short gap before the room answers
    ir /= np.sqrt(np.sum(ir ** 2))
    m = len(x) + n
    return np.fft.irfft(np.fft.rfft(x, m) * np.fft.rfft(ir, m), m)[:len(x)]

def chime(gap, total=2.8, wet=.5):
    n = int(total * sr); L = np.zeros(n); R = np.zeros(n)
    cl, cr = note(523.25, total, layers=((1, 0), (2, -3)))   # C, with the C above it
    # the C is damped once the G is struck, so only the G rings on
    t = np.arange(n) / sr
    damp = np.where(t < gap, 1, np.exp(-(t - gap) / .03))
    cl *= damp; cr *= damp
    gl, gr = note(783.99, total - gap)                       # then G
    gL = np.zeros(n); gR = np.zeros(n)
    k = int(gap * sr); m = min(n - k, len(gl)); gL[k:k + m] = gl[:m] * 1.1; gR[k:k + m] = gr[:m] * 1.1
    # the G fills the room; only a little of the short C goes into the reverb, so it stays short
    L = cl + gL + wet * reverb(gL + .25 * cl, seed=1)
    R = cr + gR + wet * reverb(gR + .25 * cr, seed=2)
    f = int(.5 * sr); fade = np.ones(n); fade[-f:] = np.linspace(1, 0, f) ** 2
    out = np.stack([L * fade, R * fade], 1)
    return out / np.abs(out).max() * .89

for name, gap in [('rising', .16)]:      # the first note lasts 0.16 s
    y = chime(gap)
    w = wave.open(f'chime-{name}.wav', 'w'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr)
    w.writeframes((y * 32767).astype(np.int16).tobytes()); w.close()
    print(name, round(len(y) / sr, 2), 's')
