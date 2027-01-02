/* EduZella shared learning layer for the virtual laboratories (27 Dec 2026). Author: EduZella.
   Both engines load it: the full laboratories (vlab.js) and the 3D places (vfe.js). A laboratory that has a `learn` object gets:
   its course's syllabus topics first, "know this first", guided and independent modes, applications, challenges that read the
   experiment itself, examination questions at the student's level, working time, and all of it in the report.
   A laboratory without `learn` is not changed in any way. No AI and no marks from outside this file: fixed rules only.
   learn = { subject, know:[[term, meaning]], check:{q, mc:[], a, why}, steps:[{t, sec, test(ctx)}], apply:[[title, text]],
             challenge:[item], exam:[item] }
   item  = { lv:'LIA', m:marks, q, num:{v, tol, abs, u} | mc:[..], a:n | pts:[[RegExp, 'marking point']], ans:'worked answer' } or { lv, m, task, test(ctx) }
   lv: L lower secondary, I IGCSE and similar, A advanced (A Level, IB Diploma). */
(function () {
'use strict';
var C = { CK: ['Cambridge Lower Secondary', 'L'], IG: ['Cambridge IGCSE', 'I'], AL: ['Cambridge AS & A Level', 'A'], XG: ['Edexcel International GCSE', 'I'], XA: ['Edexcel International A Level', 'A'], DP: ['IB Diploma', 'A'], MY: ['IB MYP', 'I'], CB: ['Kenya CBE', 'I'] };
var ORDER = ['CK', 'IG', 'AL', 'XG', 'XA', 'DP', 'MY', 'CB'], SITE = [[/^cam-(primary|ks3)/, 'CK'], [/^cam-igcse/, 'IG'], [/^cam-alevel/, 'AL'], [/^edx-igcse/, 'XG'], [/^edx-ial/, 'XA'], [/^ib-dp/, 'DP'], [/^ib-myp/, 'MY'], [/^cbe-/, 'CB'], [/^edx-ks3/, 'CK'], [/^aqa-gcse/, 'IG']];
var SUBJ = { B: 'Biology', C: 'Chemistry', P: 'Physics', S: 'Science', M: 'Mathematics' };
function E(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function get(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
var CSS = '.lx{--a:#0f766e;--p:#fff;--s:#f2f6fa;--l:#d3dde8;--i:#152230;--m:#4d5f73;display:grid;gap:12px;color:var(--i)}.lx.dk{--a:#4be3ff;--p:#111c3a;--s:#0a1329;--l:#2b3c68;--i:#eef4ff;--m:#b3c3e2}' +
  '.lx *{box-sizing:border-box;min-width:0}.lx h3,.lx h4,.lx p{margin:0}.lx h3{font-size:1.15rem}.lx-top{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:end;background:var(--p);border:1px solid var(--l);border-radius:16px;padding:12px 14px}.lx-top label{display:grid;gap:4px;font-size:.88rem;color:var(--m);flex:1 1 210px}' +
  '.lx select,.lx input[type=text],.lx textarea{width:100%;font:inherit;font-size:16px;padding:9px 11px;border-radius:10px;border:1px solid var(--l);background:var(--s);color:var(--i)}.lx-seg{display:inline-flex;border:1px solid var(--l);border-radius:12px;overflow:hidden;flex:0 0 auto}.lx-seg button{border:0;background:var(--s);color:var(--i);font-family:inherit;font-size:.95rem;font-weight:600;padding:0 14px;min-height:44px;cursor:pointer}.lx-seg [aria-pressed=true]{background:var(--a);color:#fff}.lx.dk .lx-seg [aria-pressed=true]{color:#04172a}' +
  '.lx-time{font-size:.88rem;color:var(--m);flex:0 0 auto;padding-bottom:12px}.lx-box{background:var(--p);border:1px solid var(--l);border-radius:16px;padding:14px 16px;display:grid;gap:10px}.lx-topics{display:grid;gap:6px;margin:0;padding:0;list-style:none}.lx-topics li{display:flex;gap:10px;align-items:baseline}.lx-topics b{flex:none;background:var(--a);color:#fff;border-radius:8px;padding:1px 9px;font-size:.9rem;font-variant-numeric:tabular-nums}.lx.dk .lx-topics b{color:#04172a}' +
  '.lx-know{display:grid;gap:8px;margin:0}.lx-know div{background:var(--s);border-radius:12px;padding:9px 12px}.lx-know dt{font-weight:700}.lx-know dd{margin:2px 0 0}.lx-coach{position:relative;background:var(--p);border:2px solid var(--a);border-radius:16px;padding:12px 14px;display:grid;gap:8px}.lx-coach p{font-size:1.02rem}.lx-dots{display:flex;gap:5px}.lx-dots i{height:7px;flex:1;border-radius:9px;background:var(--l)}.lx-dots .on{background:var(--a)}' +
  '.lx-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.lx-b{min-height:44px;border-radius:12px;border:1px solid var(--l);background:var(--s);color:var(--i);font-family:inherit;font-size:.95rem;font-weight:600;padding:8px 14px;cursor:pointer}.lx-b.go{background:var(--a);border-color:var(--a);color:#fff}.lx.dk .lx-b.go{color:#04172a}.lx-b:focus-visible,.lx-o:focus-visible,.lx-seg button:focus-visible{outline:3px solid #f5b301;outline-offset:2px}' +
  '.lx-q{border:1px solid var(--l);border-radius:14px;padding:12px 14px;margin:0;display:grid;gap:9px;background:var(--p)}.lx-q legend{float:left;font-weight:600;padding:0;width:100%}.lx-q legend small{color:var(--m);font-weight:500;font-size:.88rem}.lx-o{display:block;width:100%;text-align:left;min-height:44px;border-radius:11px;border:1px solid var(--l);background:var(--s);color:var(--i);font:inherit;padding:9px 13px;cursor:pointer}.lx-o[aria-pressed=true]{border-color:var(--a);box-shadow:inset 0 0 0 1px var(--a)}' +
  '.lx-f{border-radius:11px;padding:9px 12px;color:#14202b;background:#fdeeee}.lx-f.ok{background:#e3f6ea}.lx-f.pt{background:#fff4d6}.lx-f ul{margin:4px 0 0;padding-left:1.2em}.lx-app{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:10px}.lx-app div{background:var(--s);border-radius:12px;padding:11px 13px}.lx-sum{color:var(--m);font-size:.95rem}.lx-hide{display:none!important}';
function css() { if (document.getElementById('lx-css')) return; var s = el('style'); s.id = 'lx-css'; s.textContent = CSS; document.head.appendChild(s); }

/* one shared state for a laboratory */
function State(id, learn) {
  var K = 'vl-lx-' + id, D = get(K) || {}, L = this; L.id = id; L.learn = learn; L.syl = (window.LAB_SYLLABUS || {})[id] || learn.syllabus || {}; L.on = [];
  L.D = D; D.mode = D.mode || 'guided'; D.secs = D.secs || 0; D.ch = D.ch || {}; D.ex = D.ex || {};
  var have = ORDER.filter(function (c) { return L.syl[c]; }); L.have = have; var last = get('vl-lx-course'); D.course = D.course || (have.indexOf(last) >= 0 ? last : have.indexOf('IG') >= 0 ? 'IG' : have[0]);
  L.save = function () { if (L.dead) return; put(K, D); L.on.forEach(function (f) { f(); }); };
  L.lv = function () { return (C[D.course] || ['', 'I'])[1]; };
  L.items = function (list) { var v = L.lv(), r = (list || []).filter(function (q) { return (q.lv || 'LIA').indexOf(v) >= 0; }); return r.length ? r : list || []; };
  var seen = Date.now(); ['pointerdown', 'keydown', 'input', 'scroll'].forEach(function (e) { addEventListener(e, function () { seen = Date.now(); }, { passive: true, capture: true }); });
  setInterval(function () { if (L.dead || document.hidden || Date.now() - seen > 60000) return; D.secs++; if (D.secs % 10 === 0) put(K, D); if (L.tick) L.tick(); }, 1000);
  // teachers see every answer, as in the rest of the laboratory
  function tea() { if (!L.teacher) { L.teacher = true; L.redraw(); } } document.addEventListener('bv-teacher', tea); if (window.BV_TEACHER) L.teacher = true;
  var tn = 0, ti = setInterval(function () { var B = window.BVS; if (++tn > 40) clearInterval(ti); if (!B || !B.me) return; clearInterval(ti); B.me().then(function (m) { if (!m) return; if (m.staff || m.school || m.admin) return tea(); if (B.db && B.db.rpc) B.db.rpc('is_class_teacher').then(function (k) { if (k && k.data === true) tea(); }, function () {}); }, function () {}); }, 250);
  // the student's own course, when signed in
  var n = 0, iv = setInterval(function () { var B = window.BVS; if (++n > 40) clearInterval(iv); if (!B || !B.db || !B.db.rpc) return; clearInterval(iv); if (D.chosen) return; try { B.db.rpc('my_level').then(function (r) { var v = String((r && r.data && r.data.level) || ''), h = SITE.filter(function (s) { return s[0].test(v); })[0]; if (h && have.indexOf(h[1]) >= 0 && D.course !== h[1]) { D.course = h[1]; L.save(); L.redraw(); } }, function () {}); } catch (e) {} }, 250);
}
State.prototype.redraw = function () { (this.draws || []).forEach(function (f) { f(); }); };
function time(s) { return s < 60 ? 'less than a minute' : Math.round(s / 60) + ' min'; }
function code(c, x) { if (c === 'MY') return ['MYP', x[1].replace(/^MYP /, 'Year ')]; var k = x[0], s = k[0]; k = k.slice(1).split('/').pop(); if (c === 'DP') return [k, x[1]]; if (c === 'CB') return ['Grade ' + k.replace('G', '').split('.')[0], x[1]]; if (c === 'CK') return ['Stage ' + k.replace('S', '').split('.')[0], x[1]]; return [k, x[1]]; }
function topics(L) { var c = L.D.course; return (L.syl[c] || []).map(function (x) { var p = code(c, x), hl = c === 'DP' && x[2]; return [p[0] + (hl ? ' HL' : ''), p[1].charAt(0).toUpperCase() + p[1].slice(1)]; }); }

function topBar(L, dk) {
  var b = el('div', 'lx-top'), D = L.D, l = el('label', null, 'Your course'), s = el('select'); L.have.forEach(function (c) { var o = el('option', null, E(C[c][0])); o.value = c; o.selected = c === D.course; s.appendChild(o); }); s.onchange = function () { D.course = s.value; D.chosen = 1; put('vl-lx-course', D.course); L.save(); L.redraw(); }; l.appendChild(s); b.appendChild(l);
  var g = el('div', 'lx-seg'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', 'How you want to work'); [['guided', 'Guided'], ['free', 'Independent']].forEach(function (m) { var q = el('button', null, m[1]); q.type = 'button'; q.setAttribute('aria-pressed', String(D.mode === m[0])); q.onclick = function () { D.mode = m[0]; L.save(); L.redraw(); }; g.appendChild(q); }); b.appendChild(g);
  var t = el('p', 'lx-time'); b.appendChild(t); L.tick = function () { t.textContent = 'Working time: ' + time(D.secs); }; L.tick(); return b;
}
function topicBox(L) { var b = el('div', 'lx-box'), T = topics(L); b.appendChild(el('h3', null, 'Where this fits in ' + E(C[L.D.course][0]))); b.appendChild(el('ul', 'lx-topics', T.map(function (t) { return '<li><b>' + E(t[0]) + '</b><span>' + E(t[1]) + '</span></li>'; }).join(''))); if (L.learn.practical && L.learn.practical[L.D.course]) b.appendChild(el('p', null, '<b>Core practical:</b> ' + E(L.learn.practical[L.D.course]))); return b; }
function knowBox(L) {
  var K = L.learn, b = el('div', 'lx-box'); b.appendChild(el('h3', null, 'Know this first')); b.appendChild(el('dl', 'lx-know', K.know.map(function (k) { return '<div><dt>' + k[0] + '</dt><dd>' + k[1] + '</dd></div>'; }).join('')));
  if (K.check) { var h = { q: K.check.q, mc: K.check.mc, a: K.check.a, ans: K.check.why, m: 1 }; b.appendChild(question(L, h, 'know', 0, true)); } return b;
}
function applyBox(L) { var b = el('div', 'lx-box'); b.appendChild(el('h3', null, 'Where people use this')); b.appendChild(el('div', 'lx-app', L.learn.apply.map(function (a) { return '<div><b>' + a[0] + '</b><p>' + a[1] + '</p></div>'; }).join(''))); return b; }

function mark(q, a) {
  var s = String(a == null ? '' : a).trim(); if (s === '') return { got: 0, none: 1 };
  if (q.mc) return { got: +a === q.a ? q.m : 0 };
  if (q.num) { var t = s.replace(/−/g, '-').replace(/,(?=\d{3})/g, '').replace(/(\d),(\d)/g, '$1.$2').split(/[=≈]/).pop().replace(/\s*[×x*]\s*10\s*\^?\s*([-−⁻]?[\d⁰¹²³⁴-⁹]+)/, function (_, e) { return 'e' + e.replace(/⁻/g, '-').replace(/[⁰¹²³⁴-⁹]/g, function (c) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c); }); }).match(/-?\d*\.?\d+(e[-+]?\d+)?/i), v = typeof q.num.v === 'function' ? q.num.v() : q.num.v; return { got: t && Math.abs(+t[0] - v) <= Math.abs(v) * (q.num.tol == null ? 0.02 : q.num.tol) + (q.num.abs || 0) + 1e-12 ? q.m : 0 }; }
  var low = s.toLowerCase().replace(/[‘’]/g, "'"), hit = q.pts.map(function (p) { return p[0].test(low); }), n = hit.filter(Boolean).length; return { got: Math.min(q.m, n), hit: hit };
}
function question(L, q, kind, i, quiet) {
  var store = kind === 'know' ? (L.D.kn = L.D.kn || {}) : kind === 'ch' ? L.D.ch : L.D.ex, key = q.id || i, S = store[key] || {}, f = el('fieldset', 'lx-q'), out = el('div'); out.setAttribute('role', 'status');
  f.appendChild(el('legend', null, (kind === 'know' ? '' : (i + 1) + '. ') + (q.task || q.q) + (kind === 'know' ? '' : ' <small>[' + q.m + (q.m === 1 ? ' mark]' : ' marks]') + '</small>')));
  function show(r) { var c = r.got >= q.m ? 'ok' : r.got ? 'pt' : ''; out.innerHTML = '<div class="lx-f ' + c + '"><b>' + (kind === 'know' ? (r.got ? 'Correct.' : 'Not yet.') : r.got + ' of ' + q.m) + '</b> ' + (r.hit ? '<ul>' + q.pts.map(function (p, j) { return '<li>' + (r.hit[j] ? '✓ ' : '✗ ') + E(p[1]) + '</li>'; }).join('') + '</ul>' : '') + (q.ans ? ' ' + q.ans : '') + '</div>'; }
  function done(a) { var r = mark(q, a); if (r.none) { out.innerHTML = '<div class="lx-f pt">Write an answer first.</div>'; return; } if (S.got == null || kind !== 'know') S = { a: q.mc ? q.mc[a] : String(a), i: q.mc ? a : null, got: r.got, first: S.first == null ? r.got : S.first }; store[key] = S; L.save(); show(r); if (L.sum) L.sum(); }
  if (q.task) {
    var r = el('div', 'lx-row'), b = el('button', 'lx-b go', 'Check my experiment'); b.type = 'button'; r.appendChild(b); f.appendChild(r);
    b.onclick = function () { var v = q.test(L.ctx()); if (v === true) { S = { a: 'Done in the experiment', got: q.m, first: S.first == null ? q.m : S.first }; store[key] = S; L.save(); out.innerHTML = '<div class="lx-f ok"><b>Done.</b> ' + (q.ans || '') + '</div>'; if (L.sum) L.sum(); } else out.innerHTML = '<div class="lx-f pt"><b>Not yet.</b> ' + (typeof v === 'string' ? v : 'Go back to the experiment and try again.') + '</div>'; };
    if (S.got) out.innerHTML = '<div class="lx-f ok"><b>Done.</b> ' + (q.ans || '') + '</div>';
  } else if (q.mc) q.mc.forEach(function (o, k) { var b = el('button', 'lx-o', o); b.type = 'button'; b.setAttribute('aria-pressed', String(S.i === k)); b.onclick = function () { [].forEach.call(f.querySelectorAll('.lx-o'), function (z, j) { z.setAttribute('aria-pressed', String(j === k)); }); done(k); }; f.appendChild(b); });
  else { var t = q.num ? el('input') : el('textarea'); if (q.num) { t.type = 'text'; t.inputMode = 'decimal'; } else t.rows = Math.min(6, q.m + 1); t.id = 'lx-' + kind + '-' + L.id + '-' + key; t.setAttribute('aria-label', q.num && q.num.u ? 'Answer in ' + q.num.u : 'Your answer'); t.value = S.a || ''; var w = el('div', 'lx-row'), b2 = el('button', 'lx-b go', 'Check'); b2.type = 'button'; b2.onclick = function () { done(t.value); }; if (q.num && q.num.u) f.appendChild(el('p', 'lx-sum', 'Answer in ' + E(q.num.u))); f.appendChild(t); w.appendChild(b2); f.appendChild(w); }
  if (L.teacher && (q.ans || q.mc)) f.appendChild(el('div', 'lx-f ok', '<b>Teacher view. Answer:</b> ' + (q.mc ? E(q.mc[q.a]) + '. ' : '') + (q.ans || '')));
  f.appendChild(out); if (S.got != null && !q.task) show(mark(q, q.mc ? S.i : S.a)); return f;
}
function setBox(L, kind) {
  var ch = kind === 'ch', Q = L.items(ch ? L.learn.challenge : L.learn.exam), b = el('div', 'lx-box'), s = el('p', 'lx-sum'); b.appendChild(el('h3', null, ch ? 'Challenges' : 'Examination questions'));
  b.appendChild(el('p', null, ch ? 'Some of these check the experiment itself. Set it up, then press the button.' : 'Questions at the level of ' + E(C[L.D.course][0]) + '. They are written for EduZella and are not from any past paper.'));
  Q.forEach(function (q, i) { q.id = q.id || (ch ? 'c' : 'x') + (ch ? L.learn.challenge : L.learn.exam).indexOf(q); b.appendChild(question(L, q, kind, i)); });
  L['sum' + kind] = function () { var D = ch ? L.D.ch : L.D.ex, g = 0, m = 0; Q.forEach(function (q) { m += q.m; if (D[q.id]) g += D[q.id].got; }); s.textContent = 'Marks so far: ' + g + ' of ' + m; }; L.sum = function () { ['ch', 'ex'].forEach(function (k) { if (L['sum' + k]) L['sum' + k](); }); }; L.sum(); b.appendChild(s); return b;
}
function coach(L, go) {   // guided mode: one step at a time, ticked by the experiment itself
  var b = el('div', 'lx-coach'), St = L.learn.steps, D = L.D, dots = el('div', 'lx-dots', St.map(function () { return '<i></i>'; }).join('')), p = el('p'), r = el('div', 'lx-row'), g = el('button', 'lx-b go', 'Take me there'), k = el('button', 'lx-b', 'Next step'); p.setAttribute('aria-live', 'polite'); g.type = k.type = 'button'; b.appendChild(dots); b.appendChild(p); r.appendChild(g); r.appendChild(k); b.appendChild(r); D.step = Math.min(D.step || 0, St.length);
  function draw() { var i = D.step, s = St[i]; [].forEach.call(dots.children, function (d, j) { d.className = j < i ? 'on' : ''; }); p.innerHTML = s ? '<b>Step ' + (i + 1) + ' of ' + St.length + '.</b> ' + s.t : '<b>All steps done.</b> Now switch to Independent and plan a test of your own.'; g.hidden = !s || !s.sec; k.textContent = s ? 'Next step' : 'Start the steps again'; }
  g.onclick = function () { if (St[D.step]) go(St[D.step].sec); }; k.onclick = function () { D.step = D.step >= St.length ? 0 : D.step + 1; L.save(); draw(); };
  clearInterval(L.ct); L.ct = setInterval(function () { if (!b.isConnected) return; var s = St[D.step], ok = false; try { ok = s && s.test && s.test(L.ctx()); } catch (e) {} if (ok === true) { D.step++; L.save(); draw(); } }, 700); draw(); return b;
}
/* what goes into the record and the report */
function rep(L) { var o = [], add = function (list, D, n) { (list || []).forEach(function (q, i) { q.id = q.id || (n === 'Challenge' ? 'c' : 'x') + i; var s = D[q.id]; if (s) o.push(['lx_' + q.id, n + ': ' + String(q.task || q.q).replace(/<[^>]+>/g, ''), q.m, s.got >= q.m ? ['Correct'] : [], s.got >= q.m || !q.ans ? [] : [String(q.ans).replace(/<[^>]+>/g, '')], s.a, s.got]); }); }; add(L.learn.challenge, L.D.ch, 'Challenge'); add(L.learn.exam, L.D.ex, 'Examination question'); return o; }
/* questions that carry marks: [answered, in this lab for the chosen course]. An answer given in another course counts in both */
function cnt(L) { var d = 0, n = 0; [[L.learn.challenge, L.D.ch, 'c'], [L.learn.exam, L.D.ex, 'x']].forEach(function (k) { var now = L.items(k[0]); (k[0] || []).forEach(function (q, i) { var a = k[1][q.id || k[2] + i]; if (a) d++; if (a || now.indexOf(q) >= 0) n++; }); }); return [d, n]; }
function data(L) { return { course: C[L.D.course] ? C[L.D.course][0] : '', topics: topics(L).map(function (t) { return t.join(' '); }), mode: L.D.mode === 'guided' ? 'Guided' : 'Independent', minutes: Math.round(L.D.secs / 60), steps: L.D.step || 0 }; }
function html(L) { var d = data(L), R = rep(L); return '<h2>Course and syllabus</h2><p>' + E(d.course) + ': ' + E(d.topics.join('; ')) + '</p><p>' + d.mode + ' mode. Working time: ' + time(L.D.secs) + '.</p>' + (R.length ? '<h2>Challenges and examination questions</h2>' + R.map(function (r) { return '<p><b>' + E(r[1]) + '</b><br>' + E(r[5]) + '<br>Mark: ' + r[6] + ' of ' + r[2] + '</p>'; }).join('') : ''); }

/* work done on another device (2 Jan 2027): the record holds the Challenge and Examination answers under lx_ names. They go back into
   this browser's learning state and leave the ordinary answers and scores, so no mark is lost and none is counted twice. */
function back(spec, S) {
  var K = 'vl-lx-' + spec.id, D = get(K) || {}, N = S.answers._learn || {}, hit = 0; D.ch = D.ch || {}; D.ex = D.ex || {};
  [[spec.learn.challenge, D.ch, 'c'], [spec.learn.exam, D.ex, 'x']].forEach(function (k) { (k[0] || []).forEach(function (q, i) { var id = q.id || k[2] + i, a = S.answers['lx_' + id], g = +S.scores['lx_' + id] || 0; if (a == null || k[1][id]) return; var n = q.mc ? q.mc.indexOf(a) : null; if (n === -1) return; k[1][id] = { a: a, i: n, got: g, first: g }; hit = 1; }); });
  if (hit || (N.plan && !D.own)) { if (!D.own) D.own = N.plan || ''; if (!D.chosen) ORDER.forEach(function (c) { if (C[c][0] === N.course) { D.course = c; D.chosen = 1; } }); D.secs = Math.max(D.secs || 0, (N.minutes || 0) * 60); D.step = Math.max(D.step || 0, N.steps || 0); put(K, D); }
  [S.answers, S.scores].forEach(function (o) { Object.keys(o).forEach(function (k) { if (k.indexOf('lx_') === 0) delete o[k]; }); });
}
/* ---- the 2D laboratories ---- */
function vlab(host, spec, H) {
  css(); if (spec._lx) spec._lx.state.dead = 1; back(spec, H.S); var L = new State(spec.id, spec.learn), $ = function (q) { return host.querySelector(q); }, vl = $('.vl'), tabs = $('.vl-tabs'); L.ctx = function () { return { trials: H.S.trials, vals: H.api.vals(), api: H.api, lab: H.api.lab || {} }; };
  vl.classList.add('sk-' + spec.learn.subject);
  var top = el('div', 'lx'); tabs.parentNode.insertBefore(top, tabs); var co = el('div', 'lx'); tabs.parentNode.insertBefore(co, tabs.nextSibling);
  var bg = el('div', 'lx'), sb = $('[data-sec=bg]'); sb.insertBefore(bg, sb.firstChild); var ap = el('div', 'lx'); $('[data-sec=ev]').insertBefore(ap, $('[data-sec=ev]').firstChild);
  var mt = tabs.querySelector('[data-s=model]'); [['lc', '7 Challenge'], ['lq', '8 Exam questions']].forEach(function (t) { var b = el('button', null, t[1]); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', 'false'); b.setAttribute('data-s', t[0]); b.onclick = function () { H.show(t[0]); }; tabs.insertBefore(b, mt); var s = el('section', 'vl-sec', '<div class="lx"></div>'); s.setAttribute('data-sec', t[0]); vl.appendChild(s); });
  var own = el('div', 'lx-box'); own.innerHTML = '<h3>Plan it yourself</h3><p>Write what you will change, what you will measure, what you will keep the same, and how many readings you will take.</p><textarea rows="5" id="lx-own" aria-label="My own plan"></textarea>'; var ow = el('div', 'lx'); ow.appendChild(own); $('[data-sec=plan]').insertBefore(ow, $('[data-sec=plan]').firstChild); var ta = own.querySelector('textarea'); ta.value = L.D.own || ''; ta.onchange = function () { L.D.own = ta.value; L.save(); };
  function draw() { top.innerHTML = ''; top.appendChild(topBar(L)); co.innerHTML = ''; var g = L.D.mode === 'guided'; if (g) co.appendChild(coach(L, function (s) { H.show(s); $('[data-sec=' + s + ']').scrollIntoView({ block: 'start', behavior: 'auto' }); })); bg.innerHTML = ''; bg.appendChild(topicBox(L)); bg.appendChild(knowBox(L)); ap.innerHTML = ''; ap.appendChild(applyBox(L)); ow.hidden = g; vl.classList.toggle('lx-free', !g); [['lc', 'ch'], ['lq', 'ex']].forEach(function (t) { var b = $('[data-sec=' + t[0] + '] .lx'); b.innerHTML = ''; b.appendChild(setBox(L, t[1])); }); if (H.api.onCourse) H.api.onCourse(L.lv()); }
  L.draws = [draw]; draw(); L.on.push(function () { var D = L.D, S = H.S; if (S.trials.length || S.hyp || Object.keys(S.answers).length || Object.keys(D.ch).length || Object.keys(D.ex).length || D.own) H.keep(); });   // opening a laboratory or choosing a course saves nothing
  return { rep: function () { return rep(L); }, count: function () { return cnt(L); }, data: function () { return Object.assign(data(L), { plan: L.D.own || '' }); }, html: function () { return html(L) + (L.D.own ? '<h2>My own plan</h2><p>' + E(L.D.own) + '</p>' : ''); }, level: function () { return L.lv(); }, state: L };
}
/* ---- the 3D places: VFE calls this after each step is drawn ---- */
var V = null;
function vfe(k) {
  var cur = VFE.cur, w = cur && cur.w, b = document.getElementById('pbody'); if (!w || !w.learn) return; css(); if (!V || V.id !== cur.id) { V = new State(cur.id, w.learn); V.draws = [function () { VFE.rerender(); }]; V.on.push(function () { cur.st.lx = Object.assign(data(V), { rep: rep(V), D: V.D, qn: cnt(V) }); if (VFE.changed) VFE.changed(cur); }); }
  var B = cur.st.lx && cur.st.lx.D; if (B && V.D !== B && !Object.keys(V.D.ch).length && !Object.keys(V.D.ex).length && (Object.keys(B.ch || {}).length || Object.keys(B.ex || {}).length)) { Object.assign(V.D, B); V.save(); }   // work done on another device
  if (k === 'challenge' && cur.st.qn == null) cur.st.qn = 0;   // this lab has no quiz of its own
  cur.st.lx = Object.assign(data(V), { rep: rep(V), D: V.D, qn: cnt(V) });   // the course and its topics go into every record
  V.ctx = function () { return { rows: Object.keys(cur.st.tabs || {}).reduce(function (a, t) { return a.concat(cur.st.tabs[t].rows); }, []), st: cur.st, step: cur.step, lab: w.lab ? w.lab() : {} }; };
  var x = el('div', 'lx dk'), g = V.D.mode === 'guided', first = b.firstChild; function add() { [].forEach.call(arguments, function (e) { x.appendChild(e); }); }
  if (k === 'question') { add(topBar(V), topicBox(V)); b.insertBefore(x, first ? first.nextSibling : null); var y = el('div', 'lx dk'); y.appendChild(knowBox(V)); b.insertBefore(y, b.lastChild); }
  if ((k === 'explore' || k === 'test') && g) { add(coach(V, function (s) { VFE.step(s); })); b.insertBefore(x, first); }
  if (k === 'test' && window.BVLabPartner) { var pc = el('div', 'lx-partner'); b.appendChild(pc); try { BVLabPartner.mount(pc, function () { var T = cur.st.tabs || {}, t = T[Object.keys(T).pop()] || { cols: [], rows: [] }; return { id: '3d-' + (window.VFE_PAGE || {}).key, title: w.title, rq: w.q, iv: w.learn.iv || '', dv: w.learn.dv || '', cv: w.learn.cv || [], hyp: cur.st.pred || '', trials: t.rows.map(function (r) { var o = {}; r.forEach(function (v, j) { o['c' + j] = isFinite(+v) && v !== '' ? +v : v; }); return o; }), columns: t.cols.map(function (c, j) { return { key: 'c' + j, label: c[0], unit: c[1] }; }), graph: t.plot ? { x: 'c' + t.plot[0], y: 'c' + t.plot[1] } : {}, protect: w.learn.exam.map(function (q) { return q.q; }).filter(Boolean) }; }, 'res'); } catch (e) {} }
  if (k === 'explain') { add(applyBox(V)); b.insertBefore(x, b.lastChild); }
  if (k === 'challenge') { add(setBox(V, 'ch'), setBox(V, 'ex')); b.insertBefore(x, b.lastChild); }
  if (k === 'reflect') { var r = el('div', 'lx-box'), pb = el('button', 'lx-b go', 'Open my report'); pb.type = 'button'; r.appendChild(el('h3', null, 'My report')); r.appendChild(el('p', null, 'Your prediction, results, explanation, marks, course topics and working time on one page.')); var rw = el('div', 'lx-row'); rw.appendChild(pb); r.appendChild(rw); var o = el('div'); r.appendChild(o); add(r); b.appendChild(x); pb.onclick = function () { report3(cur, w, o); }; }
}
function report3(cur, w, box) {
  var st = cur.st, T = st.tabs || {}, h = '<h1>' + E(w.title) + '</h1><p>EduZella Immersive, ' + new Date().toLocaleString() + '</p>' + html(V) + '<h2>Question</h2><p>' + E(w.q) + '</p><h2>My prediction</h2><p>' + E(st.pred || 'None written') + '</p>' + Object.keys(T).filter(function (k) { return T[k].rows.length; }).map(function (k) { var t = T[k]; return '<h2>Results</h2><table><tr>' + t.cols.map(function (c) { return '<th>' + c[0] + (c[1] ? ' / ' + c[1] : '') + '</th>'; }).join('') + '</tr>' + t.rows.map(function (r) { return '<tr>' + r.map(function (v) { return '<td>' + E(v) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>'; }).join('') + '<h2>My explanation</h2><p>' + E(st.exp || 'None written') + '</p>' + (st.imp ? '<h2>What I will improve</h2><p>' + E(st.imp) + '</p>' : '');
  var win = null; try { win = window.open('', '_blank'); } catch (e) {} if (win) { win.document.write('<!doctype html><meta charset="utf-8"><title>' + E(w.title) + '</title><style>body{font:15px/1.5 system-ui;max-width:820px;margin:24px auto;padding:0 16px}td,th{border:1px solid #bbb;padding:4px 8px}table{border-collapse:collapse}h2{font-size:1.1rem}</style>' + h); win.document.close(); setTimeout(function () { try { win.print(); } catch (e) {} }, 400); }
  else { box.innerHTML = '<div class="lx-f ok lx-rep" style="overflow-x:auto">' + h.replace(/<(\/?)h[12]>/g, '<$1h4>') + '</div>'; }
}
/* a sharp canvas with fixed drawing units: size(w) gives [width, height] in units for a stage w pixels wide */
function canvas(host, size, draw, label) {
  var c = el('canvas'); c.style.cssText = 'width:100%;display:block;border-radius:14px'; c.setAttribute('role', 'img'); c.setAttribute('aria-label', label || ''); host.appendChild(c); var o = { c: c, x: c.getContext('2d'), W: 0, H: 0, k: 1 };
  o.draw = function () { var w = c.clientWidth; if (!w) return; var s = size(w), d = Math.min(2, window.devicePixelRatio || 1), k = w / s[0]; o.W = s[0]; o.H = s[1]; o.k = k; var pw = Math.round(w * d), ph = Math.round(s[1] * k * d); if (c.width !== pw || c.height !== ph) { c.width = pw; c.height = ph; c.style.height = s[1] * k + 'px'; } o.x.setTransform(k * d, 0, 0, k * d, 0, 0); draw(o.x, o.W, o.H, o); };
  o.at = function (e) { var r = c.getBoundingClientRect(), z = r.width / o.W; return [(e.clientX - r.left) / z, (e.clientY - r.top) / z]; };
  if (window.ResizeObserver) { var ro = new ResizeObserver(function () { o.draw(); }); ro.observe(host); } return o;
}
/* runs f(dt) while the stage is on screen */
function loop(el0, f) { var last = 0, vis = true; if (window.IntersectionObserver) { var io = new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }); io.observe(el0); } (function step(t) { if (!el0.isConnected) return; var dt = Math.min(0.05, (t - last) / 1000 || 0); last = t; if (vis && !document.hidden) f(dt); requestAnimationFrame(step); })(0); }
var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
/* the level used by the examination rooms: the last course chosen in any laboratory, or the student's own course */
function mine() { var c = get('vl-lx-course'); return C[c] ? c : 'IG'; }
function picker(done) { css(); var w = el('div', 'lx dk'), b = el('div', 'lx-top'), l = el('label', null, 'Your course'), s = el('select'); s.id = 'lx-course'; ORDER.forEach(function (c) { var o = el('option', null, E(C[c][0])); o.value = c; o.selected = c === mine(); s.appendChild(o); }); s.onchange = function () { put('vl-lx-course', s.value); done(); };
  if (!get('vl-lx-course') && !picker.asked) { picker.asked = 1; var n = 0, iv = setInterval(function () { var B = window.BVS; if (++n > 40) clearInterval(iv); if (!B || !B.db || !B.db.rpc) return; clearInterval(iv); B.db.rpc('my_level').then(function (r) { var v = String((r && r.data && r.data.level) || ''), h = SITE.filter(function (q) { return q[0].test(v); })[0]; if (h && !get('vl-lx-course') && w.isConnected) { put('vl-lx-course', h[1]); done(); } }, function () {}); }, 250); } l.appendChild(s); b.appendChild(l); w.appendChild(b); return w; }
/* small parts shared by the 3D places of batch 2 and later (27 Dec 2026) */
var kit = {
  press: function (ch, k) { [].forEach.call(ch, function (q, j) { q.setAttribute('aria-pressed', String(j === k)); }); },
  f: function (x, d) { var q = Math.abs(x).toFixed(d || 0); return (x < 0 && +q ? '−' : '') + q; },
  room: function (E, a, b, c, bench) { var T = THREE, S = E.scene; S.background = E.canvas(16, 256, function (x, W, H) { var q = x.createLinearGradient(0, 0, 0, H); q.addColorStop(0, a); q.addColorStop(0.6, b); q.addColorStop(1, c); x.fillStyle = q; x.fillRect(0, 0, W, H); }); S.fog = new T.Fog(new T.Color(b), 24, 70); E.env(0xe4eef6, 0x74868f, 0x141d24, [[5, 8, 6, 8, 5, 7], [-8, 4, 5, 3, 7, 4], [0, 4, -8, 9, 3, 2]]); S.add(new T.HemisphereLight(0xeaf4ff, 0x222c34, 0.5)); E.sun(0xfff4e6, 1.05, [4, 11, 7], 9); if (bench) E.rbox(bench[0], 0.3, bench[1], 0.08, E.mat(bench[2], { roughness: 0.55, metalness: 0.15 }), [bench[3] || 0, -0.16, 0]); },
  /* an arrow from its own origin along +y; set(length) keeps the head the same size */
  arrow: function (c, w) { var T = THREE, g = new T.Group(), m = new T.MeshBasicMaterial({ color: c }), a = new T.Mesh(new T.CylinderGeometry(w || 0.06, w || 0.06, 1, 14), m), b = new T.Mesh(new T.ConeGeometry((w || 0.06) * 2.7, (w || 0.06) * 4.6, 18), m), h = (w || 0.06) * 4.6; g.add(a); g.add(b); g.set = function (L) { g.visible = L > 0.02; var k = Math.max(0.01, L - h); a.scale.y = k; a.position.y = k / 2; b.position.y = k + h / 2; b.scale.setScalar(Math.min(1, L / h)); }; g.set(1); return g; },
  /* a screen in the room: draw(x, W, H) paints it, up() paints again */
  screen: function (E, w, h, p, par, draw, ry) { var T = THREE, g = new T.Group(), W = 720, H = Math.round(720 * h / w), t = E.canvas(W, H, function () {}); g.position.set(p[0], p[1], p[2]); g.rotation.y = ry || 0; par.add(g); E.rbox(w + 0.24, h + 0.24, 0.16, 0.07, E.mat(0x20282e, { roughness: 0.4, metalness: 0.4 }), [0, 0, 0], g); var m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t })); m.position.z = 0.1; g.add(m); g.up = function () { draw(t.image.getContext('2d'), W, H); t.needsUpdate = true; }; return g; },
  /* axes for a screen: returns functions that turn values into positions */
  axes: function (x, W, H, o) { x.fillStyle = o.bg || '#0c1418'; x.fillRect(0, 0, W, H); var l = 92, r = 24, b = 74, t = 26, X = function (v) { return l + v / o.x1 * (W - l - r); }, Y = function (v) { return H - b - v / o.y1 * (H - b - t); }, i; x.strokeStyle = 'rgba(200,225,240,.2)'; x.lineWidth = 2; x.fillStyle = '#dfe9ef'; x.font = '600 24px system-ui'; for (i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(X(o.x1 * i / 4), t); x.lineTo(X(o.x1 * i / 4), H - b); x.stroke(); x.beginPath(); x.moveTo(l, Y(o.y1 * i / 4)); x.lineTo(W - r, Y(o.y1 * i / 4)); x.stroke(); x.textAlign = 'center'; var s = String(+(o.x1 * i / 4).toPrecision(3)); x.fillText(s, Math.min(X(o.x1 * i / 4), W - 4 - x.measureText(s).width / 2), H - b + 28); x.textAlign = 'right'; x.fillText(+(o.y1 * i / 4).toPrecision(3), l - 10, Y(o.y1 * i / 4) + 8); } x.textAlign = 'center'; x.font = '700 25px system-ui'; x.fillText(o.xl, (l + W - r) / 2, H - 12); x.save(); x.translate(20, (t + H - b) / 2); x.rotate(-Math.PI / 2); x.fillText(o.yl, 0, 0); x.restore(); return { X: X, Y: Y }; },
  /* a box where the student types a value and it is checked */
  guess: function (U, box, id, label, right, tol, ok, no) { var l = U.el('label', 'lab', label), i = U.el('input'), o = U.el('p', 'fb'); i.type = 'text'; i.id = id; l.htmlFor = id; o.setAttribute('aria-live', 'polite'); box.appendChild(l); box.appendChild(i); U.btns(box, [['Check', function () { var v = parseFloat(i.value.replace(/[−–]/g, '-').replace(',', '.')); o.innerHTML = isNaN(v) ? 'Write a value first.' : Math.abs(v - right()) <= Math.abs(right()) * tol ? '<b>Correct.</b> ' + ok() : '<b>Not yet.</b> ' + no; }]]); box.appendChild(o); }
};
/* molecules for the 3D places (batch 4): a small reader for structures without rings, their shapes, and drawing.
   Angles: 109.5° for four groups of electrons (107° round N, 104.5° round O), 120° for three, 180° for two. */
kit.mol = (function () {
  var EL = { H: [0xf1f5f9, 0.27, 'Hydrogen', 1, 1, 1, 2.2], C: [0x3b4350, 0.42, 'Carbon', 4, 4, 12, 2.6], N: [0x2f6fe8, 0.4, 'Nitrogen', 3, 5, 14, 3.0], O: [0xe03a32, 0.39, 'Oxygen', 2, 6, 16, 3.4], F: [0xa8e04a, 0.36, 'Fluorine', 1, 7, 19, 4.0], Cl: [0x2fb45a, 0.48, 'Chlorine', 1, 7, 35.5, 3.2], Br: [0xa5452a, 0.52, 'Bromine', 1, 7, 80, 3.0], I: [0x7a3fb0, 0.58, 'Iodine', 1, 7, 127, 2.7], S: [0xecc43a, 0.5, 'Sulfur', 2, 6, 32, 2.6], B: [0xf6a8cf, 0.41, 'Boron', 3, 3, 11, 2.0] }, SUB = '₀₁₂₃₄₅₆₇₈₉';
  function used(a) { return a.nb.reduce(function (s, b) { return s + b.o; }, 0); }
  function free(a) { return EL[a.e][3] - used(a); }
  function join(m, i, j, o) { m[i].nb.push({ j: j, o: o }); m[j].nb.push({ j: i, o: o }); }
  function add(m, i, e, o) { m.push({ e: e, nb: [] }); if (i != null) join(m, i, m.length - 1, o || 1); return m.length - 1; }
  function fill(m) { for (var i = 0, n = m.length; i < n; i++) while (m[i].e !== 'H' && free(m[i]) > 0) add(m, i, 'H', 1); return m; }
  function parse(s) { var m = [], st = [], at = null, o = 1; (s.match(/Cl|Br|[HCNOFSBI]|[=#()]/g) || []).forEach(function (k) { if (k === '(') st.push(at); else if (k === ')') at = st.pop(); else if (k === '=') o = 2; else if (k === '#') o = 3; else { at = add(m, at, k, o); o = 1; } }); return fill(m); }
  function canon(m) { function enc(i, p) { return m[i].e + '(' + m[i].nb.filter(function (b) { return b.j !== p; }).map(function (b) { return b.o + enc(b.j, i); }).sort().join('') + ')'; } return m.map(function (_, i) { return enc(i, -1); }).sort()[0] || ''; }
  function count(m) { var c = {}; m.forEach(function (a) { c[a.e] = (c[a.e] || 0) + 1; }); return c; }
  function sub(n) { return n > 1 ? String(n).replace(/\d/g, function (d) { return SUB[d]; }) : ''; }
  function formula(c) { var k = Object.keys(c), L = c.C ? ['C', 'H'].concat(k.filter(function (e) { return e !== 'C' && e !== 'H'; }).sort()) : k.sort(function (a, b) { return EL[a][6] - EL[b][6]; }); if (!c.C && c.N && c.H && !c.O) L = ['N', 'H'].concat(k.filter(function (e) { return e !== 'N' && e !== 'H'; })); return L.filter(function (e) { return c[e]; }).map(function (e) { return e + sub(c[e]); }).join(''); }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function empirical(c) { var g = Object.keys(c).reduce(function (a, k) { return gcd(a, c[k]); }, 0) || 1, o = {}; Object.keys(c).forEach(function (k) { o[k] = c[k] / g; }); return formula(o); }
  function mr(c) { return Object.keys(c).reduce(function (s, k) { return s + EL[k][5] * c[k]; }, 0); }
  function layout(m) {   // sets a.p (position), a.lone and a.open (directions)
    var T = THREE, X = new T.Vector3(1, 0, 0); if (!m.length) return m;
    function perp(v, ax) { var q = v.clone().addScaledVector(ax, -v.dot(ax)); return q.lengthSq() > 1e-4 ? q.normalize() : null; }
    function len(a, b, o) { return (EL[a][1] + EL[b][1]) * 1.05 + 0.5 - 0.1 * (o - 1); }
    function put(i, p, din, ref) {
      var a = m[i], v = EL[a.e], kids = a.nb.filter(function (b) { return b.j !== p; }), nf = free(a), lp = Math.max(0, (v[4] - v[3]) / 2), n = a.nb.length + nf + lp, dirs = [], root = p < 0; a.lone = []; a.open = [];
      if (root) { din = X.clone(); ref = new T.Vector3(0, -1, 0); }
      var u = perp(ref, din); u = u ? u.negate() : perp(new T.Vector3(0.1, 1, 0.2), din); var w = new T.Vector3().crossVectors(din, u);
      function at(th, az) { return din.clone().multiplyScalar(Math.cos(th)).addScaledVector(u, Math.sin(th) * Math.cos(az)).addScaledVector(w, Math.sin(th) * Math.sin(az)); }
      var nb = a.nb.length + nf, th = Math.PI / 180 * (n >= 4 ? (lp === 2 ? 104.5 : lp === 1 ? 107 : 109.4712) : n === 3 ? 120 : 180);
      if (root) dirs.push(din.clone());
      if (n >= 4) { var c = Math.cos(th), az = Math.acos(c / (1 + c)); if (lp === 2) [0, 1, -1].forEach(function (k) { dirs.push(k ? at(1.93, k * 2.12) : at(th, 0)); }); else if (lp === 1) { dirs.push(at(th, 0)); dirs.push(at(th, az)); dirs.push(at(1.93, az / 2 + Math.PI)); } else [0, 1, -1].forEach(function (k) { dirs.push(at(th, k * az)); }); }
      else if (n === 3) { dirs.push(at(th, 0)); dirs.push(at(th, Math.PI)); } else if (n === 2) dirs.push(din.clone().negate());
      var q = 0; kids.forEach(function (b) { var d = dirs[q++], c = m[b.j]; c.p = a.p.clone().addScaledVector(d, len(a.e, c.e, b.o)); b.d = d; }); for (var k = 0; k < nf; k++) a.open.push(dirs[q++]); while (q < dirs.length && a.lone.length < lp) a.lone.push(dirs[q++]);
      kids.forEach(function (b) { var o = root ? dirs.filter(function (d) { return d !== b.d; })[0] : din; put(b.j, i, b.d.clone().negate(), o || new T.Vector3(0.1, 1, 0.2)); });
    }
    var s = 0; m.forEach(function (a, i) { if (EL[m[s].e][3] < EL[a.e][3]) s = i; }); m[s].p = new T.Vector3(); put(s, -1);
    var c = new T.Vector3(); m.forEach(function (a) { c.add(a.p); }); c.multiplyScalar(1 / m.length); m.forEach(function (a) { a.p.sub(c); }); return m;
  }
  function tools(E) {
    var T = THREE, sg = new T.SphereGeometry(1, 32, 24), cg = new T.CylinderGeometry(1, 1, 1, 16), M = {}, C = {}, Y = new T.Vector3(0, 1, 0), rm = new T.MeshPhysicalMaterial({ color: 0xb9c6d8, roughness: 0.35, metalness: 0.2 });
    var o = { mat: function (col, hi) { var k = col + (hi ? 'h' : ''); return M[k] || (M[k] = new T.MeshPhysicalMaterial({ color: col, roughness: 0.3, clearcoat: 0.6, clearcoatRoughness: 0.25, emissive: hi ? 0xffb020 : 0, emissiveIntensity: hi ? 0.35 : 0 })); },
      ball: function (r, col, p, par, hi) { var s = new T.Mesh(sg, col.isMaterial ? col : o.mat(col, hi)); s.scale.setScalar(r); s.position.copy(p); s.castShadow = true; par.add(s); return s; },
      rod: function (a, b, r, par, m) { var s = new T.Mesh(cg, m || rm); par.add(s); s.fit = function (a, b) { var d = b.clone().sub(a), L = d.length() || 1e-3; s.scale.set(r, L, r); s.position.copy(a).addScaledVector(d, 0.5); s.quaternion.setFromUnitVectors(Y, d.multiplyScalar(1 / L)); }; s.fit(a, b); return s; },
      bond: function (a, b, n, par) { var d = b.clone().sub(a), z = new T.Vector3(0, 0, 1), sd = new T.Vector3().crossVectors(d, z); if (sd.lengthSq() < 0.01) sd.crossVectors(d, X1); sd.normalize(); var L = []; for (var i = 0; i < n; i++) { var k = (i - (n - 1) / 2) * (n === 3 ? 0.15 : 0.19); L.push([o.rod(a.clone().addScaledVector(sd, k), b.clone().addScaledVector(sd, k), n > 1 ? 0.05 : 0.075, par), sd.clone().multiplyScalar(k)]); } return { fit: function (a, b) { L.forEach(function (q) { q[0].fit(a.clone().add(q[1]), b.clone().add(q[1])); }); } }; },
      lab: function (txt, p, par, s, col) { var k = txt + (col || ''), tx = C[k] || (C[k] = E.canvas(256, 96, function (x, W, H) { x.font = '700 ' + (txt.length > 6 ? 40 : 60) + 'px Inter,system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 8; x.strokeStyle = col === '#0b1730' ? 'rgba(255,255,255,.9)' : 'rgba(8,14,30,.85)'; x.strokeText(txt, W / 2, H / 2); x.fillStyle = col || '#ffffff'; x.fillText(txt, W / 2, H / 2); })), sp = new T.Sprite(new T.SpriteMaterial({ map: tx, transparent: true, depthTest: false, depthWrite: false })); sp.scale.set(s * 2.67, s, 1); sp.position.copy(p); sp.renderOrder = 9; par.add(sp); return sp; },
      clear: function (g) { while (g.children.length) { var q = g.children[0]; g.remove(q); if (q.isSprite) q.material.dispose(); } },
      draw: function (g, m, k) { k = k || {}; var B = [], R = []; m.forEach(function (a, i) { B.push(o.ball(EL[a.e][1], EL[a.e][0], a.p, g, k.sel === i)); B[i].userData.i = i; if (!k.nolab) B[i].tag = o.lab(a.e, a.p, g, a.e === 'H' ? 0.32 : 0.42, a.e === 'H' ? '#0b1730' : ''); }); m.forEach(function (a, i) { a.nb.forEach(function (b) { if (b.j > i) R.push([o.bond(a.p, m[b.j].p, b.o, g), i, b.j]); }); }); return { B: B, R: R }; } }, X1 = new T.Vector3(1, 0, 0);
    return o;
  }
  return { EL: EL, parse: parse, canon: canon, count: count, formula: formula, empirical: empirical, mr: mr, layout: layout, tools: tools, add: add, free: free, fill: fill, sub: sub };
})();
/* a nucleus for the 3D places (batch 5): protons and neutrons as packed balls. set(Z, N) builds it, r is its radius on the screen. */
kit.nuc = function (E, max, size) {
  var T = THREE, g = new T.Group(), m = new T.InstancedMesh(new T.SphereGeometry(1, 20, 14), new T.MeshPhysicalMaterial({ roughness: 0.35, clearcoat: 0.5, clearcoatRoughness: 0.3 }), max), P = [], M = new T.Matrix4(), C = [new T.Color(0xff5a4a), new T.Color(0x8fa3b8)], d = 1.3, i, j, k; m.castShadow = true; m.frustumCulled = false; g.add(m);
  for (i = -7; i <= 7; i++) for (j = -7; j <= 7; j++) for (k = -7; k <= 7; k++) if (!((i + j + k) & 1)) P.push([i * d, j * d, k * d]); P.forEach(function (p) { p[3] = Math.hypot(p[0] - 0.55, p[1] - 0.35, p[2] - 0.2); }); P.sort(function (a, b) { return a[3] - b[3]; });
  g.set = function (Z, N) { var A = Z + N, c = [0, 0, 0], s, i; for (i = 0; i < A; i++) for (s = 0; s < 3; s++) c[s] += P[i][s] / A; g.r = 1; for (i = 0; i < A; i++) { var x = P[i][0] - c[0], y = P[i][1] - c[1], z = P[i][2] - c[2]; g.r = Math.max(g.r, Math.hypot(x, y, z) + 1); M.makeTranslation(x, y, z); m.setMatrixAt(i, M); m.setColorAt(i, C[Math.floor((i + 1) * Z / A + 1e-9) > Math.floor(i * Z / A + 1e-9) ? 0 : 1]); } m.count = A; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; g.scale.setScalar(size || 0.2); };
  return g;
};
/* squared paper for the mathematics laboratories (batch 6): a frame with its own axes, and points that can be dragged */
var math = {
  C: { ink: '#16264a', blue: '#1750c4', red: '#d6402b', green: '#0b7f54', gold: '#d98c00', plum: '#8a2a8c', axis: '#42557a', sub: '#4b5d80' },
  size: function (h, hp) { return function (w) { return w < 560 ? [460, hp || h] : [760, h]; }; },
  n: function (v, d) { if (!isFinite(v)) return 'not defined'; var q = +Math.abs(v).toFixed(d == null ? 2 : d); return (v < 0 && q ? '−' : '') + q; },
  step: function (r, k) { var p = Math.pow(10, Math.floor(Math.log10(r / k))), m = r / k / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p; },
  /* r = [x0, x1, y0, y1]; o: {xl, yl, fx, fy, sx, sy, noy} */
  frame: function (x, l, t, w, h, r, o) {
    o = o || {}; var c = math.C, X = function (v) { return l + (v - r[0]) / (r[1] - r[0]) * w; }, Y = function (v) { return t + h - (v - r[2]) / (r[3] - r[2]) * h; }, sx = o.sx || math.step(r[1] - r[0], Math.max(4, w / 52)), sy = o.sy || math.step(r[3] - r[2], Math.max(3, h / 46)), v, i, F = o.font || 14, big = Math.max(Math.abs(X(sx) - X(0)), 1);
    x.save(); x.fillStyle = '#fff'; x.fillRect(l, t, w, h); x.beginPath(); x.rect(l, t, w, h); x.clip(); x.lineWidth = 1;
    if (big > 22) { x.strokeStyle = '#edf3fa'; x.beginPath(); for (v = Math.ceil(r[0] / sx * 2) * sx / 2; v <= r[1]; v += sx / 2) { x.moveTo(X(v), t); x.lineTo(X(v), t + h); } for (v = Math.ceil(r[2] / sy * 2) * sy / 2; v <= r[3]; v += sy / 2) { x.moveTo(l, Y(v)); x.lineTo(l + w, Y(v)); } x.stroke(); }
    x.strokeStyle = '#cfdef0'; x.beginPath(); for (v = Math.ceil(r[0] / sx) * sx; v <= r[1] + 1e-9; v += sx) { x.moveTo(X(v), t); x.lineTo(X(v), t + h); } for (v = Math.ceil(r[2] / sy) * sy; v <= r[3] + 1e-9; v += sy) { x.moveTo(l, Y(v)); x.lineTo(l + w, Y(v)); } x.stroke();
    var ax = Math.max(t, Math.min(t + h, Y(0))), ay = Math.max(l, Math.min(l + w, X(0))); x.strokeStyle = c.axis; x.lineWidth = 2; x.beginPath(); x.moveTo(l, ax); x.lineTo(l + w, ax); x.moveTo(ay, t); x.lineTo(ay, t + h); x.stroke();
    x.fillStyle = c.sub; x.font = '600 ' + F + 'px Inter,system-ui,sans-serif'; x.textBaseline = 'alphabetic'; var below = ax + F + 5 < t + h ? ax + F + 4 : ax - 6;
    for (i = Math.ceil(r[0] / sx - 1e-9); i * sx <= r[1] + 1e-9; i++) { v = i * sx; var s = o.fx ? o.fx(v) : math.n(v, 4); if (Math.abs(X(v) - ay) < 4 && ay > l + 4) continue; x.textAlign = X(v) < l + 12 ? 'left' : X(v) > l + w - 12 ? 'right' : 'center'; x.fillText(s, X(v) + (X(v) < l + 12 ? 3 : X(v) > l + w - 12 ? -3 : 0), below); }
    var left = ay - l > 40; x.textAlign = left ? 'right' : 'left'; for (i = Math.ceil(r[2] / sy - 1e-9); i * sy <= r[3] + 1e-9; i++) { v = i * sy; if (Math.abs(Y(v) - ax) < 4 || Y(v) < t + F * 0.6 || Y(v) > t + h - 3) continue; x.fillText(o.fy ? o.fy(v) : math.n(v, 4), ay + (left ? -6 : 6), Y(v) + F * 0.35); }
    x.font = '700 ' + F + 'px Inter,system-ui,sans-serif'; x.fillStyle = c.ink; if (o.xl) { x.textAlign = 'right'; x.fillText(o.xl, l + w - 8, below === ax - 6 ? ax - F - 10 : ax - 8); } if (o.yl) { x.textAlign = ay > l + w - 120 ? 'right' : 'left'; x.fillText(o.yl, ay + (ay > l + w - 120 ? -8 : left ? 8 : 40), t + F + 4); }
    x.restore(); x.strokeStyle = '#b9cce2'; x.lineWidth = 1.5; x.strokeRect(l, t, w, h);
    var P = { X: X, Y: Y, r: r, l: l, t: t, w: w, h: h, F: F, ix: function (q) { return r[0] + (q - l) / w * (r[1] - r[0]); }, iy: function (q) { return r[2] + (t + h - q) / h * (r[3] - r[2]); },
      clip: function (f) { x.save(); x.beginPath(); x.rect(l, t, w, h); x.clip(); f(); x.restore(); },
      curve: function (f, col, lw, dash, a, b) { P.clip(function () { var on = 0, py = 0, n = Math.round(w), u0 = a == null ? r[0] : Math.max(r[0], a), u1 = b == null ? r[1] : Math.min(r[1], b), k; x.strokeStyle = col; x.lineWidth = lw || 3; x.lineJoin = 'round'; x.setLineDash(dash || []); x.beginPath(); for (k = 0; k <= n; k++) { var u = u0 + (u1 - u0) * k / n, q = f(u), z = isFinite(q) ? Math.max(t - 4000, Math.min(t + h + 4000, Y(q))) : NaN; if (isNaN(z) || (on && Math.abs(z - py) > h * 1.5)) { on = 0; if (isNaN(z)) continue; } on ? x.lineTo(X(u), z) : x.moveTo(X(u), z); on = 1; py = z; } x.stroke(); x.setLineDash([]); }); },
      seg: function (a, b, u, v, col, lw, dash) { P.clip(function () { x.strokeStyle = col; x.lineWidth = lw || 2.5; x.setLineDash(dash || []); x.beginPath(); x.moveTo(X(a), Y(b)); x.lineTo(X(u), Y(v)); x.stroke(); x.setLineDash([]); }); },
      dot: function (a, b, col, rad, hand) { if (a < r[0] - 1e-9 || a > r[1] + 1e-9 || b < r[2] - 1e-9 || b > r[3] + 1e-9) return; if (hand) { x.fillStyle = col; x.globalAlpha = 0.18; x.beginPath(); x.arc(X(a), Y(b), (rad || 8) + 9, 0, 7); x.fill(); x.globalAlpha = 1; } x.fillStyle = col; x.strokeStyle = '#fff'; x.lineWidth = 2; x.beginPath(); x.arc(X(a), Y(b), rad || 7, 0, 7); x.fill(); x.stroke(); },
      tag: function (s, a, b, col, dx, dy) { math.tag(x, s, X(a) + (dx || 0), Y(b) + (dy || 0), col, F, [l, t, w, h]); } }; return P; },
  /* a label on a white chip that always stays inside the box */
  tag: function (x, s, px, py, col, F, B) { x.font = '700 ' + F + 'px Inter,system-ui,sans-serif'; var w = x.measureText(s).width + 12, h = F + 9, L = Math.max(B[0] + 3, Math.min(B[0] + B[2] - w - 3, px - w / 2)), T = Math.max(B[1] + 3, Math.min(B[1] + B[3] - h - 3, py - h / 2)); x.fillStyle = 'rgba(255,255,255,.93)'; x.beginPath(); x.roundRect(L, T, w, h, 6); x.fill(); x.fillStyle = col || '#16264a'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(s, L + 6, T + h / 2 + 1); x.textBaseline = 'alphabetic'; },
  /* hits(px, py) returns an object with move(px, py), or nothing */
  drag: function (cv, hits, end) { var on = null, c = cv.c; function start(e) { var p = cv.at(e); return hits(p[0], p[1]); } c.addEventListener('touchstart', function (e) { if (e.touches.length === 1 && start(e.touches[0])) e.preventDefault(); }, { passive: false }); c.addEventListener('pointerdown', function (e) { on = start(e); if (!on) return; try { c.setPointerCapture(e.pointerId); } catch (z) {} if (on.down) on.down(); }); c.addEventListener('pointermove', function (e) { var p = cv.at(e); if (on) { if (on.move) on.move(p[0], p[1]); } else c.style.cursor = e.pointerType === 'mouse' && hits(p[0], p[1]) ? 'grab' : ''; }); ['pointerup', 'pointercancel'].forEach(function (n) { c.addEventListener(n, function () { if (on && end) end(); on = null; }); }); },
  near: function (px, py, X, Y, r) { return Math.hypot(px - X, py - Y) < (r || 26); },
  only: function (ids, all) { all.forEach(function (k) { var e = document.getElementById('c-' + k); if (e) e.closest('label').style.display = ids.indexOf(k) < 0 ? 'none' : ''; }); },
  /* least squares polynomial: points [[x, y]], degree d; returns coefficients from the constant up */
  poly: function (p, d) { var n = d + 1, A = [], i, j, k; if (p.length < n) return null; var mx = p.reduce(function (s, q) { return s + q[0]; }, 0) / p.length; for (i = 0; i < n; i++) { A[i] = []; for (j = 0; j <= n; j++) A[i][j] = p.reduce(function (s, q) { return s + Math.pow(q[0] - mx, i) * (j === n ? q[1] : Math.pow(q[0] - mx, j)); }, 0); } for (i = 0; i < n; i++) { var b = i; for (k = i + 1; k < n; k++) if (Math.abs(A[k][i]) > Math.abs(A[b][i])) b = k; var z = A[i]; A[i] = A[b]; A[b] = z; if (Math.abs(A[i][i]) < 1e-10) return null; for (k = 0; k < n; k++) if (k !== i) { var m = A[k][i] / A[i][i]; for (j = i; j <= n; j++) A[k][j] -= m * A[i][j]; } } var a = A.map(function (r, i) { return r[n] / r[i]; }), o = []; for (i = 0; i < n; i++) o.push(0); a.forEach(function (c, i) { var t = 1; for (k = 0; k <= i; k++) { o[i - k] += c * t * Math.pow(-mx, k); t = t * (i - k) / (k + 1); } }); return o; },
  at: function (c, x) { return c.reduceRight(function (s, k) { return s * x + k; }, 0); }
};
window.LabLearn = { math: math, kit: kit, picker: picker, vlab: vlab, vfe: vfe, canvas: canvas, loop: loop, calm: calm, mark: mark, COURSES: C, level: function () { return V ? V.lv() : C[mine()][1]; } };
})();
