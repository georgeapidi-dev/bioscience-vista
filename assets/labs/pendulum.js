/* Simple pendulum laboratory: period, length and g · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  var PLACES = { earth: ['Earth (Nairobi)', 9.78], pole: ['Earth (North Pole)', 9.83], moon: ['The Moon', 1.62], mars: ['Mars', 3.71] };
  function period(L, g, amp) { var a = amp * Math.PI / 180; return 2 * Math.PI * Math.sqrt(L / g) * (1 + a * a / 16 + 11 * Math.pow(a, 4) / 3072); }   // large-angle correction
  LABS.pendulum = {
    id: 'pendulum', title: 'Simple pendulum laboratory: period, length and g',
    tags: ['Physics', 'Oscillations and SHM', 'MYP 3–5', 'IGCSE', 'IB DP', 'A Level', 'Kenya CBE'],
    background: '<p>A <b>simple pendulum</b> is a small, heavy bob on a light string. Pulled aside and let go, it swings back and forth. The <b>period</b> T is the time for one complete swing: there and back again.</p>' +
      '<p>For small swings (under about 10°) the motion is <b>simple harmonic</b>, and the period depends only on the length L and the gravitational field strength g: <b>T = 2π√(L/g)</b>. The mass of the bob makes no difference. At large angles the period becomes a little longer.</p>' +
      '<p>Timing one swing is hard to do accurately (reaction time is about 0.2 s), so we time <b>10 or 20 swings</b> and divide. Squaring the formula gives T² = (4π²/g)L, so a graph of T² against L is a straight line through the origin with gradient 4π²/g.</p>',
    objectives: ['Time oscillations accurately by timing many swings.', 'Find how the period depends on length, mass and amplitude.', 'Plot T² against L and use the gradient to find g.', 'Compare the period on Earth, the Moon and Mars.'],
    rq: 'How does the length of a simple pendulum affect its period?',
    hypPrompt: 'Predict what happens to the period if you make the string longer, and if you use a heavier bob.',
    hypothesis: { marks: 3, points: [
      { re: [/longer.*(long|more|increas|slow)|increas.*length.*increas|length.*increase.*period/], marks: 1, ok: 'Longer string, longer period.', miss: 'Say what a longer string does to the period.' },
      { re: [/mass.*(no|not|doesn|same|unchanged)|(no|not|doesn).*mass|heav.*(same|no|not)/], marks: 1, ok: 'Mass makes no difference.', miss: 'Predict whether the mass of the bob changes the period.' },
      { re: [/square root|√|sqrt|not (directly )?proportional|four times|quadruple/], marks: 1, ok: 'Square-root relationship.', miss: 'Go further: is T proportional to L, or to √L? What length gives double the period?' }] },
    variables: { iv: 'length of the string (m)', dv: 'period (time for one complete swing, s)', cv: ['the same bob (mass)', 'a small starting angle (amplitude), under 10°', 'the same place (same g)', 'length measured to the centre of the bob'] },
    apparatus: ['Clamp stand, boss and clamp with two small wooden blocks to grip the string', 'Pendulum bobs: 50 g, 100 g and 200 g', 'Thin string', 'Metre rule', 'Stopwatch', 'Protractor', 'Fiducial marker (a pin or line behind the lowest point)'],
    safety: ['Clamp the stand to the bench so it cannot topple.', 'Keep your face away from the swinging bob.', 'Use a small angle: a wide swing can hit people nearby.'],
    method: ['Set the length, mass and starting angle.', 'Press <b>Release</b> and watch the bob. Time 10 complete swings: start the stopwatch as the bob passes the marker at the lowest point.', 'Press <b>Record</b> to save the time for 10 swings and the period.', 'Repeat for lengths from 0.20 m to 1.20 m.', 'Then keep the length fixed and change the mass, then the angle, then the planet.'],
    controls: [
      { id: 'L', label: 'Length of string', type: 'range', min: 0.1, max: 2, step: 0.05, value: 0.5, unit: 'm' },
      { id: 'm', label: 'Mass of bob', type: 'select', value: '100', options: [['50', '50 g'], ['100', '100 g'], ['200', '200 g']] },
      { id: 'amp', label: 'Starting angle (amplitude)', type: 'range', min: 2, max: 60, step: 1, value: 8, unit: '°' },
      { id: 'where', label: 'Where', type: 'select', value: 'earth', options: Object.keys(PLACES).map(function (k) { return [k, PLACES[k][0]]; }) }
    ],
    columns: [
      { key: 'set', label: 'Set-up', num: false, group: true }, { key: 'L', label: 'Length L', unit: 'm', dp: 2 }, { key: 'm', label: 'Mass', unit: 'g', dp: 0 },
      { key: 'amp', label: 'Angle', unit: '°', dp: 0 }, { key: 't10', label: 'Time for 10 swings', unit: 's', dp: 2 }, { key: 'T', label: 'Period T', unit: 's', dp: 3 }, { key: 'T2', label: 'T²', unit: 's²', dp: 3 }
    ],
    graph: { x: 'L', y: 'T2', group: 'set' },
    hints: ['One complete swing is there AND back, to the same point moving the same way.', 'Period = time for 10 swings ÷ 10.', 'Plot T² (not T) against L to get a straight line.', 'g = 4π² ÷ gradient of the T²–L graph.'],
    analyse: [
      { id: 'g', q: 'Use the gradient of your T² against L graph (Earth, small angle) to calculate g.', marks: 3, lines: 3, number: { value: 9.78, tol: 0.04, unit: 'm/s²', dp: 2, hint: 'Gradient = 4π²/g, so g = 4π² ÷ gradient. Use a large triangle on the line.' } },
      { id: 'mass', q: 'Does the mass of the bob affect the period? Use your results.', marks: 2, lines: 3, points: [
        { re: [/\bno\b|does not|doesn.?t|not affect|same|unchanged|independent/], marks: 1, ok: 'No effect.', miss: 'State whether mass changes the period.' },
        { re: [/\d/], marks: 1, ok: 'Data quoted.', miss: 'Quote two periods for different masses at the same length.' }] },
      { id: 'amp', q: 'What happens to the period at large angles (over about 20°)? Why must the angle be kept small?', marks: 2, lines: 3, points: [
        { re: [/longer|increase|bigger|larger|slightly more/], marks: 1, ok: 'Period increases.', miss: 'Say what happens to the period at large angles.' },
        { re: [/formula|simple harmonic|shm|small.?angle|approximation|only works|2π/], marks: 1, ok: 'The formula is for small angles.', miss: 'Explain: T = 2π√(L/g) only holds for small swings (simple harmonic motion).' }] },
      { id: 'moon', q: 'Calculate the period of a 1.00 m pendulum on the Moon (g = 1.62 m/s²).', marks: 2, lines: 2, number: { value: 4.94, tol: 0.03, unit: 's', dp: 2, hint: 'T = 2π√(L/g).' } }
    ],
    evaluate: [
      { id: 'err', q: 'Why time 10 swings rather than one? Give one other way to reduce the error in the timing.', marks: 2, lines: 3, points: [
        { re: [/reaction time|percentage|uncertaint|spread|divid|more accurate|smaller error/], marks: 1, ok: 'Reaction-time error spread over 10 swings.', miss: 'Explain: the reaction-time error is shared over 10 swings, so the percentage error is smaller.' },
        { re: [/marker|fiducial|lowest point|repeat|average|light gate|data logger|more swings|20 swings/], marks: 1, ok: 'A second improvement.', miss: 'For example: start and stop at a marker at the lowest point, or repeat and average.' }] },
      { id: 'lim', q: 'Give one simplification in this model.', marks: 1, lines: 2, points: [
        { re: [/air resistance|friction|string (has no|massless|mass)|point mass|stretch|damp/], marks: 1, ok: 'A valid simplification.', miss: 'For example: no air resistance or damping, and a string with no mass that does not stretch.' }] }
    ],
    model: '<ul><li>T = 2π√(L/g) × (1 + θ²/16 + 11θ⁴/3072), θ in radians (the large-angle correction). L is measured to the centre of mass of the bob.</li><li>g: Nairobi 9.78, North Pole 9.83, Moon 1.62, Mars 3.71 m/s². The mass has no effect. Your stopwatch adds a reaction-time error of up to ±0.15 s to each 10-swing time.</li></ul>',
    setup: setup
  };

  function setup(api) {
    var raf = 0, t0 = 0, run = false, timed = null;
    api.stage.innerHTML = '<svg viewBox="0 0 420 300" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="A pendulum swinging from a clamp" id="pd-sv"></svg>';
    var sv = api.stage.querySelector('#pd-sv');
    function g() { return PLACES[api.vals().where][1]; }
    function draw(th, t) {
      var v = api.vals(), len = 40 + v.L * 105, x = 210 + len * Math.sin(th), y = 30 + len * Math.cos(th), r = 6 + (+v.m) / 40;
      var h = '<defs><linearGradient id="q-g" x1="0" x2="1"><stop offset="0" stop-color="#cbd5e1" stop-opacity=".6"/><stop offset=".18" stop-color="#fff" stop-opacity=".95"/><stop offset=".5" stop-color="#f8fafc" stop-opacity=".25"/><stop offset="1" stop-color="#94a3b8" stop-opacity=".6"/></linearGradient><linearGradient id="q-m" x1="0" x2="1"><stop offset="0" stop-color="#475569"/><stop offset=".5" stop-color="#e2e8f0"/><stop offset="1" stop-color="#334155"/></linearGradient><radialGradient id="q-b" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#94a3b8"/><stop offset="1" stop-color="#1e293b"/></radialGradient><linearGradient id="q-l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfdbfe"/><stop offset="1" stop-color="#60a5fa"/></linearGradient><filter id="q-s"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-opacity=".25"/></filter></defs>' + '<rect x="120" y="18" width="180" height="10" rx="3" fill="url(#q-m)" filter="url(#q-s)"/><rect x="202" y="22" width="16" height="14" rx="2" fill="#334155"/><line x1="210" y1="28" x2="210" y2="' + (30 + len + 20) + '" stroke="#cbd5e1" stroke-dasharray="4 4"/>' +
        '<path d="M210,30 L' + (210 + 40 * Math.sin(v.amp * Math.PI / 180)) + ',' + (30 + 40 * Math.cos(v.amp * Math.PI / 180)) + '" stroke="#f59e0b" stroke-width="1.5"/>' +
        '<line x1="210" y1="30" x2="' + x + '" y2="' + y + '" stroke="#475569" stroke-width="1.4"/><ellipse cx="' + (210 + (len + 40) * Math.sin(th) * .2) + '" cy="' + (30 + len + 34) + '" rx="' + (r * 1.3) + '" ry="' + (r * .35) + '" fill="#0f172a" opacity=".15"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#q-b)" filter="url(#q-s)"/>' + (window.VLArt ? VLArt.label(210, 34, 250, 40, 'pivot', '#334155') + VLArt.label(x + r * .7, y + r * .7, x + 40, y + 30, 'bob', '#334155') : '') +
        '<text x="12" y="290" font-size="12" fill="#475569">' + E(PLACES[v.where][0]) + ' · g = ' + g() + ' m/s²</text>' +
        '<text x="300" y="60" font-size="13" font-weight="700">⏱ ' + (t || 0).toFixed(2) + ' s</text>';
      sv.innerHTML = h;
    }
    function E(s) { return String(s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }
    function swing() {
      cancelAnimationFrame(raf); var v = api.vals(), T = period(v.L, g(), v.amp), A = v.amp * Math.PI / 180, sp = (window.BV_SIMSPEED || 1);
      t0 = performance.now(); run = true;
      (function step(now) { var t = (now - t0) / 1000 * sp; draw(A * Math.cos(2 * Math.PI * t / T) * Math.exp(-t / 400), Math.min(t, 10 * T)); if (run) raf = requestAnimationFrame(step); })(t0);
      var err = (Math.random() - 0.5) * 0.3; timed = { t10: 10 * T + err, T: (10 * T + err) / 10 };
      api.readings([['Length', v.L.toFixed(2) + ' m'], ['Time for 10 swings', timed.t10.toFixed(2) + ' s'], ['Period', timed.T.toFixed(3) + ' s'], ['T²', (timed.T * timed.T).toFixed(3) + ' s²']]);
      api.status('Swinging. Your stopwatch gave ' + timed.t10.toFixed(2) + ' s for 10 swings. Press Record to save it.');
    }
    api.actions([
      { id: 'go', label: '▶ Release and time 10 swings', main: true, fn: swing },
      { id: 'rec', label: '➕ Record', fn: function () { if (!timed) { api.status('Release the pendulum and time it first.'); return; } var v = api.vals();
        api.record({ set: PLACES[v.where][0] + (v.amp > 15 ? ', large angle' : ''), L: v.L, m: +v.m, amp: v.amp, t10: +timed.t10.toFixed(2), T: +timed.T.toFixed(3), T2: +(timed.T * timed.T).toFixed(3) }); timed = null; } },
      { id: 'stop', label: '■ Stop', fn: function () { run = false; cancelAnimationFrame(raf); draw(0, 0); } }
    ]);
    api.onChange = function () { run = false; cancelAnimationFrame(raf); timed = null; draw(api.vals().amp * Math.PI / 180, 0); };
    api.onShow = function () { draw(api.vals().amp * Math.PI / 180, 0); };
    api.status('Choose a length, then press Release and time 10 swings.');
    draw(api.vals().amp * Math.PI / 180, 0);
  }
})();
