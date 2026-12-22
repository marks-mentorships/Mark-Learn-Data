// Copy the lessons of the PUBLIC courses into courses/<slug>/ as web pages.
// Usage: node tools/sync-lessons.mjs [--no-banned-check] [folder that holds the course repos, default ..] [repo ...]
//
// NEVER add a private course to ALLOWED. learn-data is a public site, so whatever this script
// copies is published: learn_dbt, learn_airflow and learn_spark must not appear here.
//
// Only the lesson pages named by curriculum.yaml and the images they show are read. Exercises,
// solutions, originals/, answers/ and hints are never opened. Everything is built and checked in
// memory first: if one check fails, nothing is written.
//
// The words that must never be published come from the BANNED_WORDS environment variable or from the
// untracked file tools/.banned-words, one per line. Never commit them, not even hashed: a hash of a
// name can be guessed. Without them the script stops, unless --no-banned-check is given.
import assert from 'node:assert/strict';
import { existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, posix, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defaultTreeAdapter as tree, parse as parseHtml, serialize } from 'parse5';
import { parse } from 'yaml';
import { css, nav } from './nav.mjs';

const ALLOWED = new Map([
  ['learn_terminal', 'terminal'],
  ['learn_git_github', 'git-github'],
  ['learn_snowflake', 'snowflake'],
  ['learn_ai_agents', 'ai-agents'],
]);

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const GITHUB = 'https://github.com/marks-mentorships/';
const INSTALL = `uvx --from git+${GITHUB}learn_engine@v0.1.0 learn install `;

// home folders the lessons use as examples; any other name looks like somebody's real machine
const EXAMPLE_USERS = new Set(['', 'sam', 'you', 'YOUR_NAME']);
const FORBIDDEN = [
  [/[\w.-]+\/learn_(dbt|airflow|spark)\b(?=[^<\s]*)(?<=github\.com[/:][\w.-]+\/learn_\w+)/i, 'link to a private repo'],
  [/\/var\/folders\/|\/private\/(tmp|var)\//, 'local temp path'],
  [/sk-ant-[\w-]{16,}|\bsk-[A-Za-z0-9]{32,}|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_\w{30,}|AKIA[0-9A-Z]{16}|xox[abp]-\d[\w-]{20,}|PRIVATE KEY-----\s*[A-Za-z0-9+/]{40}/, 'secret-looking string'],
];

// A RegExp for the words that must never be published.
function bannedWords(env, file, skip) {
  if (skip) return /(?!)/; // matches nothing
  const words = (env?.trim() || (existsSync(file) ? readFileSync(file, 'utf8') : '')).split(/[\n,]/).map(w => w.trim()).filter(Boolean);
  assert.ok(words.length, 'no banned words: set BANNED_WORDS (in GitHub Actions: the repository secret of that name) or create tools/.banned-words');
  return new RegExp(words.map(w => w.replace(/[^\w\s]/g, '\\$&')).join('|'), 'i');
}
const args = process.argv.slice(2).filter(a => a !== '--no-banned-check');
const BANNED = bannedWords(process.env.BANNED_WORDS, join(ROOT, 'tools/.banned-words'), args.length < process.argv.length - 2);

// Course text that has a banned word is reworded, and a drawing whose alt text has one is left out.
// A private repo address written out in the text is replaced too. A real link to one fails the scan.
const PRIVATE_URL = /:?\s*https:\/\/github\.com\/marks-mentorships\/learn_(?:dbt|airflow|spark)(?:\.git)?\b/g;

function scan(text, where, banned = BANNED) {
  assert.ok(!banned.test(text), `${where}: banned word`); // never print the word: Actions logs are public
  for (const [re, what] of FORBIDDEN) assert.ok(!re.test(text), `${where}: ${what}: ${text.match(re)?.[0]}`);
  for (const [path, name] of text.matchAll(/(?:\/Users\/|\/home\/|\b[A-Z]:\\Users\\)([^/\\\s<&"']*)/g)) {
    assert.ok(EXAMPLE_USERS.has(name.replace(/[.,:;)]+$/, '')), `${where}: local path: ${path}`);
  }
}

// self-check: the nightly job publishes without review, so prove the scan still bites
for (const bad of ['https://github.com/marks-mentorships/learn_dbt', 'git@github.com:x/learn_spark.git', '/home/alice/x', 'sk-ant-' + 'a1'.repeat(20)]) {
  assert.throws(() => scan(bad, 'self-check'), undefined, 'scan missed ' + bad);
}
scan('/home/sam/x /Users/you PUT file://exercises/a.sql exercises/stage7/learn_dbt/ sk-ant-...', 'self-check');

const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);
const titleHtml = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
const relative = (from, to) => posix.relative(posix.dirname(from), to);

// The lesson HTML is Markdown output. Anything else (scripts, iframes, event handlers, comments,
// malformed tags) fails. The checks run on the parsed tree and the page is written from that tree,
// so what a browser reads is what was checked.
const TAGS = new Set('h1 h2 h3 h4 h5 h6 p br hr strong em del code pre ul ol li table thead tbody tr th td a img blockquote sup sub'.split(' '));
const ATTRS = new Set(['a href', 'a title', 'img src', 'img alt', 'img title', 'code class', 'ol start', 'th align', 'td align']);
const textOf = node => node.value ?? node.childNodes.map(textOf).join('');
const find = (node, name) => node.tagName === name ? node : node.childNodes?.map(n => find(n, name)).find(Boolean);

function rewrite(page, source, pages, readImage, banned = BANNED) {
  const body = find(parseHtml(page, {
    onParseError: e => assert.fail(`${source}: malformed HTML: ${e.code}, line ${e.startLine}`),
  }), 'body');
  assert.ok(body, `${source}: no <body>`);
  const visit = node => {
    if (node.nodeName === '#text') {
      node.value = node.value.replace(PRIVATE_URL, ' (private: ask Mark for access)').replace(new RegExp(banned, 'gi'), 'work');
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
      if (node.attrs.some(a => banned.test(a.value))) {
        tree.detachNode(node);
        if (parent.tagName === 'p' && !parent.childNodes.some(n => n.tagName || n.value.trim())) tree.detachNode(parent);
        return;
      }
      const src = node.attrs.find(a => a.name === 'src');
      assert.ok(src, `${source}: <img> without src`);
      const target = posix.join(posix.dirname(source), src.value);
      assert.ok(!src.value.startsWith('/') && /^images\/[\w./-]+$/.test(target), `${source}: image outside images/: ${src.value}`);
      readImage(target);
      src.value = relative(source, target);
      node.attrs.push({ name: 'loading', value: 'lazy' });
    }
    const href = node.attrs.find(a => a.name === 'href');
    if (!href) return;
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
  const h1 = find(body, 'h1');
  assert.ok(h1, `${source}: no <h1>`);
  return { html: serialize(body).trim(), title: esc(textOf(h1)) };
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

// No svg: it can hold scripts. The first bytes must match the extension, so text cannot pass as an image.
const IMAGES = { png: /^\x89PNG\r\n\x1a\n/, jpg: /^\xff\xd8\xff/, jpeg: /^\xff\xd8\xff/, gif: /^GIF8[79]a/, webp: /^RIFF[^]{4}WEBP/ };
function checkImage(path, bytes) {
  const magic = IMAGES[posix.extname(path).slice(1).toLowerCase()];
  assert.ok(magic, `${path}: image type not allowed`);
  assert.match(bytes.toString('latin1', 0, 12), magic, `${path}: not really an image of that type`);
  return bytes;
}

// self-check: the nightly job publishes without review, so prove that every check still bites
{
  const words = bannedWords(' Zyxco\n\n a.b ', '', false);
  const page = (html, read = () => {}) => rewrite(`<!doctype html><html><head><title>x</title></head><body><h1>T</h1>${html}</body></html>`,
    'lessons/s/a.html', new Set(['lessons/s/b.html']), read, words);
  const fails = (html, why) => assert.throws(() => page(html), why, 'sanitizer missed ' + html);

  assert.deepEqual(page('<p>a &lt;b&gt; &amp; "c" ZYXCO/x: https://github.com/marks-mentorships/learn_dbt</p><p><img alt="At Zyxco" src="../../images/z.png"></p>'
    + '<p><a href="b.md#q">b</a> <a href="/etc/x">c <em>d</em></a> <img alt="&gt;&quot;" src="../../images/a.png"></p>'), {
    title: 'T',
    html: '<h1>T</h1><p>a &lt;b&gt; &amp; "c" work/x (private: ask Mark for access)</p>'
      + '<p><a href="b.html#q">b</a> c <em>d</em> <img alt="&gt;&quot;" src="../../images/a.png" loading="lazy"></p>',
  });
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
  for (const url of ['javascript:x', ' JaVaScript:x', 'java&#10;script:x', '&#106;avascript:x', 'data:text/html,x', 'vbscript:x', '../../exercises/x.sql']) {
    fails(`<a href="${url}">a</a>`, /not a lesson/);
  }
  for (const url of ['https://x.test/a.png', '//x.test/a.png', '/etc/a.png', 'data:image/png,x', '../../images/../.git/config', '../../images/a.png?x']) {
    fails(`<img src="${url}">`, /image outside/);
  }

  const png = Buffer.from('\x89PNG\r\n\x1a\n0000', 'latin1');
  for (const name of ['a.png', 'a.PNG']) {
    checkImage(name, png);
    assert.throws(() => checkImage(name, Buffer.from('<script>x</script>')), /not really an image/);
  }
  for (const name of ['a.svg', 'a.SVG', 'a.html', 'a']) assert.throws(() => checkImage(name, png), /type not allowed/);

  assert.throws(() => scan('at ZYXCO.', 'self-check', words), /banned word/);
  scan('axb', 'self-check', words); // "a.b" is a word, not a pattern
  for (const empty of [undefined, '', ' \n, ']) assert.throws(() => bannedWords(empty, join(ROOT, 'no-such-file'), false), /no banned words/);

  const tmp = mkdtempSync(join(tmpdir(), 'sync-lessons-'));
  try {
    mkdirSync(join(tmp, 'repo/lessons'), { recursive: true });
    mkdirSync(join(tmp, 'outside'));
    for (const f of ['repo/lessons/ok.html', 'outside/x.html']) writeFileSync(join(tmp, f), 'x');
    symlinkSync(join(tmp, 'outside'), join(tmp, 'repo/images')); // a folder
    symlinkSync(join(tmp, 'outside/x.html'), join(tmp, 'repo/lessons/x.html')); // a file
    const read = reader(join(tmp, 'repo'));
    assert.equal(read('lessons/ok.html').toString(), 'x');
    for (const path of ['images/x.html', 'lessons/x.html', '../outside/x.html']) assert.throws(() => read(path), /behind a symlink/, path);
  } finally {
    rmSync(tmp, { recursive: true });
  }
}

const shell = (file, title, crumbs, main) => { // title is escaped HTML text
  const up = relative(file, 'x').replace(/x$/, ''); // from this page to courses/<slug>/
  return `<!doctype html>
<!-- generated by tools/sync-lessons.mjs: do not edit by hand -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | Learn Data</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Architects+Daughter&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${up}../lessons.css">
${css(up + '../../')}
</head>
<body>
${nav(up + '../../', 'courses/')}
<main>
  <nav class="crumbs" aria-label="Breadcrumb"><a href="${up}../index.html">&larr; Courses</a>${crumbs}</nav>
${main}
</main>
</body>
</html>
`;
};

function build(sources, repo, config) {
  const slug = ALLOWED.get(repo);
  const course = config.find(c => c.repo === repo);
  assert.ok(course?.public === true, `${repo}: courses.config.json does not mark it public`);
  const read = reader(join(sources, repo));
  const { stages } = parse(read('curriculum.yaml').toString());

  // lesson items name their page `file`, exercises `lesson`; several items may share one page
  const pageOf = item => item.type === 'lesson' ? item.file : item.lesson;
  const pages = new Set(stages.flatMap(s => s.items ?? []).map(pageOf).filter(Boolean));
  for (const p of pages) assert.match(p, /^lessons\/[\w/-]+\.html$/, `${repo}: unexpected lesson path ${p}`);

  const files = new Map();
  const readImage = path => files.set(path, files.get(path) ?? checkImage(`${repo}/${path}`, read(path)));
  const lessons = [...pages].map(path => {
    return { path, ...rewrite(read(path).toString(), path, pages, readImage) }; // title is escaped HTML text
  });

  const repoLink = `<a href="${GITHUB}${repo}">${repo} on GitHub</a>`;
  const install = `  <aside class="run">
    <h2>Do the exercises in your terminal</h2>
    <p>These pages are for reading. The exercises run and are checked on your own computer. Install the course and start it:</p>
    <pre><code>${esc(INSTALL + repo)}
cd ${repo}
uv run ${esc(course.command)}</code></pre>
    <p>The code is in ${repoLink}.</p>
  </aside>`;
  const home = (from) => relative(from, 'index.html');

  lessons.forEach((lesson, i) => {
    const link = (other, rel, label) => other ? `<a rel="${rel}" href="${relative(lesson.path, other.path)}"><span>${label}</span> ${other.title}</a>` : '';
    const crumbs = ` / <a href="${home(lesson.path)}">${esc(course.title)}</a>`;
    files.set(lesson.path, shell(lesson.path, lesson.title, crumbs, `  <article>
${lesson.html}
  </article>
  <nav class="pager" aria-label="Lessons">${link(lessons[i - 1], 'prev', '&larr; Previous')}${link(lessons[i + 1], 'next', 'Next &rarr;')}</nav>
${install}`));
  });

  const listed = new Set();
  const sections = stages.map(stage => {
    const items = (stage.items ?? []).map(item => {
      const path = pageOf(item);
      const title = titleHtml(item.title);
      const linked = path && !listed.has(path);
      const name = linked ? `<a href="${path}">${title}</a>` : title;
      if (path) listed.add(path);
      const tags = [
        item.platform && { mac: 'Mac', wsl: 'Windows (WSL)' }[item.platform],
        item.type !== 'lesson' && (linked ? 'lesson, then exercise in the terminal' : 'exercise: in the terminal'),
      ].filter(Boolean);
      return `      <li>${name}${tags.map(t => ` <span class="tag">${t}</span>`).join('')}</li>`;
    });
    return `  <section>\n    <h2>${titleHtml(stage.title)}</h2>\n    <ol>\n${items.join('\n')}\n    </ol>\n  </section>`;
  });
  files.set('index.html', shell('index.html', `${esc(course.title)} lessons`, '', `  <h1><span class="hi">${esc(course.title)}</span></h1>
  <p class="lede">${esc(course.description)}</p>
${install}
${sections.join('\n')}`));

  for (const [path, content] of files) scan(typeof content === 'string' ? content : path, `${repo}/${path}`);
  return { slug, files, lessons: lessons.length, images: files.size - lessons.length - 1 };
}

const [from, ...names] = args;
const sources = resolve(from ?? join(ROOT, '..'));
const repos = names.length ? names : [...ALLOWED.keys()];
for (const repo of repos) assert.ok(ALLOWED.has(repo), `refusing ${repo}: only ${[...ALLOWED.keys()].join(', ')} may be published`);
const config = JSON.parse(readFileSync(join(ROOT, 'tools/courses.config.json'), 'utf8')).courses;

const built = repos.map(repo => build(sources, repo, config));
for (const { slug, files, lessons, images } of built) {
  const out = join(ROOT, 'courses', slug);
  rmSync(out, { recursive: true, force: true }); // removed lessons must disappear
  for (const [path, content] of files) {
    mkdirSync(dirname(join(out, path)), { recursive: true });
    writeFileSync(join(out, path), content);
  }
  console.log(`courses/${slug}: ${lessons} lessons, ${images} images`);
}
