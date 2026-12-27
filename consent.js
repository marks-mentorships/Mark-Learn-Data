// Cookie choice and visit counting, from markmentorship.com (the <head> snippet and initConsent()).
// One difference: nothing is requested from Google or Clarity until the visitor says yes.
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.clarity = window.clarity || function(){(clarity.q = clarity.q || []).push(arguments);};
(function () {
  var loaded = false;
  function tell(command, a) {
    gtag('consent', command, { analytics_storage: a, ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  }
  function script(src) {
    var s = document.createElement('script');
    s.async = true;
    s.src = src;
    document.head.appendChild(s);
  }
  function load() {
    if (loaded) return;
    loaded = true;
    tell('update', 'granted');
    clarity('consentv2', { analytics_Storage: 'granted', ad_Storage: 'denied' });
    dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    script('https://www.googletagmanager.com/gtm.js?id=GTM-KVM572XB');
    script('https://www.clarity.ms/tag/zevcpmfyfc');
  }
  function apply(choice) {
    if (choice === 'yes') return load();
    if (!loaded) return;
    // yes taken back: clear the cookies' permission, then start again without the tags
    tell('update', 'denied');
    clarity('consentv2', { analytics_Storage: 'denied', ad_Storage: 'denied' });
    location.reload();
  }
  function stored() { try { return localStorage.getItem('consent'); } catch (e) { return null; } }

  tell('default', 'denied');
  gtag('set', 'linker', { domains: ['markmentorship.com', 'marklearndata.com'] });
  apply(stored());
  addEventListener('storage', function (e) { if (e.key === 'consent') apply(e.newValue); }); // changed in another tab

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (loaded && a && a.hostname === 'markmentorship.com' && (a.hash === '#note' || a.closest('.header-actions'))) gtag('event', 'mentor_click');
  });

  document.addEventListener('DOMContentLoaded', function () {
    var banner = document.getElementById('consent');
    if (!banner) return;
    var choice = stored();
    banner.hidden = choice === 'yes' || choice === 'no';
    banner.addEventListener('click', function (e) {
      var answer = e.target.getAttribute('data-consent');
      if (!answer) return;
      try { localStorage.setItem('consent', answer); } catch (err) {}
      banner.hidden = true;
      apply(answer);
    });
    var reopen = document.getElementById('consent-open');
    if (reopen) reopen.addEventListener('click', function () { banner.hidden = false; });
  });
})();
