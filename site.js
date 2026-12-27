// Header: ink line once scrolled, and the phone "sections" drawer. From markmentorship.com, assets/site.js.
// Below it, the reveal on scroll, and for this site only: the copy button on commands, the place kept in a course, the keys n and p, and the videos.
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

// Reveal on scroll, once: [data-reveal], or each child of a [data-reveal-group]. Only what is below the screen at the start
// gets hidden, so nothing on screen blinks, and without this script everything shows. The look is in site.css.
(function () {
  if (!('IntersectionObserver' in window)) return;
  document.querySelectorAll('[data-reveal-group]').forEach(function (group) {
    Array.from(group.children).forEach(function (child, i) {
      child.setAttribute('data-reveal', '');
      child.style.setProperty('--i', Math.min(i, 8)); // a long list does not lag
    });
    group.removeAttribute('data-reveal-group');
  });
  function done(el) { // drop the hooks, so the delay of the reveal does not slow the hover down
    el.removeAttribute('data-reveal');
    el.classList.remove('is-visible');
    el.style.removeProperty('--i');
  }
  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      seen.unobserve(entry.target);
      entry.target.classList.add('is-visible');
      setTimeout(done, 1100, entry.target); // the longest stagger (8 x 50 ms) and the 480 ms fade, with room
    });
  }, { rootMargin: '99999px 0px -8% 0px' }); // what a jump or a reload passed over counts as seen
  document.querySelectorAll('[data-reveal]').forEach(function (el) {
    if (el.getBoundingClientRect().top < innerHeight) done(el); else seen.observe(el);
  });
  document.documentElement.classList.add('js-reveal');
})();

// A copy button on a block of commands. The words and the look are those of the cheat sheet pages.
(function () {
  var PROMPT = /^(\$|PS>) /m;
  var OTHER = /^Mac/.test(navigator.platform) ? /# WSL\b/ : /# Mac\b/; // says that a line is for the other system

  // What the reader types. In a block with prompts, the other lines are what the terminal prints back.
  // Comments go: zsh, the shell of a Mac, takes a pasted "# Mac" for two more words of the command.
  // shortcut: under a prompt only "\" carries a command on to the next line; read quotes and "<<" too when a lesson needs it
  function typed(text) {
    if (!PROMPT.test(text) && /<</.test(text)) return text.trim(); // a here-document: a # in it belongs to the file
    var commands = (text.match(/^(# .*\n)?(\$|PS>) (.*\\\n)*.*/gm) || text.split('\n')) // each with the comment above it
      .filter(function (command) { return !OTHER.test(command); });
    // Two prompts are two steps: run one, look, then run the next. Pasted together, one Enter runs both, and the second may delete.
    if (PROMPT.test(text) && commands.length > 1) return '';
    return commands.join('\n').replace(/^(\$|PS>) /gm, '').replace(/^# .*\n?|[ \t]+# .*/gm, '').trim();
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
//   last: each lesson opened, and the one after each lesson read, the newest first: [{ path, title, course }]
//   read: the lessons read to the end: { path: 1 }
// The first of `last` that was not read is where to continue.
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
    function move(path, title) {
      save(function (saved) {
        if (here in saved.read) return; // looking something up again does not move the reader's place
        saved.last = [{ path: path, title: title, course: course }].concat(saved.last.filter(function (at) { return at && at.path !== path; }));
      });
    }
    function opened() { move(here, article.querySelector('h1').textContent); }
    opened();
    addEventListener('pageshow', opened); // back from the next lesson: the browser shows the page as it was left
    // Read: the reader got to the end of the text. A few lessons show their end at once: they count after 5 seconds,
    // from the moment the tab is looked at (a tab in the background draws no frame).
    function check() {
      if (article.getBoundingClientRect().bottom > innerHeight) return;
      removeEventListener('scroll', check);
      if (/\/lessons\//.test(next.pathname)) move(next.pathname, next.lastChild.textContent.trim());
      save(function (saved) { saved.read[here] = 1; });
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
    // A lesson can get a new name, or go. Only its course page can tell: it forgets the old place, for the home page too.
    var paths = Array.from(lessons, function (a) { return a.pathname; }), folder = new URL('lessons/', location).pathname;
    if (paths.length) save(function (saved) {
      saved.last = saved.last.filter(function (at) { return at && (paths.includes(at.path) || String(at.path).indexOf(folder) !== 0); });
    });
    function show() {
      var saved = load();
      lessons.forEach(function (a) { a.classList.toggle('read', a.pathname in saved.read); });
      var place = saved.last.find(function (at) {
        return at && at.title && !(at.path in saved.read) && (paths.length ? paths.includes(at.path) : /^\//.test(at.path));
      });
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

// A YouTube video: the poster is a link to YouTube, and a plain click plays it here instead.
// Nothing is requested from Google before that click, as consent.js promises.
document.addEventListener('click', function (e) {
  var link = e.target.closest('a[data-video]');
  if (!link || e.defaultPrevented || e.button || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  var player = document.createElement('iframe');
  Object.assign(player, {
    className: 'yt', title: link.getAttribute('aria-label').replace('play the video: ', ''),
    allow: 'autoplay; encrypted-media; fullscreen; picture-in-picture', allowFullscreen: true,
    referrerPolicy: 'strict-origin-when-cross-origin', // YouTube refuses to play without a referrer
    src: 'https://www.youtube-nocookie.com/embed/' + link.dataset.video + '?autoplay=1&rel=0'
  });
  link.replaceWith(player);
  player.focus();
});
