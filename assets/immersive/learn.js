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
  L.save = function () { put(K, D); L.on.forEach(function (f) { f(); }); };
  L.lv = function () { return (C[D.course] || ['', 'I'])[1]; };
  L.items = function (list) { var v = L.lv(), r = (list || []).filter(function (q) { return (q.lv || 'LIA').indexOf(v) >= 0; }); return r.length ? r : list || []; };
  var seen = Date.now(); ['pointerdown', 'keydown', 'input', 'scroll'].forEach(function (e) { addEventListener(e, function () { seen = Date.now(); }, { passive: true, capture: true }); });
  setInterval(function () { if (document.hidden || Date.now() - seen > 60000) return; D.secs++; if (D.secs % 10 === 0) put(K, D); if (L.tick) L.tick(); }, 1000);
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
  if (q.num) { var t = s.replace(/−/g, '-').replace(/,(?=\d{3})/g, '').replace(/(\d),(\d)/g, '$1.$2').split(/[=≈]/).pop().replace(/\s*[×x*]\s*10\s*\^?\s*([-−⁻]?[\d⁰¹²³⁴-⁹]+)/, function (_, e) { return 'e' + e.replace(/⁻/g, '-').replace(/[⁰¹²³⁴-⁹]/g, function (c) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c); }); }).match(/-?\d*\.?\d+(e-?\d+)?/i), v = typeof q.num.v === 'function' ? q.num.v() : q.num.v; return { got: t && Math.abs(+t[0] - v) <= Math.abs(v) * (q.num.tol == null ? 0.02 : q.num.tol) + (q.num.abs || 0) + 1e-12 ? q.m : 0 }; }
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
  g.onclick = function () { go(St[D.step].sec); }; k.onclick = function () { D.step = D.step >= St.length ? 0 : D.step + 1; L.save(); draw(); };
  clearInterval(L.ct); L.ct = setInterval(function () { if (!b.isConnected) return; var s = St[D.step], ok = false; try { ok = s && s.test && s.test(L.ctx()); } catch (e) {} if (ok === true) { D.step++; L.save(); draw(); } }, 700); draw(); return b;
}
/* what goes into the record and the report */
function rep(L) { var o = [], add = function (list, D, n) { (list || []).forEach(function (q, i) { q.id = q.id || (n === 'Challenge' ? 'c' : 'x') + i; var s = D[q.id]; if (s) o.push(['lx_' + q.id, n + ': ' + String(q.task || q.q).replace(/<[^>]+>/g, ''), q.m, s.got >= q.m ? ['Correct'] : [], s.got >= q.m || !q.ans ? [] : [String(q.ans).replace(/<[^>]+>/g, '')], s.a, s.got]); }); }; add(L.learn.challenge, L.D.ch, 'Challenge'); add(L.learn.exam, L.D.ex, 'Examination question'); return o; }
function data(L) { return { course: C[L.D.course] ? C[L.D.course][0] : '', topics: topics(L).map(function (t) { return t.join(' '); }), mode: L.D.mode === 'guided' ? 'Guided' : 'Independent', minutes: Math.round(L.D.secs / 60), steps: L.D.step || 0 }; }
function html(L) { var d = data(L), R = rep(L); return '<h2>Course and syllabus</h2><p>' + E(d.course) + ': ' + E(d.topics.join('; ')) + '</p><p>' + d.mode + ' mode. Working time: ' + time(L.D.secs) + '.</p>' + (R.length ? '<h2>Challenges and examination questions</h2>' + R.map(function (r) { return '<p><b>' + E(r[1]) + '</b><br>' + E(r[5]) + '<br>Mark: ' + r[6] + ' of ' + r[2] + '</p>'; }).join('') : ''); }

/* ---- the 2D laboratories ---- */
function vlab(host, spec, H) {
  css(); var L = new State(spec.id, spec.learn), $ = function (q) { return host.querySelector(q); }, vl = $('.vl'), tabs = $('.vl-tabs'); L.ctx = function () { return { trials: H.S.trials, vals: H.api.vals(), api: H.api, lab: H.api.lab || {} }; };
  vl.classList.add('sk-' + spec.learn.subject);
  var top = el('div', 'lx'); tabs.parentNode.insertBefore(top, tabs); var co = el('div', 'lx'); tabs.parentNode.insertBefore(co, tabs.nextSibling);
  var bg = el('div', 'lx'), sb = $('[data-sec=bg]'); sb.insertBefore(bg, sb.firstChild); var ap = el('div', 'lx'); $('[data-sec=ev]').insertBefore(ap, $('[data-sec=ev]').firstChild);
  var mt = tabs.querySelector('[data-s=model]'); [['lc', '7 Challenge'], ['lq', '8 Exam questions']].forEach(function (t) { var b = el('button', null, t[1]); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', 'false'); b.setAttribute('data-s', t[0]); b.onclick = function () { H.show(t[0]); }; tabs.insertBefore(b, mt); var s = el('section', 'vl-sec', '<div class="lx"></div>'); s.setAttribute('data-sec', t[0]); vl.appendChild(s); });
  var own = el('div', 'lx-box'); own.innerHTML = '<h3>Plan it yourself</h3><p>Write what you will change, what you will measure, what you will keep the same, and how many readings you will take.</p><textarea rows="5" id="lx-own" aria-label="My own plan"></textarea>'; var ow = el('div', 'lx'); ow.appendChild(own); $('[data-sec=plan]').insertBefore(ow, $('[data-sec=plan]').firstChild); var ta = own.querySelector('textarea'); ta.value = L.D.own || ''; ta.onchange = function () { L.D.own = ta.value; L.save(); };
  function draw() { top.innerHTML = ''; top.appendChild(topBar(L)); co.innerHTML = ''; var g = L.D.mode === 'guided'; if (g) co.appendChild(coach(L, function (s) { H.show(s); $('[data-sec=' + s + ']').scrollIntoView({ block: 'start', behavior: 'auto' }); })); bg.innerHTML = ''; bg.appendChild(topicBox(L)); bg.appendChild(knowBox(L)); ap.innerHTML = ''; ap.appendChild(applyBox(L)); ow.hidden = g; vl.classList.toggle('lx-free', !g); [['lc', 'ch'], ['lq', 'ex']].forEach(function (t) { var b = $('[data-sec=' + t[0] + '] .lx'); b.innerHTML = ''; b.appendChild(setBox(L, t[1])); }); if (H.api.onCourse) H.api.onCourse(L.lv()); }
  L.draws = [draw]; draw(); L.on.push(H.keep);
  return { rep: function () { return rep(L); }, data: function () { return Object.assign(data(L), { plan: L.D.own || '' }); }, html: function () { return html(L) + (L.D.own ? '<h2>My own plan</h2><p>' + E(L.D.own) + '</p>' : ''); }, level: function () { return L.lv(); }, state: L };
}
/* ---- the 3D places: VFE calls this after each step is drawn ---- */
var V = null;
function vfe(k) {
  var cur = VFE.cur, w = cur && cur.w, b = document.getElementById('pbody'); if (!w || !w.learn) return; css(); if (!V || V.id !== cur.id) { V = new State(cur.id, w.learn); V.draws = [function () { VFE.rerender(); }]; V.on.push(function () { cur.st.lx = Object.assign(data(V), { rep: rep(V), D: V.D }); if (VFE.changed) VFE.changed(cur); }); }
  var B = cur.st.lx && cur.st.lx.D; if (B && V.D !== B && !Object.keys(V.D.ch).length && !Object.keys(V.D.ex).length && (Object.keys(B.ch || {}).length || Object.keys(B.ex || {}).length)) { Object.assign(V.D, B); V.save(); }   // work done on another device
  cur.st.lx = Object.assign(data(V), { rep: rep(V), D: V.D });   // the course and its topics go into every record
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
window.LabLearn = { picker: picker, vlab: vlab, vfe: vfe, canvas: canvas, loop: loop, calm: calm, mark: mark, COURSES: C, level: function () { return V ? V.lv() : C[mine()][1]; } };
})();
