# The correct answer chime: two notes on a tuned metal bar (C, then the G
# above it), each echoing away. Built by additive synthesis, then a feedback
# echo. Run from the folder you want the .wav files in:
#   python3 tools/make-chime.py
import numpy as np, wave
sr = 48000
# the bar's modes: ratio to the note, level (dB), decay (dB per second)
BAR = [(1.0, 0, 85), (2.0, -6, 110), (4.0, -12, 120), (7.0, -7, 170), (10.0, -9, 230)]
def note(f0, dur, layers=((1, 0),)):
    t = np.arange(int(dur * sr)) / sr
    y = np.zeros_like(t)
    for mult, ldb in layers:
        for r, db, dec in BAR:
            f = f0 * mult * r
            if f > sr / 2.2: continue
            y += 10 ** ((db + ldb) / 20) * 10 ** (-dec * t / 20) * np.sin(2 * np.pi * f * t)
    # a soft mallet: a few milliseconds of attack, and a little low thump for body
    y *= 1 - np.exp(-t / .002)
    y += .12 * np.sin(2 * np.pi * f0 * .5 * t) * np.exp(-t / .03)
    return y
def lowpass(y, cut):
    a = np.exp(-2 * np.pi * cut / sr); out = np.zeros_like(y); s = 0.
    for i, v in enumerate(y): s = (1 - a) * v + a * s; out[i] = s
    return out
def chime(gap, delay, repeats=5, fb_db=-9, total=3.0):
    n = int(total * sr); dry = np.zeros(n)
    c = note(523.25, 1.6, layers=((1, 0), (2, -2)))       # C, with the C above it
    g = note(783.99, 1.6) * 1.05                          # then G
    dry[:len(c)] += c
    k = int(gap * sr); dry[k:k + len(g)] += g[:n - k]
    out = dry.copy(); rep = dry
    for i in range(1, repeats + 1):
        rep = lowpass(rep, 9000) * 10 ** (fb_db / 20)        # each echo a little darker and quieter
        d = int(delay * sr) * i
        out[d:] += rep[:n - d]
    end = np.nonzero(np.abs(out) > 10 ** (-60 / 20) * np.abs(out).max())[0][-1]
    out = out[:min(n, end + int(.05 * sr))]
    k = int(.25 * sr); out[-k:] *= np.linspace(1, 0, k) ** 2
    return out / np.abs(out).max() * .89
for name, gap, delay in [('like-reference', .34, .45), ('quick', .17, .30)]:
    y = chime(gap, delay)
    w = wave.open(f'chime-{name}.wav', 'w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
    w.writeframes((y * 32767).astype(np.int16).tobytes()); w.close()
    print(name, round(len(y) / sr, 2), 's')
