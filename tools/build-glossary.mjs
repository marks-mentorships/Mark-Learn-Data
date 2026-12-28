// Build glossary/index.html from GLOSSARY.md here, in learn_engine and in every course checkout that has one.
// Usage: node tools/build-glossary.mjs [folder that holds the course repos, default ..]
// Terms are only as fresh as those checkouts: pull them first.
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { footer, head, nav } from './nav.mjs';
import { PRIVATE } from './course-blocks.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SOURCES = resolve(process.argv[2] ?? join(ROOT, '..'));
const GITHUB = 'https://github.com/marks-mentorships/';

// reads the three styles in use: "**Term**:" with the definition below, "- **Term**: definition",
// and a table row "| **Term** | definition |"
function parse(md) {
  const terms = [];
  let open = null;
  for (const line of md.split('\n')) {
    const m = line.match(/^(?:- )?\*\*(.+?)\*\*:\s*(.*)$/) ?? line.match(/^\|\s*\*\*(.+?)\*\*\s*\|\s*(.*?)\s*\|\s*$/);
    if (m) terms.push(open = { term: m[1], def: m[2] });
    else if (!line.trim() || /^(_Avoid_|#|- |\|)/.test(line)) open = null;
    else if (open) open.def = (open.def + ' ' + line.trim()).trim();
  }
  return terms;
}
assert.deepEqual(parse('**A**:\none\ntwo\n_Avoid_: x\n\n- **B (b)**: three\n## C\nfour\n| T | M |\n| --- | --- |\n| **C** | `five` |'),
  [{ term: 'A', def: 'one two' }, { term: 'B (b)', def: 'three' }, { term: 'C', def: '`five`' }]);

const { courses } = JSON.parse(readFileSync(join(ROOT, 'courses/courses.json'), 'utf8'));
const sources = [
  { name: 'Learn Data', file: join(ROOT, 'GLOSSARY.md') },
  { name: 'Course engine', file: join(SOURCES, 'learn_engine/GLOSSARY.md'), url: GITHUB + 'learn_engine' },
  // the course page here, never the repo: a reader stays on the site, and a private repo must not be linked
  ...courses.map(c => ({ name: c.title + ' course', file: join(SOURCES, c.repo, 'GLOSSARY.md'), url: `../courses/${c.slug}/` })),
];

const terms = new Map(); // case-sensitive: Path and PATH are different terms
for (const s of sources.filter(s => existsSync(s.file))) {
  const found = parse(readFileSync(s.file, 'utf8'));
  assert.ok(found.length, s.file + ': no terms parsed');
  console.log(`${String(found.length).padStart(3)} terms from ${s.name}`);
  for (const { term, def } of found) {
    assert.ok(def, `${s.name}: ${term} has no definition`);
    if (!terms.has(term)) terms.set(term, new Map());
    const defs = terms.get(term);
    if (!defs.has(def)) defs.set(def, []);
    defs.get(def).push(s);
  }
}

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// the terminal glossary writes "a path that..."; on its own page a definition starts with a capital
const code = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
const inline = s => code(s.replace(/^[a-z](?=[a-z]* )/, c => c.toUpperCase()))
  .replace(/&lt;(https?:[^\s&]+)&gt;/g, '$1')
  .replace(/\[([^\]]+)\]\((https:[^)\s]+)\)/g, '<a href="$2">$1</a>');

// `.dockerignore` is filed under D
const key = term => term.replace(/^[^a-z0-9]+/i, '');
const ids = new Set();
const groups = new Map();
for (const term of [...terms.keys()].sort((a, b) => key(a).localeCompare(key(b), 'en', { sensitivity: 'base' }) || a.localeCompare(b, 'en'))) {
  const base = term.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  let id = base;
  for (let n = 2; ids.has(id); n++) id = base + '-' + n;
  ids.add(id);
  const letter = key(term)[0]?.toUpperCase() ?? '';
  assert.match(letter, /[A-Z]/, term + ': must start with a letter');
  if (!groups.has(letter)) groups.set(letter, []);
  groups.get(letter).push({ term, id, defs: terms.get(term) });
}

const from = list => list.map(s => s.url ? `<a href="${s.url}">${esc(s.name)}</a>` : esc(s.name)).join(', ');
const jump = [...groups.keys()].map(l => `<a href="#letter-${l.toLowerCase()}">${l}</a>`).join('');
const wording = ([def, list]) => `<dd>${inline(def)} <span class="from">${from(list)}</span></dd>`;
// The first definition shows, the others open on a click. tools/build-search.mjs reads every "<dd>definition <span class="from">",
// and a term up to its first </div>: no div in here.
const others = defs => {
  const names = [...new Set(defs.flatMap(([, list]) => list.map(s => s.name.replace(/ course$/, ''))))].join(', ');
  return `
        <dd class="more"><details><summary>${defs.length} more wording${defs.length > 1 ? 's' : ''}: ${esc(names)}</summary>
          <dl>${defs.map((d, i) => `<dt class="sr">wording ${i + 2}</dt>${wording(d)}`).join('\n          ')}</dl></details></dd>`;
};
const body = [...groups].map(([letter, list]) => `  <section id="letter-${letter.toLowerCase()}">
    <h2>${letter}</h2>
    <dl>
${list.map(t => `      <div class="term" id="${t.id}">
        <dt><a href="#${t.id}">${code(t.term)}</a></dt>
        ${wording([...t.defs][0])}${t.defs.size > 1 ? others([...t.defs].slice(1)) : ''}
      </div>`).join('\n')}
    </dl>
  </section>`).join('\n');
assert.doesNotMatch(body, new RegExp('marks-mentorships/' + PRIVATE), 'private repo link in the glossary');

const description = `${terms.size} data and tooling terms from the Learn Data comics and courses, in plain words.`;
mkdirSync(join(ROOT, 'glossary'), { recursive: true });
const page = `<!doctype html>
<!-- generated by tools/build-glossary.mjs: do not edit by hand -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${head('../', 'glossary/')}
<title>Glossary | Learn Data</title>
<meta name="description" content="${description}">
<link rel="stylesheet" href="../courses/lessons.css">
<style>
:root { --top:76px; --land:calc(var(--top) + 130px); } /* the height of the sticky header; where a linked term lands, below the bar */
@media (min-width:641px) and (max-width:899px) { :root { --top:0px; } } /* there the header scrolls away (site.css) */
label, dt { font-family:var(--hand); }
.lede { margin:0 0 8px; }
.bar { position:sticky; top:var(--top); z-index:5; margin:0 -16px; padding:8px 16px 0; background:var(--bg); border-bottom:2px solid var(--line); }
.find { display:flex; align-items:center; gap:10px; }
.find label { font-size:var(--fs-ui); }
.find input { flex:1; min-width:0; min-height:44px; font:inherit; padding:4px 14px; border:2px solid var(--ink); border-radius:var(--soft); }
.find p { margin:0; color:var(--grey); font-size:var(--fs-small); white-space:nowrap; }
.find p:empty { margin-left:-10px; } /* takes no room, and stays there for a screen reader */
.jump { gap:0; margin:0 -16px; padding:5px 11px; scrollbar-width:none; }
.jump a { justify-content:center; min-width:44px; padding:0; border-color:transparent; }
@media (min-width:701px) { .jump a { flex:1; min-width:24px; } }
@media (max-width:700px) { .jump { padding-right:48px; -webkit-mask-image:linear-gradient(90deg, #000 calc(100% - 56px), transparent); mask-image:linear-gradient(90deg, #000 calc(100% - 56px), transparent); } } /* the fade says: more letters this way */
section[id], .term { scroll-margin-top:var(--land); }
section h2 { display:grid; place-items:center; width:1.6em; height:1.6em; margin:36px 0 14px; border-radius:50%; background:var(--hi); line-height:1; } /* the letter, in a dab of highlighter */
/* like a dictionary: the terms of a letter in two columns from 700px, three from 1100px */
@media (min-width:700px) { section > dl { columns:2; column-gap:44px; } }
@media (min-width:1100px) { section > dl { columns:3; } }
.term { break-inside:avoid; }
#found { scroll-margin-top:calc(var(--top) + 108px); /* the bar is 108px high */ padding-top:20px; }
#found h2 { font-size:1.35rem; margin:32px 0 16px; padding-top:12px; border-top:2px dashed var(--ink); color:var(--grey); }
dl { margin:0; }
.term { margin:0 0 20px; }
.term:target { border-left:4px solid var(--violet); padding-left:12px; }
dt { font-size:1.35rem; }
dt a { position:relative; display:inline-block; min-width:44px; text-decoration:none; }
dt a::after { content:""; position:absolute; inset:-10px 0 -5px; } /* room for a finger */
dd { margin:2px 0 6px; max-width:72ch; }
.from { display:block; font-size:.9rem; color:var(--grey); }
.from a { display:inline-block; padding:2px 0; }
.more summary { display:inline-flex; font-size:.9rem; color:var(--grey); }
.more dl { padding-left:16px; border-left:2px solid var(--line); }
@media print { .bar { display:none; } }
</style>
</head>
<body>
${nav('../', 'glossary/')}
<main class="wide">
  <h1><span class="hi">Glossary</span></h1>
  <p class="lede">${description}</p>
  <div class="bar">
    <div class="find" hidden>
      <label for="q">Filter terms</label>
      <input id="q" type="search" autocomplete="off">
      <p id="count" role="status"></p>
    </div>
    <nav class="jump chips" aria-label="Jump to letter">${jump}</nav>
  </div>
  <div id="found" hidden>
    <dl></dl>
    <h2>only in the definition</h2>
    <dl></dl>
    <p>No term has that. <a href="../search/">Search the whole site</a></p>
  </div>
${body}
</main>
${footer()}
<script>
(() => {
  const input = document.getElementById('q'), count = document.getElementById('count'), found = document.getElementById('found');
  const [names, others] = found.querySelectorAll('dl'), divider = found.querySelector('h2'), none = found.querySelector('p');
  const sections = document.querySelectorAll('main > section');
  // what a term is found by: its name and its definitions, not the courses they come from
  const terms = [...document.querySelectorAll('.term')].map(el => {
    const defs = [...el.querySelectorAll('.from')].map(from => {
      const dd = from.parentNode.cloneNode(true);
      dd.querySelector('.from').remove();
      return dd.textContent.toLowerCase();
    });
    return { el, home: el.parentNode, more: el.querySelector('details'), name: el.querySelector('dt').textContent.toLowerCase(), first: defs[0], text: defs.join(' ') };
  });
  const filter = () => {
    const query = input.value.toLowerCase().trim(), words = query.split(/\\s+/).filter(Boolean);
    const has = text => words.every(w => text.includes(w));
    for (const t of terms) { t.home.append(t.el); if (t.more) t.more.open = false; } // everything back in its place, a to z
    const inName = words.length ? terms.filter(t => has(t.name)) : [];
    const inText = words.length ? terms.filter(t => !has(t.name) && has(t.name + ' ' + t.text)) : [];
    const rank = t => t.name === query ? 0 : t.name.startsWith(query) ? 1 : 2;
    names.append(...inName.sort((a, b) => rank(a) - rank(b)).map(t => t.el));
    others.append(...inText.map(t => t.el));
    for (const t of inText) if (t.more && !has(t.name + ' ' + t.first)) t.more.open = true; // the word is in a folded wording: show it
    found.hidden = !words.length;
    for (const s of sections) s.hidden = !!words.length;
    divider.hidden = !inText.length;
    none.hidden = inName.length + inText.length > 0;
    none.querySelector('a').href = '../search/?q=' + encodeURIComponent(input.value);
    const n = inName.length + inText.length;
    count.textContent = words.length ? n + (n === 1 ? ' term' : ' terms') : '';
  };
  document.querySelector('.find').hidden = false;
  input.addEventListener('input', () => {
    filter();
    // the bar is always at hand, so the reader may be far down the page: go to the first result
    if (!found.hidden && found.getBoundingClientRect().top < document.querySelector('.bar').getBoundingClientRect().top) found.scrollIntoView();
  });
  // a letter or term link must work while a filter hides its target; runs before the browser jumps
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (a && document.getElementById(a.hash.slice(1))?.closest('[hidden]')) { input.value = ''; filter(); }
  });
  if (input.value) filter();
})();
</script>
</body>
</html>
`;
const all = [...page.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
assert.deepEqual(all.filter((id, i) => all.indexOf(id) !== i), [], 'an id is on the glossary page twice: a term has the id of a part of the page');
writeFileSync(join(ROOT, 'glossary/index.html'), page);
console.log(`glossary/index.html written: ${terms.size} terms`);
