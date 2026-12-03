const BG = ['#A8DCE6', '#F6D776', '#C7B6E8', '#A8DCC0', '#B9C4F2'];
const INK = '#3b2f4a', RED = '#E85D3F';
// pressione di un tasto: 0 -> 1 -> 0 in circa 0,25 s attorno a tp
const press = (t, tp) => Math.sin(Math.PI * seg(t, tp - .1, tp + .15));
// cursore che scende dall'alto (ruotato a 180°, la punta del dito tocca il tasto)
function cursorIn(a, z, presses) {
  return ob(a, z, im('cursor', false), 440, 328, 200, { anim: 'none', rot: 180, zi: 4,
    fn: (t, lt) => ({ y: -(1 - e5(cl(lt / .4))) * 900 + presses.reduce((s, p) => s + 46 * press(t, p), 0) }) });
}
function buttonAt(a, z, presses) {
  return ob(a, z, im('button'), 330, 880, 420, { anim: 'drop', fn: t => ({ sy: 1 - presses.reduce((s, p) => s + .16 * press(t, p), 0) }) });
}
function build() {
  // 0 · il pulsante Mi piace doveva chiamarsi in un altro modo
  ct(.05, B[1], 'IL PULSANTE', 90, 300, 100, '#fff', INK);
  ct(wt('mi') - .05, B[1], 'MI PIACE', 90, 440, 120, RED, '#fff');
  ob(.15, B[1], im('thumb'), 330, 600, 420, { fn: t => ({ r: t > wt('altro') - .1 ? Math.sin((t - wt('altro')) * 22) * 10 * Math.exp(-(t - wt('altro')) * 2) : Math.sin(t * 3) * 3 }) });
  ct(wt('chiamarsi') - .05, B[1], 'IN UN ALTRO MODO?', 110, 1170, 84, INK, '#fff', { rot: -4, zi: 3 });

  // 1 · 2007, nome provvisorio: Awesome
  const nome = wt('nome') - .15;
  ob(B[1] + .02, nome, im('calendar'), 300, 600, 480);
  ct(wt('2007') - .1, nome, '2007', 400, 830, 140, RED, '#fff', { zi: 3, rot: -3 });
  ct(B[1] + .05, nome, 'NEL 2007', 90, 300, 100, '#fff', INK);
  ct(wt('facebook') - .05, nome, 'A FACEBOOK', 90, 440, 90, RED, '#fff');
  ct(nome + .05, B[2], 'NOME PROVVISORIO', 90, 300, 84, '#fff', INK);
  ob(nome, B[2], im('tag'), 170, 640, 740, { fn: t => ({ r: Math.sin(t * 2.4) * 2 }) });
  ct(nome + .35, wt('awesome') - .05, '? ? ?', 400, 900, 120, INK, '#fff', { zi: 3 });
  ct(wt('awesome') - .05, B[2], 'AWESOME', 200, 890, 130, INK, '#fff', { zi: 3, rot: -4 });
  [[110, 560, 150], [800, 600, 130], [860, 1060, 110]].forEach(([x, y, w], i) =>
    ob(wt('awesome') + .1 + i * .1, B[2], im('star', false), x, y, w, { anim: 'pop', zi: 4, fn: t => ({ r: Math.sin(t * 4 + i) * 12 }) }));
  ct(wt('fantastico') - .05, B[2], '= FANTASTICO!', 240, 1180, 88, RED, '#fff', { rot: 3, zi: 3 });

  // 2 · stella, più... vince il pollice
  const alla = wt('alla');
  const out = (dir) => (t) => { const k = e5(seg(t, alla, alla + .4)); return { x: dir * k * 900, r: dir * k * 50 + Math.sin(t * 3) * 3 }; };
  ct(B[2] + .05, alla, 'SI PROVANO…', 90, 300, 100, '#fff', INK);
  ob(wt('stella') - .15, alla + .45, im('star'), 90, 600, 400, { anim: 'pop', fn: out(-1) });
  ct(wt('stella') + .05, alla, 'UNA STELLA', 110, 1060, 70, '#fff', INK, { zi: 3 });
  ob(wt('più') - .15, alla + .45, im('plus'), 590, 600, 400, { anim: 'pop', fn: out(1) });
  ct(wt('più') + .05, alla, 'UN PIÙ', 680, 1060, 70, '#fff', INK, { zi: 3 });
  ct(alla, B[3], 'ALLA FINE…', 90, 300, 100, '#fff', INK);
  ob(wt('vince') - .25, B[3], im('thumb'), 300, 560, 480, { fn: t => ({ r: Math.sin(t * 4) * 4 }) });
  ct(wt('vince') - .05, B[3], 'VINCE IL POLLICE!', 110, 1170, 92, RED, '#fff', { rot: -3, zi: 3 });

  // 3 · febbraio 2009: arriva il Mi piace, e si misura tutto
  const mi = wt('mi', 1) - .15, cambia = wt('cambia') - .1, prA = wt('arriva');
  ct(B[3] + .05, cambia, 'FEBBRAIO 2009', 90, 300, 110, '#fff', INK);
  ob(B[3] + .02, mi + .08, im('calendar'), 300, 600, 480);
  ct(wt('2009') - .1, mi, 'FEB', 420, 830, 140, RED, '#fff', { zi: 3, rot: 3 });
  ct(mi + .05, cambia, 'ARRIVA IL MI PIACE', 90, 440, 80, RED, '#fff');
  buttonAt(mi - .22, cambia, [prA]);
  cursorIn(mi + .1, cambia, [prA]);
  [[60, 660, 'thumb', 150], [820, 680, 'heart', 180], [40, 1040, 'heart', 170], [830, 1050, 'thumb', 140], [150, 870, 'thumb', 120], [760, 890, 'heart', 140]].forEach(([x, y, n, w], i) =>
    ob(wt('facebook', 1) - .25 + i * .09, cambia, im(n, false), x, y, w, { anim: 'pop', zi: 2, fn: t => ({ y: -Math.abs(Math.sin(t * 5 + i)) * 16, r: Math.sin(t * 3 + i) * 8 }) }));
  [[180, 590], [700, 1180], [120, 1180]].forEach(([x, y], i) => ct(wt('facebook', 1) + .1 + i * .15, cambia, '+1', x, y, 70, '#fff', RED, { zi: 3 }));
  ct(cambia + .05, B[4], 'CAMBIA IL MODO', 90, 300, 96, '#fff', INK);
  ct(wt('misuriamo') - .05, B[4], 'IN CUI MISURIAMO', 90, 430, 84, '#fff', INK);
  ob(cambia + .05, B[4], im('chart'), 230, 640, 620, { fn: (t) => ({ sy: 1 + .06 * Math.sin(t * 6) }) });
  ct(wt('tutto') - .05, B[4], 'TUTTO.', 380, 1170, 130, RED, '#fff', { rot: -4, zi: 3 });

  // 4 · un clic che costa zero fatica: per questo funziona
  const ed = wt('ed') - .1, p1 = wt('clic') + .2, p2 = wt('fatica');
  ct(B[4] + .05, ed, 'UN CLIC', 90, 300, 130, '#fff', INK);
  buttonAt(B[4] + .02, ed, [p1, p2]);
  cursorIn(B[4] + .3, ed, [p1, p2]);
  ct(wt('zero') - .05, ed, 'ZERO FATICA', 90, 460, 100, RED, '#fff');
  ob(wt('fatica') - .2, ed, im('feather', false), 840, 640, 150, { anim: 'pop', fn: t => ({ x: Math.sin(t * 2) * 30, y: Math.sin(t * 3) * 20, r: Math.sin(t * 2) * 15 }) });
  ct(ed + .05, B[5], 'PROPRIO PER QUESTO', 90, 300, 84, '#fff', INK);
  ct(wt('funziona') - .05, B[5], 'FUNZIONA', 90, 430, 120, RED, '#fff');
  for (let i = 0; i < 9; i++) { const c = i % 3, r = Math.floor(i / 3), th = (i + r) % 2 === 0;
    ob(ed + .1 + i * .11, B[5], im(th ? 'thumb' : 'heart', false), (th ? 110 : 80) + c * 330, 600 + r * 195, th ? 150 : 200,
      { anim: 'pop', fn: t => ({ y: -Math.abs(Math.sin(t * 6 + i)) * 14, r: Math.sin(t * 3 + i) * 6 }) }); }
  ct(wt('così') - .05, B[5], 'COSÌ BENE!', 260, 1190, 100, '#fff', INK, { rot: 3, zi: 3 });
}
window.renderAt = function (t) { const k = Math.min(scn(t), 4), f = Math.round(t * 30);
  $('bgA').style.background = BG[Math.max(0, k - 1)]; const B2 = $('bgB'); B2.style.background = BG[k]; B2.style.clipPath = `circle(${k === 0 ? 150 : e5(seg(t, B[k], B[k] + .4)) * 150}% at 50% 45%)`;
  obRender(t); txRender(t); subs(t, B[5]); cta(t, B[5], wt('siti') + .3, wt('link') + .2); grain(f); };
const imgs = ['thumb', 'star', 'plus', 'button', 'chart', 'cursor', 'feather', 'heart', 'tag', 'calendar'].map(n => new Promise(r => { const i = new Image(); i.onload = r; i.onerror = r; i.src = `img/${n}.png`; }));
Promise.all([...imgs, ...['700 100px "Fredoka"', '600 60px "Fredoka"', '500 40px "Fredoka"', '800 60px "Inter Tight"', '600 40px "Inter Tight"'].map(x => document.fonts.load(x))]).then(() => {
  build(); ctaBuild(); window.DURATION = END; });
</script></body></html>
