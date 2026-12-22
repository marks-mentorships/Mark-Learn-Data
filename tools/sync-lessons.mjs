// Copy the lessons of the PUBLIC courses into courses/<slug>/ as web pages.
// Usage: node tools/sync-lessons.mjs [folder that holds the course repos, default ..] [repo ...]
//
// NEVER add a private course to ALLOWED. learn-data is a public site, so whatever this script
// copies is published: learn_dbt, learn_airflow and learn_spark must not appear here.
//
// Only the lesson pages named by curriculum.yaml and the images they show are read. Exercises,
// solutions, originals/, answers/ and hints are never opened. Everything is built and checked in
// memory first: if one check fails, nothing is written.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { lstatSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, posix, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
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

// A company name that must never be published. Only its hash is here, so this file does not name it.
const BANNED = '';
const banned = word => createHash('sha256').update(word.toLowerCase()).digest('hex') === BANNED;
// Course text that names it is renamed, and a drawing whose alt text names it is left out.
// A private repo address written out in the text is replaced too. A real link to one fails the scan.
const PRIVATE_URL = /:?\s*(?<!["'=])https:\/\/github\.com\/marks-mentorships\/learn_(?:dbt|airflow|spark)(?:\.git)?\b/g;
const scrub = html => html
  .replace(/<img\b[^>]*>/g, tag => tag.match(/[a-z]+/gi).some(banned) ? '' : tag)
  .replace(/<p>\s*<\/p>/g, '')
  .replace(PRIVATE_URL, ' (private: ask Mark for access)')
  .replace(/[a-z]+/gi, word => banned(word) ? 'work' : word);

function scan(text, where) {
  assert.ok(!(text.match(/[a-z]+/gi) ?? []).some(banned), `${where}: forbidden name`);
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

// The lesson HTML is Markdown output. Anything else (scripts, iframes, event handlers) fails.
const TAGS = new Set('h1 h2 h3 h4 h5 h6 p br hr strong em del code pre ul ol li table thead tbody tr th td a img blockquote sup sub'.split(' '));
const ATTRS = new Set(['href', 'src', 'alt', 'title', 'class', 'id', 'style', 'align', 'start']);
const TAG = /<(\/?)([a-zA-Z][\w-]*)((?:\s+[^\s=/>]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'>]+))?)*)\s*(\/?)>/g;

function rewrite(body, source, pages, readImage) {
  const unlinked = []; // one entry per open <a>: true when its tags are dropped
  const out = body.replace(TAG, (tag, close, name, attrText, selfClose) => {
    name = name.toLowerCase();
    assert.ok(TAGS.has(name), `${source}: unexpected <${name}>`);
    if (close) return name === 'a' && unlinked.pop() ? '' : `</${name}>`;
    const attrs = {};
    for (const [, key, a, b, c] of attrText.matchAll(/([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g)) {
      assert.ok(ATTRS.has(key.toLowerCase()), `${source}: unexpected attribute ${key} on <${name}>`);
      attrs[key.toLowerCase()] = (a ?? b ?? c ?? '').replace(/"/g, '&quot;');
    }
    for (const key of ['href', 'src']) {
      const value = attrs[key];
      if (value === undefined) continue;
      const local = /^(file:|\/|[a-z]:\\)/i.test(value);
      if (name === 'a' && key === 'href') {
        if (local) { unlinked.push(true); return ''; }
        if (/^(https?:|mailto:|#)/i.test(value)) continue;
        const [path, hash] = value.split('#');
        const target = posix.join(posix.dirname(source), path).replace(/\.md$/, '.html');
        assert.ok(pages.has(target), `${source}: link to something that is not a lesson: ${value}`);
        attrs.href = relative(source, target) + (hash ? '#' + hash : '');
      } else {
        assert.ok(name === 'img' && key === 'src' && !local, `${source}: unexpected ${key} on <${name}>: ${value}`);
        const target = posix.join(posix.dirname(source), value);
        assert.match(target, /^images\/[\w./-]+\.(png|jpe?g|gif|svg|webp)$/i, `${source}: image outside images/: ${value}`);
        readImage(target);
        attrs.src = relative(source, target);
        attrs.loading = 'lazy';
      }
    }
    if (name === 'a') unlinked.push(false);
    return `<${name}${Object.entries(attrs).map(([k, v]) => ` ${k}="${v}"`).join('')}${selfClose ? ' /' : ''}>`;
  });
  return out;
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
  const dir = join(sources, repo);
  const read = path => {
    const file = join(dir, path);
    assert.ok(lstatSync(file).isFile(), `${repo}/${path}: not a regular file`); // no symlinks out of the repo
    return readFileSync(file);
  };
  const { stages } = parse(read('curriculum.yaml').toString());

  // lesson items name their page `file`, exercises `lesson`; several items may share one page
  const pageOf = item => item.type === 'lesson' ? item.file : item.lesson;
  const pages = new Set(stages.flatMap(s => s.items ?? []).map(pageOf).filter(Boolean));
  for (const p of pages) assert.match(p, /^lessons\/[\w/-]+\.html$/, `${repo}: unexpected lesson path ${p}`);

  const files = new Map();
  const readImage = path => files.set(path, files.get(path) ?? read(path));
  const lessons = [...pages].map(path => {
    const body = read(path).toString().match(/<body[^>]*>([\s\S]*)<\/body>/i)?.[1];
    assert.ok(body, `${repo}/${path}: no <body>`);
    const html = rewrite(scrub(body.trim()), path, pages, readImage);
    const title = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1].replace(/<[^>]+>/g, '');
    assert.ok(title, `${repo}/${path}: no <h1>`);
    return { path, html, title }; // title is already escaped HTML text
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

  for (const [path, content] of files) scan(typeof content === 'string' || path.endsWith('.svg') ? content.toString() : path, `${repo}/${path}`);
  return { slug, files, lessons: lessons.length, images: files.size - lessons.length - 1 };
}

const [from, ...names] = process.argv.slice(2);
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
