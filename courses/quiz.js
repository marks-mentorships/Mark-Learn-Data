// "Check yourself" under a lesson: lock the pick, mark right and wrong, show why.
// tools/sync-lessons.mjs writes the questions. After markmentorship.com, assets/quiz.js.
(function () {
  // hidden until here: without this script the choices would do nothing
  document.querySelectorAll('.quiz').forEach(function (quiz) { quiz.hidden = false; });

  document.addEventListener('click', function (e) {
    var pick = e.target.closest('.q .choice');
    if (!pick || pick.disabled) return;
    var q = pick.closest('.q');
    var right = q.querySelector('.choice[data-correct]');
    var why = q.querySelector('.why');
    q.querySelectorAll('.choice').forEach(function (choice) { choice.disabled = true; });
    right.classList.add('right');
    if (pick !== right) pick.classList.add('wrong');
    why.firstElementChild.textContent = pick === right ? 'Right.' : 'Not quite. The answer is ' + right.firstElementChild.textContent + '.';
    why.hidden = false;
    why.focus(); // a screen reader reads the verdict, and Tab goes on to the next question
  });
})();
