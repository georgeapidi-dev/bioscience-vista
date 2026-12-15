/* Transformations of graphs laboratory: y = a f(b(x − c)) + d · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  var F = { sq: ['y = x²', function (x) { return x * x; }, [0, 0]], abs: ['y = |x|', Math.abs, [0, 0]], cube: ['y = x³', function (x) { return x * x * x; }, [0, 0]],
    sin: ['y = sin x (x in radians)', Math.sin, [Math.PI / 2, 1]], exp: ['y = 2ˣ', function (x) { return Math.pow(2, x); }, [0, 1]], rec: ['y = 1/x', function (x) { return 1 / x; }, [1, 1]] };
  LABS.transform = {
    id: 'transform', title: 'Transformations of graphs laboratory: shifts, stretches and reflections',
    tags: ['Mathematics', 'Functions and graphs', 'MYP 4–5', 'IGCSE', 'IB DP', 'A Level', 'Kenya CBE'],
    background: '<p>A graph can be moved and reshaped by changing its equation. Starting from y = f(x):</p><ul>' +
      '<li><b>y = f(x) + d</b>: translation of d units <b>up</b> (vector (0, d)).</li><li><b>y = f(x − c)</b>: translation of c units to the <b>right</b> (vector (c, 0)). Note the minus sign.</li>' +
      '<li><b>y = a f(x)</b>: vertical stretch, scale factor a. If a is negative the graph is also reflected in the x-axis.</li><li><b>y = f(bx)</b>: horizontal stretch, scale factor 1/b. If b is negative the graph is also reflected in the y-axis.</li></ul>' +
      '<p>Track one <b>key point</b> (for y = x² the vertex (0, 0)) to see each change. A point (p, q) on y = f(x) moves to (p/b + c, a q + d) on y = a f(b(x − c)) + d.</p>',
    objectives: ['Predict and then test the effect of each of a, b, c and d.', 'Track how a key point moves.', 'Describe a transformation in words, including vectors and scale factors.', 'Combine transformations and find the order that matters.'],
    rq: 'How does changing a, b, c and d in y = a f(b(x − c)) + d change the graph of y = f(x)?',
    hypPrompt: 'Predict where the vertex of y = (x − 3)² + 2 will be. Which way does the graph move for (x − 3)?',
    hypothesis: { marks: 2, points: [
      { re: [/\(\s*3\s*,\s*2\s*\)|3 right.*2 up|right 3.*up 2/], marks: 1, ok: 'Vertex (3, 2).', miss: 'Give the coordinates of the new vertex.' },
      { re: [/right/], marks: 1, ok: '(x − 3) moves it right.', miss: 'Say which way (x − 3) moves the graph.' }] },
    variables: { iv: 'one parameter: a, b, c or d', dv: 'position of the key point (x and y), and the shape', cv: ['the same starting function f', 'the other three parameters kept at their starting values (a = 1, b = 1, c = 0, d = 0)'] },
    apparatus: ['Graph plotter (on screen)', 'Squared paper to sketch', 'Table of key points'],
    safety: ['No hazards: this is a simulation. Take a short screen break every 30 minutes.'],
    method: ['Choose a function. Note its key point (shown as a dot).', 'Change only <b>d</b>, then press <b>Record</b> for several values. Reset, then do the same for <b>c</b>, <b>a</b> and <b>b</b>.', 'For each, write a rule for where the key point goes.', 'Then combine two transformations, such as a = 2 and d = 3. Does the order matter?', 'Sketch one combined graph on paper before you check it on screen.'],
    controls: [
      { id: 'f', label: 'Starting function f(x)', type: 'select', value: 'sq', options: Object.keys(F).map(function (k) { return [k, F[k][0]]; }) },
      { id: 'a', label: 'a (vertical stretch)', type: 'range', min: -3, max: 3, step: 0.5, value: 1, unit: '' },
      { id: 'b', label: 'b (horizontal stretch: factor 1/b)', type: 'range', min: -3, max: 3, step: 0.5, value: 1, unit: '' },
      { id: 'c', label: 'c (move right)', type: 'range', min: -5, max: 5, step: 0.5, value: 0, unit: '' },
      { id: 'd', label: 'd (move up)', type: 'range', min: -5, max: 5, step: 0.5, value: 0, unit: '' }
    ],
    columns: [
      { key: 'fn', label: 'Graph', num: false, group: true }, { key: 'a', label: 'a', unit: '', dp: 1 }, { key: 'b', label: 'b', unit: '', dp: 1 }, { key: 'c', label: 'c', unit: '', dp: 1 }, { key: 'd', label: 'd', unit: '', dp: 1 },
      { key: 'kx', label: 'Key point x', unit: '', dp: 2 }, { key: 'ky', label: 'Key point y', unit: '', dp: 2 }
    ],
    graph: { x: 'c', y: 'kx', group: 'fn' },
    hints: ['Change only one parameter at a time.', 'f(x − c): the sign is opposite to what you might expect. (x − 3) moves right.', 'a multiplies the y-coordinates; b divides the x-coordinates.', 'Key point (p, q) goes to (p/b + c, aq + d).'],
    analyse: [
      { id: 'rules', q: 'Write a rule for each parameter, in words. Use your recorded key points.', marks: 4, lines: 5, points: [
        { re: [/d.*(up|vertical(ly)? trans|y.?direction)/], marks: 1, ok: 'd: up.', miss: 'Describe d.' },
        { re: [/c.*(right|horizontal(ly)? trans|x.?direction)/], marks: 1, ok: 'c: right.', miss: 'Describe c.' },
        { re: [/a.*(vertical(ly)? stretch|stretch.*(vertical|y)|multipl.*y)/], marks: 1, ok: 'a: vertical stretch.', miss: 'Describe a.' },
        { re: [/b.*(horizontal(ly)? stretch|stretch.*(horizontal|x)|1\s*\/\s*b|divid.*x|compress|squash)/], marks: 1, ok: 'b: horizontal stretch, factor 1/b.', miss: 'Describe b, with its scale factor.' }] },
      { id: 'neg', q: 'What does a negative value of a do? And a negative value of b?', marks: 2, lines: 3, points: [
        { re: [/a.*reflect.*x.?axis|reflect.*x.?axis/], marks: 1, ok: 'a < 0: reflection in the x-axis.', miss: 'Describe negative a.' },
        { re: [/b.*reflect.*y.?axis|reflect.*y.?axis/], marks: 1, ok: 'b < 0: reflection in the y-axis.', miss: 'Describe negative b.' }] },
      { id: 'vtx', q: 'Find the vertex of y = 2(x + 1)² − 4.', marks: 2, lines: 2, points: [{ re: [/\(\s*-\s*1\s*,\s*-\s*4\s*\)|−1\s*,\s*−4/], marks: 2, ok: '(−1, −4).', miss: 'Here c = −1 and d = −4; a = 2 stretches but does not move the vertex.' }] }
    ],
    evaluate: [
      { id: 'order', q: 'Compare y = 2f(x) + 3 with y = 2(f(x) + 3). Does the order of a stretch and a translation matter? Explain with a key point.', marks: 3, lines: 4, points: [
        { re: [/yes|matters|different|not the same/], marks: 1, ok: 'Yes, order matters.', miss: 'Say whether the order matters.' },
        { re: [/\+ ?6|6 up|up 6|\(0\s*,\s*6\)/], marks: 1, ok: '2(f(x) + 3) moves it up 6.', miss: 'Work out where (0, 0) on y = x² goes in each case: (0, 3) and (0, 6).' },
        { re: [/\(0\s*,\s*3\)|3 up|up 3|stretch first|stretched/], marks: 1, ok: 'Explained.', miss: 'Explain: in the second, the translation happens first and is then stretched.' }] },
      { id: 'lim', q: 'Why is it useful to track a key point rather than the whole graph?', marks: 1, lines: 2, points: [
        { re: [/easy|simple|one point|quick|coordinates|exact|check/], marks: 1, ok: 'One point is easy to follow and check.', miss: 'One point with exact coordinates is quicker to follow and to check.' }] }
    ],
    model: '<ul><li>The plotter draws y = a f(b(x − c)) + d exactly. Key points: x² (0, 0), |x| (0, 0), x³ (0, 0), sin x (π/2, 1), 2ˣ (0, 1), 1/x (1, 1).</li><li>The key point (p, q) is shown at (p/b + c, aq + d). The original graph is drawn faintly for comparison.</li></ul>',
    setup: setup
  };

  function setup(api) {
    api.stage.innerHTML = '<svg viewBox="0 0 420 300" style="width:100%;height:auto;background:#fff;border-radius:12px;border:1px solid #e2e8f0" role="img" aria-label="Graph of the original and transformed function" id="tf-sv"></svg>';
    var sv = api.stage.querySelector('#tf-sv'), S = 21, OX = 210, OY = 150;
    function key() { var v = api.vals(), p = F[v.f][2], b = v.b || 0.5; return [p[0] / b + v.c, v.a * p[1] + v.d]; }
    function path(fn) { var d = '', pen = false; for (var X = -10; X <= 10; X += 0.02) { var Y = fn(X); if (!isFinite(Y) || Math.abs(Y) > 8) { pen = false; continue; } d += (pen ? 'L' : 'M') + (OX + X * S).toFixed(1) + ',' + (OY - Y * S).toFixed(1); pen = true; } return d; }
    function draw() {
      var v = api.vals(), f = F[v.f][1], b = v.b || 0.5, h = '';
      for (var i = -10; i <= 10; i++) { h += '<line x1="' + (OX + i * S) + '" y1="0" x2="' + (OX + i * S) + '" y2="300" stroke="' + (i ? '#f1f5f9' : '#334155') + '"/>'; if (i && i % 2 === 0) h += '<text x="' + (OX + i * S - 4) + '" y="' + (OY + 13) + '" font-size="9" fill="#64748b">' + i + '</text>'; }
      for (var j = -7; j <= 7; j++) { h += '<line x1="0" y1="' + (OY - j * S) + '" x2="420" y2="' + (OY - j * S) + '" stroke="' + (j ? '#f1f5f9' : '#334155') + '"/>'; if (j && j % 2 === 0) h += '<text x="' + (OX + 4) + '" y="' + (OY - j * S + 3) + '" font-size="9" fill="#64748b">' + j + '</text>'; }
      h += '<path d="' + path(f) + '" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4"/>';
      h += '<path d="' + path(function (x) { return v.a * f(b * (x - v.c)) + v.d; }) + '" fill="none" stroke="#2563eb" stroke-width="3"/>';
      var p0 = F[v.f][2], k = key();
      h += '<circle cx="' + (OX + p0[0] * S) + '" cy="' + (OY - p0[1] * S) + '" r="4" fill="#94a3b8"/><circle cx="' + (OX + k[0] * S) + '" cy="' + (OY - k[1] * S) + '" r="5" fill="#dc2626"/>';
      h += '<text x="8" y="18" font-size="13" font-weight="700" fill="#1e293b">y = ' + (v.a === 1 ? '' : v.a + ' ') + 'f(' + (b === 1 ? '' : b) + (v.c ? '(x ' + (v.c > 0 ? '− ' + v.c : '+ ' + (-v.c)) + ')' : 'x') + ')' + (v.d ? (v.d > 0 ? ' + ' + v.d : ' − ' + (-v.d)) : '') + '</text><text x="8" y="34" font-size="11" fill="#64748b">f(x): ' + F[v.f][0].replace('y = ', '') + ' (dashed)</text>';
      sv.innerHTML = h;
      api.readings([['Key point', '(' + k[0].toFixed(2) + ', ' + k[1].toFixed(2) + ')'], ['Original key point', '(' + p0[0].toFixed(2) + ', ' + p0[1].toFixed(2) + ')']]);
    }
    api.actions([
      { id: 'rec', label: '➕ Record key point', main: true, fn: function () { var v = api.vals(), k = key(); api.record({ fn: F[v.f][0].replace('y = ', ''), a: v.a, b: v.b, c: v.c, d: v.d, kx: +k[0].toFixed(2), ky: +k[1].toFixed(2) }); } },
      { id: 'reset', label: '↺ Reset a, b, c, d', fn: function () { api.setControl('a', 1); api.setControl('b', 1); api.setControl('c', 0); api.setControl('d', 0); draw(); api.status('Back to a = 1, b = 1, c = 0, d = 0.'); } }
    ]);
    api.onChange = function () { if (api.vals().b === 0) api.status('b = 0 squashes the graph to a line: try another value.'); draw(); };
    api.onShow = draw;
    api.status('Change one slider at a time and record the key point (red).');
    draw();
  }
})();
