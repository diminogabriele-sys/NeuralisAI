# Natural, conversational Italian voice-over with the OpenAI speech API (~1 cent per reel).
# The VOICE sets the pace: each scene is stretched to fit its line, and the reel is re-timed to match.
#
# Step 1: python3 tools/voice_ai.py speak script.json workdir/
#   script.json: {"voice": "ash", "segments": [{"from": 0, "to": 3.5, "text": "..."}, ...]}
#     from/to = the scene's start/end in the reel's ORIGINAL timeline (seconds), text = what is said over it.
#   Writes workdir/clip_NN.wav and workdir/timing.json:
#     {"warp": [[orig, new], ...], "duration": new_total, "lines": [{"t": start, "file": ...}], "cues": [...]}
#   Render the reel with  reel.html?warp=<json of timing.warp>  (the page maps new time -> original time).
# Step 2: python3 tools/voice_ai.py mix workdir/ music.wav out.wav   (music ducked under the voice)
# Needs OPENAI_API_KEY in the environment. TTS_MODEL (default gpt-4o-mini-tts) can be overridden.
import json, os, subprocess, sys, urllib.request, urllib.error

STYLE = ("Parla in italiano madrelingua con una voce naturale e umana, come una persona vera che racconta "
         "a un amico una cosa interessante che ha appena scoperto. Ritmo normale, né lento né veloce. "
         "Piccole pause e respiri naturali tra le frasi, intonazione varia, un leggero sorriso nella voce. "
         "Niente tono da spot pubblicitario, da annunciatore o da lettura.")

def dur(p):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]).decode())

K = None
def kokoro_say(text, path, voice):
    global K
    from kokoro_onnx import Kokoro; import soundfile as sf
    vd = os.environ.get('VOICES_DIR', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'voices'))
    if K is None: K = Kokoro(os.path.join(vd, 'kokoro-v1.0.onnx'), os.path.join(vd, 'voices-v1.0.bin'))
    smp, sr = K.create(text, voice=voice, speed=float(os.environ.get('KOKORO_SPEED', 1.12)), lang='it'); sf.write(path, smp, sr)

def speak_whole(sc, wd):
    """Una sola registrazione per tutto il copione (intonazione continua, cadenza umana).
    I confini delle scene si ricavano dopo con words.py dai tempi delle parole."""
    key = os.environ.get('OPENAI_API_KEY') or sys.exit('OPENAI_API_KEY non impostata')
    model, voice = os.environ.get('TTS_MODEL', 'gpt-4o-mini-tts'), sc.get('voice', 'echo')
    text = '\n\n'.join(s['text'] for s in sc['segments'])
    p = os.path.join(wd, 'clip_00.wav'); raw = p + '.raw.wav'
    body = json.dumps({'model': model, 'voice': voice, 'input': text, 'response_format': 'wav', 'instructions': sc.get('instructions', STYLE)}).encode()
    req = urllib.request.Request('https://api.openai.com/v1/audio/speech', data=body, headers={'Authorization': f'Bearer {key}', 'Content-Type': 'application/json'})
    with urllib.request.urlopen(req, timeout=300) as r, open(raw, 'wb') as f: f.write(r.read())
    tempo = float(sc.get('tempo', 1.0)); trim = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05'
    af = f'{trim},areverse,{trim},areverse' + (f',atempo={tempo}' if abs(tempo - 1) > 1e-3 else '')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', raw, '-af', af, p], check=True); os.remove(raw)
    d = dur(p); lead, tail = sc.get('lead', 0.1), sc.get('tail', 0.4)
    tm = {'whole': True, 'segments_text': [s['text'] for s in sc['segments']], 'lead': lead, 'tail': tail,
          'warp': [[0, 0], [len(sc['segments']), round(lead + d + tail, 3)]], 'duration': round(lead + d + tail, 3),
          'lines': [{'t': lead, 'file': p, 'dur': round(d, 2), 'text': text}], 'cues': []}
    json.dump(tm, open(os.path.join(wd, 'timing.json'), 'w'), indent=1)
    print(f'voce unica {d:.2f}s -> lancia words.py per i confini delle scene')

def speak(script_path, wd):
    sc = json.load(open(script_path)); os.makedirs(wd, exist_ok=True)
    if sc.get('whole'): return speak_whole(sc, wd)
    engine = os.environ.get('TTS_ENGINE', sc.get('engine', 'openai'))  # 'kokoro' = free offline fallback
    key = os.environ.get('OPENAI_API_KEY') if engine == 'openai' else None
    if engine == 'openai' and not key: sys.exit('OPENAI_API_KEY non impostata (oppure TTS_ENGINE=kokoro per la voce gratuita)')
    voice, model = sc.get('voice', 'ash'), os.environ.get('TTS_MODEL', 'gpt-4o-mini-tts')
    lead, tail = sc.get('lead', 0.15), sc.get('tail', 0.35)
    warp, lines, cues, new = [[0, 0]], [], [], 0.0
    for i, s in enumerate(sc['segments']):
        p = os.path.join(wd, f'clip_{i:02d}.wav')
        if engine == 'kokoro':
            kokoro_say(s['text'], p, os.environ.get('KOKORO_VOICE', 'im_nicola'))
        else:
            body = json.dumps({'model': model, 'voice': voice, 'input': s['text'], 'response_format': 'wav',
                               'instructions': sc.get('instructions', STYLE)}).encode()
            req = urllib.request.Request('https://api.openai.com/v1/audio/speech', data=body,
                                         headers={'Authorization': f'Bearer {key}', 'Content-Type': 'application/json'})
            try:
                with urllib.request.urlopen(req) as r, open(p, 'wb') as f: f.write(r.read())
            except urllib.error.HTTPError as e:
                sys.exit(f'OpenAI ha risposto {e.code}: {e.read().decode()[:300]}')
        # trim silence at both ends, then gently speed up (TEMPO, default 1.08) keeping the pitch
        tmp = p + '.tmp.wav'; os.replace(p, tmp)
        tempo = float(os.environ.get('TEMPO', sc.get('tempo', 1.08)))
        trim = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05'
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', tmp, '-af',
                        f'{trim},areverse,{trim},areverse,atempo={tempo}', p], check=True); os.remove(tmp)
        d = dur(p); orig = s['to'] - s['from']
        length = max(orig, lead + d + tail)
        lines.append({'t': round(new + lead, 3), 'file': p, 'dur': round(d, 2), 'text': s['text']})
        print(f"{s['from']:5.1f}-{s['to']:5.1f}s  voce {d:4.2f}s  scena {orig:4.2f} -> {length:4.2f}s  {s['text']}")
        if i: cues.append(round(new, 2))
        new += length; warp.append([s['to'], round(new, 3)])
    json.dump({'warp': warp, 'duration': round(new, 3), 'lines': lines, 'cues': cues}, open(os.path.join(wd, 'timing.json'), 'w'), indent=1)
    print('durata totale', round(new, 2), 's  ->', os.path.join(wd, 'timing.json'))

def mix(wd, music, out, music_gain=0.5):
    tm = json.load(open(os.path.join(wd, 'timing.json')))
    args = ['ffmpeg', '-y', '-loglevel', 'error', '-i', music]
    for l in tm['lines']: args += ['-i', l['file']]
    f = [f"[{i+1}:a]aresample=44100,adelay={int(l['t']*1000)}|{int(l['t']*1000)},apad[v{i}]" for i, l in enumerate(tm['lines'])]
    n = len(tm['lines'])
    f.append(''.join(f'[v{i}]' for i in range(n)) + f'amix=inputs={n}:normalize=0,highpass=f=80,'
             'acompressor=threshold=0.15:ratio=2.5:attack=5:release=150,volume=1.5[vo]')
    f += ['[vo]asplit[vo1][vo2]', f'[0:a]aresample=44100,volume={music_gain}[m]',
          '[m][vo1]sidechaincompress=threshold=0.04:ratio=5:attack=20:release=400[duck]',
          '[duck][vo2]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.95[out]']
    subprocess.run(args + ['-filter_complex', ';'.join(f), '-map', '[out]', '-ac', '2', out], check=True)
    print('ok ->', out)

if __name__ == '__main__':
    if sys.argv[1] == 'speak': speak(sys.argv[2], sys.argv[3])
    elif sys.argv[1] == 'mix': mix(sys.argv[2], sys.argv[3], sys.argv[4], float(sys.argv[5]) if len(sys.argv) > 5 else 0.5)
    else: sys.exit(__doc__)
