// Header: ink line once scrolled, and the phone "sections" drawer. From markmentorship.com, assets/site.js.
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
