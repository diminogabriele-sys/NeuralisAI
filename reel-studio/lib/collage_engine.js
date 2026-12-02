const B = __B__, WORDS = __W__, BPM = __BPM__;
__KIT__
const ST = $('st'), PCS = [];
// bordo strappato deterministico
function tornPath(w, h, sd, j = 10) { const p = []; const n = (a, b) => Math.max(3, Math.round((b) / 26));
  const ed = (x0, y0, x1, y1, k) => { const m = n(0, Math.hypot(x1 - x0, y1 - y0)); for (let i = 0; i < m; i++) { const u = i / m; const r = (rnd(sd * 13 + k * 101 + i) - .5) * j; p.push([x0 + (x1 - x0) * u + (y1 === y0 ? 0 : r), y0 + (y1 - y0) * u + (y1 === y0 ? r : 0)]); } };
  ed(0, 0, w, 0, 1); ed(w, 0, w, h, 2); ed(w, h, 0, h, 3); ed(0, h, 0, 0, 4); return 'polygon(' + p.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(',') + ')'; }
// pezzo di collage: entra al tempo a, esce a z
function pc(a, z, html, x, y, o = {}) { const d = document.createElement('div'); d.className = 'pc ' + (o.cls || ''); d.style.left = x + 'px'; d.style.top = y + 'px'; if (o.w) d.style.width = o.w + 'px'; if (o.h) d.style.height = o.h + 'px';
  if (o.fs) d.style.fontSize = o.fs + 'px'; if (o.bg) d.style.background = o.bg; if (o.zi) d.style.zIndex = o.zi; d.innerHTML = html;
  if (o.torn) d.style.clipPath = tornPath(o.w, o.h, PCS.length + 1, o.j || 14); ST.appendChild(d); const it = Object.assign({ d, a, z, rot: 0, from: 'drop' }, o); PCS.push(it); return it; }
const img = n => `<img src="img/${n}.png">`;
let FREEZE = -1;
function pcRender(t) { const tq = (FREEZE > 0 && t > FREEZE && t < B[3]) ? FREEZE : Math.floor(t * 12) / 12; // passo da stop-motion
  PCS.forEach((it, i) => { const on = t >= it.a && t < it.z; it.d.style.opacity = on ? 1 : 0; if (!on) return; const lt = t - it.a;
    const p = it.from === 'pop' ? pop(t, it.a, .45) : e5(seg(t, it.a, it.a + (it.dur || .4)));
    let tx = 0, ty = 0, sc = 1, r = it.rot; if (it.from === 'drop') { ty = (1 - p) * -140; sc = lerp(1.25, 1, p); it.d.style.opacity = cl(p * 3); }
    else if (it.from === 'down') ty = (1 - p) * 1300; else if (it.from === 'right') tx = (1 - p) * 1200; else if (it.from === 'left') tx = (1 - p) * -1200; else if (it.from === 'pop') sc = p;
    const jit = (rnd(Math.floor(tq * 12) + i * 7) - .5) * 1.2; // tremolio da stop-motion
    if (it.out && t > it.z - .3) { const q = e5(seg(t, it.z - .3, it.z)); tx += q * (it.out === 'left' ? -1200 : 1200); }
    if (it.fn) { const r2 = it.fn(t, lt); if (r2) { tx += r2.x || 0; ty += r2.y || 0; sc *= r2.s || 1; r += r2.r || 0; } }
    it.d.style.transform = `translate(${tx}px,${ty}px) rotate(${r + jit}deg) scale(${sc})`; }); }
function ransom(word, fs) { const F = [["'Anton'", '#1E1B17', '#F6EFD9'], ["'DM Serif Display'", '#fff', '#D9472B'], ["'Courier Prime'", '#1E1B17', '#E8D9B5'], ["'Abril Fatface'", '#F6EFD9', '#2F6E73'], ["'Anton'", '#D9472B', '#FBF8F1'], ["'DM Serif Display'", '#1E1B17', '#C9D8C5']];
  return [...word].map((c, i) => { const f = F[(i * 5 + 1) % F.length]; return `<span style="font-family:${f[0]};color:${f[1]};background:${f[2]};font-size:${fs * (.9 + rnd(i + 40) * .25)}px;transform:rotate(${(rnd(i + 7) - .5) * 14}deg) translateY(${(rnd(i + 3) - .5) * 24}px)">${c}</span>`; }); }

