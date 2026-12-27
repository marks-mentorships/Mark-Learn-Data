// Check what site.js does on the course and lesson pages: the ticks and the "continue" link, the keys n and p, and
// the copy buttons.
// Usage: node tools/check-lessons.mjs [site URL, default https://marklearndata.com]
//        for this folder: python3 -m http.server 8000, then give http://localhost:8000
//
// Needs Node 22 and the Playwright browser, like tools/shots.mjs. Run it after a change to site.js.
//   1. At 1280 and 390 px, a new reader sees "start" on a course page and on the catalogue, and no link on the home page.
//      An opened lesson is where to continue, and it is not read yet,
//      not even when its end shows at once: then it takes 5 seconds. Two lessons read to the end give two ticks and a
//      link to the third: after Back, after a reload and in another tab. The home page links the course opened last; a
//      lesson that is only looked up again changes nothing. After the last lesson the link goes to the newest place
//      that was not read, and when all are read it goes to the next course. Back to a lesson moves the place back. A lesson that is no
//      longer in the course is not linked. The catalogue continues where the home page does, says how much of a course
//      was read, and offers the first course that is not finished. A course page opens only the stage the reader is in,
//      counts what was read in it, and keeps what the reader opens. Without scripts every stage is open.
//      The pages for the other system (Mac or Windows) are not left to read: without them a course is finished too.
//   2. n and p go to the next and the previous lesson. They do nothing with a modifier key, in a field, or in the
//      middle of a quiz that is answered with the keyboard.
//   3. With localStorage blocked, full or broken the pages work, only without the ticks and the link.
//   4. Every copy button of every page gives what the reader types, for a Mac and for Windows: no prompt, no output,
//      no comment that zsh would trip over, and nothing that bash and zsh both refuse to read. A block with several
//      prompts has no button: one Enter would run "look first" and "then delete" together. Text that is selected by
//      hand does not get the word on the button.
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
  // the browser drops the fade between two pages when it is busy and reports that as an error; the page itself is fine
  page.on('pageerror', e => e.message.startsWith('Transition was aborted') || errors.push(`${page.url()}: ${e.message}`));
  return { page, open: path => page.goto(site + path), link: page.getByRole('link', { name: /^continue: / }), start: page.locator('a.start') };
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
  const { page, open, link, start } = await reader(width);
  const starts = async (text, path) => assert.deepEqual(await start.evaluate(a => [a.textContent.replaceAll('\u00a0', ' '), a.pathname]), [text + ' →', path]);
  const shows = async (ticks, next) => {
    assert.equal(await page.locator('.read').count(), ticks);
    assert.deepEqual(await link.evaluateAll(links => links.map(a => a.pathname)), next ? [next] : []);
  };
  await open('/');
  await shows(0);
  await open('/courses/');
  await starts('start with 1. Terminal', '/courses/terminal/');
  assert.deepEqual([await page.locator('.seen:visible').count(), await page.locator('.first:visible').count()], [0, 1]);
  await open('/courses/sql/');
  await shows(0);
  await starts('start: Welcome to SQL', lessons[0]);
  const openStages = () => page.locator('.stage').evaluateAll(all => all.flatMap((stage, i) => stage.open ? [i] : []));
  assert.deepEqual(await openStages(), [0]);
  assert.equal(await page.locator('#start').evaluate(run => run.open), width >= 900);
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
  assert.deepEqual(await openStages(), [1], 'only the stage of the next lesson is open');
  assert.equal(await page.locator('.stage .meta').first().textContent(), '2 of 2 read');
  await page.locator('.stage summary').first().click();
  await page.evaluate(() => dispatchEvent(new Event('pageshow')));
  assert.deepEqual(await openStages(), [0, 1], 'a stage the reader opened stays open');
  await open(terminal[0]);
  await open(lessons[0]); // to look something up
  await open('/');
  await shows(0, terminal[0]);
  assert.match(await link.textContent(), /^continue: Terminal · /);
  await open('/courses/');
  await shows(0, terminal[0]);
  assert.deepEqual(await page.locator('.seen:visible').allTextContents(), ['2 of 20 lessons read']);
  assert.equal(await page.locator('.first:visible').count(), 0);
  await open(lessons.at(-1));
  await readToEnd(page);
  await page.locator('.pager [rel=next]').click(); // the next course
  await page.waitForURL(/\/courses\/[\w-]+\/index\.html$/);
  await open('/courses/sql/');
  await shows(3, lessons[2]);
  // the browser's page cache: Back shows a page as it was left, without a load. Here the next lesson is open in another tab
  const back = data => page.evaluate(data => { if (data) localStorage.lessons = data; dispatchEvent(new Event('pageshow')); }, data);
  await link.click();
  await page.waitForURL('**' + lessons[2]);
  const next = await page.context().newPage();
  await next.goto(site + lessons[3]);
  await next.close();
  await back();
  await open('/courses/sql/');
  await shows(3, lessons[2]);
  const stored = (last, read) => JSON.stringify({ last: last.map(path => ({ path, title: 'T', course: 'C' })), read: Object.fromEntries(read.map(path => [path, 1])) });
  await back(stored(lessons, lessons));
  await shows(lessons.length);
  await starts('next: Python for data', '/courses/python/index.html');
  await back(stored(terminal, [...terminal, '/courses/terminal/lessons/gone.html']));
  await open('/courses/');
  await starts('start with 2. Git and GitHub', '/courses/git-github/');
  assert.deepEqual(await page.locator('.seen:visible').allTextContents(), ['36 of 36 pages read']);
  await open('/courses/sql/');
  await back(stored(['/courses/sql/lessons/gone.html', terminal[0], lessons[0]], [lessons[0]]));
  await shows(1, lessons[1]);
  await page.reload();
  await open('/');
  await shows(0, terminal[0]);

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
  const box = page.locator('.sql-box').first(), sql = await box.inputValue(); // courses/sql/run.js
  await box.focus();
  for (const key of ['n', 'p']) await stays(key, 'in a SQL box');
  assert.equal((await box.inputValue()).length, sql.length + 2);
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
  console.log(`${width} px: two lessons read, two ticks, continue with the third, also after the last, and the next course when all are read; n and p go on and back`);

  const store = data => { try { localStorage.setItem('lessons', data); } catch { /* full */ } };
  for (const [what, before, value] of [
    ['blocked', () => Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); } })],
    ['full', () => { for (let size = 2 ** 23; size; size >>= 1) try { localStorage.setItem('fill' + size, 'x'.repeat(size)); } catch { /* the rest is smaller */ } }],
    ...['x', 'null', '5', '{}', '{"last":{},"read":{}}', '{"last":[null,5,{},{"path":5,"title":"T"}],"read":[]}', '{"last":[null,5,{},{"path":5,"title":"T"}],"read":{}}'].map(data => [data, store, data]),
  ]) {
    const { page, open, link, start } = await reader(width, before, value);
    for (const path of ['/', '/courses/', '/courses/sql/']) {
      await open(path);
      assert.equal(await link.count() + await page.locator('.read').count(), 0, `${path} with localStorage: ${what}`);
      if (path !== '/') assert.match(await start.textContent(), /^start/, `${path} with localStorage: ${what}`);
    }
    await open(lessons[0]);
    await page.keyboard.press('End');
    await page.keyboard.press('n');
    await page.waitForURL('**' + lessons[1]);
    await page.context().close();
  }
  console.log(`${width} px: localStorage blocked, full or broken: the pages work, without a link`);
}

// Terminal has 3 pages for each system. A reader who leaves out those of the other one goes on to the next course.
for (const [platform, reads, leaves] of [['MacIntel', 'Mac', 'Windows (WSL)'], ['Win32', 'Windows (WSL)', 'Mac'], ['iPhone', 'Mac', 'Windows (WSL)'], ['MacIntel', 'Windows (WSL)', 'Mac']]) {
  const { page, open, start } = await reader(390, platform => Object.defineProperty(navigator, 'platform', { value: platform }), platform);
  const says = async (path, text) => {
    await open(path);
    assert.equal((await start.textContent()).replaceAll('\u00a0', ' '), text + ' →', `${platform}, reads ${reads}: ${path}`);
  };
  await open('/courses/terminal/');
  const pagesFor = tag => page.locator('.stage li > a', { has: page.getByText(tag, { exact: true }) }).evaluateAll(links => links.map(a => a.pathname));
  const others = await pagesFor(leaves), mine = terminal.filter(path => !others.includes(path));
  assert.deepEqual([others.length, mine.length], [3, 33]);
  const title = path => page.locator(`a[href="${path.replace('/courses/terminal/', '')}"] > span`).first().textContent();
  const last = await title(mine.at(-1));
  const read = paths => page.evaluate(paths => { // each opened page is a place, the skipped ones too, as the pager leaves them
    localStorage.lessons = JSON.stringify({ last: paths.last.map(path => ({ path, title: 'T', course: 'Terminal' })), read: Object.fromEntries(paths.read.map(path => [path, 1])) });
  }, paths);
  await read({ last: others, read: mine.slice(0, -1) });
  await says('/courses/terminal/', 'continue: ' + last);
  await says('/courses/', 'continue: 1. Terminal');
  assert.deepEqual([await page.locator('.seen:visible').allTextContents(), await page.locator('.first:visible').count()], [['32 of 33 pages read'], 0]);
  await open(mine.at(-1));
  await readToEnd(page);
  await says('/courses/', 'start with 2. Git and GitHub');
  assert.deepEqual([await page.locator('.seen:visible').allTextContents(), await page.locator('.first:visible').count()], [['33 of 33 pages read'], 0]);
  await says('/courses/terminal/', 'next: Git and GitHub');
  assert.ok((await page.locator('.stage .meta').allTextContents()).every(text => /^(\d+) of \1 read$/.test(text)), 'every stage is read');
  console.log(`${platform}: Terminal without the ${leaves} pages is finished, and the next course is Git and GitHub`);
  if (platform !== 'iPhone') continue;
  await open('/courses/');
  const all = await page.locator('.seen').evaluateAll(list => list.flatMap(seen => Array.from({ length: parseInt(seen.dataset.of, 10) }, (_, i) => new URL(`lessons/${i}.html`, seen.closest('li').querySelector('h3 a').href).pathname)));
  await read({ last: [], read: all });
  await open('/courses/');
  assert.match(await start.textContent(), /^next: /, 'every course is read');
  assert.equal(await page.locator('.first:visible').count(), 0);
}

const plain = await browser.newPage({ javaScriptEnabled: false });
await plain.goto(site + '/courses/sql/');
assert.equal(await plain.locator('.stage li > a:visible').count(), lessons.length, 'without scripts every lesson shows');
await plain.close();

const pwd = await reader(1280);
await pwd.page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
await pwd.open('/courses/terminal/lessons/stage1/pwd_ls_cd.html');
await pwd.page.locator('.copy').first().click();
await pwd.page.getByRole('status').getByText('copied').waitFor({ state: 'attached' });
assert.equal(await pwd.page.evaluate(() => navigator.clipboard.readText()), 'pwd');
const box = await pwd.page.locator('.cmd').first().boundingBox(); // select it by hand, a little too far
await pwd.page.mouse.move(box.x + 18, box.y + 20);
await pwd.page.mouse.down();
await pwd.page.mouse.move(box.x + 150, box.y + box.height + 8, { steps: 5 });
await pwd.page.mouse.up();
await pwd.page.keyboard.press('ControlOrMeta+c');
assert.equal(await pwd.page.evaluate(() => navigator.clipboard.readText()), '$ pwd\n/Users/sam/projects\n');
await pwd.open('/courses/terminal/lessons/stage3/find.html');
assert.deepEqual([await pwd.page.locator('pre', { hasText: 'look first' }).count(), await pwd.page.locator('.cmd', { hasText: 'look first' }).count()], [1, 0], 'a copy button on "look first, then delete"');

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
          assert.ok(rows[at] !== undefined && (!prompts || (i ? lines[i - 1].endsWith('\\') : PROMPT.test(rows[at]))), 'not one command to type: ' + where);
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
