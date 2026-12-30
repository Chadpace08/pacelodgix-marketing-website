/* Phone menu for the Privacy and Terms pages. The home page's site.js expects
   the home page's own sections, so these two pages load this instead. */
(function () {
  var burger = document.getElementById('burger'), mnav = document.getElementById('mnav');
  if (!burger || !mnav) return;
  burger.addEventListener('click', function () {
    var open = mnav.hidden;
    mnav.hidden = !open;
    burger.setAttribute('aria-expanded', String(open));
  });
})();
