// Build comics/index.html and every comics/<slug>/social.png (1200x630 link preview).
// Usage: node tools/build-comics-index.mjs
// Order and titles come from SERIES (long comics) and CONCEPTS (short ones) in comics/reader.js; page counts,
// PDF links and the card text of a short comic from comics/<slug>/.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { footer, head, nav } from './nav.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '..');
const COMICS = join(ROOT, 'comics');
const SITE = 'https://marklearndata.com/';

// the long comics, one line each, condensed from the story in comics/<slug>/BRIEF.md
const ABOUT = {
  'analytics-stack': 'an, a first data analyst, learns how data gets from the app to a dashboard. Start here.',
  terminal: 'an opens a terminal for the first time and works up to a first pull request.',
  'git-github': 'an stops naming files final_v2 and learns to save, undo, branch and review with Git and GitHub.',
  snowflake: 'The company picks Snowflake, and an learns to run it without a surprise bill.',
  'ai-agents': 'an uses an AI agent, builds one, fences it in and measures how often it is right.',
  dbt: 'A folder of loose SQL scripts becomes a tested dbt project that runs every night.',
  airflow: 'Cron scripts become Airflow pipelines that run in order, retry and raise the alarm.',
  spark: 'A view log too big for one laptop teaches an how Spark works in pieces.',
  sql: 'an asks the booking database questions, from a first SELECT to window functions and query plans.',
  python: 'an turns a spreadsheet chore into a tested Python script that is safe to run every night.',
  docker: 'A report that only runs on one laptop gets an image, a volume and a Compose file.',
  ingestion: 'an loads files and an API into the warehouse so that a second run changes nothing.',
  'data-modeling': 'Three joins for every question become a star schema with a stated grain.',
  dashboards: 'Two dashboards disagree on revenue, and an learns to define a number once and test it.',
  streaming: 'Bookings arrive as events, and an learns topics, consumer groups and how to store each one once.',
  terraform: 'Infrastructure made by hand becomes Terraform code that an can plan, review and apply.',
  cicd: 'Checks that someone forgot to run become a pipeline that runs on every pull request.',
  capstone: 'an builds one stack end to end: API to warehouse to dbt to a dashboard, run every day.',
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
  c.course = html.match(/<body[^>]*\sdata-course="([\w-]+)"/)?.[1];
  assert.equal(Boolean(c.course), concepts.includes(c), c.slug + ': a comic in CONCEPTS has data-course on its <body>, a comic in SERIES has not');
  assert.ok(!c.course || c.pages === 12, c.slug + ': a short comic has 12 pages, not ' + c.pages);
  c.about = c.course ? html.match(/<meta name="description" content="([^"<]+)">/)?.[1] : ABOUT[c.slug];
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
const cards = (list, h) => list.map(c => `  <article class="card">
    <a class="thumb" href="${c.slug}/" tabindex="-1" aria-hidden="true"><img class="cover" src="../courses/covers/${c.slug}.webp" width="480" height="640"${c === series[0] ? '' : ' loading="lazy"'} alt=""></a>
    <div>
      <${h}><a href="${c.slug}/">${c.title}</a></${h}>
      <p class="meta">${c.pages} pages</p>
      <p>${c.about}</p>
      <p class="links"><a href="${c.slug}/">read<span class="sr"> ${c.title}</span></a> · <a href="../${c.pdf}" download>PDF<span class="sr"> of ${c.title}</span></a></p>
    </div>
  </article>`).join('\n\n');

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
.card { display:flex; gap:20px; padding:16px; }
.card .thumb { flex:0 0 180px; }
.card .cover { display:block; width:100%; border:2px solid var(--ink); border-radius:var(--soft); }
.card h2 { font-size:2.1rem; margin:0 0 4px; }
.card h2 a { text-decoration:none; }
.card p { margin:6px 0; }
.links { font-family:var(--hand); font-size:1.15rem; }
@media (max-width:560px) { .card { gap:12px; padding:12px; } .card .thumb { flex-basis:96px; } .card h2 { font-size:1.6rem; } }
${concepts.length ? `#concepts { margin-top:64px; }
#concepts .grid { display:grid; grid-template-columns:repeat(2,1fr); gap:16px; }
#concepts .grid > :first-child:nth-last-child(odd) { grid-column:1 / -1; }
#concepts .card { gap:12px; padding:12px; margin:0; font-size:.95rem; }
#concepts .thumb { flex-basis:96px; }
#concepts h3 { font-size:1.4rem; margin:0 0 4px; }
#concepts h3 a { text-decoration:none; }
@media (max-width:700px) { #concepts .grid { grid-template-columns:1fr; } }
` : ''}</style>
</head>
<body>
${nav('../', 'comics/')}
<main>
  <h1><span class="hi">Comics</span></h1>
  <p class="lede">${description.replace(/\d+ short ones/, '<a href="#concepts">$&</a>')} The main character is a data analyst called an. New here? Start with the first one.</p>

${cards(series, 'h2')}
${concepts.length ? `
  <section id="concepts">
  <h2>Short comics</h2>
  <p class="meta">12 pages each, one choice per comic: which one, and when.</p>
  <div class="grid">
${cards(concepts, 'h3')}
  </div>
  </section>
` : ''}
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
