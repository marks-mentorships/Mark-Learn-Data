// Client-side search over index.json, and index-more.json (lessons and comics), which arrives later. tools/build-search.mjs also loads this file: it splits the lesson text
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
  // The words that only join a question together. "where vs having" is a query of filler words: it needs WHERE and HAVING, not "vs".
  const JOIN = new Set('a an and are between can did difference different do does for how is it mean means of or the to use used using versus vs was what when which why'.split(' '));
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
  // The chips and the parts of the list, in this order: the value of ?t=, the chip, the name in a sentence, the entry types.
  const KINDS = [
    ['term', 'glossary', 'glossary terms', ['term']],
    ['course', 'courses', 'courses', ['course']],
    ['lesson', 'lessons', 'lessons', ['lesson']],
    ['line', 'cheat sheets', 'cheat sheet results', ['sheet', 'line']],
    ['video', 'videos', 'videos', ['video']],
    ['comic', 'comics', 'comic pages', ['comic']],
    ['slide', 'slides', 'slides', ['slide']],
  ];
  const ORDER = KINDS.flatMap(k => k[3]);
  // entry: t type, n title, u url, s shown text, k more text, b still more text, c context,
  // p the commands to copy, when that is not the title: with their line breaks, one for each box, none for keys to press.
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
    const plain = all.filter(w => !JOIN.has(w));
    const q = topic.length ? topic : plain.length ? plain : all, extra = topic.length ? all.filter(filler) : [];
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

  const FEW = 3, PAGE = 20; // rows of one kind in the list of everything, rows added at a time in the list of one kind
  const LATER = ['lesson', 'comic']; // the types in index-more.json
  const [input, chips, status, results, said, empty] = ['q', 'types', 'status', 'results', 'said', 'empty'].map(id => document.getElementById(id));
  let entries = null, waiting = true, failed = false, type = '', limit = PAGE;
  const make = (tag, text, className = '') => Object.assign(document.createElement(tag), { textContent: text, className });
  const button = (text, className, click) => {
    const b = Object.assign(make('button', text, className), { type: 'button' });
    b.addEventListener('click', click);
    return b;
  };
  // the words and the look of the copy button are those of the cheat sheet pages (cheatsheets/page.js)
  const copyButton = (text, code) => {
    const say = word => {
      b.textContent = said.textContent = word;
      setTimeout(() => { b.textContent = 'copy'; said.textContent = ''; }, 1500);
    };
    const b = button('copy', 'copy linklike hand', () => {
      (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject())
        .then(() => say('copied'), () => { getSelection().selectAllChildren(code); say('selected'); });
    });
    b.setAttribute('aria-label', 'copy ' + text.split('\n')[0]);
    return b;
  };
  const row = e => {
    const li = make('li', '', e.t), link = make('a', '', 'stretched');
    link.href = '../' + e.u;
    if (e.t === 'line') {
      const copy = e.p ?? [e.n], shown = copy.length > 1 || copy[0]?.includes('\n') ? copy : [e.n];
      shown.forEach((text, i) => {
        const line = make('div', '', 'command'), code = make('code', text);
        if (i) line.append(code); else { link.append(code); line.append(link); }
        if (copy.length) line.append(copyButton(copy[i], code));
        li.append(line);
      });
    } else {
      link.textContent = e.n;
      li.append(link);
    }
    // the course of a lesson, the sheet of a line. A comic page has its comic in the title already
    if (e.c && !e.n.startsWith(e.c)) li.append(' ', make('span', e.c, 'tag'));
    li.append(make('p', e.s.length > 160 ? e.s.slice(0, 157).trimEnd() + '…' : e.s));
    return li;
  };
  const rows = list => { const ul = make('ul', ''); ul.append(...list.map(row)); return ul; };
  // empty rows that keep the place of a result until its file is here
  const skeleton = n => {
    const ul = make('ul', '', 'skeleton');
    ul.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < n; i++) ul.append(make('li', ''));
    return ul;
  };
  const buttons = new Map([['', 'all'], ...KINDS].map(([t, chip]) => {
    const b = button(chip, '', () => pick(t));
    b.append(make('span', '', 'n'));
    chips.append(b);
    return [t, b];
  }));

  function show() {
    const asked = words(input.value).length > 0;
    empty.hidden = asked;
    chips.hidden = true;
    results.replaceChildren();
    results.setAttribute('aria-busy', asked && waiting);
    status.textContent = '';
    if (!asked) return;
    const found = entries ? rank(entries, input.value) : [];
    chips.hidden = !waiting && !found.length;
    const kinds = KINDS.map(([t, chip, name, types]) => ({ t, chip, name, list: found.filter(e => types.includes(e.t)), late: waiting && (!entries || LATER.includes(t)) }));
    for (const { t, list, late } of [{ t: '', list: found, late: waiting }, ...kinds]) {
      const b = buttons.get(t);
      b.setAttribute('aria-pressed', t === type);
      b.hidden = !!t && t !== type && !late && !list.length;
      b.lastChild.textContent = late ? '' : ' ' + list.length;
    }
    if (!entries) {
      if (failed) status.textContent = 'The search index did not load. Reload the page to try again.';
      else results.append(skeleton(6));
      return;
    }
    const count = (n, name) => n + ' ' + (n === 1 ? name.slice(0, -1) : name);
    const one = kinds.find(k => k.t === type);
    if (one) {
      if (one.late) { results.append(skeleton(6)); return; }
      if (one.list.length) status.textContent = count(one.list.length, one.name);
      else status.textContent = `No ${one.name} for this.` + (found.length ? '' : ' Try fewer or shorter words.');
      results.append(rows(one.list.slice(0, limit)));
      if (one.list.length > limit) results.append(button('show more', 'btn-quiet', () => {
        const next = limit;
        limit += PAGE;
        show();
        results.querySelectorAll('li a')[next].focus();
      }));
      else if (!one.list.length && found.length) results.append(button('show ' + count(found.length, 'results') + ' of other kinds', 'btn-quiet', () => pick('')));
    } else {
      for (const { t, chip, name, list, late } of kinds) {
        if (!late && !list.length) continue;
        results.append(make('h2', chip), late ? skeleton(FEW) : rows(list.slice(0, FEW)));
        if (list.length > FEW) results.append(button(`show all ${list.length} ${name}`, 'btn-quiet', () => pick(t)));
      }
      status.textContent = waiting ? count(found.length, 'results') + ' so far' : found.length ? count(found.length, 'results') : 'No results. Try fewer or shorter words.';
    }
    if (failed) status.textContent = 'The lessons and comics did not load. Reload the page to try again.' + (LATER.includes(type) ? '' : ' Without them: ' + status.textContent);
  }

  const url = () => {
    const to = new URL(location);
    for (const [key, value] of [['q', input.value], ['t', type]]) if (value) to.searchParams.set(key, value); else to.searchParams.delete(key);
    return to;
  };
  // bring the picked chip into view, with a bit of the one before it
  const reveal = () => { chips.scrollLeft = buttons.get(type).offsetLeft - chips.offsetLeft - 60; };
  const fromUrl = () => {
    const at = new URLSearchParams(location.search);
    input.value = at.get('q') || '';
    type = KINDS.some(k => k[0] === at.get('t')) ? at.get('t') : '';
    limit = PAGE;
    show();
    reveal();
  };
  // another kind is a step of its own: the back button returns to the list of everything
  function pick(t) {
    if (t === type) return;
    type = t;
    limit = PAGE;
    history.pushState(null, '', url());
    show();
    reveal();
    buttons.get(t).focus(); // the button that was pressed can be gone, and the list starts at its top
  }
  const typed = () => { limit = PAGE; history.replaceState(null, '', url()); show(); };
  input.addEventListener('input', typed);
  input.form.addEventListener('submit', e => { e.preventDefault(); typed(); });
  addEventListener('popstate', fromUrl);
  fromUrl();

  const load = file => fetch(file).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
  const more = load('index-more.json');
  more.catch(() => {}); // handled below, after the first file
  load('index.json')
    .then(first => { entries = first; show(); return more; })
    .then(rest => { entries = entries.concat(rest); }, () => { failed = true; })
    .then(() => { waiting = false; show(); });
})();
