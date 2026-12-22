/* EduZella permanent structure, stage 1 (site audit 2, approved by George 22 Dec 2026): one name per tool, one footer, one page
   directory built on the six areas, one logo line, titles without sub-brands, and a Menu button on phones.
   The single place for names: every link whose words are an old name for a tool is shown with the tool's one name.
   Preview: ?s1=1 turns it on in this browser tab (sessionStorage bv-s1), ?s1=0 turns it off. Loaded by bv.js on every page. */
(function () {
  var ON = window.BV_S1 === true;
  try { if (/[?&]s1=1/.test(location.search)) sessionStorage.setItem('bv-s1', '1'); if (/[?&]s1=0/.test(location.search)) sessionStorage.setItem('bv-s1', '0'); var v = sessionStorage.getItem('bv-s1'); if (v) ON = v === '1'; } catch (e) {}
  window.BV_STRUCT_ON = ON;
  if (!ON || window.BV_STRUCT_DONE) return; window.BV_STRUCT_DONE = 1;

  // ---- the six areas, in the order of the top menu (names, addresses, one line each) ----
  var AREAS = [
    { name: 'Learning Centre', icon: '📘', colour: '#2f8bff', pages: [
      ['/learn/', 'Learning Centre', 'Choose your curriculum, level and course'],
      ['/study-notes/', 'EduZella Notes', 'Printable topic notes for every course'],
      ['/subjects/', 'Subject directory', 'Every subject, by curriculum and level'],
      ['/explore/', 'Science Universe', 'Explore science topics visually'],
      ['/guides/', 'Study guides', 'How to study, revise and answer exam questions'],
      ['/playlab/', 'PlayLab', 'Science and maths games'],
      ['/tutor/', 'Science Tutor', 'A guiding question and a hint when you are stuck'],
      ['/careers/', 'Careers & Universities', 'Careers, courses and scholarships']] },
    { name: 'Curricula', icon: '🌍', colour: '#0ea5e9', pages: [
      ['/international-baccalaureate/', 'International Baccalaureate', 'PYP, MYP and Diploma'],
      ['/cambridge-international/', 'Cambridge International', 'Lower Secondary, IGCSE, AS & A Level'],
      ['/edexcel/', 'Pearson Edexcel', 'iLowerSecondary, International GCSE, International A Level'],
      ['/cbe/', 'Kenya CBE', 'Grades 7 to 12 (KICD)']] },
    { name: 'Virtual Labs', icon: '🧪', colour: '#14b8a6', pages: [
      ['/simulations/', 'Virtual Labs', 'Every lab, 2D and 3D'],
      ['/tools/', 'Science Tools', 'Calculator, graph plotter and drawing board'],
      ['/biodata/', 'BioData Lab', 'Real data sets to analyse'],
      ['/lab-results/', 'My lab results', 'Your saved lab work']] },
    { name: 'Exam Readiness Centre', icon: '🎯', colour: '#f97316', pages: [
      ['/exams-practice/', 'Exam Readiness Centre', 'Practise, check readiness and track mastery'],
      ['/quizzes/', 'Question bank', 'Exam-style questions by topic'],
      ['/readiness/', 'Readiness checks', 'Quick checks and mock exams'],
      ['/mastery/', 'Mastery', 'Your mistakes to retry and topics mastered'],
      ['/exams/', 'My exams', 'Exams set by your teacher']] },
    { name: 'Research Hub', icon: '🔬', colour: '#0d9488', pages: [
      ['/projects/', 'Research Hub', 'Five places, each made for one programme'],
      ['/research/', 'IA & Extended Essay Studio', 'IB Diploma internal assessment and extended essay'],
      ['/personal-project/', 'Personal Project', 'IB MYP Personal Project'],
      ['/practical-lab/igcse/', 'Practical Skills Lab', 'Cambridge IGCSE practical skills'],
      ['/practical-lab/a-level/', 'Advanced Practical Skills Lab', 'Cambridge AS & A Level Papers 3 and 5'],
      ['/innovation-studio/', 'Innovation Studio', 'Integrity guide, posters, design and showcase']] },
    { name: 'For Schools', icon: '🏫', colour: '#7c3aed', pages: [
      ['/teaching-schools/', 'For Schools', 'What EduZella gives a school'],
      ['/teach/', 'Teacher Dashboard', 'Your classes, planning and marking'],
      ['/classroom/', 'Classroom', 'Run a lesson in the room'],
      ['/live/', 'Live Lessons', 'Teach online'],
      ['/build/', 'Assessment Studio', 'Make, mark and analyse assessments'],
      ['/school-management/', 'School Management', 'Admissions, fees, timetable and reports'],
      ['/demo/', 'Book a live demo', 'See EduZella with your school']] },
    { name: 'Pricing', icon: '⭐', colour: '#eab308', pages: [
      ['/premium/', 'Pricing', 'Plans for students, families, teachers and schools'],
      ['/tutoring/', 'Private Lessons', 'Book a lesson with a tutor'],
      ['/app/', 'Get the app', 'EduZella on your phone']] },
    { name: 'My account and help', icon: '👤', colour: '#64748b', pages: [
      ['/dashboard/', 'My Dashboard', 'Everything you are working on'],
      ['/parent/', 'Parent Dashboard', 'Your child’s progress'],
      ['/messages/', 'Messages', 'Your teachers and EduZella'],
      ['/account/', 'My Account', 'Profile, programme and settings'],
      ['/help-community/', 'Help & Community', 'Answers, guides and the forum'],
      ['/login/', 'Log in', 'Students, teachers and parents']] }
  ];
  window.BV_AREAS = AREAS;

  // ---- one name per tool: old names (lower case, words only) → the tool's one name, per address ----
  var NAMES = {
    '/tutor/': { 'ai tutor': 'Science Tutor', 'ai science tutor': 'Science Tutor', 'ask the ai tutor': 'Ask the Science Tutor', 'my learning coach': 'Science Tutor' },
    '/coach/': { 'my learning coach': 'Science Tutor: study plan', 'coach': 'Science Tutor: study plan' },
    '/simulations/': { 'virtual labs': 'Virtual Labs', 'virtual lab': 'Virtual Labs', 'virtual science laboratory': 'Virtual Labs', 'virtual lab investigations': 'Virtual Labs', 'simulations': 'Virtual Labs' },
    '/learn/': { 'learning centre': 'Learning Centre', 'lessons and courses': 'Learning Centre' },
    '/projects/': { 'projects and research': 'Research Hub', 'projects & research': 'Research Hub', 'my projects': 'Research Hub' },
    '/research/': { 'research hub': 'IA & Extended Essay Studio', 'eduzella research hub': 'IA & Extended Essay Studio', 'eduvista research hub': 'IA & Extended Essay Studio', 'research hub home': 'IA & Extended Essay Studio', 'research hub: ia and extended essay': 'IA & Extended Essay Studio', 'research hub: ia and extended essay (ib diploma)': 'IA & Extended Essay Studio' },
    '/innovation/': { 'innovation studio': 'Innovation Workspace' },
    '/mastery/': { 'mastery and misconceptions': 'Mastery', 'mastery and mistakes': 'Mastery', 'my mastery': 'Mastery' },
    '/quizzes/': { 'open the question bank': 'Question bank', 'assessment centre': 'Question bank' },
    '/readiness/': { 'exam readiness': 'Readiness checks', 'readiness': 'Readiness checks' },
    '/exams-practice/': { 'exams & practice': 'Exam Readiness Centre', 'exams and practice': 'Exam Readiness Centre' },
    '/teaching-schools/': { 'teaching & schools': 'For Schools', 'teaching and schools': 'For Schools' },
    '/school-management/': { 'for schools': 'School Management', 'school management system': 'School Management' },
    '/school/': { 'school administration': 'My school' },
    '/teach/': { 'teachers': 'Teacher Dashboard' },
    '/tutoring/': { 'private tutoring': 'Private Lessons', 'private learning studio': 'Private Lessons', 'find a private tutor': 'Private Lessons', 'my tutoring': 'Private Lessons' },
    '/book/': { 'book a lesson': 'Book a private lesson' },
    '/games/': { 'games': 'PlayLab', 'playlab games': 'PlayLab' },
    '/playlab/': { 'games': 'PlayLab', 'playlab games': 'PlayLab' },
    '/live/': { 'online lessons': 'Live Lessons', 'live lessons': 'Live Lessons', 'join an online lesson': 'Live Lessons' },
    '/account/': { 'profile and settings': 'My Account', 'account': 'My Account', 'my account': 'My Account' },
    '/messages/': { 'messages and help': 'Messages' },
    '/forum/': { 'discussion forum': 'Forum' },
    '/dashboard/': { 'my dashboard': 'My Dashboard' },
    '/study-notes/': { 'lesson notes': 'EduZella Notes' },
    '/parent/': { 'parents': 'Parent Dashboard' }
  };
  var HREF = { '/library/': '/simulations/#library', '/learning-hub/': '/learn/', '/projects-research/': '/projects/', '/gameverse/': '/playlab/', '/teacher/': '/teach/', '/progress/': '/dashboard/' };
  var words = function (t) { return String(t || '').replace(/[^\w&:()' ]+/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase(); };
  function path(a) { var h = a.getAttribute('href') || ''; if (!h || h.charAt(0) !== '/' || h.charAt(1) === '/') return ''; return h.split('#')[0].split('?')[0]; }
  function rename(a) {
    if (a.__bvn) return; a.__bvn = 1;
    var p = path(a); if (!p) return;
    if (HREF[p]) { a.setAttribute('href', HREF[p] + (a.getAttribute('href').slice(p.length) || '')); p = HREF[p].split('#')[0]; }
    var map = NAMES[p]; if (!map) return;
    // the link's own words, inside its first text-bearing element (a tile's <b>, a card's name) or the link itself
    var el = a.querySelector('b, strong, .nm, .name') || a, nodes = [].filter.call(el.childNodes, function (n) { return n.nodeType === 3 && n.nodeValue.trim(); });
    if (!nodes.length) return; var last = nodes[nodes.length - 1], k = words(last.nodeValue), to = map[k];
    if (!to && nodes.length === 1) { k = words(el.textContent); to = map[k]; }
    if (to) last.nodeValue = last.nodeValue.replace(/\S[\s\S]*\S|\S/, to);
  }
  function sweep(root) { [].forEach.call((root || document).querySelectorAll('a[href^="/"]'), rename); }

  // ---- titles and the logo line: "Page · EduZella", "by BioScienceVista" ----
  function titles() {
    var t = document.title, n = t.replace(/ · EduZella (Notes|Labs|Learn|Schools|Exams|Research)$/, ' · EduZella').replace(/^EduZella Research Hub · /, 'IA & Extended Essay Studio · ');
    if (n !== t) document.title = n;
    var s = document.querySelector('a.brand .bvw > small'); if (s && !s.__bvn) { s.__bvn = 1; s.innerHTML = 'by BioScience&#86;ista'; }
  }

  // ---- the footer: the six areas, then EduZella and Support ----
  var FCOLS = [
    ['Learn', [['/learn/', 'Learning Centre'], ['/study-notes/', 'EduZella Notes'], ['/simulations/', 'Virtual Labs'], ['/exams-practice/', 'Exam Readiness Centre'], ['/projects/', 'Research Hub'], ['/tutor/', 'Science Tutor'], ['/playlab/', 'PlayLab']]],
    ['Schools', [['/teaching-schools/', 'For Schools'], ['/teach/', 'Teacher Dashboard'], ['/classroom/', 'Classroom'], ['/build/', 'Assessment Studio'], ['/school-management/', 'School Management'], ['/demo/', 'Book a live demo']]],
    ['EduZella', [['/about/', 'About'], ['/how-it-works/', 'How it works'], ['/reviews/', 'Reviews'], ['/premium/', 'Pricing'], ['/tutoring/', 'Private Lessons'], ['/careers/', 'Careers & Universities'], ['/app/', 'Get the app'], ['/donate/', 'Donate']]],
    ['Support', [['/help-community/', 'Help & Community'], ['/messages/', 'Contact us'], ['tel:+254702129847', 'Call +254 702 129 847'], ['/privacy/', 'Privacy'], ['/delete-account/', 'Delete account']]]
  ];
  var E = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  function footer() {
    var cols = document.querySelectorAll('footer.site .pf-col'); if (!cols.length || cols[0].parentNode.__bvn) return;
    var box = cols[0].parentNode; box.__bvn = 1;
    var icon = {}; [].forEach.call(document.querySelectorAll('footer.site .pf-col a'), function (a) { var s = a.querySelector('svg'); if (s && !icon[a.getAttribute('href')]) icon[a.getAttribute('href')] = s.outerHTML; });
    var dflt = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="3"/></svg>';
    var html = FCOLS.map(function (c) { return '<nav class="pf-col" aria-label="' + E(c[0]) + '"><h3 class="pf-h">' + E(c[0]) + '</h3><ul>' + c[1].map(function (l) {
      return '<li><a href="' + E(l[0]) + '">' + (icon[l[0]] || dflt) + E(l[1]) + '</a></li>'; }).join('') + '</ul></nav>'; }).join('');
    var first = cols[0]; first.insertAdjacentHTML('beforebegin', html);
    [].forEach.call(cols, function (c) { c.remove(); });
  }

  // ---- the page directory ("All pages") and the phone Menu: the six areas ----
  var CSS = 'html.bvs1 .bv-tile{grid-template-columns:minmax(0,1fr);row-gap:2px;align-items:start}html.bvs1 .bvdir-top input{font-size:16px}' +   /* no icon column; 16px stops phones zooming in on the search box */
    '@media(max-width:480px){html.bvs1 .bv-tiles{grid-template-columns:minmax(0,1fr)}}' +
    '@media(max-width:760px){html.bvs1 #mainnav{display:none!important}html.bvs1 .all-btn{display:inline-flex!important;align-items:center;gap:6px;min-height:44px}}';
  function directory() {
    var dir = document.getElementById('bvdir'), hub = dir && dir.querySelector('.bv-hub'), here = location.pathname;
    if (!hub || hub.__bvn) return false; hub.__bvn = 1;
    hub.innerHTML = AREAS.map(function (g) { return '<section class="bv-grp" style="--k:' + g.colour + '"><h3><span aria-hidden="true">' + g.icon + '</span> ' + E(g.name) + '</h3><div class="bv-tiles">' + g.pages.map(function (p) {
      return '<a class="bv-tile" href="' + E(p[0]) + '"' + (p[0] === here ? ' aria-current="page"' : '') + '><b>' + E(p[1]) + '</b><small>' + E(p[2]) + '</small></a>'; }).join('') + '</div></section>'; }).join('');
    var b = document.querySelector('.all-btn'); if (b) { b.innerHTML = '<span aria-hidden="true">☰</span> ' + (innerWidth <= 760 ? 'Menu' : 'All pages'); b.setAttribute('aria-label', 'Menu: all pages'); }
    return true;
  }

  function run() {
    document.documentElement.classList.add('bvs1');
    if (!document.getElementById('bvs1-css')) { var st = document.createElement('style'); st.id = 'bvs1-css'; st.textContent = CSS; document.head.appendChild(st); }
    titles(); footer(); sweep(); if (!directory()) setTimeout(directory, 400);
  }
  var timer = 0;
  function later() { clearTimeout(timer); timer = setTimeout(function () { sweep(); titles(); directory(); }, 120); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  try { new MutationObserver(later).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
})();
