/* =========================================================
   Divya Poetry: Homepage script (no libraries needed)
   1 Lamp theme switch | 2 Mobile navigation | 3 Missing images
   4-5 Curtains and scroll (automatic) | 6 Film strip | 7 Typewriter | 8 Year
   ========================================================= */
(function () {
  'use strict';

  var root = document.documentElement;
  var THEME_KEY = 'divya-theme';
  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  var themeBtn = document.getElementById('themeToggle');
  var navBtn = document.getElementById('navToggle');
  var nav = document.getElementById('siteNav');

  /* 1. LAMP THEME SWITCH ----------------------------------- */
  function getSavedTheme() {
    try {
      var saved = localStorage.getItem(THEME_KEY);
      return saved === 'light' || saved === 'dark' ? saved : null;
    } catch (e) {
      return null;
    }
  }

  function getSystemTheme() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeBtn) themeBtn.setAttribute('aria-checked', String(theme === 'dark'));
  }

  applyTheme(getSavedTheme() || getSystemTheme());

  if (themeBtn) {
    // A native <button>, so Enter and Space work as well as clicks
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* ignore */ }
    });
  }

  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var onSystemChange = function () {
      if (!getSavedTheme()) applyTheme(getSystemTheme());
    };
    if (mq.addEventListener) mq.addEventListener('change', onSystemChange);
    else if (mq.addListener) mq.addListener(onSystemChange);
  }

  /* 2. MOBILE NAVIGATION ----------------------------------- */
  function setNav(open) {
    nav.classList.toggle('is-open', open);
    navBtn.setAttribute('aria-expanded', String(open));
    navBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  if (navBtn && nav) {
    navBtn.addEventListener('click', function () {
      setNav(!nav.classList.contains('is-open'));
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setNav(false);
        navBtn.focus();
      }
    });
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setNav(false);
    });
    document.addEventListener('click', function (event) {
      if (!nav.contains(event.target) && !navBtn.contains(event.target)) setNav(false);
    });
  }

  /* 3. MISSING IMAGES -------------------------------------- */
  Array.prototype.forEach.call(document.querySelectorAll('.frame img'), function (img) {
    function markMissing() {
      var frame = img.closest('.frame');
      if (frame) frame.classList.add('is-missing');
    }
    if (img.complete && img.naturalWidth === 0) markMissing();
    img.addEventListener('error', markMissing);
  });

  /* 4 + 5. CURTAINS AND SCROLL: play once, automatically ---- */
  // The "anim" class is what hides the book behind closed curtains and rolls
  // the poem up. If this script fails to load, the class is never added and
  // both the book and the poem stay fully visible.
  root.classList.add('anim');

  function playOnce(el, threshold) {
    if (!el) return;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      el.classList.add('is-in'); // no animation: show the finished state
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          el.classList.add('is-in');
          observer.disconnect(); // never replays
        }
      });
    }, { threshold: threshold });
    observer.observe(el);
  }

  playOnce(document.getElementById('stage'), 0.4);
  playOnce(document.getElementById('scroll'), 0.2);

  /* 6. FILM STRIP ENTRANCE --------------------------------- */
  var film = document.getElementById('film');
  if (film) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      film.classList.add('is-in');
    } else {
      var filmObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            film.classList.add('is-in');
            filmObserver.disconnect();
          }
        });
      }, { threshold: 0.35 });
      filmObserver.observe(film);
    }
  }

  /* 7. TYPEWRITER ------------------------------------------ */
  // The full sentences are already in the page for screen readers
  // (.sr-only). The visible copy is aria-hidden and types itself once.
  var typewriter = document.getElementById('typewriter');
  if (typewriter && !reduceMotion && 'IntersectionObserver' in window) {
    var lines = Array.prototype.slice.call(typewriter.querySelectorAll('[data-type]'));
    var texts = lines.map(function (el) { return el.textContent; });
    var SPEED = 32; // milliseconds per character

    // Keep each line's height so the page does not jump while typing
    lines.forEach(function (el) {
      el.style.display = 'block';
      el.style.minHeight = el.offsetHeight + 'px';
      el.textContent = '';
    });

    var typeLine = function (index) {
      if (index >= lines.length) {
        lines[lines.length - 1].classList.remove('is-active');
        return;
      }
      var el = lines[index];
      var text = texts[index];
      var i = 0;
      el.classList.add('is-active');
      var timer = setInterval(function () {
        i += 1;
        el.textContent = text.slice(0, i);
        if (i >= text.length) {
          clearInterval(timer);
          if (index < lines.length - 1) el.classList.remove('is-active');
          setTimeout(function () { typeLine(index + 1); }, 350);
        }
      }, SPEED);
    };

    var twObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          twObserver.disconnect();
          typeLine(0);
        }
      });
    }, { threshold: 0.4 });
    twObserver.observe(typewriter);
  }

  /* 8. FOOTER YEAR ----------------------------------------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
