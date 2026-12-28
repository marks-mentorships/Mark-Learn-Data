// The chrome every page shares with markmentorship.com: head tags, ecosystem bar, header, mentor call,
// footer and cookie banner. The page builders import it; run directly, it writes the same markup between
// <!-- chrome:* --> marks into the pages edited by hand (home, search, 404, every comic, the deck).
// Usage: node tools/nav.mjs
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = 'https://marklearndata.com/';
const MENTOR = 'https://markmentorship.com/';
const LINKS = [['courses/', 'courses'], ['comics/', 'comics'], ['videos/', 'videos'], ['decks/analytics-stack/', 'deck'], ['cheatsheets/', 'cheat sheets'], ['glossary/', 'glossary'], ['search/', 'search']];

const mark = (name, html) => `<!-- chrome:${name} -->\n${html}\n<!-- /chrome:${name} -->`;
const identity = (up, path) => `<link rel="canonical" href="${SITE}${path}">
<link rel="icon" type="image/png" href="${up}assets/img/favicon.png">
<link rel="preload" href="${up}assets/fonts/architects-daughter-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>`;
const ECO = `<div class="eco-bar hand"><a class="hit" href="${MENTOR}">Mark Mentorship<span class="eco-what"> · 1:1</span></a><a class="hit" href="${SITE}" aria-current="true">Learn Data<span class="eco-what"> · free courses</span></a></div>`;

// up: path from the page to the site root ('./', '../', ...); path: the page's address under the site root
// Goes before the page's own styles, so they can override the shared ones.
export const head = (up, path) => mark('head', `${identity(up, path)}
<link rel="stylesheet" href="${up}site.css">
<script src="${up}consent.js"></script>
<script src="${up}site.js" defer></script>`);

// current: the section the page belongs to, '' for the home page
export const nav = (up, current) => {
  assert.ok(current === '' || LINKS.some(([href]) => href === current), 'nav: unknown section ' + current);
  return mark('top', `<a class="skip-link" href="#content">skip to content</a>
${ECO}
<header class="site-header">
  <a class="brand" href="${up}">
    <img src="${up}assets/img/logo.png" alt="" width="44" height="44">
    <span class="hand">Mark Learn Data</span>
    <span class="brand-short hand" aria-hidden="true">Learn Data</span>
  </a>
  <button id="nav-toggle" class="nav-toggle hand" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="open sections">sections</button>
  <nav id="site-nav" class="site-nav hand" aria-label="Sections">
${LINKS.map(([href, name]) => `    <a href="${up}${href}"${href === current ? ' aria-current="true"' : ''}>${name}</a>`).join('\n')}
  </nav>
  <div class="header-actions">
    <a class="btn hand" href="${MENTOR}">find a mentor</a>
  </div>
</header>
<span id="content"></span>`);
};

export const mentorCall = mark('mentor', `<aside class="mentor-call card hand">
  <p>stuck? work on it with Mark <small>1:1 mentorship to land your first data job: reviews of your profile, resume, portfolio and projects.</small></p>
  <a class="btn" href="${MENTOR}#note">write your note</a>
</aside>`);

const out = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;
export const footer = () => mark('bottom', `<footer class="site-footer hand">
  <span>drawn by hand, like everything else here.</span>
  <nav aria-label="Links">
    <a href="${MENTOR}">mark mentorship</a>
    <a href="${SITE}">learn data</a>
    ${out('https://aehandbook.substack.com/', 'substack')}
    ${out('https://www.youtube.com/@MarkLearnData', 'youtube')}
    ${out('https://github.com/marks-mentorships/Mentorships', 'the playbook')}
    ${out('https://www.linkedin.com/in/minhbphamm/', 'linkedin')}
    ${out('https://minhbpham.com', 'minhbpham.com')}
  </nav>
  <p class="privacy">
    <span>Google Analytics and Microsoft Clarity count visits and record clicks and scrolling, only if you say yes.</span>
    ${out('https://policies.google.com/technologies/partner-sites', "google's policy")}
    ${out('https://privacy.microsoft.com/privacystatement', "microsoft's privacy statement")}
    <button type="button" id="consent-open" class="linklike hand hit">cookie choice</button>
  </p>
</footer>
<div id="consent" class="consent" role="region" aria-label="Cookie choice" hidden>
  <p>Can I count your visit? Google Analytics and Microsoft Clarity show me which parts of this page help. They set cookies only if you say yes.</p>
  <p class="consent-actions">
    <button type="button" class="btn hand" data-consent="yes">yes, count me</button>
    <button type="button" class="btn hand" data-consent="no">no thanks</button>
  </p>
</div>`);

// put the blocks into a hand-written page, replacing the ones from the last run
export function apply(html, { up, path, current, kind }) {
  const out = html.replace(/<!-- chrome:(\w+) -->[\s\S]*?<!-- \/chrome:\1 -->\n/g, '');
  const after = (text, re, block) => {
    assert.match(text, re, path + ': nowhere to put the chrome: ' + re);
    return text.replace(re, m => m + block + '\n');
  };
  const before = (text, re, block) => {
    assert.match(text, re, path + ': nowhere to put the chrome: ' + re);
    return text.replace(re, m => block + '\n' + m);
  };
  const viewport = /<meta name="viewport"[^>]*>\n/, body = /<body[^>]*>\n/;
  // the deck viewer fills the screen: it gets the ecosystem bar and the font only
  if (kind === 'deck') {
    return after(after(out, viewport, mark('head', `${identity(up, path)}\n<link rel="stylesheet" href="${up}eco.css">`)), body, mark('top', ECO));
  }
  let page = after(after(out, viewport, head(up, path)), body, nav(up, current));
  if (kind === 'comic') page = before(page, /[ \t]*<footer>/, mentorCall);
  return before(page, /<\/body>/, footer());
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const comics = readdirSync(join(ROOT, 'comics'), { withFileTypes: true }).filter(d => d.isDirectory());
  const pages = [
    ['', { up: './', current: '' }],
    ['search/', { up: '../', current: 'search/' }],
    ['404.html', { up: '/', current: '' }], // GitHub Pages serves it at any address, so its paths start at the root
    ['decks/analytics-stack/', { up: '../../', current: 'decks/analytics-stack/', kind: 'deck' }],
    ...comics.map(d => [`comics/${d.name}/`, { up: '../../', current: 'comics/', kind: 'comic' }]),
  ];
  for (const [path, page] of pages) {
    const file = join(ROOT, path.endsWith('.html') ? path : path + 'index.html');
    const html = apply(readFileSync(file, 'utf8'), { path, ...page });
    assert.equal(apply(html, { path, ...page }), html, path + ': a second run changes the page');
    writeFileSync(file, html);
  }
  console.log(`site chrome written into ${pages.length} pages`);
}
