/* EduZella Adaptive Lesson Engine: the teacher's view of a lesson, opened from the class page (Lessons tab), without going into the lesson.
   Shown only where the class has a lesson with the engine. It reads the learners of this class only, and only what the database lets this teacher read. */
(function () {
  'use strict';
  var A = '/assets/adaptive/', E = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  function get(f) { var V = '?v=' + BV.adaptive.v; return get[f] = get[f] || new Promise(function (ok, bad) { var s = document.createElement('script'); s.src = A + f + V; s.onload = ok; s.onerror = function () { get[f] = null; s.remove(); bad(); }; document.head.appendChild(s); }); }
  function parts(l) {
    if (!document.querySelector('link[data-ezc]')) { var k = document.createElement('link'); k.rel = 'stylesheet'; k.setAttribute('data-ezc', ''); k.href = A + 'adaptive.css?v=' + BV.adaptive.v; document.head.appendChild(k); }
    return Promise.all([get('core.js').then(function () { return get('teacher.js'); }), get('lessons' + l.url.replace(/\/$/, '') + '.js')]).then(function () { return window.EZLessons[l.external_id]; });
  }
  function load(box, l, o) {
    box.innerHTML = '<section class="ezad"><h3>Learning levels</h3><div><p role="status">Loading your class.</p></div></section>'; var el = box.querySelector('div');
    return parts(l).then(function (D) { return EZTeach.open(el, D, o.db, { kids: o.kids }); }).catch(function () { box.innerHTML = '<p role="status">The learning levels could not be loaded. <button type="button" class="btn sm">Try again</button></p>'; box.querySelector('button').onclick = function () { load(box, l, o); }; });
  }
  window.EZClass = function (body, state, o) {
    var on = BV.adaptive.on, L = o.lessons.filter(function (l) { return on[l.url] === 'on' && o.here.indexOf(l.external_id) >= 0; }), at = body.querySelector('section.panel'), sel = body.querySelector('#lsel'); if (!L.length || !at || body.querySelector('.ezc') || (sel && sel.value !== o.id)) return;   // the tab may have been drawn again while this file was on its way
    var cur = L.filter(function (l) { return l.external_id === o.id; })[0], n;
    if (!cur) {
      n = document.createElement('p'); n.className = 'ezc small'; n.innerHTML = '🧭 <b>See learning levels for:</b> ' + L.map(function (l) { return '<button type="button" class="btn sm" data-ezl="' + E(l.external_id) + '">' + E(l.title) + '</button>'; }).join(' ');
      n.onclick = function (e) { var b = e.target.closest('[data-ezl]'); if (b) { state.ezOpen = 1; o.pick(b.getAttribute('data-ezl')); } };
    } else {
      n = document.createElement('details'); n.className = 'ezc panel'; n.style.gridTemplateColumns = 'minmax(0,1fr)'; n.open = !!state.ezOpen;
      n.innerHTML = '<summary style="cursor:pointer;min-height:44px;display:flex;align-items:center;flex-wrap:wrap;gap:4px 10px"><b>🧭 Learning levels in this lesson</b><span class="small muted">Foundation, Core or Advanced for each idea, who to support, and mix-ups to talk about</span></summary><div data-ezb></div><p class="small muted" style="margin:0"><button type="button" class="btn sm" data-ezr>Refresh</button> Learners can’t see this view of the class.</p>';
      var go = function () { state.ezOpen = n.open ? 1 : 0; if (n.open && !n.ez) { n.ez = 1; load(n.querySelector('[data-ezb]'), cur, o); } };
      n.ontoggle = go; n.querySelector('[data-ezr]').onclick = function () { load(n.querySelector('[data-ezb]'), cur, o); }; if (n.open) go();
    }
    at.parentNode.insertBefore(n, at);
  };
})();
