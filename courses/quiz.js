// "Check yourself" under a lesson: lock the pick, mark right and wrong, show why, count, and keep the picks for the next visit.
// tools/sync-lessons.mjs writes the questions. After markmentorship.com, assets/quiz.js.
(function () {
  var store = window.lessonStore; // site.js, which runs first
  var here = location.pathname;

  // the picks of this page: { question id: letter in the quiz file }
  function picks(saved) { return Object(Object(saved.picks)[here]); }

  function mark(q, pick) {
    var right = q.querySelector('.choice[data-correct]');
    var why = q.querySelector('.why');
    q.querySelectorAll('.choice').forEach(function (choice) { choice.disabled = true; });
    right.classList.add('right');
    if (pick !== right) pick.classList.add('wrong');
    why.firstElementChild.textContent = pick === right ? 'Right.' : 'Not quite. The answer is ' + right.firstElementChild.textContent + '.';
    why.hidden = false;
    return why;
  }
  function count(quiz) {
    var all = quiz.querySelectorAll('.q').length, answered = quiz.querySelectorAll('.choice.right').length;
    var right = answered - quiz.querySelectorAll('.choice.wrong').length, score = quiz.querySelector('.score');
    score.hidden = !answered;
    score.querySelector('button').hidden = answered < all;
    score.firstElementChild.textContent = answered < all ? answered + ' of ' + all + ' answered' : right + ' of ' + all + ' right';
  }

  document.querySelectorAll('.quiz').forEach(function (quiz) {
    var kept = picks(store.load());
    quiz.querySelectorAll('.q').forEach(function (q) {
      var pick = Array.from(q.querySelectorAll('.choice')).find(function (choice) { return choice.dataset.key === kept[q.dataset.id]; });
      if (pick) mark(q, pick);
    });
    count(quiz);
    quiz.hidden = false; // hidden until here: without this script the choices would do nothing
    quiz.querySelector('.score button').addEventListener('click', function () {
      store.save(function (saved) { if (saved.picks) delete saved.picks[here]; });
      quiz.querySelectorAll('.choice').forEach(function (choice) {
        choice.disabled = false;
        choice.classList.remove('right', 'wrong', 'picked');
      });
      quiz.querySelectorAll('.why').forEach(function (why) { why.hidden = true; });
      count(quiz);
      quiz.querySelector('.choice').focus({ preventScroll: true });
      quiz.querySelector('h2').scrollIntoView();
    });
  });

  document.addEventListener('click', function (e) {
    var pick = e.target.closest('.q .choice');
    if (!pick || pick.disabled) return;
    var q = pick.closest('.q');
    pick.classList.add('picked'); // for the movement: an answer from an earlier visit has none
    var why = mark(q, pick);
    store.save(function (saved) {
      var mine = picks(saved);
      mine[q.dataset.id] = pick.dataset.key;
      if (!(saved.picks instanceof Object)) saved.picks = {};
      saved.picks[here] = mine;
    });
    count(q.closest('.quiz'));
    why.focus(); // a screen reader reads the verdict, and Tab goes on to the next question
  });
})();
