/* EduZella lesson engines · CORE (26 Dec 2026, brief by George Apidi: every subject has its own learning instrument).
   Runs on top of the six-step lesson (sixstep.js). It keeps every existing part of the lesson: notes, questions, marking, saving,
   pathways and teacher answers. It adds one instrument that stays with the student from step to step, and short tasks that use it.

   Four parts, kept apart:
     core.js                      steps, tasks, evidence, listening, teacher answers (this file; knows no subject)
     engines/<engine>.js          the instrument of one subject: EZEngine.register('name', {mount: fn})
     data/engines/syllabus.json   words, units and limits of one syllabus
     data/engines/lessons/*.json  the tasks of one lesson
   build_site.py puts the syllabus and the lesson inside the (locked) page as window.BV_ENGINE. Nothing here talks to the database:
   the student's results go into a text box of the step, so "Save step" sends them to the teacher with the other answers.
   Marks do not change: engine tasks are practice, so lesson_specs and lessons.max_marks stay as they are.

   SWITCH: "on" in data/engines/lessons/*.json. "preview" = only teachers, or an address with ?engine=1. "all" = every student. */
(function () {
  'use strict';
  var D = window.BV_ENGINE; if (!D || window.EZEngine) return;
  var REG = {}, started = false, inst = null, root = null, cur = 0;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function num(n, d) { return String(+(+n).toFixed(d == null ? 2 : d)).replace('-', '−'); }
  function rnd(s) { var x = Math.sin(s * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); }
  function mix(a, seed) { return a.map(function (v, i) { return [rnd(seed * 7 + i * 13 + 1), i]; }).sort(function (p, q) { return p[0] - q[0]; }).map(function (x) { return x[1]; }); }
  function hash(s) { return String(s).split('').reduce(function (a, c) { return (a * 31 + c.charCodeAt(0)) % 9973; }, 7); }
  var KEY = 'ez-eng:' + (D.key || location.pathname), S = {};
  try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  if (/[?&]retry=/.test(location.search)) S = {};
  S.a = S.a || {}; S.m = S.m || {}; S.ev = S.ev || [];
  function keep() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  var API = window.EZEngine = {
    register: function (name, def) { REG[name] = def; start(); },
    data: D, syl: D.syllabus, $: $, $$: $$, esc: esc, num: num, rnd: rnd,
    state: S, keep: keep,
    step: function () { return cur; },
    done: function (id) { if (S.m[id]) return; S.m[id] = 1; keep(); paint(); say('Done: ' + (label(id) || 'task') + '.'); },
    evidence: function (row, key) { if (key) S.ev = S.ev.filter(function (e) { return e[key] !== row[key]; }); S.ev.push(row); keep(); send(); paint(); },
    clearEvidence: function () { S.ev = []; keep(); send(); paint(); },
    repaint: function () { paint(); },
    chart: chart, tour: tour, live: say
  };
  function label(id) { var t = ''; Object.keys(D.lesson.steps).forEach(function (n) { D.lesson.steps[n].blocks.forEach(function (b) { if (b.t === 'do') b.items.forEach(function (i) { if (i[0] === id) t = i[1]; }); }); }); return t; }
  function say(t) { var l = $('.ez-live', root); if (l) l.textContent = t; }

  /* ---------- start: when the instrument is loaded and this person may see it ---------- */
  function allowed() { return D.lesson.on === 'all' || window.BV_TEACHER === true || /[?&]engine=1\b/.test(location.search); }
  function start() {
    if (started || !REG[D.lesson.engine] || !allowed() || !$('.sx-st') || !document.getElementById('step1')) return;
    started = true;
    root = document.createElement('section'); root.className = 'ez'; root.setAttribute('aria-label', D.lesson.name); var col = REG[D.lesson.engine].col || {}; Object.keys(col).forEach(function (k) { root.style.setProperty('--' + k, col[k]); }); if (REG[D.lesson.engine].wide) root.classList.add('ez-wide');
    root.innerHTML = '<header class="ez-h"><div><h3>' + esc(D.lesson.name) + '</h3><p>' + esc(D.lesson.rule || D.syllabus.rule) + '</p></div>' +
      '<div class="ez-hb"><button type="button" class="ez-b l" data-ez="tour">Play the demonstration</button><button type="button" class="ez-b l" data-ez="full" aria-pressed="false">Full screen</button></div></header>' +
      (D.lesson.on === 'all' ? '' : '<p class="ez-prev">Preview for teachers. Students do not see this yet.</p>') +
      '<div class="ez-g"><div class="ez-bench"></div><div class="ez-task"></div></div><p class="ez-live" aria-live="polite"></p>';
    [1, 2, 3, 4, 5, 6].forEach(function (n) {   // one hidden box per step: "Save step" sends it to the teacher (lesson_work answers)
      var t = document.createElement('textarea'); t.hidden = true; t.readOnly = true; t.tabIndex = -1; t.className = 'ez-send'; t.setAttribute('aria-hidden', 'true'); t.setAttribute('data-label', D.lesson.name);
      document.getElementById('step' + n).appendChild(t); });
    place(stage()); inst = REG[D.lesson.engine].mount($('.ez-bench', root), API) || {};
    if (inst.step) inst.step(cur);
    paint(); send();
    new MutationObserver(function () { var n = stage(); if (n !== cur) { place(n); if (inst.step) inst.step(n); paint(); } }).observe($('.sx-stages'), { subtree: true, attributes: true, attributeFilter: ['aria-current'] });
  }
  document.addEventListener('bv-teacher', function () { if (started) paint(); else start(); });
  document.addEventListener('DOMContentLoaded', start); window.addEventListener('load', start);
  function stage() { var b = $('.sx-st[aria-current=step]'); return b ? +b.getAttribute('data-n') : 1; }
  function place(n) {   // the instrument moves with the student: it is the same one, so results and settings stay
    var sec = document.getElementById('step' + n); if (!sec) return; stop();
    var after = $('.sx-purpose', sec) || $('.stephead', sec); if (cur !== n || root.parentNode !== sec) after.parentNode.insertBefore(root, after.nextSibling); cur = n;
  }
  function send() {   // plain words for the teacher
    if (!root) return; var out = [];
    if (inst && inst.report) { var r = inst.report(S.ev); if (r) out.push(r); }
    $$('textarea.ez-send').forEach(function (t, i) { var o = out.slice(), st = D.lesson.steps[i + 1];
      if (st) st.blocks.forEach(function (b) { var a = S.a[b.id]; if (a == null) return;
        if (b.t === 'pick' && a.i != null) o.push((b.pred ? 'Predicted: ' : 'Chose: ') + b.o[a.i][0] + (b.pred ? '' : b.o[a.i][1] ? ' (right)' : ' (not right)'));
        if (b.t === 'number' && a.v) o.push('Calculated ' + a.v + ' ' + (b.u || '') + (a.ok ? ' (right)' : ' (not right)')); });
      t.value = o.join('. ').replace(/‖/g, '|'); });
  }

  /* ---------- tasks ---------- */
  function T(h) { return window.BV_TEACHER && h ? '<p class="ez-f t"><b>Model answer:</b> ' + h + '</p>' : ''; }
  var B = {
    text: function (b) { return '<p>' + b.h + '</p>'; },
    terms: function (b) { return '<dl class="ez-dl">' + b.w.map(function (w) { return '<dt>' + w[0] + '</dt><dd>' + w[1] + '</dd>'; }).join('') + '</dl>'; },
    photo: function (b) { return '<figure class="ez-ph"><img src="' + esc(b.src) + '" alt="' + esc(b.alt) + '" loading="lazy" onerror="this.closest(\'figure\').remove()"><figcaption>' + b.cap + '<br><small>' + b.credit + '</small></figcaption></figure>'; },
    inst: function (b) { return inst && inst.block ? inst.block(b.k) || '' : ''; },
    results: function () { return inst && inst.results ? inst.results(S.ev) : ''; },
    'do': function (b) { return '<p class="ez-q">' + (b.q || 'Do these on the instrument. They tick themselves.') + '</p><ul class="ez-do">' + b.items.map(function (i) { return '<li class="' + (S.m[i[0]] ? 'y' : '') + '"><span>' + i[1] + (S.m[i[0]] ? ' <span class="ez-sr">(done)</span>' : '') + '</span></li>'; }).join('') + '</ul>'; },
    pick: function (b) { var a = S.a[b.id], o = mix(b.o, hash(b.id));
      return '<p class="ez-q">' + b.q + '</p><div class="ez-o">' + o.map(function (i) { var on = a && a.i === i; return '<button type="button" data-pick="' + b.id + '" data-i="' + i + '" aria-pressed="' + on + '">' + b.o[i][0] + '</button>'; }).join('') + '</div>' +
        (a ? b.pred ? '<p class="ez-f">Saved as your prediction. You will check it against your own results in step 4.</p>' : '<p class="ez-f ' + (b.o[a.i][1] ? 'y' : 'n') + '">' + b.o[a.i][2] + '</p>' : '') +
        T((b.o.filter(function (x) { return x[1]; })[0] || [''])[0]); },
    checkpred: function (b) { var a = S.a[b.of]; if (!a) return '<p class="ez-f">You have not made a prediction. Step 1 has it.</p>';
      var p = find(b.of); return '<p class="ez-f ' + (p.o[a.i][1] ? 'y' : 'n') + '"><b>You predicted:</b> ' + p.o[a.i][0] + ' ' + p.o[a.i][2] + '</p>'; },
    number: function (b) { var a = S.a[b.id] || {}; return '<label class="ez-q" for="ez-' + b.id + '">' + b.q + '</label><div class="ez-r"><input id="ez-' + b.id + '" inputmode="text" autocomplete="off" value="' + esc(a.v || '') + '"><span>' + (b.u || '') + '</span><button type="button" class="ez-b" data-num="' + b.id + '">Check</button></div>' +
        (a.v ? '<p class="ez-f ' + (a.ok ? 'y' : 'n') + '">' + (a.ok ? b.y : b.n) + '</p>' : '') + T(num(target(b)) + ' ' + (b.u || '')); },
    gaps: function (b) { var a = S.a[b.id] || {}, k = -1; return '<p class="ez-q">' + (b.q || 'Complete the explanation.') + '</p><p class="ez-gap">' + b.h.replace(/\{(.+?)\}/g, function (_, g) { k++; var o = g.split('|');
        return '<select data-gap="' + b.id + '" data-k="' + k + '" aria-label="Missing word ' + (k + 1) + '"><option value="">choose</option>' + mix(o, hash(b.id) + k * 5 + 3).map(function (i) { return '<option' + (a['g' + k] === o[i] ? ' selected' : '') + '>' + o[i] + '</option>'; }).join('') + '</select>'; }) +
        '</p><div class="ez-r"><button type="button" class="ez-b" data-gapc="' + b.id + '">Check</button></div>' + (a.n != null ? '<p class="ez-f ' + (a.n === a.t ? 'y' : 'n') + '">' + (a.n === a.t ? b.y : a.n + ' of ' + a.t + ' right. Look at your results again, then change the others.') + '</p>' : '') +
        T(b.h.replace(/\{(.+?)\}/g, function (_, g) { return '<b>' + g.split('|')[0] + '</b>'; })); },
    write: function (b) { var a = S.a[b.id] || {}; return '<label class="ez-q" for="ez-' + b.id + '">' + b.q + '</label><textarea id="ez-' + b.id + '" data-w="' + b.id + '" data-label="' + esc(b.label) + '" rows="4">' + esc(a.v || '') + '</textarea>' +
        (window.BV_TEACHER ? '' : '<div class="ez-r"><button type="button" class="ez-b" data-cmp="' + b.id + '">Compare with a model answer</button></div>' + (a.warn ? '<p class="ez-f n">Write your own answer first.</p>' : a.cmp ? '<p class="ez-f"><b>Model answer:</b> ' + b.model + '</p>' : '')) + T(b.model); }
  };
  function target(b) { return typeof b.a === 'string' ? (inst && inst.value ? inst.value(b.a) : NaN) : b.a; }
  function find(id) { var r = null; Object.keys(D.lesson.steps).forEach(function (n) { D.lesson.steps[n].blocks.forEach(function (b) { if (b.id === id) r = b; }); }); return r; }
  var PW = { S: 'ez-s', C: 'ez-c', X: 'ez-x' };
  function paint() {
    if (!root) return; var st = D.lesson.steps[cur], box = $('.ez-task', root), act = document.activeElement && document.activeElement.id;
    if (!st) { box.innerHTML = ''; return; }
    box.innerHTML = '<h4>' + st.h + '</h4>' + st.blocks.map(function (b) {
      var cls = b.on ? b.on.split('').map(function (c) { return PW[c]; }).join(' ') + ' ez-pw' : '';
      return '<div class="ez-k ' + cls + '">' + (b.on === 'X' ? '<p class="ez-tag">Extension</p>' : b.on === 'S' ? '<p class="ez-tag">Support</p>' : '') + B[b.t](b) + '</div>'; }).join('');
    if (act && act.indexOf('ez-') === 0) { var f = document.getElementById(act); if (f) f.focus({ preventScroll: true }); }
  }
  document.addEventListener('click', function (e) {
    if (!root || !e.target.closest || !root.contains(e.target)) return; var b = e.target.closest('button'); if (!b) return; var g = function (k) { return b.getAttribute('data-' + k); }, a, q;
    if (g('ez') === 'tour') { if (playing) stop(); else if (inst.tour) tour(inst.tour()); }
    else if (g('ez') === 'full') { var on = root.classList.toggle('ez-full'); b.setAttribute('aria-pressed', on); b.textContent = on ? 'Close full screen' : 'Full screen'; document.documentElement.classList.toggle('ez-noscroll', on); }
    else if (g('pick')) { S.a[g('pick')] = { i: +g('i') }; keep(); send(); paint(); }
    else if (g('num')) { q = find(g('num')); var v = document.getElementById('ez-' + q.id).value.trim(), x = parseFloat(v.replace(',', '.').replace(/[−–]/, '-')); S.a[q.id] = { v: v, ok: Math.abs(x - target(q)) <= q.tol ? 1 : 0 }; keep(); send(); paint(); }
    else if (g('gapc')) { q = find(g('gapc')); a = S.a[q.id] = S.a[q.id] || {}; var w = (q.h.match(/\{(.+?)\}/g) || []).map(function (m) { return m.slice(1, -1).split('|')[0]; }); a.t = w.length; a.n = w.filter(function (y, i) { return a['g' + i] === y; }).length; keep(); paint(); }
    else if (g('cmp')) { a = S.a[g('cmp')] = S.a[g('cmp')] || {}; a.warn = (a.v || '').trim().length < 15 ? 1 : 0; a.cmp = a.warn ? 0 : 1; keep(); paint(); }
  });
  document.addEventListener('change', function (e) { var t = e.target, k = t.getAttribute && t.getAttribute('data-gap'); if (k && root && root.contains(t)) { var a = S.a[k] = S.a[k] || {}; a['g' + t.getAttribute('data-k')] = t.value; delete a.n; keep(); } });
  document.addEventListener('input', function (e) { var t = e.target, k = t.getAttribute && t.getAttribute('data-w'); if (k && root && root.contains(t)) { (S.a[k] = S.a[k] || {}).v = t.value; keep(); send(); } });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root && root.classList.contains('ez-full')) $('[data-ez=full]', root).click(); });

  /* ---------- demonstration: the voice, the words on the screen and the instrument move together ---------- */
  var playing = null;
  function stop() { if (!playing) return; clearTimeout(playing.t); playing = null; try { speechSynthesis.cancel(); } catch (e) {} var c = $('.ez-sub', root); if (c) c.remove(); var b = $('[data-ez=tour]', root); if (b) b.textContent = 'Play the demonstration'; }
  function tour(parts) {   // parts: [[words, action], ...]
    stop(); var me = playing = { t: 0 }, c = document.createElement('p'); c.className = 'ez-sub'; $('.ez-bench', root).appendChild(c); $('[data-ez=tour]', root).textContent = 'Stop the demonstration';
    (function next(i) {
      if (playing !== me) return; if (i >= parts.length) { stop(); return; }
      c.textContent = parts[i][0]; if (parts[i][1]) parts[i][1]();
      var ms = Math.max(3200, parts[i][0].split(' ').length * 420), went = false, go = function () { if (went) return; went = true; clearTimeout(me.t); me.t = setTimeout(function () { next(i + 1); }, 350); };
      try { if (window.speechSynthesis && speechSynthesis.getVoices) { var u = new SpeechSynthesisUtterance(parts[i][0]); u.lang = 'en-GB'; u.rate = 0.95; u.onend = go; speechSynthesis.speak(u); ms = ms * 1.7 + 1500; } } catch (e) {}
      me.t = setTimeout(go, ms);
    })(0);
  }

  /* ---------- one small chart for every engine ---------- */
  function chart(o) {
    var W = 440, H = o.h || 250, l = 54, b = 46, r = 14, t = 12, X = function (x) { return l + (x - o.x[0]) / (o.x[1] - o.x[0]) * (W - l - r); }, Y = function (y) { return H - b - (y - o.y[0]) / (o.y[1] - o.y[0]) * (H - b - t); }, s = '', i, v;
    for (i = 0; i <= (o.ny || 5); i++) { v = o.y[0] + (o.y[1] - o.y[0]) * i / (o.ny || 5); s += '<line x1="' + l + '" x2="' + (W - r) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" stroke="#e2e6f0"/><text x="' + (l - 7) + '" y="' + (Y(v) + 4) + '" text-anchor="end" fill="#475068">' + num(v, o.y[1] - o.y[0] <= 1 ? 2 : 1) + '</text>'; }
    for (i = 0; i <= (o.nx || 5); i++) { v = o.x[0] + (o.x[1] - o.x[0]) * i / (o.nx || 5); s += '<text x="' + X(v) + '" y="' + (H - b + 17) + '" text-anchor="middle" fill="#475068">' + num(v, o.x[1] - o.x[0] <= 1 ? 2 : 1) + '</text>'; }
    s += '<path d="M' + l + ' ' + t + 'V' + (H - b) + 'H' + (W - r) + '" fill="none" stroke="#12182b" stroke-width="1.5"/><text x="' + (l + W - r) / 2 + '" y="' + (H - 6) + '" text-anchor="middle" font-weight="600">' + o.xl + '</text><text transform="translate(14 ' + (H - b + t) / 2 + ') rotate(-90)" text-anchor="middle" font-weight="600">' + o.yl + '</text>';
    if (o.guide != null) s += '<line x1="' + l + '" x2="' + (W - r) + '" y1="' + Y(o.guide) + '" y2="' + Y(o.guide) + '" stroke="#b45309" stroke-width="2" stroke-dasharray="6 5"/>';
    (o.series || []).forEach(function (q) { s += '<polyline points="' + q.p.map(function (p) { return X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1); }).join(' ') + '" fill="none" stroke="' + q.c + '" stroke-width="3"' + (q.d ? ' stroke-dasharray="7 6"' : '') + '/>'; });
    o.pts = o.pts || [];
    if (o.pts.length > 1 && !o.loose) s += '<polyline points="' + o.pts.map(function (p) { return X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1); }).join(' ') + '" fill="none" stroke="var(--c)" stroke-width="3"/>';
    o.pts.forEach(function (p) { if (p[2]) { var a = Y(Math.min(o.y[1], p[1] + p[2])), z = Y(Math.max(o.y[0], p[1] - p[2])); s += '<path d="M' + X(p[0]) + ' ' + a + 'V' + z + 'M' + (X(p[0]) - 6) + ' ' + a + 'h12M' + (X(p[0]) - 6) + ' ' + z + 'h12" stroke="#12182b" stroke-width="2" fill="none"/>'; } s += '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="6" fill="var(--c)" stroke="#fff" stroke-width="2"/>'; });
    return '<svg class="ez-ch" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(o.alt) + '">' + s + '</svg>';
  }
})();
