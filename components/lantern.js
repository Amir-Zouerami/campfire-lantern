/* Lantern behaviours: tabs, dropdowns, selects, comboboxes, dialogs, toasts, copy buttons and the
   date, time, date-time and date-range pickers. Vanilla JS, no dependencies.
   Usage: <script src="components/lantern.js"></script>  then  Lantern.init(document)  (runs on load). */
(function () {
  'use strict';
  var DAY = 86400000;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var icon = function (name, cls) { return '<svg class="cl-i ' + (cls || '') + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; };

  /* ---- overlay plumbing: one open popup at a time, closes on outside click and Escape ---- */
  var openPopup = null;
  function closePopup() {
    if (!openPopup) return;
    openPopup.el.classList.remove('cl-open');
    if (openPopup.trigger) openPopup.trigger.setAttribute('aria-expanded', 'false');
    var cb = openPopup.onClose; openPopup = null; if (cb) cb();
  }
  function showPopup(el, trigger, onClose) {
    if (openPopup && openPopup.el === el) return;
    closePopup();
    el.classList.remove('cl-up');
    el.classList.add('cl-open');
    var r = el.getBoundingClientRect();
    if (r.bottom > window.innerHeight - 12 && el.parentElement.getBoundingClientRect().top > r.height + 20) el.classList.add('cl-up');
    if (trigger) trigger.setAttribute('aria-expanded', 'true');
    openPopup = { el: el, trigger: trigger, onClose: onClose };
  }
  document.addEventListener('mousedown', function (e) {
    if (openPopup && !openPopup.el.contains(e.target) && !(openPopup.el.parentElement && openPopup.el.parentElement.contains(e.target))) closePopup();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (openPopup) { var inp = openPopup.el.parentElement && openPopup.el.parentElement.querySelector('input'); closePopup(); if (inp && inp.closest('[data-cl]')) inp.focus(); } else { var d = $('.cl-backdrop.cl-open'); if (d) { d.classList.remove('cl-open'); if (d._opener) d._opener.focus(); } } }
  });

  /* ---- tabs ---- */
  function initTabs(root) {
    $$('[data-cl=tabs]', root).forEach(function (tabs) {
      var list = $('[role=tablist]', tabs), items = $$('[role=tab]', list), panels = $$('[role=tabpanel]', tabs);
      function select(i) {
        items.forEach(function (t, k) { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; });
        panels.forEach(function (p, k) { p.hidden = k !== i; });
      }
      items.forEach(function (t, i) {
        t.addEventListener('click', function () { select(i); });
        t.addEventListener('keydown', function (e) {
          var n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? items.length - 1 : null;
          if (n === null) return; e.preventDefault(); n = (n + items.length) % items.length; select(n); items[n].focus();
        });
      });
      select(Math.max(0, items.findIndex(function (t) { return t.getAttribute('aria-selected') === 'true'; })));
    });
  }

  /* ---- dropdown menu (button + .cl-menu) ---- */
  function initDropdowns(root) {
    $$('[data-cl=dropdown]', root).forEach(function (dd) {
      var btn = $('[data-cl-trigger]', dd), menu = $('.cl-menu', dd);
      btn.setAttribute('aria-haspopup', 'menu'); btn.setAttribute('aria-expanded', 'false');
      function items() { return $$('.cl-mi:not(:disabled)', menu); }
      btn.addEventListener('click', function () { menu.classList.contains('cl-open') ? closePopup() : (showPopup(menu, btn), items()[0] && items()[0].focus()); });
      menu.addEventListener('keydown', function (e) {
        var list = items(), i = list.indexOf(document.activeElement);
        if (e.key === 'ArrowDown') { e.preventDefault(); list[(i + 1) % list.length].focus(); }
        if (e.key === 'ArrowUp') { e.preventDefault(); list[(i - 1 + list.length) % list.length].focus(); }
        if (e.key === 'Escape') { closePopup(); btn.focus(); }
      });
      menu.addEventListener('click', function (e) { var mi = e.target.closest('.cl-mi'); if (mi) { toast({ title: mi.textContent.trim().split('\n')[0], tone: 'info' }); closePopup(); } });
    });
  }

  /* ---- select + combobox ---- */
  function initSelects(root) {
    $$('[data-cl=select],[data-cl=combobox]', root).forEach(function (dd) {
      var searchable = dd.getAttribute('data-cl') === 'combobox';
      var btn = $('.cl-select', dd), menu = $('.cl-menu', dd), label = $('.cl-val', btn);
      var options = $$('.cl-mi', menu); var empty = document.createElement('div'); empty.className = 'cl-empty-row'; empty.textContent = 'No matches'; empty.hidden = true;
      var input = null, hl = -1;
      btn.setAttribute('aria-haspopup', 'listbox'); btn.setAttribute('aria-expanded', 'false'); menu.setAttribute('role', 'listbox');
      options.forEach(function (o) { o.setAttribute('role', 'option'); if (!o.hasAttribute('aria-selected')) o.setAttribute('aria-selected', 'false'); o.dataset.label = o.textContent.trim(); });
      if (searchable) {
        var row = document.createElement('div'); row.className = 'cl-search-row';
        row.innerHTML = '<input type="text" placeholder="Search…" aria-label="Search options" autocomplete="off">';
        menu.insertBefore(row, menu.firstChild); menu.appendChild(empty); input = $('input', row);
        input.addEventListener('input', function () {
          var q = input.value.trim().toLowerCase(), any = false; hl = -1;
          options.forEach(function (o) {
            var t = o.dataset.label, k = q ? t.toLowerCase().indexOf(q) : -1, show = !q || k >= 0; o.hidden = !show; any = any || show;
            o.innerHTML = k >= 0 ? t.slice(0, k) + '<mark>' + t.slice(k, k + q.length) + '</mark>' + t.slice(k + q.length) : t;
          });
          empty.hidden = any;
        });
      }
      function visible() { return options.filter(function (o) { return !o.hidden && !o.disabled; }); }
      function mark(i) { var v = visible(); v.forEach(function (o, k) { o.classList.toggle('cl-hl', k === i); }); hl = i; if (v[i]) v[i].scrollIntoView({ block: 'nearest' }); }
      function choose(o) {
        options.forEach(function (x) { x.setAttribute('aria-selected', x === o); });
        label.textContent = o.dataset.label; label.classList.remove('cl-ph'); closePopup(); btn.focus();
      }
      function open() { showPopup(menu, btn); if (input) { input.value = ''; input.dispatchEvent(new Event('input')); input.focus(); } else mark(Math.max(0, visible().findIndex(function (o) { return o.getAttribute('aria-selected') === 'true'; }))); }
      btn.addEventListener('click', function () { menu.classList.contains('cl-open') ? closePopup() : open(); });
      btn.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
      menu.addEventListener('click', function (e) { var o = e.target.closest('.cl-mi'); if (o && !o.disabled) choose(o); });
      menu.addEventListener('keydown', function (e) {
        var v = visible();
        if (e.key === 'ArrowDown') { e.preventDefault(); mark((hl + 1) % v.length); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); mark((hl - 1 + v.length) % v.length); }
        else if (e.key === 'Enter' && v[hl]) { e.preventDefault(); choose(v[hl]); }
        else if (e.key === 'Escape') { closePopup(); btn.focus(); }
      });
    });
  }

  /* ---- dialogs ---- */
  function initDialogs(root) {
    $$('[data-cl-open]', root).forEach(function (b) {
      b.addEventListener('click', function () {
        var d = document.getElementById(b.getAttribute('data-cl-open')); if (!d) return;
        d._opener = b; d.classList.add('cl-open'); var f = $('[autofocus],[data-cl-safe]', d) || $('button,input', d); if (f) f.focus();
      });
    });
    $$('.cl-backdrop', root).forEach(function (d) {
      d.addEventListener('mousedown', function (e) { if (e.target === d) close(); });
      function close() { d.classList.remove('cl-open'); if (d._opener) d._opener.focus(); }
      d._close = close;
      $$('[data-cl-close]', d).forEach(function (c) { c.addEventListener('click', close); });
      d.addEventListener('keydown', function (e) {
        if (e.key !== 'Tab') return;
        var f = $$('button:not(:disabled),input,select,textarea,[href]', d); if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      });
    });
  }

  /* ---- toasts ---- */
  var toastBox = null;
  function toast(o) {
    if (!toastBox) { toastBox = document.createElement('div'); toastBox.className = 'cl-toasts'; toastBox.setAttribute('role', 'status'); toastBox.setAttribute('aria-live', 'polite'); document.body.appendChild(toastBox); }
    var tone = o.tone || 'info', ic = { ok: 'check-circle', warn: 'alert-triangle', danger: 'alert-circle', info: 'info' }[tone];
    var el = document.createElement('div'); el.className = 'cl-snack cl-s-' + tone;
    el.innerHTML = icon(ic) + '<div class="cl-grow"><b></b>' + (o.text ? '<span></span>' : '') + '</div><button class="cl-x" aria-label="Dismiss">' + icon('x', 'cl-i-sm') + '</button>';
    $('b', el).textContent = o.title; if (o.text) $('span', el).textContent = o.text;
    function dismiss() { el.classList.add('cl-leaving'); setTimeout(function () { el.remove(); }, 180); }
    $('.cl-x', el).addEventListener('click', dismiss); toastBox.appendChild(el); setTimeout(dismiss, o.ms || 4200);
  }
  function initToasts(root) {
    $$('[data-cl-toast]', root).forEach(function (b) {
      b.addEventListener('click', function () { var t = b.getAttribute('data-cl-toast').split('|'); toast({ tone: t[0], title: t[1], text: t[2] }); });
    });
  }

  /* ---- copy ---- */
  function initCopy(root) {
    $$('[data-cl-copy]', root).forEach(function (b) {
      b.addEventListener('click', function () {
        var src = b.getAttribute('data-cl-copy'), text = src.charAt(0) === '#' ? $(src).textContent : src;
        (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).catch(function () {
          var t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove();
        }).then(function () {}, function () {});
        var old = b.innerHTML; b.innerHTML = icon('check') + ' Copied'; setTimeout(function () { b.innerHTML = old; }, 1200);
      });
    });
  }

  /* ================== date helpers (UTC noon dates, YYYY-MM-DD strings) ================== */
  function parseIso(s) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], 12)) : null; }
  function iso(d) { return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()); }
  function todayIso() { var n = new Date(); return n.getFullYear() + '-' + pad(n.getMonth() + 1) + '-' + pad(n.getDate()); }
  function addDays(s, n) { return iso(new Date(parseIso(s).getTime() + n * DAY)); }
  function parts(d, cal) {
    var p = new Intl.DateTimeFormat('en-US-u-ca-' + cal, { year: 'numeric', month: 'numeric', day: 'numeric', timeZone: 'UTC' }).formatToParts(d), o = {};
    p.forEach(function (x) { o[x.type] = parseInt(x.value, 10); }); return o;
  }
  function monthStart(d, cal) { if (cal === 'gregory') return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1, 12)); return new Date(d.getTime() - (parts(d, cal).day - 1) * DAY); }
  function addMonths(d, n, cal) {
    if (cal === 'gregory') return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, 1, 12));
    return monthStart(new Date(monthStart(d, cal).getTime() + (n * (cal === 'persian' ? 30 : 29.5) + 15) * DAY), cal);
  }
  var DIGITS = { fa: '۰۱۲۳۴۵۶۷۸۹', ar: '٠١٢٣٤٥٦٧٨٩' };
  function digits(n, lang) { return lang && DIGITS[lang] ? String(n).replace(/\d/g, function (c) { return DIGITS[lang][c]; }) : String(n); }
  function monthTitle(d, last, cal, lang) {
    if (cal === 'gregory') return { main: new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d) };
    var loc = cal === 'persian' ? 'fa-IR-u-ca-persian' : 'ar-SA-u-ca-islamic-umalqura';
    var f = new Intl.DateTimeFormat(loc, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
    var m = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' }), my = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
    return { main: f, sub: d.getUTCMonth() === last.getUTCMonth() ? my.format(d) : m.format(d) + ' – ' + my.format(last) };
  }
  function longLabel(s, cal) {
    var d = parseIso(s); if (!d) return '';
    if (cal === 'gregory') return s;
    return new Intl.DateTimeFormat(cal === 'persian' ? 'fa-IR-u-ca-persian' : 'ar-SA-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
  }
  function normalizeDate(raw) {
    var t = (raw || '').trim().replace(/[/.]/g, '-'); var m = /^(\d{4})-?(\d{1,2})-?(\d{1,2})$/.exec(t);
    if (!m) { m = /^(\d{4})(\d{2})(\d{2})$/.exec(t); } if (!m) return null;
    var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], 12)); return d.getUTCMonth() === +m[2] - 1 ? iso(d) : null;
  }

  /* ---- calendar widget: renders into a container, reports picks ---- */
  function Calendar(host, cfg) {
    var cal = cfg.calendar, lang = cal === 'persian' ? 'fa' : cal === 'islamic-umalqura' ? 'ar' : null, ws = cfg.weekStart;
    var view = parseIso(cfg.value) || parseIso(todayIso());
    // class list of one day, shared by render() and refresh() so hover previews never rebuild the DOM
    function dayClass(s) {
      var cls = 'cl-day';
      if (s === todayIso()) cls += ' cl-today';
      if (cfg.range) {
        var a = cfg.range.start, b = cfg.range.end || cfg.range.hover;
        if (a && b) {
          var lo = a < b ? a : b, hi = a < b ? b : a;
          if (s >= lo && s <= hi) cls += ' cl-inrange';
          if (s === lo) cls += ' cl-sel cl-r-start';
          if (s === hi) cls += ' cl-sel cl-r-end';
        } else if (s === a) cls += ' cl-sel';
      } else if (s === cfg.value) cls += ' cl-sel';
      return cls;
    }
    function render() {
      var start = monthStart(view, cal), next = addMonths(start, 1, cal), count = Math.round((next - start) / DAY), last = new Date(start.getTime() + (count - 1) * DAY);
      var first = cal === 'gregory' ? (start.getUTCDay() - ws + 7) % 7 : (start.getUTCDay() - 6 + 7) % 7;
      var wds = cal === 'persian' ? ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'] : cal === 'islamic-umalqura' ? ['س', 'ح', 'ن', 'ث', 'ر', 'خ', 'ج'] : ws === 0 ? ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'] : ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
      var title = monthTitle(start, last, cal, lang), h = '';
      h += '<div class="cl-cal-head"><button type="button" class="cl-cal-nav" data-nav="-1" aria-label="Previous month">' + icon('chevron-left') + '</button><div class="cl-title"><b>' + title.main + '</b>' + (title.sub ? '<small>' + title.sub + '</small>' : '') + '</div><button type="button" class="cl-cal-nav" data-nav="1" aria-label="Next month">' + icon('chevron-right') + '</button></div>';
      h += '<div class="cl-cal-grid" role="grid" style="direction:' + (cal === 'gregory' ? 'ltr' : 'rtl') + '">' + wds.map(function (w, i) { return '<span class="cl-wd' + ((cal !== 'gregory' && i === 6) ? ' cl-fri' : '') + '">' + w + '</span>'; }).join('');
      for (var i = 0; i < first; i++) { var pd = new Date(start.getTime() - (first - i) * DAY); h += '<span class="cl-day cl-pad">' + (lang ? digits(parts(pd, cal).day, lang) : pd.getUTCDate()) + '</span>'; }
      for (var k = 0; k < count; k++) {
        var d = new Date(start.getTime() + k * DAY), s = iso(d), dis = (cfg.min && s < cfg.min) || (cfg.max && s > cfg.max);
        h += '<button type="button" class="' + dayClass(s) + '" data-iso="' + s + '" tabindex="' + (s === (cfg.value || todayIso()) || (k === 0 && !cfg.value) ? 0 : -1) + '"' + (dis ? ' disabled' : '') + (s === cfg.value ? ' aria-selected="true"' : '') + '>' + (lang ? digits(k + 1, lang) + '<small>' + d.getUTCDate() + '</small>' : (k + 1)) + '</button>';
      }
      h += '</div>'; host.innerHTML = h;
    }
    function refresh() { $$('[data-iso]', host).forEach(function (b) { b.className = dayClass(b.getAttribute('data-iso')); }); }
    host.addEventListener('click', function (e) {
      var n = e.target.closest('[data-nav]'); if (n) { view = addMonths(view, +n.getAttribute('data-nav'), cal); render(); return; }
      var d = e.target.closest('[data-iso]'); if (d) cfg.onPick(d.getAttribute('data-iso'));
    });
    // arrow keys move by day / week, PageUp/PageDown by month, Home/End to the ends of the month
    host.addEventListener('keydown', function (e) {
      var cur = e.target.closest && e.target.closest('[data-iso]'); if (!cur) return;
      var s = cur.getAttribute('data-iso'), step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key], rtl = cal !== 'gregory';
      if (step !== undefined && rtl && Math.abs(step) === 1) step = -step;
      var target = null;
      if (step !== undefined) target = addDays(s, step);
      else if (e.key === 'PageUp' || e.key === 'PageDown') { var d = addMonths(parseIso(s), e.key === 'PageUp' ? -1 : 1, cal); target = iso(new Date(d.getTime() + (parts(parseIso(s), cal).day - 1) * DAY)); }
      else if (e.key === 'Home') target = iso(monthStart(parseIso(s), cal));
      else if (e.key === 'End') target = iso(new Date(addMonths(parseIso(s), 1, cal).getTime() - DAY));
      if (!target) return;
      e.preventDefault(); view = parseIso(target); render();
      var el = $('[data-iso="' + target + '"]', host); if (el) { $$('[data-iso]', host).forEach(function (b) { b.tabIndex = -1; }); el.tabIndex = 0; el.focus(); }
    });
    if (cfg.range) {
      host.addEventListener('mouseover', function (e) { var d = e.target.closest('[data-iso]'); if (d && cfg.range.start && !cfg.range.end) { cfg.range.hover = d.getAttribute('data-iso'); cfg.onHover(); } });
    }
    render();
    return { render: render, refresh: refresh, setValue: function (v) { cfg.value = v; var p = parseIso(v); if (p) view = p; render(); }, goto: function (v) { var p = parseIso(v); if (p) { view = p; render(); } } };
  }

  /* ---- date picker ---- */
  function initDatePickers(root) {
    $$('[data-cl=datepicker]', root).forEach(function (el) {
      var cal = el.getAttribute('data-calendar') || 'gregory', ws = +(el.getAttribute('data-week-start') || 1);
      var input = $('input', el), value = input.value, min = el.getAttribute('data-min'), max = el.getAttribute('data-max');
      var lang = cal === 'persian' ? 'fa' : cal === 'islamic-umalqura' ? 'ar' : null;
      el.classList.add('cl-picker');
      el.insertAdjacentHTML('afterbegin', '<span class="cl-lead-i">' + icon('calendar', 'cl-i-lg') + '</span>');
      el.insertAdjacentHTML('beforeend', '<button type="button" class="cl-pickbtn" aria-label="Open calendar">' + icon('calendar', 'cl-i-sm') + '</button><div class="cl-popup" role="dialog" aria-label="Choose date"><div data-cal></div><div class="cl-cal-foot"><span class="cl-lnk" data-today>Today</span><span class="cl-lnk cl-quiet" data-yest>Yesterday</span><span class="cl-done" data-done>Done</span></div></div>');
      var popup = $('.cl-popup', el), trig = $('.cl-pickbtn', el), badge = null;
      if (lang) { el.insertAdjacentHTML('beforeend', '<span class="cl-badge-end"><span class="cl-sub-badge" dir="ltr"></span></span>'); badge = $('.cl-sub-badge', el); input.style.paddingInlineEnd = '130px'; }
      var calw = Calendar($('[data-cal]', el), { calendar: cal, weekStart: ws, value: value, min: min, max: max, onPick: pick });
      function show() { input.value = value ? longLabel(value, cal) : ''; input.dataset.value = value; if (badge) badge.textContent = value; el.classList.toggle('cl-filled', !!value); }
      function pick(s) { value = s; input.dataset.value = s; show(); calw.setValue(s); closePopup(); input.dispatchEvent(new CustomEvent('cl-change', { bubbles: true, detail: s })); }
      function open() { showPopup(popup, trig); calw.setValue(value || todayIso()); }
      input.addEventListener('click', open); trig.addEventListener('click', function () { popup.classList.contains('cl-open') ? closePopup() : open(); });
      input.addEventListener('focus', function () { if (value) input.value = value; input.select(); });
      input.addEventListener('blur', function () { var t = input.value.trim(); if (t === '') { value = ''; } else { var n = normalizeDate(t); if (n) value = n; } show(); });
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') { var n = normalizeDate(input.value); if (n) pick(n); }
        if (e.key === 'ArrowDown') { e.preventDefault(); if (!popup.classList.contains('cl-open')) open(); var d = $('[data-iso][tabindex="0"]', popup) || $('[data-iso]:not(:disabled)', popup); if (d) d.focus(); }
      });
      $('[data-today]', el).addEventListener('click', function () { pick(todayIso()); });
      $('[data-yest]', el).addEventListener('click', function () { pick(addDays(todayIso(), -1)); });
      $('[data-done]', el).addEventListener('click', closePopup);
      show();
    });
  }

  /* ---- time picker ---- */
  function normalizeTime(raw) {
    var t = (raw || '').trim(); if (!t) return ''; var m = /^(\d{1,2})(?::?(\d{2}))?$/.exec(t.replace(/\s/g, '')); if (!m) return null;
    var h, mi; if (t.indexOf(':') < 0 && /^\d{3,4}$/.test(t)) { h = +t.slice(0, -2); mi = +t.slice(-2); } else { h = +m[1]; mi = m[2] ? +m[2] : 0; }
    return h > 23 || mi > 59 ? null : pad(h) + ':' + pad(mi);
  }
  function initTimePickers(root) {
    $$('[data-cl=timepicker]', root).forEach(function (el) {
      var input = $('input', el), value = normalizeTime(input.value) || '', step = +(el.getAttribute('data-step') || 5);
      var presets = (el.getAttribute('data-presets') || '08:00,08:30,09:00,09:30,10:00,10:30,17:00,18:00').split(',');
      el.classList.add('cl-picker', 'cl-tbtn');
      el.insertAdjacentHTML('afterbegin', '<span class="cl-lead-i">' + icon('clock', 'cl-i-lg') + '</span>');
      el.insertAdjacentHTML('beforeend', '<button type="button" class="cl-pickbtn" aria-label="Choose time"><span>Change</span></button>' +
        '<div class="cl-popup" role="dialog" aria-label="Choose time"><div class="cl-time-head"><span class="cl-readout" data-read></span><span class="cl-now" data-now>' + icon('clock', 'cl-i-sm') + ' Now</span></div>' +
        '<div class="cl-presets">' + presets.map(function (p) { return '<button type="button" data-p="' + p + '">' + p + '</button>'; }).join('') + '</div>' +
        '<div class="cl-cols"><div><label>HH (00–23)</label><div class="cl-col" data-h></div></div><div><label>MM (00–55)</label><div class="cl-col" data-m></div></div></div></div>');
      var popup = $('.cl-popup', el), trig = $('.cl-pickbtn', el), H = $('[data-h]', el), M = $('[data-m]', el), read = $('[data-read]', el);
      for (var h = 0; h < 24; h++) H.insertAdjacentHTML('beforeend', '<button type="button" data-v="' + pad(h) + '">' + pad(h) + '</button>');
      for (var m = 0; m < 60; m += step) M.insertAdjacentHTML('beforeend', '<button type="button" data-v="' + pad(m) + '">' + pad(m) + '</button>');
      function sync(scroll, silent) {
        input.value = value; read.textContent = value || '09:00';
        var hh = (value || '09:00').split(':');
        $$('button', H).forEach(function (b) { var on = b.dataset.v === hh[0]; b.setAttribute('aria-selected', on); if (on && scroll) H.scrollTop = b.offsetTop - 50; });
        $$('button', M).forEach(function (b) { var on = b.dataset.v === hh[1]; b.setAttribute('aria-selected', on); if (on && scroll) M.scrollTop = b.offsetTop - 50; });
        $$('.cl-presets button', el).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.p === value); });
        if (!silent) input.dispatchEvent(new CustomEvent('cl-change', { bubbles: true, detail: value }));
      }
      function set(v) { value = v; sync(false); }
      function open() { showPopup(popup, trig); sync(true); }
      input.addEventListener('click', open); trig.addEventListener('click', function () { popup.classList.contains('cl-open') ? closePopup() : open(); });
      input.addEventListener('blur', function () { var n = normalizeTime(input.value); if (n !== null) value = n; sync(false); });
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') { var n = normalizeTime(input.value); if (n !== null) set(n); return; }
        if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return; e.preventDefault();
        var cur = normalizeTime(input.value) || '00:00', mins = (+cur.slice(0, 2) * 60 + +cur.slice(3)) + (e.key === 'ArrowUp' ? 1 : -1) * (e.shiftKey ? 60 : step);
        mins = (mins + 1440) % 1440; set(pad(Math.floor(mins / 60)) + ':' + pad(mins % 60));
      });
      $('[data-now]', el).addEventListener('click', function () { var n = new Date(); set(pad(n.getHours()) + ':' + pad(Math.min(55, Math.round(n.getMinutes() / step) * step))); });
      $('.cl-presets', el).addEventListener('click', function (e) { var b = e.target.closest('[data-p]'); if (b) set(b.dataset.p); });
      H.addEventListener('click', function (e) { var b = e.target.closest('[data-v]'); if (b) set(b.dataset.v + ':' + (value ? value.slice(3) : '00')); });
      M.addEventListener('click', function (e) { var b = e.target.closest('[data-v]'); if (b) set((value ? value.slice(0, 2) : '09') + ':' + b.dataset.v); });
      sync(false, true);
    });
  }

  /* ---- date range picker (two clicks, hover preview, presets) ---- */
  function initRangePickers(root) {
    $$('[data-cl=daterange]', root).forEach(function (el) {
      var input = $('input', el), range = { start: null, end: null, hover: null };
      el.classList.add('cl-picker');
      el.insertAdjacentHTML('afterbegin', '<span class="cl-lead-i">' + icon('calendar', 'cl-i-lg') + '</span>');
      el.insertAdjacentHTML('beforeend', '<button type="button" class="cl-pickbtn" aria-label="Open calendar">' + icon('calendar', 'cl-i-sm') + '</button><div class="cl-popup cl-wide" role="dialog" aria-label="Choose date range"><div class="cl-range-presets"><button type="button" class="cl-pill" data-d="7">Last 7 days</button><button type="button" class="cl-pill" data-d="30">Last 30 days</button><button type="button" class="cl-pill" data-d="0">This month</button></div><div class="cl-range-pair"><div data-a></div><div data-b></div></div><div class="cl-cal-foot"><span class="cl-lnk cl-quiet" data-clear>Clear</span><span class="cl-done" data-done>Done</span></div></div>');
      var popup = $('.cl-popup', el), trig = $('.cl-pickbtn', el), a = $('[data-a]', el), b = $('[data-b]', el), ca, cb;
      var base = parseIso(todayIso());
      function text() { input.value = range.start ? (range.start + (range.end ? '  →  ' + range.end : '  →  …')) : ''; }
      function pick(s) {
        if (!range.start || range.end) { range.start = s; range.end = null; range.hover = null; }
        else { if (s < range.start) { range.end = range.start; range.start = s; } else range.end = s; range.hover = null; }
        text(); ca.refresh(); cb.refresh(); if (range.end) input.dispatchEvent(new CustomEvent('cl-change', { bubbles: true, detail: range.start + '/' + range.end }));
      }
      function hover() { ca.refresh(); cb.refresh(); }
      ca = Calendar(a, { calendar: 'gregory', weekStart: 1, range: range, onPick: pick, onHover: hover, value: '' });
      cb = Calendar(b, { calendar: 'gregory', weekStart: 1, range: range, onPick: pick, onHover: hover, value: '' });
      ca.goto(iso(base)); cb.goto(iso(new Date(base.getTime() + 32 * DAY)));
      function open() { showPopup(popup, trig); }
      input.readOnly = true; input.addEventListener('click', open); trig.addEventListener('click', function () { popup.classList.contains('cl-open') ? closePopup() : open(); });
      $('[data-done]', el).addEventListener('click', closePopup);
      $('[data-clear]', el).addEventListener('click', function () { range.start = range.end = range.hover = null; text(); ca.refresh(); cb.refresh(); });
      $('.cl-range-presets', el).addEventListener('click', function (e) {
        var p = e.target.closest('[data-d]'); if (!p) return; var n = +p.dataset.d, t = todayIso();
        range.start = n === 0 ? t.slice(0, 8) + '01' : addDays(t, -n); range.end = t; text(); ca.goto(range.start); cb.goto(addDays(range.start, 32)); input.dispatchEvent(new CustomEvent('cl-change', { bubbles: true, detail: range.start + '/' + range.end }));
      });
    });
  }

  /* ---- misc: sliders, switches fill, counters, password reveal, number stepper, chips, tags, tables ---- */
  function initMisc(root) {
    $$('.cl-slider', root).forEach(function (s) {
      function f() { s.style.setProperty('--cl-fill', ((s.value - s.min) / (s.max - s.min) * 100) + '%'); var o = s.parentElement.querySelector('output'); if (o) o.textContent = s.value; }
      s.addEventListener('input', f); f();
    });
    $$('[data-cl=counter]', root).forEach(function (t) {
      var out = document.getElementById(t.getAttribute('data-counter-for')), max = +t.getAttribute('maxlength');
      function f() { out.textContent = t.value.length + ' / ' + max; } t.addEventListener('input', f); f();
    });
    $$('[data-cl=reveal]', root).forEach(function (b) {
      b.addEventListener('click', function () { var i = document.getElementById(b.getAttribute('data-target')); var show = i.type === 'password'; i.type = show ? 'text' : 'password'; b.innerHTML = icon(show ? 'eye-off' : 'eye'); });
    });
    $$('[data-cl=stepper]', root).forEach(function (n) {
      var i = $('input', n), st = +(i.step || 1), mn = i.min === '' ? -Infinity : +i.min, mx = i.max === '' ? Infinity : +i.max;
      $$('button', n).forEach(function (b, k) { b.addEventListener('click', function () { i.value = Math.min(mx, Math.max(mn, (+i.value || 0) + (k ? st : -st))); }); });
    });
    $$('.cl-chipbtn[aria-pressed]', root).forEach(function (c) { c.addEventListener('click', function () { c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') !== 'true'); }); });
    $$('.cl-tag button', root).forEach(function (b) { b.addEventListener('click', function () { b.parentElement.remove(); }); });
    $$('.cl-alert .cl-x', root).forEach(function (b) { b.addEventListener('click', function () { b.closest('.cl-alert').remove(); }); });
    $$('[data-cl~=sortable] th[aria-sort]', root).forEach(function (th) {
      th.addEventListener('click', function () {
        var table = th.closest('table'), idx = th.cellIndex, dir = th.getAttribute('aria-sort') === 'ascending' ? 'descending' : 'ascending';
        $$('th[aria-sort]', table).forEach(function (x) { x.setAttribute('aria-sort', 'none'); }); th.setAttribute('aria-sort', dir);
        var tb = table.tBodies[0], rows = Array.prototype.slice.call(tb.rows);
        rows.sort(function (a, b) { var x = a.cells[idx].textContent.trim(), y = b.cells[idx].textContent.trim(), nx = parseFloat(x), ny = parseFloat(y); var c = isNaN(nx) || isNaN(ny) ? x.localeCompare(y) : nx - ny; return dir === 'ascending' ? c : -c; });
        rows.forEach(function (r) { tb.appendChild(r); });
      });
    });
    $$('[data-cl~=selectable]', root).forEach(function (table) {
      var all = $('thead input[type=checkbox]', table), rows = $$('tbody input[type=checkbox]', table);
      function sync() {
        var n = rows.filter(function (c) { return c.checked; }).length;
        if (all) { all.checked = n === rows.length && n > 0; all.indeterminate = n > 0 && n < rows.length; }
        rows.forEach(function (c) { c.closest('tr').setAttribute('aria-selected', c.checked); });
      }
      rows.forEach(function (c) { c.addEventListener('change', sync); });
      if (all) all.addEventListener('change', function () { rows.forEach(function (c) { c.checked = all.checked; }); sync(); });
      sync();
    });
    $$('[data-cl=pager]', root).forEach(function (p) {
      p.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || b.disabled) return; var cur = $('[aria-current]', p); if (b.dataset.page) { cur.removeAttribute('aria-current'); b.setAttribute('aria-current', 'page'); } });
    });
    $$('[data-cl=segmented]', root).forEach(function (s) { s.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; $$('button', s).forEach(function (x) { x.classList.toggle('cl-on', x === b); }); }); });
  }

  function init(root) {
    root = root || document;
    initTabs(root); initDropdowns(root); initSelects(root); initDialogs(root); initToasts(root); initCopy(root);
    initDatePickers(root); initTimePickers(root); initRangePickers(root); initMisc(root);
  }
  window.Lantern = { init: init, toast: toast, closePopup: closePopup, icon: icon };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { if (!window.LANTERN_MANUAL_INIT) init(document); }); else if (!window.LANTERN_MANUAL_INIT) init(document);
})();
