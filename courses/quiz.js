// "Check yourself" under a lesson: strike a wrong first pick and give one more try, then mark right and wrong, show why,
// count, and keep the picks for the next visit.
// tools/sync-lessons.mjs writes the questions. After markmentorship.com, assets/quiz.js, which has no second try.
(function () {
  var store = window.lessonStore; // site.js, which runs first
  var here = location.pathname;

  // the picks of this page: { question id: [letters in the quiz file, in the order picked] }
  // A letter alone was kept before there was a second try: its answer shows, as it did then.
  function picks(saved) { return Object(Object(saved.picks)[here]); }

  // The answer and the why show after a right pick, a second pick, a pick between two choices, or a pick kept
  // before there was a second try (old). Until then a wrong pick is struck and the other choices stay open.
  function mark(q, pick, old) {
    var right = q.querySelector('.choice[data-correct]'), choices = q.querySelectorAll('.choice');
    var why = q.querySelector('.why');
    var again = pick !== right && !old && choices.length > 2 && !q.querySelector('.wrong');
    choices.forEach(function (choice) { choice.disabled = !again || choice === pick; });
    if (pick !== right) pick.classList.add('wrong');
    if (!again) {
      right.classList.add('right');
      q.dataset.tries = pick === right ? q.querySelectorAll('.wrong').length + 1 : 0; // for the count: 1 is right at the first try, 0 is not right
    }
    why.firstElementChild.textContent = again ? 'Not quite. Try once more.' : pick === right ? 'Right.' : 'Not quite. The answer is ' + right.firstElementChild.textContent + '.';
    why.lastElementChild.hidden = again; // the explanation would give the answer away
    why.hidden = false;
    return why;
  }
  function count(quiz) {
    var all = quiz.querySelectorAll('.q').length, answered = quiz.querySelectorAll('.choice.right').length;
    var first = quiz.querySelectorAll('.q[data-tries="1"]').length, right = first + quiz.querySelectorAll('.q[data-tries="2"]').length;
    var score = quiz.querySelector('.score');
    score.hidden = !answered;
    score.querySelector('button').hidden = answered < all;
    score.firstElementChild.textContent = answered < all ? answered + ' of ' + all + ' answered'
      : right + ' of ' + all + ' right' + (first < right ? ', ' + first + ' at the first try' : '');
  }

  document.querySelectorAll('.quiz').forEach(function (quiz) {
    var kept = picks(store.load());
    quiz.querySelectorAll('.q').forEach(function (q) {
      var was = kept[q.dataset.id];
      [].concat(was || []).forEach(function (key) {
        var pick = Array.from(q.querySelectorAll('.choice')).find(function (choice) { return choice.dataset.key === key; });
        if (pick && !pick.disabled) mark(q, pick, typeof was === 'string');
      });
    });
    count(quiz);
    quiz.hidden = false; // hidden until here: without this script the choices would do nothing
    quiz.querySelector('.score button').addEventListener('click', function () {
      store.save(function (saved) { if (saved.picks) delete saved.picks[here]; });
      quiz.querySelectorAll('.q').forEach(function (q) {
        var was = Array.from(q.querySelectorAll('.choice')), now = was, why = q.querySelector('.why');
        // A new order, so that the place of the answer is no help. Not with data-fixed: there the explanation names the letters.
        // shortcut: a sort by coin toss is not an even shuffle, enough for four choices
        while (was.length > 1 && !q.hasAttribute('data-fixed') && now.every(function (choice, i) { return choice === was[i]; })) {
          now = was.slice().sort(function () { return Math.random() - 0.5; });
        }
        now.forEach(function (choice, i) {
          choice.disabled = false;
          choice.classList.remove('right', 'wrong', 'picked');
          choice.firstElementChild.textContent = String.fromCharCode(97 + i); // a, b, c ... from the top, as sync-lessons.mjs letters them
          q.insertBefore(choice, why);
        });
        why.hidden = true;
        delete q.dataset.tries;
      });
      count(quiz);
      quiz.querySelector('.choice').focus({ preventScroll: true });
      quiz.querySelector('h2').scrollIntoView();
    });
  });

  document.addEventListener('click', function (e) {
    var pick = e.target.closest('.q .choice');
    if (!pick || pick.disabled) return;
    var q = pick.closest('.q'), first = q.querySelector('.wrong');
    pick.classList.add('picked'); // for the movement: an answer from an earlier visit has none
    var why = mark(q, pick);
    store.save(function (saved) {
      var mine = picks(saved);
      mine[q.dataset.id] = (first ? [first.dataset.key] : []).concat(pick.dataset.key);
      if (!(saved.picks instanceof Object)) saved.picks = {};
      saved.picks[here] = mine;
    });
    count(q.closest('.quiz'));
    why.focus(); // a screen reader reads the verdict. Tab goes on to the next question, Shift+Tab back to the choices still open
  });
})();
