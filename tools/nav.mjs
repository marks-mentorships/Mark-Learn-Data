// The site navigation. The page builders import it; run directly, it writes the same markup into the
// pages that are edited by hand (home, search, every comic).
// Usage: node tools/nav.mjs
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const LINKS = [['', 'Home'], ['courses/', 'Courses'], ['comics/', 'Comics'], ['decks/analytics-stack/', 'Deck'], ['glossary/', 'Glossary'], ['search/', 'Search']];

// up: path from the page to the site root ('./', '../', ...); current: the section the page belongs to
export const css = up => `<link rel="stylesheet" href="${up}site.css">`;
export const nav = (up, current) => {
  assert.ok(LINKS.some(([href]) => href === current), 'nav: unknown section ' + current);
  return `<nav class="site" aria-label="Site">${LINKS.map(([href, name]) =>
    `<a href="${up}${href}"${href === current ? ' aria-current="true"' : ''}>${name}</a>`).join('')}</nav>`;
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const comics = readdirSync(join(ROOT, 'comics'), { withFileTypes: true }).filter(d => d.isDirectory());
  const pages = [['index.html', './', ''], ['search/index.html', '../', 'search/'],
    ...comics.map(d => [`comics/${d.name}/index.html`, '../../', 'comics/'])];
  for (const [page, up, current] of pages) {
    const html = readFileSync(join(ROOT, page), 'utf8')
      .replace(/<link rel="stylesheet" href="[./]*site\.css">\n/, '')
      .replace(/<nav class="site"[^\n]*\n/, '')
      .replace('</head>', () => css(up) + '\n</head>')
      .replace(/<body[^>]*>\n/, body => body + nav(up, current) + '\n');
    assert.ok(html.includes(css(up)) && html.includes(nav(up, current)), page + ': no </head> or <body> line');
    writeFileSync(join(ROOT, page), html);
  }
  console.log(`site navigation written into ${pages.length} pages`);
}
