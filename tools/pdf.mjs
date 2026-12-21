// Bind every PNG in a folder, in file-name order, into one PDF: one image per page, page size = the first image's size.
// Usage: node tools/pdf.mjs comics/analytics-stack/images comics/analytics-stack/the-analytics-stack-comic.pdf
//        node tools/pdf.mjs decks/analytics-stack/images the-analytics-stack-drawn.pdf
import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium } from 'playwright';

const [dir, out] = process.argv.slice(2).map(p => resolve(p));
if (!dir || !out) { console.log('usage: node tools/pdf.mjs <png folder> <out.pdf>'); process.exit(1); }
const pngs = readdirSync(dir).filter(f => f.endsWith('.png')).sort().map(f => readFileSync(join(dir, f)));
if (!pngs.length) { console.log('no PNGs in', dir); process.exit(1); }
const [w, h] = [pngs[0].readUInt32BE(16), pngs[0].readUInt32BE(20)]; // PNG header: width, height

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(`<style>body{margin:0} img{display:block;width:100vw;height:100vh;object-fit:contain;break-after:page}
img:last-child{break-after:auto}</style>` + pngs.map(b => `<img src="data:image/png;base64,${b.toString('base64')}">`).join(''));
await page.waitForFunction(() => [...document.images].every(i => i.complete && i.naturalWidth > 0));
await page.pdf({ path: out, width: `${w}px`, height: `${h}px`, printBackground: true });
await browser.close();
console.log(`${pngs.length} pages -> ${out}`);
