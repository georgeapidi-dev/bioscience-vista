/* EduZella Adaptive Lesson Engine: the rules (1 Jan 2027, specification by EduZella).
   No screen code and no subject content here, so the same rules serve Biology, Chemistry, Physics and every board.
   Fixed rules, no AI, no network. A learner's level is kept for each idea, never for the person.

   Evidence row: {c: idea, s: score 0 to 1, k: 'start'|'check'|'task'|'lesson'|'written'|'again', h: hints used, a: try number, m: misconception id, f: 1 if very fast, n: item id, t: time}
   What never decides a level on its own: time, how sure the learner feels, and answers marked by key words. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.EZCore = make(); })(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var ORDER = ['foundation', 'core', 'advanced'], NAMES = { foundation: 'Foundation', core: 'Core', advanced: 'Advanced' };
  /* the site already stores support / core / extension; those stored words stay, only the names on the screen change */
  var STORED = { foundation: 'support', core: 'core', advanced: 'extension' }, FROM = { support: 'foundation', core: 'core', extension: 'advanced' };
  var W = { start: .7, check: 1, task: 1, lesson: 1, written: .4, again: 1 }, HINT = [1, .75, .55, .3], KEEP = 400;

  function blank(d) { return { v: 1, lesson: d.id, ev: [], lv: {}, log: [], sure: {}, done: {}, own: null, at: 0 }; }
  function valid(s, d) { return !!(s && s.v === 1 && s.lesson === d.id && Array.isArray(s.ev) && s.lv && typeof s.lv === 'object'); }
  function credit(e) { var s = Math.max(0, Math.min(1, +e.s || 0)); if (s > 0) { s *= HINT[Math.min(3, e.h || 0)]; if ((e.a || 1) > 1) s *= .7; } return s; }
  function weight(e) { var w = W[e.k] || 0; if (e.f && e.s < 1) w *= .5; return w; }   // a very fast wrong answer may be a slip: it counts half, and is asked again
  function rows(s, c) { return s.ev.filter(function (e) { return e.c === c; }); }

  function estimate(s, c) {
    var m = .5, n = 0, R = rows(s, c), clean = 0, last = null, hard = 0, std = 0;
    R.forEach(function (e) { var w = weight(e); m += .42 * w * (credit(e) - m); if (w >= .5) n++; if (e.k !== 'written') { var ok = e.s >= 1 && !e.h && (e.a || 1) === 1; if (ok) clean++; last = ok; if (ok && e.k !== 'start') hard++; if (ok && (e.k === 'task' || e.k === 'again' || e.k === 'lesson')) std++; } });
    return { m: m, n: n, clean: clean, hard: hard, std: std, last: last, rows: R.length };
  }
  /* an open misconception: shown, and not yet followed by a correct answer of the learner's own on the same idea */
  function open(s, c) { var o = {}; rows(s, c).forEach(function (e) { if (e.m) o[e.m] = (o[e.m] || 0) + 1; else if (e.s >= 1 && !e.h && e.k !== 'written') o = {}; }); return o; }
  /* right almost everywhere so far: this learner needs less repetition before a harder problem */
  function strong(s) { var r = s.ev.filter(function (e) { return e.k !== 'written'; }); return r.length >= 5 && r.filter(function (e) { return e.s >= 1 && !e.h && (e.a || 1) === 1; }).length / r.length >= .95; }
  function missedStart(s, c) { var r = rows(s, c).filter(function (e) { return e.k === 'start'; }); return r.length > 0 && r.every(function (e) { return e.s < 1; }); }

  function decide(s, d, c, was) {
    var cur = was || level(s, c, d), e = estimate(s, c), o = open(s, c), reps = Object.keys(o).some(function (k) { return o[k] >= 2; }), idea = d.ideas[c] || {};
    var linked = missedStart(s, c) && (idea.needs || []).concat(idea.with || []).some(function (x) { return missedStart(s, x); });
    if (cur !== 'foundation') {
      if (reps && e.m < .6) return ['foundation', 'The same mix-up came up twice, so the next activity takes it one step at a time.'];
      if (e.n >= 2 && e.m < .4) return ['foundation', 'Two or more answers on this idea are not there yet, so you get steps and a worked example next.'];
      if (e.rows && linked && e.m < .45) return ['foundation', 'Your start check shows this idea is new to you, so we build it up step by step.'];
    }
    if (cur === 'foundation' && e.last && e.hard >= 1 && e.m >= .5) return ['core', 'You answered a new question on your own, without hints, so you are ready for the standard activity.'];
    if (cur === 'core' && e.m >= .74 && e.clean >= (strong(s) ? 2 : 3) && e.std >= (strong(s) ? 1 : 2) && e.last && !Object.keys(o).length) return ['advanced', 'You answered several questions correctly on your own, so you get a harder problem next.'];
    if (cur === 'advanced' && (e.m < .6 || reps)) return ['core', 'This one was hard. The standard activity comes next, then you can try again.'];
    return [cur, ''];
  }

  /* add evidence; returns the moves it caused. hold = the teacher fixed the level, or the learner chose it */
  function add(s, d, e, hold) {
    e = { c: e.c, s: Math.max(0, Math.min(1, +e.s || 0)), k: e.k || 'check', h: e.h || 0, a: e.a || 1, m: e.m || undefined, f: e.f ? 1 : undefined, n: e.n || undefined, t: e.t || Date.now() };
    if (!d.ideas[e.c]) return [];
    var start = level(s, e.c, d);
    s.ev.push(e); if (s.ev.length > KEEP) s.ev.splice(0, s.ev.length - KEEP); s.at = e.t; var out = [];
    Object.keys(d.ideas).forEach(function (c) {
      if (c !== e.c && !(d.ideas[c].needs || []).concat(d.ideas[c].with || []).includes(e.c)) return;
      if (c !== e.c && !rows(s, c).length) return;
      var was = s.lv[c] || (c === e.c ? start : level(s, c, d)), r = decide(s, d, c, was);
      if (r[0] === was) { if (c === e.c && !s.lv[c] && was !== 'core') s.lv[c] = was; return; } if (hold && hold(c, r[0])) return;
      s.lv[c] = r[0]; var m = { c: c, from: was, to: r[0], why: r[1], t: e.t }; s.log.push(m); if (s.log.length > 60) s.log.shift(); out.push(m);
    });
    return out;
  }
  function choose(s, c, to, by, d) { if (ORDER.indexOf(to) < 0) return; var was = level(s, c, d); if (was === to) return; s.lv[c] = to; s.log.push({ c: c, from: was, to: to, why: by === 'teacher' ? 'Your teacher set this level.' : 'You chose this level.', by: by || 'learner', t: Date.now() }); }
  /* an idea that has not been checked yet starts where the ideas it builds on have got to */
  function level(s, c, d) { if (s.lv[c]) return s.lv[c]; var n = d && d.ideas[c] && d.ideas[c].needs || []; if (d && n.length && !rows(s, c).some(function (e) { return e.k !== 'written'; })) { if (strong(s) && n.every(function (x) { return level(s, x, d) === 'advanced'; })) return 'advanced'; if (n.every(function (x) { return s.lv[x] === 'foundation'; })) return 'foundation'; } return 'core'; }
  function lowest(s, ids, d) { return ids.reduce(function (a, c) { var l = level(s, c, d); return ORDER.indexOf(l) < ORDER.indexOf(a) ? l : a; }, 'advanced'); }

  /* how sure: never changes a level. It decides only what the learner is offered */
  function sureNote(sure, right) { if (sure === 3 && !right) return 'recheck'; if (sure === 1 && right) return 'again'; return ''; }

  /* what a learner can do with each idea and objective, in words that do not label the learner */
  function status(s, c) { var e = estimate(s, c), o = open(s, c); if (!e.rows) return { id: 'none', t: 'Not checked yet', p: 0 }; var p = Math.round(100 * e.m);
    if (!Object.keys(o).length && e.m >= .7 && e.clean >= 2) return { id: 'secure', t: 'Secure', p: p }; if (e.m >= .5) return { id: 'near', t: 'Nearly there', p: p }; return { id: 'next', t: 'Work on this next', p: p }; }
  function objective(s, d, o) { var cs = Object.keys(d.ideas).filter(function (c) { return d.ideas[c].obj === o; }), st = cs.map(function (c) { return status(s, c); }), seen = st.filter(function (x) { return x.id !== 'none'; });
    var p = seen.length ? Math.round(seen.reduce(function (a, x) { return a + x.p; }, 0) / cs.length) : 0, id = !seen.length ? 'none' : seen.length === cs.length && st.every(function (x) { return x.id === 'secure'; }) ? 'secure' : st.some(function (x) { return x.id === 'next'; }) ? 'next' : 'near';
    return { id: id, t: { none: 'Not checked yet', secure: 'Secure', near: 'Nearly there', next: 'Work on this next' }[id], p: p, ideas: cs, checked: seen.length }; }

  /* the next thing to do: an open mix-up first, then an idea that is not there yet (the ideas it needs come first), then something stretching */
  function next(s, d) {
    var L = [], C = Object.keys(d.ideas), depth = function (c) { return (d.ideas[c].needs || []).reduce(function (a, x) { return Math.max(a, 1 + depth(x)); }, 0); };
    C.forEach(function (c) { var o = Object.keys(open(s, c)), x = status(s, c);
      if (o.length) L.push({ c: c, r: 0 + depth(c) / 10, kind: 'fix', m: o[o.length - 1], why: 'One mix-up is still open here.' });
      else if (x.id === 'next') L.push({ c: c, r: 1 + depth(c) / 10, kind: 'build', why: 'Your answers show this idea needs one more go.' });
      else if (x.id === 'none') L.push({ c: c, r: 2 + depth(c) / 10, kind: 'check', why: 'You have not been checked on this yet.' });
      else if (x.id === 'near') L.push({ c: c, r: 3 + depth(c) / 10, kind: 'practise', why: 'One more correct answer on your own makes this secure.' });
      else if (!s.done['x:' + c]) L.push({ c: c, r: 4 + depth(c) / 10, kind: 'stretch', why: 'This is secure, so a harder problem is open to you.' }); });
    return L.sort(function (a, b) { return a.r - b.r; });
  }
  /* the short record a teacher reads: ids and levels only, never what the learner wrote */
  function summary(s, d) { var o = {}; Object.keys(d.ideas).forEach(function (c) { var x = status(s, c); o[c] = { level: level(s, c, d), status: x.id, p: x.p, mix: Object.keys(open(s, c)) }; }); return o; }
  /* two devices: the evidence of both is joined, nothing is lost */
  function merge(a, b, d) { if (!valid(a, d)) return valid(b, d) ? b : blank(d); if (!valid(b, d)) return a; var k = {}, out = JSON.parse(JSON.stringify(a.at >= b.at ? a : b)), other = a.at >= b.at ? b : a;
    out.ev.forEach(function (e) { k[e.t + e.c + e.n] = 1; }); other.ev.forEach(function (e) { if (!k[e.t + e.c + e.n]) out.ev.push(e); }); out.ev.sort(function (x, y) { return x.t - y.t; }); out.ev = out.ev.slice(-KEEP);
    Object.keys(other.done || {}).forEach(function (x) { out.done[x] = out.done[x] || other.done[x]; }); return out; }

  return { strong: strong, ORDER: ORDER, NAMES: NAMES, STORED: STORED, FROM: FROM, blank: blank, valid: valid, add: add, decide: decide, estimate: estimate, open: open, choose: choose, level: level, lowest: lowest, sureNote: sureNote, status: status, objective: objective, next: next, summary: summary, merge: merge };
});
