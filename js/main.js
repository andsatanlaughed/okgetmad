/* OK GET MAD — okgetmad.com
   Menu, section highlighting, T.I.P.S. cards, the T.I.P.S. diagnostic,
   the Apply the Mantra tabs, and the contact form (opens the visitor's
   email app). Nothing typed into the diagnostic is sent anywhere. */
(function () {
  'use strict';

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Mobile menu ---------- */

  // The icon and the Menu/Close label follow aria-expanded (Tailwind's
  // group-aria-expanded); the menu follows data-open (data-[open=false]:hidden).
  var toggle = document.querySelector('[data-nav-toggle]');
  var nav = document.getElementById('site-nav');

  function setNav(open) {
    toggle.setAttribute('aria-expanded', String(open));
    nav.setAttribute('data-open', String(open));
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setNav(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setNav(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.getAttribute('data-open') === 'true') {
        setNav(false);
        toggle.focus();
      }
    });
  }

  /* ---------- Highlight the section in view ---------- */

  var navLinks = {};
  document.querySelectorAll('#site-nav a[href^="#"]').forEach(function (a) {
    navLinks[a.getAttribute('href').slice(1)] = a;
  });
  // Sections without their own menu item light up their parent's.
  var sectionToLink = { 'two-directions': 'reframe' };

  if ('IntersectionObserver' in window) {
    var current = null;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = sectionToLink[entry.target.id] || entry.target.id;
        var link = navLinks[id] || null;
        if (link === current) return;
        if (current) current.removeAttribute('aria-current');
        if (link) link.setAttribute('aria-current', 'true');
        current = link;
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main > section[id]').forEach(function (s) { observer.observe(s); });
  }

  /* ---------- T.I.P.S. cards ---------- */

  // Without JavaScript the details show (no-js:block) and the hint hides.
  document.querySelectorAll('[data-tips-toggle]').forEach(function (btn) {
    var more = document.getElementById(btn.getAttribute('aria-controls'));
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      more.hidden = !open;
    });
  });

  /* ---------- T.I.P.S. diagnostic ---------- */

  var NAMES = { T: 'Things', I: 'Ideas', P: 'People', S: 'Situations' };
  var HINTS = {
    T: 'Name the Thing precisely. What deeper constraint does it reveal, and can it be redesigned rather than merely endured?',
    I: 'Separate the Idea from the person who holds it. Can it be refined, replaced, or integrated?',
    P: 'Distinguish the person from the behavior or the temporary state. Where is constructive engagement still possible? No one left behind.',
    S: 'Map the Situation as a temporary system. Its current arrangement is not inevitable. What could be redesigned?'
  };

  var diagForm = document.getElementById('diag-form');
  if (diagForm) {
    var hintsEl = document.getElementById('diag-hints');
    var resultEl = document.getElementById('diag-result');
    var outputEl = document.getElementById('diag-output');
    var statusEl = document.getElementById('diag-status');
    var nameField = document.getElementById('diag-name');

    var checked = function () {
      return Array.prototype.map.call(
        diagForm.querySelectorAll('input[name="tips"]:checked'),
        function (i) { return i.value; }
      );
    };

    var renderHints = function () {
      hintsEl.textContent = '';
      checked().forEach(function (key) {
        var li = document.createElement('li');
        li.className = 'rounded-r-lg border-l-[3px] border-brand-red bg-white/[0.04] px-4 py-3 text-[0.95rem]';
        var b = document.createElement('b');
        b.className = 'text-brand-gold';
        b.textContent = NAMES[key] + ': ';
        li.appendChild(b);
        li.appendChild(document.createTextNode(HINTS[key]));
        hintsEl.appendChild(li);
      });
    };

    var today = function () {
      return new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    };

    var indent = function (text) {
      text = (text || '').trim();
      if (!text) return '   (not filled in yet)';
      return text.split(/\r?\n/).map(function (line) { return '   ' + line; }).join('\n');
    };

    var buildText = function () {
      var tips = checked().map(function (k) { return k + '. ' + NAMES[k]; });
      return [
        '. . . OK GET MAD: my T.I.P.S. diagnostic',
        today(),
        '',
        '1. The disturbance:',
        indent(nameField.value),
        '',
        '2. Which T.I.P.S. it is:',
        '   ' + (tips.length ? tips.join(', ') : '(none chosen yet)'),
        '',
        '3. The bigger iceberg underneath:',
        indent(document.getElementById('diag-iceberg').value),
        '',
        '4. My G.E.T. M.A.D. move:',
        indent(document.getElementById('diag-move').value),
        '',
        '. . . OK: pause, reevaluate, resolve, reset. Then G.E.T. M.A.D.',
        'Grow Effective Teams - Make A Difference!   OKgetmad.com'
      ].join('\n');
    };

    diagForm.addEventListener('change', function (e) {
      if (e.target.name === 'tips') renderHints();
    });

    diagForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!nameField.value.trim()) {
        resultEl.hidden = true;
        nameField.focus();
        nameField.setAttribute('aria-invalid', 'true');
        nameField.placeholder = 'Start here: name the disturbance.';
        return;
      }
      nameField.removeAttribute('aria-invalid');
      outputEl.textContent = buildText();
      statusEl.textContent = '';
      resultEl.hidden = false;
      resultEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    diagForm.addEventListener('reset', function () {
      // The form clears itself after this event; tidy up once it has.
      setTimeout(function () {
        renderHints();
        resultEl.hidden = true;
        outputEl.textContent = '';
        statusEl.textContent = '';
        nameField.removeAttribute('aria-invalid');
        nameField.placeholder = 'What just happened?';
        nameField.focus();
      }, 0);
    });

    document.getElementById('diag-download').addEventListener('click', function () {
      var blob = new Blob([outputEl.textContent + '\n'], { type: 'text/plain;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'my-tips-diagnostic-' + new Date().toISOString().slice(0, 10) + '.txt';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      statusEl.textContent = 'Downloaded. It’s on your device only.';
    });

    document.getElementById('diag-copy').addEventListener('click', function () {
      var text = outputEl.textContent;
      var done = function () { statusEl.textContent = 'Copied. Paste it wherever you keep your notes.'; };
      var fallback = function () {
        var range = document.createRange();
        range.selectNodeContents(outputEl);
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
        sel.removeAllRanges();
        statusEl.textContent = ok ? 'Copied. Paste it wherever you keep your notes.' : 'Select the text above and copy it.';
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else {
        fallback();
      }
    });
  }

  /* ---------- Apply the Mantra tabs ---------- */

  var tabs = Array.prototype.slice.call(document.querySelectorAll('#apply [role="tab"]'));
  var applySection = document.getElementById('apply');

  var activate = function (tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
  };

  var tabForPanel = function (panelId) {
    for (var i = 0; i < tabs.length; i++) {
      if (tabs[i].getAttribute('aria-controls') === panelId) return tabs[i];
    }
    return null;
  };

  var setHash = function (hash) {
    if (window.history && history.replaceState) history.replaceState(null, '', hash);
  };

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () {
      activate(tab, false);
      setHash('#' + tab.getAttribute('aria-controls'));
    });
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = tabs[(i + 1) % tabs.length];
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      if (!next) return;
      e.preventDefault();
      activate(next, true);
      setHash('#' + next.getAttribute('aria-controls'));
    });
  });

  // Links such as #apply-church (the ticker, shared links) open that setting.
  var openFromHash = function (hash, smooth) {
    var tab = tabForPanel((hash || '').replace(/^#/, ''));
    if (!tab) return false;
    activate(tab, false);
    applySection.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
    return true;
  };

  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#apply-"]');
    if (!a) return;
    if (openFromHash(a.getAttribute('href'), true)) {
      e.preventDefault();
      setHash(a.getAttribute('href'));
    }
  });
  window.addEventListener('hashchange', function () { openFromHash(location.hash, true); });
  if (/^#apply-/.test(location.hash)) {
    // Wait for layout (fonts) so the scroll lands on the section.
    window.addEventListener('load', function () { openFromHash(location.hash, false); });
    openFromHash(location.hash, false);
  }

  /* ---------- Contact form: open the visitor's email app ---------- */

  var contact = document.getElementById('contact-form');
  if (contact) {
    contact.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!contact.checkValidity()) {
        contact.reportValidity();
        return;
      }
      var name = contact.elements.name.value.trim();
      var email = contact.elements.email.value.trim();
      var message = contact.elements.message.value.trim();
      var subject = 'OK GET MAD: a message from ' + name;
      var body = message + '\n\n' + name + '\n' + email;
      window.location.href = 'mailto:drb@DanBarton.me?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);
      var note = document.getElementById('contact-note');
      if (note) note.textContent = 'Your email app should open with your message. If it doesn’t, write to drb@DanBarton.me.';
    });
  }
})();
