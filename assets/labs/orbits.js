/* Space laboratory: planets, orbits and gravity · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  // name, distance from Sun (AU), orbital period (Earth years), surface gravity (N/kg), colour, radius px
  var PL = [['Mercury', 0.387, 0.241, 3.7, '#a8a29e', 3], ['Venus', 0.723, 0.615, 8.9, '#fbbf24', 4], ['Earth', 1.0, 1.0, 9.8, '#3b82f6', 4], ['Mars', 1.524, 1.881, 3.7, '#ef4444', 3],
    ['Jupiter', 5.203, 11.86, 24.8, '#d97706', 8], ['Saturn', 9.537, 29.46, 10.4, '#fde68a', 7], ['Uranus', 19.19, 84.01, 8.9, '#67e8f9', 6], ['Neptune', 30.07, 164.8, 11.2, '#6366f1', 6]];
  LABS.orbits = {
    id: 'orbits', title: 'Space laboratory: planets, orbits and Kepler\'s third law',
    tags: ['Physics', 'Space and astronomy', 'MYP 1–5', 'IGCSE', 'IB DP', 'A Level', 'Kenya CBE'],
    background: '<p>The planets orbit the Sun because of <b>gravity</b>, which provides the <b>centripetal force</b> towards the Sun. The further a planet is from the Sun, the weaker the pull, the slower it moves and the longer its orbit (its year) takes.</p>' +
      '<p>Johannes Kepler found that the square of the orbital period is proportional to the cube of the orbital radius: <b>T² ∝ r³</b>. With T in Earth years and r in astronomical units (1 AU = the Earth–Sun distance, about 150 million km), <b>T² = r³</b> for every planet. Newton later showed this follows from his law of gravitation: T² = (4π² ÷ GM) r³.</p>' +
      '<p>Your <b>weight</b> on a planet is W = m g, where g is that planet\'s gravitational field strength.</p>',
    objectives: ['Measure orbital radius and period for each planet.', 'Show that T² ÷ r³ is the same for all planets (Kepler\'s third law).', 'Use the law to predict the period of an object at a given distance.', 'Compare your weight on different planets using W = mg.'],
    rq: 'How does the time a planet takes to orbit the Sun depend on its distance from the Sun?',
    hypPrompt: 'Predict how the length of a planet\'s year changes with its distance from the Sun. Explain.',
    hypothesis: { marks: 2, points: [
      { re: [/longer|increase|more time/], marks: 1, ok: 'Further = longer year.', miss: 'Say what happens to the year length further out.' },
      { re: [/gravity.{0,40}weaker|weaker.{0,40}(gravity|pull)|slower|further to travel|longer path|bigger orbit/], marks: 1, ok: 'Weaker gravity, slower, longer path.', miss: 'Explain: weaker gravity, slower speed and a longer path.' }] },
    variables: { iv: 'planet (orbital radius)', dv: 'orbital period', cv: ['the same central star (the Sun)', 'measure one full orbit'] },
    apparatus: ['Model solar system (this simulation, distances and periods from NASA planetary fact sheets)', 'Calculator or spreadsheet'],
    safety: ['Never look at the Sun, even through binoculars or a telescope.'],
    method: ['Choose a planet. Press <b>Time one orbit</b> and record its radius and period.', 'Repeat for all eight planets.', 'Calculate T², r³ and T² ÷ r³ for each.', 'Plot T² against r³: a straight line through the origin confirms Kepler\'s third law.', 'Use the weight calculator for the same mass on each planet.'],
    controls: [
      { id: 'p', label: 'Planet', type: 'select', value: '2', options: PL.map(function (p, i) { return [String(i), p[0]]; }) },
      { id: 'm', label: 'Your mass (for weight)', type: 'range', min: 30, max: 90, step: 5, value: 55, unit: 'kg' }
    ],
    columns: [{ key: 'pl', label: 'Planet', num: false }, { key: 'r', label: 'Radius r', unit: 'AU', dp: 3 }, { key: 'T', label: 'Period T', unit: 'years', dp: 3 }, { key: 'r3', label: 'r³', dp: 2 }, { key: 'T2', label: 'T²', dp: 2 }, { key: 'k', label: 'T² ÷ r³', dp: 3 }, { key: 'W', label: 'Weight there', unit: 'N', dp: 0 }],
    graph: { x: 'r3', y: 'T2' },
    hints: ['T² ÷ r³ should be close to 1 for every planet (in years and AU).', 'Use a log–log graph or leave out Uranus and Neptune to see the inner planets clearly.', 'Weight = mass × g.'],
    analyse: [
      { id: 'k', q: 'Calculate T² ÷ r³ for Jupiter. What do you notice when you compare it with Earth?', marks: 2, lines: 3, points: [
        { re: [/(1\.0|1\b|0\.99|1\.00)/], marks: 1, ok: 'About 1.00.', miss: 'Calculate: 11.86² ÷ 5.203³ ≈ 1.00.' },
        { re: [/same|equal|constant/], marks: 1, ok: 'The same for both.', miss: 'It is the same as for Earth: a constant.' }] },
      { id: 'pred', q: 'An asteroid orbits the Sun at 2.8 AU. Use Kepler\'s third law to predict its orbital period in years.', marks: 2, lines: 2, number: { value: Math.pow(2.8, 1.5), tol: 0.02, unit: 'years', dp: 2, hint: 'T = √(r³) = √(2.8³).' } },
      { id: 'w', q: 'What is the weight of a 60 kg astronaut on Mars (g = 3.7 N/kg)?', marks: 1, lines: 1, number: { value: 222, tol: 0.01, unit: 'N', dp: 0 } }
    ],
    evaluate: [{ id: 'ev', q: 'Kepler\'s law uses circular orbits. Real orbits are ellipses. Why does the law still work well?', marks: 2, lines: 3, points: [
      { re: [/nearly circular|almost circular|close to circ|small eccentricit/], marks: 1, ok: 'Orbits are nearly circular.', miss: 'Most planetary orbits are nearly circular.' },
      { re: [/semi.?major|average distance|mean distance/], marks: 1, ok: 'Uses the average distance (semi-major axis).', miss: 'For an ellipse r is the average distance (semi-major axis).' }] }],
    model: '<ul><li>Orbital radii (AU), periods (Earth years) and surface gravity (N/kg) from NASA planetary fact sheets, rounded. Orbits drawn as circles with distances compressed (√r) so all planets fit; the speed of each planet is correct relative to the others.</li></ul>',
    setup: setup
  };
  function setup(api) {
    var t = 0, raf = 0, last = 0, timing = null;
    api.stage.innerHTML = '<svg viewBox="0 0 420 320" style="width:100%;height:auto;background:#0b1220;border-radius:12px" role="img" aria-label="The Sun and planets in orbit" id="or-sv"></svg>';
    var sv = api.stage.querySelector('#or-sv'), C = [210, 160];
    function rr(a) { return 18 + Math.sqrt(a) * 25; }
    function draw() {
      var v = api.vals(), sel = +v.p, h = '<circle cx="' + C[0] + '" cy="' + C[1] + '" r="12" fill="#facc15"/>';
      PL.forEach(function (p, i) { var R = rr(p[1]), a = 2 * Math.PI * t / p[2]; h += '<circle cx="' + C[0] + '" cy="' + C[1] + '" r="' + R + '" fill="none" stroke="' + (i === sel ? '#e5e7eb' : '#334155') + '" stroke-width="' + (i === sel ? 1.5 : 0.8) + '"/>'; var x = C[0] + R * Math.cos(a), y = C[1] - R * Math.sin(a); h += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + p[5] + '" fill="' + p[4] + '"/>' + (i === sel ? '<text x="' + (x + 8) + '" y="' + (y - 6) + '" fill="#fff" font-size="11">' + p[0] + '</text>' : ''); });
      h += '<text x="10" y="20" fill="#cbd5e1" font-size="12">Time: ' + t.toFixed(2) + ' Earth years</text>';
      if (timing) h += '<text x="10" y="38" fill="#86efac" font-size="12">Timing ' + PL[timing.i][0] + ': ' + (t - timing.t0).toFixed(2) + ' years</text>';
      sv.innerHTML = h;
      api.readings([['Planet', PL[sel][0]], ['Distance', PL[sel][1] + ' AU'], ['g there', PL[sel][3] + ' N/kg'], ['Your weight there', Math.round(v.m * PL[sel][3]) + ' N']]);
    }
    function tick(now) {
      var v = api.vals(), sel = +v.p, rate = PL[sel][2] / 6;   // one orbit of the chosen planet takes about 6 s
      t += Math.min(0.05, (now - last) / 1000) * rate * (window.BV_SIMSPEED || 1); last = now;
      if (timing && t - timing.t0 >= PL[timing.i][2]) { var p = PL[timing.i]; timing = null; api.status(p[0] + ': one orbit took ' + p[2] + ' Earth years. Press Record.'); }
      draw(); raf = requestAnimationFrame(tick);
    }
    api.actions([
      { id: 'go', label: '⏱ Time one orbit', main: true, fn: function () { timing = { i: +api.vals().p, t0: t }; api.status('Timing one full orbit…'); } },
      { id: 'rec', label: '➕ Record', fn: function () { var v = api.vals(), p = PL[+v.p]; api.record({ pl: p[0], r: p[1], T: p[2], r3: +Math.pow(p[1], 3).toFixed(2), T2: +Math.pow(p[2], 2).toFixed(2), k: +(p[2] * p[2] / Math.pow(p[1], 3)).toFixed(3), W: Math.round(v.m * p[3]) }); } }
    ]);
    api.onChange = function () { timing = null; }; api.onShow = draw; api.status('Choose a planet and time one orbit.'); last = performance.now(); raf = requestAnimationFrame(tick);
  }
})();
