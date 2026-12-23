"""Abbassa gli effetti solo mentre la voce parla, lasciandoli a piena forza nelle pause. Vale per tutti i reel (finish.sh lo lancia fra sfx.py e mixfx.py).
Uso (dalla cartella del reel): python ../tools/duck.py vo sfx.wav sfx_duck.wav [guadagno_effetti=0.75] [margine_dB=10]
Il guadagno e' gia' applicato qui: dopo, lancia mixfx.py con guadagno 1."""
import json, os, subprocess, sys, wave
import numpy as np
if len(sys.argv) < 4: sys.exit(__doc__)
wd, src, out = sys.argv[1:4]; G = float(sys.argv[4]) if len(sys.argv) > 4 else .75; M = float(sys.argv[5]) if len(sys.argv) > 5 else 10
SR = 44100
w = wave.open(src); assert (w.getframerate(), w.getnchannels(), w.getsampwidth()) == (SR, 2, 2), 'atteso wav 44100 stereo 16 bit'
fx = np.frombuffer(w.readframes(w.getnframes()), '<i2').reshape(-1, 2) / 32768 * G; N = len(fx)
# voce trattata come in mixfx.py, lunga quanto gli effetti
L = json.load(open(os.path.join(wd, 'timing.json')))['lines']; n = len(L)
f = ''.join(f"[{i}:a]aresample={SR},adelay={int(l['t'] * 1000)}:all=1,apad=whole_dur={N / SR:.3f}[v{i}];" for i, l in enumerate(L)) + ''.join(f'[v{i}]' for i in range(n)) + f'amix=inputs={n}:normalize=0,highpass=f=70,acompressor=threshold=0.2:ratio=2:attack=8:release=200'
v = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', *sum([['-i', l['file']] for l in L], []), '-filter_complex', f, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, '<f4').astype(float)
v = v[:N] if len(v) >= N else np.pad(v, (0, N - len(v)))
def sm(x, d): k = int(d * SR); c = np.cumsum(np.pad(x, (k // 2 + 1, k - k // 2))); return np.maximum(0, c[k:] - c[:-k])[:N] / k  # media mobile
vr, fr = np.sqrt(sm(v ** 2, .2)), np.sqrt(sm((fx ** 2).mean(1), .12)) + 1e-6
g = np.where(vr > 10 ** (-34 / 20), np.minimum(1, vr * 10 ** (-M / 20) / fr), 1.)
h = 2205; g = np.repeat(np.array([g[max(0, i - h):i + 441 + h].min() for i in range(0, N, 441)]), 441)[:N]  # minimo locale: nessun picco ai bordi delle parole
c = np.cumsum(np.pad(g, (1103, 1102), mode='edge')); g = ((c[2204:] - c[:-2204]) / 2204)[:N]; g = np.pad(g, (0, N - len(g)), mode='edge')
o = np.clip(fx * g[:, None], -1, 1)
with wave.open(out, 'wb') as q: q.setnchannels(2); q.setsampwidth(2); q.setframerate(SR); q.writeframes((o * 32767).astype('<i2').tobytes())
print('ok', out, 'riduzione massima dB', round(20 * np.log10(max(g.min(), 1e-6)), 1))
