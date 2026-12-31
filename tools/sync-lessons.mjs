// Copy the lessons of the courses in ALLOWED into courses/<slug>/ as web pages.
// Usage: node tools/sync-lessons.mjs [folder that holds the course repos, default ..] [repo ...]
//
// learn-data is a public site, so whatever this script copies is published. A course is copied only if
// it is in ALLOWED and in webLessons of courses.config.json. Some of those repos are private: their
// lessons are free to read, and the exercises stay in the repo. learn_dbt, learn_airflow and
// learn_spark publish no lessons and must not appear in ALLOWED.
// One exception to the rule below: from learn_sql it also copies data/load.sql and the CSV files it names.
//
// Only the lesson pages named by curriculum.yaml and the images they show are read, and for a course
// with an open repo the quiz files it names: their questions go under the lessons (courses/quiz.js).
// Exercises, solutions, originals/, answers/ and hints are never opened: a lesson and the course page name
// an exercise by its title in curriculum.yaml, and that is all. A picture is a PNG in the course and a lossless WebP here:
// a new or changed one needs cwebp on the PATH (brew install webp). Everything is built and checked in memory
// first: if one check fails, nothing is written.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import { dirname, join, posix, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { crc32, deflateSync, inflateSync } from 'node:zlib';
import { defaultTreeAdapter as tree, parse as parseHtml, serialize } from 'parse5';
import { parse } from 'yaml';
import { ASK, GITHUB, INSTALL, PRIVATE, blocks, courses, esc, hero, onlyFor, share, tally, webLessons } from './course-blocks.mjs';
import { footer, head, mentorCall, nav } from './nav.mjs';

const ALLOWED = new Map([
  ['learn_terminal', 'terminal'],
  ['learn_git_github', 'git-github'],
  ['learn_snowflake', 'snowflake'],
  ['learn_ai_agents', 'ai-agents'],
  ['learn_sql', 'sql'],
  ['learn_python', 'python'],
  ['learn_docker', 'docker'],
  ['learn_ingestion', 'ingestion'],
  ['learn_data_modeling', 'data-modeling'],
  ['learn_dashboards', 'dashboards'],
  ['learn_streaming', 'streaming'],
  ['learn_terraform', 'terraform'],
  ['learn_cicd', 'cicd'],
  ['learn_capstone', 'capstone'],
]);

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// home folders the lessons use as examples (an is the learner in the comics); any other name looks like somebody's real machine
const EXAMPLE_USERS = new Set(['', 'an', 'sam', 'you', 'YOUR_NAME', 'yourname']); // yourname: the terminal quiz
const FORBIDDEN = [
  [new RegExp(String.raw`(?:github[\w.]*(?::\d+)?[/:\\]+[^\s<>"']*?|marks-mentorships(?:\.github\.io)?[/\\]+)${PRIVATE}\b`, 'i'), 'link to a private repo'],
  [/\/var\/folders\/|\/private\/(tmp|var)\//, 'local temp path'],
  [/sk-ant-[\w-]{16,}|\bsk-[A-Za-z0-9]{32,}|\bsk-(proj|svcacct|admin)-[\w-]{20,}|\bsk-(?=[\w-]*\d)[\w-]{20,}|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_\w{30,}|glpat-[\w-]{20,}|npm_[A-Za-z0-9]{36}|A[KS]IA[0-9A-Z]{16}|AIza[\w-]{35}|xox[abp]-\d[\w-]{20,}|hooks\.slack\.com\/services\/T\w+\/B\w+\/\w{10,}|\beyJ[\w-]{10,}\.eyJ[\w-]{10,}|https?:\/\/[^\s/:@<>"']+:[^\s/@<>"']+@|PRIVATE KEY-----(?:\s|\\+[nr]|(?:Proc-Type|DEK-Info):[^\n\\]*)*[A-Za-z0-9+/]{40}/, 'secret-looking string'],
];

// Undo what hides a word from a search but not from a reader: percent-encoding, accents, full-width
// letters, invisible characters. shortcut: look-alike letters of other alphabets still pass.
const unescape = s => {
  const once = s.replace(/(?:%[\da-f]{2})+/gi, m => Buffer.from(m.replaceAll('%', ''), 'hex').toString());
  return once === s ? s : unescape(once);
};
const plain = s => unescape(s).normalize('NFKD').replace(/[\p{Cf}\p{DI}\p{M}]|(?!\s)\p{Cc}/gu, '').replace(/\s+/g, ' ');

const args = process.argv.slice(2);

// Actions logs are public, and a line that starts with :: is a command there. Error messages quote
// course text, so print them on one line.
const logLine = message => `sync-lessons: ${String(message).replace(/[\s\p{Cc}]+/gu, ' ').slice(0, 500)}`;
process.on('uncaughtException', e => {
  const where = String(e?.stack).split('\n').filter(l => /^ +at .*sync-lessons\.mjs:\d/.test(l)).join('\n');
  console.error(logLine(e?.message) + '\n' + where);
  process.exit(1);
});
assert.equal(logLine('a\n::error::b\r\x1b[1m'), 'sync-lessons: a ::error::b [1m');

// A private repo address written out in the text is replaced. A real link to one fails the scan.
const PRIVATE_URL = new RegExp(String.raw`:?\s*https:\/\/github\.com\/marks-mentorships\/${PRIVATE}(?:\.git)?\b`, 'g');
const PRIVATE_LINK = new RegExp(String.raw`^https:\/\/github\.com\/marks-mentorships\/(${PRIVATE})(?![\w-])`);
const COURSE_PAGE = new Map(courses.filter(c => webLessons.includes(c.slug)).map(c => [c.repo, `https://marklearndata.com/courses/${c.slug}/`]));
for (const { repo } of courses.filter(c => !c.public)) assert.equal(`clone https://github.com/marks-mentorships/${repo}.git now`.replace(PRIVATE_URL, ''), 'clone now', repo);

function scan(text, where) {
  for (const t of [text, plain(text)]) { // never print what was found: Actions logs are public
    for (const [re, what] of FORBIDDEN) assert.ok(!re.test(t), `${where}: ${what}`);
    for (const [, name] of t.matchAll(/(?:\/Users\/+|(?<!\w)\/users\/+|\/home\/+|\b[A-Za-z]:[\\/]+[Uu]sers[\\/]+)([^/\\\s<>&"']*)/g)) {
      assert.ok(EXAMPLE_USERS.has(name.replace(/[.,:;)]+$/, '')), `${where}: local path`);
    }
  }
}

// Scan a page as written, and as read: tags can split a word, and a browser tidies up an address.
const INLINE = new Set('#text a code strong em del sup sub'.split(' '));
function scanPage(html, where) {
  const values = [];
  const read = node => {
    for (const { name, value } of node.attrs ?? []) {
      values.push(value);
      if (name === 'href' && URL.canParse(value)) values.push(new URL(value).href);
    }
    if (/^h\d$/.test(node.nodeName)) values.push(textOf(node)); // build-search joins a heading like this
    const inner = node.value ?? (node.childNodes ?? []).map(read).join('');
    return INLINE.has(node.nodeName) ? inner : ` ${inner} `;
  };
  scan(html, where);
  scan(read(parseHtml(html)), where);
  for (const value of values) scan(value, where);
}

// self-check: the nightly job publishes without review, so prove the scan still bites
for (const bad of ['https://github.com/marks-mentorships/learn_dbt', 'git@github.com:x/learn_spark.git', '/home/alice/x', 'sk-ant-' + 'a1'.repeat(20),
  'gh repo clone marks-mentorships/learn_dbt', 'https://api.github.com/repos/x/learn_spark', 'https://raw.githubusercontent.com/x/learn_airflow/main/a',
  'https://marks-mentorships.github.io/learn_dbt/', 'https://github.com/x/learn%5Fdbt', 'https://github.com/x/learn%255Fdbt', 'https://github.com//x//learn_dbt',
  '/Users/jsmith/learn_python', '/home/jsmith/x', '/Users/andy/x', '/Users//alice', '/users/alice', 'C:\\\\Users\\\\alice', 'c:\\users\\alice', '%2FUsers%2Falice', '/Users\u200b/alice',
  'sk-proj-' + 'a1'.repeat(20), 'ASIA' + 'A1'.repeat(8), 'AIza' + 'a1b2c'.repeat(7), 'glpat-' + 'a1'.repeat(10), 'npm_' + 'a1'.repeat(18),
  'https://hooks.slack.com/services/T01/B01/' + 'a1'.repeat(12), 'eyJ' + 'a1'.repeat(9) + '.eyJ' + 'a1'.repeat(9), 'https://bob:' + 'hunter2@db.test/',
  'sk-or-v1-' + 'a1'.repeat(12), '-----BEGIN ' + 'PRIVATE KEY-----\\n' + 'a1'.repeat(20)]) {
  assert.throws(() => scan(bad, 'self-check'), undefined, 'scan missed ' + bad);
}
scan('/home/sam/x /Users/an/learn_python /home/an. /Users/you https://api.github.com/users/octocat PUT file://exercises/a.sql exercises/stage7/learn_dbt/ sk-ant-...', 'self-check');

const titleHtml = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
const relative = (from, to) => posix.relative(posix.dirname(from), to);

// The lesson HTML is Markdown output. Anything else (scripts, iframes, event handlers, comments,
// malformed tags) fails. The checks run on the parsed tree and the page is written from that tree,
// so what a browser reads is what was checked.
const TAGS = new Set('h1 h2 h3 h4 h5 h6 p br hr strong em del code pre ul ol li table thead tbody tr th td a img blockquote sup sub'.split(' '));
const ATTRS = new Set(['a href', 'a title', 'img src', 'img alt', 'img title', 'code class', 'ol start', 'th align', 'td align']);
const textOf = node => node.value ?? node.childNodes.map(textOf).join('');
const find = (node, name) => node.tagName === name ? node : node.childNodes?.map(n => find(n, name)).find(Boolean);

function rewrite(page, source, pages, readImage) {
  const body = find(parseHtml(page, {
    onParseError: e => assert.fail(`${source}: malformed HTML: ${e.code}, line ${e.startLine}`),
  }), 'body');
  assert.ok(body, `${source}: no <body>`);
  const visit = node => {
    if (node.nodeName === '#text') {
      node.value = node.value.replace(PRIVATE_URL, ' (private: ask Mark for access)');
      return;
    }
    const name = node.tagName;
    assert.ok(TAGS.has(name), `${source}: unexpected <${name ?? node.nodeName}>`);
    for (const attr of node.attrs) {
      assert.ok(ATTRS.has(`${name} ${attr.name}`), `${source}: unexpected attribute ${attr.name} on <${name}>`);
    }
    for (const child of [...node.childNodes]) visit(child);
    const parent = node.parentNode;
    if (name === 'img') {
      const src = node.attrs.find(a => a.name === 'src');
      assert.ok(src, `${source}: <img> without src`);
      const target = posix.join(posix.dirname(source), src.value);
      assert.ok(!src.value.startsWith('/') && /^images\/[\w./-]+$/.test(target), `${source}: image outside images/: ${src.value}`);
      const png = readImage(target);
      src.value = webpName(relative(source, target));
      // with its size, the browser keeps the room free and the text does not jump when the picture arrives
      node.attrs.push({ name: 'width', value: String(png.readUInt32BE(16)) }, { name: 'height', value: String(png.readUInt32BE(20)) },
        { name: 'loading', value: 'lazy' });
      let around = parent;
      while (around && around.tagName !== 'a') around = around.parentNode;
      if (!around) { // a link to the picture alone; site.js opens it on top of the lesson
        const zoom = tree.createElement('a', node.namespaceURI, [{ name: 'class', value: 'zoom' }, { name: 'href', value: src.value }]);
        tree.insertBefore(parent, zoom, node);
        tree.detachNode(node);
        tree.appendChild(zoom, node);
      }
    }
    const href = node.attrs.find(a => a.name === 'href');
    if (!href) return;
    // a link to the private repo of a course whose lessons are on this site goes to that course's page
    const lessonsOf = href.value.match(PRIVATE_LINK)?.[1];
    if (COURSE_PAGE.has(lessonsOf)) href.value = COURSE_PAGE.get(lessonsOf);
    if (/^(file:|\/|[a-z]:\\)/i.test(href.value)) { // a local path: keep the text, drop the link
      for (const child of [...node.childNodes]) {
        tree.detachNode(child);
        tree.insertBefore(parent, child, node);
      }
      tree.detachNode(node);
    } else if (!/^(https?:|mailto:|#)/i.test(href.value)) {
      const [path, hash] = href.value.split('#');
      const target = posix.join(posix.dirname(source), path).replace(/\.md$/, '.html');
      assert.ok(pages.has(target), `${source}: link to something that is not a lesson: ${href.value}`);
      href.value = relative(source, target) + (hash ? '#' + hash : '');
    }
  };
  for (const child of [...body.childNodes]) visit(child);
  const html = serialize(body).trim();
  assert.ok(serialize(find(parseHtml(html), 'body')) === html, `${source}: a browser would read this page differently`);
  const h1 = find(body, 'h1');
  assert.ok(h1, `${source}: no <h1>`);
  return { html, title: esc(textOf(h1)) };
}

// Read files of one course repo. Symlinks are refused at every level, so nothing outside it is read.
function reader(dir) {
  const root = realpathSync(dir);
  return path => {
    const file = join(root, path);
    assert.ok(file.startsWith(root + sep) && realpathSync(file) === file, `${path}: outside the repo or behind a symlink`);
    assert.ok(lstatSync(file).isFile(), `${path}: not a regular file`);
    return readFileSync(file);
  };
}

// PNG only. Metadata and data hidden between or after the parts of the file could leak a name or a
// path, so keep only the chunks that draw the picture, and refuse a file whose pixel data has extras.
const CHUNKS = { __proto__: null, IHDR: 13, PLTE: 768, tRNS: 256, sRGB: 1, IDAT: Infinity, IEND: 0 }; // name: most bytes
function cleanPng(path, bytes) {
  const need = (ok, why) => assert.ok(ok, `${path}: not a clean PNG: ${why}`);
  need(/\.png$/.test(path), 'file name');
  need(bytes.toString('latin1', 0, 8) === '\x89PNG\r\n\x1a\n', 'first bytes');
  const kept = [bytes.subarray(0, 8)], data = [];
  let header;
  for (let at = 8, name; name !== 'IEND';) {
    need(at + 12 <= bytes.length, 'cut off');
    const size = bytes.readUInt32BE(at), end = at + 12 + size;
    need(end <= bytes.length, 'cut off');
    name = bytes.toString('latin1', at + 4, at + 8);
    need(crc32(bytes.subarray(at + 4, end - 4)) === bytes.readUInt32BE(end - 4), 'checksum');
    need((name === 'IHDR') === (at === 8), 'header');
    if (name in CHUNKS) {
      need(size <= CHUNKS[name], name + ' too long');
      kept.push(bytes.subarray(at, end));
      if (name === 'IHDR') header = bytes.subarray(at + 8, end - 4);
      if (name === 'IDAT') data.push(bytes.subarray(at + 8, end - 4));
    }
    at = end;
  }
  need(header.length === 13 && header[12] === 0, 'interlaced');
  const bits = header[8] * { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[header[9]];
  const packed = Buffer.concat(data);
  const { buffer, engine } = inflateSync(packed, { info: true, maxOutputLength: 2 ** 28 });
  need(engine.bytesWritten === packed.length && buffer.length === header.readUInt32BE(4) * (1 + Math.ceil(header.readUInt32BE(0) * bits / 8)), 'pixel data');
  return Buffer.concat(kept);
}

// The site shows each picture as a lossless WebP: the same pixels at under half the bytes. Another version of cwebp writes
// other bytes for the same picture, so the nightly job would rewrite what was made on a Mac. That is why the WebP on the
// site stays as long as its PNG has the hash in courses/<slug>/images.json.
const webpName = path => path.replace(/\.png$/, '.webp');
const hashOf = bytes => createHash('sha256').update(bytes).digest('hex');
// -z 7: a file is 1 or 2 percent smaller with -z 9, but that takes over ten times as long
const toWebp = png => execFileSync('cwebp', ['-quiet', '-lossless', '-exact', '-z', '7', '-o', '-', '--', '-'], { input: png, maxBuffer: 2 ** 28 });
const webpOf = (png, file, hash, encode = toWebp) => hash === hashOf(png) && existsSync(file) ? readFileSync(file) : encode(png);

// self-check: the nightly job publishes without review, so prove that every check still bites
{
  const size = Buffer.from([0, 0, 4, 0, 0, 0, 2, 0]); // 1024 by 512, where a PNG has them
  const page = (html, read = () => Buffer.concat([Buffer.alloc(16), size])) => rewrite(`<!doctype html><html><head><title>x</title></head><body><h1>T</h1>${html}</body></html>`,
    'lessons/s/a.html', new Set(['lessons/s/b.html']), read);
  const fails = (html, why) => assert.throws(() => page(html), why, 'sanitizer missed ' + html);

  assert.deepEqual(page('<p>a &lt;b&gt; &amp; "c" x: https://github.com/marks-mentorships/learn_dbt</p>'
    + '<p><a href="b.md#q">b</a> <a href="/etc/x">c <em>d</em></a> <img alt="&gt;&quot;" src="../../images/a.png"></p>'), {
    title: 'T',
    html: '<h1>T</h1><p>a &lt;b&gt; &amp; "c" x (private: ask Mark for access)</p>'
      + '<p><a href="b.html#q">b</a> c <em>d</em> <a class="zoom" href="../../images/a.webp"><img alt="&gt;&quot;" src="../../images/a.webp" width="1024" height="512" loading="lazy"></a></p>',
  });
  assert.ok(!page('<p><a href="b.md"><em><img alt="" src="../../images/a.png"></em></a></p>').html.includes('zoom'), 'no link inside a link');
  for (const tag of ['script', 'iframe', 'style', 'svg', 'math', 'object', 'form', 'template', 'noscript', 'div']) fails(`<${tag}></${tag}>`, new RegExp(`unexpected <${tag}>`));
  for (const tag of ['embed', 'base', 'link', 'meta', 'input']) fails(`<${tag}>`, new RegExp(`unexpected <${tag}>`));
  fails('<!-- x -->', /unexpected <#comment>/);
  fails('<svg/onload=x>', /malformed HTML|unexpected <svg>/);
  fails('<img/src=x/onerror=x>', /malformed HTML|unexpected attribute/);
  fails('<svg onload="x"></svg>', /unexpected <svg>/);
  fails('<img src="x" onerror="x">', /unexpected attribute onerror/);
  fails('<IMG SRC=x OnError=x>', /unexpected attribute onerror/);
  fails('<p onclick=x>a</p>', /unexpected attribute onclick/);
  fails('<p style="position:fixed">a</p>', /unexpected attribute style/);
  fails('<p class="x"onclick="x">a</p>', /malformed HTML/);
  fails('<p "onclick=x>a</p>', /malformed HTML/);
  fails('<a href="b.md" href="javascript:x">a</a>', /malformed HTML/);
  fails('<img src="x', /malformed HTML/);
  fails('<pre>\n\nx</pre>', /read this page differently/); // the first line break is lost on a second read
  for (const url of ['javascript:x', ' JaVaScript:x', 'java&#10;script:x', '&#106;avascript:x', 'data:text/html,x', 'vbscript:x', '../../exercises/x.sql']) {
    fails(`<a href="${url}">a</a>`, /not a lesson/);
  }
  for (const url of ['https://x.test/a.png', '//x.test/a.png', '/etc/a.png', 'data:image/png,x', '../../images/../.git/config', '../../images/a.png?x']) {
    fails(`<img src="${url}">`, /image outside/);
  }

  const chunk = (name, data = '') => {
    const body = Buffer.concat([Buffer.from(name), Buffer.from(data)]), size = Buffer.alloc(4), sum = Buffer.alloc(4);
    size.writeUInt32BE(body.length - 4);
    sum.writeUInt32BE(crc32(body));
    return Buffer.concat([size, body, sum]);
  };
  const png = (extra = [], pixels = deflateSync(Buffer.alloc(2))) => Buffer.concat([Buffer.from('\x89PNG\r\n\x1a\n', 'latin1'),
    chunk('IHDR', [0, 0, 0, 1, 0, 0, 0, 1, 8, 0, 0, 0, 0]), ...extra, chunk('IDAT', pixels), chunk('IEND')]);
  assert.deepEqual(cleanPng('a.png', png()), png());
  assert.throws(() => cleanPng('a.png', Buffer.from('<script>x</script>')), /first bytes/);
  for (const name of ['a.PNG', 'a.svg', 'a.SVG', 'a.jpg', 'a.gif', 'a.webp', 'a.html', 'a']) assert.throws(() => cleanPng(name, png()), /file name/);
  for (const name of ['tEXt', 'zTXt', 'iTXt', 'eXIf', 'iCCP', 'tIME', 'quIz']) assert.deepEqual(cleanPng('a.png', png([chunk(name, '/Users/alice')])), png());
  assert.deepEqual(cleanPng('a.png', Buffer.concat([png(), Buffer.from('<script>x</script>')])), png());
  assert.throws(() => cleanPng('a.png', png().subarray(0, 40)), /cut off/);
  assert.throws(() => cleanPng('a.png', png([chunk('sRGB', 'alice')])), /too long/);
  assert.throws(() => cleanPng('a.png', png([], Buffer.concat([deflateSync(Buffer.alloc(2)), Buffer.from('alice')]))), /pixel data/);
  assert.throws(() => cleanPng('a.png', png([], deflateSync(Buffer.alloc(9)))), /pixel data/);

  for (const bad of ['/Users/<del></del>alice', '</p><h2>/Users/<img alt="" src="a.png">alice</h2><p>', '/Users/<em>alice</em>', 'sk-ant-<em>' + 'a1'.repeat(20) + '</em>',
    'https://github.com/x/learn_<em>dbt</em>', '<a href="https://github.com/x/y/../learn_dbt">x</a>', '<a href="https:\\\\github.com\\x\\learn_dbt">x</a>', '<a href="https://github.com/x/learn&#9;_dbt">x</a>']) {
    assert.throws(() => scanPage(`<p>${bad}</p>`, 'self-check'), /self-check: (link to a private|local path|secret)/, 'scan missed ' + bad);
  }
  scanPage('<p><a href="https://github.com/x/learn_terminal">learn_dbt</a> /Users/&lt;you&gt;</p>', 'self-check');

  const tmp = mkdtempSync(join(tmpdir(), 'sync-lessons-'));
  try {
    mkdirSync(join(tmp, 'repo/lessons'), { recursive: true });
    mkdirSync(join(tmp, 'outside'));
    for (const f of ['repo/lessons/ok.html', 'outside/x.html']) writeFileSync(join(tmp, f), 'x');
    const made = (file, hash) => webpOf(Buffer.from('png'), join(tmp, file), hash, () => 'new').toString();
    assert.deepEqual([made('outside/x.html', hashOf('png')), made('outside/x.html', hashOf('old')), made('outside/x.html'), made('gone', hashOf('png'))],
      ['x', 'new', 'new', 'new'], 'a WebP stays only while its PNG is the same');
    symlinkSync(join(tmp, 'outside'), join(tmp, 'repo/images')); // a folder
    symlinkSync(join(tmp, 'outside/x.html'), join(tmp, 'repo/lessons/x.html')); // a file
    const read = reader(join(tmp, 'repo'));
    assert.equal(read('lessons/ok.html').toString(), 'x');
    for (const path of ['images/x.html', 'lessons/x.html', '../outside/x.html']) assert.throws(() => read(path), /behind a symlink/, path);
  } finally {
    rmSync(tmp, { recursive: true });
  }
}

const shell = ({ slug, comic }, file, title, description, crumbs, main) => { // title and description are escaped HTML text
  const up = relative(file, 'x').replace(/x$/, ''); // from this page to courses/<slug>/
  return `<!doctype html>
<!-- generated by tools/sync-lessons.mjs: do not edit by hand -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | Learn Data</title>
${share(title, description, `courses/${slug}/${file === 'index.html' ? '' : file}`, comic)}
${head(up + '../../', `courses/${slug}/${file === 'index.html' ? '' : file}`)}
<link rel="stylesheet" href="${up}../lessons.css">
</head>
<body>
${nav(up + '../../', 'courses/')}
<main>
  <nav class="crumbs" aria-label="Breadcrumb"><a class="hit" href="${up}../index.html">&larr; Courses</a>${crumbs}</nav>
${main}
${mentorCall}
</main>
${footer()}
</body>
</html>
`;
};

// How a lesson begins, for its share card: about 160 letters, cut after a word. A sentence that ends in ":" announces a list or code, which is not there.
// It starts at the first sentence that stands alone: not "It does not run your query", "So far you ran ..." or "There is no exercise".
const LEANS = /^(It|They|These|So far|Now|Here|There is no|This lesson is optional|Read|Next|Look|The rest|You already know two)\b|(?<!in )\bhere\b|\b(like that|these already|no exercise)\b|name for each\.$/;
const summary = html => {
  const lines = [...html.matchAll(/<p>([\s\S]*?)<\/p>/g)].flatMap(m => m[1].replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim().split(/(?<=[.?!]) /))
    .filter(line => line && !line.endsWith(':'));
  const text = lines.slice(Math.max(0, lines.findIndex(line => !LEANS.test(line)))).join(' ').replaceAll('"', '&quot;');
  return text.length > 160 ? text.slice(0, text.lastIndexOf(' ', 157)).replace(/[,:.]$/, '') + '...' : text;
};
assert.equal(summary('<h1>T</h1><p>A <b>"b"</b>\n&lt;c&gt;</p><p>see:</p><p>D</p>'), 'A &quot;b&quot; &lt;c&gt; D');
assert.equal(summary('<p>It runs. So far so good. Items cost 1.5 each. It is a lot. See:</p>'), 'Items cost 1.5 each. It is a lot.');
assert.equal(summary('<p>Use find when you think “a file is somewhere in here.” Type the place.</p>'), 'Use find when you think “a file is somewhere in here.” Type the place.');
assert.equal(summary('<p>You already know two of them: Tab and Up. The rest save time. pandas has its own name for each. Tab completes a name.</p>'), 'Tab completes a name.');
assert.match(summary(`<p>${'word &amp; '.repeat(30)}</p>`), /^(word &amp; )+word &amp;\.\.\.$/, 'the cut keeps an entity whole');

// "Check yourself", under a lesson: the quiz questions that name it. Quiz text is plain text with `code`
// and **bold**. What follows the first paragraph of a prompt (code, a table) is shown as typed, like in
// the terminal. The options are shuffled, always in the same way for the same question, and get the letters a, b, c ...
// in their new order. An explanation that says "option b" means the letters of the quiz file: there the order stays.
// data-key is the letter in the quiz file: quiz.js remembers a pick by it. data-fixed is on a question whose order stays:
// quiz.js gives the others a new order when the reader starts again. The explanation is in a span of its own: quiz.js
// keeps it back while a wrong first pick has one more try.
const fixed = explanation => /\b(options?|answers?|choices?) [a-z]\b/i.test(explanation);
const order = (id, options, explanation) => {
  const letters = Object.keys(options), rank = letter => createHash('sha256').update(`${id} ${letter}`).digest('hex');
  return fixed(explanation) ? letters : letters.sort((a, b) => rank(a) < rank(b) ? -1 : 1);
};
assert.deepEqual([order('q2', { a: 1, b: 1, c: 1, d: 1 }, 'Option b is right.').join(''), order('q2', { a: 1, b: 1, c: 1, d: 1 }, 'Why.').join('')], ['abcd', 'cbad']);
const inline = s => String(s).trim().split(/(`[^`]+`)/).map((part, i) => i % 2
  ? `<code>${esc(part.slice(1, -1))}</code>`
  : esc(part).replace(/\*\*(\S(?:.*?\S)?)\*\*/g, '<strong>$1</strong>')).join('');
function quizBlock(questions, script) {
  if (!questions) return '';
  const sets = questions.map((q, i) => {
    const [ask, ...rest] = String(q.prompt).trim().split(/\n\s*\n/);
    const lines = rest.join('\n\n').split('\n');
    const indent = Math.min(...lines.filter(l => l.trim()).map(l => l.search(/\S/)));
    const typed = rest.length ? `\n      <pre><code>${esc(lines.map(l => l.slice(indent)).join('\n'))}</code></pre>` : '';
    const choices = order(q.id, q.options, q.explanation).map((key, i) =>
      `      <button type="button" class="choice" data-key="${esc(key)}"${key === String(q.answer) ? ' data-correct' : ''}><b>${String.fromCharCode(97 + i)}</b> ${inline(q.options[key])}</button>`);
    return `    <fieldset class="q" data-id="${esc(q.id)}"${fixed(q.explanation) ? ' data-fixed' : ''}>
      <legend>${i + 1}. ${inline(ask)}</legend>${typed}
${choices.join('\n')}
      <p class="why" tabindex="-1" hidden><strong></strong> <span>${inline(q.explanation ?? '')}</span></p>
    </fieldset>`;
  });
  // hidden until quiz.js runs: without it the choices would do nothing
  return `  <section class="quiz" hidden>
    <h2>Check yourself</h2>
    <p>${sets.length} question${sets.length === 1 ? '' : 's'} on this lesson. A wrong pick gets one more try before the answer shows.</p>
${sets.join('\n')}
    <p class="score hand" hidden><span role="status"></span> <button type="button" class="btn-quiet">try again</button></p>
    <script src="${script}" defer></script>
  </section>
`;
}

// Under a lesson: the exercises that go with it, by title. The course page shows the same titles.
const system = item => ({ __proto__: null, mac: 'Mac', wsl: 'Windows (WSL)' })[item.platform];
function exerciseBlock(exercises) {
  if (!exercises.length) return '';
  const one = exercises.length === 1;
  return `  <section>
    <h2>${one ? 'Exercise' : 'Exercises'} for this lesson</h2>
    <ul>
${exercises.map(item => `      <li>${titleHtml(item.title)}${system(item) ? ` <span class="tag">${system(item)}</span>` : ''}</li>`).join('\n')}
    </ul>
    <p>You do ${one ? 'it' : 'them'} in your terminal. <a href="#start">How to start</a></p>
  </section>
`;
}

// "Study this with an AI tutor", under a lesson and on the course page: courses/tutor.js copies a prompt for a chat AI
// and reads the names from data-*. Every name is on the page already: a private course is named by its title only.
// lesson: { title (escaped HTML text), stage, quiz } of a lesson page, nothing on the course page.
function tutorBlock(course, stages, script, lesson) {
  const names = !lesson ? 'this course and the lessons you have read' : lesson.quiz ? 'this lesson, the lessons you have read and the questions you missed above' : 'this lesson and the lessons you have read';
  // hidden until tutor.js runs: without it the button would do nothing
  return `  <section class="tutor card" hidden data-course="${esc(course.title)}" data-stages="${esc(JSON.stringify(stages.map(stage => stage.title)))}"${lesson ? ` data-stage="${esc(lesson.stage.title)}" data-lesson="${lesson.title}"` : ''}>
    <h2>Study this with an AI tutor</h2>
    <p>The tutor asks one question at a time and does not hand you the answer. The prompt names ${names}. Paste it into Claude or ChatGPT.</p>
    <p class="go"><button type="button" class="btn btn-fill hand">copy the tutor prompt</button> <span><a class="btn-quiet" href="https://claude.ai/new" target="_blank" rel="noopener">open Claude</a><a class="btn-quiet" href="https://chatgpt.com/" target="_blank" rel="noopener">open ChatGPT</a></span><span class="sr" role="status"></span></p>
    <pre hidden></pre>
    <details>
      <summary>Go on from your last session</summary>
      <label for="tutor-state">Before you stop, tell the tutor &quot;save state&quot;. Paste its answer here. The next prompt you copy starts from it.</label>
      <textarea id="tutor-state" rows="4" spellcheck="false"></textarea>
    </details>
    <script src="${script}" defer></script>
  </section>
`;
}

function build(sources, repo, config) {
  const slug = ALLOWED.get(repo);
  const course = config.find(c => c.repo === repo);
  assert.ok(course, `${repo}: not in courses.config.json`);
  assert.ok(!lstatSync(join(sources, repo)).isSymbolicLink(), `${repo}: is a symlink, so it may be another repo`);
  const read = reader(join(sources, repo));
  const { stages } = parse(read('curriculum.yaml').toString());

  // lesson items name their page `file`, exercises `lesson`; several items may share one page
  const pageOf = item => item.type === 'lesson' ? item.file : item.lesson;
  const pages = new Set(stages.flatMap(s => s.items ?? []).map(pageOf).filter(Boolean));
  assert.ok(pages.size, `${repo}: no lessons, refusing to empty the course`);
  for (const p of pages) assert.match(p, /^lessons\/[\w/-]+\.html$/, `${repo}: unexpected lesson path ${p}`);

  const files = new Map();
  const out = join(ROOT, 'courses', slug), pngs = new Map(), hashes = {};
  const before = existsSync(join(out, 'images.json')) ? JSON.parse(readFileSync(join(out, 'images.json'), 'utf8')) : {};
  const readImage = path => {
    if (!pngs.has(path)) {
      const png = cleanPng(`${repo}/${path}`, read(path)), webp = webpName(path);
      files.set(webp, webpOf(png, join(out, webp), before[webp]));
      hashes[webp] = hashOf(png);
      pngs.set(path, png);
    }
    return pngs.get(path);
  };
  const lessons = [...pages].map(path => {
    return { path, ...rewrite(read(path).toString(), path, pages, readImage) }; // title is escaped HTML text
  });

  const home = (from) => relative(from, 'index.html');
  // under every lesson: where the exercises are
  const install = course.public ? `  <details class="run" id="start">
    <summary><h2>Do the exercises in your terminal</h2></summary>
    <p>These pages are for reading. The exercises run and are checked on your own computer. Install the course and start it:</p>
    <pre><code>${esc(INSTALL + repo)}
cd ${repo}
uv run ${esc(course.command)}</code></pre>
    <p>The code is in <a href="${GITHUB}${repo}">${repo} on GitHub</a>.</p>
  </details>` : `  <details class="run" id="start">
    <summary><h2>Do the exercises in your terminal</h2></summary>
    <p>These pages are for reading. The exercises run and are checked on your own computer. They are in the repo of this course, which is private: <a href="${ASK}">ask Mark for access</a>.</p>
  </details>`;

  // An open repo shows its quiz answers to everybody already, so its questions go on the site, each
  // under the lesson that its related_item names. A private course keeps its quiz in the repo.
  const quiz = new Map(); // lesson page -> its questions
  const ids = new Set();
  let asked = 0, placed = 0;
  const items = stages.flatMap(s => s.items ?? []);
  for (const file of course.public ? new Set(items.map(item => item.quiz).filter(Boolean)) : []) {
    assert.match(file, /^quiz\/[\w-]+\.ya?ml$/, `${repo}: unexpected quiz path ${file}`);
    for (const q of parse(read(file).toString()).questions ?? []) {
      assert.ok(Object.keys(q.options ?? {}).includes(String(q.answer)), `${repo}/${file}: ${q.id}: the answer is not one of the options`);
      assert.ok(q.id && !ids.has(q.id), `${repo}/${file}: ${q.id}: a question needs an id of its own, quiz.js remembers the pick by it`);
      ids.add(q.id);
      asked++;
      const item = items.find(item => item.id === q.related_item);
      const page = item && pageOf(item);
      if (!page) continue;
      quiz.set(page, [...(quiz.get(page) ?? []), q]);
      placed++;
    }
  }

  // after the last lesson: the next course of the catalogue, and after the last course the catalogue
  const after = config[config.indexOf(course) + 1];
  const end = after ? { path: `../${after.slug}/index.html`, title: esc(after.title), label: 'next course:' } : { path: '../index.html', title: 'All courses' };
  // The place in the course: "lesson 9 of 20", as the course card counts. In Terminal and Git the exercises have lesson
  // pages of their own, which the card does not count: there it is "page 9 of 36".
  const unit = items.filter(item => item.type === 'lesson').length === lessons.length ? 'lesson' : 'page';
  // The card at the end of a lesson. site.js ticks the marks and reads the title of the next page from the end of its link.
  // A page for one system (Mac or Windows) is followed by the links to go on without it, hidden: site.js shows the right one.
  const systems = onlyFor(stages), short = path => path.replace(/^lessons\//, '');
  const first = new Map(items.toReversed().map(item => [pageOf(item), item]));
  const stageOf = lesson => stages.find(stage => (stage.items ?? []).some(item => pageOf(item) === lesson.path));
  const pager = (lesson, i) => {
    const links = (others, rel, cls, text) => others.slice(0, others.findIndex(other => !system(first.get(other.path) ?? {})) + 1 || undefined)
      .map((other, n) => `\n    <a class="${cls}" rel="${rel}" href="${relative(lesson.path, other.path)}"${n ? ' hidden' : ''}>${text(other)}</a>`).join('');
    const next = [...lessons.slice(i + 1), end];
    const stage = stageOf(lesson);
    const marks = [...new Set(stage.items.map(pageOf))].map(path => `<i data-page="${short(path)}"${path === lesson.path ? ' class="here"' : ''}></i>`);
    return `  <nav class="pager" aria-label="Lessons"${systems}>
    <p class="marks"><span aria-hidden="true">${marks.join('')}</span> <span>${titleHtml(stage.title)}<span class="count"></span></span></p>${
      links(lessons.slice(0, i).reverse(), 'prev', 'btn-quiet', other => `&larr; previous<span class="sr">: ${other.title}</span>`)}${
      links(next, 'next', 'btn hand', other => `<span>${other.label ?? 'next:'}</span> ${other.title}`)}
  </nav>`;
  };
  lessons.forEach((lesson, i) => {
    const crumbs = ` / <a class="hit" href="${home(lesson.path)}">${esc(course.title)}</a> / ${unit} ${i + 1} of ${lessons.length}`;
    files.set(lesson.path, shell(course, lesson.path, lesson.title, summary(lesson.html) || esc(course.description), crumbs, `  <article>
${lesson.html}
  </article>
${exerciseBlock(items.filter(item => item.type !== 'lesson' && pageOf(item) === lesson.path))}${quizBlock(quiz.get(lesson.path), relative(lesson.path, '../quiz.js'))}${
  tutorBlock(course, stages, relative(lesson.path, '../tutor.js'), { title: lesson.title, stage: stageOf(lesson), quiz: quiz.has(lesson.path) })}${pager(lesson, i)}
${install}`));
  });

  // One row per lesson page, in the order of the lessons, with its exercises under it. site.js reads this markup.
  const listed = new Set();
  const sections = stages.map(stage => {
    const rows = Map.groupBy(stage.items ?? [], pageOf);
    const tag = text => text ? ` <span class="tag">${text}</span>` : '';
    const list = [...rows].map(([path, [first, ...rest]]) => {
      assert.ok(path && !listed.has(path), `${repo}: ${first.id}: no lesson page, or one of an earlier stage`);
      listed.add(path);
      const under = rest.map(item => `          <li>${item.type === 'lesson' ? '' : 'exercise: '}${titleHtml(item.title)}${tag(system(item))}</li>`);
      return `      <li><a href="${path}"><span>${titleHtml(first.title)}</span>${tag(system(first))}${tag(first.type !== 'lesson' && 'with exercise')}</a>${under.length ? `\n        <ul>\n${under.join('\n')}\n        </ul>\n      ` : ''}</li>`;
    });
    return `  <details class="stage" open>
    <summary><h2>${titleHtml(stage.title)}</h2> <span class="meta">${rows.size} to read</span></summary>
    <ol>\n${list.join('\n')}\n    </ol>\n  </details>`;
  });
  files.set('index.html', shell(course, 'index.html', `${esc(course.title)} lessons`, esc(course.description), '', `${hero(course, tally(stages), lessons[0], end)}${sections.join('\n')}
${blocks(course)}
${tutorBlock(course, stages, '../tutor.js').trimEnd()}`));

  for (const [path, content] of files) {
    scan(path, repo);
    if (typeof content === 'string') scanPage(content, `${repo}/${path}`);
  }
  return { slug, files, lessons: lessons.length, images: pngs.size, hashes, asked, placed };
}

// self-check of a whole course
{
  const tmp = mkdtempSync(join(tmpdir(), 'sync-lessons-'));
  try {
    const repo = 'learn_terminal', curriculum = join(tmp, repo, 'curriculum.yaml');
    const config = [{ repo, slug: 'terminal', public: true, title: 'T', command: 'x', description: 'D' }];
    const item = extra => `stages: [{title: S, items: [{type: lesson, title: L, file: lessons/a.html${extra}}]}]`;
    mkdirSync(join(tmp, repo, 'lessons'), { recursive: true });
    writeFileSync(join(tmp, repo, 'lessons/a.html'), '<!doctype html><html><head><title>x</title></head><body><h1>A</h1></body></html>');
    for (const platform of ['constructor', '__proto__', 'mac']) {
      writeFileSync(curriculum, item(', platform: ' + platform));
      const { files } = build(tmp, repo, config);
      assert.deepEqual([...files.keys()], ['lessons/a.html', 'index.html']);
      assert.equal(files.get('index.html').includes('class="tag"'), platform === 'mac', platform);
    }
    // a quiz: under the lesson its question names, as text and never as markup, and for an open course only
    const quizFile = questions => writeFileSync(join(tmp, repo, 'quiz/s.yaml'), JSON.stringify({ questions }));
    mkdirSync(join(tmp, repo, 'quiz'));
    writeFileSync(curriculum, item(', id: l, quiz: quiz/s.yaml'));
    quizFile([
      { id: 'q3', prompt: 'Is `a<b **c` **so**, 2 ** 3 ** 4?\n\n    x = "1"\n\n      y\n', options: { a: '<i>no</i>', b: '`**k` or `**v`' }, answer: 'b', explanation: 'Why.\n', related_item: 'l' },
      { id: 'q2', prompt: 'Lost?', options: { a: 'x', b: 'y' }, answer: 'a', related_item: 'gone' },
    ]);
    const open = build(tmp, repo, config);
    assert.deepEqual([open.asked, open.placed], [2, 1]);
    assert.ok(open.files.get('lessons/a.html').includes(`  </article>
  <section class="quiz" hidden>
    <h2>Check yourself</h2>
    <p>1 question on this lesson. A wrong pick gets one more try before the answer shows.</p>
    <fieldset class="q" data-id="q3">
      <legend>1. Is <code>a&lt;b **c</code> <strong>so</strong>, 2 ** 3 ** 4?</legend>
      <pre><code>x = &quot;1&quot;

  y</code></pre>
      <button type="button" class="choice" data-key="b" data-correct><b>a</b> <code>**k</code> or <code>**v</code></button>
      <button type="button" class="choice" data-key="a"><b>b</b> &lt;i&gt;no&lt;/i&gt;</button>
      <p class="why" tabindex="-1" hidden><strong></strong> <span>Why.</span></p>
    </fieldset>
    <p class="score hand" hidden><span role="status"></span> <button type="button" class="btn-quiet">try again</button></p>
    <script src="../../quiz.js" defer></script>
  </section>
  <section class="tutor card" hidden data-course="T" data-stages="[&quot;S&quot;]" data-stage="S" data-lesson="A">
    <h2>Study this with an AI tutor</h2>
    <p>The tutor asks one question at a time and does not hand you the answer. The prompt names this lesson, the lessons you have read and the questions you missed above. Paste it into Claude or ChatGPT.</p>
    <p class="go"><button type="button" class="btn btn-fill hand">copy the tutor prompt</button> <span><a class="btn-quiet" href="https://claude.ai/new" target="_blank" rel="noopener">open Claude</a><a class="btn-quiet" href="https://chatgpt.com/" target="_blank" rel="noopener">open ChatGPT</a></span><span class="sr" role="status"></span></p>
    <pre hidden></pre>
    <details>
      <summary>Go on from your last session</summary>
      <label for="tutor-state">Before you stop, tell the tutor &quot;save state&quot;. Paste its answer here. The next prompt you copy starts from it.</label>
      <textarea id="tutor-state" rows="4" spellcheck="false"></textarea>
    </details>
    <script src="../../tutor.js" defer></script>
  </section>
  <nav class="pager"`), 'the quiz or the tutor block changed: courses/quiz.js, courses/tutor.js and lessons.css read this markup');
    assert.ok(open.files.get('index.html').includes(`  </details>
  <section class="tutor card" hidden data-course="T" data-stages="[&quot;S&quot;]">
    <h2>Study this with an AI tutor</h2>
    <p>The tutor asks one question at a time and does not hand you the answer. The prompt names this course and the lessons you have read. Paste it into Claude or ChatGPT.</p>`), 'the course page has the tutor box too, after how to run the exercises');
    quizFile([{ id: 'q1', prompt: 'P', options: { a: 'x', b: 'y' }, answer: 'a', explanation: 'Not option b.', related_item: 'l' }]);
    assert.ok(build(tmp, repo, config).files.get('lessons/a.html').includes('<fieldset class="q" data-id="q1" data-fixed>'), 'an explanation that names a letter: quiz.js must leave the order of that question');
    const closed = build(tmp, repo, [{ ...config[0], public: false }]);
    assert.ok(!closed.asked && !closed.files.get('lessons/a.html').includes('quiz'), 'a private course keeps its quiz');
    assert.ok(closed.files.get('lessons/a.html').includes('The prompt names this lesson and the lessons you have read. Paste it'), 'a lesson without questions has the tutor box, and it names no questions');
    for (const answer of ['c', 'constructor']) {
      quizFile([{ id: 'q1', prompt: 'P', options: { a: 'x', b: 'y' }, answer, related_item: 'l' }]);
      assert.throws(() => build(tmp, repo, config), /not one of the options/);
    }
    // around a lesson: its place, the exercises that name it (a private course too), and after the last one the next course
    writeFileSync(curriculum, JSON.stringify({ stages: [{ title: 'S', items: [{ type: 'lesson', title: 'L', file: 'lessons/a.html' },
      { type: 'exercise', title: 'Use `a<b`', platform: 'mac', lesson: 'lessons/a.html', exercise: 'exercises/not_here.sql' }] }] }));
    const course = { ...config[0], public: false }, end = next => build(tmp, repo, [course, ...next]).files.get('lessons/a.html');
    for (const part of [' / lesson 1 of 1</nav>', '<h2>Exercise for this lesson</h2>', '<li>Use <code>a&lt;b</code> <span class="tag">Mac</span></li>', '<details class="run" id="start">',
      '<i data-page="a.html" class="here"></i></span> <span>S<span', '<a class="btn hand" rel="next" href="../../dbt/index.html"><span>next course:</span> A &amp; B</a>']) {
      assert.ok(end([{ slug: 'dbt', title: 'A & B' }]).includes(part), 'not on the lesson page: ' + part);
    }
    assert.ok(end([]).includes('<a class="btn hand" rel="next" href="../../index.html"><span>next:</span> All courses</a>'), 'the last course ends at the catalogue');
    writeFileSync(curriculum, JSON.stringify({ stages: [{ title: 'S', items: [{ type: 'exercise', title: 'E', lesson: 'lessons/a.html' }] }] }));
    assert.ok(end([]).includes(' / page 1 of 1</nav>'), 'the page of an exercise is not a lesson on the course card');
    // a page for one system: the link past it is there too, hidden
    const abc = [['a'], ['b', 'mac'], ['c', 'wsl'], ['d']].map(([name, platform]) => ({ type: 'lesson', title: name, file: `lessons/${name}.html`, platform }));
    for (const { title, file } of abc) writeFileSync(join(tmp, repo, file), `<!doctype html><html><head><title>x</title></head><body><h1>${title}</h1></body></html>`);
    writeFileSync(curriculum, JSON.stringify({ stages: [{ title: 'S', items: abc }] }));
    const { files } = build(tmp, repo, [course]), ways = name => files.get(`lessons/${name}.html`).match(/ rel="(next|prev)".*?>/g).join('');
    assert.equal(ways('a'), ' rel="next" href="b.html"> rel="next" href="c.html" hidden> rel="next" href="d.html" hidden>');
    assert.equal(ways('d'), ' rel="prev" href="c.html"> rel="prev" href="b.html" hidden> rel="prev" href="a.html" hidden> rel="next" href="../../index.html">');
    assert.ok(files.get('lessons/a.html').includes('<nav class="pager" aria-label="Lessons" data-mac="b.html" data-wsl="c.html">'));
    symlinkSync(join(tmp, repo), join(tmp, 'learn_snowflake'));
    assert.throws(() => build(tmp, 'learn_snowflake', [{ ...config[0], repo: 'learn_snowflake' }]), /is a symlink/);
    writeFileSync(curriculum, 'stages: []');
    assert.throws(() => build(tmp, repo, config), /no lessons/);
  } finally {
    rmSync(tmp, { recursive: true });
  }
}

const [from, ...names] = args;
const sources = resolve(from ?? join(ROOT, '..'));
const repos = names.length ? names : [...ALLOWED.keys()];
for (const repo of repos) assert.ok(ALLOWED.has(repo), `refusing ${repo}: only ${[...ALLOWED.keys()].join(', ')} may be published`);
for (const repo of repos) assert.ok(webLessons.includes(ALLOWED.get(repo)), `${repo}: not in webLessons of courses.config.json`);
const config = courses;

const built = repos.map(repo => build(sources, repo, config));

// The SQL lessons run their queries in the page. courses/sql/run.js is hand-written, so it is read back
// before the folder is emptied. Beside it goes the data it loads, from the open learn_sql repo only:
// load.sql and the CSV files that load.sql names. Every lesson with a SQL block loads the script.
for (const { files } of built.filter(b => b.slug === 'sql')) {
  const read = reader(join(sources, 'learn_sql')), load = read('data/load.sql').toString();
  const extra = new Map([['run.js', readFileSync(join(ROOT, 'courses/sql/run.js'), 'utf8')], ['data/load.sql', load]]);
  for (const [, csv] of load.matchAll(/'(data\/[\w-]+\.csv)'/g)) extra.set(csv, read(csv).toString());
  const pages = [...files].filter(([path, page]) => path.startsWith('lessons/') && page.includes('class="language-sql"'));
  assert.ok(pages.length, 'learn_sql: no lesson has a SQL block for run.js');
  for (const [path, page] of pages) extra.set(path, page.replace('</head>', `<script src="${relative(path, 'run.js')}" defer></script>\n</head>`));
  for (const [path, text] of extra) {
    scan(text, `learn_sql/${path}`);
    files.set(path, text);
  }
}

for (const { slug, files, lessons, images, hashes, asked, placed } of built) {
  const out = join(ROOT, 'courses', slug);
  rmSync(out, { recursive: true, force: true }); // removed lessons must disappear
  for (const [path, content] of files) {
    mkdirSync(dirname(join(out, path)), { recursive: true });
    writeFileSync(join(out, path), content);
  }
  writeFileSync(join(out, 'images.json'), JSON.stringify(hashes, null, 1) + '\n');
  console.log(`courses/${slug}: ${lessons} lessons, ${images} images${asked ? `, ${placed} of ${asked} quiz questions under their lesson` : ''}`);
}
