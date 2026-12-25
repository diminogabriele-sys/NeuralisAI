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
    elif ww:  # allineamento parola per parola (difflib) tra copione e trascrizione, interpolando i buchi
        import difflib
        nz = lambda w: re.sub(r'[^a-z0-9àèéìòù]', '', w.lower())
        A, Bw = [nz(w) for w in script], [nz(w['word']) for w in ww]
        tt = [None] * len(script)
        for blk in difflib.SequenceMatcher(None, A, Bw, autojunk=False).get_matching_blocks():
            for q in range(blk.size): tt[blk.a + q] = (ww[blk.b + q]['start'], ww[blk.b + q]['end'])
        known = [i for i, v in enumerate(tt) if v]
        for i in range(len(tt)):
            if tt[i]: continue
            lo = max([j for j in known if j < i], default=None); hi = min([j for j in known if j > i], default=None)
            t0 = tt[lo][1] if lo is not None else ww[0]['start']; t1 = tt[hi][0] if hi is not None else ww[-1]['end']
            n0 = lo if lo is not None else -1; n1 = hi if hi is not None else len(tt)
            f0 = (i - n0) / (n1 - n0); f1 = (i + 1 - n0) / (n1 - n0); tt[i] = (t0 + (t1 - t0) * f0, t0 + (t1 - t0) * f1)
        print(f'seg {n}: {len(ww)} parole trascritte vs {len(script)} nel testo -> allineate ({len(known)} abbinate)')
    else:  # proportional by characters inside the spoken span
        a = ww[0]['start'] if ww else 0; e = ww[-1]['end'] if ww else l['dur']
        tot = sum(len(w) for w in script); acc = 0; tt = []
        for w in script:
            s0 = a + (e - a) * acc / tot; acc += len(w); tt.append((s0, a + (e - a) * acc / tot))
        print(f'seg {n}: {len(ww)} parole trascritte vs {len(script)} nel testo -> tempi proporzionali')
    for w, (s0, e0) in zip(script, tt):
        out.append({'t': round(l['t'] + s0, 3), 'e': round(l['t'] + e0, 3), 'w': w, 'seg': n})
if tm.get('whole'):  # una sola registrazione: assegna le parole ai segmenti e ricava i confini delle scene
    import re as _re
    counts = [len([w for w in _re.split(r'\s+', t.strip()) if _re.search(r'\w', w)]) for t in tm['segments_text']]
    k = 0
    for n, c in enumerate(counts):
        for w in out[k:k + c]: w['seg'] = n
        k += c
    starts = [next(w['t'] for w in out if w['seg'] == n) for n in range(len(counts))]
    warp = [[0, 0]] + [[n, round(max(0.0, starts[n] - .12), 3)] for n in range(1, len(counts))] + [[len(counts), tm['duration']]]
    tm['warp'] = warp; tm['cues'] = [w[1] for w in warp[1:-1]]
    json.dump(tm, open(os.path.join(wd, 'timing.json'), 'w'), indent=1)
    print('confini scene:', [w[1] for w in warp])
json.dump(out, open(os.path.join(wd, 'words.json'), 'w'), ensure_ascii=False)
print(len(out), 'parole ->', os.path.join(wd, 'words.json'))
