// ===== reel kit: utility condivise (inserite da build.py al posto di __KIT__) =====
const END = B[B.length - 1];
const $ = id => document.getElementById(id);
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), seg = (t, a, b) => cl((t - a) / (b - a));
const eo = x => 1 - Math.pow(1 - x, 3), e5 = x => 1 - Math.pow(1 - x, 5), ei = x => x * x * x;
const eio = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const spr = p => p <= 0 ? 0 : p >= 1.6 ? 1 : 1 - Math.exp(-6 * p) * Math.cos(10 * p);
const pop = (t, a, d = .45) => spr(seg(t, a, a + d) * 1.6);
const lerp = (a, b, x) => a + (b - a) * x;
const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const norm = w => w.toLowerCase().replace(/[^a-zàèéìòù0-9]/g, '');
// tempo di una parola: wt('slot') oppure wt('non', 1) (seconda occorrenza) oppure wt('non', 0, seg)
function wt(word, k = 0, sg = null) {
  const m = WORDS.filter(x => norm(x.w) === norm(word) && (sg === null || x.seg === sg));
  if (!m.length) { console.warn('parola non trovata', word); return sg !== null ? B[sg] + .3 : 0; }
  return m[Math.min(k, m.length - 1)].t;
}
const scn = t => { for (let i = 0; i < B.length - 1; i++) if (t < B[i + 1]) return i; return B.length - 2; };
const lin = c => new THREE.Color(c).convertSRGBToLinear();

// ---------- testi cinetici: righe che salgono da una maschera, le vecchie si spengono ----------
const TX = [];
// opts: {until, dim, dimTo, cls, rot, align, color, from:'up'|'down'|'left'|'scale', font, wdth:[da,a], spacing}
function tx(at, html, x, y, size, o = {}) {
  const d = document.createElement('div'); d.className = 'kt ' + (o.cls || ''); d.style.left = x + 'px'; d.style.top = y + 'px';
  d.style.fontSize = size + 'px'; if (o.w) d.style.width = o.w + 'px'; if (o.align) d.style.textAlign = o.align;
  d.innerHTML = `<span>${html}</span>`; $('ov').appendChild(d); const it = Object.assign({ d, s: d.firstChild, at }, o); TX.push(it);
  // adatta la dimensione perché la riga non esca dallo schermo (misura con la larghezza finale del font variabile)
  if (o.fit !== false) { if (o.wdth) it.s.style.fontVariationSettings = `"wdth" ${o.wdth[1]}`; const room = 1080 - x - 60; let fs = size; while (it.s.offsetWidth > room && fs > 20) { fs *= .96; d.style.fontSize = fs + 'px'; } if (o.wdth) it.s.style.fontVariationSettings = `"wdth" ${o.wdth[0]}`; }
  return it;
}
function txRender(t) {
  TX.forEach(it => {
    const on = t >= it.at - .001 && (it.until == null || t < it.until);
    it.d.style.opacity = on ? 1 : 0; if (!on) return;
    const p = e5(seg(t, it.at, it.at + (it.dur || .32)));
    let tr = '';
    if (it.from === 'scale') tr = `scale(${lerp(1.6, 1, p)})`, it.d.style.opacity = p;
    else if (it.from === 'left') tr = `translateX(${(1 - p) * -110}%)`;
    else if (it.from === 'down') tr = `translateY(${(1 - p) * -110}%)`;
    else tr = `translateY(${(1 - p) * 110}%)`;
    it.s.style.transform = tr;
    if (it.wdth) it.s.style.fontVariationSettings = `"wdth" ${lerp(it.wdth[0], it.wdth[1], eio(seg(t, it.at, it.at + (it.wdur || .6))))}`;
    if (it.color) it.s.style.color = typeof it.color === 'function' ? it.color(t) : it.color;
    if (it.dim != null && t >= it.dim) it.s.style.color = it.dimTo || 'rgba(128,128,128,.55)';
    if (it.rot) it.d.style.transform = `rotate(${it.rot}deg)`;
    if (it.fn) it.fn(it, t);
  });
}

// ---------- sottotitoli karaoke (max 3 parole, stop alla punteggiatura) ----------
const CH = []; { let cur = []; WORDS.forEach((w, i) => { cur.push(i); const nx = WORDS[i + 1]; if (cur.length >= 3 || /[.,?!:…”]$/.test(w.w) || !nx || nx.seg !== w.seg) { CH.push(cur); cur = []; } }); }
const clean = w => w.replace(/[“”"]/g, '').replace(/[,:;]$/, '');
function subs(t, hideFrom = END) {
  const el = $('sub'); let ci = -1; for (let i = 0; i < CH.length; i++) if (WORDS[CH[i][0]].t - .06 <= t) ci = i;
  if (ci < 0 || t > WORDS[CH[ci][CH[ci].length - 1]].e + .5 || t >= hideFrom) { el.style.opacity = 0; return; }
  el.style.opacity = 1;
  if (el.dataset.ci != ci) { el.dataset.ci = ci; el.innerHTML = '<div class="box">' + CH[ci].map(i => `<span>${clean(WORDS[i].w)}</span>`).join('') + '</div>';
    const bx = el.firstChild; bx.style.whiteSpace = 'nowrap'; let fs = parseFloat(getComputedStyle(bx).fontSize); while (bx.offsetWidth > 980 && fs > 24) { fs *= .95; bx.style.fontSize = fs + 'px'; } }
  [...el.firstChild.children].forEach((s, j) => { const w = WORDS[CH[ci][j]]; const p = seg(t, w.t - .05, w.t + .15);
    s.style.opacity = t >= w.t - .06 ? 1 : .25; s.className = t >= w.t - .03 && t < w.e + .08 ? 'on' : '';
    s.style.transform = `translateY(${(1 - e5(p)) * 14}px)`; });
}

// ---------- grana ----------
let GC, GI; function grain(f) { if (!GC) { GC = $('grain').getContext('2d'); GI = GC.createImageData(360, 640); }
  for (let i = 0; i < GI.data.length; i += 4) { const v = rnd(i * .37 + (f % 8) * 3.1) * 255; GI.data[i] = GI.data[i + 1] = GI.data[i + 2] = v; GI.data[i + 3] = 255; } GC.putImageData(GI, 0, 0); }

// ---------- texture punto rotondo per THREE.Points ----------
function dotTex() { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.beginPath(); g.arc(32, 32, 30, 0, 7); g.fill(); const t = new THREE.CanvasTexture(c); return t; }
let DT; function ptsMat(size, color = null) { DT = DT || dotTex(); return new THREE.PointsMaterial({ size, map: DT, alphaTest: .5, vertexColors: color === null, color: color === null ? 0xffffff : lin(color), toneMapped: false, sizeAttenuation: true }); }
function ptsGeo(arr, cols) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3)); if (cols) g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); return g; }
// campiona i pixel accesi di un disegno su canvas -> punti [x,y] normalizzati (0..1)
function sample(w, h, draw, step = 6) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h); const d = g.getImageData(0, 0, w, h).data; const out = [];
  for (let y = step / 2; y < h; y += step) for (let x = step / 2; x < w; x += step) { const i = (Math.floor(y) * w + Math.floor(x)) * 4; if (d[i + 3] > 128) out.push([x / w, y / h, d[i], d[i + 1], d[i + 2]]); } return out; }

// ---------- CTA del brand (uguale nei 3 reel) ----------
function ctaBuild() {
  const d = document.createElement('div'); d.id = 'cta'; d.innerHTML = `
  <div class="q"><span class="l1">Vuoi portare</span><span class="l2">l'AI nella tua</span><span class="l3">attività<i>?</i></span></div>
  <div class="pill">Siti web + automazioni AI su misura<small>link in bio ↓</small></div>
  <div class="brand"><b>NeuralisAI</b> · Neuralis Studio</div>`; document.body.appendChild(d);
}
function cta(t, t0, linkT, brandT) {
  const d = $('cta'), on = t >= t0; d.style.opacity = on ? 1 : 0; if (!on) return; const lt = t - t0;
  d.style.clipPath = `circle(${e5(seg(lt, 0, .45)) * 150}% at 50% 50%)`;
  ['l1', 'l2', 'l3'].forEach((c, i) => { const p = e5(seg(lt, .15 + i * .14, .5 + i * .14)); d.querySelector('.' + c).style.transform = `translateY(${(1 - p) * 110}%)`; });
  const q = d.querySelector('.q i'); q.style.transform = `scale(${pop(t, t0 + .7, .5)}) rotate(${(1 - pop(t, t0 + .7, .5)) * 40}deg)`;
  const pp = pop(t, linkT - .35, .45); const pl = d.querySelector('.pill'); pl.style.opacity = pp > 0 ? 1 : 0; pl.style.transform = `scale(${pp * (1 + (t > linkT + .5 ? .02 * Math.sin((t - linkT) * 7) : 0))})`;
  const b = d.querySelector('.brand'); b.style.opacity = seg(t, brandT, brandT + .3); b.style.transform = `translateY(${(1 - e5(seg(t, brandT, brandT + .4))) * 30}px)`;
}
const CTA_CSS = `
#cta{position:absolute;inset:0;background:#15170F;z-index:40;opacity:0;font-family:'Inter Tight',sans-serif}
#cta .q{position:absolute;left:80px;right:80px;top:420px;color:#F6F2EA;font-weight:800;font-size:118px;line-height:1.02;letter-spacing:-.035em}
#cta .q span{display:block;overflow:hidden;padding-bottom:.06em}#cta .q span{transform:translateY(110%)}
#cta .q .l3{color:#D9FF0E}#cta .q i{display:inline-block;font-style:normal;color:#D9FF0E}
#cta .pill{position:absolute;left:70px;right:70px;top:1000px;padding:30px 30px 34px;border-radius:60px;background:#D9FF0E;color:#15170F;font-weight:800;font-size:44px;text-align:center;letter-spacing:-.01em;line-height:1.15}#cta .pill small{display:block;font-size:56px;margin-top:8px;letter-spacing:-.02em}
#cta .brand{position:absolute;left:0;right:0;top:1250px;text-align:center;color:#939F97;font-weight:600;font-size:46px}#cta .brand b{color:#F6F2EA;font-weight:800}`;
{ const s = document.createElement('style'); s.textContent = CTA_CSS; document.head.appendChild(s); }
