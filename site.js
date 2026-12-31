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
//   picks: the answers under a lesson, by the letter in the quiz file: { path: { question id: [letters, in the order picked] } },
//     or a letter alone from before the second try, see courses/quiz.js
//   tutor: what an AI tutor said to save, pasted back by the reader, for each course: { '/courses/sql/': text }, see courses/tutor.js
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

  window.lessonStore = { load: load, save: save }; // for courses/quiz.js and courses/tutor.js

  // The unread pages of a course that are for the other system: nobody has to read those. The reader has the system of
  // which more pages were read; when that is a draw, the one of this device, and on a phone no page is left out.
  function notMine(mac, wsl, read) {
    function count(pages) { return pages.filter(function (path) { return path in read; }).length; }
    var lead = count(mac) - count(wsl) || (/^Mac/.test(navigator.platform) ? 1 : /^Win/.test(navigator.platform) ? -1 : 0);
    return (lead > 0 ? wsl : lead < 0 ? mac : []).filter(function (path) { return !(path in read); });
  }
  // data-mac and data-wsl name those pages, by their address in the folder lessons/ of the course
  function pages(names, folder) { return names ? names.split(' ').map(function (name) { return folder + name; }) : []; }

  var pager = document.querySelector('.pager');
  if (pager) lesson();
  var lessons = document.querySelectorAll('main li > a[href^="lessons/"]');
  if (lessons.length || document.querySelector('.doors, a.start')) list();

  function lesson() {
    var article = document.querySelector('article'), here = location.pathname, folder = here.replace(/\/lessons\/.*/, '/lessons/');
    var course = document.querySelector('.crumbs a:last-of-type').textContent;
    function place(path, title) {
      save(function (saved) {
        saved.last = [{ path: path, title: title, course: course }].concat(saved.last.filter(function (at) { return at && at.path !== path; }));
      });
    }
    function opened() { // looking something up again does not move the reader's place
      if (!(here in load().read)) place(here, article.querySelector('h1').textContent);
    }
    opened();
    addEventListener('pageshow', opened); // back from the next lesson: the browser shows the page as it was left
    var ahead = document.createElement('link'); // the next page of this reader, fetched before the click
    ahead.rel = 'prefetch';
    // The card at the end: a mark for each page of the stage, and the links to the pages before and after. Pages for the
    // other system are left out, as in list(). Gives the link to the next page.
    function card() {
      var read = load().read, skip = notMine(pages(pager.dataset.mac, folder), pages(pager.dataset.wsl, folder), read), all = 0, done = 0;
      pager.querySelectorAll('i').forEach(function (mark) {
        var path = folder + mark.dataset.page;
        mark.hidden = path !== here && skip.includes(path);
        mark.classList.toggle('read', path in read);
        if (!mark.hidden) { all++; done += path in read; }
      });
      pager.querySelector('.count').textContent = ' · ' + (done === all ? 'stage done' : done + ' of ' + all + ' read');
      var next = ['prev', 'next'].map(function (rel) {
        var links = Array.from(pager.querySelectorAll('[rel=' + rel + ']'));
        var way = links.find(function (a) { return !skip.includes(a.pathname); });
        links.forEach(function (a) { a.hidden = a !== way; });
        return way;
      })[1];
      if (/\/lessons\//.test(next.pathname) && ahead.href !== next.href) {
        ahead.href = next.href;
        document.head.append(ahead);
      }
      return next;
    }
    card();
    addEventListener('pageshow', card);
    addEventListener('storage', card);
    // Read: the reader got to the end of the text. A few lessons show their end at once: they count after 5 seconds,
    // from the moment the tab is looked at (a tab in the background draws no frame).
    function check() {
      if (article.getBoundingClientRect().bottom > innerHeight) return;
      removeEventListener('scroll', check);
      if (here in load().read) return;
      try { sessionStorage.setItem('just-read', here); } catch (e) { /* blocked: the tick does not pop */ }
      save(function (saved) { saved.read[here] = 1; });
      var next = card(); // after the line above: this page can be the one that tells the system of the reader
      pager.querySelector('.here').classList.add('just-read');
      if (/\/lessons\//.test(next.pathname)) place(next.pathname, next.lastChild.textContent.trim());
    }
    addEventListener('scroll', check, { passive: true });
    requestAnimationFrame(function () { setTimeout(check, 5000); });
  }

  // The home page, the catalogue and a course page: a link to where the reader stopped. The home page gets it from here; the other
  // two have a start button that becomes it. The catalogue also says how much of each course was read. A course page has a tick at
  // each lesson read, says how many of each stage, and closes the stages the reader is not in.
  function list() {
    var home = document.querySelector('.doors'), button = home ? null : document.querySelector('a.start'); // the start button of the home page stays what it is
    var line = document.createElement('p'), link = button || document.createElement('a');
    var start = { path: link.getAttribute('href'), text: link.textContent };
    if (!button) {
      line.className = 'lede';
      link.className = 'btn hand';
      line.append(link);
      document.querySelector('main .lede').after(line);
    }
    // A lesson can get a new name, or go. Only its course page can tell: it forgets the old place, for the home page too.
    var paths = Array.from(lessons, function (a) { return a.pathname; }), folder = new URL('lessons/', location).pathname;
    if (paths.length) save(function (saved) {
      saved.last = saved.last.filter(function (at) { return at && (paths.includes(at.path) || String(at.path).indexOf(folder) !== 0); });
    });
    var stages = document.querySelectorAll('.stage');
    function tagged(text) { // on a course page
      return Array.from(lessons).filter(function (a) {
        return Array.from(a.querySelectorAll('.tag')).some(function (tag) { return tag.textContent === text; });
      }).map(function (a) { return a.pathname; });
    }
    function show() {
      var saved = load(), skip = notMine(tagged('Mac'), tagged('Windows (WSL)'), saved.read);
      lessons.forEach(function (a) { a.classList.toggle('read', a.pathname in saved.read); });
      stages.forEach(function (stage) {
        var read = stage.querySelectorAll('.read').length;
        var all = Array.from(stage.querySelectorAll('li > a')).filter(function (a) { return !skip.includes(a.pathname); }).length;
        stage.querySelector('summary .meta').textContent = read ? read + ' of ' + all + ' read' : all + ' to read';
      });
      if (button) return buttonTo(saved, skip);
      document.querySelectorAll('li[data-mac], li[data-wsl]').forEach(function (card) { skip = skip.concat(others(card, card.querySelector('h3 a'), saved)); });
      var place = placeOf(saved, skip);
      line.hidden = !place;
      if (place) to(place.path, 'continue: ' + place.course + ' · ' + place.title);
    }
    function others(names, course, saved) { // the pages of a course for the other system, from its card
      var folder = new URL('lessons/', course.href).pathname;
      return notMine(pages(names.dataset.mac, folder), pages(names.dataset.wsl, folder), saved.read);
    }
    function placeOf(saved, skip) {
      return saved.last.find(function (at) {
        return at && at.title && !(at.path in saved.read) && !skip.includes(at.path) && (paths.length ? paths.includes(at.path) : /^\//.test(at.path));
      });
    }
    function to(path, text) {
      link.href = path;
      link.textContent = text + '\u00a0→'; // the arrow never stands alone on a line
    }
    function buttonTo(saved, skip) {
      var begun, fresh, elsewhere; // of the catalogue, the first course: read in part, not read, without lessons on this site
      document.querySelectorAll('li.card').forEach(function (card) {
        var course = card.querySelector('h3 a'), seen = card.querySelector('.seen');
        if (!seen) { elsewhere = elsewhere || course; return; }
        var folder = new URL('lessons/', course.href).pathname;
        var left = others(seen, course, saved), all = parseInt(seen.dataset.of, 10) - left.length;
        skip = skip.concat(left);
        // a lesson that is gone can still be in the list
        var read = Math.min(all, Object.keys(saved.read).filter(function (path) { return path.indexOf(folder) === 0; }).length);
        seen.hidden = !read;
        seen.textContent = read + ' of ' + seen.dataset.of.replace(/^\d+/, all) + ' read';
        if (!read) fresh = fresh || course;
        else if (read < all) begun = begun || course;
      });
      var first = document.querySelector('.first'), place = placeOf(saved, skip);
      var unread = Array.from(lessons).find(function (a) { return !(a.pathname in saved.read) && !skip.includes(a.pathname); });
      if (place) to(place.path, 'continue: ' + (lessons.length ? '' : place.course + ' · ') + place.title);
      else if (begun) to(begun.href, 'continue: ' + begun.textContent);
      else if (fresh) to(fresh.href, 'start with ' + fresh.textContent);
      else if (elsewhere) to(elsewhere.href, 'next: ' + elsewhere.textContent);
      else if (document.querySelector('.read')) {
        if (unread) to(unread.pathname, 'continue: ' + unread.firstElementChild.textContent);
        else to(button.dataset.next, 'next: ' + button.dataset.nextTitle);
      } else {
        link.href = start.path;
        link.textContent = start.text;
      }
      if (first) first.hidden = link.textContent !== start.text; // "start here" on the first card
    }
    show();
    addEventListener('pageshow', show); // back from a lesson: the browser shows the page as it was left
    addEventListener('storage', show); // a lesson was read in another tab
    if (!lessons.length) return;

    // once, at the start: after that the reader opens and closes
    var at = Array.from(lessons).find(function (a) { return a.pathname === link.pathname; });
    stages.forEach(function (stage) { stage.open = stage.contains(at || null); });
    function pop() { // the tick of a lesson just read, once
      var path;
      try { path = sessionStorage.getItem('just-read'); sessionStorage.removeItem('just-read'); } catch (e) { return; }
      lessons.forEach(function (a) { if (a.pathname === path) { a.closest('.stage').open = true; a.classList.add('just-read'); } });
    }
    pop();
    addEventListener('pageshow', pop);
  }
})();

// The block with the id "start" (how to run the exercises) is closed on a narrow screen. "How to start" and the address #start open it.
(function () {
  var start = document.querySelector('details#start');
  if (!start) return;
  start.open = start.open && matchMedia('(min-width: 900px)').matches;
  function hash() { if (location.hash === '#start') start.open = true; }
  hash();
  addEventListener('hashchange', hash);
  document.addEventListener('click', function (e) { if (e.target.closest('a[href="#start"]')) start.open = true; }); // the second time the address does not change
})();

// a.zoom, a link to a picture: a plain click opens the picture on top of the page, large enough to read the handwriting on a
// phone. One finger moves it, two fingers make it larger or smaller; a tap, the button or Esc closes it.
document.addEventListener('click', function (e) {
  var link = e.target.closest('a.zoom');
  if (!link || !window.HTMLDialogElement || e.defaultPrevented || e.button || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  var dialog = document.createElement('dialog'), img = new Image(), button = document.createElement('button');
  var box = link.querySelector('img').getBoundingClientRect(), fingers;
  dialog.className = 'zoomed';
  dialog.setAttribute('aria-label', 'picture, enlarged');
  Object.assign(button, { type: 'button', className: 'btn hand', textContent: 'close' });
  Object.assign(img, { alt: link.querySelector('img').alt, draggable: false, onload: function () {
    // Half the size of the file is enough to read every word; a wide screen shows the whole width. A tall picture (the
    // course map) has large words: it opens whole.
    var width = resize(img.naturalHeight > img.naturalWidth ? 0 : img.naturalWidth / 2);
    // the part that was tapped goes to the middle; a key has no place, so it shows the top left
    if (!e.detail) return;
    dialog.scrollLeft = (e.clientX - box.left) / box.width * width - innerWidth / 2;
    dialog.scrollTop = (e.clientY - box.top) / box.height * img.offsetHeight - innerHeight / 2;
  } });
  function resize(width) { // from the width of the screen (a tall picture: from the whole picture) to the size of the file
    var shape = img.naturalWidth / img.naturalHeight;
    width = Math.min(img.naturalWidth, Math.max(shape < 1 ? Math.min(dialog.clientWidth, dialog.clientHeight * shape) : dialog.clientWidth, width));
    img.style.width = width + 'px';
    return width;
  }
  // The pinch of the browser cannot make the page smaller than the screen, so it could not show the whole picture.
  dialog.addEventListener('touchmove', function (e) {
    if (e.touches.length !== 2 || !img.naturalWidth) return;
    if (e.cancelable) e.preventDefault();
    var a = e.touches[0], b = e.touches[1];
    var now = { x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2, apart: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) };
    if (fingers) {
      var left = dialog.scrollLeft + fingers.x, top = dialog.scrollTop + fingers.y, before = img.offsetWidth;
      var by = resize(before * now.apart / fingers.apart) / before;
      dialog.scrollLeft = left * by - now.x; // what is between the fingers stays there
      dialog.scrollTop = top * by - now.y;
    }
    fingers = now;
  }, { passive: false });
  ['touchstart', 'touchend', 'touchcancel'].forEach(function (name) { dialog.addEventListener(name, function () { fingers = null; }); });
  dialog.addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('close', function () {
    dialog.remove();
    link.focus({ preventScroll: true });
  });
  dialog.append(button, img);
  document.body.append(dialog);
  dialog.showModal();
  img.src = link.href;
});

// n and p: the next and the previous lesson, as in the terminal
(function () {
  var pointer = false; // the reader's last move was with a mouse or a finger
  document.addEventListener('pointerdown', function () { pointer = true; });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Tab') pointer = false;
    var rel = { n: 'next', p: 'prev' }[e.key];
    var link = rel && document.querySelector('.pager [rel=' + rel + ']:not([hidden])');
    if (!link || document.querySelector('dialog[open]') || e.defaultPrevented || e.repeat || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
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
