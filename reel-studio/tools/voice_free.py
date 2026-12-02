# Free, offline Italian voice-over (no API key, no cost), mixed over the music bed.
# Engines: kokoro (default, more natural: im_nicola = man, if_sara = woman) or piper (it_IT-paola-medium).
# Usage: python3 tools/voice_free.py lines.json music.wav out.wav [--engine kokoro --voice im_nicola]
#        python3 tools/voice_free.py lines.json music.wav out.wav --engine piper --model voices/it_IT-paola-medium.onnx
#   lines.json: [{"t": 0.2, "end": 3.6, "text": "..."}, ...]   t = start second, end = latest end (optional)
# Each line is spoken at a natural pace; if it would overrun "end" it is sped up (down to 0.78x length).
# Setup once: pip install kokoro-onnx soundfile  +  voices/kokoro-v1.0.onnx and voices/voices-v1.0.bin
#             (github.com/thewh1teagle/kokoro-onnx releases, model-files-v1.0). Piper: pip install piper-tts.
# Tip: write foreign words as they sound in Italian ("slot mascin", "ei ai", "linc in bio").
import json, subprocess, sys, tempfile, os, argparse

ap = argparse.ArgumentParser()
ap.add_argument('lines'); ap.add_argument('music'); ap.add_argument('out')
VD = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'voices')
ap.add_argument('--engine', default='kokoro', choices=['kokoro', 'piper'])
ap.add_argument('--voice', default='im_nicola')
ap.add_argument('--voices-dir', default=VD)
ap.add_argument('--model', default=os.path.join(VD, 'it_IT-paola-medium.onnx'))
ap.add_argument('--pace', type=float, default=0.93, help='Piper length scale: lower = faster')
ap.add_argument('--music-gain', type=float, default=0.55)
a = ap.parse_args()

K = None
def synth(text, path, ls):
    global K
    if a.engine == 'kokoro':
        from kokoro_onnx import Kokoro; import soundfile as sf
        if K is None: K = Kokoro(os.path.join(a.voices_dir, 'kokoro-v1.0.onnx'), os.path.join(a.voices_dir, 'voices-v1.0.bin'))
        smp, sr = K.create(text, voice=a.voice, speed=min(1.5, 1 / ls), lang='it')
        sf.write(path, smp, sr)
        return len(smp) / sr
    subprocess.run([sys.executable, '-m', 'piper', '-m', a.model, '-f', path, '--length-scale', str(ls), '--sentence-silence', '0.12'],
                   input=text.encode(), check=True, capture_output=True)
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path]).decode())

lines = json.load(open(a.lines)); tmp = tempfile.mkdtemp(); clips = []
for i, l in enumerate(lines):
    p = f'{tmp}/v{i}.wav'; ls = a.pace; d = synth(l['text'], p, ls)
    for _ in range(3):  # speed up until it fits its slot (not below 0.72x length)
        if 'end' not in l or l['t'] + d <= l['end'] or ls <= 0.72: break
        ls = max(0.72, ls * (l['end'] - l['t']) / d * 0.98); d = synth(l['text'], p, ls)
    flag = '  <-- SFORA' if 'end' in l and l['t'] + d > l['end'] + 0.05 else ''
    print(f"{l['t']:6.2f}s  +{d:4.2f}s  x{ls:.2f}  {l['text']}{flag}")
    clips.append((p, l['t']))

args = ['ffmpeg', '-y', '-loglevel', 'error', '-i', a.music]
for p, _ in clips: args += ['-i', p]
f = []
for i, (_, t) in enumerate(clips):
    f.append(f'[{i+1}:a]aresample=44100,adelay={int(t*1000)}|{int(t*1000)},apad[v{i}]')
f.append(''.join(f'[v{i}]' for i in range(len(clips))) + f'amix=inputs={len(clips)}:normalize=0,'
         'highpass=f=90,equalizer=f=3000:t=q:w=1:g=3,acompressor=threshold=0.12:ratio=3:attack=5:release=120,volume=1.6[vo]')
f.append('[vo]asplit[vo1][vo2]')
f.append(f'[0:a]aresample=44100,volume={a.music_gain}[m]')
f.append('[m][vo1]sidechaincompress=threshold=0.04:ratio=6:attack=15:release=350[duck]')
f.append('[duck][vo2]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.95[out]')
subprocess.run(args + ['-filter_complex', ';'.join(f), '-map', '[out]', '-ac', '2', a.out], check=True)
print('ok ->', a.out)
