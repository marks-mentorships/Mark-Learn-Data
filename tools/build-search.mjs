// Build search/index.json from the comics, decks, glossary page, web lessons and course catalogue.
// Usage: node tools/build-search.mjs   (after build-glossary, build-catalogue and sync-lessons)
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { PRIVATE } from './course-blocks.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (...p) => readFileSync(join(ROOT, ...p), 'utf8');
const dirs = p => readdirSync(join(ROOT, p), { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name).sort();
const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', larr: '←', rarr: '→', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', mdash: '—', ndash: '–', hellip: '…' };
const text = html => html.replace(/<[^>]*>/g, '')
  .replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (all, e) => e[0] === '#' ? String.fromCodePoint(Number('0' + e.slice(1))) : ENTITIES[e] ?? all)
  .replace(/\s+/g, ' ').trim();
assert.equal(text('<h2>a &amp; <code>&gt;&#62;&#x3e;</code></h2>'), 'a & >>>');

const entries = [];

// comics: #pN follows the order of the <img> list in each comic page, as comics/reader.js does
const series = [...read('comics/reader.js').matchAll(/^    \['([\w-]+)', '([^']+)'\],$/gm)];
assert.deepEqual(series.map(m => m[1]).sort(), dirs('comics'), 'SERIES and CONCEPTS in comics/reader.js must list every comic');
for (const [, slug, title] of series) {
  const images = [...read('comics', slug, 'index.html').matchAll(/<img[^>]*\ssrc="images\/([^"]+)\.png"/g)].map(m => m[1]);
  assert.ok(images.length, slug + ': no pages');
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

for (const [, id, term, defs] of read('glossary/index.html').matchAll(/<div class="term" id="([^"]+)">\s*<dt><a [^>]*>(.*?)<\/a><\/dt>([\s\S]*?)<\/div>/g)) {
  const s = [...defs.matchAll(/<dd>([\s\S]*?) <span class="from">/g)].map(m => text(m[1])).join(' ');
  entries.push({ t: 'term', n: text(term), u: 'glossary/#' + id, s });
}

const { courses } = JSON.parse(read('courses/courses.json'));
for (const c of courses) {
  entries.push({ t: 'course', n: c.title, u: 'courses/#' + c.slug, s: c.description + (c.status === 'live' ? '' : ' (coming soon)') });
}

for (const { slug, title: course } of courses.filter(c => c.webLessons).sort((a, b) => a.slug < b.slug ? -1 : 1)) { // the other course pages have no lessons
  const files = readdirSync(join(ROOT, 'courses', slug, 'lessons'), { recursive: true }).filter(f => f.endsWith('.html')).sort();
  for (const file of files) {
    const u = `courses/${slug}/lessons/${file}`;
    const article = read(u).match(/<article>([\s\S]*?)<\/article>/)?.[1];
    const title = article && text(article.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? basename(file, '.html'));
    assert.ok(title, u + ': no <article>');
    const headings = [...article.matchAll(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/g)].map(m => text(m[1]))
      .filter(h => h !== 'Do the exercises in your terminal'); // boilerplate on every page
    entries.push({ t: 'lesson', n: title, u, s: headings.join(' · '), c: course + ' course' });
  }
}

const json = '[\n' + entries.map(e => JSON.stringify(e)).join(',\n') + '\n]\n';
assert.doesNotMatch(json, /&(ldquo|rdquo|lsquo|rsquo|mdash|ndash|hellip|amp|nbsp|#\d+);/, 'undecoded entity in the index');
assert.doesNotMatch(json, new RegExp('marks-mentorships/' + PRIVATE), 'private repo link in the index');

// self-check of the ranking on the real index
const sandbox = {};
vm.runInNewContext(read('search/search.js'), sandbox);
const top = q => sandbox.rank(entries, q).slice(0, 5);
for (const q of ['pipe', 'incremental', 'warehouse', 'rebase']) assert.ok(top(q).length, q + ': no results');
assert.ok(top('pipe').some(e => e.t === 'term' && e.n === 'Pipe'), 'pipe: glossary term not in the top 5');
assert.equal(sandbox.rank(entries, 'rebase zzzz').length, 0, 'every query word must match');
assert.equal(sandbox.rank(entries, ' -- ').length, 0);

writeFileSync(join(ROOT, 'search/index.json'), json);
const count = {};
for (const e of entries) count[e.t] = (count[e.t] ?? 0) + 1;
console.log(`search/index.json: ${entries.length} entries, ${Buffer.byteLength(json)} bytes`, count);
