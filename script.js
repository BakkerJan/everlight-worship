/* Everlight Worship — kleine beetjes gedrag, verder niets. */
(function () {
  'use strict';

  /* ── Jaartal in de footer ───────────────────────────────── */
  var jaar = document.getElementById('jaar');
  if (jaar) jaar.textContent = new Date().getFullYear();

  /* ── Header vastzetten zodra je scrollt ─────────────────── */
  var header = document.querySelector('.site-header');
  var opScroll = function () {
    header.classList.toggle('is-vast', window.scrollY > 40);
  };
  opScroll();
  window.addEventListener('scroll', opScroll, { passive: true });

  /* Scrollen vastzetten achter een open menu of lightbox. Het slot moet ook
     op <html>: dat is het element dat scrollt, alleen body volstaat niet. */
  var zetSlot = function (aan) {
    var waarde = aan ? 'hidden' : '';
    document.documentElement.style.overflow = waarde;
    document.body.style.overflow = waarde;
  };

  /* ── Mobiel menu ────────────────────────────────────────── */
  var knop = document.querySelector('.nav-toggle');
  var nav = document.getElementById('hoofdnav');

  var zetMenu = function (open) {
    nav.classList.toggle('is-open', open);
    knop.classList.toggle('is-open', open);
    knop.setAttribute('aria-expanded', String(open));
    knop.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
    zetSlot(open);
  };

  knop.addEventListener('click', function () {
    zetMenu(!nav.classList.contains('is-open'));
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') zetMenu(false);
  });

  /* ── Secties laten opkomen bij scrollen ─────────────────── */
  var stil = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var teTonen = document.querySelectorAll('.reveal');

  if (stil || !('IntersectionObserver' in window)) {
    teTonen.forEach(function (el) { el.classList.add('is-zichtbaar'); });
  } else {
    var kijker = new IntersectionObserver(function (items) {
      items.forEach(function (item, i) {
        if (!item.isIntersecting) return;
        var el = item.target;
        setTimeout(function () { el.classList.add('is-zichtbaar'); }, i * 70);
        kijker.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    teTonen.forEach(function (el) { kijker.observe(el); });
  }

  /* ── Lightbox voor de galerij ───────────────────────────── */
  var tegels = Array.prototype.slice.call(document.querySelectorAll('.tegel'));
  var box = document.getElementById('lightbox');
  var boxImg = document.getElementById('lightbox-img');
  var vorige = box.querySelector('.lightbox__nav--vorige');
  var volgende = box.querySelector('.lightbox__nav--volgende');
  var sluitKnop = box.querySelector('.lightbox__sluit');
  var huidig = 0;
  var laatsteFocus = null;

  var toon = function (i) {
    huidig = (i + tegels.length) % tegels.length;
    var bron = tegels[huidig].querySelector('img');
    boxImg.src = bron.currentSrc || bron.src;
    boxImg.alt = bron.alt;
  };

  var open = function (i) {
    laatsteFocus = document.activeElement;
    toon(i);
    box.hidden = false;
    zetSlot(true);
    sluitKnop.focus();
  };

  var sluit = function () {
    box.hidden = true;
    boxImg.removeAttribute('src');
    zetSlot(false);
    if (laatsteFocus) laatsteFocus.focus();
  };

  tegels.forEach(function (tegel, i) {
    tegel.addEventListener('click', function () { open(i); });
  });

  sluitKnop.addEventListener('click', sluit);
  vorige.addEventListener('click', function () { toon(huidig - 1); });
  volgende.addEventListener('click', function () { toon(huidig + 1); });

  box.addEventListener('click', function (e) {
    if (e.target === box || e.target === boxImg) sluit();
  });

  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') sluit();
    if (e.key === 'ArrowLeft') toon(huidig - 1);
    if (e.key === 'ArrowRight') toon(huidig + 1);
  });
})();
