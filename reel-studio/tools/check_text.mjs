// Controllo automatico delle scritte: ogni 0,1 s segnala righe tagliate dal loro riquadro o fuori dalla zona sicura.
// Uso: node tools/check_text.mjs reel.html
import { createRequire } from 'module';
import path from 'path';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const file = process.argv[2];
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
await page.goto('file://' + path.resolve(file));
await page.waitForFunction(() => typeof window.renderAt === 'function' && window.DURATION > 0, null, { timeout: 60000 });
await page.evaluate(() => document.fonts.ready);
const dur = await page.evaluate(() => window.DURATION);
const issues = new Map();
for (let t = 0; t < dur; t += 0.1) {
  const found = await page.evaluate(t => {
    window.renderAt(t); const out = [];
    for (const it of TX) {
      if (it.d.style.opacity === '0' || t < it.at + (it.dur || .32) + .05) continue;
      const s = it.s.getBoundingClientRect(), d = it.d.getBoundingClientRect(), txt = it.s.textContent.trim();
      if (s.right > d.right + .5 || s.left < d.left - .5) out.push(`TAGLIATA  "${txt}"`);
      if (s.right > 1045 || s.left < 35) out.push(`FUORI SCHERMO  "${txt}" (x ${Math.round(s.left)}–${Math.round(s.right)})`);
    }
    const b = document.querySelector('#sub .box'); if (b && document.getElementById('sub').style.opacity !== '0') { const r = b.getBoundingClientRect(); if (r.width && (r.right > 1050 || r.left < 30)) out.push(`SOTTOTITOLO FUORI  "${b.textContent}"`); }
    for (const sel of ['#cta .q', '#cta .pill', '#cta .brand']) { const e = document.querySelector(sel); if (!e) continue; const r = e.getBoundingClientRect(); if (getComputedStyle(document.getElementById('cta')).opacity !== '0' && e.scrollWidth > e.clientWidth + 1) out.push('CTA FUORI ' + sel); }
    return out;
  }, t);
  for (const f of found) if (!issues.has(f)) issues.set(f, t.toFixed(1));
}
await browser.close();
if (!issues.size) console.log('OK: nessuna scritta tagliata o fuori schermo');
else for (const [f, t] of issues) console.log(`${t}s  ${f}`);
