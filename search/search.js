// Client-side search over index.json. tools/build-search.mjs also loads this file to test the ranking.
(() => {
  const words = s => (s || '').toLowerCase().match(/[a-z0-9_]+/g) || [];
  // best match of one query word in a list of words: the word or its plural 1, a longer word starting with it 0.4
  const match = (q, list) => {
    let best = 0;
    for (const w of list) {
      if (w === q || w === q + 's' || w === q + 'es' || q === w + 's') return 1;
      if (q.length > 1 && w.startsWith(q)) best = 0.4;
    }
    return best;
  };
  const ORDER = ['term', 'course', 'lesson', 'comic', 'slide'];
  // entry: t type, n title, u url, s shown text, k more text, c context. A comic page's title is only context.
  function rank(entries, query) {
    const q = [...new Set(words(query))];
    if (!q.length) return [];
    const found = [];
    for (const e of entries) {
      const title = e.t === 'comic' ? [] : words(e.n);
      const fields = [[title, 10], [words(e.s), 3], [words(e.k), 2], [words(e.c), 1]];
      let score = 0;
      for (const w of q) {
        const best = Math.max(...fields.map(([list, weight]) => weight * match(w, list)));
        if (!best) { score = 0; break; }
        score += best;
      }
      if (!score) continue;
      // the title is the query: put it first
      if (title.length === q.length && q.every(w => match(w, title) === 1)) score += 10;
      found.push({ e, score });
    }
    return found.sort((a, b) => b.score - a.score || ORDER.indexOf(a.e.t) - ORDER.indexOf(b.e.t)).map(f => f.e);
  }
  globalThis.rank = rank;
  if (typeof document === 'undefined') return;

  const LABEL = { term: 'glossary', course: 'course', lesson: 'lesson', comic: 'comic', slide: 'slide' };
  const LIMIT = 50;
  const input = document.getElementById('q'), status = document.getElementById('status'), list = document.getElementById('results');
  let entries = null, failed = false;
  const make = (tag, text, className = '') => Object.assign(document.createElement(tag), { textContent: text, className });
  const show = () => {
    list.replaceChildren();
    if (failed) { status.textContent = 'The search index did not load. Reload the page to try again.'; return; }
    if (!words(input.value).length) { status.textContent = 'Type a word to search.'; return; }
    if (!entries) { status.textContent = 'Loading…'; return; }
    const found = rank(entries, input.value);
    status.textContent = !found.length ? 'No results. Try fewer or shorter words.'
      : found.length + (found.length === 1 ? ' result' : ' results') + (found.length > LIMIT ? ', showing the first ' + LIMIT : '');
    for (const e of found.slice(0, LIMIT)) {
      const link = make('a', e.n);
      link.href = '../' + e.u;
      const li = make('li', '');
      li.append(make('span', LABEL[e.t], 'tag'), ' ', link, make('p', e.s.length > 160 ? e.s.slice(0, 157).trimEnd() + '…' : e.s));
      list.append(li);
    }
  };
  const sync = () => {
    const url = new URL(location);
    if (input.value) url.searchParams.set('q', input.value); else url.searchParams.delete('q');
    history.replaceState(null, '', url);
    show();
  };
  input.value = new URLSearchParams(location.search).get('q') || '';
  input.addEventListener('input', sync);
  input.form.addEventListener('submit', e => { e.preventDefault(); sync(); });
  show();
  fetch('index.json')
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(data => { entries = data; }, () => { failed = true; })
    .then(show);
})();
