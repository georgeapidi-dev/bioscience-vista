/* Spoken audio in the reader's chosen language (29 Nov 2026): when the page language is not English, each piece of speech is
   first translated by the page's Google Translate (the same machine translation as the page) and then spoken with a voice for
   that language, if the device has one. Utterances flagged bvNative already hold translated page text. */
(function () {
  if (window.__bvtts || !('speechSynthesis' in window)) return; window.__bvtts = true;
  function lang() { try { return localStorage.getItem('bv-lang') || 'en'; } catch (e) { return 'en'; } }
  function voiceFor(code) { var v = speechSynthesis.getVoices(), c = code.toLowerCase(), s = c.slice(0, 2);
    return v.filter(function (x) { return x.lang.toLowerCase().replace('_', '-') === c; })[0] || v.filter(function (x) { return x.lang.toLowerCase().slice(0, 2) === s; })[0] || null; }
  var box = null;
  function translate(text, cb) {
    if (!box) { box = document.createElement('div'); box.setAttribute('aria-hidden', 'true'); box.style.cssText = 'position:absolute;left:-9999px;top:0;width:600px'; document.body.appendChild(box); }
    var el = document.createElement('p'); el.textContent = text; box.appendChild(el);
    var t0 = Date.now();
    (function poll() {
      var now = (el.textContent || '').trim();
      if ((now && now !== text.trim()) || Date.now() - t0 > 1600) { el.remove(); cb(now || text); return; }
      setTimeout(poll, 120);
    })();
  }
  var orig = speechSynthesis.speak.bind(speechSynthesis);
  speechSynthesis.speak = function (u) {
    var L = lang();
    if (L === 'en') { if (!u.lang) u.lang = 'en-GB'; return orig(u); }
    u.lang = L; var v = voiceFor(L); if (v) u.voice = v;
    if (u.bvNative) return orig(u);
    translate(u.text, function (t) { u.text = t; orig(u); });
  };
})();

/* BioScienceVista Virtual Laboratory engine · by BioScienceVista
   One lab = one spec object passed to VLab.mount(spec). The engine draws the seven lab sections
   (background, plan, experiment, results, analyse, evaluate, about the model), keeps the results table,
   draws graphs on <canvas>, exports CSV, gives rule-based feedback (no AI needed) and saves the work
   to the student's BioScienceVista account when they are signed in. */
(function () {
  var COL = ['#0072B2', '#D55E00', '#009E73', '#CC79A7', '#E69F00', '#56B4E9', '#000000'];   // Okabe–Ito: safe for colour-blind readers
  function E(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fx(v, d) { if (v == null || v === '' || isNaN(v)) return ''; return (+v).toFixed(d == null ? 2 : d); }
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }

  var CSS = '.vl{--vl-line:#d6dde6;--vl-soft:#f4f7fb;--vl-acc:#0f766e;display:grid;gap:14px}' +
    '.vl-tabs{display:flex;gap:6px;flex-wrap:wrap;padding:6px 0}' +
    '.vl-tabs button{border:1px solid var(--vl-line);background:#fff;border-radius:999px;padding:7px 14px;font:inherit;font-size:.92rem;cursor:pointer;color:inherit}' +
    '.vl-tabs button[aria-selected=true]{background:var(--vl-acc);color:#fff;border-color:var(--vl-acc)}' +
    '.vl-sec{display:none}.vl-sec.on{display:grid;gap:12px}.vl-card{border:1px solid var(--vl-line);border-radius:14px;padding:14px 16px;background:#fff}' +
    '.vl-card h3{margin:.1em 0 .5em}.vl-two{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(260px,1fr);gap:14px}@media(max-width:820px){.vl-two{grid-template-columns:minmax(0,1fr)}}.vl-card{min-width:0}' +
    '.vl-ctl{display:grid;gap:10px}.vl-ctl label{display:grid;gap:3px;font-size:.92rem}.vl-ctl output{font-weight:700;color:var(--vl-acc)}' +
    '.vl-ctl input[type=range]{width:100%}.vl-ctl select{padding:6px;border-radius:8px;border:1px solid var(--vl-line);font:inherit}' +
    '.vl-btns{display:flex;gap:8px;flex-wrap:wrap}.vl-btn{border:1px solid var(--vl-line);background:#fff;border-radius:999px;padding:8px 16px;font:inherit;font-weight:600;cursor:pointer;color:inherit}' +
    '.vl-btn.main{background:var(--vl-acc);border-color:var(--vl-acc);color:#fff}.vl-btn:disabled{opacity:.55;cursor:not-allowed}.vl-btn:focus-visible,.vl-tabs button:focus-visible{outline:3px solid #1d4ed8;outline-offset:2px}' +
    '.vl-bar{position:sticky;top:0;z-index:5;background:var(--vl-card,#fff);padding:4px 0 8px;margin-bottom:6px;border-bottom:1px solid var(--vl-line)}.vl-bar .vl-btns{margin:0}.vl-bar .vl-note{margin:6px 0 0;min-height:1.2em}' +
    '.vl-stage{width:100%;display:block;border-radius:12px;background:var(--vl-soft)}' +
    '#vl-stage{position:relative;overflow:hidden;border-radius:14px;touch-action:pan-y}#vl-stage>.vg-in{transform-origin:0 0;transition:transform .18s ease-out}#vl-stage.vg-zoomed{touch-action:none;cursor:grab}' +
    '#vl-stage svg{shape-rendering:geometricPrecision;filter:drop-shadow(0 2px 3px rgba(15,23,42,.10))}' +
    '#vl-stage svg [data-tip],#vl-stage svg text{cursor:help}#vl-stage svg .vg-hi{filter:drop-shadow(0 0 4px #f59e0b) drop-shadow(0 0 2px #f59e0b)}' +
    '.vg-bar{position:relative;z-index:3;display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end;margin:0 0 6px}.vg-bar button{width:34px;height:34px;border-radius:10px;border:1px solid #cbd5e1;background:rgba(255,255,255,.92);font:600 16px system-ui;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.08)}.vg-bar button[aria-pressed=true]{background:#0f766e;color:#fff}' +
    '.vg-pin{position:absolute;z-index:2;transform:translate(-50%,-100%);background:#fef3c7;border:2px solid #f59e0b;border-radius:10px 10px 10px 2px;padding:3px 8px;font:600 13px system-ui;max-width:180px;cursor:pointer}' +
    '.vg-tip{position:absolute;z-index:4;pointer-events:none;background:#0f172a;color:#fff;border-radius:8px;padding:5px 9px;font:600 13px system-ui;max-width:240px}' +
    '#vl-stage:fullscreen{background:#fff;padding:12px;overflow:auto}#vl-stage:fullscreen>.vg-in{max-width:1200px;margin:auto}' +
    '.vl-read div.vg-flash{animation:vgf .7s ease-out}@keyframes vgf{0%{background:#fde68a}100%{background:var(--vl-soft)}}@media (prefers-reduced-motion:reduce){.vl-read div.vg-flash{animation:none}#vl-stage>.vg-in{transition:none}}' +
    '.vg-mini{width:100%;height:190px;display:block;margin-top:8px}.vl-chart{width:100%;height:280px;display:block}' +
    '.vl-read{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px}.vl-read div{background:var(--vl-soft);border-radius:10px;padding:8px 10px}.vl-read b{display:block;font-size:1.15rem}.vl-read span{font-size:.8rem;color:#475569}' +
    '.vl-tbl{width:100%;border-collapse:collapse;font-size:.9rem}.vl-tbl th,.vl-tbl td{border:1px solid var(--vl-line);padding:5px 8px;text-align:center}.vl-tbl th{background:var(--vl-soft)}.vl-tw{overflow-x:auto}' +
    '.vl-lv{justify-self:start;font-size:.8rem;font-weight:700;border:1.5px solid;border-radius:999px;padding:2px 10px}.vl-qh:empty{display:none}' +
    '.vl-q{display:grid;gap:6px;border-top:1px solid var(--vl-line);padding-top:10px}.vl-q textarea,.vl-q input{width:100%;font:inherit;padding:8px;border-radius:8px;border:1px solid var(--vl-line);box-sizing:border-box}' +
    '.vl-fb ul.vl-pts{list-style:none;margin:6px 0 0;padding:0;display:grid;gap:3px}.vl-pts li{display:grid;grid-template-columns:20px 1fr;gap:6px}.vl-pts li.ok::before{content:"✓";font-weight:800;color:#15803d}.vl-pts li.miss::before{content:"✗";font-weight:800;color:#b91c1c}.vl-pts li.warn::before{content:"⚠";color:#b45309}' +
    '.vl-meter{display:inline-flex;gap:4px;vertical-align:middle;margin-left:8px}.vl-meter i{width:11px;height:11px;border-radius:50%;border:2px solid #15803d;display:inline-block}.vl-meter i.on{background:#15803d}.vl-meter.part i{border-color:#b45309}.vl-meter.part i.on{background:#b45309}.vl-meter.no i{border-color:#b91c1c}' +
    '.vl-prog{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:6px 0 10px;padding:8px 10px;border:1px solid #dce3ec;border-radius:14px}.vl-ring{width:42px;height:42px;position:relative;flex:none}.vl-ring svg{width:42px;height:42px;transform:rotate(-90deg);display:block}.vl-ring circle{fill:none;stroke-width:5}.vl-ring .t{stroke:#dce3ec}.vl-ring .v{stroke:#0d9488;stroke-linecap:round;transition:stroke-dashoffset .35s}.vl-ring b{position:absolute;inset:0;display:grid;place-items:center;font-size:.66rem;font-weight:800}' +
    '.vl-tiles{display:flex;flex-wrap:wrap;gap:6px}.vl-tile{min-width:34px;height:34px;border-radius:10px;border:2px solid #cbd5e1;background:#fff;color:inherit;font:800 .85rem/1 inherit;cursor:pointer}.vl-tile.good{background:#15803d;border-color:#15803d;color:#fff}.vl-tile.part{background:#b45309;border-color:#b45309;color:#fff}.vl-tile.no{background:#b91c1c;border-color:#b91c1c;color:#fff}.vl-tile.has{border-color:#0d9488}' +
    '@media(prefers-reduced-motion:reduce){.vl-ring .v{transition:none}}' +
    '.vl-fb{border-radius:10px;padding:8px 10px;font-size:.92rem}.vl-fb.good{background:#e7f6ec}.vl-fb.part{background:#fff7e0}.vl-fb.no{background:#fdecec}' +
    '.vl-hint{background:#eef5ff;border-radius:10px;padding:8px 10px;font-size:.92rem}.vl-note{font-size:.85rem;color:#475569}.vl-tags{display:flex;gap:6px;flex-wrap:wrap}.vl-tags span{background:var(--vl-soft);border-radius:999px;padding:3px 10px;font-size:.8rem}' +
    '.vl-save{font-size:.85rem;color:#475569}.vl ul{margin:.2em 0;padding-left:1.2em}.vl-legend{display:flex;gap:12px;flex-wrap:wrap;font-size:.85rem}.vl-legend i{display:inline-block;width:14px;height:4px;border-radius:2px;margin-right:5px;vertical-align:middle}';

  /* ---------- graph on canvas ---------- */
  function niceStep(range) { var p = Math.pow(10, Math.floor(Math.log10(range || 1))), r = range / p; return (r < 1.5 ? 1 : r < 3.5 ? 2 : r < 7.5 ? 5 : 10) * p; }
  function ticks(lo, hi) { var st = niceStep((hi - lo) / 5) || 1, out = [], s = Math.ceil(lo / st) * st; for (var v = s; v <= hi + st * 1e-6; v += st) out.push(+v.toFixed(10)); return out; }
  function chart(cv, o) {   // o: {xLabel, yLabel, series:[{name, pts:[[x,y]], line, dots, dash, color}], xmin, xmax, ymin, ymax, marks:[{x,label}]}
    var dpr = window.devicePixelRatio || 1, W = cv.clientWidth || 600, H = cv.clientHeight || 280;
    cv.width = W * dpr; cv.height = H * dpr; var c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
    var all = []; o.series.forEach(function (s) { all = all.concat(s.pts); (s.err || []).forEach(function (e, k) { var p = s.pts[k]; if (p && e) all.push([p[0], p[1] + e], [p[0], p[1] - e]); }); });
    var xs = all.map(function (p) { return p[0]; }), ys = all.map(function (p) { return p[1]; });
    var x0 = o.xmin != null ? o.xmin : Math.min.apply(null, xs.concat([0])), x1 = o.xmax != null ? o.xmax : Math.max.apply(null, xs.concat([1]));
    var y0 = o.ymin != null ? o.ymin : Math.min.apply(null, ys.concat([0])), y1 = o.ymax != null ? o.ymax : Math.max.apply(null, ys.concat([1]));
    if (x1 === x0) x1 = x0 + 1; if (y1 === y0) y1 = y0 + 1;
    if (o.ymax == null) y1 += (y1 - y0) * 0.08;
    var L = 58, R = 14, T = 12, B = 44, pw = W - L - R, ph = H - T - B;
    function X(v) { return L + (v - x0) / (x1 - x0) * pw; } function Y(v) { return T + ph - (v - y0) / (y1 - y0) * ph; }
    c.font = '12px system-ui,Arial'; c.fillStyle = '#334155'; c.strokeStyle = '#e2e8f0'; c.lineWidth = 1;
    ticks(x0, x1).forEach(function (v) { c.beginPath(); c.moveTo(X(v), T); c.lineTo(X(v), T + ph); c.stroke(); c.textAlign = 'center'; c.fillText(+v.toPrecision(6), X(v), T + ph + 16); });
    ticks(y0, y1).forEach(function (v) { c.beginPath(); c.moveTo(L, Y(v)); c.lineTo(L + pw, Y(v)); c.stroke(); c.textAlign = 'right'; c.fillText(+v.toPrecision(6), L - 6, Y(v) + 4); });
    c.strokeStyle = '#334155'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(L, T); c.lineTo(L, T + ph); c.lineTo(L + pw, T + ph); c.stroke();
    c.textAlign = 'center'; c.fillText(o.xLabel || '', L + pw / 2, H - 6);
    c.save(); c.translate(14, T + ph / 2); c.rotate(-Math.PI / 2); c.fillText(o.yLabel || '', 0, 0); c.restore();
    (o.marks || []).forEach(function (m) { c.strokeStyle = '#94a3b8'; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(X(m.x), T); c.lineTo(X(m.x), T + ph); c.stroke(); c.setLineDash([]); c.fillStyle = '#475569'; c.textAlign = 'left'; c.fillText(m.label, X(m.x) + 4, T + 12); });
    c.save(); c.beginPath(); c.rect(L, T - 2, pw + 2, ph + 4); c.clip();
    o.series.forEach(function (s, i) {
      var col = s.color || COL[i % COL.length]; c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 2.2;
      var pts = s.pts.slice(); if (s.sort) pts.sort(function (a, b) { return a[0] - b[0]; });
      if (s.line !== false && !s.bar && pts.length > 1) { c.setLineDash(s.dash ? [6, 4] : []); c.beginPath(); pts.forEach(function (p, k) { k ? c.lineTo(X(p[0]), Y(p[1])) : c.moveTo(X(p[0]), Y(p[1])); }); c.stroke(); c.setLineDash([]); }
      if (s.bar) pts.forEach(function (p) { c.globalAlpha = 0.85; c.fillRect(X(p[0]) - 18, Y(p[1]), 36, Y(Math.max(y0, 0)) - Y(p[1])); c.globalAlpha = 1; });
      if (s.err) s.pts.forEach(function (p, k) { var e = s.err[k]; if (!e) return; c.lineWidth = 1.4; c.beginPath(); c.moveTo(X(p[0]), Y(p[1] - e)); c.lineTo(X(p[0]), Y(p[1] + e)); c.moveTo(X(p[0]) - 5, Y(p[1] - e)); c.lineTo(X(p[0]) + 5, Y(p[1] - e)); c.moveTo(X(p[0]) - 5, Y(p[1] + e)); c.lineTo(X(p[0]) + 5, Y(p[1] + e)); c.stroke(); c.lineWidth = 2.2; });
      if (s.fit) { c.setLineDash([7, 5]); c.beginPath(); c.moveTo(X(x0), Y(s.fit.m * x0 + s.fit.b)); c.lineTo(X(x1), Y(s.fit.m * x1 + s.fit.b)); c.stroke(); c.setLineDash([]); }
      if (s.dots) pts.forEach(function (p) { c.beginPath(); c.arc(X(p[0]), Y(p[1]), 4, 0, 7); c.fill(); });
    });
    c.restore();
    cv.setAttribute('aria-label', (o.yLabel || '') + ' against ' + (o.xLabel || '') + '. ' + o.series.map(function (s) { return (s.name ? s.name + ': ' : '') + s.pts.length + ' points'; }).join('; '));
  }
  function legend(series) { return '<div class="vl-legend">' + series.filter(function (s) { return s.name; }).map(function (s, i) { return '<span><i style="background:' + (s.color || COL[i % COL.length]) + '"></i>' + E(s.name) + '</span>'; }).join('') + '</div>'; }

  /* ---------- rule-based marking ---------- */
  function norm(t) { return String(t || '').toLowerCase().replace(/[‘’]/g, "'").replace(/\s+/g, ' '); }
  function markRules(ans, q, ctx) {
    var a = norm(ans), got = 0, notes = [], tips = [];
    if (!a.trim()) return { score: 0, fb: 'No answer yet.' };
    if (q.number) {   // numeric answer: {value(ctx) or value, tol (fraction), unit}
      var want = typeof q.number.value === 'function' ? q.number.value(ctx) : q.number.value, m = a.match(/-?\d+(\.\d+)?(e-?\d+)?/);
      if (want == null || isNaN(want)) return { score: 0, fb: q.number.missing || 'Collect the data first, then answer.' };
      if (!m) return { score: 0, fb: 'Give a number' + (q.number.unit ? ' in ' + q.number.unit : '') + '.' };
      var v = +m[0], ok = Math.abs(v - want) <= Math.abs(want) * (q.number.tol || 0.05) + (q.number.abs || 0);
      if (ok) { got = q.marks; notes.push('Correct: about ' + fx(want, q.number.dp == null ? 2 : q.number.dp) + (q.number.unit ? ' ' + q.number.unit : '') + '.'); }
      else tips.push(q.number.hint || 'Check your working: the value from your data is about ' + fx(want, q.number.dp == null ? 2 : q.number.dp) + (q.number.unit ? ' ' + q.number.unit : '') + '.');
      if (ok && q.number.unit && q.number.needUnit && a.indexOf(q.number.unitKey || q.number.unit.toLowerCase()) < 0) { got = Math.max(0, got - 1); tips.push('Include the unit (' + q.number.unit + ').'); }
    }
    (q.points || []).forEach(function (p) {   // each point: {re: [regex], marks, ok: 'text', miss: 'tip'}
      var hit = p.re.some(function (r) { return r.test(a); });
      if (hit) { got += p.marks || 1; if (p.ok) notes.push(p.ok); } else if (p.miss) tips.push(p.miss);
    });
    (q.wrong || []).forEach(function (w) { if (w.re.test(a)) { tips.unshift('⚠ ' + w.msg); if (w.minus) got -= w.minus; } });
    got = Math.max(0, Math.min(q.marks, got));
    return { score: got, notes: notes, tips: tips, fb: (notes.length ? '✓ ' + notes.join(' ✓ ') : '') + (tips.length ? (notes.length ? '<br>' : '') + '➜ ' + tips.join('<br>➜ ') : '') };
  }

  /* ---------- the lab ---------- */
  function mount(host, spec) {
    if (!document.getElementById('vl-css')) { var st = document.createElement('style'); st.id = 'vl-css'; st.textContent = CSS; document.head.appendChild(st); }
    var KEY = 'vl-' + spec.id, saved = store(KEY) || {};
    if (!saved.id) setTimeout(function () {   // nothing in this browser: if the student saved this lab on another device, bring it back
      var B = window.BVS; if (!B || !B.db || store(KEY)) return;
      B.db.auth.getSession().then(function (r) { var u = r.data && r.data.session && r.data.session.user; if (!u) return;
        B.db.from('sim_attempts').select('id,data,answers,scores,variables,hints,started_at,submitted_at').eq('student_id', u.id).eq('sim', spec.id).order('updated_at', { ascending: false }).limit(1).then(function (x) {
          var a = (x.data || [])[0]; if (!a || store(KEY)) return; var ans = Object.assign({}, a.answers || {}), hyp = ans._hypothesis || ''; delete ans._hypothesis;
          store(KEY, { id: a.id, trials: Array.isArray(a.data) ? a.data : [], answers: ans, hyp: hyp, scores: a.scores || {}, log: Array.isArray(a.variables) ? a.variables : [], hints: a.hints || 0, started: a.started_at, submitted: a.submitted_at });
          mount(host, spec);
        });
      }).catch(function () {});
    }, 800);
    var S = { trials: saved.trials || [], answers: saved.answers || {}, hyp: saved.hyp || '', hints: saved.hints || 0, log: saved.log || [], scores: saved.scores || {}, started: saved.started || new Date().toISOString(), submitted: saved.submitted || null, id: saved.id || (crypto.randomUUID ? crypto.randomUUID() : String(Date.now())) };
    var SECS = [['bg', '1 Background'], ['plan', '2 Plan'], ['exp', '3 Experiment'], ['res', '4 Results'], ['an', '5 Analyse'], ['ev', '6 Evaluate'], ['model', 'About the model']];
    var ctl = spec.controls || [];
    host.innerHTML = '<div class="vl">' +
      '<div class="vl-tags">' + (spec.tags || []).map(function (t) { return '<span>' + E(t) + '</span>'; }).join('') + '</div>' +
      '<nav class="vl-tabs" role="tablist" aria-label="Lab sections">' + SECS.map(function (s, i) { return '<button type="button" role="tab" data-s="' + s[0] + '" aria-selected="' + (i === 0) + '">' + s[1] + '</button>'; }).join('') + '</nav>' +
      // 1 background
      '<section class="vl-sec on" data-sec="bg"><div class="vl-card"><h3>Scientific background</h3>' + spec.background + '</div>' +
      '<div class="vl-card"><h3>Learning objectives</h3><ul>' + spec.objectives.map(function (o) { return '<li>' + E(o) + '</li>'; }).join('') + '</ul></div></section>' +
      // 2 plan
      '<section class="vl-sec" data-sec="plan"><div class="vl-card"><h3>Research question</h3><p><b>' + E(spec.rq) + '</b></p>' +
      '<label class="vl-q"><span class="vl-lv" style="background:#eff6ff;color:#1d4ed8;border-color:#1d4ed8">🎯 Core</span><span><b>Your hypothesis.</b> ' + E(spec.hypPrompt || 'Write a prediction and give a scientific reason: "If … then … because …"') + '</span><textarea id="vl-hyp" rows="3">' + E(S.hyp) + '</textarea></label><div id="vl-hyph"></div><div id="vl-hypfb"></div>' +
      '<div class="vl-btns"><button class="vl-btn" type="button" id="vl-hypchk">Check my hypothesis</button><button class="vl-btn" type="button" id="vl-hyphint">💡 Hint</button><button class="vl-btn" type="button" id="vl-hypstart">📝 Sentence starter</button></div></div>' +
      '<div class="vl-two"><div class="vl-card"><h3>Variables</h3><p><b>Independent (you change):</b> ' + spec.variables.iv + '</p><p><b>Dependent (you measure):</b> ' + spec.variables.dv + '</p><p><b>Controlled (keep the same):</b></p><ul>' + spec.variables.cv.map(function (v) { return '<li>' + v + '</li>'; }).join('') + '</ul></div>' +
      '<div class="vl-card"><h3>Apparatus and materials</h3><ul>' + spec.apparatus.map(function (v) { return '<li>' + E(v) + '</li>'; }).join('') + '</ul><h3>Safety</h3><ul>' + spec.safety.map(function (v) { return '<li>' + E(v) + '</li>'; }).join('') + '</ul></div></div>' +
      '<div class="vl-card"><h3>Method</h3><ol>' + spec.method.map(function (v) { return '<li>' + v + '</li>'; }).join('') + '</ol>' +
        '<div class="vl-btns" id="vl-packs"><button class="vl-btn" type="button" id="vl-pack">🖨 Print worksheet (offline)</button></div></div></section>' +
      // 3 experiment
      // the run / record buttons sit right on top of the animation, with the live readings beside it (17 Nov 2026, admin)
      '<section class="vl-sec" data-sec="exp"><div class="vl-two"><div class="vl-card"><div class="vl-bar"><div class="vl-btns" id="vl-acts"></div><p class="vl-note" id="vl-status" role="status"></p></div><div id="vl-stage"></div></div>' +
      '<div><div class="vl-card"><h3>Live readings</h3><div class="vl-read" id="vl-read"></div></div><div class="vl-card" style="margin-top:14px"><h3>Controls</h3><div class="vl-ctl">' + ctl.map(function (c) {
        if (c.type === 'select') return '<label>' + E(c.label) + '<select id="c-' + c.id + '">' + c.options.map(function (o) { return '<option value="' + E(o[0]) + '"' + (o[0] === c.value ? ' selected' : '') + '>' + E(o[1]) + '</option>'; }).join('') + '</select></label>';
        if (c.type === 'check') return '<label style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="c-' + c.id + '"' + (c.value ? ' checked' : '') + '> ' + E(c.label) + '</label>';
        return '<label>' + E(c.label) + ' <output id="o-' + c.id + '"></output><input type="range" id="c-' + c.id + '" min="' + c.min + '" max="' + c.max + '" step="' + (c.step || 1) + '" value="' + c.value + '"></label>';
      }).join('') + '</div>' +
      '<div class="vl-btns" style="margin-top:10px"><button class="vl-btn" type="button" id="vl-hint">💡 Hint</button></div><div id="vl-hints"></div></div></div></div></section>' +
      // 4 results
      '<section class="vl-sec" data-sec="res"><div class="vl-card"><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center"><h3>Results table</h3><div class="vl-btns"><button class="vl-btn" type="button" id="vl-csv">⬇ Download CSV</button><button type="button" class="vl-btn" id="vl-rh" title="Save the results as a CSV file and open the Research Hub, where you can import it for statistics">🔬 Use in Research Hub</button><button class="vl-btn" type="button" id="vl-clear">Clear table</button></div></div>' +
      '<div class="vl-tw" id="vl-table"></div><p class="vl-note">Each row is one recorded trial. Repeat trials with the same settings, and change one variable at a time.</p></div>' +
      '<div class="vl-card"><h3>Graph</h3><div class="vl-btns"><label>x-axis <select id="vl-gx"></select></label><label>y-axis <select id="vl-gy"></select></label><label>Separate lines for <select id="vl-gs"></select></label><label>Error bars <select id="vl-ge"><option value="sd">± 1 standard deviation</option><option value="range">range (min to max)</option><option value="">off</option></select></label><label>Line of best fit <select id="vl-gf"><option value="">off</option><option value="lin">straight line</option></select></label></div>' +
      '<canvas class="vl-chart" id="vl-gc"></canvas><div id="vl-gl"></div><p class="vl-note" id="vl-gnote"></p><div id="vl-proc"></div></div></section>' +
      // 5 analyse, 6 evaluate
      '<section class="vl-sec" data-sec="an"><div class="vl-card"><h3>Analyse and conclude</h3><p class="vl-note">Use the results in your own table. Press <b>Check</b> for feedback on each answer.</p><div id="vl-an"></div></div></section>' +
      '<section class="vl-sec" data-sec="ev"><div class="vl-card"><h3>Evaluate</h3><div id="vl-ev"></div></div>' +
      '<div class="vl-card"><h3>Hand in</h3><p>Score so far: <b id="vl-score">0</b> / <span id="vl-max"></span></p><div class="vl-btns"><button class="vl-btn main" type="button" id="vl-submit">✓ Submit my lab</button><button class="vl-btn" type="button" id="vl-print">🖨 Print my lab report</button></div><p class="vl-save" id="vl-save"></p></div></section>' +
      // model
      '<section class="vl-sec" data-sec="model"><div class="vl-card"><h3>About the model</h3>' + spec.model + '<p class="vl-note">Simulations simplify real systems. Use them to test ideas, then compare with real experiments and data.</p></div></section></div>';

    var $ = function (q) { return host.querySelector(q); }, $$ = function (q) { return host.querySelectorAll(q); };
    $$('.vl-tabs button').forEach(function (b) { b.onclick = function () { show(b.getAttribute('data-s')); }; });
    // ---------- audio guide and subtitles (29 Nov 2026): pressing a run button starts the narration with the experiment; what the
    // lab is doing (its status line) is spoken and shown as text while it runs; "Explain this lab" reads what it shows and how to use it
    (function () {
      var bar = $('.vl-bar'); if (!bar) return;
      var cc = document.createElement('div'); cc.className = 'vl-cc'; cc.hidden = true; cc.setAttribute('aria-live', 'polite'); bar.appendChild(cc);
      if (!document.getElementById('vl-cc-css')) { var st2 = document.createElement('style'); st2.id = 'vl-cc-css'; st2.textContent = '.vl-cc{margin:8px 0 0;padding:9px 13px;background:#0f172a;color:#f8fafc;border-radius:10px;font-size:.98rem;line-height:1.5}.vl-cc::before{content:"\\1F50A  "}.vl-say{border:1.5px solid #2563eb!important;background:#eff6ff!important;color:#1d4ed8!important}.vl-say.on{background:#1d4ed8!important;color:#fff!important}'; document.head.appendChild(st2); }
      var muted = false; try { muted = localStorage.getItem('bv-vd-mute') === '1'; } catch (e) {}
      var q = [], busy = false, tok = 0, intro = false, lastSt = '';
      function txt(h) { var d = document.createElement('div'); d.innerHTML = h || ''; return (d.textContent || '').replace(/[▶⏸⟲✓✗✔💡📝⬇🖨]/g, ' ').replace(/\s+/g, ' ').trim(); }
      function next() {
        if (!q.length) { busy = false; setTimeout(function () { if (!busy) cc.hidden = true; }, 3000); return; }
        busy = true; var piece = q.shift(), my = tok; cc.hidden = false; cc.textContent = piece;
        if (muted || !('speechSynthesis' in window)) { setTimeout(function () { if (my === tok) next(); }, Math.max(1800, piece.length * 55)); return; }
        var f = false, adv = function () { if (f || my !== tok) return; f = true; next(); }; setTimeout(function () { if (!speechSynthesis.speaking) adv(); }, piece.length * 80 + 2500); var u = new SpeechSynthesisUtterance(piece); u.lang = 'en-GB'; u.rate = 0.95; u.onend = u.onerror = adv; speechSynthesis.speak(u);
      }
      function say(t, fresh) {
        if (fresh) { tok++; q = []; busy = false; try { speechSynthesis.cancel(); } catch (e) {} }
        var buf = ''; (txt(t).match(/[^.!?;:]+[.!?;:]*/g) || []).forEach(function (x) { if ((buf + x).length > 170 && buf) { q.push(buf.trim()); buf = ''; } buf += x; }); if (buf.trim()) q.push(buf.trim());
        if (q.length > 6) q = q.slice(-6);   // never fall far behind the experiment
        if (!busy) next();
      }
      var acts = $('#vl-acts'), snd = document.createElement('button'); snd.type = 'button'; snd.className = 'vl-btn'; snd.textContent = muted ? '🔇 Sound off' : '🔊 Sound on';
      snd.onclick = function () { muted = !muted; try { localStorage.setItem('bv-vd-mute', muted ? '1' : '0'); } catch (e) {} snd.textContent = muted ? '🔇 Sound off' : '🔊 Sound on'; if (muted) try { speechSynthesis.cancel(); } catch (e) {} };
      bar.insertBefore(snd, cc);
      var how = 'How to use it. Set the controls on the right, then press the run button above the apparatus and watch. The live readings show what is being measured. Record each trial; it goes into the results table, where you can draw the graph. Change one variable at a time and repeat trials to check your results.';
      acts.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b || b === snd) return;
        var lab = b.textContent.replace(/\s+/g, ' ').trim();
        if (!intro) { intro = true; say(spec.title + '. ' + (spec.rq ? 'The question: ' + spec.rq + ' ' : '') + how, true); }
        else say(lab.replace(/^[^A-Za-z]+/, '') + '.');
      });
      var stEl = $('#vl-status');
      if (stEl && 'MutationObserver' in window) new MutationObserver(function () {
        var t = txt(stEl.innerHTML); if (!t || t === lastSt || !intro) return; lastSt = t; say(t);
      }).observe(stEl, { childList: true, characterData: true, subtree: true });
      // the whole lab explained: what it shows, the background, objectives, method and how to use it
      var bg = $('[data-sec="bg"]'); if (bg) {
        var ex = document.createElement('button'); ex.type = 'button'; ex.className = 'vl-btn vl-say'; ex.textContent = '🔊 Explain this lab';
        ex.onclick = function () {
          if (ex.classList.contains('on')) { tok++; q = []; try { speechSynthesis.cancel(); } catch (e) {} ex.classList.remove('on'); ex.textContent = '🔊 Explain this lab'; cc.hidden = true; return; }
          ex.classList.add('on'); ex.textContent = '⏹ Stop';
          say('This laboratory: ' + spec.title + '. ' + txt(spec.background) + ' What you will learn: ' + (spec.objectives || []).join('. ') + '. The research question: ' + (spec.rq || '') + ' The method: ' + (spec.method || []).map(txt).join('. ') + '. ' + how + ' The results tab collects your trials and draws the graph; then Analyse and Evaluate ask you to explain the pattern and judge how reliable it is.', true);
          var watch = setInterval(function () { if (!busy) { clearInterval(watch); ex.classList.remove('on'); ex.textContent = '🔊 Explain this lab'; } }, 1000);
          var lc = bg.querySelector('.vl-cc2'); if (!lc) { lc = cc; }
        };
        bg.insertBefore(ex, bg.firstChild);
        // subtitles for the explanation appear at the top of the background tab too
        var cc2 = document.createElement('div'); cc2.className = 'vl-cc'; cc2.hidden = true; ex.after(cc2);
        new MutationObserver(function () { cc2.hidden = cc.hidden; cc2.textContent = cc.textContent; }).observe(cc, { childList: true, characterData: true, subtree: true, attributes: true });
      }
    })();

    function show(s) { $$('.vl-tabs button').forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-s') === s); }); $$('.vl-sec').forEach(function (x) { x.classList.toggle('on', x.getAttribute('data-sec') === s); }); if (s === 'res') drawResults(); if (s === 'exp' && api.onShow) api.onShow(); }

    // controls
    function vals() { var o = {}; ctl.forEach(function (c) { var el = $('#c-' + c.id); o[c.id] = c.type === 'select' ? el.value : c.type === 'check' ? el.checked : +el.value; }); return o; }
    function outs() { ctl.forEach(function (c) { var o = $('#o-' + c.id); if (o) { var v = +$('#c-' + c.id).value; o.textContent = (c.fmt ? c.fmt(v) : fx(v, c.dp == null ? 0 : c.dp)) + (c.unit ? ' ' + c.unit : ''); } }); }
    ctl.forEach(function (c) { $('#c-' + c.id).addEventListener('input', function () { outs(); S.log.push([Math.round((Date.now() - Date.parse(S.started)) / 1000), c.id, vals()[c.id]]); if (S.log.length > 400) S.log.shift(); if (api.onChange) api.onChange(vals(), c.id); }); });
    outs();

    // hints
    var hintI = 0;
    $('#vl-hint').onclick = function () { var h = spec.hints || []; if (!h.length) return; $('#vl-hints').insertAdjacentHTML('beforeend', '<p class="vl-hint">' + h[Math.min(hintI, h.length - 1)] + '</p>'); hintI++; S.hints++; keep(); };

    // the results table
    var cols = spec.columns;
    function cell(r, c) { var v = r[c.key]; return typeof v === 'number' ? fx(v, c.dp) : E(v); }
    function drawTable() {
      $('#vl-table').innerHTML = S.trials.length ? '<table class="vl-tbl"><tr><th>Trial</th>' + cols.map(function (c) { return '<th>' + E(c.label) + (c.unit ? ' / ' + E(c.unit) : '') + '</th>'; }).join('') + '<th></th></tr>' +
        S.trials.map(function (r, i) { return '<tr><td>' + (i + 1) + '</td>' + cols.map(function (c) { return '<td>' + cell(r, c) + '</td>'; }).join('') + '<td><button type="button" class="vl-btn" data-del="' + i + '" aria-label="Delete trial ' + (i + 1) + '" style="padding:2px 8px">✕</button></td></tr>'; }).join('') + '</table>'
        : '<p class="vl-note">No trials recorded yet. Go to <b>3 Experiment</b>, run the model and press <b>Record</b>.</p>';
      $$('[data-del]').forEach(function (b) { b.onclick = function () { S.trials.splice(+b.getAttribute('data-del'), 1); keep(); drawResults(); }; });
    }
    var num = cols.filter(function (c) { return c.num !== false; }), grp = cols.filter(function (c) { return c.group; });
    $('#vl-gx').innerHTML = num.map(function (c) { return '<option value="' + c.key + '"' + (c.key === spec.graph.x ? ' selected' : '') + '>' + E(c.label) + '</option>'; }).join('');
    $('#vl-gy').innerHTML = num.map(function (c) { return '<option value="' + c.key + '"' + (c.key === spec.graph.y ? ' selected' : '') + '>' + E(c.label) + '</option>'; }).join('');
    $('#vl-gs').innerHTML = '<option value="">(one line)</option>' + grp.map(function (c) { return '<option value="' + c.key + '"' + (c.key === spec.graph.group ? ' selected' : '') + '>' + E(c.label) + '</option>'; }).join('');
    ['#vl-gx', '#vl-gy', '#vl-gs', '#vl-ge', '#vl-gf'].forEach(function (q) { $(q).onchange = drawGraph; });
    function colOf(k) { return cols.filter(function (c) { return c.key === k; })[0]; }
    /* Phase 2 (15 Dec 2026): the graph shows the mean of repeats with error bars (± 1 standard deviation or the range), an optional
       straight line of best fit (least squares, with its gradient, intercept and R²), and a processed-data table of n, mean and SD. */
    function stats(a) { var n = a.length, m = a.reduce(function (s, v) { return s + v; }, 0) / n, sd = n > 1 ? Math.sqrt(a.reduce(function (s, v) { return s + (v - m) * (v - m); }, 0) / (n - 1)) : null;
      return { n: n, mean: m, sd: sd, lo: Math.min.apply(null, a), hi: Math.max.apply(null, a) }; }
    function linfit(pts) { var n = pts.length; if (n < 2) return null; var sx = 0, sy = 0, sxx = 0, sxy = 0, syy = 0; pts.forEach(function (p) { sx += p[0]; sy += p[1]; sxx += p[0] * p[0]; sxy += p[0] * p[1]; syy += p[1] * p[1]; });
      var d = n * sxx - sx * sx; if (!d) return null; var m = (n * sxy - sx * sy) / d, b = (sy - m * sx) / n, st = syy - sy * sy / n, se = pts.reduce(function (s, p) { var r = p[1] - (m * p[0] + b); return s + r * r; }, 0);
      return { m: m, b: b, r2: st > 0 ? 1 - se / st : 1 }; }
    function sig(v) { return v == null || !isFinite(v) ? '—' : Math.abs(v) >= 1000 || Math.abs(v) < 0.01 && v !== 0 ? v.toPrecision(3) : String(+v.toPrecision(3)); }
    function drawGraph() {
      var gx = $('#vl-gx').value, gy = $('#vl-gy').value, gs = $('#vl-gs').value, ge = $('#vl-ge').value, gf = $('#vl-gf').value, groups = {};
      S.trials.forEach(function (r) { var g = gs ? String(r[gs]) : ''; (groups[g] = groups[g] || []).push(r); });
      var reps = false, proc = [];
      var series = Object.keys(groups).map(function (g) {   // mean of repeats at each x
        var byx = {}; groups[g].forEach(function (r) { if (typeof r[gx] !== 'number' || typeof r[gy] !== 'number') return; (byx[r[gx]] = byx[r[gx]] || []).push(r[gy]); });
        var rows = Object.keys(byx).map(function (x) { var st = stats(byx[x]); if (st.n > 1) reps = true; return { x: +x, st: st }; }).sort(function (a, b) { return a.x - b.x; });
        var pts = rows.map(function (r) { return [r.x, r.st.mean]; });
        var err = ge ? rows.map(function (r) { return r.st.n < 2 ? 0 : ge === 'sd' ? r.st.sd : (r.st.hi - r.st.lo) / 2; }) : null;
        if (ge === 'range') pts = rows.map(function (r) { return [r.x, r.st.n < 2 ? r.st.mean : (r.st.hi + r.st.lo) / 2]; });
        var fit = gf === 'lin' ? linfit(rows.map(function (r) { return [r.x, r.st.mean]; })) : null;
        proc.push({ g: gs ? colOf(gs).label + ': ' + g : '', rows: rows, fit: fit });
        return { name: gs ? colOf(gs).label + ': ' + g : '', pts: pts, err: err, fit: fit, dots: true, line: !fit && pts.length > 1 };
      });
      var cx = colOf(gx), cy = colOf(gy), ux = cx.unit ? ' / ' + cx.unit : '', uy = cy.unit ? ' / ' + cy.unit : '';
      chart($('#vl-gc'), { xLabel: cx.label + ux, yLabel: cy.label + uy, series: series.length ? series : [{ pts: [] }] });
      $('#vl-gl').innerHTML = legend(series);
      $('#vl-gnote').textContent = !S.trials.length ? '' : 'Points show the mean of repeat trials with the same settings.' + (ge && reps ? (ge === 'sd' ? ' Error bars show ± 1 standard deviation of the repeats.' : ' Error bars show the range of the repeats.') : ge && !reps ? ' Repeat each setting (at least 3 trials) to see error bars.' : '');
      $('#vl-proc').innerHTML = !S.trials.length ? '' : '<details style="margin-top:8px"' + (reps || gf ? ' open' : '') + '><summary><b>Processed data</b> (means, spread' + (gf ? ', line of best fit' : '') + ')</summary>' + proc.map(function (q) {
        return (q.g ? '<p style="margin:8px 0 2px"><b>' + E(q.g) + '</b></p>' : '') + '<table class="vl-tbl"><tr><th>' + E(cx.label) + E(ux) + '</th><th>n</th><th>Mean ' + E(cy.label.toLowerCase()) + E(uy) + '</th><th>Standard deviation</th><th>Range</th></tr>' +
          q.rows.map(function (r) { return '<tr><td>' + sig(r.x) + '</td><td>' + r.st.n + '</td><td>' + sig(r.st.mean) + '</td><td>' + (r.st.n > 1 ? sig(r.st.sd) : '—') + '</td><td>' + (r.st.n > 1 ? sig(r.st.lo) + ' – ' + sig(r.st.hi) : '—') + '</td></tr>'; }).join('') + '</table>' +
          (q.fit ? '<p class="vl-note" style="margin:4px 0 0">Line of best fit: <b>y = ' + sig(q.fit.m) + 'x ' + (q.fit.b < 0 ? '− ' : '+ ') + sig(Math.abs(q.fit.b)) + '</b> · gradient ' + sig(q.fit.m) + (cy.unit || cx.unit ? ' ' + E((cy.unit || '1') + (cx.unit ? ' per ' + cx.unit : '')) : '') + ' · R² = ' + q.fit.r2.toFixed(3) + (q.fit.r2 < 0.9 ? ' (the points do not follow a straight line closely: is the relationship really linear?)' : '') + '</p>' : '');
      }).join('') + '<p class="vl-note" style="margin:6px 0 0">Standard deviation uses n − 1. A large standard deviation compared with the mean means the repeats disagree: look for anomalies or a source of random error.</p></details>';
    }
    function drawResults() { drawTable(); drawGraph(); }
    $('#vl-clear').onclick = function () { if (S.trials.length && confirm('Delete every row of your results table?')) { S.trials = []; keep(); drawResults(); } };
    // Phase 2 (15 Dec 2026): "Use in Research Hub" saves the same CSV and opens the Research Hub, which already imports CSV files
    // (Data stage → Import CSV or Excel). The Research Hub itself is not changed.
    $('#vl-rh').onclick = function () {
      var n = $('#vl-rhn'); if (!n) { n = document.createElement('p'); n.id = 'vl-rhn'; n.className = 'small'; n.setAttribute('role', 'status'); $('#vl-rh').parentNode.parentNode.appendChild(n); }
      if (!S.trials.length) { n.textContent = 'Record some trials first, then press this again.'; return; }
      $('#vl-csv').onclick();
      n.innerHTML = 'Your results were saved as <b>' + spec.id + '-results.csv</b>. In the Research Hub, open your investigation, go to the <b>Data</b> stage and press <b>Import CSV or Excel</b>. <a href="/research/" target="_blank" rel="noopener">Open the Research Hub</a>';
    };
    $('#vl-csv').onclick = function () {
      var rows = [['Trial'].concat(cols.map(function (c) { return c.label + (c.unit ? ' (' + c.unit + ')' : ''); }))].concat(S.trials.map(function (r, i) { return [i + 1].concat(cols.map(function (c) { return r[c.key]; })); }));
      var csv = '﻿' + rows.map(function (r) { return r.map(function (v) { v = v == null ? '' : String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(','); }).join('\r\n');
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = spec.id + '-results.csv'; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    };

    // questions
    var QS = (spec.analyse || []).concat(spec.evaluate || []), MAX = QS.reduce(function (s, q) { return s + q.marks; }, 0) + (spec.hypothesis ? spec.hypothesis.marks : 0);
    $('#vl-max').textContent = MAX;
    var EVQ = {}; (spec.evaluate || []).forEach(function (q) { EVQ[q.id] = 1; });
    var AN0 = ((spec.analyse || [])[0] || {}).id; function lvl(q) { return q.level || (EVQ[q.id] ? 'Extension' : q.marks <= 1 || q.id === AN0 ? 'Support' : 'Core'); }
    var LVC = { Support: ['#ecfdf5', '#047857', '🟢'], Core: ['#eff6ff', '#1d4ed8', '🎯'], Extension: ['#faf5ff', '#7e22ce', '🚀'] };
    function starter(t) {   // a sentence starter that fits the command word
      var w = (String(t).match(/^\s*(\w+)/) || [, ''])[1].toLowerCase();
      return ({ describe: 'As the … increases, the … . The pattern is … (use numbers from your results).', explain: 'This happens because … . This means that … .', evaluate: 'One strength of the method is … . One limitation is … , which affects the results by … . To improve it, … .',
        calculate: 'Formula: … = … \nSubstitute: … \nAnswer (with unit): …', suggest: 'One possible reason is … because … .', compare: 'Both … . However, … whereas … .', predict: 'I predict that … because … .', state: '…', identify: '…', outline: 'First … . Then … . Finally … .', deduce: 'From the data, … , so … .', discuss: 'On one hand … . On the other hand … . Overall … .', justify: '… because the evidence shows … .' })[w] || 'Use your results: … . This shows that … because … .';
    }
    var CMDH = { describe: 'Describe means say what happens or what the pattern is. Use numbers from your results.', explain: 'Explain means give the reason why. Use a science idea from the Background, and link cause to effect with "because".', evaluate: 'Evaluate means give strengths and weaknesses, then a judgement.', calculate: 'Calculate: write the formula, substitute your numbers, then give the answer with its unit.', suggest: 'Suggest: give a sensible idea using what you know. More than one answer can be right.', compare: 'Compare: say how they are the same AND how they are different.', predict: 'Predict: say what will happen and give a reason.', estimate: 'Estimate: read an approximate value from your graph or data.', identify: 'Identify: pick out the answer from your data.', state: 'State: a short answer is enough.', deduce: 'Deduce: use the data given to reach the answer, step by step.', outline: 'Outline: give the main steps or points briefly.', discuss: 'Discuss: give points on both sides, then conclude.', justify: 'Justify: give evidence that supports your answer.' };
    function hintsFor(q) { var h = [], w = (String(q.q).match(/^\s*(\w+)/) || [, ''])[1].toLowerCase(), uses = q.q.match(/^(use|using) /i);
      if (q.hint) h.push(q.hint); h = h.concat(q.hints || []);
      if (CMDH[w]) h.push(CMDH[w]); else if (uses) h.push('Start from your own results: look at your table and the graph in 4 Results.');
      (q.points || []).forEach(function (p) { if (p.miss) h.push(p.miss); });
      h.push('Look back at the Background tab for the key words and ideas you need.');
      if (!q.points && (spec.hints || []).length) h = h.concat(spec.hints.slice(0, 2));
      h.push('Check your answer: the feedback shows what is still missing.'); return h.filter(function (x, i) { return x && h.indexOf(x) === i; }); }
    function qHtml(q) { var L = lvl(q), c = LVC[L]; return '<div class="vl-q" data-q="' + q.id + '"><span class="vl-lv" style="background:' + c[0] + ';color:' + c[1] + ';border-color:' + c[1] + '">' + c[2] + ' ' + L + '</span><label for="q-' + q.id + '"><b>' + E(q.q) + '</b> <span class="vl-note">[' + q.marks + ']</span></label>' +
      '<textarea id="q-' + q.id + '" rows="' + (q.lines === 1 ? 1 : q.lines || 3) + '">' + E(S.answers[q.id] || '') + '</textarea>' +
      '<div class="vl-btns"><button class="vl-btn main" type="button" data-chk="' + q.id + '">✔ Check</button><button class="vl-btn" type="button" data-hint="' + q.id + '">💡 Hint</button><button class="vl-btn" type="button" data-start="' + q.id + '">📝 Sentence starter</button></div><div class="vl-qh"></div><div class="vl-fbw"></div></div>'; }
    $('#vl-an').innerHTML = (spec.analyse || []).map(qHtml).join('');
    $('#vl-ev').innerHTML = (spec.evaluate || []).map(qHtml).join('');
    function ctx() { return { trials: S.trials, vals: vals(), api: api }; }
    function check(q, quiet) {
      var el = $('#q-' + q.id); S.answers[q.id] = el.value;
      var r = q.check ? q.check(el.value, ctx()) : markRules(el.value, q, ctx());
      S.scores[q.id] = r.score;
      if (!quiet) { var w = host.querySelector('[data-q="' + q.id + '"] .vl-fbw'), st = r.score >= q.marks ? 'good' : r.score > 0 ? 'part' : 'no', m = '';
        if (q.marks <= 10) { m = '<span class="vl-meter ' + (st === 'good' ? '' : st) + '" aria-hidden="true">'; for (var k = 0; k < q.marks; k++) m += '<i' + (k < Math.floor(r.score) ? ' class="on"' : '') + '></i>'; m += '</span>'; }
        var body = r.notes || r.tips ? '<ul class="vl-pts">' + (r.notes || []).map(function (t) { return '<li class="ok">' + t + '</li>'; }).join('') + (r.tips || []).map(function (t) { return /^⚠/.test(t) ? '<li class="warn">' + t.replace(/^⚠\s*/, '') + '</li>' : '<li class="miss">' + t + '</li>'; }).join('') + '</ul>' : r.fb;
        w.innerHTML = '<div class="vl-fb ' + st + '"><b>' + r.score + ' / ' + q.marks + '</b>' + m + body + '</div>'; }
      total(); keep();
    }
    var HI = {};
    QS.forEach(function (q) {
      var box = host.querySelector('[data-q="' + q.id + '"]'), hb = box.querySelector('.vl-qh');
      box.querySelector('[data-hint]').onclick = function () { var h = hintsFor(q), i = HI[q.id] || 0; if (i >= h.length) { hb.insertAdjacentHTML('beforeend', '<p class="vl-hint">No more hints: check your answer to see what is missing.</p>'); return; } hb.insertAdjacentHTML('beforeend', '<p class="vl-hint">💡 Hint ' + (i + 1) + ': ' + h[i] + '</p>'); HI[q.id] = i + 1; S.hints++; keep(); };
      box.querySelector('[data-start]').onclick = function () { var el = $('#q-' + q.id); if (!el.value.trim()) { el.value = starter(q.q); el.dispatchEvent(new Event('input', { bubbles: true })); } el.focus(); };
    });
    QS.forEach(function (q) { host.querySelector('[data-chk="' + q.id + '"]').onclick = function () { check(q); }; $('#q-' + q.id).addEventListener('change', function () { S.answers[q.id] = this.value; keep(); }); });
    var HH = 0; $('#vl-hyphint').onclick = function () { var h = ['Use the form: "If … (change the independent variable), then … (what happens to the dependent variable) because … (science reason)."'].concat(((spec.hypothesis || {}).points || []).map(function (p) { return p.miss; }).filter(Boolean)); $('#vl-hyph').insertAdjacentHTML('beforeend', '<p class="vl-hint">💡 Hint ' + (HH + 1) + ': ' + (h[HH] || 'No more hints: press Check my hypothesis.') + '</p>'); if (HH < h.length) HH++; S.hints++; keep(); };
    $('#vl-hypstart').onclick = function () { var el = $('#vl-hyp'); if (!el.value.trim()) el.value = 'If the ' + (spec.variables ? String(spec.variables.iv).replace(/<[^>]+>/g, '').split(' (')[0] : '…') + ' increases, then the ' + (spec.variables ? String(spec.variables.dv).replace(/<[^>]+>/g, '').split(' (')[0].split(',')[0] : '…') + ' will … because … .'; el.focus(); };
    $('#vl-hypchk').onclick = function () { S.hyp = $('#vl-hyp').value; var r = markRules(S.hyp, spec.hypothesis, ctx()); S.scores._hyp = r.score; $('#vl-hypfb').innerHTML = '<div class="vl-fb ' + (r.score >= spec.hypothesis.marks ? 'good' : r.score ? 'part' : 'no') + '"><b>' + r.score + ' / ' + spec.hypothesis.marks + '</b> · ' + r.fb + '</div>'; total(); keep(); };
    $('#vl-hyp').addEventListener('change', function () { S.hyp = this.value; keep(); });
    function score() { var s = 0; for (var k in S.scores) s += S.scores[k] || 0; return s; }
    function total() { $('#vl-score').textContent = score(); tiles(); }
    var RC = 2 * Math.PI * 17, PR = document.createElement('div'); PR.className = 'vl-prog';
    PR.innerHTML = '<span class="vl-ring" aria-hidden="true"><svg viewBox="0 0 42 42"><circle class="t" cx="21" cy="21" r="17"/><circle class="v" cx="21" cy="21" r="17" stroke-dasharray="' + RC + '" stroke-dashoffset="' + RC + '"/></svg><b></b></span><div><b class="vl-pl" aria-live="polite"></b><div class="vl-tiles" role="group" aria-label="Questions">' +
      QS.map(function (q, i) { return '<button type="button" class="vl-tile" data-t="' + q.id + '" aria-label="Question ' + (i + 1) + '">' + (i + 1) + '</button>'; }).join('') + '</div></div>';
    var anCard = $('#vl-an') && $('#vl-an').parentNode; if (QS.length > 1 && anCard) anCard.insertBefore(PR, $('#vl-an'));
    PR.addEventListener('click', function (e) { var b = e.target.closest('[data-t]'); if (!b) return; var box = host.querySelector('[data-q="' + b.getAttribute('data-t') + '"]'); if (box) { var sc = box.closest('[data-sec]'), tb = sc && host.querySelector('.vl-tabs [data-s="' + sc.getAttribute('data-sec') + '"]'); if (tb && !sc.classList.contains('on')) tb.click(); box.scrollIntoView({ behavior: 'smooth', block: 'center' }); var ta = box.querySelector('textarea'); if (ta) setTimeout(function () { ta.focus({ preventScroll: true }); }, 350); } });
    function tiles() {
      if (!PR.parentNode) return; var n = 0, ck = 0;
      QS.forEach(function (q) { var t = PR.querySelector('[data-t="' + q.id + '"]'), a = (S.answers[q.id] || '').trim(), sc = S.scores[q.id], st = sc == null ? '' : sc >= q.marks ? 'good' : sc > 0 ? 'part' : 'no';
        if (a) n++; if (sc != null) ck++; t.className = 'vl-tile' + (st ? ' ' + st : a ? ' has' : ''); t.setAttribute('aria-label', 'Question ' + (QS.indexOf(q) + 1) + (st ? ', checked ' + sc + ' of ' + q.marks + ' marks' : a ? ', answered, not checked' : ', not answered')); });
      PR.querySelector('.v').setAttribute('stroke-dashoffset', RC * (1 - n / QS.length)); PR.querySelector('.vl-ring b').textContent = n + '/' + QS.length;
      PR.querySelector('.vl-pl').textContent = n + ' of ' + QS.length + ' answered · ' + ck + ' checked'; }
    host.addEventListener('input', function () { tiles(); });
    total();

    /* teachers (admin, school teachers and class teachers) see the answer to every question at once: a model answer where the lab
       gives one, the correct value for calculations (worked out from the trials on the page when it depends on the data), and the
       marking points with what each one needs (7 Dec 2026, George: "all labs should show answers on teacher preview"). */
    function teacherAnswers() {
      if (host.querySelector('.vl-tans')) return;
      var tc = ctx();
      function box(q, isHyp) {
        var h = '', m = typeof q.model === 'function' ? q.model(tc) : q.model;
        if (m) h += '<p><b>Model answer:</b> ' + m + '</p>';
        if (q.number) {
          var v = typeof q.number.value === 'function' ? q.number.value(tc) : q.number.value, dp = q.number.dp == null ? 2 : q.number.dp;
          h += '<p><b>Answer:</b> ' + (v == null || isNaN(v) ? 'worked out from the student\'s own results. ' + E(q.number.hint || '') : fx(v, dp) + (q.number.unit ? ' ' + E(q.number.unit) : '') + (typeof q.number.value === 'function' ? ' <span class="vl-note">(from the trials recorded on this page; each student\'s value comes from their own data)</span>' : '')) +
            ' <span class="vl-note">Accepted within ± ' + Math.round((q.number.tol || 0.05) * 100) + ' %' + (q.number.abs ? ' (or ± ' + q.number.abs + ')' : '') + '.</span>' + (q.number.hint && v != null ? '<br><span class="vl-note">Method: ' + E(q.number.hint) + '</span>' : '') + '</p>';
        }
        if (q.points && q.points.length) h += '<p style="margin-bottom:2px"><b>Marking points' + (isHyp ? '' : ' (' + q.marks + ' mark' + (q.marks === 1 ? '' : 's') + ')') + ':</b></p><ul>' + q.points.map(function (p) {
          return '<li>' + E(p.ok || '') + (p.miss ? ' <span class="vl-note">— ' + E(p.miss) + '</span>' : '') + (p.marks > 1 ? ' [' + p.marks + ' marks]' : '') + '</li>'; }).join('') + '</ul>';
        if (!h) h = '<p><b>How it is marked:</b> automatically from the student\'s own results.</p><ul>' + hintsFor(q).slice(0, 3).map(function (x) { return '<li>' + E(x) + '</li>'; }).join('') + '</ul>';
        return '<div class="vl-tans" style="background:#f5f3ff;border:1.5px solid #c4b5fd;border-radius:10px;padding:8px 12px;font-size:.92rem;color:#3b0764"><b>👩‍🏫 Teacher: answer</b>' + h + '</div>';
      }
      VLab.notes = box;
      var pk = $('#vl-packs'); if (pk && !$('#vl-tpack')) { pk.insertAdjacentHTML('beforeend', '<button class="vl-btn vl-tans" type="button" id="vl-tpack">🖨 Teacher notes with answers</button><button class="vl-btn vl-tans" type="button" id="vl-live">📺 Teach it live in the Classroom</button>'); $('#vl-tpack').onclick = function () { pack(true); };
        $('#vl-live').onclick = function () { try { localStorage.setItem('bvPieLab', JSON.stringify({ u: '/simulations/' + spec.id + '/', t: spec.title })); } catch (e) {} location.href = '/classroom/#room'; }; }
      QS.forEach(function (q) { var b = host.querySelector('[data-q="' + q.id + '"]'); if (b) b.insertAdjacentHTML('beforeend', box(q)); });
      if (spec.hypothesis) $('#vl-hypfb').insertAdjacentHTML('afterend', box(spec.hypothesis, true));
      var tabs = $('.vl-tabs'); if (tabs) tabs.insertAdjacentHTML('beforebegin', '<p class="vl-tans" style="margin:0;padding:8px 12px;border-radius:10px;background:#f5f3ff;color:#5b21b6;font-weight:600;font-size:.92rem">👩‍🏫 Teacher view: the answer and marking points are shown under every question in Plan, Analyse and Evaluate. Students see only their own feedback.</p>');
    }
    (function () {
      var n = 0, iv = setInterval(function () { var B = window.BVS; if (++n > 40) clearInterval(iv); if (!B || !B.me) return; clearInterval(iv);
        B.me().then(function (me) {
          if (!me) return; if (me.staff || me.school || me.admin) return teacherAnswers();
          if (B.db && B.db.rpc) B.db.rpc('is_class_teacher').then(function (k) { if (k && k.data === true) teacherAnswers(); }, function () {});
        }, function () {});
      }, 250);
      if (window.BV_TEACHER) teacherAnswers(); document.addEventListener('bv-teacher', teacherAnswers);
      VLab.teacher = teacherAnswers;   // for testing
    })();

    // saving
    var saveT = null;
    /* Student Learning Centre phase 5: handing in a lab ticks off the matching work your teacher set */
    function tickTodo(B, uid) {
      B.db.rpc('my_todo').then(function (r) { (r.data || []).forEach(function (t) {
        if (t.state === 'done' || !(t.kind === 'sim' || t.kind === 'link')) return;
        if (String(t.url || '').indexOf('/simulations/' + spec.id + '/') < 0) return;
        B.db.from('assignment_done').insert({ assignment_id: t.id, student_id: uid }).then(function () {}, function () {}); }); }, function () {});
    }
    function keep() { store(KEY, S); clearTimeout(saveT); saveT = setTimeout(function () { remote(false); }, 2500); }
    function remote(submitted) {
      var B = window.BVS; if (!B || !B.on || !B.db) return Promise.resolve(false);
      return B.db.auth.getSession().then(function (r) {
        var u = r.data.session && r.data.session.user; if (!u) { $('#vl-save').textContent = 'Not signed in: your work is kept in this browser only. Sign in to hand it in to your teacher.'; return false; }
        var row = { id: S.id, student_id: u.id, sim: spec.id, sim_title: spec.title, variables: S.log.slice(-200), data: S.trials, answers: Object.assign({ _hypothesis: S.hyp, _cols: (spec.columns || []).map(function (c) { return [c.key, c.label + (c.unit ? ' (' + c.unit + ')' : ''), c.dp == null ? null : c.dp]; }) }, S.answers), scores: S.scores,
          score: score(), max_score: MAX, hints: S.hints, trials: S.trials.length, started_at: S.started, updated_at: new Date().toISOString() };
        if (submitted) { row.submitted_at = new Date().toISOString(); S.submitted = row.submitted_at; } else if (S.submitted) row.submitted_at = S.submitted;
        return B.db.from('sim_attempts').upsert(row).then(function (x) {
          $('#vl-save').textContent = x.error ? 'Saved in this browser. (Could not reach your account just now.)' : (submitted || S.submitted ? '✓ Handed in to your teacher' + (submitted ? ' at ' + new Date().toLocaleTimeString() : '') + '. Later changes are saved too.' : 'Saved to your account at ' + new Date().toLocaleTimeString() + '.');
          B.db.from('sim_attempts').select('teacher_comment,teacher_mark,max_score').eq('id', S.id).maybeSingle().then(function (c) { var d = (c && c.data) || {}, t = d.teacher_comment, tm = d.teacher_mark; if (t || tm != null) $('#vl-save').insertAdjacentHTML('afterend', '<div class="vl-fb good" id="vl-tc">' + (tm != null ? '<b>Your teacher\'s mark:</b> ' + E(tm) + (+d.max_score ? ' / ' + E(d.max_score) : '') + (t ? '<br>' : '') : '') + (t ? '<b>Your teacher\'s comment:</b> ' + E(t) : '') + '</div>'); var o = host.querySelectorAll('#vl-tc'); for (var i = 1; i < o.length; i++) o[i].remove(); });
          if (!x.error && (submitted || S.submitted)) tickTodo(B, u.id);
          return !x.error;
        });
      }).catch(function () { return false; });
    }
    $('#vl-submit').onclick = function () {
      if (!S.trials.length) { $('#vl-save').textContent = 'Record some results before you hand in.'; return; }
      QS.forEach(function (q) { check(q, true); });
      remote(true).then(function (ok) { if (!ok && !$('#vl-save').textContent) $('#vl-save').textContent = 'Kept in this browser.'; });
    };
    /* Virtual labs Phase 3: a printable pack for classes with few devices or weak internet. The student worksheet has the
       background, plan, a blank results table, a graph grid and the questions with lines; the teacher version adds the model
       answers and marking points (only offered in teacher view). */
    function pack(teacher) {
      var w = window.open('', '_blank'); if (!w) { $('#vl-save').textContent = 'Allow pop-ups to open the worksheet.'; return; }
      var cols = spec.columns || [], blank = function (n) { var r = ''; for (var i = 0; i < n; i++) r += '<div class="ln"></div>'; return r; };
      var notes = teacher && VLab.notes ? VLab.notes : null;
      var qh = function (q, i) { return '<div class="q"><p><b>' + (i + 1) + '. ' + E(q.q) + '</b> <span class="mk">[' + q.marks + ']</span></p>' +
        (notes ? notes(q) : blank(Math.max(2, q.lines === 1 ? 1 : (q.lines || 3)))) + '</div>'; };
      var rows = ''; for (var i = 0; i < 8; i++) rows += '<tr><td>' + (i + 1) + '</td>' + cols.map(function () { return '<td></td>'; }).join('') + '</tr>';
      w.document.write('<!doctype html><meta charset="utf-8"><title>' + E(spec.title) + (teacher ? ' · teacher notes' : ' · worksheet') + '</title><style>' +
        'body{font:14px/1.5 system-ui,Arial;max-width:820px;margin:20px auto;padding:0 16px;color:#111}h1{font-size:1.5em;margin:.2em 0}h2{font-size:1.1em;margin:1.1em 0 .3em;border-bottom:2px solid #333}' +
        'table{border-collapse:collapse;width:100%;font-size:.9em}td,th{border:1px solid #555;padding:6px;text-align:center;height:22px}.ln{border-bottom:1px solid #999;height:26px}' +
        '.grid{height:300px;border:1px solid #555;background-image:linear-gradient(#ccc 1px,transparent 1px),linear-gradient(90deg,#ccc 1px,transparent 1px);background-size:20px 20px}' +
        '.mk{color:#555}.q{break-inside:avoid;margin-bottom:10px}.top{display:flex;justify-content:space-between;gap:10px;font-size:.9em}.vl-tans{background:#f5f3ff;border:1px solid #c4b5fd;border-radius:8px;padding:6px 10px}' +
        '.vl-note{color:#555;font-size:.9em}@media print{.np{display:none}}</style>' +
        '<div class="top"><span>Name: ______________________</span><span>Class: __________</span><span>Date: __________</span></div>' +
        '<h1>' + E(spec.title) + '</h1><p class="mk">' + (teacher ? 'Teacher notes with model answers' : 'Student worksheet') + ' · for use with or without a device</p>' +
        '<h2>Background</h2>' + spec.background + '<h2>Learning objectives</h2><ul>' + (spec.objectives || []).map(function (o) { return '<li>' + E(o) + '</li>'; }).join('') + '</ul>' +
        '<h2>Research question</h2><p><b>' + E(spec.rq) + '</b></p>' +
        '<h2>Hypothesis</h2><p>' + E(spec.hypPrompt || 'Write a prediction and give a scientific reason: "If … then … because …"') + '</p>' + (notes && spec.hypothesis ? notes(spec.hypothesis, true) : blank(3)) +
        '<h2>Variables</h2><p><b>Independent:</b> ' + spec.variables.iv + '</p><p><b>Dependent:</b> ' + spec.variables.dv + '</p><p><b>Controlled:</b></p><ul>' + spec.variables.cv.map(function (v) { return '<li>' + v + '</li>'; }).join('') + '</ul>' +
        '<h2>Apparatus</h2><ul>' + spec.apparatus.map(function (v) { return '<li>' + E(v) + '</li>'; }).join('') + '</ul><h2>Safety</h2><ul>' + spec.safety.map(function (v) { return '<li>' + E(v) + '</li>'; }).join('') + '</ul>' +
        '<h2>Method</h2><ol>' + spec.method.map(function (v) { return '<li>' + v + '</li>'; }).join('') + '</ol>' +
        '<h2>Results</h2><table><tr><th>Trial</th>' + cols.map(function (c) { return '<th>' + E(c.label) + (c.unit ? ' / ' + E(c.unit) : '') + '</th>'; }).join('') + '</tr>' + rows + '</table>' +
        '<h2>Graph</h2><div class="grid"></div>' +
        ((spec.analyse || []).length ? '<h2>Analyse</h2>' + spec.analyse.map(qh).join('') : '') +
        ((spec.evaluate || []).length ? '<h2>Evaluate</h2>' + spec.evaluate.map(function (q, i) { return qh(q, (spec.analyse || []).length + i); }).join('') : '') +
        (teacher ? '<p class="vl-note">Answers that depend on data are worked out from each student\'s own results.</p>' : '') +
        '<p class="mk" style="margin-top:20px">Worksheet by George Apidi · BioScienceVista virtual laboratory · biosciencevista.com' + (spec.id ? '/simulations/' + E(spec.id) + '/' : '') + '</p>' +
        '<p class="np"><button onclick="print()">🖨 Print</button></p>');
      w.document.close(); setTimeout(function () { try { w.print(); } catch (e) {} }, 400);
    }
    $('#vl-pack').onclick = function () { pack(false); };
    $('#vl-print').onclick = function () { QS.forEach(function (q) { S.answers[q.id] = $('#q-' + q.id).value; }); report(); };
    function report() {
      var w = window.open('', '_blank'); if (!w) { $('#vl-save').textContent = 'Allow pop-ups to open the report.'; return; }
      var img = ''; try { img = $('#vl-gc').toDataURL('image/png'); } catch (e) {}
      w.document.write('<!doctype html><meta charset="utf-8"><title>' + E(spec.title) + ' · lab report</title><style>body{font:15px/1.5 system-ui,Arial;max-width:860px;margin:24px auto;padding:0 16px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #ccc;padding:4px 6px;text-align:center}h1{font-size:1.5rem}h2{font-size:1.15rem;margin-top:1.4em}.a{background:#f4f7fb;padding:8px;border-radius:8px;white-space:pre-wrap}</style>' +
        '<h1>' + E(spec.title) + '</h1><p>BioScienceVista virtual laboratory · ' + new Date().toLocaleString() + ' · Score ' + score() + ' / ' + MAX + '</p>' +
        '<h2>Research question</h2><p>' + E(spec.rq) + '</p><h2>Hypothesis</h2><div class="a">' + E(S.hyp || '—') + '</div>' +
        '<h2>Results</h2><table><tr><th>Trial</th>' + cols.map(function (c) { return '<th>' + E(c.label) + (c.unit ? ' / ' + E(c.unit) : '') + '</th>'; }).join('') + '</tr>' + S.trials.map(function (r, i) { return '<tr><td>' + (i + 1) + '</td>' + cols.map(function (c) { return '<td>' + cell(r, c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>' +
        (img ? '<h2>Graph</h2><img src="' + img + '" style="max-width:100%">' : '') +
        QS.map(function (q) { return '<h2>' + E(q.q) + '</h2><div class="a">' + E(S.answers[q.id] || '—') + '</div><p>Mark: ' + (S.scores[q.id] || 0) + ' / ' + q.marks + '</p>'; }).join('') +
        '<p style="color:#666;font-size:.85em">Lab by BioScienceVista · biosciencevista.com</p>');
      w.document.close(); setTimeout(function () { try { w.print(); } catch (e) {} }, 400);
    }

    // the experiment itself
    var api = {
      stage: $('#vl-stage'), vals: vals, chart: chart, legend: legend, E: E, fx: fx, COL: COL,
      status: function (t) { $('#vl-status').textContent = t || ''; },
      readings: function (list) { var old = {}; $$('#vl-read div').forEach(function (d) { old[d.querySelector('span').textContent] = d.querySelector('b').innerHTML; });
        $('#vl-read').innerHTML = list.map(function (x) { var ch = old[x[0]] != null && old[x[0]] !== String(x[1]); return '<div' + (ch ? ' class="vg-flash"' : '') + '><b>' + x[1] + '</b><span>' + E(x[0]) + '</span></div>'; }).join(''); },
      actions: function (list) {   // [{id,label,main,fn}]
        $('#vl-acts').innerHTML = list.map(function (a) { return '<button type="button" class="vl-btn' + (a.main ? ' main' : '') + '" id="a-' + a.id + '">' + a.label + '</button>'; }).join('');
        list.forEach(function (a) { $('#a-' + a.id).onclick = a.fn; });
      },
      enable: function (id, on) { var b = $('#a-' + id); if (b) b.disabled = !on; },
      label: function (id, t) { var b = $('#a-' + id); if (b) b.innerHTML = t; },
      record: function (row) { S.trials.push(row); keep(); api.status('✓ Trial ' + S.trials.length + ' recorded. See 4 Results.'); mini(); },
      trials: function () { return S.trials; },
      setControl: function (id, v) { var el = $('#c-' + id); if (el) { el.value = v; outs(); } }
    };
    function mini() {   // live graph of the trials so far, beside the experiment (visual feedback while investigating)
      try { var gx = spec.graph && spec.graph.x, gy = spec.graph && spec.graph.y; if (!gx || !gy) return;
        var gk = spec.graph.group, byg = {}, order = [];   // one line per group (e.g. each volunteer), the mean of repeats at each x (7 Dec 2026)
        S.trials.forEach(function (r) { var x = r[gx], y = r[gy]; if (x === '' || x == null || y === '' || y == null) return; x = +x; y = +y; if (!isFinite(x) || !isFinite(y)) return; var g = gk ? String(r[gk]) : ''; if (!byg[g]) { byg[g] = {}; order.push(g); } (byg[g][x] = byg[g][x] || []).push(y); });
        var gser = order.map(function (g, i) { var pts2 = Object.keys(byg[g]).map(function (x) { var a = byg[g][x]; return [+x, a.reduce(function (s, v) { return s + v; }, 0) / a.length]; }).sort(function (a, b) { return a[0] - b[0]; }); return { name: gk && order.length > 1 ? g : '', pts: pts2, dots: true, line: pts2.length > 1, color: COL[i % COL.length] }; });
        var pts = [].concat.apply([], gser.map(function (x) { return x.pts; })); var cv = $('#vg-mini');
        if (!cv) { $('#vl-read').insertAdjacentHTML('afterend', '<canvas class="vg-mini" id="vg-mini" role="img"></canvas><p class="vl-note" id="vg-mininote"></p>'); cv = $('#vg-mini'); }
        if (pts.length < 1) { cv.style.display = 'none'; return; } cv.style.display = 'block';
        var cx = cols.filter(function (c) { return c.key === gx; })[0] || {}, cy = cols.filter(function (c) { return c.key === gy; })[0] || {};
        chart(cv, { xLabel: (cx.label || gx) + (cx.unit ? ' / ' + cx.unit : ''), yLabel: (cy.label || gy) + (cy.unit ? ' / ' + cy.unit : ''), series: gser });
        var lg = $('#vg-minilg'); if (!lg) { cv.insertAdjacentHTML('afterend', '<div id="vg-minilg"></div>'); lg = $('#vg-minilg'); } lg.innerHTML = gser.length > 1 ? legend(gser) : '';
        $('#vg-mininote').textContent = pts.length < 3 ? 'Live graph: record ' + (3 - pts.length) + ' more trial' + (pts.length === 2 ? '' : 's') + ' to see a trend.' : 'Live graph of your ' + pts.length + ' trials. What pattern do you see?';
      } catch (e) {}
    }
    (function smart() {   // the science keyboard and equation editor (smartedit.js) on every answer box in the lab
      var subj = /chem/i.test((spec.tags || []).join(' ')) ? 'chemistry' : /phys/i.test((spec.tags || []).join(' ')) ? 'physics' : /math/i.test((spec.tags || []).join(' ')) ? 'mathematics' : /bio/i.test((spec.tags || []).join(' ')) ? 'biology' : '';
      function go() { host.querySelectorAll('.vl-q textarea, #vl-hyp').forEach(function (ta) { if (ta.dataset.se) return; ta.dataset.se = 1; try { BVSE.attach(ta, { subject: subj }); } catch (e) {} }); }
      if (window.BVSE) go(); else { var x = document.getElementById('bvse-js'); if (!x) { x = document.createElement('script'); x.id = 'bvse-js'; x.src = '/assets/smartedit.js?v=' + (window.BV_VER || '1'); document.head.appendChild(x); } x.addEventListener('load', go); }
    })();
    (function partner() {   // the AI lab partner (labpartner.js, Responsible AI phase F, 12 Dec 2026) in Experiment and Results
      var ctx = function () { var h = $('#vl-hyp'); return { id: spec.id, title: spec.title, rq: spec.rq, iv: (spec.variables || {}).iv, dv: (spec.variables || {}).dv, cv: (spec.variables || {}).cv,
        hyp: (h && h.value) || S.hyp, trials: S.trials, columns: spec.columns || [], graph: spec.graph || {}, protect: QS.map(function (q) { return q.q; }).concat(spec.hypPrompt ? [spec.hypPrompt] : []) }; };
      var cards = ['exp', 'res'].map(function (k) { var d = document.createElement('div'); d.className = 'vl-card lp-card'; d.style.marginTop = '14px'; $('[data-sec=' + k + ']').appendChild(d); return [d, k]; });
      function go() { cards.forEach(function (c) { try { window.BVLabPartner.mount(c[0], ctx, c[1]); } catch (e) {} }); }
      function need(src, ok) { if (document.querySelector('script[src^="' + src + '"]')) { var t = setInterval(function () { if (ok()) { clearInterval(t); next(); } }, 150); return; } var x = document.createElement('script'); x.src = src + '?v=' + (window.BV_VER || '1'); x.onload = next; document.head.appendChild(x); }
      var steps = [['/assets/bvvoice.js', function () { return !!window.BVVoice; }], ['/assets/labpartner.js', function () { return !!window.BVLabPartner; }]], n = 0;
      function next() { if (n >= steps.length) { go(); return; } var s0 = steps[n++]; if (s0[1]()) next(); else need(s0[0], s0[1]); }
      next();
    })();
    spec.setup(api);
    if (S.trials.length) setTimeout(mini, 50);
    if (window.VGfx) try { window.VGfx.stage($('#vl-stage')); } catch (e) {}
    if (api.onChange) api.onChange(vals(), null);
    window.addEventListener('resize', function () { if ($('[data-sec=res]').classList.contains('on')) drawGraph(); if (api.onResize) api.onResize(); });
    if (S.trials.length) api.status(S.trials.length + ' trials kept from last time. See 4 Results.');
    remote(false);
    iaMode();
    return api;

    /* IA worksheet mode (14 Dec 2026): opened from an IA worksheet as /simulations/<lab>/?ia=<worksheet id>, the lab is only for
       collecting data. Its own hypothesis, analysis, evaluation and hand-in are hidden (students were answering them instead of the
       worksheet), a banner says where to answer, and every recorded trial is sent to the worksheet (same browser), which fills its table. */
    function iaMode() {
      var q = new URLSearchParams(location.search), wsid = q.get('ia'); if (!wsid || !/^[a-z0-9-]{3,60}$/.test(wsid)) return;
      var title = (q.get('t') || 'your IA worksheet').slice(0, 120), back = '/research/#/ws/' + wsid;
      ['an', 'ev'].forEach(function (k) { var b = host.querySelector('.vl-tabs button[data-s="' + k + '"]'), sec = host.querySelector('.vl-sec[data-sec="' + k + '"]'); if (b) b.hidden = true; if (sec) sec.hidden = true; });
      var hq = host.querySelector('[data-sec="plan"] .vl-q'); if (hq) { hq.hidden = true; var nb = hq.nextElementSibling; if (nb && nb.classList.contains('vl-btns')) nb.hidden = true; }
      var send = function (quiet) {
        try { localStorage.setItem('rh-ws-labdata-' + wsid, JSON.stringify({ at: Date.now(), lab: spec.id, cols: (spec.columns || []).map(function (c) { return [c.key, c.label, c.unit || '']; }), trials: S.trials })); } catch (e) {}
        try { new BroadcastChannel('bv-ws').postMessage({ ws: wsid, at: Date.now() }); } catch (e) {}
        if (!quiet) api.status('✓ ' + S.trials.length + ' trial' + (S.trials.length === 1 ? '' : 's') + ' sent to the worksheet. Go back to the worksheet tab and press “Fill my data table”.');
      };
      var bar = document.createElement('div'); bar.className = 'vl-ia'; bar.setAttribute('role', 'note');
      bar.innerHTML = '<p><b>🧪 You are collecting data for: ' + E(title) + '</b></p><p>Do the experiment here and press <b>Record trial</b> after each run. <b>Do not answer questions in this lab</b>: you answer everything in the worksheet. Each trial you record is sent to the worksheet automatically.</p>' +
        '<div class="vl-btns"><button type="button" class="vl-btn main" id="vl-ia-send">📤 Send my data to the worksheet</button><a class="vl-btn" href="' + back + '" id="vl-ia-back">← Back to the worksheet</a></div>';
      var tabs = host.querySelector('.vl-tabs'); tabs.parentNode.insertBefore(bar, tabs);
      var st = document.createElement('style'); st.textContent = '.vl-ia{border:2px solid #7c3aed;background:#f5f3ff;color:#3b0764;border-radius:14px;padding:12px 14px;margin:0 0 10px}.vl-ia p{margin:.2em 0 .5em}';
      host.appendChild(st);
      host.querySelector('#vl-ia-send').onclick = function () { send(false); };
      host.querySelector('#vl-ia-back').onclick = function (e) { send(true); if (window.opener && !window.opener.closed) { e.preventDefault(); try { window.opener.focus(); } catch (x) {} window.close(); } };
      var rec = api.record; api.record = function (row) { rec(row); send(true); };
      show('exp');
    }
  }
  window.VLab = { mount: mount, chart: chart, legend: legend, markRules: markRules, E: E, fx: fx, COL: COL };
})();
