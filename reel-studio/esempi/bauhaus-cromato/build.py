import json,sys
t=json.load(open('vo/timing.json')); w=json.load(open('vo/words.json'))
s=open('reel.tpl.html').read().replace('__B__',json.dumps([x[1] for x in t['warp']])).replace('__W__',json.dumps(w,ensure_ascii=False)).replace('__F__',open('helv.json').read()).replace('__C__','{}')
open('reel.html','w').write(s)
