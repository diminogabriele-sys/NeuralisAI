"""Monta reel.tpl.html = testa (CSS/HTML) + motore + corpo della scena.
Uso: python tools/assemble.py reel-11 lib/collage_head.html lib/collage_engine.js "Titolo pagina" [extra_css_file] [replace_from=>replace_to ...]"""
import sys
d, head, eng, title = sys.argv[1:5]
h = open(head, encoding='utf-8').read()
import re
h = re.sub(r'<title>.*?</title>', f'<title>{title}</title>', h)
for arg in sys.argv[5:]:
    if '=>' in arg:
        a, b = arg.split('=>', 1); h = h.replace(a, b)
    else:
        h = h.replace('</style>', open(arg, encoding='utf-8').read() + '\n</style>')
e = open(eng, encoding='utf-8').read() if eng != '-' else ''
b = open(f'{d}/body.js', encoding='utf-8').read()
open(f'{d}/reel.tpl.html', 'w', encoding='utf-8').write(h + '<script>\n' + e + b)
print('ok', d)
