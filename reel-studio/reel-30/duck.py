"""Abbassa gli effetti solo mentre la voce parla (margine minimo), a piena forza nelle pause.
Uso: python duck.py sfx.wav sfx_duck.wav guadagno_fx [margine_dB]   (dopo: mixfx.py vo sfx_duck.wav mix.wav 1)"""
import json, subprocess, sys, wave, numpy as np
src, out, G, M = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4]) if len(sys.argv) > 4 else 8
SR = 44100; tm = json.load(open('vo/timing.json')); n = len(tm['lines'])
f = ''.join(f"[{i}:a]aresample={SR},adelay={int(l['t']*1000)}:all=1,apad=whole_dur=32[v{i}];" for i, l in enumerate(tm['lines'])) + ''.join(f'[v{i}]' for i in range(n)) + f'amix=inputs={n}:normalize=0,highpass=f=70,acompressor=threshold=0.2:ratio=2:attack=8:release=200'
v = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', *sum([['-i', l['file']] for l in tm['lines']], []), '-filter_complex', f, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, '<f4').astype(float)
w = wave.open(src); fx = np.frombuffer(w.readframes(w.getnframes()), '<i2').reshape(-1, 2) / 32768 * G; N = len(fx); v = np.resize(v[:N], N) if len(v) >= N else np.pad(v, (0, N - len(v)))
# secondo colpo di buzzer nella pausa dopo «eliminato», dove non c'e' voce
sys.path.insert(0, '../tools'); import sfx as S
e = next(x['e'] for x in json.load(open('vo/words.json', encoding='utf-8')) if x['w'].startswith('eliminato')); b = S.buzzer(.27, .34) * G; i = int((e + .02) * SR)
fx = fx.copy(); fx[i:i + len(b)] += b[:, None]
def sm(x, d): k = int(d * SR); c = np.cumsum(np.pad(x, (k // 2 + 1, k - k // 2))); return np.maximum(0, c[k:] - c[:-k])[:N] / k
vr, fr = np.sqrt(sm(v ** 2, .2)), np.sqrt(sm(fx.mean(1) ** 2, .12)) + 1e-6
g = np.where(vr > 10 ** (-34 / 20), np.minimum(1, vr * 10 ** (-M / 20) / fr), 1.)
h = 2205; g = np.repeat(np.array([g[max(0, i - h):i + 441 + h].min() for i in range(0, N, 441)]), 441)[:N]  # minimo locale: nessun picco alla fine delle parole
j = next(x['t'] for x in json.load(open('vo/words.json', encoding='utf-8')) if x['w'].startswith('Whama')); a = int((j - .05) * SR); g[a:a + int(.35 * SR)] = np.maximum(g[a:a + int(.35 * SR)], .45)  # il colpo e' grave: non maschera la voce
c = np.cumsum(np.pad(g, (1103, 1102), mode='edge')); g = (c[2204:] - c[:-2204])[:N] / 2204
o = np.clip(fx[:len(g)] * g[:, None], -1, 1)
with wave.open(out, 'wb') as q: q.setnchannels(2); q.setsampwidth(2); q.setframerate(SR); q.writeframes((o * 32767).astype('<i2').tobytes())
print('ok', out, 'riduzione massima dB', round(20 * np.log10(g.min()), 1))
