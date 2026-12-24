// Cheat sheet pages: a copy button on every entry. Progressive enhancement: without it the text can still be selected.
(() => {
  const status = Object.assign(document.createElement('p'), { className: 'sr' }); // tells a screen reader what the button did
  status.setAttribute('role', 'status');
  document.querySelector('main').append(status);
  for (const entry of document.querySelectorAll('.entry')) {
    const code = entry.querySelector('code');
    const button = Object.assign(document.createElement('button'), { type: 'button', className: 'copy linklike hand', textContent: 'copy' });
    button.setAttribute('aria-label', 'copy ' + code.textContent.split('\n')[0]);
    const say = word => {
      button.textContent = status.textContent = word;
      setTimeout(() => { button.textContent = 'copy'; status.textContent = ''; }, 1500);
    };
    button.addEventListener('click', () => {
      // no clipboard (an old browser, or the browser said no): select the code, so the keyboard can copy it
      (navigator.clipboard ? navigator.clipboard.writeText(code.textContent) : Promise.reject())
        .then(() => say('copied'), () => { getSelection().selectAllChildren(code); say('selected'); });
    });
    entry.querySelector('dd').append(button);
  }
})();
