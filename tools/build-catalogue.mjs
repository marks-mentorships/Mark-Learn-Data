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
import { ASK, GITHUB, blocks, courses, esc, webLessons } from './course-blocks.mjs';
import { footer, head, mentorCall, nav } from './nav.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SOURCES = resolve(process.argv[2] ?? join(ROOT, '..'));
const SITE = 'https://marklearndata.com/';
const seen = new Map();
for (const c of courses) {
  assert.ok(['live', 'coming soon'].includes(c.status), c.slug + ': bad status');
  for (const p of c.prerequisites) assert.ok(seen.has(p), `${c.slug}: prerequisite ${p} is not earlier in the path`);
  if (c.comic) assert.ok(existsSync(join(ROOT, 'comics', c.comic, 'index.html')), c.slug + ': no comic ' + c.comic);
  assert.ok(existsSync(join(ROOT, 'courses/covers', c.slug + '.webp')), c.slug + ': no courses/covers image, see tools/README.md');
  seen.set(c.slug, c);
}
for (const s of webLessons) assert.ok(seen.get(s)?.status === 'live', s + ': web lessons need a live course');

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
  // the course hides items meant for the other system, so count what one learner sees
  const perPlatform = type => [...new Set(['mac', 'wsl'].map(p => items.filter(i => i.type === type && (!i.platform || i.platform === p)).length))];
  const quizzes = [...new Set(items.map(i => i.quiz).filter(Boolean))];
  const missing = quizzes.filter(q => !existsSync(join(dir, q)));
  assert.ok(!live || !missing.length, `${c.repo}: missing ${missing.join(', ')}`);
  const questions = missing.length || !quizzes.length ? null
    : quizzes.reduce((n, q) => n + parse(readFileSync(join(dir, q), 'utf8')).questions.length, 0);
  // [n] or [mac, wsl]
  return { stages: stages.length, lessons: perPlatform('lesson'), exercises: perPlatform('exercise'), questions };
}

const data = courses.map(c => ({
  ...c,
  ...(c.public && c.status === 'live' && { url: GITHUB + c.repo }),
  ...(webLessons.includes(c.slug) && { webLessons: c.slug + '/' }),
  counts: count(c),
}));

const num = (n, word, one = word) => {
  const list = [n].flat();
  const text = list.length > 1 ? `${list[0]} (Mac) or ${list[1]} (Windows)` : list[0];
  return `${text} ${list.length === 1 && list[0] === 1 ? one : word}`;
};
const counts = ({ counts: n, status: s }, quiz) => !n ? '' : `    <p class="meta">${s === 'live' ? '' : 'planned: '}${[
  num(n.stages, 'stages', 'stage'), num(n.lessons, 'lessons', 'lesson'), num(n.exercises, 'exercises', 'exercise'),
  ...(!quiz || n.questions === null ? [] : [num(n.questions, 'quiz questions', 'quiz question')]),
].join(' · ')}</p>\n`;

const cheat = c => existsSync(join(ROOT, 'cheatsheets', c.slug, 'sheet.png'));
// the title link covers the whole card (.card h3 a::after), so the cover needs no link or alt text of its own
const card = (c, tag = 'li') => {
  const links = [
    c.comic && `<a href="../comics/${c.comic}/">comic<span class="sr">: ${esc(c.title)}</span></a>`,
    cheat(c) && `<a href="../cheatsheets/#${c.slug}">cheat sheet<span class="sr">: ${esc(c.title)}</span></a>`,
    c.url && `<a href="${c.url}">GitHub<span class="sr">: ${esc(c.title)}</span></a>`,
    c.status === 'live' && !c.public && `<a href="${ASK}">ask Mark for the repo<span class="sr">: ${esc(c.title)}</span></a>`,
  ].filter(Boolean);
  const badge = c.status !== 'live' ? 'coming soon' : c.public ? '' : 'private repo';
  return `    <${tag} class="card${c.status === 'live' ? '' : ' soon'}" id="${c.slug}">
      <div class="cover"><img src="covers/${c.slug}.webp" width="480" height="640" loading="lazy" alt="">${badge && `<span class="badge">${badge}</span>`}</div>
      <div>
      <h3><a href="${c.slug}/">${data.indexOf(c) + 1}. ${esc(c.title)}</a></h3>
      <p>${esc(c.description)}</p>
  ${counts(c)}  ${links.length ? `    <p class="links">${links.join(' · ')}</p>\n` : ''}      </div>
    </${tag}>`;
};
const open = data.filter(c => c.public);
const locked = data.filter(c => !c.public);
// 4 or 2 cards in a row, so a group that leaves one over shows its last course as a full-width card
const feature = locked.length % 4 === 1 ? locked.pop() : null;
for (const g of [open, locked]) assert.equal(g.length % 4, 0, 'a row of the grid would not be full: ' + g.map(c => c.slug));
const grid = list => `  <ul class="grid">\n${list.map(c => card(c)).join('\n')}\n  </ul>`;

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
<meta name="description" content="${description}">
<meta property="og:title" content="Courses | Learn Data">
<meta property="og:description" content="${description}">
<meta property="og:type" content="website">
<meta property="og:url" content="${SITE}courses/">
<meta property="og:image" content="${SITE}comics/analytics-stack/social.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Cover of the comic The analytics stack, drawn.">
<meta name="twitter:card" content="summary_large_image">
<style>
main { max-width:1100px; }
h2 { font-size:1.9rem; margin:40px 0 4px; }
.grid { list-style:none; padding:0; margin:16px 0 0; display:grid; gap:20px; grid-template-columns:repeat(4,1fr); }
/* 4 or 2 columns only: both divide the 8 cards of a group, so no row ends with a lone card */
@media (max-width:900px) { .grid { grid-template-columns:repeat(2,1fr); gap:14px; } }
.card { position:relative; margin:0; padding:12px 14px 14px; transition:transform var(--dur-fast) var(--ease-out); }
@media (hover:hover) and (prefers-reduced-motion:no-preference) { .card:hover { transform:translateY(-3px) rotate(-.4deg); } }
.card:target, .card:focus-within { border-color:var(--violet); }
.soon { border-style:dashed; }
.cover { position:relative; }
.cover img { display:block; width:100%; height:auto; border:2px solid var(--ink); border-radius:var(--soft); }
.badge, .card h3, .links { font-family:var(--hand); }
.badge { position:absolute; left:8px; bottom:8px; background:#fff; border:2px solid var(--ink); border-radius:var(--soft); padding:0 8px; }
.card h3 { font-size:1.5rem; line-height:1.2; margin:10px 0 4px; }
.card h3 a { text-decoration:none; }
.card h3 a::after { content:''; position:absolute; inset:0; }
.card p { margin:6px 0; font-size:.95rem; }
.links { font-size:1.05rem; }
.links a { position:relative; }
.feature { display:grid; grid-template-columns:minmax(120px,240px) 1fr; gap:20px; align-items:center; margin:20px 0 0; }
.feature h3 { font-size:2rem; margin-top:0; }
.setup { margin:0 0 8px; }
.setup summary { font-family:var(--hand); font-size:1.25rem; cursor:pointer; }
pre { white-space:pre-wrap; overflow-wrap:anywhere; border:2px solid var(--ink); border-radius:var(--soft); padding:8px 12px; font-size:.85rem; margin:6px 0; }
@media (max-width:560px) { .card { padding:8px 10px 10px; } .card h3 { font-size:1.25rem; } .feature { grid-template-columns:1fr 1fr; gap:12px; } .feature h3 { font-size:1.5rem; } }
</style>
</head>
<body>
${nav('../', 'courses/')}
<main>
  <h1><span class="hi">Courses</span></h1>
  <p class="lede">${data.length} hands-on courses that run in your terminal, numbered in the order to take them. Every course has a comic and a cheat sheet, and most have their lessons here to read. New to data? Read <a href="../comics/analytics-stack/">the analytics stack comic</a> first.</p>

  <details class="setup">
    <summary>Before your first course: install git and uv</summary>
    <p><strong>Mac:</strong> open Terminal and install git:</p>
    <pre><code>xcode-select --install</code></pre>
    <p><strong>Windows:</strong> open PowerShell as administrator, run the line below and restart. Then do everything else in Ubuntu.</p>
    <pre><code>wsl --install</code></pre>
    <p>In Ubuntu, install git and curl:</p>
    <pre><code>sudo apt update &amp;&amp; sudo apt install -y git curl</code></pre>
    <p><strong>Both:</strong> install uv, then close the window and open it again.</p>
    <pre><code>curl -LsSf https://astral.sh/uv/install.sh | sh</code></pre>
  </details>

  <h2 id="free">Free: clone it and learn end to end</h2>
  <p class="lede">${open.length} courses with an open repo: lessons, exercises and the checker that marks them.</p>
${grid(open)}

  <h2 id="private">Private repo: read here, ask Mark for access</h2>
  <p class="lede">${locked.length + (feature ? 1 : 0)} courses you can read on this site. The exercises and their checker are in a private repo.</p>
${grid(locked)}
${feature ? card(feature, 'article').replace('class="card', 'class="card feature') : ''}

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
  const links = [c.comic && `<a href="../../comics/${c.comic}/">read the comic</a>`, cheat(c) && `<a href="../../cheatsheets/#${c.slug}">cheat sheet</a>`].filter(Boolean);
  mkdirSync(join(ROOT, 'courses', c.slug), { recursive: true });
  writeFileSync(join(ROOT, 'courses', c.slug, 'index.html'), `<!doctype html>
<!-- generated by tools/build-catalogue.mjs: do not edit by hand -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(c.title)} | Learn Data</title>
<meta name="description" content="${esc(c.description)}">
${head('../../', `courses/${c.slug}/`)}
<link rel="stylesheet" href="../lessons.css">
</head>
<body>
${nav('../../', 'courses/')}
<main>
  <nav class="crumbs" aria-label="Breadcrumb"><a class="hit" href="../index.html">&larr; Courses</a></nav>
  <h1><span class="hi">${esc(c.title)}</span></h1>
  <p class="lede">${esc(c.description)}</p>
${counts(c, true)}  <p>${c.status === 'live' ? 'The lessons of this course are not on this site: they come with the repo.' : 'Not published yet.'}${links.length ? ' Here you can ' + links.join(' and get the ') + '.' : ''}</p>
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
    sheets: data.filter(cheat).length,
  };
  const block = `<!-- courses -->
<section class="courses">
  <h2>Take a course</h2>
  <p class="meta">The learning path: what to take, in what order. It starts with these three.</p>
  <ul data-reveal-group>
${data.slice(0, 3).map((c, i) => `    <li class="card lift">
      <h3><a class="stretched" href="courses/${c.slug}/">${i + 1}. ${esc(c.title)}</a></h3>
      <p>${esc(c.description)}</p>
  ${counts(c)}    </li>`).join('\n')}
  </ul>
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
