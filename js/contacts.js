/* =========================================================
   Divya Poetry: Contact page script
   Only the Contact-page forms. The lamp theme switch, mobile menu and footer
   year live in js/script.js and are NOT repeated here.
   0 Settings | 1 Validation | 2 Sending | 3 The two forms
   ========================================================= */
(function () {
  'use strict';

  /* 0. SETTINGS ---------------------------------------------
     Both forms (the ordinary letter and the custom-poem request) post to this one
     Formspree form. Formspree emails each submission to the address registered for
     the form in the Formspree dashboard (dimvyaatwork@gmail.com). The address is
     not stored in this file, and no secret is needed here: the form URL is public by design.
     The two kinds of message are told apart by their email subject line and by the
     "form_type" field inside the email. */
  var FORM_ENDPOINT = 'https://formspree.io/f/mzeedbbr';
  var TIMEOUT_MS = 20000;

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  /* 1. VALIDATION ------------------------------------------ */
  function errBox(input) { return document.getElementById('e-' + input.id); }
  function setError(input, msg) {
    var box = errBox(input);
    if (box) { box.textContent = msg; box.hidden = !msg; }
    if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
  }
  function check(input) {
    var v = input.value.trim();
    if (input.required && !v) return input.getAttribute('data-msg-required') || 'This field is required.';
    if (input.type === 'email' && v && !EMAIL_RE.test(v)) return input.getAttribute('data-msg-invalid') || 'Please enter a valid email address.';
    return '';
  }

  /* 2. SENDING --------------------------------------------- */
  // Resolves ONLY when Formspree accepts the submission (HTTP 2xx).
  // Rejects with an Error whose .userMessage is safe to show the visitor.
  function send(payload) {
    var ctl = ('AbortController' in window) ? new AbortController() : null;
    var timer = ctl ? setTimeout(function () { ctl.abort(); }, TIMEOUT_MS) : null;
    function done() { if (timer) clearTimeout(timer); }

    return fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload),
      signal: ctl ? ctl.signal : undefined
    }).then(function (res) {
      done();
      if (res.ok) return; // accepted by Formspree: the only success condition

      // Formspree explains problems as { error: "...", errors: [{ field, code, message }] }
      return res.json().catch(function () { return {}; }).then(function (data) {
        var parts = [];
        if (data && Array.isArray(data.errors)) {
          data.errors.forEach(function (e) {
            if (e && e.message) parts.push((e.field ? e.field + ': ' : '') + e.message);
          });
        }
        if (!parts.length && data && data.error) parts.push(String(data.error));
        var detail = parts.join(' ');
        var err = new Error('Formspree rejected the submission (HTTP ' + res.status + ')' + (detail ? ': ' + detail : ''));
        err.userMessage = detail || ('The mail service answered with an error (' + res.status + ').');
        err.status = res.status;
        err.data = data;
        throw err;
      });
    }, function (e) {
      done();
      var err = new Error('Could not reach Formspree: ' + (e && e.message ? e.message : e));
      err.userMessage = (e && e.name === 'AbortError')
        ? 'The request took too long and was stopped.'
        : 'Could not connect. Please check your internet connection.';
      err.cause = e;
      throw err;
    });
  }

  /* 3. THE TWO FORMS --------------------------------------- */
  function wire(opts) {
    var form = document.getElementById(opts.form);
    if (!form) return;
    var status = document.getElementById(opts.status);
    var btn = form.querySelector('button[type="submit"]');
    var btnText = btn.textContent;
    var busy = false;
    var inputs = Array.prototype.slice.call(form.querySelectorAll('input[required], textarea[required]'));
    form.setAttribute('novalidate', '');

    function say(text, warn) {
      status.textContent = text; status.hidden = !text;
      status.className = 'form-status' + (warn ? ' form-status--warn' : '');
    }

    // Once a field has been marked wrong, re-check it as the visitor types so the message clears when fixed
    inputs.forEach(function (input) {
      input.addEventListener('input', function () { if (input.getAttribute('aria-invalid')) setError(input, check(input)); });
      input.addEventListener('blur', function () { if (input.value.trim()) setError(input, check(input)); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (busy) return; // no accidental double submissions
      var first = null, bad = 0;
      inputs.forEach(function (input) {
        var msg = check(input);
        setError(input, msg);
        if (msg) { bad += 1; if (!first) first = input; }
      });
      if (bad) {
        say(bad === 1 ? 'One field needs another look before this can be sent.' : bad + ' fields need another look before this can be sent.', true);
        first.focus();
        return; // nothing is cleared
      }
      if (form.elements._honey && form.elements._honey.value) return; // a bot filled the hidden field

      busy = true; btn.disabled = true; btn.textContent = 'Sending…'; form.setAttribute('aria-busy', 'true');
      say('Sending…', false);

      send(opts.payload(form)).then(function () {
        // Formspree confirmed: only now is the form cleared and success shown
        form.reset();
        inputs.forEach(function (i) { setError(i, ''); });
        say(opts.success, false);
      }, function (err) {
        // The visitor's words stay in the form. The real reason goes to the console and, in plain words, to the page.
        console.error('[Divya Poetry] ' + opts.form + ' was not sent.', err);
        say('Sorry, this could not be sent. ' + (err && err.userMessage ? err.userMessage + ' ' : '') + 'Your words are still here, so nothing has been lost. Please try again in a moment.', true);
      }).then(function () {
        busy = false; btn.disabled = false; btn.textContent = btnText; form.removeAttribute('aria-busy');
      });
    });
  }

  function val(form, name) { var f = form.elements[name]; return f ? f.value.trim() : ''; }

  // Contact messages
  wire({
    form: 'contactForm', status: 'contactStatus',
    success: 'Thank you. Your letter has been sent.',
    payload: function (f) {
      return {
        _subject: 'Divya Poetry: Contact Message',
        _gotcha: val(f, '_honey'),
        form_type: 'Contact Message',
        name: val(f, 'name'),
        email: val(f, 'email'),   // Formspree uses this as the Reply-To address
        subject: val(f, 'subject') || '(none)',
        message: val(f, 'message')
      };
    }
  });

  // Custom poem requests
  wire({
    form: 'poemForm', status: 'poemStatus',
    success: 'Your request has been sent. Thank you for trusting me with it.',
    payload: function (f) {
      return {
        _subject: 'Divya Poetry: CUSTOM POEM REQUEST',
        _gotcha: val(f, '_honey'),
        form_type: 'CUSTOM POEM REQUEST',
        name: val(f, 'name') || '(not given)',
        email: val(f, 'email'),
        poem_topic: val(f, 'topic'),
        preferred_mood: val(f, 'mood') || '(no preference)',
        additional_context: val(f, 'details') || '(none)'
      };
    }
  });
})();
