import json, os
t = json.load(open('vo/timing.json', encoding='utf-8')); w = json.load(open('vo/words.json', encoding='utf-8'))
bpm = json.load(open('music.json'))['bpm'] if os.path.exists('music.json') else 120
s = open('reel.tpl.html', encoding='utf-8').read()
s = s.replace('__KIT__', open('../lib/kit.js', encoding='utf-8').read())
s = s.replace('__B__', json.dumps([x[1] for x in t['warp']])).replace('__W__', json.dumps(w, ensure_ascii=False)).replace('__BPM__', str(bpm))
open('reel.html', 'w', encoding='utf-8').write(s)
print('reel.html ok, durata', t['duration'], 'bpm', bpm)
