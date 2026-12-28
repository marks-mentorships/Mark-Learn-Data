// Build videos/index.html, and put each video into the comic page it was made from, and the first one,
// beside the film about the site (assets/video/), into the home page.
// Usage: node tools/build-videos.mjs
// To add a video: a line in VIDEOS (newest last) and its poster in videos/<slug>.webp (960x540).
// The click that swaps a poster for the YouTube player is in site.js, its look in site.css.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { footer, head, nav } from './nav.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://marklearndata.com/';
const CHANNEL = 'https://www.youtube.com/@MarkLearnData';

// slug (the comic of the same name, if there is one), YouTube id, title on YouTube, what it answers
const VIDEOS = [
  ['etl-vs-elt', 'WusooO0yE-I', 'ETL vs ELT: where do you put the T?', 'Clean the rows before the warehouse, or load them raw and clean them inside.'],
  ['what-is-a-dag', 'IbEgBSqZFQE', 'What is a DAG?', 'Tasks joined by arrows that never loop back, so a tool knows what must finish first.'],
  ['batch-vs-streaming', 'KLmUks9ys2g', 'Batch vs streaming: how long can an event wait?', 'Until somebody has to act on the number.'],
  ['lake-warehouse-lakehouse', 'qa-BQGDI9Lc', 'Data lake, warehouse, lakehouse: where does your data go?', 'Any file, managed tables, or files that act like tables.'],
  ['app-db-vs-warehouse', 'AbmjyfIRz3Q', 'OLTP vs OLAP: why the same booking lives twice', 'Whole rows for the app, columns for the reports.'],
  ['acid-vs-eventual', 'Ct09jTtBV2A', 'ACID vs eventual consistency: is a stale screen a bug?', 'Ask what a wrong answer costs.'],
  ['vm-container-serverless', '-DaXVR2i0io', 'VM, container, serverless: three ways to run your code', 'Take the one with the fewest chores that still fits.'],
  ['prompt-rag-fine-tuning', '4Q8jdhGpcEw', 'Prompt, RAG or fine-tuning: which one first?', 'Start with the prompt, and add the others only when it is not enough.'],
].map(([slug, id, title, about]) => ({ slug, id, title, about, comic: existsSync(join(ROOT, 'comics', slug, 'index.html')) }));

for (const v of VIDEOS) {
  assert.match(v.id, /^[\w-]{11}$/, v.slug + ': not a YouTube id');
  assert.ok(existsSync(join(ROOT, 'videos', v.slug + '.webp')), v.slug + ': no poster in videos/');
}
assert.equal(new Set(VIDEOS.map(v => v.id)).size, VIDEOS.length, 'two videos have the same YouTube id');

// Without JavaScript it is a link to YouTube.
const player = (v, up) => `<a class="yt" href="https://www.youtube.com/watch?v=${v.id}" data-video="${v.id}" aria-label="play the video: ${v.title}"><img src="${up}videos/${v.slug}.webp" width="960" height="540" loading="lazy" alt=""></a>`;
const cards = (list, up, h) => `<div class="videos">
${list.map(v => `  <div id="${v.slug}">
    ${player(v, up)}
    <${h}>${v.title}</${h}>
    <p>${v.about}${v.comic ? ` <a class="hit" href="${up}comics/${v.slug}/">Read the comic<span class="sr"> ${v.title}</span></a>` : ''}</p>
  </div>`).join('\n')}
</div>`;
const NOTE = 'They play here, from YouTube. Nothing is loaded from YouTube until you press play.';

// put the block before the given text, replacing the one from the last run
function insert(path, before, block) {
  const file = join(ROOT, path);
  const html = readFileSync(file, 'utf8').replace(/<!-- video -->[\s\S]*?<!-- \/video -->\n/g, '');
  assert.equal(html.split(before).length, 2, `${path}: "${before}" must be there once`);
  writeFileSync(file, html.replace(before, () => `<!-- video -->\n${block}\n<!-- /video -->\n${before}`));
}

for (const v of VIDEOS.filter(v => v.comic)) {
  insert(`comics/${v.slug}/index.html`, '  <div class="pages">\n', `<section class="comic-video">
  <p class="hand">Or watch it in 2 minutes</p>
  ${player(v, '../../')}
  <p class="meta">Plays from YouTube, once you press play. <a class="hit" href="../../videos/">All videos</a></p>
</section>`);
}

insert('index.html', '  <article class="deck">\n', `<section>
  <h2>Watch it</h2>
  <p class="meta">How the site works, and one concept in 2 minutes.</p>
<div class="videos" data-reveal-group>
  <div id="how-it-works">
    <video controls playsinline preload="none" poster="assets/video/learn-data.webp" width="960" height="540" aria-label="Video: a new analyst answers a first question with a comic and a lesson"><source src="assets/video/learn-data.mp4" type="video/mp4"><a href="assets/video/learn-data.mp4">Watch the video</a></video>
    <h3>See how it works</h3>
    <p>23 seconds, with music. A new analyst gets a question from the founder, reads the SQL comic, runs a query in the lesson and answers.</p>
    <p class="credit">Music: "Happy Beats / Business Moves Vol. 9" by <a href="https://ende.app/en">Sascha Ende</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, shortened and mixed.</p>
  </div>
  <div>
    ${player(VIDEOS[0], '')}
    <h3>${VIDEOS[0].title}</h3>
    <p>${VIDEOS[0].about} <a class="hit" href="comics/${VIDEOS[0].slug}/">Read the comic<span class="sr"> ${VIDEOS[0].title}</span></a></p>
    <p class="credit">${NOTE.replace('They play', 'It plays')}</p>
  </div>
</div>
<p class="more all-videos"><a class="btn hand" href="videos/">show all ${VIDEOS.length} videos</a></p>
</section>`);

// the page: the newest on top, across the whole row, then two in a row; an odd number starts with a row of three
const [newest, ...older] = VIDEOS.toReversed();
const SHOWN = VIDEOS.length > 12 ? 7 : older.length; // with the newest 8; a closed list holds the rest
const description = `${VIDEOS.length} short videos about data, about 2 minutes each, made from the hand-drawn comics.`;
const image = `${SITE}decks/analytics-stack/images/01-cover.png`;
writeFileSync(join(ROOT, 'videos/index.html'), `<!doctype html>
<!-- generated by tools/build-videos.mjs: do not edit by hand -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${head('../', 'videos/')}
<title>Videos | Learn Data</title>
<meta name="description" content="${description}">
<meta property="og:title" content="Videos | Learn Data">
<meta property="og:description" content="${description}">
<meta property="og:type" content="website">
<meta property="og:url" content="${SITE}videos/">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="2000">
<meta property="og:image:height" content="1125">
<meta property="og:image:alt" content="Cover of the deck The analytics stack, drawn.">
<meta name="twitter:card" content="summary_large_image">
<style>
.videos { margin-bottom:32px; }
.videos .hi { font-size:1.2rem; }
.videos .yt img, .videos iframe.yt { background:var(--bg); box-shadow:var(--paper); }
/* the newest video, on a band: the poster on the left, its title on the right */
.new { margin-top:0; }
.new .videos { margin:0; }
@media (min-width:900px) {
  .new .videos > div { display:grid; grid-template-columns:minmax(0,1.45fr) minmax(0,1fr); gap:0 44px; }
  .new .yt { grid-row:1 / span 2; }
  .new h2 { align-self:end; font-size:2rem; line-height:1.2; }
  .new p { align-self:start; font-size:1.1rem; }
}
@media (min-width:561px) {
  .videos { grid-template-columns:repeat(6,minmax(0,1fr)); }
  .videos > * { grid-column:span 3; }
  .older .videos > :first-child:nth-last-child(odd), .older .videos > :first-child:nth-last-child(odd) + *, .older .videos > :first-child:nth-last-child(odd) + * + * { grid-column:span 2; }
  .older .videos > :is(:first-child:nth-last-child(odd), :first-child:nth-last-child(odd) + *, :first-child:nth-last-child(odd) + * + *) a.yt::after { width:52px; line-height:36px; font-size:18px; }
}
</style>
</head>
<body>
${nav('../', 'videos/')}
<main class="wide">
  <h1><span class="hi">Videos</span></h1>
  <p class="lede">One concept each, about 2 minutes. ${NOTE} New ones come out on <a href="${CHANNEL}">the YouTube channel</a>.</p>
<div class="new band">
${cards([newest], '../', 'h2').replace('<h2>', '<h2><span class="hi">new</span> ')}
</div>
<div class="older">
${cards(older.slice(0, SHOWN), '../', 'h2')}${older.length > SHOWN ? `
<details>
<summary class="hand">show all ${VIDEOS.length} videos</summary>
${cards(older.slice(SHOWN), '../', 'h2')}
</details>` : ''}
</div>
  <footer>
    <p>By <a href="https://github.com/MarkPhamm">Mark Pham</a>.</p>
  </footer>
</main>
${footer()}
</body>
</html>
`);
console.log(`videos/index.html, the home page and ${VIDEOS.filter(v => v.comic).length} comic pages written`);
