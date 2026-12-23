// What a course page says about starting the course, and which repos are private.
// Shared by build-catalogue.mjs and sync-lessons.mjs, so the two cannot disagree.
import { readFileSync } from 'node:fs';

export const GITHUB = 'https://github.com/marks-mentorships/';
export const INSTALL = 'uvx --from git+' + GITHUB + 'learn_engine@v0.1.2 learn install ';
export const ASK = 'https://markmentorship.com/#note';

export const { courses, webLessons } = JSON.parse(readFileSync(new URL('./courses.config.json', import.meta.url), 'utf8'));

// regex source that matches the name of any private repo: nothing on the site may link to one
export const PRIVATE = `learn_(?:${courses.filter(c => !c.public).map(c => c.repo.replace(/^learn_/, '')).join('|')})`;

export const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);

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
  return `  <aside class="run">
    <h2>Before this</h2>
    <p>${before || 'Nothing, start here.'}</p>
    <h2>What you need</h2>
    <ul>
${(c.needs ?? []).map(n => `      <li>${esc(n)}</li>`).join('\n')}
    </ul>
    <h2>Start</h2>
    <p>The exercises run and are checked on your own computer.</p>
${start}
  </aside>`;
}
