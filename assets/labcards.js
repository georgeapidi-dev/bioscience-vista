/* Virtual Labs cards (27 Dec 2026): "Show all" under a long group, and the same picture cards for the library lower down.
   While the page's search or filters are in use, every match shows. */
(function () {
  var small = window.matchMedia && matchMedia('(max-width:760px)').matches, max = small ? 6 : 9, sets = [];
  function limit(g, start) {
    var n = g.querySelectorAll('.lc').length; if (n <= max + 1) return null;
    var b = document.createElement('button'), s = { g: g, b: b, open: !!start }; b.type = 'button'; b.className = 'lc-more'; g.after(b);
    function text() { b.textContent = s.open ? 'Show fewer' : 'Show all ' + n; b.setAttribute('aria-expanded', String(s.open)); }
    s.show = function (hide) { g.classList.toggle('cut', !s.open && !hide); b.hidden = !!hide; };
    b.onclick = function () { s.open = !s.open; text(); s.show(false); if (s.change) s.change(s.open); if (s.open) g.querySelectorAll('.lc')[max].focus({ preventScroll: true }); else b.scrollIntoView({ block: 'center' }); };
    text(); s.show(false); return s;
  }
  document.querySelectorAll('.simgrid').forEach(function (g) { var s = limit(g); if (s) sets.push(s); });
  var ids = ['simq', 'simcu', 'simkd', 'simfr'].map(function (i) { return document.getElementById(i); }).filter(Boolean);
  function on() { return ids.some(function (e) { return e.type === 'checkbox' ? e.checked : e.value.trim(); }); }
  function draw() { var f = on(); sets.forEach(function (s) { s.show(f && s.g.closest('.vt-pane')); }); }
  ids.forEach(function (e) { e.addEventListener('input', draw); e.addEventListener('change', draw); });
  document.addEventListener('click', function (e) { if (e.target.closest('.vt-tabs button,[data-kindgo]')) setTimeout(draw, 0); });
  draw();

  // the library: learn-centre.js draws plain cards into #app each time a filter changes; give each one its experiment's picture
  var app = document.querySelector('#library #app'), P = {}, open = false; if (!app || !window.MutationObserver) return;
  document.querySelectorAll('.vt-pane a.lc').forEach(function (a) { P[a.getAttribute('href')] = a; });
  function dress() {
    var g = app.querySelector('.courses:not(.simgrid)'); if (!g) return;
    g.classList.add('simgrid');
    g.querySelectorAll('a.course').forEach(function (a) {
      var from = P[a.getAttribute('href')], old = a.querySelector('img,.ic'), p = document.createElement('span'), w = document.createElement('span');
      a.className = 'lc'; if (from) a.style.setProperty('--k', from.style.getPropertyValue('--k'));
      p.className = 'lc-p' + (from || (old && old.tagName === 'IMG') ? '' : ' none'); w.className = 'lc-b';
      if (from) { var i = from.querySelector('img').cloneNode(); i.loading = 'lazy'; p.appendChild(i); p.appendChild(from.querySelector('.lc-t').cloneNode(true)); if (old) old.remove(); }
      else if (old) { old.removeAttribute('style'); p.appendChild(old); }
      while (a.firstChild) w.appendChild(a.firstChild);
      var l = w.querySelector('.label'), d = w.querySelector('.muted'); if (l) { l.className = 'lc-a'; l.removeAttribute('style'); if (from) l.textContent = from.querySelector('.lc-a').textContent; }
      if (d) { d.className = 'lc-d'; if (from) d.textContent = from.querySelector('.lc-d').textContent; else d.textContent = d.textContent.replace(/^[\s·]*Subject:.*?Levels:[^.]*(\.\s*|$)/, ''); if (!d.textContent) d.remove(); }
      a.appendChild(p); a.appendChild(w);
    });
    var q = app.querySelector('#q'), s = limit(g, open); if (s) { s.change = function (o) { open = o; }; if (q && q.value.trim()) s.show(true); }
  }
  new MutationObserver(dress).observe(app, { childList: true }); dress();
})();
