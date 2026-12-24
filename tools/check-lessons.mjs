// Check what site.js does on the course and lesson pages: the ticks and the "continue" link, the keys n and p, and
// the copy buttons.
// Usage: node tools/check-lessons.mjs [site URL, default https://marklearndata.com]
//        for this folder: python3 -m http.server 8000, then give http://localhost:8000
//
// Needs Node 22 and the Playwright browser, like tools/shots.mjs. Run it after a change to site.js.
//   1. At 1280 and 390 px, a new reader sees no link. An opened lesson is where to continue, and it is not read yet,
//      not even when its end shows at once: then it takes 5 seconds. Two lessons read to the end give two ticks and a
//      link to the third: after Back, after a reload and in another tab. The home page links the course opened last; a
//      lesson that is only looked up again changes nothing. After the last lesson of a course nothing is left.
//   2. n and p go to the next and the previous lesson. They do nothing with a modifier key, in a field, or in the
//      middle of a quiz that is answered with the keyboard.
//   3. With localStorage blocked, full or broken the pages work, only without the ticks and the link.
//   4. Every copy button of every page gives what the reader types, for a Mac and for Windows: no prompt, no output,
//      no comment that zsh would trip over, and nothing that bash and zsh both refuse to read.
// Exit code 1 when a check fails.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { chromium } from 'playwright';

const site = (process.argv[2] ?? 'https://marklearndata.com').replace(/\/+$/, '');
const browser = await chromium.launch();
const errors = [];
async function reader(width, before, value) { // a new reader; `before` runs in every page before its scripts
  const context = await browser.newContext({ viewport: { width, height: 900 } });
  if (before) await context.addInitScript(before, value);
  const page = await context.newPage();
  page.on('pageerror', e => errors.push(`${page.url()}: ${e.message}`));
  return { page, open: path => page.goto(site + path), link: page.getByRole('link', { name: /^continue: / }) };
}
const readToEnd = async page => {
  await page.keyboard.press('End');
  await page.waitForFunction(() => location.pathname in JSON.parse(localStorage.lessons).read, null, { timeout: 4000 }); // at once, not after 5 seconds
};

const list = await reader(1280);
const lessonsOf = async course => {
  await list.open(course);
  return list.page.locator('main li > a[href^="lessons/"]').evaluateAll(links => links.map(a => a.pathname));
};
const lessons = await lessonsOf('/courses/sql/'), terminal = await lessonsOf('/courses/terminal/');

for (const width of [1280, 390]) {
  const { page, open, link } = await reader(width);
  const shows = async (ticks, next) => {
    assert.equal(await page.locator('.read').count(), ticks);
    assert.deepEqual(await link.evaluateAll(links => links.map(a => a.pathname)), next ? [next] : []);
  };
  await open('/');
  await shows(0);
  await open('/courses/sql/');
  await shows(0);
  const tab = await page.context().newPage();
  await tab.goto(page.url());
  await page.locator('main li > a').first().click();
  await page.waitForURL('**' + lessons[0]);
  await page.waitForTimeout(5500); // a long look at the top only
  await page.goBack();
  await shows(0, lessons[0]);
  await page.setViewportSize({ width, height: 20000 }); // the end of the lesson shows at once
  await link.click();
  await page.waitForURL('**' + lessons[0]);
  await page.goBack();
  await shows(0, lessons[0]);
  await page.goForward();
  await page.waitForTimeout(5500);
  await page.goBack();
  await shows(1, lessons[1]);
  await page.setViewportSize({ width, height: 900 });
  await open(lessons[1]);
  await readToEnd(page);
  await tab.locator('.read').nth(1).waitFor();
  await tab.close();
  await page.goBack();
  await shows(2, lessons[2]);
  await page.reload();
  await shows(2, lessons[2]);
  await open(terminal[0]);
  await open(lessons[0]); // to look something up
  await open('/');
  await shows(0, terminal[0]);
  assert.match(await link.textContent(), /^continue: Terminal · /);
  for (const last of [lessons.at(-1), terminal.at(-1)]) {
    await open(last);
    await readToEnd(page);
    await page.locator('.pager [rel=next]').click(); // the next course
    await page.waitForURL(/\/courses\/[\w-]+\/index\.html$/);
  }
  await open('/courses/sql/');
  await shows(3);
  await page.evaluate(() => { localStorage.clear(); dispatchEvent(new Event('pageshow')); }); // a page from the browser's page cache
  await shows(0);

  const stays = async (key, why) => {
    await page.evaluate(() => { window.here = true; });
    await page.keyboard.press(key);
    await page.waitForTimeout(300);
    assert.ok(await page.evaluate(() => window.here), `${key} left the page ${why}`);
  };
  const goes = async (key, lesson) => {
    await page.keyboard.press(key);
    await page.waitForURL('**' + lesson);
  };
  await open(lessons[1]);
  await goes('p', lessons[0]);
  await stays('p', 'before the first lesson');
  await goes('n', lessons[1]);
  for (const key of ['Shift', 'Control', 'Alt', 'Meta']) await stays(key + '+n', 'with a modifier key');
  await page.evaluate(() => { const box = document.createElement('textarea'); document.querySelector('main').prepend(box); box.focus(); });
  for (const key of ['n', 'p']) await stays(key, 'in a field');
  assert.equal(await page.locator('textarea').inputValue(), 'np');
  const questions = await page.locator('.q').all();
  assert.ok(questions.length > 1, 'this check needs a lesson with a quiz');
  for (const question of questions) {
    await question.locator('.choice').first().focus();
    await stays('n', 'in the middle of the quiz');
    await page.keyboard.press('Enter');
    if (question !== questions.at(-1)) await stays('n', 'in the middle of the quiz');
  }
  await goes('n', lessons[2]);
  await goes('p', lessons[1]);
  await page.locator('.choice').first().click();
  await goes('n', lessons[2]);
  console.log(`${width} px: two lessons read, two ticks, continue with the third, and nothing after the last; n and p go on and back`);

  const store = data => { try { localStorage.setItem('lessons', data); } catch { /* full */ } };
  const place = path => ({ path, title: 'T', course: 'C' });
  for (const [what, before, value] of [
    ['blocked', () => Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); } })],
    ['full', () => { for (let size = 2 ** 23; size; size >>= 1) try { localStorage.setItem('fill' + size, 'x'.repeat(size)); } catch { /* the rest is smaller */ } }],
    ...['x', 'null', '5', '{}', '{"last":{},"read":{}}', '{"last":[null,5,{},{"path":5,"title":"T"}],"read":[]}', '{"last":[null,5,{},{"path":5,"title":"T"}],"read":{"5":5}}'].map(data => [data, store, data]),
    ['a circle', store, JSON.stringify({ last: [place('/a')], read: { '/a': place('/b'), '/b': place('/a') } })],
  ]) {
    const { page, open, link } = await reader(width, before, value);
    for (const path of ['/', '/courses/sql/']) {
      await open(path);
      assert.equal(await link.count() + await page.locator('.read').count(), 0, `${path} with localStorage: ${what}`);
    }
    await open(lessons[0]);
    await page.keyboard.press('End');
    await page.keyboard.press('n');
    await page.waitForURL('**' + lessons[1]);
    await page.context().close();
  }
  console.log(`${width} px: localStorage blocked, full or broken: the pages work, without a link`);
}

const pwd = await reader(1280);
await pwd.page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
await pwd.open('/courses/terminal/lessons/stage1/pwd_ls_cd.html');
await pwd.page.locator('.copy').first().click();
await pwd.page.getByRole('status').getByText('copied').waitFor({ state: 'attached' });
assert.equal(await pwd.page.evaluate(() => navigator.clipboard.readText()), 'pwd');

const PROMPT = /^(\$|PS>) /, courses = resolve(import.meta.dirname, '../courses');
const pages = ['', ...readdirSync(courses, { recursive: true }).filter(file => file.endsWith('.html') && file !== 'index.html')].map(file => '/courses/' + file);
for (const [platform, other] of [['MacIntel', '# WSL'], ['Win32', '# Mac']]) {
  const { page, open } = await reader(1280, platform => {
    Object.defineProperty(navigator, 'platform', { value: platform });
    window.copied = [];
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: async text => window.copied.push(text) } });
  }, platform);
  await page.route(/\.(png|webp|woff2)$/, request => request.abort());
  let count = 0;
  for (const path of pages) {
    await open(path);
    const blocks = await page.locator('.cmd').evaluateAll(all => all.map(block => {
      block.querySelector('.copy').click();
      return [block.querySelector('code').textContent, window.copied.at(-1)];
    }));
    for (const [shown, copied] of blocks) {
      const where = `${path}, ${platform}:\n${copied}`, rows = shown.split('\n'), prompts = rows.some(row => PROMPT.test(row));
      count++;
      assert.ok(copied, 'nothing to copy: ' + where);
      if (!prompts && shown.includes('<<')) assert.equal(copied, shown.trim(), 'a here-document stays as it is: ' + where);
      else {
        const lines = copied.split('\n');
        for (const [i, line] of lines.entries()) {
          const at = rows.findIndex(row => row.replace(PROMPT, '').startsWith(line));
          assert.ok(rows[at] !== undefined && (!prompts || PROMPT.test(rows[at]) || lines[i - 1]?.endsWith('\\')), 'not something to type: ' + where);
          assert.ok(!line || !(rows[at] + (rows[at - 1]?.match(/^#.*/) ?? '')).includes(other), 'for the other system: ' + where);
          assert.doesNotMatch(line, /^(\$|PS>) |(^|\s)# /, 'a prompt or a comment: ' + where);
        }
      }
      const code = copied.replace(/<\w+>/g, 'NAME') + '\n'; // <file> stands for a name
      assert.ok(shown.startsWith('PS> ') || ['bash', 'zsh'].some(shell => !spawnSync(shell, ['-n'], { input: code }).status), 'not a whole command: ' + where);
    }
  }
  assert.ok(count, 'no copy button found: is the site URL right?');
  console.log(`${platform}: ${count} copy buttons on ${pages.length} pages give only what is typed`);
}
await browser.close();
assert.deepEqual(errors, [], 'script errors');
