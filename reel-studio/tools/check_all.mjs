// Controllo completo: ogni 0,2 s cerca qualsiasi scritta visibile che esce dallo schermo o che è tagliata dal suo contenitore.
// Segnala solo i problemi che durano almeno 0,6 s (così le entrate animate non contano).
// Uso: node tools/check_all.mjs reel.html
import { createRequire } from 'module';
import path from 'path';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
await page.goto('file://' + path.resolve(process.argv[2]));
await page.waitForFunction(() => typeof window.renderAt === 'function' && window.DURATION > 0, null, { timeout: 60000 });
await page.evaluate(() => document.fonts.ready);
const dur = await page.evaluate(() => window.DURATION);
const run = new Map(), out = new Map();
for (let t = 0; t < dur; t += 0.2) {
  const found = await page.evaluate(t => {
    window.renderAt(t); const res = [];
    const vis = e => { for (let x = e; x && x !== document.body; x = x.parentElement) { const s = getComputedStyle(x); if (s.display === 'none' || s.visibility === 'hidden' || parseFloat(s.opacity) < .5) return false; } return true; };
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const seen = new Set();
    while (walker.nextNode()) { const n = walker.currentNode; const txt = n.textContent.trim(); if (!txt) continue; const e = n.parentElement; if (seen.has(e) || e.closest('#cta') && t < 0) continue; seen.add(e);
      if (!vis(e)) continue; const r = document.createRange(); r.selectNodeContents(n); const b = r.getBoundingClientRect(); if (!b.width) continue;
      if (b.left < 20 || b.right > 1060 || b.top < 0 || b.bottom > 1920) res.push(`FUORI SCHERMO "${txt.slice(0, 40)}" x ${Math.round(b.left)}–${Math.round(b.right)}`);
      for (let p = e; p && p !== document.body; p = p.parentElement) { const s = getComputedStyle(p); if (s.overflow === 'hidden' || s.clipPath !== 'none' && p.id !== 'cta' && !p.id.startsWith('bg')) { const pb = p.getBoundingClientRect(); if (s.overflow === 'hidden' && (b.right > pb.right + 2 || b.left < pb.left - 2)) res.push(`TAGLIATA "${txt.slice(0, 40)}"`); break; } } }
    return res; }, t);
  const now = new Set(found);
  for (const f of now) { const c = (run.get(f) || 0) + 1; run.set(f, c); if (c === 3 && !out.has(f)) out.set(f, (t - 0.4).toFixed(1)); }
  for (const k of [...run.keys()]) if (!now.has(k)) run.delete(k);
}
await browser.close();
if (!out.size) console.log('OK');
else for (const [f, t] of out) console.log(`${t}s  ${f}`);
