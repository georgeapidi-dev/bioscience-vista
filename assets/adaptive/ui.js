/* EduZella Adaptive Lesson Engine: what the learner sees (1 Jan 2027, specification by EduZella).
   An extra layer on a six-stage lesson. It adds one card to each stage, just before "Save step". It never edits, hides or reorders the lesson's own content.
   Rules are in core.js, subject tools in gel.js (and others), the lesson's own activities in lessons/<id>.js. Any fault removes the layer and leaves the lesson as it was. */
(function () {
  'use strict';
  if (window.EZAdapt) return;
  var C = window.EZCore, D = window.EZLessons && window.SPEC && EZLessons[SPEC.id]; if (!C || !D || !document.getElementById('step6')) return;
  var $ = function (q, r) { return (r || document).querySelector(q); }, $$ = function (q, r) { return [].slice.call((r || document).querySelectorAll(q)); };
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var KEY = 'ezad:' + D.id, NAMES = C.NAMES, MARK = { foundation: '<i class="lm f"></i>', core: '<i class="lm c"></i>', advanced: '<i class="lm a"></i>' };
  var SAY = { foundation: 'Step-by-step help, a worked example and shorter questions', core: 'The standard activity and exam practice', advanced: 'Harder problems that need evidence and judgement' };
  var S, where = 'device', saveT = 0, sb = null, uid = null, view = {}, shown = {};

  /* ---------- saving: this browser first, then the learner's account when it is there ---------- */
  function local() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }
  function keep() { S.at = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { where = 'none'; } clearTimeout(saveT); saveT = setTimeout(push, 1200); stamp(); }
  function push() { if (!sb || !uid) return; where = 'saving'; stamp(); sb.from('adaptive_progress').upsert({ student_id: uid, lesson: D.id, state: S, summary: C.summary(S, D) }, { onConflict: 'student_id,lesson' }).then(function (r) { where = r && r.error ? 'device' : 'account'; stamp(); }, function () { where = 'device'; stamp(); }); }
  function account() { sb = window.BV_LDB || window.BV_DB; if (!sb || window.BV_TEACHER || !window.BV_STUDENT) { sb = null; return; } uid = window.BV_STUDENT.id; where = 'loading'; stamp();
    sb.from('adaptive_progress').select('state').eq('student_id', uid).eq('lesson', D.id).maybeSingle().then(function (r) { if (r.error) { sb = null; where = 'device'; stamp(); return; } var was = JSON.stringify(S.ev.length); if (r.data && C.valid(r.data.state, D)) S = C.merge(S, r.data.state, D); where = 'account'; if (JSON.stringify(S.ev.length) !== was) { view = {}; drawAll(); } keep(); }, function () { sb = null; where = 'device'; stamp(); }); }
  function stamp() { var t = { device: 'Saved on this device', account: 'Saved to your account', saving: 'Saving to your account', loading: 'Loading your progress', none: 'This browser cannot save your progress' }[where]; $$('.ezad-saved').forEach(function (e) { e.textContent = t; }); }

  /* ---------- the teacher's choice and the learner's own choice come before the engine ---------- */
  function btn(l) { return $('.sx-path button[data-path="' + C.STORED[l] + '"]'); }
  function allowed(l) { var b = btn(l); return !b || !(b.disabled || b.hidden || b.getAttribute('aria-disabled') === 'true'); }
  function fit(l) { if (allowed(l)) return l; return ['core', 'foundation', 'advanced'].filter(allowed)[0] || l; }
  function hold(c, to) { if (!allowed(to)) return true; var o = S.own && S.own[c]; if (o && o > 0) { S.own[c]--; return true; } return false; }
  function lev(c) { return fit(C.level(S, c, D)); }
  function line(c, is) { /* the lesson player follows the level of the idea on the screen */ var l = is || lev(c), b = btn(l), d; if (!b || b.getAttribute('aria-checked') === 'true') return; try { d = localStorage.getItem('sx-path-default'); } catch (e) {} b.click(); try { d == null ? localStorage.removeItem('sx-path-default') : localStorage.setItem('sx-path-default', d); } catch (e) {} }

  /* ---------- small parts ---------- */
  function chip(l) { return '<span class="lv ' + l + '">' + MARK[l] + NAMES[l] + '</span>'; }
  function gw(g) { return 44 + g.lanes.length * (g.lanes.length > 3 ? 68 : 92) + (g.tags ? 64 : 0); }
  function side(g, a, b) { return g ? '<div class="ez-sd">' + a + '<div class="ez-col">' + b + '</div></div>' : a + b; }   // the picture stands beside its question on a wide screen, above it on a phone
  function tool(it, st) { return it.gel && window.EZTools && EZTools.gel ? '<div class="ez-tool">' + EZTools.gel.draw(it.gel, st) + '</div>' : ''; }
  function table(t) { return '<div class="ez-tb"><table>' + t.map(function (r) { return '<tr>' + r.map(function (x, i) { return i ? '<td>' + E(typeof x === 'number' && x < 10 ? x.toFixed(1) : x) + '</td>' : '<th scope="row">' + E(x) + '</th>'; }).join('') + '</tr>'; }).join('') + '</table></div>'; }
  function shuffle(it) { /* a fixed order for each question, so the key is never always first */ var n = it.opts.length, k = 0, i; for (i = 0; i < it.id.length; i++) k = (k * 31 + it.id.charCodeAt(i)) % 997; var a = it.opts.map(function (_, j) { return j; }); if (/^\d+$/.test(it.opts[0].t) || /^Yes|^Band|^Suspect|^Man|^Neither/.test(it.opts[0].t)) return a; for (i = n - 1; i > 0; i--) { k = (k * 17 + 7) % 997; var j = k % (i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ---------- one question ---------- */
  function Q(it, kind, host, after) {
    var v = { pick: null, many: [], bins: {}, sure: 0, hint: 0, tries: 0, over: false, t0: Date.now() }, type = it.type || 'one', box = document.createElement('div'); box.className = 'ez-q' ; if (it.gel) box.style.setProperty('--gw', gw(it.gel)); host.appendChild(box);
    var order = it.opts ? shuffle(it) : [], name = 'ez' + it.id + Math.random().toString(36).slice(2, 6);
    function gs() { return type === 'tap' ? { tap: it.tap, picked: v.many, lit: v.over ? lit(it) : null } : type === 'build' ? { build: it.build, heights: it.heights, picked: v.many } : {}; }
    function lit(it) { var o = {}; o[it.tap] = it.ans; return o; }
    function ready() { return type === 'one' ? v.pick != null : type === 'sort' ? Object.keys(v.bins).length === it.opts.length : type === 'build' ? v.many.length === it.need : type === 'many' ? v.many.length === 2 : v.many.length > 0; }
    function right() { if (type === 'one') return !!it.opts[v.pick].ok; if (type === 'many') return v.many.every(function (i) { return it.opts[i].ok; }); if (type === 'sort') return it.opts.every(function (o, i) { return v.bins[i] === o.bin; }); if (type === 'tap') return v.many.length === it.ans.length && v.many.every(function (x) { return it.ans.indexOf(x) >= 0; });
      return it.rule.every(function (r) { return it.gel.lanes[r[0]].b.filter(function (x) { return v.many.indexOf(x) >= 0; }).length === r[1]; }); }
    function draw(focus) {
      var h = '';
      if (type === 'one' || type === 'many') h += '<div class="ez-op" role="' + (type === 'one' ? 'radiogroup' : 'group') + '" aria-label="Answers">' + order.map(function (i) { var o = it.opts[i], on = type === 'one' ? v.pick === i : v.many.indexOf(i) >= 0, c = v.over ? (o.ok ? ' yes' : on ? ' no' : '') : ''; return '<button type="button" role="' + (type === 'one' ? 'radio' : 'checkbox') + '" aria-checked="' + on + '" class="' + c + '" data-zo="' + i + '"' + (v.over ? ' disabled' : '') + '><i></i><span>' + E(o.t) + (v.over && o.ok ? '<small>Correct answer</small>' : v.over && on ? '<small>Your answer</small>' : '') + '</span></button>'; }).join('') + '</div>';
      if (type === 'sort') h += '<div class="ez-sort">' + it.opts.map(function (o, i) { return '<div><span>' + E(o.t) + '</span><div role="radiogroup" aria-label="' + E(o.t) + '">' + it.bins.map(function (b, j) { return '<button type="button" role="radio" aria-checked="' + (v.bins[i] === j) + '" class="' + (v.over ? (o.bin === j ? 'yes' : v.bins[i] === j ? 'no' : '') : '') + '" data-zbin="' + i + ',' + j + '"' + (v.over ? ' disabled' : '') + '>' + E(b) + '</button>'; }).join('') + '</div></div>'; }).join('') + '</div>';
      if (type === 'build' && !v.over) h += '<p class="ez-sm">' + v.many.length + ' of ' + it.need + ' bands added. Tap a height to add or remove a band.</p>';
      if (v.hint && !v.over) h += '<div class="ez-hints">' + it.hints.slice(0, v.hint).map(function (t, i) { return '<div><b>' + ['Think about this', 'A clue', 'A worked example'][i] + '</b><p>' + E(t) + '</p></div>'; }).join('') + '</div>';
      if (!v.over) h += '<div class="ez-sure"><span id="' + name + 's">How sure are you?</span><div role="radiogroup" aria-labelledby="' + name + 's">' + ['Not sure yet', 'Fairly sure', 'Very sure'].map(function (t, i) { return '<button type="button" role="radio" aria-checked="' + (v.sure === i + 1) + '" data-zsure="' + (i + 1) + '">' + t + '</button>'; }).join('') + '</div></div><div class="ez-go"><button type="button" class="ez-b go" data-zcheck' + (ready() ? '' : ' disabled') + '>Check my answer</button>' + (it.hints ? '<button type="button" class="ez-b" data-zhint' + (v.hint > 2 ? ' disabled' : '') + '>' + ['Give me a hint', 'Another hint', 'Show a worked example', 'No more hints'][v.hint] + '</button>' : '<button type="button" class="ez-b" data-zidk>I don’t know yet</button>') + '</div>';
      box.innerHTML = '<p class="ez-qt" tabindex="-1">' + E(it.q) + '</p>' + side(it.gel, tool(it, gs()), h + (v.fb || '')); if (focus) { var f = $(focus, box); f && f.focus({ preventScroll: focus.indexOf('ez-fb') < 0 }); }
    }
    function part(c, t, b) { return b ? '<div class="' + c + '"><b>' + t + '</b><p>' + b + '</p></div>' : ''; }
    function fb(ok, done) {
      var o = type === 'one' && v.pick != null ? it.opts[v.pick] : type === 'many' ? it.opts[v.many.filter(function (i) { return !it.opts[i].ok; })[0]] || {} : {}, m = ok ? null : D.mix[o.m || it.m], got = ok ? it.good : o.got || it.got || '', why = ok ? '' : o.why || it.why || '', note = C.sureNote(v.sure, ok);
      if (!ok && type === 'tap' && !why) { var miss = it.ans.filter(function (x) { return v.many.indexOf(x) < 0; }).length, extra = v.many.length - (it.ans.length - miss); why = extra ? 'One of the bands you chose has no band at the same height in the other lane.' : 'There is one more band that lines up.'; }
      if (v.pick == null && type === 'one') { got = 'You were honest about what you do not know yet. That helps us choose the next activity.'; why = ''; }
      var nx = ok && note === 'again' ? 'You were right, even though you were not sure. Trust your method on the next one.' : ok ? (kind === 'start' ? 'Go on to the next check question.' : 'Go on. Your next activity uses this idea.') : kind === 'start' ? 'You will work on this in Step ' + D.ideas[it.c].step + ', with help if you need it.' : done ? 'Next comes a new question on the same idea, so you can use this.' : 'Change your answer and check it again.';
      return '<div class="ez-fb ' + (ok ? 'ok' : 'try') + '" role="status" tabindex="-1"><h4>' + (ok ? 'Yes, that is right' : v.pick == null && type === 'one' ? 'Good to know' : note === 'recheck' ? 'You felt very sure, so this one is worth a careful look' : 'Not quite yet') + '</h4>' + part('g', ok ? 'What you did well' : 'What you got right', E(got)) + part('w', 'What to look at again', E(why)) + part('f', 'How to fix it', m ? E(m.fix) + ' <button type="button" class="ez-l" data-zback="' + m.back.s + '">See ' + E(m.back.t) + '</button>' : '') + part('n', 'What to do next', E(nx)) + (done ? '<div class="ez-go"><button type="button" class="ez-b go" data-znext>Continue</button></div>' : '') + '</div>';
    }
    function check() {
      var ok = v.pick == null && type === 'one' ? false : right(), fast = Date.now() - v.t0 < 2500, o = type === 'one' && v.pick != null ? it.opts[v.pick] : {}; v.tries++;
      var done = ok || type === 'one' || v.tries >= 3, mv = []; if (ok || v.tries === 1) mv = C.add(S, D, { c: it.c, s: ok ? 1 : type === 'sort' ? .3 : 0, k: kind, h: Math.min(3, v.hint), a: v.tries, m: ok ? null : o.m || it.m, f: fast && !ok, n: it.id }, hold);
      if (v.sure) S.sure[it.id] = v.sure; (v.moves = (v.moves || []).concat(mv)); v.over = done; if (done) (S.done.a = S.done.a || {})[it.id] = ok ? 1 : 2; v.fb = fb(ok, done); keep(); draw('.ez-fb'); v.ok = ok;
    }
    box.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-zo],[data-zbin],[data-zsure],[data-zcheck],[data-zhint],[data-zidk],[data-znext],[data-zband]'); if (!b || !box.contains(b)) return; var d = b.dataset, i;
      if (d.zo != null) { i = +d.zo; if (type === 'one') v.pick = i; else { var a = v.many.indexOf(i); a >= 0 ? v.many.splice(a, 1) : v.many.push(i); if (v.many.length > 2) v.many.shift(); } v.fb = ''; draw('[data-zo="' + i + '"]'); }
      else if (d.zband != null) { if (v.over) return; i = +d.zband; var k = v.many.indexOf(i); k >= 0 ? v.many.splice(k, 1) : v.many.push(i); if (type === 'build' && v.many.length > it.need) v.many.shift(); v.fb = ''; draw('[data-zband="' + i + '"]'); }
      else if (d.zbin) { i = d.zbin.split(','); v.bins[i[0]] = +i[1]; v.fb = ''; draw('[data-zbin="' + d.zbin + '"]'); }
      else if (d.zsure) { v.sure = +d.zsure; draw('[data-zsure="' + d.zsure + '"]'); }
      else if ('zhint' in d) { v.hint++; draw(v.hint > 2 ? '[data-zcheck]' : '[data-zhint]'); } else if ('zidk' in d) { v.pick = null; check(); } else if ('zcheck' in d) check();
      else if ('znext' in d) { after(v.ok, v.moves, v); }
    });
    box.addEventListener('keydown', function (ev) { var g = ev.target.closest('[data-zband]'); if (g && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); g.dispatchEvent(new MouseEvent('click', { bubbles: true })); return; } var r = ev.target.closest('[role=radio]'); if (r && /^Arrow/.test(ev.key)) { ev.preventDefault(); var L = $$('[role=radio]', r.parentNode), j = (L.indexOf(r) + (/Down|Right/.test(ev.key) ? 1 : L.length - 1)) % L.length; L[j].click(); } });
    draw(); return { it: it, el: box, v: v };
  }

  /* ---------- a guided example: the learner moves it, step by step ---------- */
  function guide(g, host) {
    var i = -1, box = document.createElement('div'); box.className = 'ez-guide'; box.style.setProperty('--gw', gw(g.gel)); host.appendChild(box); var hs = g.heights || g.walk.map(function (w) { return w[0]; }), lit = {}, dim = {};
    function draw(f) {
      var t = i < 0 ? 'Press Next height to start.' : '', st = { ruler: i >= 0 && i < hs.length ? hs[i] : null, lit: lit, dim: dim };
      if (i >= 0 && i < hs.length) { if (g.walk) { lit[0] = [hs[i]]; t = g.walk[i][1]; } else { var a = g.gel.lanes[g.pair[0]].b.indexOf(hs[i]) >= 0, b = g.gel.lanes[g.pair[1]].b.indexOf(hs[i]) >= 0, to = a && b ? lit : dim; if (a) (to[g.pair[0]] = to[g.pair[0]] || []).push(hs[i]); if (b) (to[g.pair[1]] = to[g.pair[1]] || []).push(hs[i]); t = a && b ? g.say.both : g.say.one; } st.lit = lit; st.dim = dim; }
      if (i >= hs.length) { t = g.end; if (g.walk) st.lit = {}; }
      box.innerHTML = side(g.gel, '<div class="ez-tool">' + EZTools.gel.draw(g.gel, st) + '</div>', '<div class="ez-say" role="status"><b>' + (i < 0 ? 'Worked example' : i < hs.length ? 'Height ' + (i + 1) + ' of ' + hs.length : 'What this shows') + '</b><p>' + E(t) + '</p></div><div class="ez-go"><button type="button" class="ez-b' + (i < hs.length ? ' go' : '') + '" data-zg>' + (i < 0 ? 'Next height' : i < hs.length - 1 ? 'Next height' : i < hs.length ? 'What does this show?' : 'Watch it again') + '</button></div>'); if (f) $('[data-zg]', box).focus({ preventScroll: true });
    }
    box.addEventListener('click', function (ev) { if (!ev.target.closest('[data-zg]')) return; ev.stopPropagation(); if (i >= hs.length) { i = -1; lit = {}; dim = {}; } else i++; draw(1); }); draw();
  }

  /* ---------- the start check ---------- */
  function startCard(host) {
    var n = S.done.start || 0, L = D.start;
    if (n === 'skip') { host.innerHTML = head('Start check', '') + '<p>You went straight to the lesson. The activities still adapt to your answers.</p><div class="ez-go"><button type="button" class="ez-b" data-zst="0">Do the start check now</button></div>' + foot(); return; }
    if (n >= L.length) { var ids = []; L.forEach(function (x) { if (ids.indexOf(x.c) < 0) ids.push(x.c); });
      host.innerHTML = head('Your starting point', 'This sets your first activities. It is not a mark, and it changes as you learn.') + '<ul class="ez-map">' + ids.map(function (c) { var x = C.status(S, c), r = C.estimate(S, c), ok = r.last; return '<li><span>' + E(D.ideas[c].t) + '</span>' + chip(lev(c)) + '<small>' + (ok ? 'You have a good start here' : C.level(S, c, D) === 'foundation' ? 'We will build this step by step' : 'We will check this again in the lesson') + '</small></li>'; }).join('') + '</ul><p class="ez-sm">Everyone does the whole lesson and meets the same three aims. Only the help and the challenge change.</p>' + foot(); return; }
    host.innerHTML = head('Start check', n ? '' : 'Six quick questions, about ' + D.minutes + ' minutes. They are not marked. They help us choose your first activities.') + dots(n, L.length); var b = document.createElement('div'); host.appendChild(b);
    Q(L[n], 'start', b, function () { S.done.start = n + 1; keep(); startCard(host); top(host); drawStages(); if (S.done.start >= L.length) line(D.stages[1].c); });
    host.insertAdjacentHTML('beforeend', (n ? '' : '<p class="ez-sm"><button type="button" class="ez-l" data-zskip>Go straight to the lesson</button></p>') + foot());
  }
  function dots(n, m) { var h = ''; for (var i = 0; i < m; i++) h += '<i class="' + (i < n ? 'd' : i === n ? 'n' : '') + '"></i>'; return '<div class="ez-dots" role="img" aria-label="Question ' + (n + 1) + ' of ' + m + '">' + h + '</div>'; }
  function head(t, s, extra) { return '<h3>' + E(t) + '</h3><div class="ez-hd"><div><b class="ez-ti">' + E(t) + '</b>' + (s ? '<p>' + E(s) + '</p>' : '') + '</div>' + (extra || '') + '</div>'; }
  function foot() { return '<div class="ez-ft"><span>New activity, added to the lesson</span><span class="ezad-saved"></span></div>'; }
  function top(h) { stamp(); var r = h.getBoundingClientRect(); if (r.top < 0 || r.top > innerHeight * .6) try { h.scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (e) {} var f = $('.ez-qt,.ez-ti', h); if (f) { f.tabIndex = -1; f.focus({ preventScroll: true }); } }

  /* ---------- the card of one stage ---------- */
  function stageCard(n, host) {
    var P = D.stages[n], v = view[n] = view[n] || {}, l = v.level = v.level || lev(P.c), A = P[l] || P.core, did = S.done['q'] = S.done['q'] || {};
    var left = A.items.filter(function (x) { return !did[x.id]; }), pool = (D.again[P.c] || []).concat(P.also ? D.again[P.also] : []).filter(function (x) { return !did[x.id]; });
    var opts = C.ORDER.filter(function (x) { return x !== l && allowed(x); });
    host.innerHTML = head(A.t, A.guide && left[0] !== A.items[0] ? '' : A.say, '<div class="ez-lvb">' + chip(l) + (opts.length ? '<details><summary>Change</summary><div>' + opts.map(function (x) { return '<button type="button" data-zlv="' + x + '">' + MARK[x] + '<span><b>' + NAMES[x] + '</b>' + SAY[x] + '</span></button>'; }).join('') + '</div></details>' : '') + '</div>');
    if (v.move) { host.insertAdjacentHTML('beforeend', '<div class="ez-mv" role="status"><b>' + (v.move.to === 'foundation' ? 'Next, we take it step by step' : v.move.to === 'advanced' ? 'You are ready for a harder problem' : v.move.from === 'foundation' ? 'You are ready for the standard activity' : 'Back to the standard activity') + '</b><p>' + E(v.move.why) + '</p></div>'); }
    var b = document.createElement('div'); host.appendChild(b); var it = v.extra || left[0];
    if (it) {
      if (!v.extra && it === A.items[0]) { if (A.guide) guide(A.guide, b); if (A.chain) b.insertAdjacentHTML('beforeend', '<ol class="ez-chain">' + A.chain.map(function (x) { return '<li>' + E(x) + '</li>'; }).join('') + '</ol>'); }
      if (!v.extra && A.table) b.insertAdjacentHTML('beforeend', table(A.table));
      Q(it, v.extra ? 'again' : l === 'foundation' ? 'check' : 'task', b, function (ok, mv) {
        did[it.id] = ok ? 1 : 2; v.extra = null; v.move = null; var my = (mv || []).filter(function (m) { return m.c === P.c; }).pop();
        var now = lev(P.c), up = C.ORDER.indexOf(now) > C.ORDER.indexOf(l), rest = A.items.some(function (x) { return !did[x.id]; });
        /* harder work waits until this activity is finished, unless almost every answer so far was right; one step up in each stage, then it is the learner's choice */
        if (now !== l && up && (rest && !(C.strong(S) && l === 'core') || v.up)) now = l;
        if (now !== l) { v.level = now; v.move = my && fit(my.to) === now ? my : S.log.filter(function (m) { return m.c === P.c && fit(m.to) === now; }).pop(); if (up) v.up = 1; if (!v.move) v.move = { from: l, to: now, why: '' }; }
        else if (!ok) { var f = pool.filter(function (x) { return x.c === it.c && x.id !== it.id; })[0]; if (f) v.extra = f; }
        if (!v.extra && !((P[v.level] || P.core).items.some(function (x) { return !did[x.id]; }))) { S.done['x:' + P.c] = v.level === 'advanced' ? 1 : S.done['x:' + P.c]; }
        keep(); stageCard(n, host); line(P.c, v.level); top(host); drawStages(n); drawMap();
      });
    } else {
      var x = C.status(S, P.c), best = C.ORDER.indexOf(C.level(S, P.c, D)), up = l === 'foundation' ? 'core' : l === 'core' && (x.id === 'secure' || best > 1) ? 'advanced' : null; if (up && !(allowed(up) && P[up].items.some(function (y) { return !did[y.id]; }))) up = null;
      b.innerHTML = '<div class="ez-done"><p><b>' + (x.id === 'secure' ? 'This idea is secure.' : x.id === 'near' ? 'This idea is nearly there.' : 'We will come back to this idea in Step 6.') + '</b> ' + (x.id === 'next' ? 'Look at ' + E((D.mix[Object.keys(C.open(S, P.c)).pop()] || { back: { t: 'the key points in this step' } }).back.t) + ' once more, then go on.' : 'Go on with the questions and save this step.') + '</p><div class="ez-go">' + (up ? '<button type="button" class="ez-b go" data-zlv="' + up + '">Try the ' + NAMES[up] + ' activity</button>' : '') + '<button type="button" class="ez-b" data-zmap>See my progress</button></div></div>';
    }
    host.insertAdjacentHTML('beforeend', foot()); stamp();
  }
  /* step-by-step help comes before the lesson's own questions; exam practice and harder problems come after them. The card moves, the lesson never does */
  function place(n) { var h = $('#ezad-' + n), P = D.stages[n], q = S.done.q || {}, sec = h && h.parentNode; if (!h || C.ORDER.some(function (l) { return P[l].items.some(function (x) { return q[x.id]; }); })) return; var T = $$('#step' + n + '>.card.task:not(.savecard)'), to = lev(P.c) === 'foundation' ? T[P.at || 0] : $('#step' + n + '>.savecard'); if (to && to.parentNode === sec && h.nextElementSibling !== to) sec.insertBefore(h, to); }
  function drawStages(but) { [1, 2, 3, 4, 5].forEach(function (n) { if (n === but) return; var h = $('#ezad-' + n); if (!h) return; var v = view[n]; if (v && (v.move || v.extra)) return; var busy = h.contains(document.activeElement) && document.activeElement !== document.body; if (busy) return; view[n] = {}; place(n); stageCard(n, h); }); }

  /* ---------- the learner's progress map ---------- */
  function ring(p, t) { var r = 46, c = 2 * Math.PI * r; return '<svg class="ez-ring" viewBox="0 0 120 120" role="img" aria-label="' + E(t) + '"><circle cx="60" cy="60" r="' + r + '"/><circle class="v" cx="60" cy="60" r="' + r + '" stroke-dasharray="' + (c * p / 100).toFixed(1) + ' ' + c.toFixed(1) + '" transform="rotate(-90 60 60)"/><text x="60" y="68" text-anchor="middle">' + p + '%</text></svg>'; }
  function marks() { var o = { got: 0, max: 0, steps: 0 }; try { var m = JSON.parse(localStorage.getItem(D.id + ':marks')) || {}, s = JSON.parse(localStorage.getItem(D.id + ':saved')) || {}; Object.keys(m).forEach(function (k) { o.got += m[k].score; o.max += m[k].max; }); o.steps = Object.keys(s).length; } catch (e) {} return o; }
  function mapHtml() {
    var m = marks(), acts = [1, 2, 3, 4, 5].filter(function (n) { var P = D.stages[n], q = S.done.q || {}; return C.ORDER.some(function (l) { return P[l].items.some(function (x) { return q[x.id]; }); }); }).length, p = Math.round(100 * (m.steps + acts + (S.done.start ? 1 : 0)) / 12);
    var good = Object.keys(D.ideas).filter(function (c) { return C.status(S, c).id === 'secure'; }), nx = C.next(S, D).slice(0, 2), any = S.ev.length;
    var h = '<div class="ez-top">' + ring(Math.min(100, p), 'Lesson progress ' + p + ' per cent') + '<div><b class="ez-big">Lesson progress</b><p>' + m.steps + ' of 6 steps saved, ' + acts + ' of 5 activities started.</p><p>' + (m.max ? 'Your marked answers: <b>' + m.got + ' of ' + m.max + '</b> so far.' : 'Save a step to see your marks here.') + '</p></div></div>';
    h += '<div class="ez-obj">' + D.objectives.map(function (t, o) { var x = C.objective(S, D, o); return '<section><div class="ez-oh"><b>' + E(t) + '</b><span class="st ' + x.id + '">' + x.t + '</span></div><div class="ez-bar" role="img" aria-label="' + x.p + ' per cent"><i style="width:' + x.p + '%"></i></div><ul>' + x.ideas.map(function (c) { var y = C.status(S, c); return '<li class="' + y.id + '"><i></i>' + E(D.ideas[c].t) + '<small>' + y.t + '</small></li>'; }).join('') + '</ul></section>'; }).join('') + '</div>';
    h += '<div class="ez-two"><section><h4>What you do well</h4><p>' + (good.length ? good.map(function (c) { return E(D.ideas[c].t); }).join('<br>') : any ? 'You have made a start. One more correct answer on your own makes an idea secure.' : 'Do the start check or one activity to see this.') + '</p></section><section><h4>Next for you</h4>' + (nx.length ? '<ul class="ez-nx">' + nx.map(function (x) { var mx = x.m && D.mix[x.m], I = D.ideas[x.c]; return '<li><b>' + E(I.t) + '</b><p>' + E(x.why) + (mx ? ' ' + E(mx.fix) : '') + '</p><div class="ez-go"><button type="button" class="ez-b go" data-ztry="' + x.c + '">' + (x.kind === 'stretch' ? 'Try a harder problem' : 'Try a new question') + '</button><button type="button" class="ez-b" data-zback="' + (mx ? mx.back.s : I.step) + '">Revise Step ' + (mx ? mx.back.s : I.step) + '</button></div></li>'; }).join('') + '</ul>' : '<p>Every idea is secure. Come back in a few days and check that you still know it.</p>') + '</section></div>';
    return h;
  }
  function classView() { var h = $('#ezad-6'), db = window.BV_LDB || window.BV_DB; if (!h || !db || !window.EZTeach) return; view.q6 = 1; h.innerHTML = '<h3>Your class</h3><div></div>'; EZTeach.open(h.lastChild, D, db); }
  function drawMap() { var h = $('#ezad-6'); if (!h || view.q6) return; h.innerHTML = head('Your progress map', 'What your answers show so far. It changes each time you answer.') + mapHtml() + foot(); stamp(); }
  function tryIdea(c) {
    var h = $('#ezad-6'), q = S.done.q = S.done.q || {}, l = C.level(S, c, D), n = Object.keys(D.stages).filter(function (k) { return D.stages[k].c === c || D.stages[k].also === c; })[0], P = D.stages[n], pool = (D.again[c] || []).concat(P && C.status(S, c).id === 'secure' && allowed('advanced') ? P.advanced.items : [], P && P[l] ? P[l].items : [], P ? P.core.items : []).filter(function (x) { return x.c === c; });
    if (C.status(S, c).id === 'secure' && P && allowed('advanced')) pool = P.advanced.items.filter(function (x) { return x.c === c; }).concat(pool);
    var it = pool.filter(function (x) { return !q[x.id]; })[0] || pool.sort(function (a, b) { return (q[a.id] || 0) < (q[b.id] || 0) ? 1 : -1; })[0]; if (!it) return; view.q6 = 1;
    h.innerHTML = head(D.ideas[c].t, 'A new question on this idea.'); var b = document.createElement('div'); h.appendChild(b); Q(it, 'again', b, function (ok) { q[it.id] = ok ? 1 : 2; if (/-x\d/.test(it.id)) S.done['x:' + c] = 1; view.q6 = 0; keep(); drawMap(); drawStages(); top(h); }); h.insertAdjacentHTML('beforeend', foot()); top(h);
  }

  /* ---------- the lesson's own marked answers are evidence too ---------- */
  function lessonMarks() {
    var m; try { m = JSON.parse(localStorage.getItem(D.id + ':marks')) || {}; } catch (e) { return; } var got = S.done.l = S.done.l || {}, n = 0;
    Object.keys(m).forEach(function (k) { var L = Array.isArray(m[k].items) ? m[k].items : Array.isArray(m[k].out) ? m[k].out : Array.isArray(m[k].details) ? m[k].details : []; L.forEach(function (x) { var r = D.lesson[x.q]; if (!r || r.hold || got[x.q]) return; got[x.q] = 1; n++; C.add(S, D, { c: r.c, s: x.max ? x.got / x.max : 0, k: r.w ? 'written' : 'lesson', n: 'L' + x.q }, hold); }); });
    if (n) { keep(); drawStages(); } drawMap();
  }

  /* ---------- build, and take away again if anything is wrong ---------- */
  function goStep(n) { var w = window.EZStudio; if (w && document.body.classList.contains('st-on')) { var L = w.build(n), i = L.findIndex(function (x) { return x.k === 'learn'; }); w.show(n, Math.max(0, i)); } else { var t = $('#step' + n + ' .card.notes') || $('#step' + n); t && t.scrollIntoView({ block: 'start', behavior: 'smooth' }); } }
  function put(id, step, before) { var s = document.createElement('section'); s.className = 'ezad'; s.id = id; s.setAttribute('aria-label', 'Adaptive activity'); var sec = $('#step' + step); before && before.parentNode === sec ? sec.insertBefore(s, before) : sec.appendChild(s); return s; }
  /* a question that was answered, and then the page was closed before Continue, is not asked again */
  function resume() { var a = S.done.a || {}, q = S.done.q = S.done.q || {}, L = D.start; if (typeof (S.done.start || 0) === 'number') while ((S.done.start || 0) < L.length && a[L[S.done.start || 0].id]) S.done.start = (S.done.start || 0) + 1; Object.keys(a).forEach(function (k) { if (!q[k] && !L.some(function (x) { return x.id === k; })) q[k] = a[k]; }); }
  function drawAll() { resume(); startCard($('#ezad-0')); [1, 2, 3, 4, 5].forEach(function (n) { place(n); stageCard(n, $('#ezad-' + n)); }); view.q6 = 0; drawMap(); stamp(); }
  function off() { $$('.ezad').forEach(function (e) { e.remove(); }); document.body.classList.remove('ez-pro'); API.on = false; }
  function use(s) { S = C.valid(s, D) ? JSON.parse(JSON.stringify(s)) : C.blank(D); S.own = S.own || {}; view = {}; keep(); drawAll(); line(D.stages[1].c); }
  var API = window.EZAdapt = { on: true, use: use, state: function () { return S; }, off: off, redraw: drawAll, data: D, level: lev, lessonMarks: lessonMarks };
  try {
    S = local(); if (!C.valid(S, D)) S = C.blank(D); S.own = S.own || {};
    /* a save card whose opening tag was typed wrongly shows its code as words on the page: only those exact letters go, and the card is a card again, as in the other steps */
    $$('section.step').forEach(function (s) {
      var b = $('button[data-step]', s), r = b && b.parentNode; if (!r || r.parentNode !== s) return;
      [].slice.call(s.childNodes).forEach(function (t) {
        if (t.nodeType !== 3 || t.nodeValue.trim() !== 'class="card task savecard">' || r.parentNode !== s) return;
        var c = document.createElement('div'), f = $('#fb' + b.dataset.step); c.className = 'card task savecard'; s.insertBefore(c, r); c.appendChild(r); if (f && f.parentNode === s) c.appendChild(f); t.nodeValue = '\n';
      });
    });
    var s1 = $('#step1'), h1 = $('.stephead', s1); put('ezad-0', 1, h1 ? h1.nextElementSibling : s1.firstElementChild);
    [1, 2, 3, 4, 5, 6].forEach(function (n) { put('ezad-' + n, n, $('#step' + n + '>.savecard') || ($('#step' + n + ' button[data-step]') || {}).parentNode); });
    document.body.classList.add('ez-pro'); drawAll();
    document.addEventListener('click', function (ev) {
      var b = ev.target.closest && ev.target.closest('.ezad [data-zback],.ezad [data-zlv],.ezad [data-zmap],.ezad [data-ztry],.ezad [data-zskip],.ezad [data-zst]'); if (!b) { if (ev.target.closest && ev.target.closest('button[data-step]')) [900, 2500].forEach(function (t) { setTimeout(lessonMarks, t); }); return; } var d = b.dataset, h = b.closest('.ezad'), n = +h.id.slice(5);
      if (d.zback) goStep(+d.zback); else if (d.zlv) { var c = D.stages[n].c; C.choose(S, c, d.zlv, 'learner', D); S.own[c] = 2; view[n] = { level: d.zlv }; keep(); stageCard(n, h); line(c); top(h); } else if ('zmap' in d) { var w = window.EZStudio; if (w && document.body.classList.contains('st-on')) { var L = w.build(6), i = L.findIndex(function (x) { return x.nodes[0].id === 'ezad-6'; }); w.show(6, Math.max(0, i)); } else $('#ezad-6').scrollIntoView({ behavior: 'smooth' }); }
      else if (d.ztry) tryIdea(d.ztry); else if ('zskip' in d) { S.done.start = 'skip'; keep(); startCard(h); } else if (d.zst === '0') { S.done.start = 0; D.start.forEach(function (x) { if (S.done.a) delete S.done.a[x.id]; }); keep(); startCard(h); }
    });
    window.BV_TEACHER ? classView() : document.addEventListener('bv-teacher', classView);
    window.BV_STUDENT ? account() : document.addEventListener('bv-signed-in', account); addEventListener('pagehide', function () { if (saveT) { clearTimeout(saveT); push(); } });
    /* on entering a stage, the lesson player takes the level of that stage's idea */
    var at = 0, enter = function () { var w = window.EZStudio, b = $('.sx-st[aria-current=step]'), n = w && document.body.classList.contains('st-on') ? w.state.n : b ? +b.getAttribute('data-n') : 1; if (n === at || !API.on) return; at = n; if (D.stages[n] && D.stages[n].c) line(D.stages[n].c, (view[n] || {}).level); };
    document.addEventListener('click', function () { setTimeout(enter, 60); }); document.addEventListener('keyup', function () { setTimeout(enter, 60); });
    lessonMarks(); enter();
  } catch (e) { off(); setTimeout(function () { throw e; }); }
})();
