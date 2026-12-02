"""Genera un'immagine con l'API immagini di OpenAI (chiave da OPENAI_API_KEY, mai scritta su file).
Uso: python tools/img_ai.py out.png "prompt" [1024x1536|1024x1024|1536x1024] [opaque|transparent]
"""
import base64, json, os, sys, urllib.request

out, prompt = sys.argv[1], sys.argv[2]
size = sys.argv[3] if len(sys.argv) > 3 else '1024x1536'
bg = sys.argv[4] if len(sys.argv) > 4 else 'opaque'
body = {'model': os.environ.get('IMG_MODEL', 'gpt-image-2'), 'prompt': prompt, 'size': size, 'quality': 'high', 'n': 1, 'background': bg, 'output_format': 'png'}
req = urllib.request.Request('https://api.openai.com/v1/images/generations', data=json.dumps(body).encode(),
                             headers={'Authorization': 'Bearer ' + os.environ['OPENAI_API_KEY'], 'Content-Type': 'application/json'})
try:
    r = json.load(urllib.request.urlopen(req, timeout=300))
except urllib.error.HTTPError as e:
    sys.exit('errore API: ' + e.read().decode()[:400])
open(out, 'wb').write(base64.b64decode(r['data'][0]['b64_json']))
print('ok', out)

