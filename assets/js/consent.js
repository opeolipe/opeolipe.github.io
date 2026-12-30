(function () {
  var box = document.querySelector('[data-consent]');
  if (!box) return;
  var id = box.getAttribute('data-ga4');
  var key = 'analytics-consent';
  var opener = document.querySelector('[data-consent-open]');
  var loaded = false;

  function read() { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(key, v); } catch (e) {} }

  function show() {
    box.hidden = false;
    document.documentElement.style.setProperty('--consent-h', box.offsetHeight + 'px');
  }
  function hide() {
    box.hidden = true;
    document.documentElement.style.setProperty('--consent-h', '0px');
  }

  function load() {
    if (loaded) return;
    loaded = true;
    window['ga-disable-' + id] = false;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('consent', 'default', {
      ad_storage: 'denied', ad_user_data: 'denied',
      ad_personalization: 'denied', analytics_storage: 'granted'
    });
    gtag('js', new Date());
    gtag('config', id, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(s);
  }

  function withdraw() {
    window['ga-disable-' + id] = true;
    var host = location.hostname.split('.').slice(-2).join('.');
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name.indexOf('_ga') !== 0) return;
      var gone = name + '=; Max-Age=0; path=/';
      document.cookie = gone;
      document.cookie = gone + '; domain=.' + host;
    });
  }

  box.addEventListener('click', function (e) {
    var b = e.target.closest('[data-consent-set]');
    if (!b) return;
    var choice = b.getAttribute('data-consent-set');
    var returnFocus = box.contains(document.activeElement);
    save(choice);
    hide();
    if (returnFocus) (box.opened && opener ? opener : document.getElementById('main')).focus({ preventScroll: true });
    box.opened = false;
    if (choice === 'granted') load();
    else if (loaded) { withdraw(); location.reload(); }
    else withdraw();
  });

  // A choice made in another tab applies here too; withdrawal stops analytics and reloads.
  function sync() {
    var v = read();
    if (v === 'granted') return hide();
    if (v === null && !loaded) return;
    if (v === 'denied') hide();
    withdraw();
    if (loaded) location.reload();
  }
  window.addEventListener('storage', function (e) { if (e.key === key || e.key === null) sync(); });
  window.addEventListener('pageshow', function (e) { if (e.persisted && read() !== null) sync(); });

  // Escape closes the reopened panel and keeps the stored choice.
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || box.hidden || !box.opened || read() === null) return;
    box.opened = false;
    hide();
    if (opener) opener.focus();
  });

  document.addEventListener('DOMContentLoaded', function () {
    opener = document.querySelector('[data-consent-open]');
    if (!opener) return;
    opener.hidden = false;
    opener.addEventListener('click', function () { box.opened = true; show(); box.focus(); });
  });

  var stored = read();
  if (stored === 'granted') load();
  else if (stored !== 'denied') {
    // Wait for the fonts (3 s at most) so the notice does not re-wrap and jump after it appears.
    var shown = false;
    var first = function () { if (!shown && read() === null) show(); shown = true; };
    if (document.fonts && document.body.offsetWidth) document.fonts.ready.then(first);
    setTimeout(first, 3000);
  }
})();
