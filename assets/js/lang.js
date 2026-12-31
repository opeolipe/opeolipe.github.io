// The language links keep the section in view, else the URL hash: section ids are the same in every language.
// Only the href is changed, so keyboard and new-tab clicks behave like any link.
(function () {
  function section() {
    if (window.scrollY < 1) return location.hash;
    var parts = document.querySelectorAll('#about, main > section[id]');
    if (!parts.length) return location.hash;
    var found = '';
    parts.forEach(function (p) { if (p.getBoundingClientRect().top <= window.innerHeight / 3) found = '#' + p.id; });
    // The last sections cannot reach the upper third: at the end of the page, prefer a visible URL target.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      var target = location.hash && document.getElementById(location.hash.slice(1));
      var top = target ? target.getBoundingClientRect().top : -1;
      found = top >= 0 && top < window.innerHeight ? location.hash : '#' + parts[parts.length - 1].id;
    }
    return found || location.hash;
  }
  document.querySelectorAll('.langs a').forEach(function (a) {
    var base = a.getAttribute('href');
    function keep() { a.setAttribute('href', base + section()); }
    ['pointerdown', 'contextmenu', 'focus', 'click', 'auxclick'].forEach(function (e) { a.addEventListener(e, keep); });
  });
})();
