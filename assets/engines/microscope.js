/* EduZella lesson engines · BIOLOGY: the microscope (26 Dec 2026).
   A strip of red onion epidermis in sucrose solution. The student focuses, changes objective, counts plasmolysed cells and builds the graph.
   MODEL: every cell begins to plasmolyse at its own sucrose concentration; the values are spread normally about 0.42 mol dm⁻³ (SD 0.06), and each new
   onion differs a little. Concentrations and spread are chosen for teaching. Water potentials of sucrose solutions at 20 °C are rounded textbook
   values (kPa). In the turgid state the small change in cell volume is left out, so the solute potential stays constant there. */
(function () {
  if (!window.EZEngine) return;
  var PSI = [[0, 0], [0.1, -260], [0.2, -540], [0.3, -860], [0.4, -1120], [0.5, -1450], [0.6, -1800], [0.8, -2580], [1, -3510]];
  function psi(c) { for (var i = 1; i < PSI.length; i++) if (c <= PSI[i][0] + 1e-9) { var a = PSI[i - 1], b = PSI[i]; return a[1] + (b[1] - a[1]) * (c - a[0]) / (b[0] - a[0]); } return PSI[PSI.length - 1][1]; }
  var COLS = 6, ROWS = 12, CW = 1 / 4.7, CH = 1 / 9.4;
  EZEngine.register('microscope', { mount: function (h, Z) {
    var $ = Z.$, R = Z.rnd, U = Z.syl.unit, ST = Z.state, st = { c: 0, obj: 40, focus: 3, sel: {}, busy: 0, pick: -1, helped: 0 }, cells = [], count = 0, onion = ST.onion || 1;
    function bell(s) { return (R(s) + R(s + 31) + R(s + 67) + R(s + 101) - 2) / 0.577; }   // roughly normal, SD 1
    function grow() {
      cells = []; var shift = bell(onion * 13 + 5) * 0.012;
      function V(kind, r, c) { return [c * CW - 0.14, r * CH - 0.1, (R(r * 17 + c * 5 + kind * 91 + onion * 7) - .5) * CW * .16, (R(r * 23 + c * 11 + kind * 57 + onion * 3) - .5) * CH * .3]; }
      for (var r = 0; r < ROWS; r++) for (var c = 0; c < COLS; c++) {
        var o = r % 2 ? .5 : 0, P = function (rr, cc) { var v = V(rr, rr, Math.round(cc * 2)); return [v[0] + v[2], v[1] + v[3]]; };   // corners are shared, so neighbours fit together
        var poly = [P(r, c + o), P(r, c + o + .5), P(r, c + o + 1), P(r + 1, c + o + 1), P(r + 1, c + o + .5), P(r + 1, c + o)];
        var x = 0, y = 0; poly.forEach(function (p) { x += p[0] / 6; y += p[1] / 6; });
        var k = { p: poly, x: x, y: y, thr: 0, n: R(r * 3 + c * 41 + onion), s: 0, hue: R(r * 9 + c * 2 + onion * 5) }; k.inn = Math.hypot(x - .5, y - .5) < .445; cells.push(k);
      }
      var inn = cells.filter(function (k) { return k.inn; }), n = inn.length; count = n;   // spread the thresholds evenly through a normal curve, so every onion is realistic whatever its size
      var z = inn.map(function (_, i) { return 0.42 + shift + 0.06 * probit((i + .5) / n) + (R(i * 7 + onion * 19) - .5) * .012; });
      inn.map(function (k, i) { return [R(i * 29 + onion * 11), k]; }).sort(function (a, b) { return a[0] - b[0]; }).forEach(function (e, i) { e[1].thr = z[i]; });
      cells.forEach(function (k, i) { if (!k.inn) k.thr = 0.42 + 0.06 * bell(i + onion * 50); });
    }
    function probit(p) { var a = p < .5 ? p : 1 - p, t = Math.sqrt(-2 * Math.log(a)), v = t - (2.30753 + .27061 * t) / (1 + .99229 * t + .04481 * t * t); return p < .5 ? -v : v; }
    function gone(k) { return st.c > k.thr; }
    function want(k) { return gone(k) ? Math.min(1, .34 + (st.c - k.thr) * 1.5) : 0; }
    grow();
    h.innerHTML = '<div class="mic"><canvas tabindex="0" role="img" aria-label="Microscope view of red onion cells. Tap a cell to count it."></canvas></div>' +
      '<div class="ez-row"><label for="ez-con">Sucrose solution<select id="ez-con">' + PSI.map(function (p) { return '<option value="' + p[0] + '">' + (p[0] ? Z.num(p[0], 1) + ' ' + U : 'Distilled water') + '</option>'; }).join('') + '</select></label><label for="ez-foc"><span>Focus</span><input type="range" id="ez-foc" min="0" max="10" step="1" value="3"></label></div>' +
      '<div class="ez-row"><button type="button" class="ez-b l" data-m="obj">Change to ×100</button><button type="button" class="ez-b l" data-m="rec">Record this count</button><button type="button" class="ez-b l" data-m="new">New onion</button><button type="button" class="ez-b l" data-m="help" hidden>Count for me</button></div>' +
      (Z.syl.potential ? '<div class="ez-psi" id="ez-psi"></div>' : '') + '<p class="ez-cap" aria-live="polite"></p>';
    var cv = $('canvas', h), cap = $('.ez-cap', h), g = cv.getContext('2d'), W = 0;
    function say(t) { cap.textContent = t; }
    function idle() { var n = Object.keys(st.sel).length; say(st.busy > 0 ? 'Water is moving. Watch the pink part inside each wall.' : st.obj === 100 ? '×100. The wall keeps its shape. The membrane is at the edge of the pink part.' : Math.abs(st.focus - 7) > 1 ? 'The view is not sharp. Move the focus.' : 'Onion ' + onion + '. Tap every plasmolysed cell. Leave out cells cut off by the edge. Counted: ' + n + ' of ' + count + '.'); }
    function smooth(pts) { var n = pts.length, m = function (a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }, s = m(pts[n - 1], pts[0]); g.beginPath(); g.moveTo(s[0], s[1]); for (var i = 0; i < n; i++) { var e = m(pts[i], pts[(i + 1) % n]); g.quadraticCurveTo(pts[i][0], pts[i][1], e[0], e[1]); } g.closePath(); }
    function ring(k, f) { var out = []; k.p.forEach(function (p, i) { var q = k.p[(i + 1) % 6]; for (var j = 0; j < 4; j++) out.push([p[0] + (q[0] - p[0]) * j / 4, p[1] + (q[1] - p[1]) * j / 4]); });
      var ax = CW * .46, ay = CH * .43, s = k.s; return out.map(function (p) { var dx = p[0] - k.x, dy = p[1] - k.y, a = Math.atan2(dy / ay, dx / ax), ex = Math.cos(a) * ax * .74, ey = Math.sin(a) * ay * .78, b = Math.min(1, s * 1.15), i = f - s * .12; return [(k.x + (dx * (1 - b) + ex * b) * i), (k.y + (dy * (1 - b) + ey * b) * i)]; }); }
    function draw() {
      var w = cv.clientWidth; if (!w) return; var d = Math.min(2, window.devicePixelRatio || 1); if (W !== w) { W = w; cv.width = cv.height = Math.round(w * d); }
      var z = st.obj === 100 ? 2.5 : 1, ox = .5, oy = .5, focus = cells[COLS * 5 + 2]; if (z > 1) { ox = focus.x; oy = focus.y + CH * .35; }
      var X = function (p) { return [((p[0] - ox) * z + .5) * w, ((p[1] - oy) * z + .5) * w]; };
      g.setTransform(d, 0, 0, d, 0, 0); g.fillStyle = '#fbf4e6'; g.fillRect(0, 0, w, w); g.lineJoin = 'round';
      cells.forEach(function (k, i) {
        var wall = k.p.map(X); g.beginPath(); wall.forEach(function (p, j) { g[j ? 'lineTo' : 'moveTo'](p[0], p[1]); }); g.closePath(); g.fillStyle = '#fffaf0'; g.fill();
        var pr = ring(k, .93).map(X), c = X([k.x, k.y]), s = k.s, u = w * z, base = [206 - s * 62 - k.hue * 16, 118 - s * 70 - k.hue * 14, 176 - s * 44];
        smooth(pr); var gr = g.createRadialGradient(c[0] - u * .02, c[1] - u * .015, u * .008, c[0], c[1], u * CW * .62); gr.addColorStop(0, 'rgb(' + base.map(function (v) { return Math.min(255, v + 26) | 0; }) + ')'); gr.addColorStop(1, 'rgb(' + base.map(function (v) { return v | 0; }) + ')'); g.fillStyle = gr; g.fill();
        g.strokeStyle = '#64143f'; g.lineWidth = z > 1 ? 1.8 : 1; g.stroke();
        var nx = k.x + (k.n - .5) * CW * (.7 - s * .35), ny = k.y + CH * (.2 - s * .06) * (k.n > .5 ? 1 : -1), nn = X([nx, ny]); g.fillStyle = '#e9c6d6'; g.strokeStyle = '#64143f'; g.beginPath(); g.ellipse(nn[0], nn[1], u * .0115, u * .0085, k.n, 0, 7); g.fill(); g.lineWidth = 1; g.stroke(); g.fillStyle = '#64143f'; g.beginPath(); g.arc(nn[0] + u * .002, nn[1], u * .0026, 0, 7); g.fill();
      });
      cells.forEach(function (k) { var wall = k.p.map(X); g.beginPath(); wall.forEach(function (p, j) { g[j ? 'lineTo' : 'moveTo'](p[0], p[1]); }); g.closePath(); g.strokeStyle = '#a68a52'; g.lineWidth = Math.max(3, w * .0085 * z); g.stroke(); g.strokeStyle = '#f0e2bd'; g.lineWidth = Math.max(1, w * .003 * z); g.stroke(); });
      if (z === 1) cells.forEach(function (k, i) { if (!st.sel[i]) return; var p = X([k.x, k.y]); g.fillStyle = '#ffd84d'; g.strokeStyle = '#12182b'; g.lineWidth = 2; g.beginPath(); g.arc(p[0], p[1], 10, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(p[0] - 4.5, p[1]); g.lineTo(p[0] - 1, p[1] + 4); g.lineTo(p[0] + 5, p[1] - 4); g.stroke(); });
      var v = g.createRadialGradient(w / 2, w / 2, w * .36, w / 2, w / 2, w * .5); v.addColorStop(0, 'rgba(40,10,30,0)'); v.addColorStop(1, 'rgba(40,10,30,.34)'); g.fillStyle = v; g.fillRect(0, 0, w, w);
      if (z > 1 && Math.abs(st.focus - 7) < 2) {
        g.font = '700 14px Inter,system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; var tag = function (t, x, y, to) { var m = g.measureText(t).width; g.strokeStyle = '#12182b'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(to[0], to[1]); g.stroke(); g.fillStyle = '#12182b'; g.beginPath(); g.arc(to[0], to[1], 3, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.roundRect ? g.roundRect(x - m / 2 - 8, y - 13, m + 16, 26, 7) : g.rect(x - m / 2 - 8, y - 13, m + 16, 26); g.fill(); g.fillStyle = '#12182b'; g.fillText(t, x, y); };
        var k = focus, pp = ring(k, .93).map(X), top = k.p.map(X), big = pp.reduce(function (a, p) { return p[1] > a[1] ? p : a; });
        tag('cell wall', w * .5, w * .13, [(top[0][0] + top[1][0]) / 2, (top[0][1] + top[1][1]) / 2]); tag('cell membrane', w * .33, w * .87, big); tag('vacuole with pigment', w * .62, w * .74, X([k.x + CW * .12, k.y + CH * .04]));
        if (k.s > .1) tag('gap', w * .5, w * .24, (function () { var a = pp.reduce(function (q, p) { return p[0] < q[0] ? p : q; }), b = top.reduce(function (q, p) { return p[0] < q[0] ? p : q; }); return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; })()); }
      cv.style.filter = st.focus === 7 ? '' : 'blur(' + (Math.abs(st.focus - 7) * .75).toFixed(1) + 'px)';
      bars();
    }
    function bars() {
      var b = document.getElementById('ez-psi'); if (!b) return; var k = cells[st.pick >= 0 ? st.pick : COLS * 5 + 2], out = psi(st.c), in0 = psi(k.thr), s = st.c > k.thr ? out : in0, p = st.c > k.thr ? 0 : out - in0, M = 3600;
      function row(n, v, c) { return '<div><span>' + n + '</span><i style="--k:' + c + '"><b style="width:' + Math.min(100, Math.abs(v) / M * 100) + '%"></b></i><em>' + (v > 0 ? '+' : '') + Z.num(v, 0) + ' kPa</em></div>'; }
      b.innerHTML = '<b>' + (st.pick >= 0 ? 'The cell you tapped' : 'One cell near the centre') + ', at equilibrium</b>' + row('Solution ψ<sub>w</sub>', out, '#0b6a8f') + row('Cell ψ<sub>w</sub>', s + p, '#8a1f63') + row('Cell ψ<sub>s</sub>', s, '#b45309') + row('Cell ψ<sub>p</sub>', p, '#0a7a4b');
    }
    var raf = 0, last = 0;
    function tick(t) { var d = Math.min(.05, (t - last) / 1000); last = t; st.busy -= d; cells.forEach(function (k) { k.s += (want(k) - k.s) * Math.min(1, d * 3.2); if (Math.abs(want(k) - k.s) < .004) k.s = want(k); }); if (st.busy <= 0) { cells.forEach(function (k) { k.s = want(k); }); raf = 0; idle(); draw(); return; } draw(); raf = requestAnimationFrame(tick); }
    function mount(c, quick) { st.c = c; st.sel = {}; var s = $('#ez-con', h); s.value = String(c); st.busy = quick || (window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches) ? .01 : 2.2; last = performance.now(); if (!raf) raf = requestAnimationFrame(tick); idle();
      if (c >= .6) Z.done('hyper'); if (c === 0 && Z.state.m.hyper) Z.done('back'); }
    function focus(v) { st.focus = v; $('#ez-foc', h).value = v; if (v === 7) Z.done('focus'); draw(); if (st.busy <= 0) idle(); }
    function obj(o) { st.obj = o; $('[data-m=obj]', h).textContent = o === 40 ? 'Change to ×100' : 'Back to ×40'; if (o === 100 && st.c > .5) Z.done('mag'); draw(); idle(); }
    $('#ez-con', h).addEventListener('change', function () { mount(+this.value); });
    $('#ez-foc', h).addEventListener('input', function () { focus(+this.value); });
    cv.addEventListener('click', function (e) { var b = cv.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height; if (st.obj !== 40) return;
      var i = -1; cells.forEach(function (k, j) { var ins = false; for (var a = 0, c = 5; a < 6; c = a++) { var p = k.p[a], q = k.p[c]; if ((p[1] > y) !== (q[1] > y) && x < (q[0] - p[0]) * (y - p[1]) / (q[1] - p[1]) + p[0]) ins = !ins; } if (ins) i = j; });
      if (i < 0) return; st.pick = i; if (!cells[i].inn) { say('That cell is cut off by the edge of the view. Leave it out, so every count uses the same ' + count + ' cells.'); bars(); return; }
      if (st.sel[i]) delete st.sel[i]; else st.sel[i] = 1; idle(); draw(); });
    function record(n) { Z.evidence({ k: onion + '/' + st.c, o: onion, c: st.c, n: n, of: count, p: Math.round(n / count * 1000) / 10 }, 'k'); say('Recorded for onion ' + onion + ': ' + n + ' of ' + count + ' cells, ' + Math.round(n / count * 100) + '%.');
      var cs = {}; Z.state.ev.forEach(function (e) { if (e.o === onion) cs[e.c] = 1; }); if (Object.keys(cs).length >= 4) Z.done('four'); var on = {}; Z.state.ev.forEach(function (e) { (on[e.c] = on[e.c] || {})[e.o] = 1; }); if (Object.keys(on).some(function (c) { return Object.keys(on[c]).length >= 3; })) Z.done('three'); }
    $('[data-m=rec]', h).addEventListener('click', function () {
      if (st.busy > 0) return say('Wait until the cells stop changing.'); if (st.obj !== 40) return say('Go back to ×40 to count the whole view.'); if (Math.abs(st.focus - 7) > 1) return say('Sharpen the focus first. A blurred view gives a wrong count.');
      var need = cells.filter(function (k) { return k.inn && gone(k); }).length, got = Object.keys(st.sel), wrong = got.filter(function (i) { return !gone(cells[i]); }).length;
      if (wrong || Math.abs(got.length - need) > 1) return say(wrong ? 'Count again. At least one cell you tapped is not plasmolysed: its membrane still touches the wall all round.' : got.length < need ? 'Count again. Some plasmolysed cells are not tapped yet.' : 'Count again.');
      ST.hand = (ST.hand || 0) + 1; Z.keep(); record(got.length); helpBtn(); });
    function helpBtn() { $('[data-m=help]', h).hidden = (ST.hand || 0) < 3; }
    $('[data-m=help]', h).addEventListener('click', function () { if (st.busy > 0) return say('Wait until the cells stop changing.'); st.sel = {}; cells.forEach(function (k, i) { if (k.inn && gone(k)) st.sel[i] = 1; }); draw(); record(Object.keys(st.sel).length); });
    $('[data-m=new]', h).addEventListener('click', function () { onion = onion >= 5 ? 1 : onion + 1; ST.onion = onion; Z.keep(); st.pick = -1; grow(); mount(st.c, true); });
    $('[data-m=obj]', h).addEventListener('click', function () { obj(st.obj === 40 ? 100 : 40); });
    helpBtn(); draw(); idle();
    if (window.ResizeObserver) new ResizeObserver(function () { if (cv.isConnected) draw(); }).observe(cv);
    function groups(ev) { var g1 = {}; ev.forEach(function (e) { (g1[e.c] = g1[e.c] || []).push(e.p); }); return Object.keys(g1).map(Number).sort(function (a, b) { return a - b; }).map(function (c) { var v = g1[c], m = v.reduce(function (a, b) { return a + b; }, 0) / v.length, sd = v.length > 1 ? Math.sqrt(v.reduce(function (a, b) { return a + (b - m) * (b - m); }, 0) / (v.length - 1)) : 0; return { c: c, m: m, sd: sd, n: v.length }; }); }
    function half(ev) { var q = groups(ev); for (var i = 1; i < q.length; i++) if (q[i - 1].m < 50 && q[i].m >= 50) return q[i - 1].c + (50 - q[i - 1].m) / (q[i].m - q[i - 1].m) * (q[i].c - q[i - 1].c); return null; }
    return {
      results: function (ev) { if (!ev.length) return '<p class="ez-f">No counts yet. Choose a solution, sharpen the focus, tap the plasmolysed cells, then record.</p>'; var q = groups(ev), rep = q.some(function (x) { return x.n > 1; });
        return Z.chart({ x: [0, 1], y: [0, 100], xl: 'Sucrose concentration (' + U + ')', yl: 'Plasmolysed cells (%)', guide: 50, pts: q.map(function (x) { return [x.c, x.m, x.n > 2 ? x.sd : 0]; }), alt: 'Your graph of plasmolysed cells against sucrose concentration, with a line at 50 percent.' }) +
          '<div class="ez-tb"><table><thead><tr><th>Sucrose (' + U + ')</th><th>Onions</th><th>' + (rep ? 'Mean' : 'Plasmolysed') + ' (%)</th>' + (rep ? '<th>SD</th>' : '') + '</tr></thead><tbody>' + q.map(function (x) { return '<tr><td>' + Z.num(x.c, 1) + '</td><td>' + x.n + '</td><td>' + Z.num(x.m, 0) + '</td>' + (rep ? '<td>' + (x.n > 1 ? Z.num(x.sd, 1) : '') + '</td>' : '') + '</tr>'; }).join('') + '</tbody></table></div>' + (q.some(function (x) { return x.n > 2; }) ? '<p>Error bars show one standard deviation above and below the mean.</p>' : ''); },
      value: function (k) { if (k === 'half') { var v = half(ST.ev); return v == null ? .42 : v; } return NaN; },
      report: function (ev) { return ev.length ? 'Counts: ' + groups(ev).map(function (x) { return Z.num(x.c, 1) + ' ' + U + ' = ' + Z.num(x.m, 0) + '% plasmolysed' + (x.n > 1 ? ' (mean of ' + x.n + ' onions)' : ''); }).join('; ') : ''; },
      tour: function () { return [
        ['This is the outer skin of a red onion, seen at forty times magnification.', function () { obj(40); mount(0, true); focus(7); }],
        ['Each cell has a strong wall around it. The pink colour is pigment dissolved in the vacuole.'],
        ['Now the water is replaced with strong sucrose solution.', function () { mount(.8); }],
        ['Water leaves each cell by osmosis. The pink part gets smaller and darker.'],
        ['Look closer. The wall has kept its shape, but the membrane has pulled away from it. This is plasmolysis.', function () { obj(100); }],
        ['The gap is full of sucrose solution, because the wall lets it through.'],
        ['Put the cells back in distilled water, and water enters again. The cells recover.', function () { obj(40); mount(0); }],
        ['Now it is your turn. Find the concentration that plasmolyses half of the cells.']]; },
      _test: { cells: cells, set: mount, state: st, half: function () { return half(ST.ev); }, all: function () { return { count: count, cells: cells, gone: gone }; } }
    };
  } });
})();
