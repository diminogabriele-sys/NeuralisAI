// ---------- acquerello: macchie d'acqua e inchiostro ----------
const WC = { r: '#E0533D', b: '#3E7CB1', y: '#E9B44C', g: '#6E9F6B', k: '#1B1A1E' };
const wash = (c, w, h, o = .55) => `<div style="width:${w}px;height:${h}px;border-radius:${40 + rnd(w) * 20}% ${60 - rnd(h) * 20}% ${50 + rnd(w + h) * 15}% 45%;background:radial-gradient(ellipse at 40% 45%,${c} 0%,${c}cc 45%,${c}00 72%);filter:blur(6px);opacity:${o};mix-blend-mode:multiply"></div>`;
const ink = (txt, fs, c = WC.k) => `<div class="hand" style="font-size:${fs}px;color:${c}">${txt}</div>`;
const play = s => `<svg width="${s}" height="${s}" viewBox="0 0 100 100"><path d="M24 14 L84 50 L24 86 Z" fill="${WC.r}" fill-opacity=".75" stroke="${WC.k}" stroke-width="5" stroke-linejoin="round"/></svg>`;
const wcimg = n => `<img src="img/${n}.png" style="width:100%;display:block;mix-blend-mode:multiply">`;
const strike = (id, w) => `<svg id="${id}" width="${w}" height="40" viewBox="0 0 ${w} 40" style="position:absolute;left:-10px;top:42%"><path d="M5 25 Q ${w / 2} 5 ${w - 5} 18" stroke="${WC.r}" stroke-width="12" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg>`;
function build() {
  // 0 · 19 secondi
  pc(0, B[1], wash(WC.b, 900, 700), 90, 560, { from: 'pop' });
  pc(.1, B[1], ink('il primo video', 130), 80, 300, { rot: -3 });
  pc(wt('youtube') - .1, B[1], wcimg('laptop'), 150, 640, { w: 780, from: 'drop' });
  pc(wt('youtube') + .1, B[1], play(170), 455, 735, { from: 'pop', zi: 3 });
  pc(wt('diciannove') - .1, B[1], ink('19', 300, WC.r), 640, 1000, { rot: -6, from: 'pop', zi: 4 });
  pc(wt('secondi') - .05, B[1], ink('secondi', 90), 400, 1170, { rot: -4, from: 'pop', zi: 4 });
  // 1 · 23 aprile 2005, zoo di San Diego
  pc(B[1], B[2], wash(WC.y, 1000, 800, .6), 40, 380, { from: 'pop' });
  pc(wt('aprile') - .3, B[2], ink('23 aprile 2005', 130), 70, 300, { rot: -2 });
  pc(wt('jawed') - .1, wt('zoo') - .1, wcimg('camcorder'), 230, 560, { w: 620, from: 'drop' });
  pc(wt('karim') - .05, wt('zoo') - .1, '<div class="tape" style="font-size:44px">JAWED KARIM · COFONDATORE</div>', 90, 1150, { rot: -2, from: 'pop' });
  pc(wt('zoo') - .2, B[2], wcimg('palm'), 620, 480, { w: 340, from: 'drop' });
  pc(wt('zoo') - .1, B[2], wcimg('elephant'), 60, 820, { w: 640, from: 'left' });
  pc(wt('san') - .1, B[2], '<div class="tape r" style="font-size:52px">ZOO DI SAN DIEGO</div>', 90, 1170, { rot: 2, from: 'pop' });
  // 2 · le proboscidi
  pc(B[2], B[3], wash(WC.g, 1000, 900, .5), 40, 380, { from: 'pop' });
  pc(B[2] + .05, B[3], wcimg('elephant'), 40, 520, { w: 1000, from: 'drop', fn: (t) => ({ s: 1 + .05 * seg(t, B[2], B[3]) }) });
  pc(wt('dice') - .1, wt('proboscidi') - .1, ink('«…»', 160), 700, 330, { from: 'pop' });
  pc(wt('proboscidi') - .1, B[3], ink('proboscidi', 140), 70, 300, { rot: -2 });
  pc(wt('molto') - .05, B[3], ink('molto, molto lunghe', 90, WC.r), 120, 450, { rot: 2, from: 'pop' });
  pc(wt('basta') - .05, B[3], '<div class="stamp" style="font-size:110px;background:#FBF8F1">E BASTA.</div>', 300, 1130, { rot: -5, from: 'pop', zi: 4 });
  // 3 · il caricamento
  pc(B[3], B[4], wash(WC.r, 950, 760, .45), 60, 420, { from: 'pop' });
  pc(B[3] + .05, B[4], wcimg('laptop'), 90, 560, { w: 900, from: 'drop' });
  pc(wt('titolo') - .1, B[4], '<div style="width:600px;background:#fff;border:5px solid #1B1A1E;border-radius:14px;padding:18px 24px;font-family:Courier Prime;font-weight:700;font-size:52px;box-shadow:8px 10px 0 rgba(0,0,0,.15)"><span id="upt"></span><span style="opacity:.6">|</span><div style="margin-top:14px;height:16px;border-radius:8px;background:#e7e2d6"><div id="upb" style="height:100%;width:0;border-radius:8px;background:#E0533D"></div></div></div>', 240, 690, { from: 'pop', zi: 4 });
  pc(wt('io') - .05, B[4], ink('io allo zoo', 110, WC.r), 120, 1120, { rot: -3, from: 'pop', zi: 4 });
  // 4 · nessun montaggio, nessuna strategia
  pc(B[4], B[5], wash(WC.b, 1000, 1000, .4), 40, 330, { from: 'pop' });
  pc(wt('montaggio') - .2, B[5], `<div style="position:relative">${ink('montaggio', 140)}${strike('s1', 600)}</div>`, 90, 360, { rot: -3, from: 'pop' });
  pc(wt('strategia') - .2, B[5], `<div style="position:relative">${ink('strategia', 140)}${strike('s2', 560)}</div>`, 160, 560, { rot: 2, from: 'pop' });
  for (let i = 0; i < 14; i++) pc(wt('partito') - .1 + i * .06, B[5], play(110 + rnd(i) * 80), 70 + (i % 4) * 230 + rnd(i + 3) * 80, 760 + Math.floor(i / 4) * 110 + rnd(i + 7) * 60, { from: 'pop', rot: (rnd(i + 1) - .5) * 30 });
  pc(wt('online') - .1, B[5], '<div class="stamp" style="font-size:96px;background:#FBF8F1">IL VIDEO ONLINE</div>', 90, 1150, { rot: -4, from: 'pop', zi: 5 });
}
const TITLE = 'Me at the zoo';
window.renderAt = function (t) { const k = scn(t), f = Math.round(t * 30); FREEZE = -1;
  ST.style.transform = `scale(${1 + .03 * seg(t, B[Math.min(k, 5)], B[Math.min(k + 1, 6)])})`;
  pcRender(t);
  const ut = $('upt'); if (ut) { const n = Math.floor(TITLE.length * seg(t, wt('me') - .1, wt('zoo', 1) + .1)); ut.textContent = TITLE.slice(0, n); $('upb').style.width = (100 * eo(seg(t, wt('zoo', 1), wt('io') + .6))) + '%'; }
  [['s1', wt('nessuna')], ['s2', wt('eppure')]].forEach(([id, a]) => { const e = $(id); if (e) e.firstChild.setAttribute('stroke-dashoffset', 1 - e5(seg(t, a - .3, a + .1))); });
  txRender(t); subs(t, B[5]); cta(t, B[5], wt('siti') + .3, wt('link') + .2); grain(f); };
const imgs = ['elephant', 'camcorder', 'laptop', 'palm'].map(n => new Promise(r => { const i = new Image(); i.onload = r; i.onerror = r; i.src = `img/${n}.png`; }));
Promise.all([...imgs, ...['700 100px "Caveat"', '100px "Anton"', '700 50px "Courier Prime"', '800 60px "Inter Tight"', '600 40px "Inter Tight"'].map(x => document.fonts.load(x))]).then(() => {
  build(); ctaBuild(); window.DURATION = END; });
</script></body></html>
