# Word-level timings for the voice clips (OpenAI transcription, ~0.1 cent per reel), used for karaoke subtitles
# and to sync animations to specific words.
# Usage: python3 tools/words.py workdir/   (reads workdir/timing.json, writes workdir/words.json)
#   words.json: [{"t": abs_start, "e": abs_end, "w": "word", "seg": n}, ...]  words come from the SCRIPT text
#   (so names are spelled right); timings come from the transcription (proportional fallback if counts differ).
import json, os, sys, re, subprocess, urllib.request, uuid
wd = sys.argv[1]; tm = json.load(open(os.path.join(wd, 'timing.json'))); key = os.environ['OPENAI_API_KEY']
def transcribe(path):
    b = uuid.uuid4().hex; parts = []
    for k, v in [('model', 'whisper-1'), ('response_format', 'verbose_json'), ('timestamp_granularities[]', 'word'), ('language', 'it')]:
        parts.append(f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode())
    parts.append(f'--{b}\r\nContent-Disposition: form-data; name="file"; filename="a.wav"\r\nContent-Type: audio/wav\r\n\r\n'.encode() + open(path, 'rb').read() + b'\r\n')
    parts.append(f'--{b}--\r\n'.encode())
    req = urllib.request.Request('https://api.openai.com/v1/audio/transcriptions', data=b''.join(parts),
                                 headers={'Authorization': f'Bearer {key}', 'Content-Type': f'multipart/form-data; boundary={b}'})
    return json.load(urllib.request.urlopen(req)).get('words', [])
out = []
for n, l in enumerate(tm['lines']):
    script = [w for w in re.split(r'\s+', l['text'].strip()) if re.search(r'\w', w)]
    ww = transcribe(l['file'])
    if len(ww) == len(script):
        tt = [(w['start'], w['end']) for w in ww]
    else:  # proportional by characters inside the spoken span
        a = ww[0]['start'] if ww else 0; e = ww[-1]['end'] if ww else l['dur']
        tot = sum(len(w) for w in script); acc = 0; tt = []
        for w in script:
            s0 = a + (e - a) * acc / tot; acc += len(w); tt.append((s0, a + (e - a) * acc / tot))
        print(f'seg {n}: {len(ww)} parole trascritte vs {len(script)} nel testo -> tempi proporzionali')
    for w, (s0, e0) in zip(script, tt):
        out.append({'t': round(l['t'] + s0, 3), 'e': round(l['t'] + e0, 3), 'w': w, 'seg': n})
json.dump(out, open(os.path.join(wd, 'words.json'), 'w'), ensure_ascii=False)
print(len(out), 'parole ->', os.path.join(wd, 'words.json'))
