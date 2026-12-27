// Before and after screenshots of site pages for a pull request, plus three checks on the "after" pages.
//
// Usage: node tools/shots.mjs --name <label> --before <folder or URL> --after <folder or URL> --pages <comma list of paths, or a text file with one path per line> [--out <folder>] [--full] [--base-url <URL prefix of the published PNGs>]
//        node tools/shots.mjs --check-only <folder or URL> --pages <as above>      the three checks only, no screenshots
//        node tools/shots.mjs --selftest                                           prove the checks on four tiny pages
//
// Needs Node 22 and the Playwright browser, like the other tools here (CLAUDE.md, Commands).
//
// --before and --after are site roots: a local folder (served from here on a free port; a directory path gives
// its index.html) or an http(s) base URL. Page paths start at that root: "/", "/courses/", "/quiz.html".
//
// Every page is shot at 1280, 700 and 390 px wide, before and after: the page top down to 2000 px, or the
// whole page with --full. The PNGs go to .shots/<label>/ in this repo (git-ignored), or to --out, as
// <page>-<width>-before.png and <page>-<width>-after.png. Then the markdown table for the pull request is
// printed. Its image links are the file names, or --base-url plus the file name (for example the raw URL of
// the branch that will hold the PNGs). Publishing the PNGs is a separate step: this tool never pushes.
//
// On every "after" page and width it checks:
//   1. horizontal overflow: the document is wider than the viewport (it names up to three elements that stick out)
//   2. a lone last card: a grid or wrapping flex container with three or more children of one kind, whose last
//      row holds one of them under a row of two or more
//   3. console errors and failed requests (4xx, 5xx, blocked local files)
// The findings are printed under the table. Exit code 1 when any check fails, 0 otherwise.
import assert from 'node:assert/strict';
import { createReadStream, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, resolve, sep } from 'node:path';
import { parseArgs } from 'node:util';
import { chromium } from 'playwright';

const ROOT = resolve(import.meta.dirname, '..');
const WIDTHS = [1280, 700, 390];
const TYPES = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', mjs: 'text/javascript', json: 'application/json', svg: 'image/svg+xml' };

// A site root is an http(s) URL, or a folder served here the way GitHub Pages serves it. Gives the base URL.
async function site(root) {
  if (/^https?:\/\//.test(root)) return root.replace(/\/+$/, '');
  root = resolve(root);
  if (!statSync(root).isDirectory()) throw new Error(`not a folder or a URL: ${root}`);
  const server = createServer((req, res) => {
    let path;
    try { path = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { return res.writeHead(400).end(); }
    let file = join(root, path);
    if (file !== root && !file.startsWith(root + sep)) return res.writeHead(403).end();
    if (statSync(file, { throwIfNoEntry: false })?.isDirectory()) {
      if (!path.endsWith('/')) return res.writeHead(301, { location: path + '/' }).end();
      file = join(file, 'index.html');
    }
    if (!statSync(file, { throwIfNoEntry: false })?.isFile()) return res.writeHead(404).end('not found');
    res.writeHead(200, { 'content-type': TYPES[extname(file).slice(1)] ?? 'application/octet-stream' });
    createReadStream(file).pipe(res);
  });
  await new Promise(done => server.listen(0, '127.0.0.1', done));
  return `http://127.0.0.1:${server.address().port}`;
}

// --pages: a comma list of paths, or a text file with one path per line
function pagesFrom(arg) {
  const isList = !arg.endsWith('.html') && statSync(arg, { throwIfNoEntry: false })?.isFile();
  const paths = (isList ? readFileSync(arg, 'utf8').split('\n') : arg.split(',')).map(p => p.trim()).filter(Boolean);
  return paths.map(p => (p.startsWith('/') ? p : '/' + p));
}

const slug = page => page.replace(/\.html$/, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'home';

// Checks 1 and 2. Runs inside the page.
function layoutChecks() {
  const found = [];
  const css = el => getComputedStyle(el);
  const name = el => el.localName + (el.id ? '#' + el.id : [...el.classList].slice(0, 2).map(c => '.' + c).join(''));
  const short = el => '`' + (el.id || el.classList.length ? name(el) : `${name(el.parentElement)} > ${name(el)}`) + '`';
  const all = [...document.querySelectorAll('body *')];

  const view = document.documentElement.clientWidth;
  const wide = document.documentElement.scrollWidth;
  if (wide > view) {
    // fixed to the screen, or cut off by a scroll box: it cannot widen the page
    const held = el => {
      for (let p = el; p !== document.body; p = p.parentElement) if (css(p).position === 'fixed' || (p !== el && css(p).overflowX !== 'visible')) return true;
    };
    const right = el => el.getBoundingClientRect().right;
    let out = all.filter(el => right(el) > view + 1 && el.getBoundingClientRect().width && !held(el));
    out = out.filter(el => !out.some(o => o !== el && o.contains(el))); // the outermost boxes that stick out
    if (!out.length) {
      // no box sticks out, so text does (a line that cannot wrap): name the innermost box it runs out of
      out = all.filter(el => el.scrollWidth > el.clientWidth && css(el).overflowX === 'visible' && right(el) - el.clientWidth + el.scrollWidth > view + 1 && !held(el));
      out = out.filter(el => !out.some(o => o !== el && el.contains(o)));
    }
    found.push(`horizontal overflow: the page is ${wide} px wide${out.length ? ': ' + out.slice(0, 3).map(short).join(', ') : ''}`);
  }

  for (const box of all) {
    const s = css(box);
    if (!s.display.endsWith('grid') && !(s.display.endsWith('flex') && s.flexWrap !== 'nowrap')) continue;
    const shown = [...box.children].filter(k => k.getBoundingClientRect().height && !['absolute', 'fixed'].includes(css(k).position));
    // one kind: the same tag and the same first class
    for (const kids of Map.groupBy(shown, k => `${k.localName}.${k.classList[0]}`).values()) {
      const rects = kids.map(k => k.getBoundingClientRect());
      const inRow = r => rects.filter(o => o.top < r.bottom - 1 && o.bottom > r.top + 1).length;
      const last = rects.reduce((a, r) => (r.top > a.top ? r : a));
      if (kids.length >= 3 && inRow(last) === 1 && rects.some(r => r.bottom <= last.top + 1 && inRow(r) >= 2)) found.push(`lone last card: ${short(box)} ends with one item on its last row (${kids.length} items)`);
    }
  }
  return found;
}

// Open one page at one width, take the screenshot when `png` is given, and return what the checks found.
async function visit(ctx, base, path, width, png, full) {
  const page = await ctx.newPage();
  await page.setViewportSize({ width, height: 900 });
  const found = [];
  const add = (kind, text) => found.push(`${kind}: ${text.replace(base, '').replace(/\s+/g, ' ').slice(0, 300)}`); // one line, site-relative
  // check 3. A failed request also logs "Failed to load resource" or "Not allowed to load local resource":
  // report it once, as the request
  page.on('console', m => m.type() === 'error' && !/^(Failed to load|Not allowed to load local) resource/.test(m.text()) && add('console error', m.text()));
  // the browser drops the fade between two pages when it is busy and reports that as an error; the page itself is fine
  page.on('pageerror', e => e.message.startsWith('Transition was aborted') || add('console error', e.message));
  page.on('response', r => r.status() >= 400 && add('failed request', `${r.status()} ${r.url()}`));
  page.on('requestfailed', r => add('failed request', `${r.url().startsWith('file:') ? 'blocked local file' : r.failure()?.errorText} ${r.url()}`));
  await page.goto(base + path, { waitUntil: 'networkidle' });
  // the sales site fades sections in on scroll: show them all, as the earlier shot scripts did
  await page.addStyleTag({ content: '[data-reveal],[data-reveal-group]>*{opacity:1!important;transform:none!important}' });
  await page.evaluate(async () => {
    for (const img of document.images) img.loading = 'eager'; // lazy images below the fold would never load
    await document.fonts.ready;
    await Promise.all([...document.images].map(img => img.complete || new Promise(done => { img.addEventListener('load', done); img.addEventListener('error', done); })));
  });
  if (png) await page.screenshot({ path: png, fullPage: true, animations: 'disabled', clip: full ? undefined : { x: 0, y: 0, width, height: 2000 } });
  found.push(...await page.evaluate(layoutChecks));
  await page.close();
  return found;
}

// Visit every page at every width; with `shots`, photograph before and after. Returns the findings on `after`:
// "page\nwhat is wrong" -> the widths it shows at.
async function run(ctx, after, pages, shots) {
  const findings = new Map();
  for (const page of pages) {
    console.error(page);
    for (const width of WIDTHS) {
      const png = side => shots && join(shots.out, `${slug(page)}-${width}-${side}.png`);
      if (shots) await visit(ctx, shots.before, page, width, png('before'), shots.full);
      for (const what of await visit(ctx, after, page, width, png('after'), shots?.full)) {
        const key = `${page}\n${what}`;
        findings.set(key, [...(findings.get(key) ?? []), width]);
      }
    }
  }
  return findings;
}

async function selftest(ctx) {
  const dir = mkdtempSync(join(tmpdir(), 'shots-selftest-'));
  const cards = n => `<ul id="cards" style="display:grid;grid-template-columns:1fr 1fr;list-style:none;padding:0">${'<li>card</li>'.repeat(n)}</ul>`;
  const fixtures = {
    clean: cards(4) + '<p>fine</p>',
    overflow: '<div id="wide" style="width:1500px">too wide</div>',
    lone: cards(3),
    error: '<script>console.error("boom")</script><img src="missing.png" alt="">',
  };
  for (const [name, body] of Object.entries(fixtures)) writeFileSync(join(dir, `${name}.html`), `<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><title>${name}</title>${body}`);
  try {
    const findings = await run(ctx, await site(dir), Object.keys(fixtures).map(name => `/${name}.html`));
    // per page: the kind of each finding ("horizontal overflow", "lone last card", ...) and the widths it shows at
    const got = {};
    for (const [key, widths] of findings) {
      const [page, what] = key.split('\n');
      (got[page] ??= {})[what.split(':')[0]] = widths;
    }
    assert.deepEqual(got, {
      '/overflow.html': { 'horizontal overflow': WIDTHS },
      '/lone.html': { 'lone last card': WIDTHS },
      '/error.html': { 'console error': WIDTHS, 'failed request': WIDTHS },
    }); // no entry for /clean.html: nothing fired there
    const text = [...findings.keys()].join('\n');
    assert.ok(text.includes('`div#wide`'), 'overflow names the wide element');
    assert.ok(text.includes('`ul#cards`'), 'lone card names its container');
    assert.ok(text.includes('404 /missing.png'), 'failed request names the file');
    console.log('selftest passed: each check fires on its page, none on the clean page');
  } finally {
    rmSync(dir, { recursive: true });
  }
}

const { values: arg } = parseArgs({ options: {
  name: { type: 'string' }, before: { type: 'string' }, after: { type: 'string' }, pages: { type: 'string' }, out: { type: 'string' },
  full: { type: 'boolean' }, 'base-url': { type: 'string' }, 'check-only': { type: 'string' }, selftest: { type: 'boolean' },
} });
if (!arg.selftest && !(arg.pages && (arg['check-only'] || (arg.name && arg.before && arg.after)))) {
  console.error(readFileSync(import.meta.filename, 'utf8').split('\nimport ')[0]); // the header comment is the help text
  process.exit(2);
}

// without the flag Chromium paints big images a frame late, and a whole-page shot catches some of them still blank
const browser = await chromium.launch({ args: ['--disable-checker-imaging'] });
const ctx = await browser.newContext();
// the cookie banner stays closed: both sites read this as "no thanks" already answered
await ctx.addInitScript(() => { try { localStorage.setItem('consent', 'no'); } catch {} });
// a screenshot run is not a visit: the analytics tags get an empty script
await ctx.route(/googletagmanager\.com|clarity\.ms/, route => route.fulfill({ contentType: 'text/javascript', body: '' }));

let failed = 0;
try {
  if (arg.selftest) await selftest(ctx);
  else {
    const pages = pagesFrom(arg.pages);
    const shots = arg['check-only'] ? undefined : { before: await site(arg.before), out: arg.out ?? join(ROOT, '.shots', arg.name), full: arg.full };
    if (shots) mkdirSync(shots.out, { recursive: true });
    const findings = await run(ctx, await site(arg['check-only'] ?? arg.after), pages, shots);
    if (shots) {
      console.error(`PNGs are in ${shots.out}`);
      const prefix = arg['base-url'] ? arg['base-url'].replace(/\/+$/, '') + '/' : '';
      const img = (page, width, side) => `![${side}](${prefix}${slug(page)}-${width}-${side}.png)`;
      console.log('| Page | Width | Before | After |\n| --- | --- | --- | --- |');
      for (const page of pages) for (const width of WIDTHS) console.log(`| \`${page}\` | ${width} | ${img(page, width, 'before')} | ${img(page, width, 'after')} |`);
      console.log();
    }
    if (!findings.size) console.log('No overflow, no lone card, no console errors.');
    for (const [key, widths] of findings) console.log(`- \`${key.split('\n')[0]}\` at ${widths.join(', ')} px: ${key.split('\n')[1]}`);
    failed = findings.size;
  }
} finally {
  await browser.close();
}
process.exit(failed ? 1 : 0);
