// Rende ogni <section class="slide"> di un HTML in PNG 1080×1350 e crea il foglio di anteprima.
// Uso: node render.mjs <carosello.html> <cartella-uscita>
import { createRequire } from 'module';
import path from 'path';
import fs from 'fs';
import { pathToFileURL } from 'url';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const file = path.resolve(process.argv[2]);
const out = path.resolve(process.argv[3] || path.dirname(file));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
// L'HTML viene letto da Node e passato a Chromium (in alcune cartelle Chromium non può aprire file:// direttamente)
await page.setContent(fs.readFileSync(file, 'utf8'), { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
const fontsOk = await page.evaluate(() => ['Instrument Serif', 'Inter Tight', 'JetBrains Mono'].map(f => `${f}: ${document.fonts.check(`40px "${f}"`)}`));
console.log('Font:', fontsOk.join(' · '));

// controllo: nessun testo fuori dai margini (96 px) o oltre il bordo della slide
const issues = await page.evaluate(() => {
  const out = [];
  document.querySelectorAll('.slide').forEach((s, i) => {
    const r = s.getBoundingClientRect();
    const body = s.querySelector('.body');
    if (body.scrollHeight > body.clientHeight + 1) out.push(`slide ${i + 1}: contenuto più alto dello spazio (${body.scrollHeight} > ${body.clientHeight})`);
    s.querySelectorAll('h1,h2,p,li,div,span').forEach(e => {
      if (!e.textContent.trim() || e.children.length > 3) return;
      const b = e.getBoundingClientRect();
      if (b.width === 0) return;
      if (b.left < r.left + 90 || b.right > r.right - 90 || b.top < r.top + 90 || b.bottom > r.bottom - 90)
        out.push(`slide ${i + 1}: fuori margine "${e.textContent.trim().slice(0, 40)}"`);
    });
  });
  return out;
});
console.log(issues.length ? issues.join('\n') : 'OK: nessun testo fuori margine');

const slides = await page.$$('.slide');
const files = [];
for (let i = 0; i < slides.length; i++) {
  const f = path.join(out, `slide-${String(i + 1).padStart(2, '0')}.png`);
  await slides[i].screenshot({ path: f });
  files.push(f); console.log('Salvata', f);
}

// foglio di anteprima: tutte le slide affiancate in piccolo
const W = 300, H = 375, G = 24;
const sheetW = files.length * W + (files.length + 1) * G, sheetH = H + 2 * G + 44;
const html = `<html><body style="margin:0;background:#1B1E1C;width:${sheetW}px;height:${sheetH}px;font-family:sans-serif">
  <div style="display:flex;gap:${G}px;padding:${G}px">${files.map((f, i) => `<div><img src="data:image/png;base64,${fs.readFileSync(f).toString('base64')}" style="width:${W}px;height:${H}px;display:block;border-radius:6px">
  <div style="color:#8A938E;font:16px monospace;text-align:center;margin-top:12px">${i + 1}</div></div>`).join('')}</div></body></html>`;
const p2 = await browser.newPage({ viewport: { width: sheetW, height: sheetH } });
await p2.setContent(html, { waitUntil: 'load' });
await p2.screenshot({ path: path.join(out, 'anteprima.png') });
console.log('Salvata', path.join(out, 'anteprima.png'));
await browser.close();
