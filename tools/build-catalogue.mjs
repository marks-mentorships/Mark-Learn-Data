// Build courses/courses.json and courses/index.html from tools/courses.config.json
// and each course's curriculum.yaml in a sibling checkout.
// Usage: node tools/build-catalogue.mjs [folder that holds the course repos, default ..]
// Counts are only as fresh as those checkouts: pull them first.
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';
import { css, nav } from './nav.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SOURCES = resolve(process.argv[2] ?? join(ROOT, '..'));
const SITE = 'https://marks-mentorships.github.io/learn-data/';
const GITHUB = 'https://github.com/marks-mentorships/';
const INSTALL = 'uvx --from git+' + GITHUB + 'learn_engine@v0.1.0 learn install ';

const { courses, webLessons } = JSON.parse(readFileSync(join(ROOT, 'tools/courses.config.json'), 'utf8'));
const seen = new Map();
for (const c of courses) {
  assert.ok(['live', 'coming soon'].includes(c.status), c.slug + ': bad status');
  for (const p of c.prerequisites) assert.ok(seen.has(p), `${c.slug}: prerequisite ${p} is not earlier in the path`);
  if (c.comic) assert.ok(existsSync(join(ROOT, 'comics', c.comic, 'index.html')), c.slug + ': no comic ' + c.comic);
  seen.set(c.slug, c);
}
for (const s of webLessons) assert.ok(seen.get(s)?.public && seen.get(s).status === 'live', s + ': web lessons need a live public course');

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

const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);
const status = c => c.status !== 'live' ? 'coming soon' : c.public ? 'live' : 'private: ask Mark for access';
const num = (n, word, one = word) => {
  const list = [n].flat();
  const text = list.length > 1 ? `${list[0]} (Mac) or ${list[1]} (Windows)` : list[0];
  return `${text} ${list.length === 1 && list[0] === 1 ? one : word}`;
};
const counts = ({ counts: n, status: s }) => !n ? '' : `    <p class="meta">${s === 'live' ? '' : 'planned: '}${[
  num(n.stages, 'stages', 'stage'), num(n.lessons, 'lessons', 'lesson'), num(n.exercises, 'exercises', 'exercise'),
  ...(n.questions === null ? [] : [num(n.questions, 'quiz questions', 'quiz question')]),
].join(' · ')}</p>\n`;

function start(c) {
  if (c.status !== 'live') return '    <p>Not published yet.</p>\n';
  const note = c.startNote ? `    <p>${esc(c.startNote)}</p>\n` : '';
  const run = (c.start ?? ['uv sync', 'uv run ' + c.command]).map(esc).join('\n');
  if (!c.public) return `    <h3>Start</h3>
    <p><strong>Ask Mark for access.</strong> Then clone the repo, and in its folder run:</p>
${note}    <pre><code>${run}</code></pre>
`;
  return `    <h3>Start</h3>
${note}    <pre><code>${esc(INSTALL + c.repo)}
cd ${esc(c.repo)}
uv run ${esc(c.command)}</code></pre>
    <p>Or clone it yourself:</p>
    <pre><code>git clone ${esc(c.url)}.git
cd ${esc(c.repo)}
${run}</code></pre>
`;
}

const steps = data.map(c => `    <li${c.status === 'live' ? '' : ' class="soon"'}><a href="#${c.slug}">${esc(c.title)}</a> <span>${status(c)}</span></li>`).join('\n');

const cards = data.map((c, i) => {
  const links = [
    c.comic && `<a href="../comics/${c.comic}/">read the comic<span class="sr">: ${esc(c.title)}</span></a>`,
    c.webLessons && `<a href="${c.webLessons}">web lessons<span class="sr">: ${esc(c.title)}</span></a>`,
    c.url && `<a href="${c.url}">code on GitHub<span class="sr">: ${esc(c.title)}</span></a>`,
  ].filter(Boolean);
  const before = c.prerequisites.map(p => `<a href="#${p}">${esc(seen.get(p).title)}</a>`).join(', ');
  return `  <article class="card${c.status === 'live' ? '' : ' soon'}" id="${c.slug}">
    <h2>${i + 1}. ${esc(c.title)}</h2>
    <p class="tag">${status(c)}</p>
    <p>${esc(c.description)}</p>
${counts(c)}    <p><strong>Before this:</strong> ${before || 'nothing, start here'}</p>
    <h3>What you need</h3>
    <ul>
${c.needs.map(n => `      <li>${esc(n)}</li>`).join('\n')}
    </ul>
${start(c)}${links.length ? `    <p class="links">${links.join(' · ')}</p>\n` : ''}  </article>`;
}).join('\n\n');

const live = data.filter(c => c.status === 'live').length;
const description = `The learning path for data work: ${data.length} hands-on courses that run in your terminal, ${live} of them ready now.`;

// same base style as the home page, so the two cannot drift apart
const style = readFileSync(join(ROOT, 'index.html'), 'utf8').match(/<style>\n([\s\S]*?)<\/style>/)[1];
mkdirSync(join(ROOT, 'courses'), { recursive: true });
writeFileSync(join(ROOT, 'courses/courses.json'), JSON.stringify({ courses: data }, null, 2) + '\n');
writeFileSync(join(ROOT, 'courses/index.html'), `<!doctype html>
<!-- generated by tools/build-catalogue.mjs: do not edit by hand -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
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
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Architects+Daughter&display=swap" rel="stylesheet">
<style>
${style}h3, .path, .tag, .links { font-family:var(--hand); }
h3 { font-size:1.35rem; font-weight:400; margin:16px 0 4px; }
.path { list-style:none; counter-reset:step; padding:0; margin:0 0 56px; }
.path li { counter-increment:step; position:relative; border:2px solid var(--ink); border-radius:var(--sketch); padding:8px 18px; margin:0 0 26px; font-size:1.25rem; }
.path li::before { content:counter(step) '. '; }
.path li:not(:last-child)::after { content:'↓' / ''; position:absolute; left:28px; top:100%; line-height:24px; }
.path span { display:block; font-size:.95rem; color:var(--grey); }
.setup { margin:0 0 40px; }
.setup p { margin:8px 0 0; }
.soon { border-style:dashed !important; }
.card { scroll-margin-top:16px; }
.card:target { border-color:var(--violet); }
.tag { display:inline-block; border:2px solid var(--ink); border-radius:6px 14px 8px 12px; padding:0 10px; margin:4px 0; }
.card ul { margin:4px 0; padding-left:20px; }
pre { white-space:pre-wrap; overflow-wrap:anywhere; border:2px solid var(--ink); border-radius:6px 14px 8px 12px; padding:8px 12px; font-size:.85rem; margin:6px 0; }
.links { font-size:1.15rem; }
.sr { position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); white-space:nowrap; }
@media (max-width:560px) { h1 { font-size:2.4rem; } h2 { font-size:1.6rem; } .card { padding:12px 14px; } }
</style>
${css('../')}
</head>
<body>
${nav('../', 'courses/')}
<main>
  <h1><span class="hi">Courses</span></h1>
  <p class="lede">${description} Follow them in this order, or jump to the one you need. New to data? Read <a href="../comics/analytics-stack/">the analytics stack comic</a> first.</p>

  <section class="setup">
    <h2>Before your first course</h2>
    <p><strong>Mac:</strong> open Terminal and install git:</p>
    <pre><code>xcode-select --install</code></pre>
    <p><strong>Windows:</strong> open PowerShell as administrator, run the line below and restart. Then do everything else in Ubuntu.</p>
    <pre><code>wsl --install</code></pre>
    <p>In Ubuntu, install git and curl:</p>
    <pre><code>sudo apt update &amp;&amp; sudo apt install -y git curl</code></pre>
    <p><strong>Both:</strong> install uv, then close the window and open it again.</p>
    <pre><code>curl -LsSf https://astral.sh/uv/install.sh | sh</code></pre>
  </section>

  <ol class="path">
${steps}
  </ol>

${cards}

  <footer>
    <p>By <a href="https://github.com/MarkPhamm">Mark Pham</a>. Text is <a href="https://github.com/marks-mentorships/learn-data/blob/main/docs/CONTENT-LICENSE.md">CC BY 4.0</a>.</p>
  </footer>
</main>
</body>
</html>
`);
for (const s of webLessons) if (!existsSync(join(ROOT, 'courses', s, 'index.html'))) console.warn(`warning: courses/${s}/ is linked but not built yet`);
console.log(`courses/index.html and courses/courses.json written from ${SOURCES}`);
for (const c of data) console.log(c.slug.padEnd(14), JSON.stringify(c.counts));
