(function () {
  if (window.__ezLoop) return; window.__ezLoop = 1;
  function E(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var CSS = '.lp{margin:28px auto 8px;max-width:1100px;padding:20px 22px;border-radius:18px;background:#fff;border:1px solid #dbe3ee;box-shadow:0 6px 24px rgba(15,23,42,.06);font-family:inherit;color:#0f172a}' +
    '.lp h2{margin:0 0 2px;font-size:1.25rem;color:#0b1f3a}.lp .lp-sub{margin:0 0 14px;color:#475569;font-size:.95rem}' +
    '.lp ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px}' +
    '.lp li{position:relative;padding:12px 12px 14px;border-radius:14px;background:#f6f9fc;border:1px solid #e2e8f0;display:flex;flex-direction:column;gap:6px;min-width:0}' +
    '.lp li.lp-now{background:#ecfdf5;border-color:#99f6e4}.lp li.lp-none{opacity:.75}' +
    '.lp .lp-k{font-size:.78rem;font-weight:700;color:#0f766e;letter-spacing:.01em}.lp .lp-t{font-weight:700;font-size:.98rem;line-height:1.3;overflow-wrap:anywhere}' +
    '.lp .lp-d{font-size:.86rem;color:#475569;line-height:1.35}.lp .lp-go{margin-top:auto;align-self:flex-start;display:inline-block;padding:8px 12px;border-radius:10px;background:#0b1f3a;color:#fff;font-weight:700;font-size:.88rem;text-decoration:none;border:0;cursor:pointer;font-family:inherit}' +
    '.lp .lp-go:hover,.lp .lp-go:focus-visible{background:#0f766e;outline:2px solid #99f6e4;outline-offset:2px}.lp .lp-go[disabled]{opacity:.6;cursor:default}' +
    '.lp .lp-more{font-size:.84rem}.lp .lp-more a{color:#0f766e}.lp .lp-msg{font-size:.84rem;color:#b45309;min-height:1em}' +
    '@media(max-width:900px){.lp ol{grid-template-columns:1fr 1fr}}@media(max-width:560px){.lp ol{grid-template-columns:1fr}.lp{padding:16px}}' +
    'html[data-theme="dark"] .lp{background:#0f1b2d;border-color:#22344d;color:#e2e8f0}html[data-theme="dark"] .lp h2{color:#e2e8f0}html[data-theme="dark"] .lp li{background:#13243a;border-color:#22344d}' +
    'html[data-theme="dark"] .lp li.lp-now{background:#0d3b36;border-color:#0f766e}html[data-theme="dark"] .lp .lp-sub,html[data-theme="dark"] .lp .lp-d{color:#a8b6c9}html[data-theme="dark"] .lp .lp-k{color:#5eead4}@media print{.lp{display:none}}.lp[hidden]{display:none!important}.st-end .lp{margin:30px 0 28px;max-width:none}';
  function settle(box) {
    var D = document, B = D.body, eye, mark;
    function put() {
      var all = D.querySelectorAll('section.step'), end = D.querySelector('.st-end'), six = D.getElementById('step6') || all[all.length - 1], last = six, i; if (!six) return;
      for (i = 0; i < all.length; i++) if (all[i].parentNode === six.parentNode && six.compareDocumentPosition(all[i]) & 4) last = all[i];
      if (B.classList.contains('st-on')) {
        if (!end) { box.hidden = true; return; }
        if (box.parentNode !== end) end.insertBefore(box, end.querySelector('#rva') || end.querySelector('[data-cover]')); box.hidden = false; return;
      }
      if (box.parentNode !== last.parentNode || !(last.compareDocumentPosition(box) & 4)) last.parentNode.insertBefore(box, last.nextSibling);
      box.hidden = six.classList.contains('sx-hide');
      if (eye && mark !== six) { mark = six; eye.observe(six, { attributes: true, attributeFilter: ['class'] }); }
    }
    if (window.MutationObserver) { eye = new MutationObserver(put); eye.observe(B, { childList: true, attributes: true, attributeFilter: ['class'] }); }
    put();
  }
  function go() {
    var db = window.BV_LDB, steps = document.querySelectorAll('section.step');
    if (!db || !steps.length || document.getElementById('ez-loop')) return;
    var path = location.pathname.replace(/index\.html$/, '');
    db.rpc('loop_next', { p_path: path }).then(function (r) {
      var d = r && r.data; if (!d || !d.topic || document.getElementById('ez-loop')) return;
      var ls = d.lessons || [], at = -1, i; for (i = 0; i < ls.length; i++) if (ls[i].url === path) at = i;
      var nxt = at >= 0 && at < ls.length - 1 ? ls[at + 1] : null, labs = d.labs || [], nq = d.questions || 0, h = '';
      h += '<li class="lp-now"><span class="lp-k">1 · Learn</span><span class="lp-t">This lesson</span><span class="lp-d">' + (at >= 0 ? 'Lesson ' + (at + 1) + ' of ' + ls.length + ' in this topic.' : '') + ' Finish all six steps first.</span></li>';
      if (labs.length) {
        h += '<li><span class="lp-k">2 · Experiment</span><span class="lp-t">' + E(labs[0].title || 'Virtual lab') + '</span><span class="lp-d">Test the idea yourself in the virtual lab.</span>' +
          (labs.length > 1 ? '<span class="lp-more">Also: ' + labs.slice(1).map(function (x) { return '<a href="' + E(x.url) + '">' + E((x.title || 'Virtual lab').split(':')[0]) + '</a>'; }).join(', ') + '</span>' : '') +
          '<a class="lp-go" href="' + E(labs[0].url) + '">Open the lab</a></li>';
      } else h += '<li class="lp-none"><span class="lp-k">2 · Experiment</span><span class="lp-t">No lab for this topic yet</span><span class="lp-d">Go on to the practice questions.</span></li>';
      if (nq >= 5) h += '<li><span class="lp-k">3 · Practise</span><span class="lp-t">' + Math.min(10, nq) + ' questions on this topic</span><span class="lp-d">Marked for you, with feedback on what to revise.</span><span class="lp-msg" role="status"></span><button type="button" class="lp-go" id="lp-prac">Start the questions</button></li>';
      else h += '<li class="lp-none"><span class="lp-k">3 · Practise</span><span class="lp-t">No question set for this topic yet</span><span class="lp-d">Use the questions inside the lesson steps.</span></li>';
      if (d.notes) h += '<li><span class="lp-k">4 · Revise</span><span class="lp-t">Notes: ' + E(d.notes.title) + '</span><span class="lp-d">Read the EduZella Notes for this topic.</span><a class="lp-go" href="' + E(d.notes.url) + '">Open the notes</a></li>';
      else h += '<li class="lp-none"><span class="lp-k">4 · Revise</span><span class="lp-t">No notes for this topic yet</span><span class="lp-d">Look back over your answers in this lesson.</span></li>';
      if (nxt) h += '<li><span class="lp-k">5 · Next lesson</span><span class="lp-t">' + E(nxt.title) + '</span><span class="lp-d">Carry on with the topic.</span><a class="lp-go" href="' + E(nxt.url) + '">Go to the next lesson</a></li>';
      else h += '<li><span class="lp-k">5 · Topic complete</span><span class="lp-t">This is the last lesson of the topic</span><span class="lp-d">Check how ready you are for the exam.</span><a class="lp-go" href="/exams-practice/">Exam Readiness Centre</a></li>';
      var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
      var box = document.createElement('section'); box.id = 'ez-loop'; box.className = 'lp'; box.setAttribute('aria-label', 'What comes next for this topic');
      box.innerHTML = '<h2>What comes next</h2><p class="lp-sub">' + E(d.topic.name) + ' · <a href="/cycle/#' + E(d.topic.id) + '" style="color:#0f766e">Open this topic in LearnLoop</a></p><ol>' + h + '</ol>';
      settle(box);
      var b = box.querySelector('#lp-prac');
      if (b) b.onclick = function () {
        var m = b.parentNode.querySelector('.lp-msg'); b.disabled = true; m.textContent = 'Making your set…';
        db.rpc('practice_make', { topic_ids: [d.topic.id], n: 10, kinds: null, set_title: null, crit: '', diff: null }).then(function (x) {
          if (x.error || !x.data) { m.textContent = (x.error && x.error.message) || 'The set could not be made. Try again.'; b.disabled = false; return; }
          location.href = '/quizzes/#' + x.data;
        });
      };
    });
  }
  function ask() { if (!document.querySelector('section.step')) return; var s = document.createElement('script'); s.src = '/assets/review-ask.js?v=' + (window.BV_VER || '1'); document.head.appendChild(s); }
  function all() { setTimeout(go, 600); setTimeout(ask, 1200); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', all); else all();
})();
