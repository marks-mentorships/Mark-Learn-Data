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

  // what this script did, for a screen reader
  const status = make('p', { className: 'sr' });
  status.setAttribute('role', 'status');
  const here = location.origin + location.pathname;
  const copy = async (el, url) => {
    await navigator.clipboard.writeText(url); // throws in an old browser, or when the browser said no
    const label = el.dataset.label ??= el.textContent; // a second click must not take "copied" for the label
    el.textContent = status.textContent = 'copied';
    setTimeout(() => { el.textContent = label; status.textContent = ''; }, 1500);
  };

  // on a phone reader.css shows 3 lines of the intro, and this button opens the rest
  const lede = document.querySelector('.lede');
  const intro = make('div', { className: 'intro' });
  const more = make('button', { type: 'button', className: 'more linklike hand hit' });
  const setIntro = open => {
    intro.classList.toggle('is-open', open);
    more.textContent = open ? 'less' : 'more';
    more.setAttribute('aria-expanded', open);
  };
  setIntro(false);
  lede.replaceWith(intro);
  intro.append(lede, more);
  more.addEventListener('click', () => setIntro(!intro.classList.contains('is-open')));
  lede.addEventListener('focusin', () => setIntro(true)); // Tab reached a link in the hidden part

  const pages = [...pagesBox.querySelectorAll('img')].map((img, i) => {
    const fig = make('figure', { id: 'p' + (i + 1), className: 'page', tabIndex: -1 });
    img.replaceWith(fig);
    fig.append(img, make('figcaption', {}, make('a', { className: 'hit', href: '#p' + (i + 1), textContent: 'link to page ' + (i + 1) })));
    return fig;
  });
  const total = pages.length;
  pagesBox.addEventListener('click', e => {
    const a = e.target.closest('figcaption a');
    if (!a || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    copy(a, here + a.hash).catch(() => { location.hash = a.hash; });
  });

  // chapter names come from the chapter links at the top of the page
  const chapters = [...document.querySelectorAll('nav[aria-label="Chapters"] a')].map(a => {
    const target = document.getElementById(a.hash.slice(1));
    return { from: pages.indexOf(target && target.closest('figure')), name: a.textContent, hash: a.hash };
  }).filter(c => c.from >= 0);

  // where the reader is: a line that fills on the bar, and a label at the bottom. In a long comic the label opens the chapters.
  const bar = document.querySelector('.bar');
  const label = make('span');
  const indicator = make(chapters.length ? 'button' : 'div', { className: 'indicator', hidden: true }, label);
  document.body.append(indicator, status);
  // the cookie card lies in the same corner: until it is answered the label stays above it
  const card = document.getElementById('consent');
  if (card) new ResizeObserver(() => {
    indicator.style.bottom = card.offsetHeight ? innerHeight - card.getBoundingClientRect().top + 8 + 'px' : '';
  }).observe(card);
  if (chapters.length) {
    const links = chapters.map(c => make('a', { href: c.hash }, make('span', { textContent: c.name }), make('small', { textContent: 'page ' + (c.from + 1) })));
    const sheet = make('dialog', { className: 'sheet hand' },
      make('div', {}, make('p', {}, 'chapters', make('button', { type: 'button', className: 'btn-quiet', textContent: 'close' })), ...links));
    sheet.setAttribute('aria-label', 'Chapters');
    document.body.append(sheet);
    indicator.type = 'button';
    indicator.setAttribute('aria-haspopup', 'dialog');
    indicator.addEventListener('click', () => {
      const at = chapters.findLastIndex(c => c.from < current);
      links.forEach((a, i) => { if (i === at) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      sheet.showModal(); // the browser closes it on Esc and gives the focus back
      links[at]?.focus();
    });
    // the sheet itself is only hit outside its box: a tap beside it
    sheet.addEventListener('click', e => { if (e.target === sheet || e.target.closest('a, button')) sheet.close(); });
  }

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
    indicator.hidden = !n || end.getBoundingClientRect().top < innerHeight - 64; // it never covers what follows the last page
    if (n === current) return;
    current = n;
    clearTimeout(saveTimer);
    bar.style.setProperty('--read', n / total);
    if (!n) return;
    const chapter = chapters.filter(c => c.from < n).pop();
    label.replaceChildren('page ' + n + ' of ' + total, chapter ? make('span', { className: 'chapter', textContent: ' · ' + chapter.name }) : '');
    // page 1 is never saved: opening a comic must not wipe the place kept from last time
    // and only once scrolling settles, so passing pages on the way to the top does not lose it either
    if (n > 1) saveTimer = setTimeout(() => {
      try {
        localStorage.setItem(key, n);
        localStorage.setItem('comic-last', slug); // comics/index.html links back to this comic
      } catch { /* storage blocked */ }
    }, 500);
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
    if (e.target.closest('input, textarea, select, [contenteditable], dialog')) return;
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

  // the end: the next comic, the course, a way to share, and a small line back
  const [list, other] = CONCEPTS.some(([s]) => s === slug) ? [CONCEPTS, SERIES] : [SERIES, CONCEPTS];
  const at = list.findIndex(([s]) => s === slug);
  const next = list[at + 1] ?? other[0]; // the last one of a shelf leads to the other shelf
  const nextCard = make('a', { className: 'card lift next-comic hand', href: '../' + next[0] + '/', rel: 'next' },
    make('img', { loading: 'lazy', width: 480, height: 640, alt: '', src: '../../courses/covers/' + next[0] + '.webp' }),
    make('span', {},
      make('small', { textContent: 'next comic' }),
      make('b', { textContent: next[1] }),
      make('small', { textContent: (SERIES.includes(next) ? 48 : 12) + ' pages' }))); // tools/build-search.mjs checks both numbers
  // a long comic and its course share a slug, a short one has data-course (tools/build-comics-index.mjs checks both);
  // the first comic has no course
  const first = slug === SERIES[0][0];
  const course = make('a', {
    className: 'btn hand',
    href: '../../courses/' + (first ? '' : (document.body.dataset.course ?? slug) + '/'),
    textContent: first ? 'pick a course' : 'take the course',
  });
  const share = make('button', { type: 'button', className: 'btn-quiet', textContent: 'share this comic' });
  share.addEventListener('click', async () => {
    try {
      if (navigator.share) await navigator.share({ title: document.title, url: here });
      else await copy(share, here);
    } catch (e) {
      if (e.name !== 'AbortError') prompt('copy the link to this comic:', here); // AbortError: the reader closed the share menu
    }
  });
  const nav = make('nav', { className: 'series' });
  nav.setAttribute('aria-label', 'More comics');
  if (at) nav.append(make('a', { href: '../' + list[at - 1][0] + '/', rel: 'prev', textContent: '← previous: ' + list[at - 1][1] }));
  nav.append(make('a', { href: list === CONCEPTS ? '../#concepts' : '../', textContent: 'all comics' }));
  const end = make('div', { className: 'end' }, nextCard, make('p', { className: 'actions' }, course, share), nav);
  pagesBox.after(end);

  // the pN ids did not exist while the page was parsed, so the browser could not scroll to them
  const hash = location.hash && document.getElementById(location.hash.slice(1));
  if (hash) (hash.closest('figure') || hash).scrollIntoView();
  update();
})();
