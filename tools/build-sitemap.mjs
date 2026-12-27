// Write sitemap.xml: every served index.html and lesson page, as its https://marklearndata.com/ address.
// Usage: node tools/build-sitemap.mjs
import assert from 'node:assert/strict';
import { readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SKIP = new Set(['tools', 'docs', 'node_modules']);
const pages = dir => readdirSync(join(ROOT, dir), { withFileTypes: true }).flatMap(e =>
  e.isDirectory() ? (e.name.startsWith('.') || SKIP.has(e.name) ? [] : pages(dir + e.name + '/'))
    : e.name === 'index.html' ? (dir === 'decks/' ? [] : [dir]) // decks/ only sends the reader on to the deck
      : /^courses\/[\w-]+\/lessons\//.test(dir) && e.name.endsWith('.html') ? [dir + e.name] : []);

const paths = pages('').sort();
assert.ok(paths.includes('') && paths.includes('courses/'), 'sitemap: home or courses missing');
assert.ok(paths.some(p => p.endsWith('.html')), 'sitemap: lessons missing');
writeFileSync(join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map(p => `  <url><loc>https://marklearndata.com/${p}</loc></url>`).join('\n')}
</urlset>
`);
console.log(`sitemap.xml: ${paths.length} pages`);
