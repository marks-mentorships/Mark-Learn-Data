// Check what site.js does on the course and lesson pages: the ticks and the "continue" link, the keys n and p,
// the card at the end of a lesson, the quiz, the enlarged pictures, and the copy buttons.
// Usage: node tools/check-lessons.mjs [site URL, default https://marklearndata.com]
//        for this folder: python3 -m http.server 8000, then give http://localhost:8000
//
// Needs Node 22 and the Playwright browser, like tools/shots.mjs. Run it after a change to site.js or courses/quiz.js.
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
//   5. The card at the end of a lesson: a mark per page of the stage, how many are read, and a next button for a finger.
//      Pages for the other system are not in it: the next button goes past them, and without them the stage is done.
//      The quiz strikes a wrong first pick and gives one more try: the answer shows after the second pick, at once for a
//      question with two choices, and for an answer kept before there was a second try. It counts the answers, then the
//      right ones and those right at the first try, keeps the picks for the next visit, and starts again on request, in a
//      new order where the explanation names no letter.
//      A picture opens on top of the page, large enough to read, and the course map as a whole. Two fingers make it smaller and
//      larger; Esc, a tap and the button close it. Without scripts it is a link. The card is not printed.
//   6. The tutor box (courses/tutor.js) copies a prompt that names the course, its stages, the lesson, the lessons read and the
//      questions missed on the page (right at the second try is missed too), and ends with the state block the reader pasted, which is kept for each course.
//      Without a clipboard the prompt shows, selected. Without scripts and in print there is no box.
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
  let again = 0;
  for (const question of questions) {
    await question.locator('.choice').first().focus();
    await stays('n', 'in the middle of the quiz');
    await page.keyboard.press('Enter');
    if (await question.locator('.choice:enabled').count()) { // a wrong first pick: the focus is on "Try once more."
      again++;
      await stays('n', 'after a wrong first pick');
      await page.keyboard.press('Shift+Tab'); // back to the choices that are still open
      await page.keyboard.press('Enter');
    }
    if (question !== questions.at(-1)) await stays('n', 'in the middle of the quiz');
  }
  assert.ok(again, 'this check needs a question whose first choice is wrong');
  await goes('n', lessons[2]);
  await goes('p', lessons[1]);
  await page.getByRole('button', { name: 'try again' }).click(); // the answers were kept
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
  await says('/', 'start with the first comic');
  assert.ok(await start.isVisible(), `${platform}, reads ${reads}: the home page has nothing to continue, so not a page for the other system`);
  await open('/courses/terminal/');
  assert.ok((await page.locator('.stage .meta').allTextContents()).every(text => /^(\d+) of \1 read$/.test(text)), 'every stage is read');
  for (const [i, path] of mine.slice(0, -1).entries()) {
    if (terminal[terminal.indexOf(path) + 1] === mine[i + 1]) continue;
    await open(path);
    const ways = () => page.locator('.pager a:visible').evaluateAll(links => links.map(a => a.pathname));
    assert.deepEqual(await ways(), [...mine.slice(i ? i - 1 : 0, i), mine[i + 1]], `${platform}, reads ${reads}: the card of ${path}`);
    assert.equal(await page.locator('link[rel=prefetch]').evaluate(link => new URL(link.href).pathname), mine[i + 1], 'the page fetched ahead is the one the button opens');
    assert.match(await page.locator('.count').textContent(), /stage done$/);
    assert.equal(await page.locator('.marks i:visible').count(), await page.locator('.marks i.read').count());
    await page.keyboard.press('n');
    await page.waitForURL('**' + mine[i + 1]);
    assert.equal((await ways())[0], path, 'the way back is the same way');
  }
  console.log(`${platform}: Terminal without the ${leaves} pages is finished, and the next course is Git and GitHub`);
  if (platform !== 'iPhone') continue;
  await open('/courses/');
  const all = await page.locator('.seen').evaluateAll(list => list.flatMap(seen => Array.from({ length: parseInt(seen.dataset.of, 10) }, (_, i) => new URL(`lessons/${i}.html`, seen.closest('li').querySelector('h3 a').href).pathname)));
  await read({ last: [], read: all });
  await open('/courses/');
  assert.match(await start.textContent(), /^next: /, 'every course is read');
  assert.equal(await page.locator('.first:visible').count(), 0);
}

const paths = '/courses/terminal/lessons/stage1/paths.html';
for (const width of [1280, 390]) {
  const context = await browser.newContext({ viewport: { width, height: 844 }, hasTouch: true }), page = await context.newPage();
  page.on('pageerror', e => e.message.startsWith('Transition was aborted') || errors.push(`${page.url()}: ${e.message}`));
  await page.goto(site + paths);
  assert.match(await page.locator('.marks').innerText(), /· 0 of 5 read$/);
  await readToEnd(page);
  assert.match(await page.locator('.marks').innerText(), /· 1 of 5 read$/);
  assert.deepEqual(await page.locator('.marks i').evaluateAll(marks => marks.map(mark => mark.className)), ['', 'here read just-read', '', '', '']);
  const next = await page.locator('.pager [rel=next]').boundingBox(), card = await page.locator('.pager').boundingBox();
  assert.ok(next.height >= 48 && (width > 560 || next.width > card.width - 40), 'the next button is too small');

  // Question 1: wrong twice. Question 2: wrong, then right. The others: right at once.
  const score = page.locator('.score'), questions = await page.locator('.q').all(), all = questions.length;
  const wrong = question => question.locator('.choice:enabled:not([data-correct])').first();
  // what the reader sees of a question: the verdict, the explanation, the struck choices, the choices still open, the answer
  const state = question => question.evaluate(q => {
    const why = q.querySelector('.why'), shows = part => part.getClientRects().length > 0;
    return [shows(why) && why.firstElementChild.textContent, shows(why.lastElementChild), ...['.wrong', '.choice:enabled', '.right'].map(part => q.querySelectorAll(part).length)];
  });
  const choices = await questions[0].locator('.choice').count(), answer = await questions[0].locator('[data-correct] b').textContent();
  assert.ok(all > 2 && choices > 2, 'this check needs three questions, the first with three choices');
  assert.equal(await score.isVisible(), false);
  await wrong(questions[0]).click();
  const once = ['Not quite. Try once more.', false, 1, choices - 1, 0];
  assert.deepEqual(await state(questions[0]), once, 'a wrong first pick is struck, the others stay open, and the answer does not show');
  assert.equal(await score.isVisible(), false, 'a question with a try left is not answered');
  await page.reload();
  assert.deepEqual(await state(questions[0]), once, 'the wrong first pick is gone after a reload');
  await wrong(questions[0]).click();
  assert.deepEqual(await state(questions[0]), [`Not quite. The answer is ${answer}.`, true, 2, 0, 1], 'the second wrong pick shows the answer');
  assert.equal(await score.innerText(), `1 of ${all} answered`);
  await wrong(questions[1]).click();
  await questions[1].locator('[data-correct]').click();
  assert.deepEqual(await state(questions[1]), ['Right.', true, 1, 0, 1], 'right at the second try');
  for (const question of questions.slice(2)) await question.locator('[data-correct]').click();
  const result = `${all - 1} of ${all} right, ${all - 2} at the first try`;
  const picked = () => page.locator('.right, .wrong').allTextContents(), before = await picked();
  assert.ok((await score.innerText()).startsWith(result), await score.innerText());
  await page.reload();
  assert.ok((await score.innerText()).startsWith(result), 'the answers are gone after a reload');
  assert.deepEqual(await picked(), before);
  // answers kept before there was a second try, one letter for each question: the answer shows, as it did then
  await page.evaluate(() => {
    const saved = JSON.parse(localStorage.lessons);
    saved.picks = { [location.pathname]: Object.fromEntries(Array.from(document.querySelectorAll('.q'), (q, i) => [q.dataset.id, q.querySelector(i ? '[data-correct]' : '.choice:not([data-correct])').dataset.key])) };
    localStorage.lessons = JSON.stringify(saved);
  });
  await page.reload();
  assert.deepEqual(await state(questions[0]), [`Not quite. The answer is ${answer}.`, true, 1, 0, 1], 'an answer of an earlier visit got a second try');
  assert.match(await score.innerText(), new RegExp(`^${all - 1} of ${all} right\\s+try again$`), 'the count of an earlier visit changed');
  const order = part => page.locator('.q').evaluateAll((all, part) => all.map(q => Array.from(q.querySelectorAll('.choice'), choice => part ? choice.firstElementChild.textContent : choice.dataset.key).join('')), part);
  const keys = await order(), letters = await order('b');
  await score.getByRole('button', { name: 'try again' }).click();
  assert.ok((await order()).every((mixed, i) => mixed !== keys[i] && [...mixed].sort().join('') === [...keys[i]].sort().join('')), 'try again gives each question a new order of its choices');
  assert.deepEqual(await order('b'), letters, 'the choices are lettered a, b, c from the top');
  await page.reload();
  assert.deepEqual([await score.isVisible(), await page.locator('.choice:disabled').count()], [false, 0], 'try again starts again');

  const finger = await context.newCDPSession(page);
  for (const path of [paths, '/courses/']) {
    await page.goto(site + path);
    const link = page.locator('main a.zoom').first(), dialog = page.locator('dialog'), picture = dialog.locator('img');
    const size = () => picture.evaluate(img => [img.offsetWidth, img.naturalWidth, img.offsetHeight]);
    const opens = async () => {
      await link.click();
      await page.waitForFunction(() => document.querySelector('dialog img')?.style.width);
    };
    await opens();
    const [shown, natural, high] = await size();
    if (path === '/courses/') assert.ok(shown <= width && high <= 844, 'the course map opens whole');
    if (path === paths) assert.ok(shown >= natural / 2, `${path}: ${shown} px of ${natural} is too small to read`);
    const pinch = async (from, to) => {
      const points = apart => [-1, 1].map(side => ({ x: width / 2 + side * apart / 2, y: 400 }));
      await finger.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: points(from) });
      for (let i = 1; i <= 8; i++) await finger.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: points(from + (to - from) * i / 8) });
      await finger.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    };
    await pinch(300, 30);
    const [small] = await size();
    assert.ok(small <= width && small <= shown, `${path}: two fingers show the whole width, not ${small} px`);
    await pinch(100, 200);
    assert.ok((await size())[0] > Math.min(small * 1.3, natural - 1), `${path}: two fingers make the picture larger`);
    await page.keyboard.press('n');
    await page.keyboard.press('Escape');
    await dialog.waitFor({ state: 'detached' });
    assert.ok(await link.evaluate(a => a === document.activeElement), 'the focus goes back to the picture');
    await opens();
    await page.touchscreen.tap(width / 2, 400);
    await dialog.waitFor({ state: 'detached' });
    await opens();
    await dialog.getByRole('button', { name: 'close' }).click();
    await dialog.waitFor({ state: 'detached' });
    assert.equal(new URL(page.url()).pathname, path);
  }
  await page.goto(site + paths + '#start');
  assert.equal(await page.locator('details#start').evaluate(run => run.open), true);
  await page.emulateMedia({ media: 'print' });
  assert.equal(await page.locator('.pager a:visible, .score button:visible, .tutor:visible').count(), 0, 'buttons in print');
  await context.close();
  console.log(`${width} px: the card, the quiz and the enlarged pictures work`);
}

// Two choices leave no second try. A question whose explanation names a letter keeps its order.
const few = await reader(390);
await few.open('/courses/sql/lessons/stage1/select_from.html');
const pair = few.page.locator('.q:not(:has(.choice:nth-of-type(3)))').first();
await pair.locator('.choice:not([data-correct])').click();
assert.match(await pair.locator('.why').innerText(), /^Not quite\. The answer is [ab]\./, 'two choices: the first pick shows the answer');
await few.open('/courses/sql/lessons/stage4/inner_join.html');
const keys = () => few.page.locator('.q').evaluateAll(all => all.map(q => [q.hasAttribute('data-fixed'), Array.from(q.querySelectorAll('.choice'), choice => choice.dataset.key).join('')]));
const set = await keys();
for (const question of await few.page.locator('.q').all()) await question.locator('[data-correct]').click();
await few.page.getByRole('button', { name: 'try again' }).click();
assert.ok(set.some(([fixed]) => fixed) && set.some(([fixed]) => !fixed), 'this check needs a question with a fixed order and one without');
assert.ok((await keys()).every(([fixed, order], i) => fixed === (order === set[i][1])), 'try again gives a new order, but not where the explanation names a letter');
await few.page.context().close();
console.log('the quiz: two choices show the answer at once, and a fixed order stays');

const plain = await browser.newPage({ javaScriptEnabled: false });
await plain.goto(site + '/courses/sql/');
assert.equal(await plain.locator('.stage li > a:visible').count(), lessons.length, 'without scripts every lesson shows');
await plain.goto(site + paths);
assert.equal(await plain.locator('.pager a:visible').count(), 2, 'without scripts the card has a way back and a way on');
assert.match(await plain.locator('article a.zoom').first().getAttribute('href'), /\.webp$/);
assert.deepEqual([await plain.locator('.tutor').count(), await plain.locator('.tutor:visible').count()], [1, 0], 'without scripts the tutor box would do nothing');
await plain.close();

const tutor = await reader(1280), card = tutor.page.locator('.tutor');
await tutor.page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
const prompt = async () => {
  await card.getByRole('button').click();
  await card.getByRole('status').getByText('copied').waitFor({ state: 'attached' });
  return tutor.page.evaluate(() => navigator.clipboard.readText());
};
await tutor.open('/courses/sql/');
const stages = await tutor.page.locator('.stage h2').allTextContents();
await tutor.open(lessons[0]);
const readTitle = await tutor.page.locator('article h1').textContent();
await readToEnd(tutor.page);
await tutor.open(lessons[1]);
const title = await tutor.page.locator('article h1').textContent(), question = tutor.page.locator('.q').first();
assert.deepEqual([await card.isVisible(), await card.locator('details').evaluate(more => more.open)], [true, false]);
const said = async pick => (await pick.textContent()).replace(/\s+/g, ' ').trim().replace(/^\w /, '');
await question.locator('.choice:not([data-correct])').first().click();
await question.locator('[data-correct]').click(); // right at the second try: missed all the same
const both = tutor.page.locator('.q').nth(1).locator('.choice:not([data-correct])');
await both.nth(0).click();
await both.nth(1).click();
const first = await prompt();
assert.ok(first.startsWith(`Be my tutor for the lesson "${title}" of the course SQL on marklearndata.com.`), first.slice(0, 200));
for (const part of [...stages.map(stage => `\n- ${stage}\n`), `\nLesson I am on: "${title}", in ${stages[0]}\n`, `\nLessons I have read:\n- ${readTitle}\n`,
  `\nQuestions I missed on this lesson:\n- ${(await question.locator('legend').textContent()).replace(/^1\. /, '')}\n`, `\n  I picked: ${await said(question.locator('.wrong'))}\n`, `\n  I picked: ${await said(both.nth(0))} and ${await said(both.nth(1))}`, '- "save state" — emit a compact block']) {
  assert.ok(first.includes(part), 'not in the tutor prompt: ' + part);
}
assert.ok(!first.includes('resume from:\n'), 'nothing to resume from yet');
await card.locator('summary').click();
await card.getByRole('textbox').fill('  STATE 1\nline 2 ');
assert.ok((await prompt()).endsWith('\n\nresume from:\nSTATE 1\nline 2'));
await card.getByRole('textbox').press('n'); // typed into the box: the reader stays on the page
await tutor.page.waitForTimeout(300);
assert.equal(new URL(tutor.page.url()).pathname, lessons[1]);
await tutor.open('/courses/sql/');
assert.deepEqual([await card.getByRole('textbox').inputValue(), await card.locator('details').evaluate(more => more.open)], ['  STATE 1\nline 2 n', true], 'the state block is kept for the course');
const whole = await prompt();
assert.ok(whole.startsWith('Be my tutor for the course SQL on marklearndata.com.') && !whole.includes('Lesson I am on') && whole.endsWith('\nline 2 n'), 'the prompt of a course page');
await tutor.open(terminal[0]);
assert.equal(await card.locator('textarea').inputValue(), '', 'another course has another state block');
await tutor.page.context().close();
const bare = await reader(390, () => Object.defineProperty(navigator, 'clipboard', { value: undefined }));
await bare.open(lessons[1]);
await bare.page.locator('.tutor button').click();
await bare.page.locator('.tutor').getByRole('status').getByText('selected').waitFor({ state: 'attached' });
assert.match(await bare.page.evaluate(() => [document.querySelector('.tutor pre').hidden, String(getSelection())].join()), /^false,Be my tutor for the lesson [^]*\n- "resume from:" — followed by/, 'without a clipboard the prompt shows, selected');
await bare.page.context().close();
console.log('the tutor box copies a prompt with the lesson, the lessons read, the questions missed and the pasted state');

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
