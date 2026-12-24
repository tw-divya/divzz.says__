/* =========================================================
   Divya Poetry: Books page script
   Only the Books-page extras. The lamp theme switch, mobile menu and footer
   year live in js/script.js and are NOT repeated here.
   1 Scroll reveals | 2 Hero tilt | 3 The book (click for its title page)
   ========================================================= */
(function () {
  'use strict';

  var root = document.documentElement;
  var $ = function (id) { return document.getElementById(id); };
  function reduced() { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  /* 1. SCROLL REVEALS -------------------------------------- */
  // Hidden by CSS only after "b-ready" is added here, so without JavaScript nothing is hidden.
  var items = Array.prototype.slice.call(document.querySelectorAll('.b-reveal'));
  if (items.length && 'IntersectionObserver' in window && !reduced()) {
    root.classList.add('b-ready');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  }

  /* 2. HERO TILT ------------------------------------------- */
  // On a mouse, the hero book turns a few degrees towards the pointer. Touch screens skip this.
  var stage = $('heroStage');
  var heroBook = $('heroBook');
  var finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (stage && heroBook && finePointer) {
    stage.addEventListener('pointermove', function (e) {
      if (reduced()) return;
      var r = stage.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      heroBook.style.setProperty('--ry', (26 - px * 16).toFixed(1) + 'deg');
      heroBook.style.setProperty('--rx', (3 - py * 8).toFixed(1) + 'deg');
    });
    stage.addEventListener('pointerleave', function () {
      heroBook.style.removeProperty('--ry');
      heroBook.style.removeProperty('--rx');
    });
  }

  /* 3. THE BOOK ------------------------------------------- */
  // Click (or tap) the cover: one title page fades in. The close button fades it away.
  var tome = $('tome');
  if (tome) (function () {
    var openBtn = $('tomeOpen'), backBtn = $('tomeBack'), hint = $('tomeHint'), say = $('tomeSay');

    function show() {
      tome.classList.add('is-open');
      openBtn.setAttribute('aria-expanded', 'true');
      backBtn.tabIndex = 0;
      if (hint) hint.textContent = '';
      if (say) say.textContent = 'Title page: जज़्बात-ए-प्यार, written by Divya Chawla.';
      backBtn.focus({ preventScroll: true });
    }
    function hide() {
      tome.classList.remove('is-open');
      openBtn.setAttribute('aria-expanded', 'false');
      backBtn.tabIndex = -1;
      if (hint) hint.textContent = 'Tap or click the cover to see its title page.';
      if (say) say.textContent = 'Back to the cover.';
      openBtn.focus({ preventScroll: true });
    }
    openBtn.addEventListener('click', show);
    backBtn.addEventListener('click', hide);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && tome.classList.contains('is-open') && tome.closest('section').contains(document.activeElement)) hide();
    });
  })();
})();
