const BG = ['#A8DCE6', '#F6D776', '#F4B9A0', '#C7B6E8', '#A8DCC0'];
function build() {
  // 0 · sei un pesce rosso?
  ob(.05, B[1], im('bowl'), 290, 620, 500);
  ob(.25, B[1], im('fish', false), 380, 760, 300, { anim: 'left', zi: 2, fn: (t) => ({ x: Math.sin(t * 2.2) * 50, y: Math.sin(t * 3.1) * 14, r: Math.sin(t * 2.2) * 6 }) });
  ct(.1, B[1], 'HAI L&#39;ATTENZIONE', 90, 300, 90, '#fff', '#3b2f4a');
  ct(wt('pesce') - .05, B[1], 'DI UN PESCE ROSSO?', 90, 430, 90, '#E85D3F', '#fff');
  ct(wt('spoiler') - .05, B[1], 'SPOILER: NO', 260, 1170, 110, '#3b2f4a', '#fff', { rot: -5, zi: 3 });
  // 1 · il dato del 2015
  ct(wt('2015') - .1, B[2], '2015', 90, 300, 130, '#fff', '#3b2f4a');
  ct(wt('microsoft') - .05, B[2], 'RAPPORTO MICROSOFT CANADA', 90, 450, 58, '#3b2f4a', '#fff');
  ob(wt('umana') - .2, B[2], im('brain'), 90, 620, 400, { anim: 'drop' });
  ct(wt('otto') - .05, B[2], '8 SECONDI', 90, 1060, 90, '#E85D3F', '#fff', { zi: 3 });
  ob(wt('pesce', 1) - .2, B[2], im('fish', false), 560, 680, 420, { anim: 'right', fn: (t) => ({ y: Math.sin(t * 3) * 12 }) });
  ct(wt('nove') - .05, B[2], '9 SECONDI', 520, 1190, 90, '#fff', '#3b2f4a', { zi: 3 });
  ob(wt('dato') - .1, B[2], im('watch'), 790, 560, 200, { anim: 'pop', fn: (t) => ({ r: Math.sin(t * 8) * 6 }) });
  // 2 · il giro del mondo, ma senza ricerca
  ct(wt('notizia') - .05, wt('ma') - .1, 'FA IL GIRO DEL MONDO', 90, 300, 84, '#fff', '#3b2f4a');
  for (let i = 0; i < 9; i++) ob(wt('giro') - .3 + i * .08, wt('ma') - .1, im('fish', false), 60 + (i % 3) * 330, 500 + Math.floor(i / 3) * 230, 220, { anim: i % 2 ? 'left' : 'right', fn: (t) => ({ x: Math.sin(t * 2 + i) * 30, y: Math.sin(t * 3 + i) * 10 }) });
  ct(wt('ricerca') - .1, B[3], 'NESSUNA RICERCA', 90, 520, 104, '#E85D3F', '#fff', { rot: -3 });
  ct(wt('preso') - .05, B[3], 'SOLO UN SITO', 140, 740, 96, '#fff', '#3b2f4a', { rot: 2 });
  ct(wt('statistiche') - .05, B[3], 'DI STATISTICHE', 120, 900, 96, '#fff', '#3b2f4a', { rot: -2 });
  // 3 · la verifica della BBC
  ct(wt('2017') - .1, B[4], '2017 · BBC', 90, 300, 120, '#fff', '#3b2f4a');
  ob(wt('psicologi') - .3, B[4], im('brain'), 330, 500, 420, { anim: 'drop', fn: (t) => ({ r: Math.sin(t * 4) * 5 }) });
  ct(wt('esiste') - .1, B[4], 'NON ESISTE', 90, 1000, 110, '#E85D3F', '#fff', { rot: -3, zi: 3 });
  ct(wt('durata') - .1, B[4], 'UNA DURATA MEDIA', 130, 1150, 86, '#3b2f4a', '#fff', { rot: 2, zi: 3 });
  // 4 · dipende da cosa fai
  ct(wt('dipende') - .05, B[5], 'DIPENDE', 90, 300, 140, '#fff', '#3b2f4a');
  ct(wt('cosa') - .05, B[5], 'DA COSA FAI', 90, 460, 96, '#3b2f4a', '#fff');
  ob(wt('interessa') - .2, B[5], im('bowl'), 300, 620, 480, { anim: 'pop' });
  ob(wt('interessa') - .05, B[5], im('fish', false), 390, 760, 280, { anim: 'pop', zi: 2, fn: (t) => ({ x: Math.sin(t * 2.5) * 45, y: -Math.abs(Math.sin(t * 6)) * 20 }) });
  ct(wt('fine') - .05, B[5], 'FINO ALLA FINE', 110, 1080, 96, '#E85D3F', '#fff', { zi: 3 });
  ct(wt('come') - .05, B[5], 'COME ORA 👀', 300, 1210, 80, '#fff', '#3b2f4a', { rot: -3, zi: 3 });
}
window.renderAt = function (t) { const k = Math.min(scn(t), 4), f = Math.round(t * 30);
  $('bgA').style.background = BG[Math.max(0, k - 1)]; const B2 = $('bgB'); B2.style.background = BG[k]; B2.style.clipPath = `circle(${k === 0 ? 150 : e5(seg(t, B[k], B[k] + .4)) * 150}% at 50% 45%)`;
  obRender(t); txRender(t); subs(t, B[5]); cta(t, B[5], wt('siti') + .3, wt('link') + .2); grain(f); };
const imgs = ['fish', 'bowl', 'watch', 'brain'].map(n => new Promise(r => { const i = new Image(); i.onload = r; i.onerror = r; i.src = `img/${n}.png`; }));
Promise.all([...imgs, ...['700 100px "Fredoka"', '600 60px "Fredoka"', '500 40px "Fredoka"', '800 60px "Inter Tight"', '600 40px "Inter Tight"'].map(x => document.fonts.load(x))]).then(() => {
  build(); ctaBuild(); window.DURATION = END; });
</script></body></html>
