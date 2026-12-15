#!/usr/bin/env python3
"""Effetti sonori puliti sincronizzati al reel (al posto della musica).

  node tools/events.mjs reel.html > events.json
  python tools/sfx.py events.json sfx.wav --style paper|pixel|clay|riso|clean|festa [--extra parola:kind,parola#2:kind]

Gli eventi arrivano da events.mjs: tagli di scena, testi, pezzi che entrano.
--extra aggiunge effetti su parole precise del parlato (parola#n = n-esima occorrenza, da 1).
"""
import argparse, json, re, wave
import numpy as np

SR = 44100
R = np.random.default_rng(7)
def tt(d): return np.arange(int(d * SR)) / SR
def env(n, a=.005, r=None):
    x = np.arange(n) / SR; e = np.minimum(1, x / max(a, 1e-4))
    if r: e *= np.exp(-x / r)
    return e
def onepole(x, fc):
    """passa-basso a un polo con frequenza di taglio variabile (array o numero)"""
    fc = np.broadcast_to(np.asarray(fc, float), x.shape); a = np.exp(-2 * np.pi * fc / SR); y = np.empty_like(x); s = 0.0
    for i in range(len(x)): s = (1 - a[i]) * x[i] + a[i] * s; y[i] = s
    return y
def hp(x, fc): return x - onepole(x, fc)
def bp(x, lo, hi): return hp(onepole(x, hi), lo)
def norm(x, p): m = np.max(np.abs(x)) or 1; return x / m * p

# ---------- suoni ----------
def whoosh(d=.42, lo=250, hi=3200, g=.5):
    n = int(d * SR); u = np.linspace(0, 1, n); fc = lo + (hi - lo) * np.sin(np.pi * u) ** 1.5
    x = onepole(R.standard_normal(n), fc); x = hp(x, 120); e = np.sin(np.pi * u) ** 2
    return norm(x * e, g)
def tick(f=1900, g=.18):
    x = tt(.035); return np.sin(2 * np.pi * f * x) * np.exp(-x / .006) * g
def pop(f0=700, f1=260, g=.32):
    x = tt(.11); f = f1 + (f0 - f1) * np.exp(-x / .02); ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * env(len(x), .002, .035) * g
def thud(g=.45):
    x = tt(.35); f = 45 + 50 * np.exp(-x / .04); ph = 2 * np.pi * np.cumsum(f) / SR
    body = np.sin(ph) * np.exp(-x / .09); n = onepole(R.standard_normal(len(x)), 900) * np.exp(-x / .02) * .6
    return norm(body + n, g)
def paper(d=.16, g=.22):
    n = int(d * SR); x = bp(R.standard_normal(n), 900, 6000); crack = (R.random(n) < .02) * R.standard_normal(n) * 3
    x = x + onepole(crack, 5000); u = np.linspace(0, 1, n); return norm(x * np.sin(np.pi * u) ** .7, g)
def shutter(g=.35):
    a = np.concatenate([tick(2600, 1), np.zeros(int(.055 * SR)), tick(1500, 1)]); n = onepole(R.standard_normal(len(a)), 4000) * np.exp(-np.arange(len(a)) / SR / .03) * .4
    return norm(a + n, g)
def blip(f=880, d=.07, g=.13):
    x = tt(d); s = np.sign(np.sin(2 * np.pi * f * x)); return onepole(s, 3500) * env(len(x), .002, d / 2.5) * g
def arp(fs, step=.045, g=.12):
    out = np.zeros(int((len(fs) * step + .1) * SR))
    for i, f in enumerate(fs): b = blip(f, .08, g); s = int(i * step * SR); out[s:s + len(b)] += b
    return out
def boing(g=.3):
    x = tt(.32); f = 180 + 160 * np.exp(-x / .12) + 25 * np.sin(2 * np.pi * 14 * x) * np.exp(-x / .1); ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * env(len(x), .003, .08) * g
def stamp(g=.4): t = thud(g); p = paper(.09, g * .5); t[:len(p)] += p; return t
def click(g=.3): return norm(np.concatenate([tick(3200, 1), np.zeros(int(.03 * SR)), tick(2400, .6)]), g)
def riser(d=1.1, g=.22):
    n = int(d * SR); u = np.linspace(0, 1, n); x = onepole(R.standard_normal(n), 200 + 4000 * u ** 2) * u ** 2
    return norm(x, g)
def chime(g=.25):
    x = tt(1.6); s = sum(a * np.sin(2 * np.pi * 784 * m * x) * np.exp(-x / (.6 / m ** .5)) for m, a in [(1, 1), (2.01, .45), (3.0, .2), (4.2, .1)])
    return norm(s * env(len(x), .004), g)
def impact(g=.45): t = thud(g); w = whoosh(.25, 300, 1500, g * .5)[::-1]; out = np.zeros(max(len(t), len(w))); out[:len(t)] += t; out[:len(w)] += w * .6; return out

STYLES = {
  'clean': dict(cut=lambda i: whoosh(), text=lambda i: tick(1700 + 300 * (i % 3), .14), item=lambda i, a: pop(600, 260, .2)),
  'paper': dict(cut=lambda i: whoosh(.38, 300, 2600, .4) + np.pad(paper(.2, .3), (0, int(.38 * SR) - int(.2 * SR))), text=lambda i: paper(.12, .2), item=lambda i, a: paper(.15, .26) if a != 'pop' else stamp(.3)),
  'pixel': dict(cut=lambda i: arp([523, 659, 784, 1047] if i % 2 else [1047, 784, 659, 523]), text=lambda i: blip(988 if i % 2 else 1319), item=lambda i, a: blip(660)),
  'clay': dict(cut=lambda i: whoosh(.35, 200, 1800, .35), text=lambda i: pop(520 + 60 * (i % 3), 220, .26), item=lambda i, a: boing(.3) if a == 'drop' else pop(680, 250, .26)),
  'riso': dict(cut=lambda i: whoosh(.3, 400, 3800, .4), text=lambda i: stamp(.3), item=lambda i, a: tick(1500, .15)),
}
EXTRA = {'shutter': shutter, 'click': click, 'thud': thud, 'boing': boing, 'stamp': stamp, 'chime': chime, 'impact': impact,
         'arp': lambda: arp([523, 659, 784, 1047, 1319, 1568]), 'whoosh': whoosh, 'pop': pop, 'paper': paper}
# ---------- suoni aggiunti il 15 dicembre (stile "festa" e --extra) ----------
def seq(parts, total):
    """monta piu' suoni: [(inizio_in_secondi, suono), ...]"""
    out = np.zeros(int(total * SR))
    for t, s in parts: i = int(t * SR); s = s[:max(0, len(out) - i)]; out[i:i + len(s)] += s
    return out
def bells(g=.26, n=4):  # sonagli da slitta
    def shake(k):
        x = tt(.16); s = sum(np.sin(2 * np.pi * f * x + k) for f in (4150, 5230, 6380, 7420)) * .25
        return (s + hp(R.standard_normal(len(x)), 5000) * .25) * env(len(x), .003, .04)
    return norm(seq([(i * .11, shake(i) * (1 if i % 2 == 0 else .6)) for i in range(n)], n * .11 + .1), g)
def buzzer(d=.5, g=.34):  # risposta sbagliata / eliminato
    x = tt(d); s = np.sign(np.sin(2 * np.pi * 148 * x)) + np.sign(np.sin(2 * np.pi * 157 * x))
    return norm(onepole(s, 2200) * env(len(x), .004) * np.minimum(1, (d - x) / .04), g)
def scratch(g=.34):  # graffio di vinile
    n = int(.34 * SR); u = np.linspace(0, 1, n); fc = 700 + 3800 * np.abs(np.sin(2.5 * np.pi * u))
    return norm(hp(onepole(R.standard_normal(n), fc), 500) * np.abs(np.sin(2.5 * np.pi * u)) ** .6, g)
def rewind(d=.5, g=.22):  # nastro riavvolto
    x = tt(d); f = 500 + 2400 * (x / d) ** 2 + 260 * np.sin(2 * np.pi * 22 * x); s = np.sin(2 * np.pi * np.cumsum(f) / SR)
    return norm(s * np.sin(np.pi * x / d) ** .6 + bp(R.standard_normal(len(x)), 1500, 5000) * .15, g)
def radio(d=.6, g=.22):  # ricerca della stazione
    x = tt(d); f = 900 + 700 * np.sin(2 * np.pi * 2.3 * x); w = np.sin(2 * np.pi * np.cumsum(f) / SR) * .3
    return norm((bp(R.standard_normal(len(x)), 700, 4500) + w) * np.sin(np.pi * x / d) ** .5, g)
def heartbeat(g=.45):
    def b(a):
        x = tt(.2); f = 75 + 70 * np.exp(-x / .03); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x / .05) * a
    return norm(seq([(0, b(1)), (.2, b(.7)), (.62, b(1)), (.82, b(.7))], 1.05), g)
def ding(f=1568, g=.22):
    x = tt(.9); return norm((np.sin(2 * np.pi * f * x) + .35 * np.sin(2 * np.pi * f * 2.76 * x) * np.exp(-x / .08)) * env(len(x), .002, .22), g)
def notif(g=.22): return norm(seq([(0, ding(1175, 1)), (.11, ding(1568, 1))], 1.0), g)
def tictac(g=.26, n=4): return norm(seq([(i * .22, tick(2300 if i % 2 == 0 else 1600, 1)) for i in range(n)], n * .22), g)
def gameover(g=.2): return norm(seq([(i * .13, blip(f, .16, 1)) for i, f in enumerate((587, 494, 392, 247))], .62), g)
def levelup(g=.2): return norm(arp([440, 587, 740, 988], .06, 1), g)
def cheer(d=1.0, g=.2):  # brusio di pubblico
    n = int(d * SR); u = np.linspace(0, 1, n); s = sum(bp(R.standard_normal(n), lo, hi) for lo, hi in ((500, 900), (1100, 1900), (2300, 3200)))
    return norm(s * np.sin(np.pi * u) ** .8 * (1 + .3 * np.sin(2 * np.pi * 9 * u * d)), g)

STYLES['festa'] = dict(
    cut=lambda i: [whoosh, bells, rewind, scratch, radio][i % 5](),
    text=lambda i: [lambda: blip(988, .07, .12), lambda: pop(640, 260, .24), lambda: tick(2100, .16), lambda: click(.2)][i % 4](),
    item=lambda i, a: ding(1319 + 220 * (i % 3), .14) if i % 2 else pop(720, 300, .2))
EXTRA.update(bells=bells, buzzer=buzzer, scratch=scratch, rewind=rewind, radio=radio, heartbeat=heartbeat, ding=ding, notif=notif,
             tictac=tictac, gameover=gameover, levelup=levelup, cheer=cheer)

norm_w = lambda w: re.sub(r"[^a-zàèéìòù0-9']", '', w.lower()).replace("'", '')

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('events'); ap.add_argument('out'); ap.add_argument('--style', default='clean'); ap.add_argument('--extra', default='')
    a = ap.parse_args(); ev = json.load(open(a.events, encoding='utf-8')); st = STYLES[a.style]
    dur = ev['dur'] + .5; buf = np.zeros(int(dur * SR) + SR * 2); B = ev['cuts']; cta = B[-2]
    def put(t, s):
        i = int(max(0, t) * SR); buf[i:i + len(s)] += s[:len(buf) - i]
    used = []
    def free(t, gap=.09):
        if any(abs(t - u) < gap for u in used): return False
        used.append(t); return True
    for i, c in enumerate(B[1:-2], 1):  # tagli di scena (non il CTA)
        if free(c - .05, .15): put(c - .18, st['cut'](i))
    for i, t in enumerate(sorted(ev['text'])):
        if t < cta - .05 and free(t): put(t, st['text'](i))
    for i, it in enumerate(sorted(ev['items'], key=lambda x: x['t'])):
        t = it['t'] + (.3 if it['anim'] == 'drop' else 0)
        if t < cta - .05 and free(t, .12): put(t, st['item'](i, it['anim']))
    for spec in filter(None, a.extra.split(',')):
        w, kind = spec.split(':'); k = 0
        if '#' in w: w, k = w.split('#'); k = int(k) - 1
        m = [x for x in ev['words'] if norm_w(x['w']) == norm_w(w)]
        if m: put(m[min(k, len(m) - 1)]['t'] - .02, EXTRA[kind]())
        else: print('parola non trovata:', w)
    put(cta - 1.1, riser()); put(cta - .02, impact(.4)); put(cta + .55, chime(.2))
    buf = buf[:int(dur * SR)]
    buf = np.tanh(buf * 1.2) / 1.2  # morbido, senza clip duro
    st2 = np.stack([buf, np.roll(buf, 9) * .97], 1)
    pcm = (np.clip(st2, -1, 1) * 32767 * .9).astype('<i2')
    with wave.open(a.out, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
    print('ok', a.out, f'{len(used)} eventi')

if __name__ == '__main__': main()
