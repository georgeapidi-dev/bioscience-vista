/* EduZella Student Mastery Dashboard · by George Apidi (27 Dec 2026)
   "Student Mastery Dashboard: Progress · Skills · Achievements · Recommendations." One page, drawn from the marks that are already saved.
   BVMastery.render(el, raw): raw = { name, items, topics, lessons, progress, badges, certs, weeks, crit }; the rows as the database gives them.
   raw.who = 'teacher' or 'parent': the same page about a student, read only (words about the student, no student buttons); raw.start = the subject to open first.
   Nothing is stored and nothing is guessed: a topic has a level only after 3 marked answers, as in progress_passport. */
(function () {
  'use strict';
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
  var pl = function (n, a, b) { return n + ' ' + (n === 1 ? a : b || a + 's'); }, SEC = 70, MID = 50, MINQ = 3;
  function subOf(s) { return /Kiswahili|French|German/.test(s) ? 'lang' : /English/.test(s) ? 'eng' : /Social|Digital/.test(s) ? 'soc' : /Math/.test(s) ? 'math' : /Chem/.test(s) ? 'chem' : /Phys/.test(s) ? 'phys' : /Comput/.test(s) ? 'cs' : /Environmental|ESS/.test(s) ? 'ess' : 'bio'; }
  /* skills: whole words only. The older rule looks for "ratio" anywhere, so "respiration" and "celebrations" counted as calculation. */
  var CALC = /\b(calculat\w*|percentages?|magnification|the mean|ratios?)\b/i, PRAC = /\b(variables?|research questions?|planning|methods?|graphs?|anomal\w*|evaluat\w*|hypothes\w*|investigat\w*)\b/i;
  var SK = {
    facts: ['Know the facts', 'I remember', 'Close the notes and write down all you remember. Then check.', 'Say it without looking.'],
    explain: ['Explain ideas', 'I can explain', 'Name the idea, then say what it causes. Link them with “so” or “because”.', 'Say why. Use the word “because”.'],
    calc: ['Calculate', 'I can work it out', 'Write the equation first, then the numbers with units, then the answer.', 'Show each step.'],
    prac: ['Investigate and use data', 'I can test and measure', 'Name the variables, quote values from the data, then judge the method.', 'Look at the numbers. What do you see?'],
    solve: ['Solve and show working', 'I can solve it', 'Write one line for each step. Method marks count even when the answer is wrong.', 'Show each step.'],
    words: ['Words and grammar', 'I know the words', 'Practise ten words a day and say them aloud.', 'Say the words aloud.'],
    write: ['Write your own sentences', 'I can write it', 'Write three sentences on the topic, then check the verb in each one.', 'Write one sentence today.'],
    read: ['Read and understand', 'I can read it', 'Find the words in the text that prove your answer.', 'Point to the word that tells you.'],
    express: ['Write a full answer', 'I can write it', 'Make a point, prove it with the text, then explain it.', 'Write a whole sentence.'],
    apply: ['Explain and apply', 'I can explain', 'Trace the code or the example line by line, then say why it works.', 'Say each step aloud.']
  };
  function skillOf(it, sub) {
    var q = it.q_kind, w = q === 'text' || q === 'short', o = String(it.objective || '');
    if (q === 'playlab') return null; if (sub === 'lang') return w ? 'write' : 'words'; if (sub === 'eng') return w ? 'express' : 'read'; if (sub === 'math') return w ? 'solve' : 'facts'; if (sub === 'cs') return w ? 'apply' : 'facts'; if (sub === 'soc') return w ? 'explain' : 'facts';
    return CALC.test(o) ? 'calc' : PRAC.test(o) ? 'prac' : w ? 'explain' : 'facts';
  }
  var CN = { A: 'Knowing and understanding', B: 'Inquiring and designing', C: 'Processing and evaluating', D: 'Reflecting on the impacts of science' }, CM = { A: 'Knowing and understanding', B: 'Investigating patterns', C: 'Communicating', D: 'Applying in real life' }, LV = [1, 13, 26, 38, 51, 63, 76, 88];

  /* ---------- from rows to courses, lines and stations ---------- */
  function model(R) {
    var C = {}, T = {}, kids = {}, L = {}, P = {}; (R.progress || []).forEach(function (p) { P[p.lesson_id] = p; });
    (R.lessons || []).slice().sort(function (a, b) { return (a.sort_order || 0) - (b.sort_order || 0); }).forEach(function (l) { (L[l.topic_id] = L[l.topic_id] || []).push(l); });
    var TP = R.topics.slice().sort(function (a, b) { return (a.sort_order == null ? 1e6 : +a.sort_order) - (b.sort_order == null ? 1e6 : +b.sort_order) || String(a.name).localeCompare(String(b.name)); });   // course order
    TP.forEach(function (t) { T[t.id] = t; if (t.parent_id) kids[t.parent_id] = 1; });
    var I = {}; (R.items || []).forEach(function (i) { if (i.got == null || !(+i.max > 0)) return; (I[i.topic_id] = I[i.topic_id] || []).push(i); });
    TP.forEach(function (t) {
      var its = I[t.id] || [], ls = L[t.id] || [], s = t.subject || ''; if (kids[t.id] && !its.length && !ls.length) return; if (/examinations?\b|unmatched|eAssessment|^videos$/i.test(t.name) && !its.length) return;
      if (kids[t.id] && !its.length || !t.programme && !its.length) return;
      var g = String(t.programme || '').replace('IBDP', 'IB DP'), k = s + '|' + g, c = C[k] = C[k] || { k: k, s: s, g: g, sub: subOf(s), kid: !R.who && /PYP|Primary/.test(s + g), pri: /PYP|Primary/.test(s + g), myp: /MYP/.test(s + g), lines: [], by: {}, items: [], L: its.length };
      var m = /^([^·:]+) · [^:]*: *(.+)$/.exec(t.name), line = m ? m[1] : t.parent_id && T[t.parent_id] ? T[t.parent_id].name : '', nm = m ? m[2] : t.name, code = !m && t.code && nm.indexOf(t.code) === 0 ? t.code : ''; if (code) nm = nm.slice(code.length).trim();
      var a = its.reduce(function (x, i) { x[0] += Math.min(+i.got, +i.max); x[1] += +i.max; return x; }, [0, 0]), pc = a[1] ? Math.round(100 * a[0] / a[1]) : null, n = its.length;
      var st = !n ? (ls.some(function (l) { return P[l.id]; }) ? 'started' : 'new') : n < MINQ ? 'started' : pc >= SEC ? 'secure' : pc >= MID ? 'near' : 'again';
      var ms = []; its.slice().sort(function (x, y) { return new Date(y.at || 0) - new Date(x.at || 0); }).forEach(function (i) { if (i.got < i.max && i.note && ms.length < 2 && ms.indexOf(i.note) < 0) ms.push(String(i.note)); });
      var next = ls.filter(function (l) { return !(P[l.id] && (P[l.id].status === 'completed' || P[l.id].percent >= 100)); })[0] || ls[0];
      var o = { id: t.id, code: code, n: nm, full: (code ? code + ' ' : '') + nm, line: line, got: a[0], max: a[1], pc: pc, q: n, st: st, miss: ms, l: next, at: its.reduce(function (z, i) { return Math.max(z, +new Date(i.at || 0)); }, 0) };
      if (!c.by[line]) { c.by[line] = { n: line, t: [] }; c.lines.push(c.by[line]); } c.by[line].t.push(o); its.forEach(function (i) { c.items.push(i); });
    });
    return Object.keys(C).map(function (k) {
      var c = C[k], nat = function (a, b) { return String(a).localeCompare(String(b), 'en', { numeric: true }); }; if (c.lines.some(function (l) { return l.t[0].code; })) { c.lines.forEach(function (l) { l.t.sort(function (a, b) { return nat(a.code, b.code); }); }); c.lines.sort(function (a, b) { return nat(a.t[0].code, b.t[0].code); }); }
      c.t = [].concat.apply([], c.lines.map(function (l) { return l.t; })); c.sec = c.t.filter(function (t) { return t.st === 'secure'; }); c.name = c.s.replace('Kenya CBE Junior School', 'CBE').replace('Kenya CBE Senior School', 'CBE').replace(/ \(KS3.*\)/, ''); if (c.pri) c.name = c.s.replace(/^IB PYP /, ''); else if (c.g && !/IB DP|IGCSE|GCSE|iLower/.test(c.g)) c.name += ', ' + c.g;
      c.at = c.t.reduce(function (z, t) { return Math.max(z, t.at); }, 0); var S = {}; c.items.forEach(function (i) { var s = skillOf(i, c.sub); if (!s) return; var o = S[s] = S[s] || { k: s, g: 0, m: 0, n: 0 }; o.g += Math.min(+i.got, +i.max); o.m += +i.max; o.n++; });
      c.skills = Object.keys(SK).filter(function (s) { return S[s]; }).map(function (s) { var o = S[s]; o.pc = Math.round(100 * o.g / o.m); o.ok = o.n >= MINQ; return o; });
      if (c.myp && R.crit) { var X = {}; c.items.forEach(function (i) { if (i.kind !== 'lesson') return; var m = R.crit[i.ref] || {}, s = (/^(?:q|step)(\d+)/.exec(i.q_ref || '') || [])[1]; ((s && m[s]) || m['*'] || '').split('').forEach(function (l) { var o = X[l] = X[l] || { g: 0, m: 0, n: 0 }; o.g += Math.min(+i.got, +i.max); o.m += +i.max; o.n++; }); });
        c.crit = 'ABCD'.split('').map(function (l) { var o = X[l]; return { l: l, n: (c.sub === 'math' ? CM : CN)[l], lv: o && o.n >= MINQ ? LV.filter(function (b) { return 100 * o.g / o.m >= b; }).length : null }; }); if (!c.crit.some(function (x) { return x.lv != null; })) c.crit = null; }
      c.rec = advise(c, R.who); return c;
    }).sort(function (a, b) { return b.at - a.at || b.items.length - a.items.length; });
  }
  /* recommendations: each one has its reason from the marks */
  function advise(c, V) {
    var o = [], low = c.t.filter(function (t) { return t.st === 'again'; }).sort(function (a, b) { return a.pc - b.pc || b.max - a.max; }), near = c.t.filter(function (t) { return t.st === 'near'; }).sort(function (a, b) { return b.pc - a.pc; });
    var last = -1; c.t.forEach(function (t, i) { if (t.q) last = i; }); var nw = c.t.slice(last + 1).concat(c.t).filter(function (t) { return t.st === 'new' && t.l; })[0], sk = c.skills.filter(function (s) { return s.ok; }).sort(function (a, b) { return a.pc - b.pc; }), K = c.kid;
    if (low[0]) o.push({ t: low[0], h: low[0].full, why: K ? 'This one was tricky. Let us do it again.' : V ? low[0].got + ' of ' + low[0].max + ' marks so far. This is the best chance to gain marks.' : 'You have ' + low[0].got + ' of ' + low[0].max + ' marks here. It is your best chance to gain marks.', go: K ? 'Do it again' : 'Open the lesson' });
    if (near[0]) o.push({ t: near[0], h: near[0].full, why: K ? 'You are nearly there!' : (V ? 'Now at ' : 'You are at ') + near[0].pc + '%. At ' + SEC + '% this topic is secure.', go: K ? 'Finish it' : 'Practise it', pr: 1 });
    if (sk.length > 1 && sk[0].pc < SEC && sk[sk.length - 1].pc - sk[0].pc >= 15) o.push({ s: sk[0], h: SK[sk[0].k][K ? 1 : 0], why: K ? SK[sk[0].k][3] : (V ? 'Better on “' : 'You do better on “') + SK[sk[sk.length - 1].k][0].toLowerCase() + '” (' + sk[sk.length - 1].pc + '%) than on this skill (' + sk[0].pc + '%).', go: K ? 'Practise' : 'Practise with the Tutor', tu: 1, tp: (low[0] || near[0] || c.t[0] || {}).full });
    if (nw) o.push({ t: nw, h: nw.full, why: K ? 'Something new for you.' : last < 0 ? 'The first topic of ' + (V ? 'the' : 'your') + ' course.' : 'The next topic in ' + (V ? 'the' : 'your') + ' course.', go: K ? 'Start' : 'Start the lesson', nw: 1 });
    o.forEach(function (r) { if (r.t && !r.t.l && !r.pr) { r.go = K ? 'Ask for help' : 'Learn it with the Tutor'; r.tu = 1; r.tp = r.h; } });
    return o.slice(0, K ? 2 : 4);
  }
  /* achievements: counted from the same records; the goals still to win show how far */
  function awards(c, R) {
    var o = [], n = c.sec.length, W = R.weeks || [], run = 0, K = c.kid; for (var i = W.length - 1; i >= 0; i--) { var w = W[i], s = (w.lessons || 0) + (w.assessments || 0) + (w.labs || 0); if (s) run++; else if (i < W.length - 1) break; }
    (R.certs || []).forEach(function (x) { o.push({ i: 'cert', b: x.title, s: 'Certificate', u: '/certificate/?c=' + encodeURIComponent(x.code) }); });
    var G = [1, 3, 5, 10, 15, 20, 30, 40].filter(function (g) { return g <= c.t.length; }), top = G.filter(function (g) { return n >= g; }).pop(); G.forEach(function (g) { if (n >= g && g !== top) return; var h = K ? (g === 1 ? 'My first star topic' : g + ' star topics') : g === 1 ? 'First topic secure' : g + ' topics secure'; if (n >= g) o.push({ i: 'sec', v: g, b: h, s: c.s.replace(/^IB (PYP|Diploma) |^Kenya CBE \w+ School /, '') }); else if (!o.goal) { o.goal = 1; o.push({ i: 'sec', v: g, b: h, p: [n, g] }); } });
    c.lines.forEach(function (l) { if (!l.n || l.t.length < 2) return; var k = l.t.filter(function (t) { return t.st === 'secure'; }).length; if (k === l.t.length) o.push({ i: 'line', b: l.n, s: 'Whole line secure' }); });
    var wk = [2, 4, 8].filter(function (x) { return run < x; })[0]; if (run >= 2) o.push({ i: 'week', v: run, b: run + ' weeks in a row', s: 'Work done every week' }); if (wk) o.push({ i: 'week', v: wk, b: wk + ' weeks in a row', p: [run, wk] });
    (R.badges || []).slice(0, 4).forEach(function (b) { o.push({ i: 'badge', b: b.title, s: (b.kind === 'perfect' ? 'Every mark, ' : 'High score, ') + Math.round(+b.score) + '/' + Math.round(+b.max_score) }); });
    return o.sort(function (a, b) { return (a.p ? 1 : 0) - (b.p ? 1 : 0); });
  }

  /* ---------- drawing ---------- */
  function icon(st, kid) {   // shape and colour both carry the meaning
    var o = '<svg class="md-i" viewBox="0 0 40 40" aria-hidden="true">';
    if (st === 'secure') o += kid ? '<circle cx="20" cy="20" r="18" fill="var(--m)"/><path d="M20 8l3.600 7.600 8.300 1-6.100 5.700 1.600 8.200L20 26.400l-7.400 4.100 1.600-8.200-6.100-5.700 8.300-1z" fill="#fff"/>' : '<circle cx="20" cy="20" r="17" fill="var(--m)"/><path d="M12 20.500l5.500 5.500L28.500 14.500" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
    if (st === 'near') o += '<circle cx="20" cy="20" r="15" fill="var(--pg)" stroke="var(--m)" stroke-width="5"/><path d="M20 8a12 12 0 0 1 0 24z" fill="var(--m)"/>';
    if (st === 'again') o += '<circle cx="20" cy="20" r="15" fill="var(--pg)" stroke="var(--w)" stroke-width="5"/><path d="M14 20a6 6 0 1 0 2-4.500M14.500 12.500v4h4" fill="none" stroke="var(--w)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
    if (st === 'started') o += '<circle cx="20" cy="20" r="14" fill="var(--pg)" stroke="var(--m)" stroke-width="4"/><circle cx="20" cy="20" r="5" fill="var(--m)"/>';
    if (st === 'new') o += '<circle cx="20" cy="20" r="11" fill="var(--pg)" stroke="var(--mut)" stroke-width="3"/>';
    return o + '</svg>';
  }
  var WD = { secure: ['Secure', 'I know it'], near: ['Nearly there', 'Nearly'], again: ['Learn again', 'Do it again'], started: ['Just started', 'I started'], 'new': ['Not started', 'New'] };
  function medal(a) {
    var g = !!a.p, f = g ? 'var(--pg)' : a.i === 'badge' ? 'var(--d)' : 'var(--h)', k = g ? 'var(--mut)' : a.i === 'badge' ? '#fff' : 'var(--d)', q = g ? Math.max(0, Math.min(1, a.p[0] / a.p[1])) : 1;
    var M = { sec: '<path d="M33 47l10 10 20-22" fill="none" stroke-width="7"/>', cert: '<path d="M32 30h32v26H32zM38 38h20M38 46h12M48 56v14l-6-4M48 56v14l6-4" fill="none" stroke-width="4.500"/>', line: '<path d="M24 48h48" stroke-width="5"/><g stroke-width="4.500" fill="' + f + '"><circle cx="28" cy="48" r="7"/><circle cx="48" cy="48" r="7"/><circle cx="68" cy="48" r="7"/></g>', week: '<path d="M29 32h38v34H29zM29 43h38M39 26v10M57 26v10" fill="none" stroke-width="4.500"/>', badge: '<path d="M48 27l6.500 13.500 15 1.800-11 10.300 2.900 14.700L48 60l-13.400 7.300 2.900-14.700-11-10.300 15-1.800z" stroke="none" fill="' + k + '"/>' };
    return '<svg viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="42" fill="' + f + '" stroke="' + (g ? 'var(--ln)' : k) + '" stroke-width="' + (g ? 7 : 3) + '"/>' + (g && q ? '<circle cx="48" cy="48" r="42" fill="none" stroke="var(--m)" stroke-width="7" stroke-linecap="round" pathLength="100" stroke-dasharray="' + 100 * q + ' 200" transform="rotate(-90 48 48)"/>' : '') + (g ? '<text x="48" y="59" text-anchor="middle" font-family="Lexend,Inter,sans-serif" font-weight="700" font-size="32" fill="var(--ink)">' + a.v + '</text>' : '<g stroke="' + k + '" stroke-linecap="round" stroke-linejoin="round">' + M[a.i] + '</g>') + '</svg>';
  }
  var les = function (t) { t = String(t || ''); var m = /Lesson \d+[^:·]*: *(.+)$/.exec(t); if (m) return m[1]; var i = t.lastIndexOf(': '); return i > 0 && /^\d/.test(t) ? t.slice(i + 2) : t; };
  var tutor = function (t) { return '/tutor/?mode=socratic&topic=' + encodeURIComponent(t || ''); }, href = function (r) { return r.tu ? tutor(r.tp) : r.pr ? '/exams-practice/#make' : r.t && r.t.l ? r.t.l.url : tutor(r.h); };

  function render(el, R) {
    var V = R.who, T_ = V === 'teacher', M = model(R), cur = 0, pick = null, all = false, nm = String(R.name || '').split(' ')[0], hr = new Date().getHours(), hi = (hr < 12 ? 'Good morning' : hr < 18 ? 'Good afternoon' : 'Good evening') + (nm ? ', ' + nm : ''); if (R.start) M.some(function (c, i) { if (c.s.indexOf(R.start) < 0) return false; cur = i; return true; });
    if (!M.length && V) { el.innerHTML = '<div class="md"><div class="md-top"><div class="md-l"><h1>' + E(R.name || 'This student') + '</h1><p>The map is empty for now. It grows with every lesson.</p></div></div></div>'; return; }
    if (!M.length) { el.innerHTML = '<div class="md"><div class="md-top"><div class="md-l"><h1>' + E(hi) + '</h1><p>Your map is empty for now. It grows with every lesson.</p></div><div class="md-r"><p class="k">Do this next</p><h2>Start your first lesson</h2><div class="md-x"><a class="md-b go" href="/learn/">See my lessons</a></div></div></div></div>'; return; }
    function say(c) { var n = c.sec.length; return c.kid ? 'You know ' + n + ' of ' + c.t.length + ' topics!' : n + ' of ' + c.t.length + ' topics secure'; }
    function detail(c, t) {
      var K = c.kid, s = '<div class="md-dt" role="status"><h3>' + E(t.full) + '</h3>';
      s += '<p>' + (K ? { secure: 'You know this. Well done!', near: 'You are nearly there.', again: 'Let us do this one again.', started: 'You have started this.', 'new': 'This is new.' }[t.st] : { secure: 'Secure: ' + t.got + ' of ' + t.max + ' marks, ' + t.pc + '%.', near: 'Nearly there: ' + t.got + ' of ' + t.max + ' marks, ' + t.pc + '%.', again: 'Learn it again: ' + t.got + ' of ' + t.max + ' marks, ' + t.pc + '%.', started: t.q ? 'Just started: ' + pl(MINQ - t.q, 'more marked answer') + ' and this station gets a level.' : (V ? 'A lesson was opened here.' : 'You have opened a lesson here.') + ' No marked answers yet.', 'new': V ? 'This topic is not started yet.' : 'You have not started this topic yet.' }[t.st]) + '</p>';
      if (!K && t.q >= MINQ) s += '<span class="md-bar" role="img" aria-label="' + t.pc + ' percent; secure from ' + SEC + ' percent"><i style="width:' + t.pc + '%"></i></span><p class="md-s">The mark on the bar shows where secure begins.</p>';
      if (t.miss.length && !K) s += '<p style="margin-top:14px;font-weight:600">' + (V ? 'From the feedback' : 'From your feedback') + '</p><ul>' + t.miss.map(function (m) { return '<li>' + E(m.length > 190 ? m.slice(0, 188) + '…' : m) + '</li>'; }).join('') + '</ul>';
      if (V) return s + (T_ && t.l ? '<div class="md-x"><a class="md-b" href="' + E(t.l.url) + '">Open the lesson</a></div>' : '') + '</div>';
      return s + '<div class="md-x">' + (t.l ? '<a class="md-b go" href="' + E(t.l.url) + '" data-n="' + E(t.l.title) + '">' + (K ? 'Go to the lesson' : t.st === 'new' ? 'Start the lesson' : 'Open the lesson') + '</a>' : '') + '<a class="md-b" href="' + E(tutor(t.full)) + '">' + (K ? 'Ask for help' : 'Ask the Tutor') + '</a></div></div>';
    }
    function draw(keep) {
      var c = M[cur], K = c.kid, r0 = c.rec[0], t0 = pick || (r0 && r0.t) || c.t[0]; pick = t0; var act = c.lines.filter(function (l, i) { return all || c.t.length <= 24 || l.t.some(function (t) { return t.q || t.st === 'started' || t === t0; }) || (c.rec.some(function (r) { return r.nw && l.t.indexOf(r.t) >= 0; })); }), hid = c.lines.length - act.length, done = c.t.filter(function (t) { return t.q; }).length;
      var A = awards(c, R), won = A.filter(function (a) { return !a.p; }), goal = A.filter(function (a) { return a.p; }), y = scrollY;
      el.innerHTML = '<div class="md" data-sub="' + c.sub + '"' + (K ? ' data-kid' : '') + '>' +
        '<div class="md-top"><div class="md-l">' + (V ? '<p><b style="display:block;font-weight:600;font-size:24px;line-height:1.25">' + E(R.name || 'This student') + '</b>' + (R.last ? 'Last active ' + E(R.last) : '') + '</p>' : '<p>' + E(hi) + '</p>') + '<div><h1>' + say(c) + '</h1><p style="margin-top:12px">' + E(c.name) + (K ? '' : '. ' + (done ? (V ? 'Marked work in ' : 'You have marked work in ') + pl(done, 'topic') + '.' : 'No marked work yet.')) + '</p></div>' +
        (M.length > 1 ? '<div class="md-c" role="group" aria-label="' + (V ? 'Subjects' : 'My subjects') + '">' + M.slice(0, 8).map(function (m, i) { return '<button type="button" data-c="' + i + '" aria-pressed="' + (i === cur) + '">' + E(m.name) + '</button>'; }).join('') + (M.length > 8 ? '<label class="md-more">More subjects <select data-more><option value="">Choose…</option>' + M.slice(8).map(function (m, i) { return '<option value="' + (i + 8) + '"' + (i + 8 === cur ? ' selected' : '') + '>' + E(m.name + (m.kid ? ', ' + m.g : '')) + '</option>'; }).join('') + '</select></label>' : '') + '</div>' : '') + (K && window.speechSynthesis ? '<div><button type="button" class="md-b" data-say>Listen</button></div>' : '') + '</div>' +
        '<div class="md-r"><p class="k">' + (V ? 'Best next step' : 'Do this next') + '</p>' + (V ? (r0 ? '<h2>' + E(r0.h) + '</h2><p>' + E(r0.why) + '</p>' + (r0.t && r0.t.l ? '<p class="md-s" style="margin-top:6px">Lesson: ' + E(les(r0.t.l.title)) + '</p>' + (T_ ? '<div class="md-x"><a class="md-b go" href="' + E(r0.t.l.url) + '">Open the lesson</a></div>' : '') : '') : '<h2>Every topic is secure</h2><p>A short practice keeps it fresh.</p>') : r0 ? '<h2>' + E(r0.h) + '</h2><p>' + E(r0.why) + '</p>' + (r0.t && r0.t.l && !K ? '<p class="md-s" style="margin-top:6px">Lesson: ' + E(les(r0.t.l.title)) + '</p>' : '') + '<div class="md-x"><a class="md-b go" href="' + E(href(r0)) + '" data-n="' + E(r0.h) + '">' + r0.go + '</a>' + (K || r0.tu ? '' : '<a class="md-b" href="' + E(tutor(r0.h)) + '">Ask the Tutor</a>') + '</div>' : '<h2>' + (K ? 'You know it all!' : 'Every topic is secure') + '</h2><p>Keep it fresh with a short practice.</p><div class="md-x"><a class="md-b go" href="/exams-practice/#make">Practise</a></div>') + '</div></div>' +
        '<section aria-labelledby="md-p"><h2 id="md-p">' + (K ? 'My map' : 'Progress') + '</h2><p class="md-s">' + (K ? 'Tap a circle to see the topic.' : 'Every topic is a station. Choose one to see ' + (V ? 'the marks.' : 'your marks and what to do.')) + '</p><ul class="md-key">' + ['secure', 'near', 'again', 'started', 'new'].map(function (s) { return '<li>' + icon(s, K) + WD[s][K ? 1 : 0] + '</li>'; }).join('') + '</ul>' +
        '<div class="md-map"><div>' + act.map(function (l) { var k = l.t.filter(function (t) { return t.st === 'secure'; }).length; return '<div class="md-line"><h3>' + E(l.n || c.s) + '<small>' + k + ' of ' + l.t.length + ' secure</small></h3><ol class="md-st">' + l.t.map(function (t) { return '<li class="' + (t.st === 'secure' ? 'on' : '') + '"><button type="button" data-t="' + E(t.id) + '" aria-pressed="' + (t === t0) + '" aria-label="' + E(t.full + ', ' + WD[t.st][K ? 1 : 0] + (t.q >= MINQ && !K ? ', ' + t.pc + '%' : '')) + '">' + icon(t.st, K) + '<span>' + E(t.full) + '</span></button></li>'; }).join('') + '</ol></div>'; }).join('') + (hid || all && c.t.length > 24 ? '<div class="md-x"><button type="button" class="md-b" data-all>' + (all ? V ? 'Show only started lines' : 'Show only my lines' : 'Show the whole course, ' + c.t.length + ' topics') + '</button></div>' : '') + '</div>' + detail(c, t0) + '</div></section>' +
        '<section aria-labelledby="md-k"><h2 id="md-k">' + (K ? 'What I can do' : 'Skills') + '</h2>' + (K ? '' : '<p class="md-s">The same marks, sorted by what the question asked' + (V ? ' for' : ' you to do') + '.</p>') +
        (c.skills.length ? '<ul class="md-sk">' + c.skills.map(function (s) { var z = SK[s.k]; return '<li><b>' + z[K ? 1 : 0] + '</b>' + (s.ok ? '<span class="md-bar" role="img" aria-label="' + s.pc + ' percent"><i style="width:' + s.pc + '%"></i></span><span class="v">' + (K ? (s.pc >= SEC ? 'Very good' : s.pc >= MID ? 'Good' : 'Keep going') : s.pc + '%') + '</span><span class="t">' + (K ? z[3] : (s.pc >= SEC ? 'Strong. ' : '') + s.g + ' of ' + s.m + ' marks. ' + (s.pc >= SEC ? '' : (V ? 'Advice to the student: ' : '') + z[2])) + '</span>' : '<span class="n md-s">' + (K ? 'Do a little more to fill this.' : pl(MINQ - s.n, 'more marked answer') + ' and this skill gets a level.') + '</span>') + '</li>'; }).join('') + '</ul>' : '<p class="md-emp">' + (V ? 'Skills show here after the first marked answers.' : 'Save your first lesson step and your skills show here.') + '</p>') +
        (c.crit ? '<h3 style="margin-top:28px">MYP criteria</h3><p class="md-s">' + (V ? 'Levels from the marked lesson work. ' + (T_ ? 'You decide' : 'The teacher decides') : 'Levels from your marked lesson work. Your teacher decides') + ' the final level.</p><ul class="md-cr">' + c.crit.map(function (x) { return '<li><span class="l">' + (x.lv == null ? '–' : x.lv) + '<small> of 8</small></span><span class="p" aria-hidden="true">' + [1, 2, 3, 4, 5, 6, 7, 8].map(function (n) { return '<i' + (x.lv >= n ? ' class="on"' : '') + '></i>'; }).join('') + '</span><span><b>' + x.l + '</b> ' + x.n + (x.lv == null ? '<br><span class="md-s">Not enough marked work yet.</span>' : '') + '</span></li>'; }).join('') + '</ul>' : '') + '</section>' +
        '<section aria-labelledby="md-a"><h2 id="md-a">' + (K ? 'My stars' : 'Achievements') + '</h2><p class="md-s">' + (won.length ? (K ? 'Look what you won!' : pl(won.length, 'award') + ' won. The open circles show what ' + (V ? 'comes' : 'you can win') + ' next.') : V ? 'The first award is one secure topic away.' : 'Your first award is one secure topic away.') + '</p><ul class="md-aw">' + won.slice(0, K ? 4 : 9).concat(goal).map(function (a) { var h = medal(a) + '<b>' + E(a.b) + '</b><small>' + (a.p ? a.p[0] + ' of ' + a.p[1] + ' so far' : E(a.s || '')) + '</small>'; return '<li>' + (a.u ? '<a href="' + E(a.u) + '">' + h + '</a>' : h) + '</li>'; }).join('') + '</ul></section>' +
        (c.rec.length > 1 ? '<section aria-labelledby="md-n"><h2 id="md-n">' + (K ? 'After that' : 'Recommendations') + '</h2>' + (K ? '' : '<p class="md-s">In this order. Each one comes from ' + (V ? 'the' : 'your own') + ' marks.</p>') + '<ol class="md-re">' + (K ? c.rec.slice(1) : c.rec).map(function (r) { return '<li><div><h3>' + E(r.h) + '</h3><p>' + E(r.why) + '</p></div>' + (V ? (T_ && r.t && r.t.l ? '<a class="md-b" href="' + E(r.t.l.url) + '">Open the lesson</a>' : '') : '<a class="md-b" href="' + E(href(r)) + '" data-n="' + E(r.h) + '">' + r.go + '</a>') + '</li>'; }).join('') + '</ol></section>' : '') + '</div>';
      if (keep) scrollTo(0, y);
    }
    el.addEventListener('click', function (e) {
      var q = function (s) { return e.target.closest && e.target.closest(s); }, b;
      if ((b = q('[data-c]'))) { cur = +b.dataset.c; pick = null; all = false; draw(1); el.querySelector('[data-c="' + cur + '"]').focus({ preventScroll: true }); }
      else if ((b = q('[data-t]'))) { var id = b.dataset.t; pick = M[cur].t.filter(function (t) { return String(t.id) === id; })[0]; draw(1); el.querySelector('[data-t="' + id + '"]').focus({ preventScroll: true }); if (innerWidth <= 1020) { var d = el.querySelector('.md-dt'), z = d.getBoundingClientRect(); if (z.top < 90 || z.bottom > innerHeight) d.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); } }
      else if (q('[data-all]')) { all = !all; draw(1); }
      else if (q('[data-say]')) { e.stopPropagation(); var s = speechSynthesis; if (s.speaking) { s.cancel(); return; } var c = M[cur], r = c.rec[0], u = new SpeechSynthesisUtterance(hi + '. ' + say(c) + (r ? ' Next: ' + r.h + '. ' + r.why : '')); u.lang = 'en-GB'; u.rate = .9; s.speak(u); }
    });
    el.addEventListener('change', function (e) { if (e.target.matches('[data-more]') && e.target.value) { cur = +e.target.value; pick = null; all = false; draw(1); } });
    draw();
  }
  window.BVMastery = { render: render, model: model, skillOf: skillOf };
})();
