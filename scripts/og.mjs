// Regenera public/servicios-og-es.png y -en.png (1200x630). Uso: node scripts/og.mjs ["/ruta/a/Chrome"]
import puppeteer from 'puppeteer-core';
import { fileURLToPath } from 'node:url';
const exe = process.argv[2] || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const b = await puppeteer.launch({ executablePath: exe, headless: 'new' });
const p = await b.newPage();
await p.setViewport({ width: 1200, height: 630 });
for (const lang of ['es', 'en']) {
  await p.goto(new URL('./og.html', import.meta.url).href + '?lang=' + lang);
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: fileURLToPath(new URL(`../public/servicios-og-${lang}.png`, import.meta.url)) });
}
await b.close();
