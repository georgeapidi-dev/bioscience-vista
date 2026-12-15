/* Diffraction laboratory: a laser and a diffraction grating · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  var LASER = { red: ['Red laser', 650, '#ef4444'], green: ['Green laser', 532, '#22c55e'], violet: ['Violet laser', 405, '#8b5cf6'], mystery: ['Mystery laser', 594, '#f59e0b'] };
  LABS.diffraction = {
    id: 'diffraction', title: 'Diffraction laboratory: measuring the wavelength of light with a grating',
    tags: ['Physics', 'Waves', 'Light', 'IGCSE', 'Edexcel', 'IB DP', 'A Level'],
    background: '<p>When light passes through a narrow gap it spreads out: <b>diffraction</b>. A <b>diffraction grating</b> has hundreds of parallel slits per millimetre. Light from neighbouring slits arrives at the screen in phase only in certain directions, giving bright spots (maxima): <b>constructive interference</b>.</p>' +
      '<p>The grating equation is <b>d sin θ = n λ</b>, where d is the slit spacing (1 ÷ lines per metre), θ the angle of the n-th order maximum and λ the wavelength. On a screen at distance D, the spot is a distance x from the centre and tan θ = x ÷ D.</p>' +
      '<p>More lines per mm (smaller d) or a longer wavelength spreads the spots further apart.</p>',
    objectives: ['Measure the positions of diffraction maxima on a screen.', 'Use tan θ = x/D and d sin θ = nλ to find the wavelength of a laser.', 'Investigate how the grating spacing and wavelength affect the pattern.', 'Identify a mystery laser from its wavelength.'],
    rq: 'How can a diffraction grating be used to measure the wavelength of laser light?',
    hypPrompt: 'Predict what happens to the spacing of the bright spots if you use a grating with more lines per mm. Explain.',
    hypothesis: { marks: 2, points: [
      { re: [/further apart|wider|more spread|bigger spacing|larger angle|increase/], marks: 1, ok: 'Spots spread further.', miss: 'Say whether the spots move further apart or closer.' },
      { re: [/d.{0,20}(smaller|less)|closer slits|slits.{0,20}closer|sin ?θ ?= ?n ?λ ?\/ ?d|spacing.{0,20}smaller/], marks: 1, ok: 'Smaller slit spacing.', miss: 'Explain: more lines per mm means a smaller d, so sin θ = nλ/d is bigger.' }] },
    variables: { iv: 'grating (lines per mm), laser colour, screen distance', dv: 'distance x from the central spot to each order (m)', cv: ['grating perpendicular to the beam', 'measure to the centre of each spot', 'the same screen distance for a set of readings'] },
    apparatus: ['Class 2 lasers: red, green, violet and an unlabelled one', 'Diffraction gratings: 100, 300 and 600 lines/mm', 'Screen and metre rule', 'Clamp stands'],
    safety: ['Never look into a laser beam or point it at anyone. Use only class 2 lasers.', 'Remove reflective jewellery; keep the beam at bench height.'],
    method: ['Choose a laser and a grating and set the screen distance D.', 'Press <b>Switch on</b>. Measure x for the 1st, 2nd and 3rd order spots (to the right of centre).', 'Press <b>Record</b> for each order.', 'Calculate θ = tan⁻¹(x/D) and λ = d sin θ ÷ n.', 'Repeat with other gratings and lasers, then identify the mystery laser.'],
    controls: [
      { id: 'las', label: 'Laser', type: 'select', value: 'red', options: Object.keys(LASER).map(function (k) { return [k, LASER[k][0]]; }) },
      { id: 'N', label: 'Grating', type: 'select', value: '300', options: [['100', '100 lines/mm'], ['300', '300 lines/mm'], ['600', '600 lines/mm']] },
      { id: 'D', label: 'Screen distance D', type: 'range', min: 0.5, max: 2.0, step: 0.1, value: 1.0, unit: 'm' },
      { id: 'n', label: 'Order to measure', type: 'range', min: 1, max: 3, step: 1, value: 1, unit: '' }
    ],
    columns: [
      { key: 'las', label: 'Laser', num: false, group: true }, { key: 'N', label: 'Lines per mm', dp: 0 }, { key: 'D', label: 'D', unit: 'm', dp: 2 }, { key: 'n', label: 'Order n', dp: 0 },
      { key: 'x', label: 'x', unit: 'm', dp: 3 }, { key: 'th', label: 'θ', unit: '°', dp: 1 }, { key: 'sin', label: 'sin θ', dp: 4 }, { key: 'lam', label: 'λ', unit: 'nm', dp: 0 }
    ],
    graph: { x: 'n', y: 'sin', group: 'las' },
    hints: ['d = 1 ÷ (lines per metre). 300 lines/mm = 300 000 lines/m, so d = 3.33 × 10⁻⁶ m.', 'θ = tan⁻¹(x ÷ D). Do not use sin θ ≈ x/D for large angles.', 'λ = d sin θ ÷ n; multiply by 10⁹ for nanometres.', 'A graph of sin θ against n is a straight line with gradient λ/d.'],
    analyse: [
      { id: 'red', q: 'Use your 1st-order result for the red laser with the 300 lines/mm grating to calculate its wavelength in nm.', marks: 3, lines: 3, number: { value: 650, tol: 0.03, unit: 'nm', dp: 0, hint: 'λ = d sin θ / n with d = 1/(300 000) m and θ = tan⁻¹(x/D).' } },
      { id: 'myst', q: 'Find the wavelength of the mystery laser and suggest its colour.', marks: 2, lines: 2, points: [
        { re: [/59\d|58\d|60\d/], marks: 1, ok: 'About 594 nm.', miss: 'Calculate λ: about 594 nm.' },
        { re: [/orange|yellow|amber/], marks: 1, ok: 'Yellow–orange.', miss: 'Name the colour: yellow–orange.' }] },
      { id: 'max', q: 'With the 600 lines/mm grating the violet laser shows more orders than the red laser. Explain using the grating equation.', marks: 3, lines: 4, points: [
        { re: [/sin ?θ.{0,20}(cannot|can.t|≤|less than|no more than|max).{0,10}1|θ.{0,20}90/], marks: 1, ok: 'sin θ cannot exceed 1.', miss: 'Use the limit: sin θ cannot be more than 1 (θ ≤ 90°).' },
        { re: [/n.{0,10}(≤|<|less than).{0,10}d ?\/ ?λ|d ?\/ ?λ/], marks: 1, ok: 'n ≤ d/λ.', miss: 'Write the maximum order: n ≤ d/λ.' },
        { re: [/shorter wavelength|smaller λ|smaller wavelength|violet.{0,30}shorter/], marks: 1, ok: 'Violet has a shorter wavelength.', miss: 'Violet has a shorter wavelength, so d/λ is larger.' }] }
    ],
    evaluate: [
      { id: 'acc', q: 'Why is it more accurate to measure between the left and right spots of the same order, and to use higher orders?', marks: 2, lines: 3, points: [
        { re: [/(double|twice|2x).{0,40}(distance|x)|halve|centre.{0,30}(hard|uncertain|exact)|percentage/], marks: 1, ok: 'A larger distance has a smaller percentage uncertainty.', miss: 'Measuring 2x (left to right) avoids finding the exact centre and halves the percentage uncertainty.' },
        { re: [/larger|bigger|further|spread/], marks: 1, ok: 'Higher orders are further apart.', miss: 'Higher orders give larger x, so the same ruler error is a smaller percentage.' }] }
    ],
    model: '<ul><li>Exact grating equation; spots measured to ±1 mm. Wavelengths: red 650 nm, green 532 nm, violet 405 nm, mystery 594 nm (yellow–orange).</li><li>Orders with nλ/d > 1 do not exist; the program says so.</li></ul>',
    setup: setup
  };

  function setup(api) {
    var on = false;
    api.stage.innerHTML = '<svg viewBox="0 0 420 260" style="width:100%;height:auto;background:#0b1220;border-radius:12px" role="img" aria-label="A laser beam passing through a diffraction grating onto a screen with bright spots" id="df-sv"></svg>';
    var sv = api.stage.querySelector('#df-sv');
    function geom() { var v = api.vals(), L = LASER[v.las], d = 1 / (v.N * 1000), lam = L[1] * 1e-9, out = []; for (var n = -5; n <= 5; n++) { var s = n * lam / d; if (Math.abs(s) < 1) { var th = Math.asin(s); out.push([n, v.D * Math.tan(th), th]); } } return { v: v, L: L, d: d, lam: lam, spots: out }; }
    function draw() {
      var g = geom(), v = g.v, sx = 380, scale = 160 / Math.max(0.6, Math.min(3, g.spots.reduce(function (m, s) { return Math.max(m, Math.abs(s[1])); }, 0.3)));
      var gx = 380 - v.D * 120;
      var h = '<rect x="10" y="118" width="40" height="24" rx="4" fill="#64748b"/><text x="30" y="160" fill="#cbd5e1" font-size="10" text-anchor="middle">laser</text>';
      h += '<rect x="' + (gx - 3) + '" y="80" width="6" height="100" fill="#94a3b8"/><text x="' + gx + '" y="196" fill="#cbd5e1" font-size="10" text-anchor="middle">grating ' + v.N + '/mm</text>';
      h += '<rect x="' + sx + '" y="10" width="10" height="240" fill="#e5e7eb"/><text x="' + (sx - 4) + '" y="250" fill="#cbd5e1" font-size="10" text-anchor="end">screen</text>';
      h += '<line x1="' + (gx + 10) + '" y1="226" x2="' + sx + '" y2="226" stroke="#cbd5e1"/><text x="' + ((gx + sx) / 2) + '" y="240" fill="#cbd5e1" font-size="10" text-anchor="middle">D = ' + v.D.toFixed(1) + ' m</text>';
      if (on) {
        h += '<line x1="50" y1="130" x2="' + gx + '" y2="130" stroke="' + g.L[2] + '" stroke-width="3"/>';
        g.spots.forEach(function (s) { var y = 130 - s[1] * scale; if (y < 10 || y > 250) return; h += '<line x1="' + gx + '" y1="130" x2="' + sx + '" y2="' + y + '" stroke="' + g.L[2] + '" stroke-width="1.2" opacity=".55"/><circle cx="' + (sx + 5) + '" cy="' + y + '" r="' + (s[0] === 0 ? 7 : 5) + '" fill="' + g.L[2] + '"/><text x="' + (sx - 8) + '" y="' + (y + 4) + '" fill="#e5e7eb" font-size="10" text-anchor="end">n = ' + s[0] + '</text>'; });
      }
      sv.innerHTML = h;
      var me = g.spots.filter(function (s) { return s[0] === v.n; })[0];
      api.readings([['Order n', v.n], ['x (to centre)', on && me ? me[1].toFixed(3) + ' m' : on ? 'no spot' : '—'], ['d', (g.d * 1e6).toFixed(2) + ' μm']]);
    }
    api.actions([
      { id: 'on', label: '🔦 Switch on / off', main: true, fn: function () { on = !on; draw(); api.status(on ? 'Measure x from the central spot to the order you chose. Do not look into the beam.' : 'Laser off.'); } },
      { id: 'rec', label: '➕ Record', fn: function () {
        if (!on) { api.status('Switch the laser on first.'); return; }
        var g = geom(), v = g.v, me = g.spots.filter(function (s) { return s[0] === v.n; })[0];
        if (!me) { api.status('There is no order ' + v.n + ' spot: nλ/d would be more than 1.'); return; }
        var x = me[1] + (Math.random() - 0.5) * 0.002, th = Math.atan(x / v.D), sn = Math.sin(th);
        api.record({ las: g.L[0], N: +v.N, D: v.D, n: v.n, x: +x.toFixed(3), th: +(th * 180 / Math.PI).toFixed(1), sin: +sn.toFixed(4), lam: Math.round(g.d * sn / v.n * 1e9) }); } }
    ]);
    api.onChange = function () { draw(); };
    api.onShow = draw;
    api.status('Choose a laser and grating, then switch on.');
    draw();
  }
})();
