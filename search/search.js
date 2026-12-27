// Client-side search over index.json. tools/build-search.mjs also loads this file: it splits the lesson text
// into words the same way, leaves the filler words out, and tests the ranking.
(() => {
  const words = s => (s || '').toLowerCase().match(/[a-z0-9_]+/g) || [];
  // Filler words: the usual English stop words, and a few more that a plain question has ("how do i undo a commit",
  // "what does X mean", "X vs Y"). So are single letters and numbers under 100. The index leaves them all out of
  // the text of a lesson.
  const FILLER = new Set(('about above after again against all am an and any are aren as at be because been before being below between both '
    + 'but by can could couldn did didn difference different do does doesn doing don down during each few for from '
    + 'further get had has hasn have haven having he her here hers herself him himself his how if in into is isn it its '
    + 'itself just ll may me mean means might more most must my myself no nor not now of off on once only or other our '
    + 'ours ourselves out over own re same shall she should shouldn so some such than that the their theirs them '
    + 'themselves then there these they this those through to too under until up use used using ve versus very vs was '
    + 'wasn we were weren what when where which while who whom why will with won work working works would wouldn you '
    + 'your yours yourself yourselves').split(' '));
  const filler = w => w.length < 2 || /^\d\d$/.test(w) || FILLER.has(w);
  // best match of one query word in a list of words: the word or its plural 1, a longer word starting with it 0.4
  const match = (q, list) => {
    let best = 0;
    for (const w of list) {
      if (w === q || w === q + 's' || w === q + 'es' || q === w + 's') return 1;
      if (q.length > 1 && w.startsWith(q)) best = 0.4;
    }
    return best;
  };
  const ORDER = ['term', 'course', 'lesson', 'sheet', 'line', 'video', 'comic', 'slide'];
  // entry: t type, n title, u url, s shown text, k more text, b still more text, c context.
  // A comic page's title is only context. The title of a cheat sheet line is its code: it counts like shown text.
  // A lesson has the words it uses three times or more in k, and its other words in b.
  const made = new WeakMap(); // the word lists of an entry, made once and not at every key press
  const fields = e => {
    if (!made.has(e)) {
      const line = e.t === 'line', title = line || e.t === 'comic' ? [] : words(e.n);
      made.set(e, [[title, 10], [words(line ? e.n + ' ' + e.s : e.s), 3], [words(e.k), 2], [words(e.b), 1], [words(e.c), 1]]);
    }
    return made.get(e);
  };
  function rank(entries, query) {
    const all = [...new Set(words(query))], topic = all.filter(w => !filler(w));
    // a filler word never rules an entry out, unless the query is nothing but filler words
    const q = topic.length ? topic : all, extra = topic.length ? all.filter(filler) : [];
    const found = [];
    for (const e of entries) {
      const lists = fields(e), title = lists[0][0];
      let score = 0;
      for (const w of q) {
        const best = Math.max(...lists.map(([list, weight]) => weight * match(w, list)));
        if (!best) { score = 0; break; }
        score += best;
      }
      if (!score) continue;
      // the title is the query: put it first. Page 1 of a comic stands for the title of the comic
      const name = e.u.endsWith('#p1') ? words(e.c).filter(w => !filler(w)) : title;
      if (name.length === q.length && q.every(w => match(w, name) === 1)) score += 10;
      // a filler word can still be a keyword (WHERE, GROUP BY): a title that has it is a little closer
      for (const w of extra) if (title.includes(w)) score += 1;
      found.push({ e, score });
    }
    return found.sort((a, b) => b.score - a.score || ORDER.indexOf(a.e.t) - ORDER.indexOf(b.e.t)).map(f => f.e);
  }
  Object.assign(globalThis, { rank, words, filler });
  if (typeof document === 'undefined') return;

  const LABEL = { term: 'glossary', course: 'course', lesson: 'lesson', sheet: 'cheat sheet', line: 'cheat sheet', video: 'video', comic: 'comic', slide: 'slide' };
  const LIMIT = 100; // with 50, a search for python shows no comic: its lessons and cheat sheet lines fill the list
  const input = document.getElementById('q'), status = document.getElementById('status'), list = document.getElementById('results');
  let entries = null, failed = false;
  const make = (tag, text, className = '') => Object.assign(document.createElement(tag), { textContent: text, className });
  const show = () => {
    list.replaceChildren();
    if (failed) { status.textContent = 'The search index did not load. Reload the page to try again.'; return; }
    if (!words(input.value).length) { status.textContent = 'Type a word or a question, such as date_trunc or "how to undo a commit".'; return; }
    if (!entries) { status.textContent = 'Loading…'; return; }
    const found = rank(entries, input.value);
    status.textContent = !found.length ? 'No results. Try fewer or shorter words.'
      : found.length + (found.length === 1 ? ' result' : ' results') + (found.length > LIMIT ? ', showing the first ' + LIMIT : '');
    for (const e of found.slice(0, LIMIT)) {
      const line = e.t === 'line', link = make('a', line ? '' : e.n);
      if (line) link.append(make('code', e.n));
      link.href = '../' + e.u;
      const li = make('li', '', e.t);
      // the course of a lesson, the sheet of a line. A comic page has its comic in the title already
      const tag = LABEL[e.t] + (e.c && !e.n.startsWith(e.c) ? ' · ' + e.c : '');
      li.append(make('span', tag, 'tag'), ' ', link, make('p', e.s.length > 160 ? e.s.slice(0, 157).trimEnd() + '…' : e.s));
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
