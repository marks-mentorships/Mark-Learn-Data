// Cheat sheet pages: a copy button for every command. Progressive enhancement: without it the text can still be selected.
// An entry of keys to press has nothing to copy. The classes 'keys' and 'apart' come from src/sheet.js, see BRIEF.md.
(() => {
  const status = Object.assign(document.createElement('p'), { className: 'sr' }); // tells a screen reader what the button did
  status.setAttribute('role', 'status');
  document.querySelector('main').append(status);
  for (const code of document.querySelectorAll('.entry:not(.keys) code')) {
    const text = code.textContent.replace(/ {2,}#.*/g, ''); // no comment behind a command: a pasted # is not a comment in zsh, the Mac's shell
    const button = Object.assign(document.createElement('button'), { type: 'button', className: 'copy linklike hand', textContent: 'copy' });
    button.setAttribute('aria-label', 'copy ' + text.split('\n')[0]);
    const say = word => {
      button.textContent = status.textContent = word;
      setTimeout(() => { button.textContent = 'copy'; status.textContent = ''; }, 1500);
    };
    button.addEventListener('click', () => {
      // no clipboard (an old browser, or the browser said no): select the code, so the keyboard can copy it
      (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject())
        .then(() => say('copied'), () => { getSelection().selectAllChildren(code); say('selected'); });
    });
    // at the end of the note, or in one row with its own box when the entry has several
    if (code.closest('.apart')) {
      const box = code.parentNode, row = document.createElement('div');
      box.replaceWith(row);
      row.append(box, button);
    } else code.closest('.entry').querySelector('dd').append(button);
  }
})();
