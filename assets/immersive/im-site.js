/* EduZella Immersive on the site: joins the 3D places to the existing accounts and lab record. Author: EduZella (26 Dec 2026).
   Uses what the other labs use: sim_attempts (sim = '3d-<page>'), my_todo and assignment_done for set work, is_class_teacher for teacher view.
   Visitors may look round every place; recording, answering and the exam need a free account, as in the other labs. */
(function () {
'use strict';
var P = window.VFE_PAGE, sim = '3d-' + P.key, C = null, U = null, member = false, known = false, timer = 0, last = '', ticked = false, busy = false;
function el(t, c, h) { return VFE.UI.el(t, c, h); }
function uuid() { return window.crypto && crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) { var r = Math.random() * 16 | 0; return (c === 'x' ? r : r & 3 | 8).toString(16); }); }
function say(t, link) { document.querySelectorAll('.imsave').forEach(function (e) { e.textContent = t; if (link) { e.appendChild(document.createTextNode(' ')); var a = document.createElement('a'); a.href = '/lab-results/'; a.textContent = 'See my lab results'; e.appendChild(a); } }); }
/* Premium places (George, 26 Dec 2026): the question and the view are open to everyone; the other steps, walking and VR need Premium. The database decides
   (immersive_open) and refuses to save without it (lab_save_allowance). A place set by the student's teacher is always open. */
var locked = false;
var asked = 0, ended = false; try { ended = !!localStorage.getItem('bv-check-back'); } catch (e) {}   // a check account is open here: if nobody is signed in, its sign-in has ended
function ask() { var n = ++asked; return window.BVS.db.rpc('immersive_open', { p_key: P.key }).then(function (r) { if (n === asked) gate(r && r.data); }, function () {}); }
function gate(d) {
  var was = locked; locked = !!(d && d.premium && !d.ok); document.body.classList.toggle('im-lock', locked); if (!locked) { if (was) { var c = document.getElementById('card'); if (c.dataset.lock) c.hidden = true; if (VFE.teacher || !document.querySelector('#bWalk')) return; document.querySelector('#bWalk').style.display = ''; } return; } ['#bWalk', '#bVR'].forEach(function (q) { var b = document.querySelector(q); if (b) b.style.display = 'none'; });
  if (VFE.cur && VFE.cur.step && VFE.cur.step !== 'question') lockCard();
}
function lockCard() {
  var c = document.getElementById('card'); c.dataset.lock = '1'; c.innerHTML = member ? '<h3>This place is part of Premium</h3><p>You can look at it here. Premium opens every step, walking and VR. Six places are free, among them the coral reef, the cell and the chemistry lab.</p>' : ended ? '<h3>The check account is signed out</h3><p>Its sign-in has ended, so the site treats you as a visitor. Press Back to my admin account and open the check account again.</p>' : '<h3>Sign in to open this step</h3><p>You are not signed in on this device. If you were signed in before, your sign-in has ended: sign in again and the steps open. You can look at the picture and the 3D model without an account.</p>';
  var r = member ? el('div', 'row', '<a class="btn pri" href="/premium/">See Premium</a><a class="btn" href="/simulations/immersive/">Free places</a>') : links(), x = el('button', 'btn sq', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Close'); x.onclick = function () { c.hidden = true; }; r.appendChild(x); c.appendChild(r); c.hidden = false; r.firstChild.focus();
}
document.addEventListener('click', function (e) { if (!locked || !e.target.closest) return; var t = e.target.closest('#steps button, #pbody .btn, #pbody .opt, #bWalk, #bVR' + (VFE.cur && VFE.cur.step !== 'question' ? ', #pbody .lx-b, #pbody .lx input, #pbody .lx-partner' : '')); if (!t || t.dataset.s === 'question' || t.classList.contains('say')) return; e.preventDefault(); e.stopImmediatePropagation(); lockCard(); }, true);
/* the lessons of the student's own course that this place belongs to (assets/immersive/links.json, from data/immersive_links.py) */
function lessons(lv, wide) {
  fetch(window.VFE_BASE + 'links.json' + window.VFE_V).then(function (r) { return r.json(); }).then(function (J) {
    var mine = J.levels[lv] || [], L = (J.places[P.key] || []).filter(function (x) { return wide || x[2].some(function (c) { return mine.indexOf(c) >= 0; }); }), f = document.querySelector('.imfoot'); if (!L.length || !f || document.querySelector('.imles')) return;
    var d = el('details', 'imles'); d.appendChild(el('summary', null, wide ? 'Lessons this place belongs to (' + L.length + ')' : L.length === 1 ? 'A lesson in your course that uses this place' : L.length + ' lessons in your course that use this place'));
    var u = el('ul'); L.forEach(function (x) { var li = el('li'), a = el('a'); a.href = x[0]; a.textContent = x[1]; li.appendChild(a); if (wide) li.appendChild(document.createTextNode(' · ' + x[3])); u.appendChild(li); }); d.appendChild(u); f.parentNode.insertBefore(d, f);
  }).catch(function () {});
}
var now = function () { return new Date().toISOString(); };

/* one row for sim_attempts, in the form that the teacher's report and My lab results already read */
function row(st) {
  var cols = [], data = [], g = null, T = st.tabs || {}, ks = Object.keys(T).filter(function (k) { return T[k].rows.length; }), many = ks.length > 1;
  ks.forEach(function (k, i) { var t = T[k], id = function (j) { return 't' + i + 'c' + j; }; t.cols.forEach(function (c, j) { cols.push([id(j), c[0] + (c[1] ? ' (' + c[1] + ')' : ''), null]); }); if (t.plot && !g) g = [id(t.plot[0]), id(t.plot[1])]; });
  ks.forEach(function (k, i) { T[k].rows.forEach(function (r) { var o = {}; cols.forEach(function (c) { o[c[0]] = ''; }); r.forEach(function (v, j) { o['t' + i + 'c' + j] = v !== '' && isFinite(+v) ? +v : v; }); data.push(o); }); });
  var A = { Page: location.pathname, _hypothesis: st.pred || '', _cols: cols }, S = {}, Q = [], score = 0, max = 0;
  function put(k, q, a, got, m, right) { A[k] = a; S[k] = got; Q.push([k, q, m, got === m ? ['Correct'] : [], got === m ? [] : ['Correct answer: ' + right]]); score += got; max += m; }
  if (st.exp) { A.explain = st.exp; Q.push(['explain', P.explain || 'Explanation', 0, [], []]); }
  if (st.exam) (st.exam.marks || []).forEach(function (m, i) { put('e' + (i + 1), m[0], String(m[1]), m[2], m[3], m[4]); });
  else { var Z = st.quiz || {}, zs = Object.keys(Z); zs.forEach(function (n) { var z = Z[n]; put('q' + (+n + 1), z.q, z.a, z.m ? z.got : z.ok ? 1 : 0, z.m || 1, z.r); }); }
  if (st.lx) { (st.lx.rep || []).forEach(function (x) { A[x[0]] = x[5]; S[x[0]] = x[6]; Q.push(x.slice(0, 5)); score += x[6]; max += x[2]; }); A._learn = Object.assign({}, st.lx, { rep: undefined, D: undefined, qn: undefined }); }
  /* questions answered and questions in the lab, beside the mark (2 Jan 2027). Known once the student has opened the Challenge step */
  if (st.exam) A._q = [(st.exam.marks || []).filter(function (m) { return !/^\s*$|^(no answer|blank|-|–|—)$/i.test(String(m[1])); }).length, (st.exam.marks || []).length];
  else if (st.qn != null) { var lq = (st.lx && st.lx.qn) || [0, 0], zn = Object.keys(st.quiz || {}).length; A._q = [zn + lq[0], Math.max(st.qn, zn) + lq[1]]; }
  if (st.imp) { A.improve = st.imp; Q.push(['improve', 'One thing I will improve', 0, [], []]); }
  A._rep = { q: Q, g: g || [] }; A._st = { done: st.done, found: st.found, can: st.can, tabs: st.tabs, quiz: st.quiz, qn: st.qn, best: st.best, pred: st.pred, exp: st.exp, imp: st.imp, lx: st.lx };
  var r = { id: st.id, student_id: U.id, sim: sim, sim_title: P.title + ' (3D lab)', variables: [], data: data, answers: A, scores: S, score: score, max_score: max, hints: 0, trials: data.length || (st.exam ? 1 : 0), started_at: st.started, updated_at: now() };
  if (st.submitted) r.submitted_at = st.submitted; return r;
}
function worth(st) { return Object.keys(st.tabs || {}).some(function (k) { return st.tabs[k].rows.length; }) || Object.keys(st.quiz || {}).length || st.exam || (st.lx && (st.lx.rep || []).length); }
function keep(st) { try { localStorage.setItem('vl-im-' + C.id, JSON.stringify(st)); } catch (e) {} }
function send() {
  var st = C && C.st, S = window.BVS; if (!st || !U || !S || !S.db || !worth(st)) return Promise.resolve(false);
  if (!st.id) { st.id = uuid(); st.started = now(); keep(st); }
  var r = row(st), sig = JSON.stringify([r.data, r.answers, r.scores, r.submitted_at]); if (sig === last) return Promise.resolve(true); busy = true;
  return S.db.from('sim_attempts').upsert(r).then(function (x) { busy = false;
    if (x.error) { say(/free saved lab/.test(x.error.message || '') ? x.error.message : 'Kept in this browser. We could not reach your account just now.'); return false; }
    last = sig; say((st.submitted ? '✓ Handed in to your teacher. Later changes are saved too.' : '✓ Saved to your lab record at ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + '.'), true);
    if (st.submitted && !ticked) { ticked = true; S.db.rpc('my_todo').then(function (t) { (t.data || []).forEach(function (w) { if (w.state === 'done' || !(w.kind === 'sim' || w.kind === 'link') || String(w.url || '').indexOf('/simulations/' + sim + '/') < 0) return; S.db.from('assignment_done').insert({ assignment_id: w.id, student_id: U.id }).then(function () {}, function () {}); }); }, function () {}); }
    return true; }, function () { busy = false; say('Kept in this browser. We could not reach your account just now.'); return false; });
}
VFE.changed = function (c) { C = c; if (!member || VFE.teacher && !U) return; clearTimeout(timer); timer = setTimeout(send, 2500); };
addEventListener('pagehide', function () { if (timer && C && U) send(); });
VFE.handin = function (b) {
  C = VFE.cur; var w = el('div', 'hand'), m = el('p', 'imsave mute'); m.setAttribute('role', 'status'); w.appendChild(el('h3', null, 'Hand in your work'));
  if (!member) { w.appendChild(el('p', null, 'Create a free account to save your results and hand them in.')); w.appendChild(links()); b.appendChild(w); return; }
  if (!U) { w.appendChild(el('p', null, 'Students press a button here to hand in their work. Nothing is saved from this account.')); b.appendChild(w); return; }
  VFE.UI.btns(w, [[C.st.submitted ? 'Hand in again' : 'Hand in to my teacher', function (q) { if (!worth(C.st)) { m.textContent = 'Record some results or answer the challenge before you hand in.'; return; } var was = C.st.submitted; C.st.submitted = now(); q.disabled = true; m.textContent = 'Handing in…'; clearTimeout(timer); send().then(function (ok) { q.disabled = false; if (!ok) { C.st.submitted = was; m.textContent = m.textContent.replace('Kept in this browser.', 'Not handed in yet. Your work is kept in this browser.'); if (/Handing/.test(m.textContent)) m.textContent = 'Not handed in yet. Try again in a moment.'; } keep(C.st); }); }, 1]]); w.appendChild(m); if (C.st.submitted) m.textContent = '✓ Handed in on ' + new Date(C.st.submitted).toLocaleDateString() + '.'; b.appendChild(w);
};
function links() { var here = encodeURIComponent(location.pathname), r = el('div', 'row', '<a class="btn pri" href="/register/?next=' + here + '">Create a free account</a><a class="btn" href="/login/?next=' + here + '">Sign in</a>'); return r; }
/* visitors: looking is free; recording, answering and the exam ask for an account */
document.addEventListener('click', function (e) {
  if (member || !known && token()) return; var t = e.target.closest && e.target.closest('#pbody .btn.pri, #pbody .opt, #pbody .lx-b, #pbody .lx input, #pbody .lx-partner'); if (!t || t.closest('.lx-coach') || !VFE.cur || !/test|challenge|custom/.test(VFE.cur.step)) return;
  if (t.closest('.hand') || t.textContent === 'Mix them' || t.tagName === 'A') return; e.preventDefault(); e.stopPropagation();
  var c = document.getElementById('card'); c.innerHTML = '<h3>Create a free account to carry on</h3><p>You can look round every place without an account. To record results, answer questions and save your work, create a free account. It takes about a minute.</p>'; var r = links(), x = el('button', 'btn sq', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Close'); x.onclick = function () { c.hidden = true; }; r.appendChild(x); c.appendChild(r); c.hidden = false; r.firstChild.focus();
}, true);
function token() { if (window.BVS && BVS.visitor) return false; try { return Object.keys(localStorage).some(function (k) { return /^sb-.*-auth-token$/.test(k); }); } catch (e) { return false; } }
/* work done on another device comes back when this browser has none */
function restore() {
  var st = C.st; if (worth(st) || st.id) return; BVS.db.from('sim_attempts').select('id,answers,started_at,submitted_at').eq('student_id', U.id).eq('sim', sim).order('updated_at', { ascending: false }).limit(1).then(function (r) { var a = r.data && r.data[0], s = a && a.answers && a.answers._st; if (!s || worth(C.st)) return; Object.keys(s).forEach(function (k) { if (s[k] != null) C.st[k] = s[k]; }); C.st.id = a.id; C.st.started = a.started_at; C.st.submitted = a.submitted_at; keep(C.st); VFE.rerender(); }, function () {});
}
function begin() {
  VFE.start(P.id); var n = 0, iv = setInterval(function () {
    var S = window.BVS; if (++n > 80) { clearInterval(iv); known = true; return; } if (!VFE.cur || !VFE.cur.E || !VFE.cur.step || !S || !S.me) return; clearInterval(iv); C = VFE.cur;
    ask();
    S.me().then(function (me) { known = true; if (!me || !me.user) return; member = true; U = me.user; ask();   // asked again with the sign-in in place, so a slow start never leaves a member locked out
     
      var stu = me.profile && me.profile.account_type === 'student'; if (stu) S.db.rpc('my_level').then(function (r) { var v = (r.data && r.data.level) || ''; if (/^ib-pyp-/.test(v)) location.replace('/simulations/pyptools/'); else lessons(v, v === 'check-all'); }, function () {}); else lessons('', true);   // primary children have their own tools
      if (me.view) U = null; if (me.staff || me.school || me.admin) { teacher(); } else { S.db.rpc('is_class_teacher').then(function (r) { if (r && r.data === true) teacher(); }, function () {}); if (me.parent) U = null; else restore(); }
      if (!/question/.test(VFE.cur.step)) VFE.rerender();
    }, function () { known = true; });
  }, 150);
}
function teacher() { VFE.teacher = true; VFE.rerender(); }
if (document.readyState === 'loading') addEventListener('DOMContentLoaded', begin); else begin();
})();
