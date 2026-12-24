/* =========================================================
   Divya Poetry: About page script
   Only the About-page extras. The lamp theme switch, mobile menu,
   film-strip entrance and footer year live in js/script.js and are
   NOT repeated here.
   1 Scroll reveals | 2 Instagram counters | 3 Film-strip parallax
   ========================================================= */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var hasObserver = 'IntersectionObserver' in window;
  var animate = !reduceMotion && hasObserver;

  /* 1. SCROLL REVEALS -------------------------------------- */
  // Content is only hidden (by CSS) after the class below is added, and
  // every item is revealed once. With no JavaScript, nothing is hidden.
  var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  if (!animate) {
    items.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    root.classList.add('reveal-ready');
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { revealObserver.observe(el); });
  }

  /* 2. INSTAGRAM COUNTERS ---------------------------------- */
  // The final numbers are already written in the HTML. The count-up only
  // runs once, when the board scrolls into view, and ends on those numbers.
  var board = document.getElementById('board');
  var counters = Array.prototype.slice.call(document.querySelectorAll('[data-count]'));

  function runCounters() {
    var start = null;
    var DURATION = 1600;
    function format(el, value) {
      var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
      return value.toFixed(decimals) + (el.getAttribute('data-suffix') || '');
    }
    function step(now) {
      if (start === null) start = now;
      var t = Math.min((now - start) / DURATION, 1);
      var eased = 1 - Math.pow(1 - t, 3);
      counters.forEach(function (el) {
        el.textContent = format(el, parseFloat(el.getAttribute('data-count')) * eased);
      });
      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        // Land exactly on the written figures
        counters.forEach(function (el) {
          el.textContent = format(el, parseFloat(el.getAttribute('data-count')));
        });
      }
    }
    requestAnimationFrame(step);
  }

  if (board && counters.length && animate) {
    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          counterObserver.disconnect();
          runCounters();
        }
      });
    }, { threshold: 0.25 });
    counterObserver.observe(board);
  }

  /* 3. FILM-STRIP PARALLAX --------------------------------- */
  // A very small vertical drift (about 14px at most) as the page scrolls.
  var filmWrap = document.querySelector('.about-film');
  if (filmWrap && !reduceMotion) {
    var ticking = false;
    var update = function () {
      var rect = filmWrap.getBoundingClientRect();
      var vh = window.innerHeight || document.documentElement.clientHeight;
      var offset = ((rect.top + rect.height / 2) - vh / 2) / vh; // about -1 to 1
      offset = Math.max(-1, Math.min(1, offset));
      filmWrap.style.setProperty('--py', (offset * -14).toFixed(1) + 'px');
      ticking = false;
    };
    var requestUpdate = function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    update();
  }
})();
