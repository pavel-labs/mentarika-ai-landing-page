// Runs in <head> before the first paint, so neither the wrong theme nor the wrong language flashes.
// The file is inlined as it stands: its hash in the page's Content-Security-Policy is taken from
// this exact text, and everything that differs per page comes from data attributes on <html>.
(function () {
  var root = document.documentElement;

  function stored(key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      // Private mode or storage switched off: use what the browser says.
      return null;
    }
  }

  // Controls that only a script can serve stay hidden without this mark.
  root.dataset.scripts = 'on';

  var theme = stored(root.dataset.themeKey);
  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme =
    theme === 'light' || theme === 'dark' ? theme : prefersDark ? 'dark' : 'light';

  // Only the home pages list the homes. A deep link keeps the language it was shared in.
  if (!root.dataset.homes) return;
  var homes = JSON.parse(root.dataset.homes);

  function browserChoice() {
    var tags = navigator.languages || [navigator.language];
    for (var i = 0; i < tags.length; i++) {
      var language = String(tags[i]).toLowerCase().split('-')[0];
      if (homes[language]) return language;
    }
    return null;
  }

  // A choice made in the language menu always wins. The browser's language counts on the default
  // home only: /de/ or /ru/ is already a choice, made by whoever shared the link or by a search
  // result, and crawlers render with an English locale.
  var saved = stored(root.dataset.localeKey);
  var target = homes[saved] ? saved : root.dataset.defaultHome ? browserChoice() : null;

  // `replace`: Back should leave the site, not bounce through the redirect.
  if (target && target !== root.lang) location.replace(homes[target]);
})();
