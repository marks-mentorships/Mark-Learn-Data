// Cheat sheet pages: a copy button for every command, and the mark in the list of boxes (below). Progressive enhancement: without it the text can still be selected.
// An entry of keys to press has nothing to copy. The classes 'keys' and 'apart' come from src/sheet.js, see BRIEF.md.
(() => {
  const status = Object.assign(document.createElement('p'), { className: 'sr' }); // tells a screen reader what the button did
  status.setAttribute('role', 'status');
  document.querySelector('main').append(status);
  for (const code of document.querySelectorAll('.entry:not(.keys) code')) {
    const text = code.textContent.replace(/ {2,}#.*/g, ''); // no comment behind a command: a pasted # is not a comment in zsh, the Mac's shell
    const button = Object.assign(document.createElement('button'), { type: 'button', className: 'copy linklike hand hit', textContent: 'copy' });
    button.setAttribute('aria-label', 'copy ' + text.split('\n')[0]);
    const box = code.parentNode;
    const say = word => {
      button.textContent = status.textContent = word;
      setTimeout(() => { button.textContent = 'copy'; status.textContent = ''; }, 1500);
    };
    const copy = () => {
      // no clipboard (an old browser, or the browser said no): select the code, so the keyboard can copy it
      (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject())
        .then(() => {
          say('copied');
          box.classList.add('copied');
          setTimeout(() => box.classList.remove('copied'), 150);
        }, () => { getSelection().selectAllChildren(code); say('selected'); });
    };
    button.addEventListener('click', copy);
    box.classList.add('copies');
    box.addEventListener('click', () => { if (getSelection().isCollapsed) copy(); }); // not at the end of a selection made by hand
    // at the end of the note, or in one row with its own box when the entry has several
    if (code.closest('.apart')) {
      const row = document.createElement('div');
      box.replaceWith(row);
      row.append(box, button);
    } else code.closest('.entry').querySelector('dd').append(button);
  }
})();

// The box you are reading is marked in the list of boxes.
(() => {
  const nav = document.querySelector('main > .chips'), boxes = [...document.querySelectorAll('main > section')];
  const seen = new Set();
  let chosen = false; // the reader picked a box: it stays marked, also when the page is too short to bring it to the top
  const mark = box => {
    for (const a of nav.children) {
      if (a.hash !== '#' + box.id) { a.removeAttribute('aria-current'); continue; }
      a.setAttribute('aria-current', 'true');
      nav.scrollLeft = a.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2;
    }
  };
  const follow = () => {
    const box = document.getElementById(location.hash.slice(1))?.closest('main > section');
    chosen = !!box;
    if (box) mark(box);
  };
  mark(boxes[0]);
  follow();
  addEventListener('hashchange', follow);
  nav.addEventListener('click', () => setTimeout(follow)); // a second click on the same box is no hashchange
  for (const type of ['wheel', 'touchmove', 'keydown', 'pointerdown']) addEventListener(type, () => { chosen = false; }, { passive: true });
  // from just below where a linked box lands (--land in page.css) down to 40% of the screen: the first box there is the current one
  const land = parseFloat(getComputedStyle(document.querySelector('.entry')).scrollMarginTop);
  const watch = new IntersectionObserver(changes => {
    for (const c of changes) seen[c.isIntersecting ? 'add' : 'delete'](c.target);
    const box = boxes.find(b => seen.has(b));
    if (box && !chosen) mark(box);
  }, { rootMargin: `-${land + 4}px 0px -60% 0px` });
  for (const b of boxes) watch.observe(b);
})();
