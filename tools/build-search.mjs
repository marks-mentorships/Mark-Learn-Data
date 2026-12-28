// Build search/index.json and search/index-more.json (lessons and comics, the big part) from the comics, decks, videos page, glossary page, cheat sheet pages, web lessons and course catalogue.
// Usage: node tools/build-search.mjs   (after build-glossary, build-catalogue, build-videos, build-cheatsheets-index and sync-lessons)
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { gzipSync } from 'node:zlib';
import { PRIVATE } from './course-blocks.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (...p) => readFileSync(join(ROOT, ...p), 'utf8');
const dirs = p => readdirSync(join(ROOT, p), { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name).sort();
const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', larr: '←', rarr: '→', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', mdash: '—', ndash: '–', hellip: '…' };
const decode = html => html.replace(/<[^>]*>/g, '')
  .replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (all, e) => e[0] === '#' ? String.fromCodePoint(Number('0' + e.slice(1))) : ENTITIES[e] ?? all);
const text = html => decode(html).replace(/\s+/g, ' ').trim();
assert.equal(text('<h2>a &amp; <code>&gt;&#62;&#x3e;</code></h2>'), 'a & >>>');
// the search page's own code: how it splits text into words (words), which words it skips (filler), how it ranks (rank)
const search = {};
vm.runInNewContext(read('search/search.js'), search);

const entries = [];

// comics: #pN follows the order of the <img> list in each comic page, as comics/reader.js does
const series = [...read('comics/reader.js').matchAll(/^    \['([\w-]+)', '([^']+)'\],$/gm)];
assert.deepEqual(series.map(m => m[1]).sort(), dirs('comics'), 'SERIES and CONCEPTS in comics/reader.js must list every comic');
for (const [, slug, title] of series) {
  const html = read('comics', slug, 'index.html');
  const images = [...html.matchAll(/<img[^>]*\ssrc="images\/([^"]+)\.png"/g)].map(m => m[1]);
  assert.equal(images.length, html.includes(' data-course="') ? 12 : 48, slug + ': comics/reader.js names 48 pages for a long comic and 12 for a short one');
  images.forEach((name, i) => {
    const gets = read('comics', slug, 'src', name + '.js').match(/^\/\/ Reader gets:\s*(.+)$/m)?.[1];
    assert.ok(gets, `${slug}/${name}: no "Reader gets" line`);
    entries.push({ t: 'comic', n: `${title}, page ${i + 1}`, u: `comics/${slug}/#p${i + 1}`, s: gets.trim(), c: title });
  });
}

for (const slug of dirs('decks')) {
  const sandbox = { window: {} };
  vm.runInNewContext(read('decks', slug, 'slides.js'), sandbox);
  sandbox.window.SLIDES.forEach((s, i) =>
    entries.push({ t: 'slide', n: s.title, u: `decks/${slug}/#${i + 1}`, s: s.notes || s.alt, k: s.alt }));
}

const videos = [...read('videos/index.html').matchAll(/<div id="([\w-]+)">[\s\S]*?<h2>(?:<span class="hi">new<\/span> )?(.*?)<\/h2>\s*<p>(.*?)<\/p>/g)];
assert.equal(videos.length, read('videos/index.html').split('data-video=').length - 1, 'a video is not in the shape this script reads');
for (const [, slug, title, about] of videos) {
  entries.push({ t: 'video', n: text(title), u: 'videos/#' + slug, s: text(about.replace(/ <a .*/, '')) });
}

for (const [, id, term, defs] of read('glossary/index.html').matchAll(/<div class="term" id="([^"]+)">\s*<dt><a [^>]*>(.*?)<\/a><\/dt>([\s\S]*?)<\/div>/g)) {
  const s = [...defs.matchAll(/<dd>([\s\S]*?) <span class="from">/g)].map(m => text(m[1])).join(' ');
  entries.push({ t: 'term', n: text(term), u: 'glossary/#' + id, s });
}

const { courses } = JSON.parse(read('courses/courses.json'));
for (const c of courses) {
  entries.push({ t: 'course', n: c.title, u: 'courses/#' + c.slug, s: c.description + (c.status === 'live' ? '' : ' (coming soon)') });
}

// cheat sheets: each sheet's page, and every line on it
for (const c of courses) {
  const page = read('cheatsheets', c.slug, 'index.html');
  const lines = [...page.matchAll(/<div class="entry([^"]*)" id="(e\d+)"><dt><pre><code>([\s\S]*?)<\/code><\/pre><\/dt><dd>([\s\S]*?)<\/dd><\/div>/g)];
  assert.equal(lines.length, page.split('<dt>').length - 1, c.slug + ': a cheat sheet entry is not in the shape this script reads');
  assert.ok(lines.length, c.slug + ': no entries on the cheat sheet page');
  const boxes = [...page.matchAll(/<h2>\d+\. (.*?)<\/h2>/g)].map(m => text(m[1]));
  entries.push({ t: 'sheet', n: c.title + ' cheat sheet', u: `cheatsheets/${c.slug}/`, s: boxes.join(' · ') });
  // an entry with a box for each command ('apart' in its sheet.js): a dot between them, so they do not read as one
  for (const [, kind, id, code, note] of lines) {
    const n = text(code.replaceAll('</pre>', ' · '));
    // what the copy button gives, as on the sheet's page (cheatsheets/page.js): each box, its line breaks kept, its comments left out
    const p = kind.includes('keys') ? [] : code.split('</pre>').map(box => decode(box.replace(/^\s*(?=<pre>)/, '')).replace(/ {2,}#.*/g, ''));
    entries.push({ t: 'line', n, u: `cheatsheets/${c.slug}/#${id}`, s: text(note), c: c.title, ...(p.length === 1 && p[0] === n ? {} : { p }) });
  }
}

// Lessons, in learning order: when two lessons match as well, the one a learner meets first is listed first.
// The other course pages have no lessons.
const JUNK = /^(?=.*\d)[\da-f]{7,}$|^\d{5,}$/; // a commit hash, a long number
for (const { slug, title: course } of courses.filter(c => c.webLessons)) {
  const order = read('courses', slug, 'index.html'); // lists the lessons in course order
  const files = readdirSync(join(ROOT, 'courses', slug, 'lessons'), { recursive: true }).filter(f => f.endsWith('.html')).sort()
    .sort((a, b) => order.indexOf(`"lessons/${a}"`) - order.indexOf(`"lessons/${b}"`));
  for (const file of files) {
    const u = `courses/${slug}/lessons/${file}`;
    const article = read(u).match(/<article>([\s\S]*?)<\/article>/)?.[1];
    const title = article && text(article.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? basename(file, '.html'));
    assert.ok(title, u + ': no <article>');
    const headings = [...article.matchAll(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/g)].map(m => text(m[1]))
      .filter(h => h !== 'Do the exercises in your terminal'); // boilerplate on every page
    const s = headings.join(' · ');
    // The text of the lesson, kept small for a phone: each word once, in a to z order (it compresses better),
    // without the words the title and headings already have, filler words and junk. k: used three times or more.
    const uses = new Map(), shown = new Set(search.words(title + ' ' + s));
    for (const w of search.words(text(article.replace(/<[^>]*>/g, ' ')))) uses.set(w, (uses.get(w) ?? 0) + 1);
    const rest = [...uses.keys()].filter(w => !shown.has(w) && !search.filler(w) && !JUNK.test(w)).sort();
    entries.push({ t: 'lesson', n: title, u, s, k: rest.filter(w => uses.get(w) > 2).join(' '), b: rest.filter(w => uses.get(w) < 3).join(' '), c: course + ' course' });
  }
}

// The page ranks index.json as soon as it is here, and adds index-more.json when that arrives: LATER in search.js
const later = e => e.t === 'lesson' || e.t === 'comic';
const files = { 'index.json': entries.filter(e => !later(e)), 'index-more.json': entries.filter(later) };
for (const [file, part] of Object.entries(files)) {
  files[file] = '[\n' + part.map(e => JSON.stringify(e)).join(',\n') + '\n]\n';
  assert.doesNotMatch(files[file], /&(ldquo|rdquo|lsquo|rsquo|mdash|ndash|hellip|amp|nbsp|#\d+);/, 'undecoded entity in the index');
  assert.doesNotMatch(files[file], new RegExp('marks-mentorships/' + PRIVATE), 'private repo link in the index');
}
// the copy text: line breaks kept, a comment left out, a box each, nothing for keys to press
const copy = (sheet, start) => entries.find(e => e.t === 'line' && e.u.startsWith(`cheatsheets/${sheet}/`) && e.n.startsWith(start))?.p;
assert.deepEqual(copy('python', 'def stay_cost'), ['def stay_cost(price, nights, fee=150_000):\n    return price * nights + fee']);
assert.deepEqual(copy('streaming', 'p.poll(0)'), ['p.poll(0)', 'p.flush()']);
assert.ok(entries.some(e => e.p?.length === 0), 'keys: an entry of keys to press has nothing to copy');

// self-check of the ranking: on five made-up entries, then on the real index
const made = [
  { t: 'lesson', n: 'git revert: undo a commit safely', u: 'revert', s: 'Why revert is safe', k: 'history', b: 'hash' },
  { t: 'lesson', n: 'How to write a commit message', u: 'message', s: 'Subject line', k: 'amend', b: 'history revert undo' },
  { t: 'line', n: 'git revert HEAD', u: 'line', s: 'undo the last commit with a new commit', c: 'Git and GitHub' },
  { t: 'comic', n: 'Git and GitHub, page 18', u: 'comic', s: 'git revert undoes one old commit', c: 'Git and GitHub' },
  { t: 'term', n: 'CTE', u: 'cte', s: 'A named query inside a query.' },
];
const found = q => search.rank(made, q).map(e => e.u).join(' ');
assert.equal(found('undo commit'), 'revert message line comic');
assert.equal(found('how do i undo a commit'), found('undo commit'), 'filler words must not rule an entry out');
assert.equal(found('what is a cte'), 'cte');
assert.equal(found('how to'), 'message', 'a query of filler words only still searches');
assert.equal(found('how to commit 5'), 'message revert line comic', 'a title that has the filler words comes first');
assert.equal(search.rank([{ t: 'line', n: 'HAVING count(*) > 1', u: 'having', s: 'WHERE filters rows first' }], 'what is the difference between where and having').length, 1, 'words that only join a question are not required');
assert.equal(found('revert'), 'revert line comic message', 'a title, then a cheat sheet line or shown text, then the text of a lesson');
assert.equal(found('history'), 'revert message', 'a word a lesson uses often (k) beats one it uses once (b)');
assert.equal(found('hash'), 'revert');

const top = q => search.rank(entries, q).slice(0, 5);
for (const q of ['pipe', 'incremental', 'warehouse', 'rebase']) assert.ok(top(q).length, q + ': no results');
assert.ok(top('pipe').some(e => e.t === 'term' && e.n === 'Pipe'), 'pipe: glossary term not in the top 5');
assert.equal(search.rank(entries, 'rebase zzzz').length, 0, 'every query word must match');
assert.equal(search.rank(entries, ' -- ').length, 0);
// plain questions, a word that only the text of a lesson has, and the cheat sheets
assert.ok(top('how do i undo a commit')[0]?.u.startsWith('courses/git-github/lessons/'), 'undo a commit: a Git lesson must come first');
assert.ok(search.rank(entries, 'date_trunc').some(e => e.t === 'lesson'), 'date_trunc: no lesson found by its text');
assert.equal(top('sql cheat sheet')[0]?.u, 'cheatsheets/sql/');
// a comic is found by its title, also when that is one word that hundreds of lines have, or has a filler word
for (const [q, slug] of [['docker', 'docker'], ['batch vs streaming', 'batch-vs-streaming']]) {
  assert.ok(top(q).some(e => e.u === `comics/${slug}/#p1`), q + ': the comic of that name is not in the top 5');
}
assert.ok(top('what is a dag').some(e => e.u === 'videos/#what-is-a-dag'), 'what is a dag: its video is not in the top 5');
assert.equal(top('brew install tree')[0]?.n, 'brew install tree · sudo apt install tree');
assert.ok(search.rank(entries, 'coalesce').some(e => e.t === 'line' && e.c === 'SQL'), 'coalesce: the line of the SQL cheat sheet is not found');

assert.ok(top('where vs having').some(e => e.n === 'HAVING COUNT(*) >= 9'), 'where vs having: the HAVING line is not in the top 5');

const count = {};
for (const e of entries) count[e.t] = (count[e.t] ?? 0) + 1;
console.log(entries.length + ' entries', count);
// a phone downloads the gzipped size of index.json before the first result shows: watch it when you add text
for (const [file, json] of Object.entries(files)) {
  writeFileSync(join(ROOT, 'search', file), json);
  console.log(`search/${file}: ${Buffer.byteLength(json)} bytes, ${gzipSync(json).length} gzipped`);
}
