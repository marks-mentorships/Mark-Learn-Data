// The parts of a course page that build-catalogue.mjs and sync-lessons.mjs both write, so the two cannot disagree:
// the share card, the counts, the top of the page and how to start the course. Also: which repos are private.
import { readFileSync } from 'node:fs';

const SITE = 'https://marklearndata.com/';
export const GITHUB = 'https://github.com/marks-mentorships/';
export const INSTALL = 'uvx --from git+' + GITHUB + 'learn_engine@v0.1.2 learn install ';
export const ASK = 'https://markmentorship.com/#note';

export const { courses, webLessons } = JSON.parse(readFileSync(new URL('./courses.config.json', import.meta.url), 'utf8'));

// regex source that matches the name of any private repo: nothing on the site may link to one
export const PRIVATE = `learn_(?:${courses.filter(c => !c.public).map(c => c.repo.replace(/^learn_/, '')).join('|')})`;

export const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);

// What a link to the page shows in a chat or a feed. title and description are escaped HTML text; path is the address under the site root
export const share = (title, description, path, comic = 'analytics-stack') => `<meta name="description" content="${description}">
<meta property="og:title" content="${title.replaceAll('"', '&quot;')} | Learn Data">
<meta property="og:description" content="${description}">
<meta property="og:type" content="website">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${SITE}comics/${comic}/social.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Cover of the comic ${esc(courses.find(c => c.comic === comic)?.title ?? 'The analytics stack, drawn')}.">
<meta name="twitter:card" content="summary_large_image">`;

// What one learner sees: the course hides items meant for the other system. [n] or [mac, wsl]
export function tally(stages) {
  const items = stages.flatMap(s => s.items ?? []);
  const perPlatform = type => [...new Set(['mac', 'wsl'].map(p => items.filter(i => i.type === type && (!i.platform || i.platform === p)).length))];
  // In Terminal and Git most exercises have a page to read too: those courses count pages, as the "3 of 36 pages read" of a reader does
  const own = new Set(items.filter(i => i.type === 'lesson').map(i => i.file)).size, pages = new Set(items.map(i => i.type === 'lesson' ? i.file : i.lesson).filter(Boolean)).size;
  return { stages: stages.length, lessons: perPlatform('lesson'), ...(pages !== own && { pages }), exercises: perPlatform('exercise') };
}

// The pages to read that are for one system, for site.js: ' data-mac="stage0/a.html" data-wsl="stage0/b.html"'.
// The first item of a page gives it its tag, as on the course page.
export function onlyFor(stages) {
  const firsts = [...Map.groupBy(stages.flatMap(s => s.items ?? []), i => i.type === 'lesson' ? i.file : i.lesson)].filter(([page]) => page);
  return ['mac', 'wsl'].map(p => [p, firsts.filter(([, [first]]) => first.platform === p).map(([page]) => page.replace(/^lessons\//, ''))])
    .filter(([, own]) => own.length).map(([p, own]) => ` data-${p}="${esc(own.join(' '))}"`).join('');
}

const num = (n, word) => {
  const list = [n].flat();
  return `${list.length > 1 ? `${list[0]} (Mac) or ${list[1]} (Windows)` : list[0]} ${word}${list.length === 1 && list[0] === 1 ? '' : 's'}`;
};
export const countsLine = (counts, words) => Object.entries(words).filter(([key]) => counts[key])
  .map(([key, word]) => key === 'lessons' && counts.pages ? num(counts.pages, 'page') : num(counts[key], word)).join(' · ');

// The top of the page at courses/<slug>/. first: { path, title } of the first lesson, null when the lessons are not on the site;
// next: where to go when every lesson is read. site.js turns the start button into "continue: ..."
export function hero(c, counts, first, next) {
  const quiet = [
    c.comic && `<a class="btn-quiet" href="../../comics/${c.comic}/">read the comic</a>`,
    `<a class="btn-quiet" href="../../cheatsheets/${c.slug}/">cheat sheet</a>`,
    c.public && `<a class="btn-quiet" href="${GITHUB}${c.repo}">GitHub</a>`,
  ].filter(Boolean).join('');
  const button = first ? `<a class="btn hand start" href="${first.path}" data-next="${next.path}" data-next-title="${next.title}">start: ${first.title}&nbsp;&rarr;</a>`
    : `<a class="btn hand" href="${ASK}">ask Mark for the repo&nbsp;&rarr;</a>`;
  return `  <div class="hero">
    <div>
      <h1><span class="hi">${esc(c.title)}</span></h1>
      <p class="lede">${esc(c.description)}</p>
    </div>
    <img src="../covers/${c.slug}.webp" width="480" height="640" alt="">
    <div class="actions">
      <p class="meta">${countsLine(counts, { stages: 'stage', lessons: 'lesson', exercises: 'exercise' })}</p>
      ${button}
      <span>${quiet}</span>
    </div>
  </div>
${first ? '  <p class="meta phone-only">exercises need a laptop: read here, run later</p>\n' : ''}`;
}

// "Before this", "What you need" and "Start" for the page at courses/<slug>/
export function blocks(c) {
  const title = slug => courses.find(o => o.slug === slug)?.title ?? slug;
  const before = (c.prerequisites ?? []).map(p => `<a href="../${p}/">${esc(title(p))}</a>`).join(', ');
  const note = c.startNote ? `    <p>${esc(c.startNote)}</p>\n` : '';
  const run = (c.start ?? ['uv sync', 'uv run ' + c.command]).map(esc).join('\n');
  const start = c.public ? `${note}    <pre><code>${esc(INSTALL + c.repo)}
cd ${esc(c.repo)}
uv run ${esc(c.command)}</code></pre>
    <p>Or clone it yourself:</p>
    <pre><code>git clone ${GITHUB}${esc(c.repo)}.git
cd ${esc(c.repo)}
${run}</code></pre>
    <p>The code is in <a href="${GITHUB}${esc(c.repo)}">${esc(c.repo)} on GitHub</a>.</p>`
    : `    <p><strong>The repo of this course is private.</strong> <a href="${ASK}">Ask Mark for access</a>. Then clone it, and in its folder run:</p>
${note}    <pre><code>${run}</code></pre>`;
  // open in the HTML; site.js closes it on a narrow screen
  return `  <details class="run" id="start" open>
    <summary><h2>How to run the exercises</h2></summary>
    <h3>Before this</h3>
    <p>${before || 'Nothing, start here.'}</p>
    <h3>What you need</h3>
    <ul>
${(c.needs ?? []).map(n => `      <li>${esc(n)}</li>`).join('\n')}
    </ul>
    <h3>Start</h3>
    <p>The exercises run and are checked on your own computer.</p>
${start}
  </details>`;
}
