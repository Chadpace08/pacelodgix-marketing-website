/* ════════════════════════════════════════════════════════════════════════
   Pace Lodgix, smooth scrolling (23 Dec 2026, Chad's request)

   Mouse-wheel and trackpad scrolling glide to a stop, the same feel as
   7godelivery.com, using Lenis (lenis.min.js, loaded just before this file).
   Nothing else on the page changes: no design, wording or layout.

   - Touch scrolling on phones stays the phone's own scrolling.
   - Off when the visitor asks for reduced motion.
   - The page still scrolls the normal window, so every scroll effect in
     site.js (hero drift, pains, phone screen, appearance fade) keeps working.
   - Links to a spot on the same page (#pricing, #cta, ...) glide there too,
     landing where they always did (each target's scroll-margin-top is kept).
   - Inside anything marked data-lenis-prevent, the wheel scrolls that box.
   Remove the two <script> tags to go back to normal scrolling.
   ════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (typeof window.Lenis !== 'function') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var lenis = new window.Lenis({
    duration: 1.15,
    easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
    smoothWheel: true
  });
  window.plLenis = lenis;

  /* styles.css (privacy and terms pages) sets scroll-behavior: smooth on
     <html>. That would fight Lenis on every frame, so it is switched off
     while Lenis runs and put back if Lenis stops. */
  var root = document.documentElement, prevBehavior = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';

  function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
  requestAnimationFrame(raf);

  /* Same-page links: glide to the target instead of jumping. */
  function offsetFor(el) {
    var m = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
    var p = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    return -(m + p);
  }
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href').slice(1);
    if (!id) return;
    var target = document.getElementById(decodeURIComponent(id));
    if (!target) return;
    if (!window.plLenis) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: offsetFor(target) });
    if (history.pushState) history.pushState(null, '', '#' + id);
  });

  /* If the visitor turns reduced motion on while the page is open, stop. */
  var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  var off = function (ev) { if (ev.matches) { lenis.destroy(); window.plLenis = null; root.style.scrollBehavior = prevBehavior; } };
  if (mq.addEventListener) mq.addEventListener('change', off); else if (mq.addListener) mq.addListener(off);
})();
