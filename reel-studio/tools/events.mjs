// Estrae dal reel i momenti in cui succede qualcosa (tagli di scena, testi, pezzi che entrano) per sincronizzare gli effetti sonori.
// Uso: node tools/events.mjs reel.html > events.json
import { createRequire } from 'module';
import path from 'path';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
await page.goto('file://' + path.resolve(process.argv[2]));
await page.waitForFunction(() => typeof window.renderAt === 'function' && window.DURATION > 0, null, { timeout: 60000 });
const ev = await page.evaluate(() => {
  const g = n => { try { return eval(n); } catch (e) { return null; } };
  const out = { dur: window.DURATION, cuts: g('B'), text: [], items: [], words: g('WORDS') };
  (g('TX') || []).forEach(it => out.text.push(+it.at.toFixed(3)));
  for (const n of ['PCS', 'OB']) (g(n) || []).forEach(it => { if (it.a > 0.01 || it.a === 0) out.items.push({ t: +it.a.toFixed(3), anim: it.from || it.anim || '' }); });
  return out;
});
console.log(JSON.stringify(ev));
await browser.close();
