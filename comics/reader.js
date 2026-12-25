// Shared comic reader. Progressive enhancement: without it the page is still a column of images.
(() => {
  // series order; tools/build-comics-index.mjs reads this list, so keep one ['slug', 'title'] per line
  const SERIES = [
    ['analytics-stack', 'The analytics stack'],
    ['terminal', 'The terminal'],
    ['git-github', 'Git and GitHub'],
    ['sql', 'SQL'],
    ['python', 'Python for data'],
    ['docker', 'Docker'],
    ['dbt', 'dbt'],
    ['snowflake', 'Learn Snowflake'],
    ['ingestion', 'Ingestion'],
    ['data-modeling', 'Data modeling'],
    ['dashboards', 'Dashboards and metrics'],
    ['airflow', 'Learn Airflow'],
    ['spark', 'Learn Spark'],
    ['streaming', 'Streaming'],
    ['terraform', 'Terraform'],
    ['cicd', 'CI/CD'],
    ['ai-agents', 'AI agents'],
    ['capstone', 'The capstone'],
  ];
  // the short comics, in the same format; the <body> of each one names its course in data-course
  const CONCEPTS = [
    ['four-data-jobs', 'Four data jobs, one booking'],
    ['app-db-vs-warehouse', 'App database vs warehouse'],
    ['sql-vs-nosql', 'SQL vs NoSQL'],
    ['index-vs-partition', 'Index, partition, cluster'],
    ['acid-vs-eventual', 'ACID vs eventual consistency'],
    ['replication-vs-sharding', 'Replication vs sharding'],
    ['single-node-vs-distributed', 'Single node vs distributed'],
    ['vm-container-serverless', 'VM, container, serverless'],
    ['traditional-vs-cloud-warehouse', 'Traditional vs cloud warehouse'],
    ['csv-vs-parquet', 'CSV vs Parquet'],
    ['lake-warehouse-lakehouse', 'Lake, warehouse, lakehouse'],
    ['etl-vs-elt', 'ETL vs ELT'],
    ['full-incremental-cdc', 'Full load, incremental, CDC'],
    ['append-overwrite-merge', 'Append, overwrite, merge'],
    ['batch-vs-streaming', 'Batch vs streaming'],
    ['timestamps', 'Timestamps and time zones'],
    ['normal-forms', 'Normal forms 1, 2, 3'],
    ['star-vs-snowflake', 'Star vs snowflake schema'],
    ['star-vs-one-big-table', 'Star schema vs one big table'],
    ['kimball-vs-inmon', 'Kimball vs Inmon'],
    ['scd-vs-snapshots', 'SCD types vs snapshots'],
    ['bronze-silver-gold', 'Bronze, silver, gold'],
    ['extract-vs-live', 'BI extract vs live query'],
    ['correlation-vs-causation', 'Correlation vs causation'],
    ['tests-vs-contracts', 'Data tests vs data contracts'],
    ['hash-mask-encrypt', 'Hash, mask, encrypt'],
    ['prompt-rag-fine-tuning', 'Prompt, RAG, fine-tuning'],
  ];
  const pagesBox = document.querySelector('.pages');
  if (!pagesBox) return;
  const slug = document.body.dataset.comic;
  const make = (tag, props = {}, ...kids) => {
    const el = Object.assign(document.createElement(tag), props);
    el.append(...kids);
    return el;
  };

  const pages = [...pagesBox.querySelectorAll('img')].map((img, i) => {
    const fig = make('figure', { id: 'p' + (i + 1), className: 'page', tabIndex: -1 });
    img.replaceWith(fig);
    fig.append(img, make('figcaption', {}, make('a', { href: '#p' + (i + 1), textContent: 'link to page ' + (i + 1) })));
    return fig;
  });
  const total = pages.length;

  // chapter names come from the chapter links at the top of the page
  const chapters = [...document.querySelectorAll('nav[aria-label="Chapters"] a')].map(a => {
    const target = document.getElementById(a.hash.slice(1));
    return { from: pages.indexOf(target && target.closest('figure')), name: a.textContent };
  });

  const bar = document.querySelector('.bar');
  const indicator = make('div', { className: 'indicator', hidden: true });
  document.body.append(indicator);

  const key = 'comic-page:' + slug;
  let saved = 0;
  try { saved = Number(localStorage.getItem(key)); } catch { /* storage blocked: no resume */ }
  if (Number.isInteger(saved) && saved > 1 && saved <= total) {
    pagesBox.before(make('p', { className: 'resume' },
      make('a', { href: '#p' + saved, textContent: 'continue from page ' + saved + ' →' })));
  }

  // current page: the last one whose top is above the middle of the window; 0 before page 1
  let current = 0;
  let target = null; // page a key press is scrolling to, so fast presses do not read a stale position
  let timer;
  let saveTimer;
  const above = y => { let n = 0; while (n < total && pages[n].getBoundingClientRect().top <= y) n++; return n; };
  const update = () => {
    const mid = innerHeight / 2;
    const n = above(mid);
    indicator.hidden = !n || pages[total - 1].getBoundingClientRect().bottom < mid;
    if (n === current) return;
    current = n;
    clearTimeout(saveTimer);
    if (!n) return;
    const chapter = chapters.filter(c => c.from >= 0 && c.from < n).pop();
    indicator.textContent = 'page ' + n + ' of ' + total + (chapter ? ' · ' + chapter.name : '');
    // page 1 is never saved: opening a comic must not wipe the place kept from last time
    // and only once scrolling settles, so passing pages on the way to the top does not lose it either
    if (n > 1) saveTimer = setTimeout(() => { try { localStorage.setItem(key, n); } catch { /* storage blocked */ } }, 500);
  };
  let queued = false;
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; update(); });
  };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  ['wheel', 'touchstart', 'pointerdown'].forEach(t => addEventListener(t, () => { target = null; }, { passive: true }));

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  addEventListener('keydown', e => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.target.closest('input, textarea, select, [contenteditable]')) return;
    // keys count from the last page whose top has reached the bar, so j from the header goes to page 1
    // in a tall window the last page never reaches the bar
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    const from = target ?? (atEnd ? total : above(80));
    // up and down stay native: a page is often taller than the window
    const to = { j: from + 1, ArrowRight: from + 1, k: from - 1, ArrowLeft: from - 1, Home: 1, End: total }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    target = Math.min(total, Math.max(1, to));
    clearTimeout(timer);
    timer = setTimeout(() => { target = null; }, 800);
    pages[target - 1].focus({ preventScroll: true });
    pages[target - 1].scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth' });
  });

  const nav = make('nav', { className: 'series' });
  nav.setAttribute('aria-label', 'More comics');
  const list = CONCEPTS.some(([s]) => s === slug) ? CONCEPTS : SERIES;
  const at = list.findIndex(([s]) => s === slug);
  const link = (entry, rel, before, after) => entry
    ? make('a', { href: '../' + entry[0] + '/', rel, textContent: before + entry[1] + after })
    : make('span');
  nav.append(
    link(list[at - 1], 'prev', '← previous: ', ''),
    make('a', { href: list === CONCEPTS ? '../#concepts' : '../', textContent: 'all comics' }),
    link(list[at + 1], 'next', 'next: ', ' →'));
  // a long comic and its course share a slug, a short one has data-course (tools/build-comics-index.mjs checks both);
  // the first comic has no course
  const first = slug === SERIES[0][0];
  const course = make('p', { className: 'resume' }, make('a', {
    href: '../../courses/' + (first ? '' : (document.body.dataset.course ?? slug) + '/'),
    textContent: first ? 'now try it: pick a course →' : 'now try it: take the course →',
  }));
  pagesBox.after(course, nav);

  // the pN ids did not exist while the page was parsed, so the browser could not scroll to them
  const hash = location.hash && document.getElementById(location.hash.slice(1));
  if (hash) (hash.closest('figure') || hash).scrollIntoView();
  update();
})();
