"""Mixa la voce con gli effetti sonori (senza ducking: gli effetti sono brevi).
Uso: python tools/mixfx.py vo sfx.wav mix.wav [guadagno_effetti=0.9]"""
import json, os, subprocess, sys
wd, fx, out = sys.argv[1:4]; g = float(sys.argv[4]) if len(sys.argv) > 4 else .9
tm = json.load(open(os.path.join(wd, 'timing.json')))
args = ['ffmpeg', '-y', '-loglevel', 'error', '-i', fx] + sum([['-i', l['file']] for l in tm['lines']], [])
f = [f"[{i+1}:a]aresample=44100,adelay={int(l['t']*1000)}|{int(l['t']*1000)},apad[v{i}]" for i, l in enumerate(tm['lines'])]
n = len(tm['lines'])
f.append(''.join(f'[v{i}]' for i in range(n)) + f'amix=inputs={n}:normalize=0,highpass=f=70,acompressor=threshold=0.2:ratio=2:attack=8:release=200[vo]')
f.append(f'[0:a]aresample=44100,volume={g}[fx]')
f.append('[fx][vo]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.9:level=disabled[out]')
subprocess.run(args + ['-filter_complex', ';'.join(f), '-map', '[out]', '-ac', '2', out], check=True)
print('ok ->', out)
