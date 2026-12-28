// Build comics/index.html and every comics/<slug>/social.png (1200x630 link preview).
// Usage: node tools/build-comics-index.mjs
// Order and titles come from SERIES (long comics) and CONCEPTS (short ones) in comics/reader.js; page counts,
// the video marks (so run tools/build-videos.mjs first) and the card text of a short comic (the first sentence of its description) from comics/<slug>/.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import { footer, head, nav } from './nav.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '..');
const COMICS = join(ROOT, 'comics');
const SITE = 'https://marklearndata.com/';

// the long comics, one line each, condensed from the story in comics/<slug>/BRIEF.md: 44 letters or less, two lines on a phone
const ABOUT = {
  'analytics-stack': 'How data gets from the app to a dashboard.',
  terminal: 'From the first prompt to a pull request.',
  'git-github': 'Save, undo, branch and review with Git.',
  snowflake: 'Run Snowflake without a surprise bill.',
  'ai-agents': 'Build an agent, and check it is right.',
  dbt: 'Loose SQL scripts become a tested project.',
  airflow: 'Cron scripts become pipelines that retry.',
  spark: 'A view log too big for one laptop.',
  sql: 'From a first SELECT to window functions.',
  python: 'A spreadsheet chore becomes a safe script.',
  docker: 'A report that runs on more than one laptop.',
  ingestion: 'Load it twice, and nothing changes.',
  'data-modeling': 'Three joins become one star schema.',
  dashboards: 'Two dashboards disagree on revenue.',
  streaming: 'Bookings arrive as events. Store each once.',
  terraform: 'Infrastructure you can plan and review.',
  cicd: 'Checks that run on every pull request.',
  capstone: 'One stack, from an API to a dashboard.',
};

const [series, concepts] = readFileSync(join(COMICS, 'reader.js'), 'utf8').split('const CONCEPTS')
  .map(list => [...list.matchAll(/^    \['([\w-]+)', '([^']+)'\],$/gm)].map(([, slug, title]) => ({ slug, title })));
const comics = [...series, ...concepts];
const dirs = readdirSync(COMICS, { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name).sort();
assert.deepEqual(comics.map(c => c.slug).sort(), dirs, 'SERIES and CONCEPTS in comics/reader.js must list every folder in comics/');
assert.deepEqual(Object.keys(ABOUT).sort(), series.map(c => c.slug).sort(), 'ABOUT must describe every comic in SERIES');

for (const c of comics) {
  const html = readFileSync(join(COMICS, c.slug, 'index.html'), 'utf8');
  const pngs = readdirSync(join(COMICS, c.slug, 'images')).filter(f => f.endsWith('.png')).sort();
  c.pages = pngs.length;
  const pdfs = new Set([...html.matchAll(/href="\.\.\/\.\.\/(pdfs\/[^"]+\.pdf)"/g)].map(m => m[1]));
  [c.pdf] = pdfs;
  assert.ok(c.pdf && c.pages, c.slug + ': no PDF link or no pages');
  // a new comic starts as a copy of another one: stop when a part of the page still belongs to that one
  assert.ok(html.includes(`<body data-comic="${c.slug}"`), c.slug + ': data-comic on <body> is not the folder name');
  assert.equal(html.match(/<span class="title">([^<]*)/)?.[1], html.match(/<title>([^<|]*?) \|/)?.[1], c.slug + ': the bar holds the title of another comic');
  assert.ok([...html.matchAll(/content="https:\/\/marklearndata\.com\/comics\/([\w-]+)\//g)].every(m => m[1] === c.slug), c.slug + ': an og or twitter tag holds the address of another comic');
  assert.ok(pdfs.size === 1 && existsSync(join(ROOT, c.pdf)) && !comics.some(o => o !== c && o.pdf === c.pdf), c.slug + ': links more than one PDF, a missing one, or the PDF of another comic');
  c.video = html.includes('data-video=');
  c.course = html.match(/<body[^>]*\sdata-course="([\w-]+)"/)?.[1];
  assert.equal(Boolean(c.course), concepts.includes(c), c.slug + ': a comic in CONCEPTS has data-course on its <body>, a comic in SERIES has not');
  assert.ok(!c.course || c.pages === 12, c.slug + ': a short comic has 12 pages, not ' + c.pages);
  c.about = c.course ? html.match(/<meta name="description" content="([^"<]+?[.?!])[ "]/)?.[1] : ABOUT[c.slug];
  assert.ok(c.about, c.slug + ': no description for its card');
  // comics/reader.js ends a comic with a link to the course in data-course, else the one of the same slug; the first comic links the course list
  const course = c.course ?? c.slug;
  assert.ok(c === series[0] || existsSync(join(ROOT, 'courses', course, 'index.html')), c.slug + ': no courses/' + course + '/ for the link at the end of the comic');
  // each page is also a lossless WebP (tools/render.mjs writes it) and the reader page loads that one through srcset
  const imgs = [...html.matchAll(/<img[^>]*\ssrc="images\/([^"]+)\.png"[^>]*>/g)];
  assert.deepEqual(imgs.map(m => m[1] + '.png'), pngs, c.slug + ': the <img> list must hold every page in images/, in file-name order');
  for (const [tag, name] of imgs) {
    assert.ok(tag.includes(` srcset="images/${name}.webp"`) && existsSync(join(COMICS, c.slug, 'images', name + '.webp')), `${c.slug}/${name}: no srcset or no .webp`);
  }
  assert.ok(existsSync(join(ROOT, 'courses/covers', c.slug + '.webp')), c.slug + ': no courses/covers image, see README.md');
}

const description = `${series.length} hand-drawn comics about data, to read in order or one at a time${concepts.length ? `, and ${concepts.length} short ones about one choice each` : ''}.`;
const LONG = series[0].pages;
assert.ok(series.every(c => c.pages === LONG), 'the chip on /comics/ gives one page count for every long comic');
const cards = list => list.map((c, i) => `  <li class="lift">
    <img src="../courses/covers/${c.slug}.webp" width="480" height="640"${list === series && i < 6 ? '' : ' loading="lazy"'} alt="">
    <div>
      <h3>${list === series ? `<span class="no">${i + 1}</span> ` : ''}<a class="stretched" href="${c.slug}/">${c.title}</a></h3>${c === series[0] ? `
      <p class="meta"><span class="hi">start here</span></p>` : ''}
      <p class="about">${c.about}</p>${c.video ? `
      <p class="meta"><span aria-hidden="true">\u25B6\uFE0E </span>2 min video</p>` : ''}
    </div>
  </li>`).join('\n');

writeFileSync(join(COMICS, 'index.html'), `<!doctype html>
<!-- generated by tools/build-comics-index.mjs: do not edit by hand -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${head('../', 'comics/')}
<title>Comics | Learn Data</title>
<meta name="description" content="${description}">
<meta property="og:title" content="Comics | Learn Data">
<meta property="og:description" content="${description}">
<meta property="og:type" content="website">
<meta property="og:url" content="${SITE}comics/">
<meta property="og:image" content="${SITE}comics/analytics-stack/social.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Cover of the comic The analytics stack, drawn.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${SITE}comics/analytics-stack/social.png">
<style>
.lede { margin-bottom:20px; }
.continue { margin:0 0 16px; }
/* the two shelves: they stay in reach below the header, which sticks on phones and from 900px only (site.css) */
.shelves { --header:0px; position:sticky; top:var(--header); z-index:5; display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); max-width:none; margin:0 -5px 16px; background:var(--bg); box-shadow:0 0 0 100vmax var(--bg); clip-path:inset(0 -100vmax); } /* white to both edges, also over the band */
.shelves a { justify-content:center; font-size:var(--fs-lead); min-height:52px; }
.shelves + section, #concepts { scroll-margin-top:84px; }
#concepts { margin-top:56px; margin-bottom:0; }
#concepts h2 { margin:0; }
#concepts > .meta { margin:0 0 16px; }
.shelf { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:32px 20px; margin:0; padding:0; list-style:none; }
.shelf img { display:block; width:100%; border:2px solid var(--ink); border-radius:var(--soft); background:var(--bg); box-shadow:var(--paper); }
#stories li:nth-child(odd) img { rotate:-1deg; } /* pinned up by hand, not ruled */
#stories li:nth-child(even) img { rotate:.8deg; }
.shelf h3 { margin:10px 0 2px; }
.shelf h3 a { text-decoration:none; }
.shelf .no { color:var(--grey); }
.shelf p { margin:2px 0; }
.shelf .meta .hi { color:var(--ink); }
.shelf .about { display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:2; overflow:hidden; font-size:var(--fs-small); line-height:1.5; }
/* no short last row: the first card takes the free places of the grid and lies on its side */
@media (min-width:561px) {
  .shelf > :first-child:nth-last-child(3n+1) { grid-column:span 3; }
  .shelf > :first-child:nth-last-child(3n+2) { grid-column:span 2; }
  .shelf > :first-child:not(:nth-last-child(3n)) { display:grid; grid-template-columns:subgrid; align-items:center; }
  .shelf > :first-child:not(:nth-last-child(3n)) > div { grid-column:2 / -1; }
}
@media (max-width:560px) {
  .shelves a { font-size:16px; padding:0 4px; }
  .shelf { grid-template-columns:repeat(2,minmax(0,1fr)); gap:24px 14px; }
  .shelf h3 { font-size:20px; }
  .shelf > :first-child:nth-last-child(odd) { grid-column:span 2; display:grid; grid-template-columns:subgrid; align-items:center; }
}
#concepts .about { display:block; } /* the first sentence of the comic, whole */
/* the short comics: a card each, the cover on the left. One column, two from 700px, three from 1100px */
#concepts .shelf { grid-template-columns:minmax(0,1fr); gap:12px; }
#concepts .shelf > li { grid-column:auto; display:grid; grid-template-columns:96px minmax(0,1fr); gap:0 16px; align-items:center; padding:12px 14px; border:2px solid var(--ink); border-radius:var(--corner); background:var(--bg); box-shadow:var(--paper); }
#concepts .shelf > li > div { grid-column:auto; }
#concepts .shelf img { box-shadow:none; }
#concepts .shelf h3 { margin:0 0 2px; font-size:20px; }
@media (min-width:900px) {
  .shelf.six { grid-template-columns:repeat(6,minmax(0,1fr)); gap:36px 22px; }
  .shelf.six h3 { font-size:20px; }
  .shelf.six .about { -webkit-line-clamp:3; } /* a narrow column: two lines cut a sentence a word early */
  .shelf:not(.six) { max-width:820px; }
  #concepts .shelf { max-width:none; }
}
@media (min-width:700px) and (max-width:1099px) {
  #concepts .shelf { grid-template-columns:repeat(2,minmax(0,1fr)); gap:16px 18px; }
  #concepts .shelf > :first-child:nth-last-child(odd) { grid-column:span 2; }
}
@media (min-width:1100px) {
  #concepts .shelf { grid-template-columns:repeat(3,minmax(0,1fr)); gap:18px 20px; }
  #concepts .shelf > :first-child:nth-last-child(3n+1) { grid-column:span 3; }
  #concepts .shelf > :first-child:nth-last-child(3n+2) { grid-column:span 2; }
}
@media (prefers-reduced-motion:no-preference) {
  .shelf img, #concepts .shelf > li { transition:translate var(--dur-base) var(--ease-out), rotate var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out); }
  @media (hover:hover) {
    #stories li:hover img { translate:0 -5px; rotate:0deg; box-shadow:var(--paper-up); } /* the cover you point at is taken off the wall */
    #concepts .shelf > li:hover { box-shadow:var(--paper-up); }
  }
}
@media (max-width:379px) { .shelves a { white-space:normal; text-align:center; line-height:1.2; } .shelves a, .continue .btn { text-wrap:balance; } #stories .about { -webkit-line-clamp:3; } }
@media (max-width:640px), (min-width:900px) { .shelves { --header:76px; } .shelves + section, #concepts { scroll-margin-top:160px; } }
@media print { .continue { display:none; } .shelf .about { display:block; } }
</style>
</head>
<body>
${nav('../', 'comics/')}
<main class="wide">
  <h1><span class="hi">Comics</span></h1>
  <p class="lede">The main character is a data analyst called an. New here? Start with the first one.</p>
  <p class="continue" hidden><a class="btn hand"></a></p>
  <script>
  // where the reader stopped, from the keys of comics/reader.js. Here and not in a file, so the page is drawn with it and nothing jumps.
  (() => {
    const COMICS = ${JSON.stringify(Object.fromEntries(comics.map(c => [c.slug, [c.title, c.pages]])))};
    const line = document.querySelector('.continue'), link = line.firstChild;
    const show = () => {
      let slug, page;
      try {
        const place = s => Object.hasOwn(COMICS, s) && Number(localStorage.getItem('comic-page:' + s));
        const open = s => Number.isInteger(place(s)) && place(s) > 1 && place(s) < COMICS[s][1]; // on the last page it is read
        slug = [localStorage.getItem('comic-last'), ...Object.keys(COMICS)].find(open);
        page = place(slug);
      } catch { /* storage blocked: no strip */ }
      line.hidden = !slug;
      if (!slug) return;
      link.href = slug + '/#p' + page;
      link.textContent = 'continue: ' + COMICS[slug][0] + ', page ' + page + ' of ' + COMICS[slug][1] + '\\u00a0→';
    };
    show();
    addEventListener('pageshow', show); // back from a comic: the browser shows the page as it was left
  })();
  </script>

  <nav class="shelves chips" aria-label="Shelves">
    <a href="#stories" aria-current="true">${series.length} stories&nbsp;· ${LONG} pages</a>
    <a href="#concepts">${concepts.length} short&nbsp;· 12 pages</a>
  </nav>

  <section id="stories" aria-labelledby="stories-title">
  <h2 class="sr" id="stories-title">Stories</h2>
  <ol class="shelf${series.length % 6 ? '' : ' six'}">
${cards(series)}
  </ol>
  </section>

  <section id="concepts" class="band">
  <h2>Short comics</h2>
  <p class="meta">12 pages each, one choice per comic: which one, and when.</p>
  <ul class="shelf">
${cards(concepts)}
  </ul>
  </section>
  <script>
  // mark the chip of the shelf on screen
  new IntersectionObserver(([shelf]) => {
    const short = shelf.isIntersecting || shelf.boundingClientRect.top < 0;
    document.querySelectorAll('.shelves a').forEach((chip, i) => {
      if (short === Boolean(i)) chip.setAttribute('aria-current', 'true'); else chip.removeAttribute('aria-current');
    });
  }, { rootMargin: '0px 0px -60% 0px' }).observe(document.getElementById('concepts'));
  </script>

  <footer>
    <p>By <a href="https://github.com/MarkPhamm">Mark Pham</a>. Drawings and text are <a href="https://github.com/marks-mentorships/learn-data/blob/main/docs/CONTENT-LICENSE.md">CC BY 4.0</a>.</p>
  </footer>
</main>
${footer()}
</body>
</html>
`);

const b64 = p => readFileSync(p).toString('base64');
const font = b64(join(HERE, 'node_modules/@fontsource/architects-daughter/files/architects-daughter-latin-400-normal.woff2'));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
// the strip "continue": the comic read last, else any comic with a place in it, else nothing
await page.goto(pathToFileURL(join(COMICS, 'index.html')).href);
for (const [keys, strip] of [
  [{}, ''],
  [{ 'comic-last': 'sql', 'comic-page:sql': 14, 'comic-page:terminal': 3 }, 'sql/#p14'],
  [{ 'comic-page:terminal': 3 }, 'terminal/#p3'],
  [{ 'comic-last': 'gone', 'comic-page:gone': 5, 'comic-page:sql': LONG, 'comic-page:dbt': 'x' }, ''],
]) {
  await page.evaluate(keys => { localStorage.clear(); Object.assign(localStorage, keys); }, keys);
  await page.reload();
  assert.equal(await page.evaluate(() => document.querySelector('.continue:not([hidden]) a')?.getAttribute('href') ?? ''), strip, 'the strip "continue" for ' + JSON.stringify(keys));
}
for (const c of comics) {
  await page.setContent(`<style>@font-face{font-family:hand;src:url(data:font/woff2;base64,${font})}
body{margin:0;width:1200px;height:630px;display:flex;align-items:center;background:#fff;color:#111;font-family:hand}
img{width:420px;height:560px;margin:0 56px 0 48px;border:4px solid #111;border-radius:8px 20px 10px 16px}
div{flex:1;padding-right:48px} h1{font-weight:400;font-size:88px;line-height:1.4;margin:0 0 28px}
span{background:rgba(124,58,237,.28);padding:0 12px;border-radius:8px 18px 10px 16px;box-decoration-break:clone}
p{font-size:40px;color:#666;margin:8px 0}</style>
<img src="data:image/png;base64,${b64(join(COMICS, c.slug, 'images/0-01-cover.png'))}">
<div><h1><span>${c.title}</span></h1><p>a ${c.pages}-page comic</p><p>Learn Data</p></div>`);
  await page.evaluate(() => Promise.all([document.fonts.ready, document.images[0].decode()]));
  await page.screenshot({ path: join(COMICS, c.slug, 'social.png') });
}
await browser.close();
console.log(`comics/index.html and ${comics.length} social.png written`);
