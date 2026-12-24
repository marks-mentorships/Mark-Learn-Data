// Header: ink line once scrolled, and the phone "sections" drawer. From markmentorship.com, assets/site.js.
// Below it, for this site only: the copy button on commands, the place kept in a course, and the keys n and p.
(function () {
  var root = document.documentElement;
  function onScroll() { root.classList.toggle('is-scrolled', window.scrollY > 8); }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var nav = document.querySelector('.site-nav');
  var toggle = document.getElementById('nav-toggle');
  if (!nav || !toggle) return;
  function setOpen(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'close sections' : 'open sections');
  }
  toggle.addEventListener('click', function () { setOpen(toggle.getAttribute('aria-expanded') !== 'true'); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  document.addEventListener('click', function (e) {
    if (!toggle.contains(e.target) && (!nav.contains(e.target) || e.target.closest('a'))) setOpen(false);
  });
  addEventListener('resize', function () { if (matchMedia('(min-width: 641px)').matches) setOpen(false); });
})();

// A copy button on every block of commands. The words and the look are those of the cheat sheet pages.
(function () {
  var PROMPT = /^(\$|PS>) /m;
  var OTHER = /^Mac/.test(navigator.platform) ? /# WSL\b/ : /# Mac\b/; // says that a line is for the other system

  // What the reader types. In a block with prompts, the other lines are what the terminal prints back.
  // Comments go: zsh, the shell of a Mac, takes a pasted "# Mac" for two more words of the command.
  // shortcut: under a prompt only "\" carries a command on to the next line; read quotes and "<<" too when a lesson needs it
  function typed(text) {
    if (!PROMPT.test(text) && /<</.test(text)) return text.trim(); // a here-document: a # in it belongs to the file
    var commands = text.match(/^(# .*\n)?(\$|PS>) (.*\\\n)*.*/gm) || text.split('\n'); // each with the comment above it
    return commands.filter(function (command) { return !OTHER.test(command); }).join('\n')
      .replace(/^(\$|PS>) /gm, '').replace(/^# .*\n?|[ \t]+# .*/gm, '').trim();
  }

  var status = document.createElement('p'); // tells a screen reader what the button did
  status.className = 'sr';
  status.setAttribute('role', 'status');
  document.querySelectorAll('article pre > code, .run pre > code, .setup pre > code').forEach(function (code) {
    if (code.closest('article') && !/-(bash|console|powershell)\b/.test(code.className) && !PROMPT.test(code.textContent)) return;
    var text = typed(code.textContent);
    if (!text) return;
    var block = document.createElement('div'), button = document.createElement('button');
    block.className = 'cmd';
    code.parentNode.replaceWith(block);
    block.append(code.parentNode, button);
    Object.assign(button, { type: 'button', className: 'copy linklike', textContent: 'copy' });
    button.setAttribute('aria-label', 'copy ' + text.split('\n')[0]);
    function say(word) {
      button.textContent = status.textContent = word;
      setTimeout(function () { button.textContent = 'copy'; status.textContent = ''; }, 1500);
    }
    button.addEventListener('click', function () {
      // no clipboard (an old browser, or the browser said no): select the block, so the keyboard can copy it
      (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject())
        .then(function () { say('copied'); }, function () { getSelection().selectAllChildren(code); say('selected'); });
    });
  });
  if (document.querySelector('.cmd')) document.querySelector('main').append(status);
})();

// Lessons remember the reader, in this browser only. localStorage 'lessons' holds
//   last: the place in each course, the newest course first: [{ path, title, course }]
//   read: the lessons read to the end, each with the lesson after it: { path: { path, title, course } or null }
(function () {
  function load() {
    try {
      var saved = JSON.parse(localStorage.getItem('lessons'));
      if (Array.isArray(saved.last) && saved.read.constructor === Object) return saved;
    } catch (e) { /* blocked, or not what this script wrote */ }
    return { last: [], read: {} };
  }
  function save(change) {
    var saved = load();
    change(saved);
    try { localStorage.setItem('lessons', JSON.stringify(saved)); } catch (e) { /* blocked or full: nothing is kept */ }
  }

  var pager = document.querySelector('.pager');
  if (pager) lesson();
  var lessons = document.querySelectorAll('main li > a[href^="lessons/"]');
  if (lessons.length || document.querySelector('.doors')) list();

  function lesson() {
    var article = document.querySelector('article'), here = location.pathname, next = pager.querySelector('[rel=next]');
    var course = document.querySelector('.crumbs a:last-of-type').textContent;
    save(function (saved) {
      if (here in saved.read) return; // looking something up again does not move the reader's place
      saved.last = [{ path: here, title: article.querySelector('h1').textContent, course: course }]
        .concat(saved.last.filter(function (place) { return place && place.course !== course; }));
    });
    // Read: the reader got to the end of the text. A few lessons show their end at once: they count after 5 seconds,
    // from the moment the tab is looked at (a tab in the background draws no frame).
    function check() {
      if (article.getBoundingClientRect().bottom > innerHeight) return;
      removeEventListener('scroll', check);
      save(function (saved) {
        saved.read[here] = /\/lessons\//.test(next.pathname) ? { path: next.pathname, title: next.lastChild.textContent.trim(), course: course } : null;
      });
    }
    addEventListener('scroll', check, { passive: true });
    requestAnimationFrame(function () { setTimeout(check, 5000); });
  }

  // the home page and a course page: a link to where the reader stopped, and on a course page a tick at each lesson read
  function list() {
    var line = document.createElement('p'), link = document.createElement('a');
    line.className = 'lede';
    link.className = 'btn hand';
    line.append(link);
    document.querySelector('main > .lede').after(line);
    function show() {
      var saved = load(), here = new URL('.', location).pathname; // '/' or '/courses/sql/'
      lessons.forEach(function (a) { a.classList.toggle('read', a.pathname in saved.read); });
      var place = saved.last.map(function (at) {
        // a lesson that was read: go on to the one after it, but once only, because lessons can change places
        while (at && at.path in saved.read) {
          var after = saved.read[at.path];
          saved.read[at.path] = null;
          at = after;
        }
        return at;
      }).filter(function (at) { return at && at.title && String(at.path).indexOf(here) === 0; })[0];
      line.hidden = !place;
      if (!place) return;
      link.href = place.path;
      link.textContent = 'continue: ' + (lessons.length ? '' : place.course + ' · ') + place.title + '\u00a0→'; // the arrow never stands alone on a line
    }
    show();
    addEventListener('pageshow', show); // back from a lesson: the browser shows the page as it was left
    addEventListener('storage', show); // a lesson was read in another tab
  }
})();

// n and p: the next and the previous lesson, as in the terminal
(function () {
  var pointer = false; // the reader's last move was with a mouse or a finger
  document.addEventListener('pointerdown', function () { pointer = true; });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Tab') pointer = false;
    var rel = { n: 'next', p: 'prev' }[e.key];
    var link = rel && document.querySelector('.pager [rel=' + rel + ']');
    if (!link || e.defaultPrevented || e.repeat || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.target.closest('input, textarea, select, [contenteditable]')) return;
    var quiz = !pointer && e.target.closest('.quiz');
    if (quiz && quiz.querySelector('.choice:enabled')) return; // in the middle of the questions
    link.click();
  });
})();
