// Language switch for .langs blocks. The <head> snippet sets html[data-lang] before paint; style.css shows the
// matching block (a section without that language falls back to en, then zh-Hant). Keep this fallback in step with style.css.
(function () {
  var root = document.documentElement;

  function shownLanguage(section) {
    var wanted = root.getAttribute('data-lang');
    var has = function (lang) { return section.querySelector(':scope > [data-lang="' + lang + '"]') !== null; };
    if (has(wanted)) return wanted;
    return has('en') && wanted === 'ja' ? 'en' : 'zh-Hant';
  }

  function sync() {
    document.querySelectorAll('.langs').forEach(function (section) {
      var shown = shownLanguage(section);
      section.querySelectorAll('.lang-switch button').forEach(function (button) {
        button.setAttribute('aria-pressed', String(button.getAttribute('data-set') === shown));
      });
    });
  }

  document.addEventListener('click', function (event) {
    var button = event.target.closest('.lang-switch button');
    if (!button) return;
    var lang = button.getAttribute('data-set');
    root.setAttribute('data-lang', lang);
    try { localStorage.setItem('lang', lang); } catch (error) {}
    sync();
  });

  sync();
})();
