# Builds the correct answer bell (two strikes going up) by additive synthesis.
# Run from the folder you want the .wav files in: python3 tools/make-bell.py
import numpy as np, wave, sys
sr = 48000
# bell modes measured from the reference: frequency ratio to the main tone, level (dB), decay (dB per second)
MODES = [(0.5, -11, 16),            # added: an octave-below hum for body
         (1.0, 0, 18), (2.0, -15, 30), (2.442, -10, 12), (4.389, -16, 30),
         (6.708, -9, 42), (6.925, -17, 28), (9.35, -22, 70), (12.28, -30, 130)]
def strike(f0, dur):
    t = np.arange(int(dur * sr)) / sr
    y = np.zeros_like(t)
    rng = np.random.default_rng(int(f0))
    for r, db, dec in MODES:
        a = 10 ** (db / 20)
        env = 10 ** (-dec * t / 20)
        ph = rng.uniform(0, 2 * np.pi)
        # each mode is a pair a hair apart, for the slow shimmer a real bell has
        y += a * env * (np.sin(2 * np.pi * f0 * r * t + ph) + .6 * np.sin(2 * np.pi * (f0 * r + 1.3 + r * .4) * t + ph * 1.7)) / 1.6
    attack = 1 - np.exp(-t / .0015)
    click = rng.standard_normal(len(t)) * np.exp(-t / .004) * .05          # the hammer touching the bell
    click = np.convolve(click, np.ones(4) / 4, 'same')
    return (y * attack + click)
def bell(step, base=700., gap=.16, dur=1.9):
    n = int(dur * sr); out = np.zeros(n)
    a = strike(base, dur); out += a
    b = strike(base * step, dur - gap) * 1.1; out[int(gap * sr):] += b
    fade = np.ones(n); k = int(.3 * sr); fade[-k:] = np.linspace(1, 0, k) ** 2
    out *= fade
    return out / np.abs(out).max() * .89
for name, step in [('third', 2 ** (4 / 12)), ('fourth', 2 ** (5 / 12))]:
    y = bell(step)
    w = wave.open(f'bell-up-{name}.wav', 'w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
    w.writeframes((y * 32767).astype(np.int16).tobytes()); w.close()
