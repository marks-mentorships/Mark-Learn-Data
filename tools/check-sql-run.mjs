// Check that the SQL lessons run their queries in the browser (courses/sql/run.js).
// Usage: node tools/check-sql-run.mjs [site URL, default https://marklearndata.com]
//        for this folder: python3 -m http.server 8000, then give http://localhost:8000
//
// Needs Node 22 and the Playwright browser, like tools/shots.mjs, and the network: the page loads DuckDB-WASM
// from jsDelivr. Run it after a change to run.js, to its DuckDB-WASM version or to the course's data.
//   1. At 1280 and 390 px, on stage1/select_from.html: the first query gives the 4 rows of the lesson, LIMIT 2
//      gives 2, a wrong column gives DuckDB's error, several statements run once each and in order, and a
//      7-column result scrolls inside the page. A statement that changes the tables says that all boxes share
//      them. A second run does not tick the lesson as read. A query that never ends gets a stop button: with the
//      keyboard alone it stops that query and one that waits behind it, no box goes on asking for a reload, and the
//      next run has fresh tables. The lesson's printed result is part of the box: open before a run, folded once the
//      run shows a result, open again after an error. Cmd or Ctrl+Enter runs, reset puts the query back, placeholder
//      rows show while DuckDB loads, and paper gets no buttons. With jsDelivr or only its wasm file blocked, the page says that DuckDB did not load.
//   2. Every query of every lesson gives what the lesson prints under it: the same rows (in the same order when
//      the query has ORDER BY), or the same error. A query with nothing comparable under it (a plan, no result)
//      only has to run. None of them says that it changed the tables.
// Prints one line per difference. Exit code 1 when a check fails.
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium } from 'playwright';

const site = (process.argv[2] ?? 'https://marklearndata.com').replace(/\/+$/, '');
const lessons = join(resolve(import.meta.dirname, '..'), 'courses/sql/lessons');
const browser = await chromium.launch();
const said = (block, words) => block.locator('[role=status]', { hasText: words }).waitFor({ timeout: 120_000 });

for (const width of [1280, 390]) {
  const page = await browser.newPage({ viewport: { width, height: 800 } });
  await page.goto(`${site}/courses/sql/lessons/stage1/select_from.html`);
  const first = page.locator('.sql-run').first(), box = first.locator('textarea'), run = first.getByRole('button', { name: 'run' });
  const lesson = first.locator('.sql-lesson'), reset = first.getByRole('button', { name: 'reset' });
  const folded = async (open, words) => assert.deepEqual([await lesson.evaluate(d => d.open), await lesson.locator('summary').textContent()], [open, words]);
  await folded(true, 'expected result');
  assert.equal(await reset.count(), 0, 'no reset button before a change');
  const waited = await first.evaluate(async cell => { // what the reader sees 100 ms after the click
    cell.querySelector('button').click();
    await new Promise(next => setTimeout(next, 100));
    return [cell.querySelector('.sql-wait').offsetHeight > 0, cell.querySelector('[role=status]').textContent];
  });
  assert.deepEqual(waited, [true, 'Loading DuckDB: about 7 MB, the first time only…']);
  await said(first, /^4 rows$/);
  await folded(false, 'the lesson’s result');
  assert.ok(await first.locator('.sql-wait').isHidden());
  assert.deepEqual(await first.locator('tbody tr').first().locator('td').allTextContents(), ['Old Quarter Loft', '42.00']);
  assert.equal(await first.locator('tbody tr').count(), 4);
  await box.fill((await box.inputValue()).replace('LIMIT 4', 'LIMIT 2'));
  await box.press('ControlOrMeta+Enter');
  await said(first, /^2 rows$/);
  assert.equal(await first.locator('tbody tr').count(), 2);
  await box.fill('SELECT titel FROM listings;');
  await run.click();
  await said(first, /could not run/);
  assert.match(await first.locator('.sql-out pre').textContent(), /Binder Error.*titel/);
  await folded(true, 'the lesson’s result');
  await reset.click();
  await folded(true, 'expected result');
  assert.match(await box.inputValue(), /LIMIT 4;$/);
  assert.equal(await first.locator('.sql-out > *').count() + await reset.count(), 0, 'reset takes the result and itself away');
  await page.emulateMedia({ media: 'print' });
  assert.equal(await page.locator('.sql-run button:visible').count(), 0, 'no buttons on paper');
  await page.emulateMedia({ media: 'screen' });
  // a ";" in a string or a comment ends nothing, and the DELETE is undone: 321 payments, 0 inside the transaction
  await box.fill("SELECT 'é;' AS a; -- not; here\nBEGIN; DELETE FROM payments; SELECT COUNT(*) AS n FROM payments; ROLLBACK;");
  await run.click();
  await said(first, /^Done$/);
  assert.deepEqual(await first.locator('td').allTextContents(), ['é;', '321', '0']);
  // what one box leaves behind, the next one finds: the page says so, also when a later statement fails, but only then
  const shared = '. All boxes on this page share the same tables. Reload the page to get them back as they were.';
  for (const [sql, words] of [
    ['DELETE FROM payments WHERE id = 1;', 'Done' + shared],
    ['DELETE FROM payments WHERE id = 2; SELEC 1;', 'DuckDB could not run that' + shared],
    ['EXPLAIN ANALYZE DELETE FROM payments WHERE id = 3;', 'Done' + shared], // it runs what it explains
    ['WITH old AS (SELECT 4 AS id) DELETE FROM payments WHERE id IN (FROM old);', 'Done' + shared],
    ['BEGIN;', 'Done' + shared],
    ["SELECT CAST('x' AS INTEGER);", 'DuckDB could not run that' + shared], // an error while BEGIN is open: every query fails now
    ['ROLLBACK;', 'Done'],
    ['BEGIN; WITH old AS (SELECT 5 AS id) DELETE FROM payments WHERE id IN (FROM old); ROLLBACK;', 'Done'],
    ['DELETE FROM payments WHERE id = 5; BEGIN; DELETE FROM payments; ROLLBACK;', 'Done' + shared], // the first DELETE stays
    ["WITH a AS (SELECT 'delete from a' AS b) -- merge into one\nSELECT b FROM a; -- update", '1 row'],
    ["EXPLAIN ANALYZE SELECT 'delete' AS a;", 'Done'],
    ['EXPLAIN DELETE FROM payments;', 'Done'],
    ['SELEC 1;', 'DuckDB could not run that:'],
  ]) {
    await box.fill(sql);
    await run.click();
    await first.getByText(words, { exact: true }).waitFor({ timeout: 120_000 });
    assert.equal(await first.locator('.sql-out pre').count(), words.startsWith('DuckDB') ? 1 : 0, sql);
  }
  const star = page.locator('.sql-run').nth(1); // SELECT * FROM listings: 7 columns
  await star.getByRole('button', { name: 'run' }).click();
  await said(star, /^3 rows$/);
  const [fits, scrolls] = await star.locator('table').evaluate(t => [document.documentElement.scrollWidth <= innerWidth, t.scrollWidth > t.clientWidth]);
  assert.ok(fits && (scrolls || width > 390), `${width} px: the page is no wider than the screen, and on a phone the 7 columns scroll in their box`);
  // run a long result again from its last row: were the page shorter for a moment, site.js would count the lesson as read to its end
  await box.fill('SELECT * FROM bookings;');
  await run.click();
  await said(first, /^240 rows$/);
  await first.locator('.sql-out').evaluate(out => out.scrollIntoView({ block: 'end' }));
  await page.keyboard.press('Enter'); // the focus is still on run
  await said(first, /^240 rows$/);
  assert.deepEqual(await page.evaluate(() => JSON.parse(localStorage.lessons).read), {}, `${width} px: a second run ticked the lesson`);
  await page.close();

  // one box changes the tables, the next run never ends, a third box waits behind it, and there is only a keyboard
  const stuck = await browser.newPage({ viewport: { width, height: 800 } });
  await stuck.goto(`${site}/courses/sql/lessons/stage1/select_from.html`);
  const [one, two, changer] = [0, 1, 2].map(i => stuck.locator('.sql-run').nth(i)), focused = () => stuck.evaluate(() => document.activeElement.textContent);
  await changer.locator('textarea').fill('DELETE FROM payments;');
  await changer.getByRole('button', { name: 'run' }).click();
  await said(changer, /^Done\. All boxes/);
  await one.locator('textarea').fill('SELECT COUNT(*) FROM bookings a, bookings b, bookings c, bookings d, bookings e;');
  await stuck.keyboard.press('Tab');
  await stuck.keyboard.press('Enter');
  await said(one, /^Still running\. Press stop to end it\.$/);
  await two.getByRole('button', { name: 'run' }).click();
  await said(two, /^Still running/);
  assert.ok(await stuck.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${width} px: the stop button fits the screen`);
  await one.getByRole('button', { name: 'run' }).focus();
  await stuck.keyboard.press('Tab');
  assert.equal(await focused(), 'stop');
  await stuck.keyboard.press('Enter');
  for (const block of [one, two]) await said(block, /^Stopped\. The next run starts with fresh tables\.$/);
  await said(changer, /^Done$/); // the tables are as they were: no reload needed
  assert.equal(await stuck.getByRole('button', { name: 'stop' }).count(), 0, 'no stop button when nothing runs');
  assert.equal(await focused(), 'run');
  await one.locator('textarea').fill('SELECT COUNT(*) AS n FROM payments;');
  await stuck.keyboard.press('Tab');
  await stuck.keyboard.press('Enter');
  await said(one, /^1 row$/);
  assert.equal(await one.locator('td').textContent(), '321');
  assert.equal(await focused(), 'run', 'the run button keeps the focus, so Enter runs the query again');
  await stuck.close();

  for (const blocked of ['https://cdn.jsdelivr.net/**', '**/*.wasm']) {
    const offline = await browser.newPage({ viewport: { width, height: 800 } });
    await offline.route(blocked, request => request.abort());
    await offline.goto(`${site}/courses/sql/lessons/stage1/select_from.html`);
    await offline.getByRole('button', { name: 'run' }).first().click();
    await said(offline.locator('.sql-run').first(), /did not load\. .* press run again/);
    assert.ok(await offline.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${width} px: the message fits the screen`);
    await offline.close();
  }
  console.log(`${width} px: 4 rows, then 2 rows, then DuckDB's error, then 5 statements; the wide result stays inside the page; a change says that all boxes share the tables; a query that never ends stops; without DuckDB, a message`);
}

// the lines of a result as the DuckDB CLI prints it: names, types, then one line per row
const printed = text => text.split('\n').filter(line => line.startsWith('│')).map(line => line.slice(1, -1).split('│').map(cell => cell.trim()));
const page = await browser.newPage();
let ran = 0, same = 0, different = 0;
for (const lesson of readdirSync(lessons, { recursive: true }).filter(f => f.endsWith('.html')).sort()) {
  await page.goto(`${site}/courses/sql/lessons/${lesson}`);
  const blocks = await page.evaluate(async () => {
    const done = [];
    for (const block of document.querySelectorAll('.sql-run')) {
      const button = block.querySelector('button');
      button.click();
      while (button.ariaDisabled) await new Promise(next => setTimeout(next, 20));
      done.push({
        sql: block.querySelector('textarea').value,
        status: block.querySelector('[role=status]').textContent,
        error: block.querySelector('.sql-out pre')?.textContent ?? '',
        tables: [...block.querySelectorAll('table')].map(table => [...table.rows].map(row => [...row.cells].map(cell => cell.textContent))),
        under: block.querySelector('.sql-lesson pre')?.textContent ?? '',
        open: block.querySelector('.sql-lesson')?.open,
      });
    }
    return done;
  });
  blocks.forEach(({ sql, status, error, tables, under, open }, i) => {
    ran++;
    const fails = /^\w+ Error:/.test(under); // the lesson shows a query that DuckDB refuses
    let wrong = '';
    if (/did not load|share/.test(status)) wrong = status;
    else if (fails) wrong = error.trim() === under.trim() ? '' : `not the printed error: ${error.split('\n')[0] || status}`;
    else if (error) wrong = error.split('\n')[0];
    else if (under.startsWith('┌')) {
      const [names, , ...rows] = printed(under);
      const order = list => /\bORDER BY\b/i.test(sql) ? list : list.map(String).sort(); // without ORDER BY any order is right
      try {
        assert.equal(tables.length, 1);
        assert.deepEqual([tables[0][0], order(tables[0].slice(1))], [names, order(rows)]);
      } catch {
        wrong = `not the printed rows: ${JSON.stringify(tables[0]?.slice(0, 3))}`;
      }
    }
    if (!wrong && open) wrong = 'the printed result is still open under the result of the run';
    if (fails || under.startsWith('┌')) same += !wrong;
    if (wrong) console.log(`${lesson}, query ${i + 1}: ${wrong}`);
    different += !!wrong;
  });
}
await browser.close();
console.log(`${ran} lesson queries ran; ${same} give what the lesson prints, ${ran - same - different} have nothing to compare, ${different} differ`);
assert.ok(ran, 'no query found: is the site URL right?');
process.exit(different ? 1 : 0);
