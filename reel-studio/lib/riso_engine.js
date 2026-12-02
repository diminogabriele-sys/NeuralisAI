const B = __B__, WORDS = __W__, BPM = __BPM__;
__KIT__
const g = $('cv').getContext('2d'), PK = '#FF48B0', BL = '#0078BF', YE = '#FFE800', PA = '#F3EFE6';
const beat = 60 / BPM;
// retino a punti per ogni inchiostro
const HT = {}; function ht(c, s = 14, r = .38) { const k = c + s + r; if (HT[k]) return HT[k]; const p = document.createElement('canvas'); p.width = p.height = s; const q = p.getContext('2d'); q.fillStyle = c; q.beginPath(); q.arc(s / 2, s / 2, s * r, 0, 7); q.fill(); return HT[k] = g.createPattern(p, 'repeat'); }
// fuori registro: ogni inchiostro si sposta di poco sulla battuta
const mis = (t, i) => { const b = Math.floor(t / beat); return [(rnd(b * 3 + i) - .5) * 8, (rnd(b * 7 + i) - .5) * 6]; };
function ink(t, i, fn) { g.save(); g.globalCompositeOperation = 'multiply'; const [dx, dy] = mis(t, i); g.translate(dx, dy); fn(); g.restore(); }
// cancelletto: 4 barre, rotazione "3D" finta con scala orizzontale
function hash(t, cx, cy, s, rot, spin, prog = 1, col = [PK, BL], halftone = false) {
  const L = s, th = s * .2, off = s * .2;
  const bars = [[0, -off, 0], [0, off, 0], [-off, 0, 1], [off, 0, 1]];
  bars.forEach(([x, y, v], i) => { const p = e5(cl(prog * 4 - i)); if (p <= 0) return;
    ink(t, v, () => { g.translate(cx, cy); g.rotate(rot); g.scale(Math.cos(spin), 1); g.fillStyle = halftone && v ? ht(col[v], 16, .42) : col[v];
      if (v) { g.rotate(.18); g.fillRect(x - th / 2, -L / 2 * p, th, L * p); } else g.fillRect(-L / 2 * p, y - th / 2, L * p, th); }); }); }
