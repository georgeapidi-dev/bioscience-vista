/* My exam is soon · EduZella · by George Apidi */
(function () {
if (window.BVEP) return;
var B = window.BVEP = { plans: null }, S, HOME = '/exams-practice/#exam';
var E = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
var CSS = '.xp{--ln:#24324B;--in:#0B1426;--mu:#A9B6C9;color:#E8EEF7;line-height:1.5}.xp h2{font-size:1.2rem;line-height:1.3;margin:0;overflow-wrap:anywhere}.xp h2:focus{outline:none}.xp h3{margin:0;font-size:1.02rem;line-height:1.35;color:#fff;overflow-wrap:anywhere}.xp p{margin:6px 0 0}.xp .mu{color:var(--mu);font-size:.92rem}' +
'.xp-top{display:flex;flex-wrap:wrap;gap:8px 14px;justify-content:space-between;align-items:flex-start}.xp-top>div{flex:1 1 220px;min-width:0}.xp-left{display:inline-block;background:#FBBF24;color:#0B1426;border-radius:999px;padding:5px 14px;font-weight:800;white-space:nowrap}' +
'.xp-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.xp .xp-b,.xp .xp-c{box-sizing:border-box;min-height:44px;display:inline-flex;align-items:center;justify-content:center;text-align:center;font:inherit;font-weight:700;border-radius:12px;padding:9px 16px;cursor:pointer;text-decoration:none;border:1px solid #3B4B66;background:transparent;color:#E8EEF7}.xp .xp-b.on{background:#2DD4BF;border-color:#2DD4BF;color:#0B1426}.xp .xp-b.no{border-color:#FB7185;color:#FECDD3}.xp .xp-b:disabled{opacity:.65;cursor:default}' +
'.xp .xp-c{border-radius:999px;font-size:.92rem;font-weight:600;padding:6px 16px;background:var(--in)}.xp .xp-c[aria-pressed=true]{background:#134E4A;border-color:#2DD4BF;color:#fff}.xp .xp-b:focus-visible,.xp .xp-c:focus-visible,.xp summary:focus-visible,.xp input:focus-visible,.xp select:focus-visible{outline:3px solid #5EEAD4;outline-offset:2px}' +
'.xp ol.xp-t{list-style:none;margin:14px 0 0;padding:0;display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr))}.xp-t>li{margin:0;background:var(--in);border:1px solid var(--ln);border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:4px;min-width:0}.xp-t>li.done{border-color:#2DD4BF}.xp-t .k{margin:0;font-size:.82rem;font-weight:700;color:#5EEAD4}.xp-t .xp-s{display:grid;gap:8px;margin-top:auto;padding-top:10px}.xp-t .xp-s .xp-b{width:100%}.xp-t details{margin-top:2px}' +
'.xp summary{cursor:pointer;font-weight:700;padding:10px 0;min-height:24px}.xp details a:not(.xp-b){display:block;padding:9px 0;color:#5EEAD4;overflow-wrap:anywhere}.xp a.xp-l,.xp button.xp-l{display:inline-flex;align-items:center;min-height:44px;color:#5EEAD4;font:inherit;font-weight:700;background:none;border:0;padding:0 4px;cursor:pointer;text-decoration:underline}' +
'.xp form{display:grid;gap:14px;margin-top:12px}.xp fieldset{border:0;margin:0;padding:0;min-width:0}.xp legend,.xp .lb{display:block;font-weight:700;margin:0 0 6px;padding:0}.xp input[type=date],.xp select{box-sizing:border-box;min-height:46px;width:100%;max-width:420px;font:inherit;font-size:1rem;padding:9px 12px;border-radius:12px;border:1px solid #3B4B66;background:#fff;color:#0f172a}.xp-ck{display:grid;gap:2px;max-height:340px;overflow:auto;border:1px solid var(--ln);border-radius:12px;padding:8px 12px;background:var(--in)}.xp-ck label{display:flex;gap:10px;align-items:center;min-height:40px;overflow-wrap:anywhere}.xp-ck input{width:20px;height:20px;flex:none}.xp-ck b{padding:8px 0 0;color:#5EEAD4;font-size:.88rem}' +
'.xp .err{color:#FDA4AF;font-weight:700}.xp .err:empty,.xp .say:empty{display:none}.xp-bar{height:10px;border-radius:5px;background:#1E2A44;overflow:hidden;margin-top:12px;display:flex}.xp-bar i{display:block;height:100%}' +
'#xp-dash{margin:14px 0;padding:14px 18px;border-radius:16px;background:#FFFBEB;border:1px solid #F59E0B;color:#0f172a;display:flex;flex-wrap:wrap;gap:10px 20px;align-items:center;justify-content:space-between}#xp-dash>div{flex:1 1 240px;min-width:0}#xp-dash h2{margin:0;font-size:1.1rem;line-height:1.35;color:#0f172a;overflow-wrap:anywhere}#xp-dash p{margin:3px 0 0;color:#475569;line-height:1.45;overflow-wrap:anywhere}#xp-dash a{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;text-align:center;min-height:46px;padding:10px 22px;border-radius:999px;background:#B45309;color:#fff;font-weight:800;text-decoration:none}#xp-dash a:hover,#xp-dash a:focus-visible{background:#92400E}#xp-dash.xp-off{display:none}@media (max-width:600px){#xp-dash a{width:100%}.xp-row>.xp-b{flex:1 1 100%}}';
function css() { if (document.getElementById('xp-css')) return; var s = document.createElement('style'); s.id = 'xp-css'; s.textContent = CSS; document.head.appendChild(s); }
function iso(d) { var z = function (n) { return (n < 10 ? '0' : '') + n; }; return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()); }
function today() { return iso(new Date()); }   // the learner's own day, not the server's
function day(t) { return new Date(t + 'T12:00').toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }); }
var num = function (n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }, mk = function (n) { return Math.round(+n * 10) / 10; };
function left(n) { return n > 1 ? num(n, 'day') + ' to go' : n === 1 ? 'Tomorrow' : n === 0 ? 'Today' : 'Finished'; }
function own(u) { return /^\/[a-z0-9]/i.test(u || '') ? u : ''; }
function rpc(n, a) { return Promise.resolve(S.db.rpc(n, a || {})).then(function (r) { if (r.error) throw r.error; return r.data; }); }
function why(e) { return (S.nice ? S.nice(e) : e && e.message) || 'Please try again.'; }
function tutor(t) { return '/tutor/?mode=guide&topic=' + encodeURIComponent(t); }
function papers(c, C) { return /^edx-/.test(c) ? [] : (C && C.papers) || []; }

B.mount = function (box, tell) {
S = window.BVS; css(); var st = null, pick = null, open = null;   // open: the form ('new' or the id of the exam)
box.classList.add('xp');
var say = function (h, cls) { box.innerHTML = '<div class="xh-card' + (cls || '') + '">' + h + '</div>'; };
var err = function () { return box.querySelector('.err'); };
function busy(b, w) { var o = b.innerHTML; b.disabled = true; b.textContent = w; return function (e) { b.disabled = false; b.innerHTML = o; var m = err(); if (m) m.textContent = e ? why(e) : ''; }; }
function load(focus) {
return rpc('exam_plan_state', { p_today: today() }).then(function (d) {
st = d || {}; B.plans = st.plans || []; draw(focus);
var a = B.plans.filter(function (p) { return p.left >= 0; }), f = a.filter(function (p) { return p.open; })[0]; if (tell) tell(!!f, f || a[0] || null);
}, function (e) { say('<h2>My exam plan</h2><p class="err" role="alert">' + E(why(e)) + '</p><div class="xp-row"><button type="button" class="xp-b" data-a="again">Try again</button></div>'); wire(); if (tell) tell(false, null); });
}
function cur() { var L = B.plans; return L.filter(function (p) { return p.id === pick; })[0] || L[0]; }
function draw(focus) {
var P = cur(); if (open) return form(open === 'new' ? null : P);
if (!P) say('<h2 tabindex="-1">Is an exam coming up?</h2><p class="mu">Say which exam and when. A short check finds your weak topics. Then you get a few topics a day until the exam, each with notes and marked questions.</p><div class="xp-row"><button type="button" class="xp-b on" data-a="new">My exam is soon</button></div>', ' hi');
else {
var many = B.plans.length > 1, h = '';
if (many) h += '<div class="xp-row" style="margin:0 0 14px" role="group" aria-label="My exams">' + B.plans.map(function (p) { return '<button type="button" class="xp-c" data-a="pick" data-i="' + E(p.id) + '" aria-pressed="' + (p === P) + '">' + E(p.name) + (p.paper ? ', ' + E(p.paper) : '') + ' · ' + left(p.left).toLowerCase() + '</button>'; }).join('') + '</div>';
h += '<div class="xp-top"><div><h2 tabindex="-1">' + E(p1(P)) + '</h2><p class="mu">' + (P.left < 0 ? 'It was on ' : '') + E(day(P.date)) + (P.part ? '. Only the topics you chose' : '') + '</p></div><span class="xp-left">' + left(P.left) + '</span></div>' + body(P) +
'<p class="err" role="alert"></p><div class="xp-row" style="border-top:1px solid var(--ln);padding-top:12px">' + (P.left >= 0 ? '<button type="button" class="xp-l" data-a="edit">Change this exam</button>' : '') + '<button type="button" class="xp-l" data-a="new">Add another exam</button></div>';
say(h);
}
wire(); if (focus) { var t = box.querySelector('h2[tabindex]'); if (t) t.focus({ preventScroll: true }); }
}
function p1(P) { return P.name + (P.paper ? ', ' + P.paper : ''); }
function body(P) {
if (P.left < 0) return '<p>This exam is behind you. What you practised stays in your progress.</p><div class="xp-row"><button type="button" class="xp-b" data-a="gone">Take this exam off my list</button></div>';
if (P.left === 0) return '<p><b>Your exam is today, so there are no new topics.</b> Read each question twice and look at how many marks it has.</p>' + ((P.last || []).some(function (x) { return own(x.u); }) ? '<p class="mu">If you want one last look:</p>' + '<div class="xp-row">' + P.last.filter(function (x) { return own(x.u); }).map(function (x) { return '<a class="xp-b" href="' + E(x.u) + '">Notes: ' + E(x.t) + '</a>'; }).join('') + '</div>' : '');
if (!P.open) return locked();
var C = P.check || {};
if (C.need) { var go = C.quiz && !C.done;
return '<p><b>First, find your weak topics.</b> ' + (C.start ? 'About 15 questions, 10 to 15 minutes. This is also your Starting check for this course.' : 'About 10 questions, around 10 minutes.') + ' It is not a grade.</p><div class="xp-row"><button type="button" class="xp-b on" data-a="check">' + (go ? 'Carry on with the check' : 'Find my weak topics') + '</button><button type="button" class="xp-b" data-a="skip">Skip it, show me topics</button></div>'; }
var T = P.today || [], todo = T.filter(function (x) { return x.state !== 'done'; }).length, rest = P.total - P.ok, h = '';
if (C.done && C.max && !P.done) h += '<p class="mu">Your check: ' + mk(C.got) + ' of ' + mk(C.max) + ' marks. The topics below start with what needs the most work.</p>';
h += '<h3 style="margin-top:14px">' + (!T.length ? 'Today' : !todo ? 'Today’s topics are done. Well done.' : P.left === 1 ? 'Today, the day before' : 'Today: ' + (todo === T.length ? num(todo, 'topic') : todo + ' of ' + num(T.length, 'topic') + ' left')) + '</h3>';
if (P.left === 1) h += '<p class="mu">Your exam is tomorrow. Keep it light and stop in good time to sleep.</p>';
h += '<ol class="xp-t">' + T.map(function (x, i) { return topic(x, i, P); }).join('') + '</ol>';
if (!todo) h += '<p class="mu">' + (P.left > 1 ? 'New topics come tomorrow. You can stop here, or do one more.' : 'You can stop here.') + '</p>' + (P.left > 1 || T.length < 3 ? '<div class="xp-row"><button type="button" class="xp-b" data-a="more">One more topic</button></div>' : '');
var pc = function (n) { return P.total ? Math.round(1000 * n / P.total) / 10 : 0; }, nw = Math.max(0, P.total - P.ok - P.weak);
h += '<div class="xp-bar" aria-hidden="true"><i style="width:' + pc(P.ok) + '%;background:#2DD4BF"></i><i style="width:' + pc(P.weak) + '%;background:#FBBF24"></i></div><p class="mu">' + num(P.total, 'topic') + ' in this exam: ' + P.ok + ' going well, ' + P.weak + ' to work on, ' + nw + ' not tried yet. From your marked answers. Not a grade.</p>';
if (P.room != null && rest > P.room) h += '<p class="mu">There are more topics than days, so your weakest come first.</p>';
if (P.free) h += '<p class="mu">This is your free exam plan. ' + (P.free < P.date ? 'It is open until ' + E(dm(P.free)) + '. After that, go on with your next free plan, one a month.' : 'It stays open until your exam.') + '</p>';
return h;
}
function dm(d) { return new Date(d + 'T12:00').toLocaleDateString(undefined, { day: 'numeric', month: 'long' }); }
function locked() {
var q = st.quota || {}, prem = '<p class="mu">With Premium, every exam gets its plan.</p>';
if (+q.left > 0) return '<p><b>You have one free exam plan this month.</b> It gives you the check for your weak topics, then a few topics a day with notes and marked questions, for a month or until the exam.</p>' + (B.plans.filter(function (p) { return p.left >= 0; }).length > 1 ? '<p class="mu">Choose the exam that matters most now. You cannot move it to another exam later.</p>' : '') +
'<div class="xp-row"><button type="button" class="xp-b on" data-a="free">Use my free plan for this exam</button></div>' + prem.replace('</p>', ' <a href="/premium/">See the plans</a></p>');
return '<p>🔒 <b>You have used this month’s free exam plan.</b> This exam and its countdown stay here.' + (q.next ? ' Your next free plan comes on ' + E(dm(q.next)) + '.' : '') + '</p>' + prem + '<div class="xp-row"><a class="xp-b on" href="/premium/">See the Premium plans</a></div>';
}
function topic(x, i, P) {
var mix = x.id === 'mix', L = (x.les || []).filter(function (l) { return own(l.u); }), dn = x.state === 'done', n = i + 1;
var k = mix ? 'Mixed questions' : 'Topic ' + n + (x.st === 'weak' ? ': needs work' : x.st === 'ok' ? ': going well' : ': not tried yet');
var h = '<li' + (dn ? ' class="done"' : '') + '><p class="k">' + k + '</p><h3>' + (mix ? 'A mixed set from your topics' : E(x.t)) + '</h3>';
if (x.ch && x.ch !== x.t) h += '<p class="mu" style="margin:0">' + E(x.ch) + '</p>';
if (mix) h += '<p class="mu">Up to 10 questions, like moving through a paper.</p>';
else if (!L.length) h += '<p class="mu">There are no notes for this topic yet. The Science Tutor explains it step by step.</p>';
if (!mix && x.n < 6 && !dn) h += '<p class="mu">This topic has only ' + num(+x.n || 0, 'question') + ' so far.</p>';
if (dn) h += '<p><b>✓ Done' + (x.sg != null && x.sm ? ': ' + mk(x.sg) + ' of ' + mk(x.sm) + ' marks' : '') + '</b></p>' + (x.sg != null && x.sm && x.sg / x.sm < .6 && !mix ? '<p class="mu">Read the notes once more.' + (P.left > 2 ? ' This topic comes back in a few days.' : '') + '</p>' : '');
h += '<div class="xp-s">';
if (!mix) h += L.length ? '<a class="xp-b" href="' + E(L[0].u) + '">' + (dn ? 'Read the notes again' : '1. Read the notes') + '</a>' : '<a class="xp-b" href="' + E(tutor(x.t)) + '">' + (dn ? 'Ask the Science Tutor' : '1. Learn it with the Science Tutor') + '</a>';
h += dn ? '<a class="xp-b" href="/quizzes/#' + E(x.q) + '">See my answers</a>' : '<button type="button" class="xp-b on" data-a="go" data-i="' + E(x.id) + '">' + (mix ? '' : '2. ') + (x.state === 'open' ? 'Carry on with the questions' : 'Answer the questions') + '</button>';
h += '</div>';
if (!mix && L.length) h += '<details><summary>More help</summary><a href="' + E(tutor(x.t)) + '">Ask the Science Tutor</a>' + L.slice(1, 7).map(function (l) { return '<a href="' + E(l.u) + '">' + E(l.t) + '</a>'; }).join('') + '</details>';
return h + '</li>';
}
function wire() {
[].forEach.call(box.querySelectorAll('[data-a]'), function (b) { b.onclick = function () { act(b.getAttribute('data-a'), b); }; });
}
function act(a, b) {
var P = B.plans && cur(), no;
if (a === 'again') { say('<p class="mu">Opening your exam plan…</p>'); load(); }
else if (a === 'new' || a === 'edit') { open = a; draw(); }
else if (a === 'pick') { pick = b.getAttribute('data-i'); draw(); var c = box.querySelector('[data-a=pick][aria-pressed=true]'); if (c) c.focus({ preventScroll: true }); }
else if (a === 'check') { no = busy(b, 'Making your check…'); rpc('exam_plan_check', { p_id: P.id }).then(function (r) { if (r && r.skip) { pick = P.id; return load(true); } if (!r || !r.quiz) return no({ message: 'The check could not be made. Skip it, or try again.' }); location.href = '/quizzes/#' + r.quiz; }, no); }
else if (a === 'skip') { no = busy(b, 'Choosing topics…'); rpc('exam_plan_skip', { p_id: P.id }).then(function () { pick = P.id; return load(true); }).catch(no); }
else if (a === 'free') { no = busy(b, 'Opening your plan…'); rpc('exam_plan_free', { p_id: P.id }).then(function () { pick = P.id; return load(true); }).catch(no); }
else if (a === 'more') { no = busy(b, 'Choosing a topic…'); rpc('exam_plan_more', { p_id: P.id, p_today: today() }).then(function () { pick = P.id; return load(true); }).catch(no); }
else if (a === 'go') { no = busy(b, 'Getting the questions…'); rpc('exam_plan_practice', { p_id: P.id, p_topic: b.getAttribute('data-i'), p_today: today() }).then(function (q) { location.href = '/quizzes/#' + q; }, no); }
else if (a === 'gone') { if (!b.getAttribute('data-sure')) { b.setAttribute('data-sure', '1'); b.classList.add('no'); b.textContent = P.free ? 'Press again to remove it. Your free plan goes with it' : 'Press again to remove it'; return; }
no = busy(b, 'Removing…'); Promise.resolve(S.db.from('exam_plans').delete().eq('id', P.id)).then(function (r) { if (r.error) return no(r.error); open = pick = null; return load(true); }).catch(no); }
}
function form(P) {
say('<h2 tabindex="-1">' + (P ? 'Change this exam' : 'Which exam is it?') + '</h2><p class="mu">Loading your subjects…</p>');
Promise.all([P ? [{ c: P.course, n: P.name }] : rpc('exam_plan_options'), P ? S.db.from('exam_plans').select('topics,part').eq('id', P.id).maybeSingle() : null]).then(function (r) {
var O = r[0] || [], mine = P && r[1] && r[1].data ? (r[1].data.topics || []).map(function (t) { return t.id; }) : null, C = null, pap = P ? P.paper || '' : '', c = P ? P.course : O.length === 1 ? O[0].c : '', seq = 0;
if (!O.length) { say('<h2 tabindex="-1">Choose your subjects first</h2><p class="mu">Your exam plan is made from the subjects on your account.</p><div class="xp-row"><a class="xp-b on" href="/account/">Choose my subjects</a><button type="button" class="xp-b" data-a="back">Back</button></div>'); box.querySelector('[data-a=back]').onclick = back; return; }
say('<h2 tabindex="-1">' + (P ? 'Change this exam' : 'Which exam is it?') + '</h2><form novalidate>' +
(O.length === 1 ? '<div><span class="lb">Subject</span><p style="margin:0">' + E(O[0].n) + '</p></div>' : '<div><label class="lb" for="xp-c">Subject</label><select id="xp-c"><option value="">Choose your subject</option>' + O.map(function (o) { return '<option value="' + E(o.c) + '">' + E(o.n) + '</option>'; }).join('') + '</select></div>') +
'<div><label class="lb" for="xp-d">Date of the exam</label><input type="date" id="xp-d" required min="' + today() + '" value="' + E(P ? P.date : '') + '"></div><div id="xp-m"></div><p class="err" role="alert"></p>' +
'<div class="xp-row" style="margin:0"><button type="submit" class="xp-b on">' + (P ? 'Save the change' : 'Make my plan') + '</button><button type="button" class="xp-b" data-a="back">Cancel</button>' + (P ? '<button type="button" class="xp-b" data-a="gone">Remove this exam</button>' : '') + '</div></form>');
var f = box.querySelector('form'), sel = f.querySelector('#xp-c'), m = f.querySelector('#xp-m'), h = box.querySelector('h2'); if (h) h.focus({ preventScroll: true });
f.querySelector('[data-a=back]').onclick = back; var g = f.querySelector('[data-a=gone]'); if (g) g.onclick = function () { act('gone', g); };
function more() {
var my = ++seq; C = null; if (!c) { m.innerHTML = ''; return; } m.innerHTML = '<p class="mu" role="status">Loading the papers and topics…</p>';
rpc('exam_plan_course', { p_course: c }).then(function (d) { if (my !== seq) return; C = d || {}; var L = papers(c, C), T = C.topics || [], ch = null;
if (L.indexOf(pap) < 0) pap = '';
m.innerHTML = (L.length ? '<fieldset style="margin-bottom:14px"><legend>Paper</legend><div class="xp-row" style="margin:0">' + [''].concat(L).map(function (p) { return '<button type="button" class="xp-c" data-p="' + E(p) + '" aria-pressed="' + (p === pap) + '">' + (p ? E(p) : 'All papers, or not sure') + '</button>'; }).join('') + '</div></fieldset>' : '') +
(T.length > 1 ? '<details' + (P && P.part ? ' open' : '') + '><summary>My exam covers only some topics</summary><div class="xp-row" style="margin:0 0 8px"><button type="button" class="xp-c" data-all="1">Tick all</button><button type="button" class="xp-c" data-all="">Untick all</button></div><div class="xp-ck">' +
T.map(function (t) { var q = t.ch && t.ch !== ch && t.ch !== t.t ? '<b>' + E(t.ch) + '</b>' : ''; ch = t.ch; return q + '<label><input type="checkbox" value="' + E(t.id) + '"' + (!mine || mine.indexOf(t.id) >= 0 ? ' checked' : '') + '>' + E(t.t) + '</label>'; }).join('') + '</div></details>' : '') +
(+C.thin ? '<p class="mu">' + (+C.thin === T.length ? 'The topics' : num(+C.thin, 'topic')) + ' of this course ' + (+C.thin === 1 ? 'has' : 'have') + ' only a few questions so far.</p>' : '');
[].forEach.call(m.querySelectorAll('[data-p]'), function (b) { b.onclick = function () { pap = b.getAttribute('data-p'); [].forEach.call(m.querySelectorAll('[data-p]'), function (x) { x.setAttribute('aria-pressed', x === b); }); }; });
[].forEach.call(m.querySelectorAll('[data-all]'), function (b) { b.onclick = function () { [].forEach.call(m.querySelectorAll('input'), function (x) { x.checked = !!b.getAttribute('data-all'); }); }; });
}, function (e) { if (my === seq) m.innerHTML = '<p class="mu">' + E(why(e)) + '</p>'; });
}
if (sel) sel.onchange = function () { c = sel.value; pap = ''; mine = null; more(); }; more();
f.onsubmit = function (e) { e.preventDefault(); var d = f.querySelector('#xp-d'), v = d.value, bad = function (t, x) { err().textContent = t; if (x) x.focus(); };
if (!c) return bad('Choose your subject.', sel); if (!/^\d{4}-\d\d-\d\d$/.test(v)) return bad('Choose the date of your exam.', d); if (v < today()) return bad('That date has passed. Choose the date of your exam.', d);
var A = [].slice.call(m.querySelectorAll('input[type=checkbox]')), on = A.filter(function (x) { return x.checked; }).map(function (x) { return x.value; }); if (A.length && !on.length) return bad('Tick at least one topic.');
var no = busy(f.querySelector('[type=submit]'), P ? 'Saving…' : 'Making your plan…');
rpc('exam_plan_save', { p_course: c, p_date: v, p_paper: pap || null, p_topics: A.length ? (on.length < A.length ? on : null) : mine && P.part ? mine : null, p_id: P ? P.id : null }).then(function (id) { pick = id; open = null; return load(true); }).catch(no); };
}).catch(function (e) { open = null; say('<h2>My exam plan</h2><p class="err" role="alert">' + E(why(e)) + '</p><div class="xp-row"><button type="button" class="xp-b" data-a="again">Try again</button></div>'); wire(); });
}
function back() { open = null; draw(true); }
say('<p class="mu">Opening your exam plan…</p>'); return load();
};

B.on = function (course, date) { if (!B.plans) return null; var d = typeof date === 'string' ? date : iso(date); return B.plans.filter(function (p) { return p.course === course && p.open && p.left >= 0 && p.date >= d; })[0] || null; };

function place() { var c = document.getElementById('xp-dash'), cur = document.querySelector('.sl-side .ds-b[aria-current]'); if (c) c.classList.toggle('xp-off', !!cur && cur.getAttribute('data-ds') !== 'overview'); }
B.dash = function (me) {
S = window.BVS; var main = document.getElementById('main'), id = me && me.user && me.user.id, r = (me && me.roles) || []; if (!S || !S.db || !main || !id || r.some(function (x) { return x !== 'student'; })) return Promise.resolve();
css();
function put(h, p, u, b) { var o = document.getElementById('xp-dash'), c = document.createElement('section'); if (o) o.remove(); c.id = 'xp-dash'; c.setAttribute('aria-labelledby', 'xp-dh'); c.innerHTML = '<div><h2 id="xp-dh">' + h + '</h2><p>' + p + '</p></div><a href="' + u + '">' + b + '</a>';
var pc = document.getElementById('pc'); main.insertBefore(c, pc && pc.parentNode === main ? pc : main.firstChild); place();
if (!B.eye && window.MutationObserver) { B.eye = new MutationObserver(place); B.eye.observe(main, { subtree: true, attributes: true, attributeFilter: ['aria-current'] }); } }
return Promise.resolve(S.db.from('exam_plans').select('id').gte('exam_date', today()).limit(1)).then(function (x) {
if (x.error) return; if (!(x.data || []).length) { put('Is an exam coming up?', 'Get a few topics a day until your exam, starting with your weak ones.', HOME, 'My exam is soon'); return; }
return rpc('exam_plan_state', { p_today: today() }).then(function (d) {
B.plans = (d && d.plans) || []; var L = B.plans.filter(function (p) { return p.left >= 0; }), p = L.filter(function (y) { return y.open; })[0] || L[0]; if (!p) return;
var t = p.today || [], n = t.filter(function (y) { return y.state !== 'done'; }), nm = n.map(function (y) { return y.id === 'mix' ? 'mixed questions' : y.t; }), h = E(p.name + (p.paper ? ', ' + p.paper : '')) + ': ' + (p.left > 1 ? num(p.left, 'day') + ' to go' : p.left === 1 ? 'your exam is tomorrow' : 'your exam is today');
if (p.left === 0) put(h, 'No new topics today.', HOME, 'One last look');
else if (!p.open) put(h, d.quota && +d.quota.left > 0 ? 'You have one free exam plan this month. Use it for this exam?' : 'Your countdown stays here. A plan for every exam comes with Premium.', HOME, 'Open my exam');
else if (p.check && p.check.need) put(h, 'First a short check, to find your weak topics.', HOME, p.check.quiz && !p.check.done ? 'Carry on with the check' : 'Find my weak topics');
else if (n.length) put(h, 'Today: ' + E(nm.join(', ')) + '.' + (L.length > 1 ? ' You have ' + num(L.length, 'exam') + ' on your list.' : ''), HOME, 'Open today’s topics');
else put(h, 'Today’s topics are done.' + (p.left > 1 ? ' New ones come tomorrow.' : ''), HOME, 'Open my exam plan');
if (window.BVStudyTime && window.BVStudyTime.fresh) window.BVStudyTime.fresh();
});
}).catch(function () {});
};
})();
