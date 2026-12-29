/* Friendly reminders · EduZella · by George Apidi (28 Dec 2026, migration 750). George: "Any visitor is reminded to sign up after leaving.
   Those signed up but have not started to be reminded to start learning or teaching."
   One small notice at the bottom of the page, never over the whole page:
   - visitor: when they come back to the tab or the site after leaving, or when the mouse leaves for the browser bar. Closed once = never again on this device.
   - member who has not started: one next step (my_start), on the general pages only. It stops for good once they start. Closed = 3 days' rest; closed three times = never again.
   Loaded by site-config.js after the page has opened. A member who has started costs one short database call per device, once.
   Preview without signing in, nothing saved or asked: ?remind=visitor | learner | teacher. window.BV_REMIND = false turns it all off. */
(function () {
  if (window.BVRemind || window.BV_REMIND === false) return;
  try { if (window.top !== window.self) return; } catch (e) { return; }
  var D = document, KEY = 'bvu:remind', MIN = 6e4, DAY = 864e5, FREE = Date.parse('2027-01-05T00:00:00+03:00');   // FREE: the date on the Pricing page
  var path = location.pathname.replace(/index\.html$/, ''), show = (/[?&]remind=(visitor|learner|teacher)\b/.exec(location.search) || [])[1] || '';
  var R = window.BVRemind = { on: true };
  function E(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function js(s) { try { return JSON.parse(s); } catch (e) { return null; } }
  function load() { try { var o = js(localStorage.getItem(KEY)) || {}; o.v = o.v || {}; o.m = o.m || {}; return o; } catch (e) { return { v: { x: 1 }, m: {} }; } }   // storage blocked: stay quiet, "closed" could not be remembered
  function save(fn) { if (show) return; try { var o = load(); fn(o); localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function user() { try { var ks = Object.keys(localStorage), i, o; for (i = 0; i < ks.length; i++) if (/^sb-.*-auth-token$/.test(ks[i])) { o = js(localStorage.getItem(ks[i])); if (o && o.user && o.user.id) return o.user.id; } } catch (e) {} return null; }
  function known() { try { return Object.keys(js(localStorage.getItem('bvu:seen')) || {}).some(function (k) { return k !== 'guest' && k !== 'old'; }); } catch (e) { return false; } }   // somebody has had an account on this device

  var box = null;
  function shown(e) { if (getComputedStyle(e).visibility === 'hidden') return false; for (; e && e.nodeType === 1; e = e.parentNode) if (getComputedStyle(e).display === 'none') return false; return true; }   // the help, search and tools panels stay in the page, hidden by their styles
  function busy() { var a = D.activeElement; return !!(box || D.getElementById('bv-device-ask') || D.getElementById('bv-device-cover') || [].some.call(D.querySelectorAll('[aria-modal="true"],dialog[open]'), shown) || (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) || (a && a.isContentEditable) || D.fullscreenElement); }
  function css() { if (D.getElementById('rmd-css')) return; var s = D.createElement('style'); s.id = 'rmd-css';
    s.textContent = '#bv-remind{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(20px + env(safe-area-inset-bottom,0px));z-index:2147482000;box-sizing:border-box;width:min(440px,calc(100vw - 24px));margin:0;padding:14px 16px;background:#fff;color:#0f172a;border:1px solid #cbd5e1;border-left:5px solid #1d4ed8;border-radius:16px;box-shadow:0 14px 40px rgba(15,23,42,.28);font:500 15px/1.45 "Plus Jakarta Sans",Inter,system-ui,Arial,sans-serif;text-align:start}' +
      '#bv-remind b.h{display:block;font-size:16.5px;line-height:1.3;font-weight:800;padding-inline-end:36px;color:#0f172a;overflow-wrap:anywhere}#bv-remind p{margin:4px 0 0;color:#334155;font-size:15px;line-height:1.45;overflow-wrap:anywhere}#bv-remind .r{display:flex;flex-wrap:wrap;align-items:center;gap:4px 16px;margin-top:10px}' +
      '#bv-remind a.g{display:inline-flex;align-items:center;min-height:44px;padding:0 20px;box-sizing:border-box;border-radius:999px;background:#1d4ed8;color:#fff;font-weight:800;text-decoration:none}#bv-remind a.g:hover{background:#1e3a8a}#bv-remind a.l{display:inline-flex;align-items:center;min-height:44px;font-weight:700;color:#1d4ed8;text-decoration:underline}' +
      '#bv-remind button.x{position:absolute;top:4px;inset-inline-end:4px;width:44px;height:44px;margin:0;padding:0;border:0;border-radius:50%;background:none;color:#334155;font:700 22px/1 system-ui,Arial,sans-serif;cursor:pointer}#bv-remind button.x:hover{background:#f1f5f9}#bv-remind a:focus-visible,#bv-remind button:focus-visible,#bv-remind input:focus-visible{outline:3px solid #f59e0b;outline-offset:2px}' +
      '#bv-remind label{display:flex;align-items:center;gap:8px;min-height:44px;margin:4px 0 0;font-size:14px;font-weight:600;color:#334155;cursor:pointer}#bv-remind label input{width:20px;height:20px;margin:0;flex:none}' +
      '@media (max-width:600px){#bv-remind{bottom:calc(92px + env(safe-area-inset-bottom,0px));padding:12px 14px}}@media (prefers-reduced-motion:no-preference){#bv-remind{animation:rmdin .25s ease-out}@keyframes rmdin{from{opacity:0;transform:translate(-50%,12px)}}}@media print{#bv-remind{display:none}}';
    D.head.appendChild(s); }
  /* o: h heading, p text (escaped by the caller), go [address, words], alt [address, words], tick, onx, ongo, ontick */
  function draw(o) {
    if (busy()) return false; css();
    box = D.createElement('section'); box.id = 'bv-remind'; box.setAttribute('role', 'region'); box.setAttribute('aria-label', 'Reminder');
    box.innerHTML = '<b class="h">' + E(o.h) + '</b><p>' + o.p + '</p><div class="r"><a class="g" href="' + E(o.go[0]) + '">' + E(o.go[1]) + '</a>' + (o.alt ? '<a class="l" href="' + E(o.alt[0]) + '">' + E(o.alt[1]) + '</a>' : '') + '</div>' +
      (o.tick ? '<label><input type="checkbox"> <span>' + E(o.tick) + '</span></label>' : '') + '<button type="button" class="x" aria-label="Close this reminder">×</button>';
    function close() { if (box) box.remove(); box = null; o.onx(); }
    box.querySelector('.x').onclick = close; box.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    box.querySelector('.g').addEventListener('click', o.ongo);
    var t = box.querySelector('input'); if (t) t.onchange = function () { o.ontick(t); };
    D.body.appendChild(box);
    var say = D.createElement('p'); say.setAttribute('role', 'status'); say.style.cssText = 'position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip-path:inset(50%)'; box.appendChild(say);
    setTimeout(function () { say.textContent = 'Reminder: ' + o.h; }, 80);   // read out by a screen reader; the keyboard stays where it was
    return true;
  }
  function free() { return Date.now() < FREE ? ' Everything is free until 5 January 2027.' : ''; }

  /* ---------- visitors ---------- */
  var NOVIS = /^\/(login|register|join|free-trial|verify|stop-emails|admin|staff|school|parent|account|premium|donate|book|demo|contact|safeguarding|privacy|terms|refund|delete-account|messages|live|classroom|exams|quizzes|family|check|certificate|offline)(\/|\.|$)/;
  function visitor(why) {
    var o = load().v, now = Date.now();
    if (!show && (o.x || (o.n || 0) >= 4 || now - (o.at || 0) < DAY || user() || known())) return;
    var ok = draw({ h: why === 'leave' ? 'Before you go: keep your place' : 'Welcome back', p: 'A free account keeps your answers and marks, and shows what to do next.' + E(free()) + ' Students do not need an email.',
      go: ['/register/', 'Join free'], alt: ['/login/', 'I have an account'],
      onx: function () { save(function (s) { s.v.x = 1; }); }, ongo: function () { save(function (s) { s.v.at = Date.now() + 6 * DAY; }); } });
    if (ok) save(function (s) { s.v.n = (s.v.n || 0) + 1; s.v.at = now; });
  }
  function visitors() {
    if (NOVIS.test(path)) return;
    var born = Date.now(), last = load().v.t || 0, hid = 0;
    if (last && born - last > 30 * MIN) setTimeout(function () { visitor('back'); }, 4000);   // came back to the site
    D.addEventListener('visibilitychange', function () {
      if (D.hidden) { hid = Date.now(); save(function (s) { s.v.t = hid; }); }
      else if (hid && Date.now() - hid > 30000) setTimeout(function () { visitor('back'); }, 800);   // left the tab for a while and came back
    });
    window.addEventListener('pagehide', function () { save(function (s) { s.v.t = Date.now(); }); });
    if (window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches) D.documentElement.addEventListener('mouseleave', function (e) { if (e.clientY <= 0 && Date.now() - born > 15000) visitor('leave'); });
  }

  /* ---------- members who have not started ---------- */
  var GEN = /^\/(|learn\/|learning-hub\/|explore\/|lessons\/|catalogue\/|subjects\/|guides\/|library\/|study-notes\/|playlab\/|about\/|app\/|how-it-works\/|help-community\/|my-progress\/|journey\/|mastery\/|messages\/)$/, TEA = /^\/(dashboard\/|teach\/|teaching-schools\/|classroom\/)$/;
  function words(d) {
    var hi = d.name ? 'Hello ' + d.name + ', ' : '', up = function (t) { return hi ? hi + t : t.charAt(0).toUpperCase() + t.slice(1); };
    if (d.role === 'teacher') return d.step === 'invite' ? { h: up('your class is ready for students'), p: 'Share the code of <b>' + E(d.cls) + '</b> with your students. When they join, you can set their first lesson.', go: ['/teach/#classes', 'Get my class code'] }
      : d.step === 'class' ? { h: up('set up your first class'), p: 'Make a class, then share its code with your students.', go: ['/teach/#classes', 'Create my class'] }
      : { h: up('choose the courses you teach'), p: 'Their lessons, question sets and virtual labs then open for you.', go: ['/account/#tcc', 'Choose my courses'] };
    return d.step === 'lesson' && /^\/[^\/]/.test(d.url || '') ? { h: up('your first lesson is ready'), p: '<b>' + E(d.title) + '</b>' + (d.course ? ' (' + E(d.course) + ')' : '') + '. Six short steps, and your work saves by itself.', go: [d.url, 'Start lesson'], alt: ['/learn/', 'See all my lessons'] }
      : d.step === 'choose' ? { h: up('choose your curriculum and level'), p: 'Your lessons, labs and practice questions then open on your dashboard.', go: ['/dashboard/', 'Choose my level'] }
      : { h: up('pick your first lesson'), p: 'Each lesson has six short steps, and your work saves by itself.', go: ['/learn/', 'See my lessons'] };
  }
  function member(id) {
    var k = id.slice(0, 8), CK = 'bv-remind-c';
    if (!GEN.test(path) && !TEA.test(path)) { try { sessionStorage.removeItem(CK); } catch (e) {} return; }   // they may be starting right now: ask again afterwards
    var m = load().m[k] || {}; if (m.ok || (m.x || 0) >= 3 || Date.now() < (m.until || 0)) return;
    var put = function (fn) { save(function (s) { var o = s.m[k] = s.m[k] || {}; fn(o); }); };
    function use(d) {
      if (!d) return; if (d.started) return put(function (o) { o.ok = 1; });
      if (d.role === 'student' && !GEN.test(path)) return;   // the student dashboard has its own start guide (startguide.js)
      var w = words(d), S = window.BVS;
      if (location.pathname === w.go[0].split('#')[0]) delete w.alt;
      w.tick = d.mail ? 'Email me a reminder too (two at most)' : '';
      w.onx = function () { put(function (o) { o.x = (o.x || 0) + 1; o.until = Date.now() + 3 * DAY; }); }; w.ongo = function () { put(function (o) { o.until = Date.now() + DAY; }); try { sessionStorage.removeItem(CK); } catch (e) {} if (w.go[0].split('#')[0] === location.pathname) setTimeout(function () { if (box) { box.remove(); box = null; } }, 50); };
      w.ontick = function (t) { t.disabled = true; S.db.rpc('start_mail_choose', { yes: t.checked }).then(function (r) { t.disabled = false; if (r.error) t.checked = !t.checked; }, function () { t.disabled = false; t.checked = !t.checked; }); try { sessionStorage.removeItem(CK); } catch (e) {} };
      draw(w);
    }
    var c = null; try { c = js(sessionStorage.getItem(CK)); } catch (e) {}
    if (c && c.k === k && Date.now() - c.t < 10 * MIN) return use(c.d);
    (function ask(n) {
      var S = window.BVS; if (!S || !S.db) { if (n < 20) setTimeout(function () { ask(n + 1); }, 300); return; }
      if (S.visitor || (S.viewAs && S.viewAs())) return;   // the admin's previews
      S.db.rpc('my_start').then(function (r) { if (r.error || !r.data) return; try { sessionStorage.setItem(CK, JSON.stringify({ k: k, t: Date.now(), d: r.data })); } catch (e) {} use(r.data); }, function () {});
    })(0);
  }

  function start() {
    if (show === 'visitor') return visitor('back');
    if (show) { var none = function () {}, w = words(show === 'teacher' ? { role: 'teacher', name: 'Amina', step: 'invite', cls: 'Grade 9 Biology' } : { role: 'student', name: 'Amina', step: 'lesson', url: '/learn/', title: 'Cell theory', course: 'IGCSE Biology' }); w.onx = w.ongo = none; return void draw(w); }
    var id = user(); if (id) setTimeout(function () { member(id); }, 2500); else visitors();
  }
  if (D.body) start(); else D.addEventListener('DOMContentLoaded', start);
})();
