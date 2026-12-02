const B = __B__, WORDS = __W__, BPM = __BPM__;
__KIT__
const ST = $('st'), OB = [];
const q12 = t => Math.floor(t * 12) / 12; // passo uno
// oggetto: anim 'drop' (cade e si schiaccia), 'pop', 'left', 'right', 'up'
function ob(a, z, html, x, y, w, o = {}) { const d = document.createElement('div'); d.className = o.cls || 'ob'; d.style.left = x + 'px'; d.style.top = y + 'px'; if (w) d.style.width = w + 'px'; d.innerHTML = html; if (o.zi) d.style.zIndex = o.zi; ST.appendChild(d);
  const it = Object.assign({ d, a, z, anim: 'drop', rot: 0 }, o); OB.push(it); return it; }
const im = (n, sh = true) => `<img src="img/${n}.png">` + (sh ? '<i class="sh"></i>' : '');
function obRender(t) { const tq = q12(t); OB.forEach((it, i) => { const on = t >= it.a && t < it.z; it.d.style.opacity = on ? 1 : 0; if (!on) return; const lt = tq - it.a;
  let x = 0, y = 0, sx = 1, sy = 1, r = it.rot;
  if (it.anim === 'drop') { const f = cl(lt / .32); y = -1500 * (1 - f * f); const s = lt > .32 ? Math.exp(-(lt - .32) * 9) * Math.cos((lt - .32) * 30) : 0; sx = 1 + .22 * s; sy = 1 - .22 * s; }
  else if (it.anim === 'pop') { const p = spr(cl(lt / .45) * 1.6); sx = sy = Math.max(0, p); }
  else if (it.anim === 'left' || it.anim === 'right') { const p = e5(cl(lt / .4)); x = (1 - p) * (it.anim === 'left' ? -1300 : 1300); r += (1 - p) * (it.anim === 'left' ? -30 : 30); }
  else if (it.anim === 'up') { const p = e5(cl(lt / .4)); y = (1 - p) * 1400; }
  const boil = (rnd(Math.floor(t * 12) + i * 9) - .5) * 1.4; // vibrazione da plastilina
  if (it.fn) { const o = it.fn(t, lt) || {}; x += o.x || 0; y += o.y || 0; sx *= o.s || 1; sy *= o.s || 1; sy *= o.sy || 1; r += o.r || 0; }
  it.d.style.transform = `translate(${x}px,${y}px) rotate(${r + boil}deg) scale(${sx},${sy})`; }); }
// testi di plastilina
function ct(a, z, txt, x, y, fs, bg, fg, o = {}) { const d = document.createElement('div'); d.className = 'ct'; d.style.left = x + 'px'; d.style.top = y + 'px'; d.style.fontSize = fs + 'px'; d.innerHTML = `<span style="background:${bg};color:${fg}">${txt}</span>`; if (o.zi) d.style.zIndex = o.zi; ST.appendChild(d);
  const room = 1080 - x - 60; let f = fs; while (d.firstChild.offsetWidth > room && f > 20) { f *= .96; d.style.fontSize = f + 'px'; }
  return ob(a, z, '', 0, 0, 0, Object.assign({ d, anim: 'pop', rot: o.rot || (rnd(a * 10) - .5) * 6 }, o)); }
