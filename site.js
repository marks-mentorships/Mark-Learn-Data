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
  // One piece of a command: a comment (1), "\" and what follows it, a quoted string, a here-document up to its
  // last line, or any other character. Pieces may hold line ends, and the command goes on after those.
  var PIECE = /((?:^|[ \t]+)#(?!!).*)|\\[\s\S]|'[^']*'|"(?:\\[\s\S]|[^"\\])*"|<<-?[ \t]*(["']?)(\w+)\2[\s\S]*?\n[ \t]*\3$|./gm;
  var MINE = /^Mac/.test(navigator.platform) ? 'Mac' : 'WSL';

  // What the reader types. Where lines start with a prompt, the other lines are what the terminal prints back.
  // Comments go: zsh, the shell of a Mac, takes a typed "# Mac" for two more words of the command. They also
  // say which system a line is for ("# Mac", "# WSL"), at its end or above it: the other system's lines go too.
  function typed(text) {
    var start = PROMPT.test(text) ? '(?:\\$|PS>) ' : '';
    var commands = text.match(new RegExp('^' + start + '(?:' + PIECE.source + ')+|^#.*', 'gm')) || [];
    var heading;
    return commands.map(function (command) {
      var system;
      command = command.replace(PROMPT, '').replace(PIECE, function (piece, comment) {
        if (!comment) return piece;
        system = (/#\s*(Mac|WSL)\b/.exec(comment) || [])[1];
        return '';
      });
      if (!command) heading = system;
      system = system || heading;
      return system && system !== MINE ? '' : command;
    }).filter(Boolean).join('\n');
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
    // Read: the end of the text has been on the screen, or was passed (the End key jumps over it), and the page
    // was open for 5 seconds. Without the seconds, a short lesson would count as soon as it is opened.
    var opened; // when the tab was first looked at: the observer reports once at that moment
    new IntersectionObserver(function (reports, observer) {
      opened = opened || Date.now();
      if (!reports.pop().isIntersecting) return;
      observer.disconnect();
      setTimeout(function () {
        save(function (saved) {
          saved.read[here] = next && /\/lessons\//.test(next.pathname) ? { path: next.pathname, title: next.lastChild.textContent.trim(), course: course } : null;
        });
      }, Math.max(0, opened + 5000 - Date.now()));
    }, { rootMargin: '9999999px 0px 0px' }).observe(article.lastElementChild);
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
        // a lesson that was read: go on to the one after it. n ends a circle, after lessons changed places
        for (var n = 0; at && at.path in saved.read && n < 999; n++) at = saved.read[at.path];
        return at;
      }).filter(function (at) { return at && at.title && String(at.path).indexOf(here) === 0; })[0];
      line.hidden = !place;
      if (!place) return;
      link.href = place.path;
      link.textContent = 'continue: ' + (lessons.length ? '' : place.course + ' · ') + place.title + ' →';
    }
    show();
    addEventListener('pageshow', show); // back from a lesson: the browser shows the page as it was left
    addEventListener('storage', show); // a lesson was read in another tab
  }
})();

// n and p: the next and the previous lesson, as in the terminal
(function () {
  var tabbing = false; // the reader moves around with the keyboard
  document.addEventListener('pointerdown', function () { tabbing = false; });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Tab') tabbing = true;
    var rel = { n: 'next', p: 'prev' }[e.key];
    var link = rel && document.querySelector('.pager [rel=' + rel + ']');
    if (!link || e.defaultPrevented || e.repeat || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.target.closest('input, textarea, select, [contenteditable]')) return;
    var quiz = tabbing && e.target.closest('.quiz');
    if (quiz && quiz.querySelector('.choice:enabled')) return; // in the middle of the questions
    link.click();
  });
})();
