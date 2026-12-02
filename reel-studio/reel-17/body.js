// ---------- 150 punti in due inchiostri ----------
const CX = 540, CY = 920;
const RING = [[5, 60], [10, 128], [35, 212], [100, 315]]; // nuovi punti per anello, raggio
const PTS = []; RING.forEach(([n, r], ri) => { for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + ri * .4; PTS.push({ x: CX + Math.cos(a) * r, y: CY + Math.sin(a) * r, ri, i }); } });
function dot(t, x, y, r, c, i) { ink(t, i, () => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }); }
function draw(t) { const k = scn(t); g.globalCompositeOperation = 'source-over'; g.fillStyle = PA; g.fillRect(0, 0, 1080, 1920);
  if (k === 0) { // 150 punti che si raccolgono
    const p = seg(t, .2, wt('centocinquanta') + .2); const n = Math.floor(150 * p);
    for (let i = 0; i < n; i++) { const P = PTS[i]; const sx = 100 + rnd(i) * 880, sy = 520 + rnd(i + 5) * 760; const q = e5(seg(t, wt('centocinquanta') - .2, wt('centocinquanta') + .5));
      dot(t, lerp(sx, P.x, q), lerp(sy, P.y, q), 16, i % 3 ? BL : PK, i % 2); } }
  if (k === 1) { // cervello e gruppo crescono insieme
    const p = eio(seg(t, wt('cervello') - .3, wt('gruppi') + .3));
    ink(t, 0, () => { g.fillStyle = ht(PK, 16, .44); g.beginPath(); g.arc(330, 960, 90 + 130 * p, 0, 7); g.fill(); });
    const n = Math.floor(6 + 40 * p); for (let i = 0; i < n; i++) { const a = i * 2.39996, r = 16 * Math.sqrt(i) * (1 + .3 * p); dot(t, 760 + Math.cos(a) * r, 960 + Math.sin(a) * r, 12, BL, 1); }
    if (t > wt('confronta') - .1) ink(t, 1, () => { g.strokeStyle = BL; g.lineWidth = 8; g.setLineDash([18, 14]); g.beginPath(); g.moveTo(470, 960); g.lineTo(620, 960); g.stroke(); g.setLineDash([]); }); }
  if (k === 2) { // ≈150: la rete
    const p = e5(seg(t, B[2], B[2] + .6)); const l = seg(t, wt('relazioni') - .2, wt('stabili') + .4);
    ink(t, 1, () => { g.strokeStyle = BL; g.lineWidth = 3; g.globalAlpha = .7; g.beginPath(); for (let i = 0; i < 150 * l; i++) { const A = PTS[i], Bq = PTS[(i * 7 + 3) % 150]; g.moveTo(CX + (A.x - CX) * p, CY + (A.y - CY) * p); g.lineTo(CX + (Bq.x - CX) * p, CY + (Bq.y - CY) * p); } g.stroke(); });
    PTS.forEach((P, i) => dot(t, CX + (P.x - CX) * p, CY + (P.y - CY) * p, 14, i % 3 ? BL : PK, i % 2)); }
  if (k === 3) { // i cerchi: 5, 15, 50, 150
    const T = [wt('cinque'), wt('quindici'), wt('cinquanta'), wt('centocinquanta', 2)];
    RING.forEach(([n, r], ri) => { if (t < T[ri] - .2) return; const p = e5(seg(t, T[ri] - .2, T[ri] + .3)); ink(t, ri % 2, () => { g.strokeStyle = ri % 2 ? BL : PK; g.lineWidth = 6; g.setLineDash([4, 14]); g.beginPath(); g.arc(CX, CY, r * p, 0, 7); g.stroke(); g.setLineDash([]); }); });
    PTS.forEach((P, i) => { const a = T[P.ri] - .1 + P.i * (.5 / RING[P.ri][0]); if (t < a) return; const q = pop(t, a, .35); dot(t, P.x, P.y, (P.ri === 0 ? 26 : P.ri === 1 ? 20 : 14) * q, P.ri % 2 ? BL : PK, P.ri); });
    if (t > T[0]) ink(t, 0, () => { g.fillStyle = YE; g.beginPath(); g.arc(CX, CY, 34, 0, 7); g.fill(); }); }
  if (k === 4) { // il tempo: l'anello ruota e si svuota
    const rot = (t - B[4]) * .5; PTS.forEach((P, i) => { const a = Math.atan2(P.y - CY, P.x - CX) + rot * (P.ri % 2 ? 1 : -1), r = Math.hypot(P.x - CX, P.y - CY); const keep = P.ri < 2 || t < wt('scegli') - .1 || rnd(i) < .45; if (!keep) return; dot(t, CX + Math.cos(a) * r, CY + Math.sin(a) * r, P.ri < 2 ? 22 : 13, P.ri % 2 ? BL : PK, P.ri); });
    ink(t, 0, () => { g.strokeStyle = PK; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.moveTo(CX, CY); g.lineTo(CX + Math.cos(t * 3 - 1.57) * 210, CY + Math.sin(t * 3 - 1.57) * 210); g.stroke(); }); }
  if (k < 5) for (let j = 1; j < 5; j++) { const d = t - B[j]; if (d >= 0 && d < .28) ink(t, j % 2, () => { g.fillStyle = j % 2 ? PK : BL; const w = 1080 * (1 - e5(d / .28)); g.fillRect(1080 - w, 0, w, 1920); }); }
}
function buildText() {
  tx(.05, 'Quanti amici?', 70, 330, 100, { until: B[1] });
  tx(wt('centocinquanta') - .1, 'circa 150', 70, 450, 110, { cls: 'p', until: B[1] });
  tx(wt('novanta') - .1, 'anni &#39;90', 70, 330, 90, { cls: 'm', until: B[2] });
  tx(wt('robin') - .1, 'Robin Dunbar', 70, 430, 96, { until: B[2] });
  tx(wt('cervello') - .1, 'cervello', 150, 1200, 60, { cls: 'm', until: B[2] });
  tx(wt('gruppi') - .2, 'gruppo', 640, 1200, 60, { cls: 'm', until: B[2] });
  tx(wt('umani') - .1, 'esseri umani', 70, 330, 64, { cls: 'm', until: B[3] });
  tx(wt('calcolo') - .1, 'circa 150', 70, 420, 140, { cls: 'p', until: B[3] });
  tx(wt('relazioni') - .1, 'relazioni stabili', 70, 1260, 60, { cls: 'm', until: B[3] });
  tx(wt('cinque') - .1, '5 · intimi', 70, 320, 44, { cls: 'm', until: B[4] });
  tx(wt('quindici') - .1, '15 · amici stretti', 70, 380, 44, { cls: 'm', until: B[4] });
  tx(wt('cinquanta') - .1, '50 · buoni amici', 70, 440, 44, { cls: 'm', until: B[4] });
  tx(wt('centocinquanta', 2) - .1, '150 · un legame', 70, 500, 44, { cls: 'm', until: B[4] });
  tx(wt('discusso') - .1, 'Numero discusso', 70, 330, 84, { until: B[5] });
  tx(wt('costano') - .1, 'Le relazioni costano tempo', 70, 450, 52, { cls: 'm', until: B[5] });
  tx(wt('scegli') - .1, 'Scegli bene', 70, 1250, 100, { cls: 'p', until: B[5] });
}
window.renderAt = function (t) { const k = scn(t), f = Math.round(t * 30); draw(t);
  $('yr').textContent = k === 3 ? '5 · 15 · 50 · 150' : 'CIRCA 150'; $('hud').style.opacity = k < 5 ? 1 : 0;
  txRender(t); subs(t, B[5]); cta(t, B[5], wt('siti') + .3, wt('link') + .2); grain(f); };
Promise.all(['100px "Rubik Mono One"', '800 60px "Rubik"', '600 46px "Rubik"', '500 30px "DM Mono"', '800 60px "Inter Tight"', '600 40px "Inter Tight"'].map(x => document.fonts.load(x))).then(() => {
  buildText(); ctaBuild(); window.DURATION = END; });
</script></body></html>
