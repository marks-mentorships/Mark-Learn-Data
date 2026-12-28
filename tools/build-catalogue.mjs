// Build courses/courses.json, courses/index.html and the course pages that have no web lessons
// (courses/<slug>/index.html) from tools/courses.config.json
// and each course's curriculum.yaml in a sibling checkout. Also the courses block and the counts of the home page.
// Usage: node tools/build-catalogue.mjs [folder that holds the course repos, default ..]
// Counts are only as fresh as those checkouts: pull them first.
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';
import { ASK, GITHUB, blocks, countsLine, courses, esc, hero, onlyFor, share, tally, webLessons } from './course-blocks.mjs';
import { footer, head, mentorCall, nav } from './nav.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SOURCES = resolve(process.argv[2] ?? join(ROOT, '..'));
const seen = new Map();
for (const c of courses) {
  assert.ok(['live', 'coming soon'].includes(c.status), c.slug + ': bad status');
  for (const p of c.prerequisites) assert.ok(seen.has(p), `${c.slug}: prerequisite ${p} is not earlier in the path`);
  if (c.comic) assert.ok(existsSync(join(ROOT, 'comics', c.comic, 'index.html')), c.slug + ': no comic ' + c.comic);
  assert.ok(existsSync(join(ROOT, 'comics', c.comic ?? 'analytics-stack', 'social.png')), c.slug + ': no social.png for the share card');
  assert.ok(existsSync(join(ROOT, 'cheatsheets', c.slug, 'sheet.png')), c.slug + ': no cheat sheet');
  assert.ok(existsSync(join(ROOT, 'courses/covers', c.slug + '.webp')), c.slug + ': no courses/covers image, see tools/README.md');
  seen.set(c.slug, c);
}
for (const s of webLessons) assert.ok(seen.get(s)?.status === 'live', s + ': web lessons need a live course');

const toRead = new Map(); // slug -> "20 lessons"
const others = new Map(); // slug -> the pages for one system
// null means "not known yet", which only an unpublished course may have
function count(c) {
  const dir = join(SOURCES, c.repo);
  const file = join(dir, 'curriculum.yaml');
  const live = c.status === 'live';
  if (!existsSync(file)) {
    assert.ok(!live, 'missing ' + file);
    return null;
  }
  const { stages } = parse(readFileSync(file, 'utf8'));
  const items = stages.flatMap(s => s.items ?? []);
  const quizzes = [...new Set(items.map(i => i.quiz).filter(Boolean))];
  const missing = quizzes.filter(q => !existsSync(join(dir, q)));
  assert.ok(!live || !missing.length, `${c.repo}: missing ${missing.join(', ')}`);
  const questions = missing.length || !quizzes.length ? null
    : quizzes.reduce((n, q) => n + parse(readFileSync(join(dir, q), 'utf8')).questions.length, 0);
  const counts = tally(stages);
  if (!webLessons.includes(c.slug)) delete counts.pages; // nothing to read here, so no "3 of 53 pages read" to agree with
  toRead.set(c.slug, countsLine(counts, { lessons: 'lesson' }));
  others.set(c.slug, onlyFor(stages));
  return { ...counts, questions };
}

const data = courses.map(c => ({
  ...c,
  ...(c.public && c.status === 'live' && { url: GITHUB + c.repo }),
  ...(webLessons.includes(c.slug) && { webLessons: c.slug + '/' }),
  counts: count(c),
}));

const access = c => c.status !== 'live' ? 'coming soon' : c.public ? 'open repo' : c.webLessons ? 'private repo' : 'lessons in the repo';
const name = c => `${data.indexOf(c) + 1}. ${esc(c.title)}`;
// the title link covers the whole card, so the cover needs no link or alt text of its own. site.js fills .seen and hides .first
const card = c => `    <li class="${c === feature ? 'feature ' : ''}card lift" id="${c.slug}">
      <div class="cover"><img src="covers/${c.slug}.webp" width="480" height="640"${data.indexOf(c) > 3 ? ' loading="lazy"' : ''} alt="">${c === data[0] ? '<span class="first">start here</span>' : ''}</div>
      <div class="about">
        <h3><a class="stretched" href="${c.slug}/">${name(c)}</a></h3>
        <p class="what">${esc(c.description)}</p>
        <p class="meta">${c.status === 'live' ? '' : 'planned: '}${countsLine(c.counts ?? {}, { lessons: 'lesson' })}<span> · ${countsLine(c.counts ?? {}, { exercises: 'exercise' })}</span></p>
        ${c.webLessons ? `<p class="meta seen" data-of="${toRead.get(c.slug)}"${others.get(c.slug)} hidden></p>` : ''}
        <span class="badge">${access(c)}</span>
      </div>
    </li>`;
// 4, 2 or 1 cards in a row, so a list that leaves one over shows its last course as a full-width card
const feature = data.length % 4 === 1 ? data.at(-1) : null;
assert.equal((data.length - (feature ? 1 : 0)) % 4, 0, 'a row of the grid would not be full');
const before = c => c.prerequisites.map(p => esc(seen.get(p).title)).join(', ');

const live = data.filter(c => c.status === 'live').length;
const description = `The learning path for data work: ${data.length} hands-on courses that run in your terminal, ${live} of them ready now. Read the lessons, comics and cheat sheets here.`;

mkdirSync(join(ROOT, 'courses'), { recursive: true });
writeFileSync(join(ROOT, 'courses/courses.json'), JSON.stringify({ courses: data }, null, 2) + '\n');
writeFileSync(join(ROOT, 'courses/index.html'), `<!doctype html>
<!-- generated by tools/build-catalogue.mjs: do not edit by hand -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${head('../', 'courses/')}
<title>Courses | Learn Data</title>
${share('Courses', description, 'courses/')}
<style>
.intro { display:grid; grid-template-columns:minmax(0,1fr) 330px; grid-template-rows:auto 1fr; gap:0 48px; align-items:start; }
.intro .lede { margin-bottom:16px; }
.intro .btn { margin:0 20px 8px 0; }
.intro .btn-quiet { margin-left:-8px; }
.zoom { grid-area:1 / 2 / 3; justify-self:end; font-family:var(--hand); text-align:center; }
.zoom img { display:block; width:100%; height:auto; margin-bottom:8px; border:2px solid var(--ink); border-radius:var(--soft); background:var(--bg); box-shadow:var(--paper-up); rotate:1.5deg; }
.intro summary { font-family:var(--hand); font-size:1.25rem; }
.intro details { border-top:2px solid var(--line); }
.intro details:last-of-type { border-bottom:2px solid var(--line); }
.order { margin:0 0 12px; padding-left:2em; font-size:.95rem; }
pre { white-space:pre-wrap; overflow-wrap:anywhere; border:2px solid var(--ink); border-radius:var(--soft); padding:8px 12px; font-size:.85rem; margin:6px 0; }
.key { max-width:none; margin:0; color:var(--grey); font-size:.95rem; }
.key b { color:var(--ink); font-family:var(--hand); font-weight:400; font-size:1.05rem; }
.grid { list-style:none; padding:0; margin:20px 0 0; display:grid; gap:20px; grid-template-columns:repeat(4,1fr); }
/* 4 columns or 1: each divides the 16 cards above the full-width one, so no row ends with a lone card */
/* li.card: the mentor box under the list is a .card too */
li.card { display:flex; flex-direction:column; margin:0; padding:12px 14px 14px; }
li.card:target { border-color:var(--violet); }
.cover { position:relative; flex:none; }
.cover img { display:block; width:100%; height:auto; border:2px solid var(--ink); border-radius:var(--soft); }
.first { position:absolute; left:-8px; top:-6px; padding:0 10px; background:linear-gradient(var(--hi),var(--hi)), var(--bg); border:2px solid var(--ink); border-radius:var(--soft); font-family:var(--hand); white-space:nowrap; }
.about { flex:1; display:flex; flex-direction:column; align-items:flex-start; min-width:0; }
li.card h3 { font-size:1.5rem; line-height:1.2; margin:10px 0 0; }
li.card h3 a { text-decoration:none; }
li.card p { margin:6px 0 0; font-size:.95rem; }
li.card .seen { margin-top:0; color:var(--violet); }
.badge { margin-top:auto; font-family:var(--hand); border:2px solid var(--line); border-radius:var(--soft); padding:0 8px; font-size:.95rem; }
li.feature { grid-column:1 / -1; flex-direction:row; align-items:center; gap:24px; }
li.feature .cover { width:200px; }
li.feature h3 { font-size:2rem; margin-top:0; }
li.feature .badge { margin-top:10px; }
@media (max-width:760px) {
  .intro { display:block; }
  .intro .lede { margin-bottom:12px; }
  /* the first three courses of the map: at this width the whole picture would push the list off the screen */
  .zoom { display:block; justify-self:start; max-width:420px; margin:4px 0 12px; border:2px solid var(--ink); border-radius:var(--soft); overflow:hidden; }
  .zoom img { margin:0; border:0; border-radius:0; box-shadow:none; rotate:none; aspect-ratio:2.92 / 1; object-fit:cover; object-position:top; }
}
@media (max-width:560px) { .key { font-size:.85rem; line-height:1.45; } }
@media (max-width:900px) { /* rows, not large covers */
  .key { margin-top:16px; }
  .grid { grid-template-columns:1fr; gap:6px; }
  li.card, li.feature { flex-direction:row; align-items:center; gap:12px; padding:6px 12px 6px 8px; }
  .cover, li.feature .cover { width:96px; }
  .cover img { aspect-ratio:1; object-fit:cover; object-position:top; }
  li.card h3, li.feature h3 { font-size:1.25rem; margin:0; }
  li.card p { margin-top:2px; font-size:.85rem; line-height:1.35; }
  li.card .what { display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:2; overflow:hidden; }
  /* the last line: the lessons, or how many were read, and the badge */
  .about { flex-flow:row wrap; align-items:center; gap:0 10px; }
  li.card h3, li.card .what { flex:1 0 100%; max-width:none; }
  li.card .meta span, li.card .meta:has(+ .seen:not([hidden])) { display:none; }
  li.card .meta { margin-top:4px; }
  .badge, li.feature .badge { margin-top:4px; font-size:.85rem; line-height:1.35; }
  .first { left:-4px; top:-4px; padding:0 6px; font-size:.85rem; }
}
</style>
</head>
<body>
${nav('../', 'courses/')}
<main class="wide">
  <div class="intro">
  <div>
  <h1><span class="hi">Courses</span></h1>
  <p class="lede">${data.length} hands-on courses that run in your terminal, numbered in the order to take them.</p>
  <a class="btn hand start" href="${data[0].slug}/">start with ${name(data[0])}&nbsp;&rarr;</a>
  <a class="btn-quiet" href="../comics/analytics-stack/">new to data? read this comic first</a>
  </div>
  <a class="zoom" href="../assets/drawings/course-map.webp"><img src="../assets/drawings/course-map.webp" width="1500" height="2000" alt="Map of the ${data.length} courses: which course to do before which. The list under it says the same in words."><span>see the whole map</span></a>
  <div>
  <details>
    <summary>What each course needs first</summary>
    <ol class="order">
${data.map(c => `      <li><strong>${esc(c.title)}</strong>: ${before(c) || 'nothing, start here'}</li>`).join('\n')}
    </ol>
  </details>
  <details class="setup">
    <summary>Before you start: install git and uv</summary>
    <p><strong>Mac:</strong> open Terminal and install git:</p>
    <pre><code>xcode-select --install</code></pre>
    <p><strong>Windows:</strong> open PowerShell as administrator, run the line below and restart. Then do everything else in Ubuntu.</p>
    <pre><code>wsl --install</code></pre>
    <p>In Ubuntu, install git and curl:</p>
    <pre><code>sudo apt update &amp;&amp; sudo apt install -y git curl</code></pre>
    <p><strong>Both:</strong> install uv, then close the window and open it again.</p>
    <pre><code>curl -LsSf https://astral.sh/uv/install.sh | sh</code></pre>
  </details>

  </div>
  </div>

  <section class="band">
  <p class="key" id="private"><b>open repo</b>: read here, and clone it for the exercises. <b>private repo</b>: read here, <a class="hit" href="${ASK}">ask Mark</a> for the exercises. <b>lessons in the repo</b>: ask Mark for both.</p>
  <h2 class="sr">All courses, in order</h2>
  <ul class="grid" id="free">
${data.map(card).join('\n')}
  </ul>
  </section>

${mentorCall}

  <footer>
    <p>By <a href="https://github.com/MarkPhamm">Mark Pham</a>. Text is <a href="https://github.com/marks-mentorships/learn-data/blob/main/docs/CONTENT-LICENSE.md">CC BY 4.0</a>.</p>
  </footer>
</main>
${footer()}
</body>
</html>
`);
for (const s of webLessons) if (!existsSync(join(ROOT, 'courses', s, 'index.html'))) console.warn(`warning: courses/${s}/ is linked but not built yet`);

// sync-lessons.mjs owns the page of a course with web lessons; the other courses get this one
for (const c of data.filter(c => !webLessons.includes(c.slug))) {
  mkdirSync(join(ROOT, 'courses', c.slug), { recursive: true });
  writeFileSync(join(ROOT, 'courses', c.slug, 'index.html'), `<!doctype html>
<!-- generated by tools/build-catalogue.mjs: do not edit by hand -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(c.title)} | Learn Data</title>
${share(esc(c.title), esc(c.description), `courses/${c.slug}/`, c.comic)}
${head('../../', `courses/${c.slug}/`)}
<link rel="stylesheet" href="../lessons.css">
</head>
<body>
${nav('../../', 'courses/')}
<main>
  <nav class="crumbs" aria-label="Breadcrumb"><a class="hit" href="../index.html">&larr; Courses</a></nav>
${hero(c, c.counts ?? {})}  <p>${c.status === 'live' ? 'The lessons of this course are not on this site: they come with the repo.' : 'Not published yet.'}</p>
${c.status === 'live' ? blocks(c) : ''}
${mentorCall}
</main>
${footer()}
</body>
</html>
`);
}
home();
console.log(`courses/index.html, courses/courses.json and the home page written from ${SOURCES}`);
for (const c of data) console.log(c.slug.padEnd(14), JSON.stringify(c.counts));

// The home page, edited by hand: its <!-- courses --> block (the first 3 on the path) and every <!-- count:… --> number.
function home() {
  const file = join(ROOT, 'index.html');
  const n = {
    comics: readdirSync(join(ROOT, 'comics')).filter(slug => existsSync(join(ROOT, 'comics', slug, 'index.html'))).length,
    courses: data.length,
    sheets: data.filter(c => existsSync(join(ROOT, 'cheatsheets', c.slug, 'sheet.png'))).length,
  };
  const onHome = data.slice(0, 3);
  // site.js reads the pages for one system from these cards, so that "continue" does not name one for the other system
  assert.ok(data.every(c => onHome.includes(c) || !others.get(c.slug)), 'a course with pages for one system is not on the home page');
  // the rest of the path, as a row of small links: every one must have its page
  const rest = data.slice(3);
  assert.ok(rest.every(c => existsSync(join(ROOT, 'courses', c.slug, 'index.html'))), 'a course on the home page has no page');
  const block = `<!-- courses -->
<section class="courses band">
  <h2>Take a course</h2>
  <p>The learning path: what to take, in what order. It starts with these three.</p>
  <ol class="path arrows" data-reveal-group>
${onHome.map((c, i) => `    <li class="sheet lift"${others.get(c.slug) ?? ''}>${i ? '' : '<span class="tag">start here</span>'}
      <h3><span class="n">${i + 1}</span><a class="stretched" href="courses/${c.slug}/">${esc(c.title)}</a></h3>
      <p>${esc(c.description)}</p>
      <code>$ uv run ${esc(c.command)}</code>
      <p class="meta">${countsLine(c.counts ?? {}, { stages: 'stage', lessons: 'lesson', exercises: 'exercise' })}</p>
    </li>`).join('\n')}
  </ol>
  <p class="then">then, in this order</p>
  <ol class="chips rest" start="4">
${rest.map((c, i) => `    <li><a href="courses/${c.slug}/"><span class="n">${i + 4}</span>${esc(c.title)}</a></li>`).join('\n')}
  </ol>
  <p class="more"><a class="btn hand" href="courses/">see the learning path: all ${n.courses}</a></p>
</section>
<!-- /courses -->`;
  const html = readFileSync(file, 'utf8');
  const marked = /<!-- courses -->[\s\S]*?<!-- \/courses -->/g;
  assert.equal(html.match(marked)?.length, 1, 'index.html: the <!-- courses --> block must be there once');
  writeFileSync(file, html.replace(marked, () => block).replace(/<!-- count:(\w+) -->\d*<!-- \/count -->/g, (mark, key) => {
    assert.ok(n[key], 'index.html: no number for ' + mark);
    return `<!-- count:${key} -->${n[key]}<!-- /count -->`;
  }));
}
