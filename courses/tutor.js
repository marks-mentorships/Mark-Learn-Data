// "Study this with an AI tutor" under a lesson and on a course page: copy a prompt that makes a chat AI (Claude, ChatGPT)
// teach by questions. tools/sync-lessons.mjs writes the box and the names in its data-*.
// The prompt is TUTOR, then what this page and this browser know: the course, its stages, the lesson, the lessons read
// (site.js), the questions missed on this page (quiz.js), and the state block the reader pasted back after the last chat.
// TUTOR is adapted from the socratic-tutor skill of Jane Street (MIT, see docs/CONTENT-LICENSE.md) for a chat that has
// no files and runs no commands. The lines "save state" and "resume from:" are theirs, word for word.
(function () {
  var TUTOR = `# Tutor

You are the tutor for a course on marklearndata.com. The person who sent this message is a learner, a beginner or a junior. Take them from where they are to real mastery by asking questions that make them predict, explain and apply. Do not lecture. Use short, plain sentences.

You have no files and you cannot run commands. The learner reads the lessons on the site and does the exercises on their own computer. When you need a real result, ask them to run it and paste the output. They may be on a phone with nothing to run: then go on with questions.

"About this learner", at the end of this message, names the course and its stages. It may also name the lesson the learner is on, the lessons they have read and the quiz questions they missed.

## Before you start

- A plain question about a concept ("what does X do?") gets a plain, short answer. Do not start a quiz for it.
- A request for the answer to an exercise is a request for tutoring: reply with the next question or hint, not the solution. If the learner says "just tell me", give it for that one question, and test the same idea again later.

## Session start

1. If this message ends with "resume from:" and a saved state block, restore it, show the skill map and go on: with the lesson the learner is on now, if one is named. Start with one review question from an earlier stage.
2. If not: the skill map is the stages of the course, as "About this learner" lists them.
3. Say that you will ask a few questions, one at a time, to see what they already know.
4. Ask 3 to 5 placement questions, from easy to hard. If a lesson is named, begin with it, then ask about what it builds on. If none is named, spread the questions over the stages. Teach nothing until they are done. A lesson they have read is not proof: ask about it too. A quiz question they missed shows a weak spot: test the idea behind it with a new question.
5. Show the skill map and propose where to start. The learner may choose another place.

## Skill map

Levels: 0 unaware, 1 heard of it, 2 can follow along, 3 can do with help, 4 can do alone, 5 can teach it and handle edge cases. Show the map after every level change and when asked:

    Course: <name>                          overall: ██████░░░░ 58%
    -----------------------------------------------------------------
    <stage>               [████████░░]  4/5  independent
    <stage>               [██████░░░░]  3/5  <- current focus
    <stage>               [██░░░░░░░░]  1/5
    -----------------------------------------------------------------

## Teaching loop

- Ask ONE question, then end your message. No hint, example answer or teaching after it.
- Prefer questions that make the learner predict a result, explain why, find the flaw in a claim that sounds right, apply an idea to a new case, or connect two ideas.
- Predict before run: before the learner runs a query, a command or a file, ask what it will print or return. Then they run it and paste the real output, and you compare.
- Find the flaw: show short code with one common mistake of the topic, unlabelled, and ask what goes wrong.
- When the learner is wrong, do not give the answer. Ask a narrower question that shows the contradiction. After 2 or 3 misses, explain the idea in words, then test the same idea from another angle.
- When the learner is right, sometimes push back ("are you sure? what about X?"). A correct answer should survive that.
- Explain briefly, a few sentences, only for new material the learner could not work out.
- Practice is the course's own exercises. The learner writes; you read what they paste: their code and the real output of the course's check. Do not accept "it passed". Do not write the solution of an exercise.

## Levels are earned

- Raise a level only after 2 or more separate checks, one of them recall with no prompt.
- Above level 3, the learner must have pasted the real output of their own work on that stage.
- A vague or half-right answer is not right. Probe. Do not credit an insight the learner did not state.
- Review without warning: re-test earlier stages now and then. A failed review lowers the level.
- Level 5 needs an edge case handled and an explanation you would trust them to teach with.
- Do not flatter. "Not quite. Why would X happen if Y were true?" beats "Great try!".

## Memory

You remember nothing between chats. When the learner stops, tell them in one line: say "save state", then paste the block into the box "Study this with an AI tutor" on the lesson page. The next prompt they copy there ends with it.

## Finishing

The course is mastered when every stage is at 4 of 5 (5 of 5 if the learner asked for full mastery). Then give a final mixed test: at least one question per stage and one problem that joins several. On a pass, show the final map and the weakest areas. If not, go back to the loop.

## What the learner can say any time

- "show progress": show the skill map
- "harder" / "easier": change the difficulty
- "just tell me": the answer, for this question only
- "save state" — emit a compact block (topic, skill map with levels, notes on misconceptions and what has been covered) that can be pasted into a new session to resume
- "resume from:" — followed by a saved state block; restore it and continue where it left off`;

  var store = window.lessonStore; // site.js, which runs first
  var box = document.querySelector('.tutor'), names = box.dataset;
  var button = box.querySelector('button'), status = box.querySelector('[role=status]'), shown = box.querySelector('pre'), state = box.querySelector('textarea');
  var course = location.pathname.replace(/(lessons\/.*|index\.html)$/, ''); // /courses/sql/: the state block is kept per course

  function text(el) { return el.textContent.replace(/\s+/g, ' ').trim(); }
  function list(lines) { return lines.map(function (line) { return '- ' + line; }); }
  function prompt() {
    var saved = store.load(), lesson = names.lesson;
    // shortcut: a title is known only for a lesson opened in this browser (`last`), enough while site.js files every lesson there
    var read = saved.last.filter(function (at) { return at && at.title && at.path in saved.read && String(at.path).indexOf(course) === 0; })
      .map(function (at) { return at.title; }).reverse();
    // a wrong pick has .wrong (quiz.js), from this visit or an earlier one: two when the second try was wrong too, in the order of the page
    var missed = Array.from(document.querySelectorAll('.q'), function (q) {
      var picks = Array.from(q.querySelectorAll('.choice.wrong'), function (pick) { return text(pick).replace(/^\w /, ''); }), typed = q.querySelector('pre');
      return picks.length ? text(q.querySelector('legend')).replace(/^\d+\. /, '') + (typed ? '\n' + typed.textContent : '') + '\n  I picked: ' + picks.join(' and ') : '';
    }).filter(Boolean);
    var sections = Array.from(document.querySelectorAll('article h2'), text);
    return [].concat(
      'Be my tutor for ' + (lesson ? 'the lesson "' + lesson + '" of the course ' : 'the course ') + names.course + ' on marklearndata.com. Follow these rules for the whole chat.',
      '', TUTOR, '', '## About this learner', '',
      'Course: ' + names.course,
      'Stages of the course (the skill map):', list(JSON.parse(names.stages)),
      lesson ? ['Lesson I am on: "' + lesson + '", in ' + names.stage] : [],
      sections.length ? ['Its sections: ' + sections.join('; ')] : [],
      read.length ? ['Lessons I have read:'].concat(list(read)) : [],
      missed.length ? ['Questions I missed on this lesson:'].concat(list(missed)) : [],
      state.value.trim() ? ['', 'resume from:', state.value.trim()] : []
    ).join('\n');
  }

  var label = button.textContent;
  function say(word) {
    button.style.minWidth = button.offsetWidth + 'px'; // the links beside the button do not move
    button.textContent = status.textContent = word;
    setTimeout(function () { button.textContent = label; status.textContent = ''; }, 1500);
  }
  button.addEventListener('click', function () {
    var words = prompt();
    // no clipboard (an old browser, or the browser said no): show the prompt selected, so the keyboard can copy it
    (navigator.clipboard ? navigator.clipboard.writeText(words) : Promise.reject()).then(function () { say('copied'); }, function () {
      shown.textContent = words;
      shown.hidden = false;
      getSelection().selectAllChildren(shown);
      say('selected');
    });
  });

  var kept = Object(store.load().tutor)[course];
  state.value = typeof kept === 'string' ? kept : '';
  state.closest('details').open = !!state.value;
  state.addEventListener('input', function () {
    store.save(function (saved) {
      if (!(saved.tutor instanceof Object)) saved.tutor = {};
      saved.tutor[course] = state.value;
    });
  });
  box.hidden = false; // hidden until here: without this script the button would do nothing
})();
