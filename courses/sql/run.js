// Run the SQL of a lesson in the page. Every SQL block of the lesson that ends with ";" becomes a box you
// can change, with a run button under it. The first run loads DuckDB-WASM from jsDelivr (about 7 MB) and
// builds the homestay tables from data/: load.sql and the CSV files it names, which tools/sync-lessons.mjs
// copies from the course together with the lessons. The queries run inside the browser. All boxes of a page share
// the tables: a reload, or the stop button of a query that takes long, resets them.
// The result that the lesson prints under a query is part of its box: open until a run shows a result, then folded.
(() => {
  // Pinned to the build that runs DuckDB 2.0.1, the version the course pins in its pyproject.toml. It is a
  // pre-release: the last full release, 1.32.0, runs DuckDB 1.4.3, which rejects a query of the first lesson.
  // After a change, run tools/check-sql-run.mjs: it compares every lesson query with the printed result.
  const DUCKDB = 'https://cdn.jsdelivr.net/npm/@duckdb/duckdb-wasm@1.33.1-dev136.0/+esm';
  const MAX = 1000; // rows shown: a join without ON can be millions of rows
  // a statement that starts like this gives rows, and DuckDB can read it again through query()
  const ROWS = /^[(\s]*(select|with|from|values|table|describe|desc|show|summarize)\b/i;
  // What these statements do is still there for the next box. ROLLBACK takes it back, up to BEGIN.
  // WITH can come before a change or hold one. shortcut: EXECUTE is not seen; add it when a lesson prepares a statement
  const CHANGES = /^(insert|update|delete|merge|truncate|create|drop|alter|copy|begin|start)\b|^with\b.*\b((insert|merge)\b.*\binto|delete\s+from|update\b.*\bset)\b/is;
  const ANALYZE = /^explain\s*(analy[sz]e\b|\([^)]*\banaly[sz]e\b[^)]*\))\s*/i; // runs the statement behind it, a plain EXPLAIN does not
  const SHARED = '. All boxes on this page share the same tables. Reload the page to get them back as they were.';
  const here = document.currentScript.src;
  // an element with these attributes and children; a child that is a string becomes text
  const el = (tag, attributes, ...children) => {
    const node = document.createElement(tag);
    for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
    node.append(...children);
    return node;
  };

  document.head.append(el('style', {}, `
.sql-box { display:block; width:100%; margin:1em 0 8px; padding:12px 14px; border:2px solid var(--ink); border-radius:var(--soft); background:var(--bg); color:var(--ink); font:.9rem/1.6 monospace; white-space:pre; overflow-x:auto; resize:vertical; field-sizing:content; }
.sql-bar { display:flex; flex-wrap:wrap; align-items:center; gap:4px 14px; color:var(--grey); font-size:.95rem; }
.sql-bar span { min-width:0; } /* so a long word in the words wraps on a phone */
.sql-out table, .sql-out pre { margin:12px 0 0; }
.sql-out table { font:.9rem/1.6 monospace; }
.sql-out td { white-space:pre; }
.sql-out .null { color:var(--grey); }
.sql-box:focus-visible, .sql-out table:focus-visible { outline:3px solid var(--violet); outline-offset:2px; }
@media (pointer:coarse) { .sql-box { font-size:16px; } } /* a phone zooms the page into a box with smaller letters */
@media (max-width:560px) { .sql-out th, .sql-out td { padding:4px 6px; } } /* so that two columns fit a phone */
.sql-wait { display:flex; flex-direction:column; justify-content:space-evenly; margin:12px 0 0; padding:0 14px; border:2px solid var(--grey); border-radius:var(--soft); }
.sql-wait i { display:block; height:10px; margin:14px 0; border-radius:var(--soft); background:var(--grey); opacity:.25; }
.sql-wait i:nth-child(even) { width:70%; }
.sql-lesson { margin:0 0 16px; }
.sql-lesson summary { width:fit-content; padding:10px 0; line-height:24px; color:var(--grey); cursor:pointer; }
.sql-lesson summary:hover { color:var(--violet); }
.sql-lesson pre { margin:0; border-style:dashed; } /* dashed: printed by the lesson, not by the run button */
.sql-out table { animation:sql-rise var(--dur-base) var(--ease-out); }
.sql-out pre { animation:sql-shake 300ms var(--ease-out); }
.sql-wait { animation:sql-fade var(--dur-fast) 50ms var(--ease-out) backwards; } /* the delay: a quick run shows no placeholder */
@keyframes sql-fade { from { opacity:0; } }
@keyframes sql-rise { from { opacity:0; transform:translateY(8px); } }
@keyframes sql-shake { 20%, 60% { transform:translateX(-5px); } 40%, 80% { transform:translateX(5px); } }
@media (prefers-reduced-motion:reduce) { .sql-out table, .sql-out pre { animation-name:sql-fade; } }
@media print { .sql-bar, .sql-wait, .sql-lesson:not([open]) { display:none; } }
`));

  let engine; // a promise of { db, conn, stop, stopped }, made by the first run
  let loading = 'Loading DuckDB: about 7 MB, the first time only…'; // what a run says until DuckDB is there, then ''
  async function start() {
    const duckdb = await import(DUCKDB);
    const bundle = await duckdb.selectBundle(duckdb.getJsDelivrBundles());
    const get = async url => {
      const answer = await fetch(url);
      if (!answer.ok) throw new Error(`${url}: ${answer.status}`);
      return answer;
    };
    // Every file is fetched here, where a failure shows: DuckDB's worker waits for ever for one that does
    // not arrive. The worker and its wasm then start from these copies.
    const [script, wasm] = await Promise.all([bundle.mainWorker, bundle.mainModule].map(async url => URL.createObjectURL(await (await get(url)).blob())));
    const load = await (await get(new URL('data/load.sql', here))).text();
    // load.sql reads 'data/<table>.csv': DuckDB gets each of those files under that name
    const files = await Promise.all([...load.matchAll(/'(data\/[\w-]+\.csv)'/g)].map(async ([, file]) => [file, await (await get(new URL(file, here))).text()]));
    const db = new duckdb.AsyncDuckDB(new duckdb.VoidLogger(), new Worker(script));
    await db.instantiate(wasm, bundle.pthreadWorker);
    for (const copy of [script, wasm]) URL.revokeObjectURL(copy);
    await db.open({ query: { castDecimalToDouble: true } }); // for a decimal that is not read through query(), see run()
    for (const [file, text] of files) await db.registerFileText(file, text);
    const conn = await db.connect();
    await conn.query(load);
    // A running query keeps the worker busy, so it hears no request to end: the worker itself has to go, and the
    // answers it owes never come. Each run waits for `stopped` too, which gives the words for the status line.
    let stop;
    const stopped = new Promise(done => {
      stop = () => {
        db.terminate();
        engine = null; // the next run loads DuckDB again, from the browser's cache
        loading = 'Loading DuckDB again…';
        for (const status of document.querySelectorAll('.sql-bar [role=status]')) { // every change is gone: no box asks for a reload
          if (status.textContent.endsWith(SHARED)) status.textContent = status.textContent.slice(0, -SHARED.length);
        }
        done('Stopped. The next run starts with fresh tables.');
      };
    });
    return { db, conn, stop, stopped };
  }

  // Run every statement of sql, put each result or the error in out, and give the words for the status line.
  async function run({ db, conn }, sql, out) {
    let said = 'Nothing to run', changed = false, before = false; // before: was anything changed ahead of BEGIN
    try {
      // DuckDB's own lexer says where a statement ends: a ";" in a string or a comment is not a token.
      // Its offsets count UTF-8 bytes.
      const bytes = new TextEncoder().encode(sql);
      const part = (from, to) => new TextDecoder().decode(bytes.subarray(from, to));
      const { offsets, types } = await db.tokenize(sql);
      const tokens = offsets.filter((offset, i) => types[i] !== 5); // 5 is a comment
      let from = 0;
      for (const end of [...tokens.filter(offset => bytes[offset] === 59), bytes.length]) { // 59 is ";"
        const statement = part(from, end + 1), start = tokens.find(offset => offset >= from && offset < end); // with its ";"
        from = end + 1;
        if (start === undefined) continue; // nothing but comments
        const words = part(start, end);
        const changes = CHANGES.test(words.replace(/--.*|\/\*[^]*?\*\/|'[^']*'/g, '').replace(ANALYZE, '')); // a word in a comment or a string changes nothing
        // Rows are read through query(): DuckDB then writes every value as text itself, so 42.00 stays 42.00,
        // and it stops after MAX rows. A second column of the same name comes back as name_1.
        // It refuses WITH ... DELETE, and after BEGIN a refusal ends the transaction: a change never goes that way.
        let query = !changes && ROWS.test(words);
        let table = query ? await conn.query(`SELECT COLUMNS(*)::VARCHAR FROM query('${statement.replaceAll("'", "''")}') LIMIT ${MAX + 1}`).catch(() => { query = false; }) : undefined;
        // Anything else runs as written, once. So does a query that failed, for an error about the learner's own text.
        // shortcut: such a result (EXPLAIN, PIVOT, INSERT ... RETURNING) is shown with String(), so a date is a
        // number there; format by Arrow type when a lesson needs it
        // shortcut: after BEGIN, a query that fails while it runs (a bad cast) has ended the transaction by the
        // second try, which then only says so; keep the first error when a lesson teaches transactions
        table ??= await conn.query(statement);
        if (/^(begin|start)\b/i.test(words)) before = changed;
        changed = changes || (/^(rollback|abort)\b/i.test(words) ? before : changed);
        const rows = Math.min(table.numRows, MAX);
        said = !query ? 'Done' : table.numRows > MAX ? `The first ${MAX} rows` : rows === 1 ? '1 row' : `${rows} rows`;
        if (!query && !rows) continue; // CREATE, SET, BEGIN: nothing to show
        const columns = table.schema.fields.map((field, i) => table.getChildAt(i));
        const body = el('tbody', {});
        for (let r = 0; r < rows; r++) {
          body.append(el('tr', {}, ...columns.map(column => {
            const value = column.get(r);
            return value == null ? el('td', { class: 'null' }, 'NULL') : el('td', {}, String(value));
          })));
        }
        const head = el('tr', {}, ...table.schema.fields.map(field => el('th', { scope: 'col' }, field.name)));
        out.append(el('table', { tabindex: 0, 'aria-label': 'Result' }, el('thead', {}, head), body)); // tabindex: the keyboard can scroll a wide one
      }
    } catch (e) {
      said = 'DuckDB could not run that:';
      changed ||= /transaction is aborted/.test(e.message); // a BEGIN is open, maybe in another box: now every query fails
      out.append(el('pre', {}, e.message));
    }
    return changed ? said.replace(/:?$/, SHARED) : said;
  }

  let first = true;
  for (const code of document.querySelectorAll('article pre > code.language-sql')) { // the lesson's own blocks
    const sql = code.textContent.trimEnd();
    if (!sql.endsWith(';')) continue; // a piece of a query, such as a lone ORDER BY line: nothing to run
    const box = el('textarea', { class: 'sql-box', rows: sql.split('\n').length, 'aria-label': 'SQL query, you can change it',
      spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', autocorrect: 'off' }, sql);
    const button = el('button', { type: 'button', class: 'btn hand', title: 'Cmd or Ctrl + Enter', 'aria-keyshortcuts': 'Meta+Enter Control+Enter' }, 'run');
    const stop = el('button', { type: 'button', class: 'btn hand', hidden: '' }, 'stop');
    const reset = el('button', { type: 'button', class: 'btn hand', hidden: '' }, 'reset');
    const status = el('span', { role: 'status' }, first ? 'Runs here, in your browser, on a copy of the homestay data. Change the query and run it again.' : '');
    const out = el('div', { class: 'sql-out' });
    const wait = el('div', { class: 'sql-wait', 'aria-hidden': 'true', hidden: '' }, ...Array.from({ length: 4 }, () => el('i', {})));
    const cell = el('div', { class: 'sql-run' }, box, el('div', { class: 'sql-bar' }, button, stop, reset, status), out, wait);
    const under = code.parentNode.nextElementSibling, printed = under?.matches('pre:has(> code.language-text)') ? under : null;
    const label = el('summary', { class: 'hand' }), lesson = el('details', { class: 'sql-lesson' }, label);
    const show = (open, words) => { lesson.open = open; label.textContent = words; };
    show(true, 'expected result');
    first = false;
    button.addEventListener('click', async () => {
      if (button.ariaDisabled) return; // it runs already. Not `disabled`: that takes the focus away from the keyboard
      button.ariaDisabled = 'true';
      cell.style.minHeight = cell.offsetHeight + 'px'; // the page keeps its length: a shorter one would count as read to its end (site.js)
      out.replaceChildren();
      wait.style.minHeight = printed && lesson.open ? printed.offsetHeight - 12 + 'px' : ''; // it fills the place of the printed result; 12 is its margin
      show(false, 'the lesson’s result');
      wait.hidden = false;
      status.textContent = loading || 'Running…';
      let slow;
      try {
        const duck = await (engine ??= start());
        loading = '';
        status.textContent = 'Running…';
        stop.onclick = duck.stop;
        slow = setTimeout(() => {
          stop.hidden = false;
          status.textContent = 'Still running. Press stop to end it.';
        }, 2000);
        status.textContent = await Promise.race([run(duck, box.value, out), duck.stopped]);
        // open again when nothing took its place: an error that the lesson does not print, a stop, a statement without rows
        const last = out.lastElementChild;
        lesson.open = !last?.matches('table') && last?.textContent.trim() !== printed?.textContent.trim();
      } catch (e) {
        engine = null; // the next run tries again
        show(true, 'expected result');
        status.textContent = `DuckDB did not load. Check your connection, reload the page and press run again. (${e.message ?? e.type})`;
      }
      clearTimeout(slow);
      wait.hidden = true;
      cell.style.minHeight = '';
      if (document.activeElement === stop) button.focus(); // before stop goes away
      stop.hidden = true;
      button.ariaDisabled = null;
    });
    box.addEventListener('input', () => { reset.hidden = box.value === sql; });
    box.addEventListener('keydown', e => {
      if (e.key !== 'Enter' || !(e.metaKey || e.ctrlKey)) return;
      e.preventDefault();
      button.click();
    });
    reset.addEventListener('click', () => {
      box.value = sql;
      box.focus(); // before reset goes away
      reset.hidden = true;
      if (button.ariaDisabled) return; // the run that is going on still shows its result
      out.replaceChildren();
      show(true, 'expected result');
      if (!status.textContent.endsWith(SHARED)) status.textContent = ''; // the tables stay changed
    });
    code.parentNode.replaceWith(cell);
    if (printed) {
      lesson.append(printed);
      cell.append(lesson);
    }
  }
})();
