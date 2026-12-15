/* Moments laboratory: balancing a beam and the principle of moments · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  var g = 9.81;
  LABS.moments = {
    id: 'moments', title: 'Moments laboratory: balancing a beam and the principle of moments',
    tags: ['Physics', 'Forces and turning effects', 'MYP 3–5', 'IGCSE', 'IB DP', 'Kenya CBE'],
    background: '<p>A force can make an object turn about a <b>pivot</b>. Its turning effect is its <b>moment</b>: moment = force × perpendicular distance from the pivot, in newton metres (N m). A larger force, or the same force further from the pivot, has a bigger moment: that is why a long spanner or a door handle far from the hinge makes turning easier.</p>' +
      '<p>For an object in <b>equilibrium</b> (balanced, not turning), the <b>principle of moments</b> says: the sum of the clockwise moments about any point = the sum of the anticlockwise moments. Also, the total upward force equals the total downward force.</p>' +
      '<p>The weight of a uniform beam acts at its <b>centre of mass</b>, in the middle. If the pivot is not at the middle, the beam’s own weight has a moment too.</p>',
    objectives: ['Balance a metre rule by hanging masses at different distances.', 'Calculate clockwise and anticlockwise moments and test the principle of moments.', 'Find an unknown mass by balancing it.', 'Include the weight of the beam when the pivot is not at its centre.'],
    rq: 'When a beam balances, how are the masses on each side related to their distances from the pivot?',
    hypPrompt: 'A 200 g mass hangs 20 cm left of the pivot. Where must a 100 g mass go on the right to balance it? Explain.',
    hypothesis: { marks: 2, points: [
      { re: [/\b40\b/], marks: 1, ok: '40 cm.', miss: 'Give the distance for the 100 g mass.' },
      { re: [/moment|force ?× ?distance|mass ?× ?distance|twice (as far|the distance)|half the (mass|weight)/], marks: 1, ok: 'Equal moments.', miss: 'Explain using moments (force × distance).' }] },
    variables: { iv: 'distance of the right-hand mass from the pivot (cm), and the masses', dv: 'whether the beam balances; the clockwise and anticlockwise moments (N m)', cv: ['the same beam and pivot', 'distances measured to the string holding each mass', 'the beam starts level'] },
    apparatus: ['Metre rule (mass 120 g) with a hole at its centre and at 30 cm', 'Pivot (knife edge or nail) on a clamp stand', 'Mass hangers and slotted masses (50 g, 100 g, 200 g)', 'String loops to hang the masses', 'An unknown mass'],
    safety: ['Clamp the stand to the bench.', 'Keep feet clear of hanging masses.'],
    method: ['Hang a mass on the left at a set distance. Hang a mass on the right.', 'Move the right-hand mass with the slider until the beam is level, then press <b>Record</b>.', 'The table works out both moments. Do they match?', 'Repeat with different masses and distances.', 'Find the unknown mass by balancing it, then move the pivot to the 30 cm mark and include the beam’s weight.'],
    controls: [
      { id: 'mL', label: 'Left mass', type: 'select', value: '200', options: [['100', '100 g'], ['200', '200 g'], ['300', '300 g'], ['X', 'Unknown mass X']] },
      { id: 'dL', label: 'Left distance from pivot', type: 'range', min: 5, max: 45, step: 1, value: 20, unit: 'cm' },
      { id: 'mR', label: 'Right mass', type: 'select', value: '100', options: [['50', '50 g'], ['100', '100 g'], ['200', '200 g']] },
      { id: 'dR', label: 'Right distance from pivot', type: 'range', min: 1, max: 50, step: 1, value: 30, unit: 'cm' },
      { id: 'piv', label: 'Pivot', type: 'select', value: 'c', options: [['c', 'At the centre (50 cm mark)'], ['o', 'At the 30 cm mark (beam weight counts)']] }
    ],
    columns: [
      { key: 'set', label: 'Set-up', num: false, group: true }, { key: 'mL', label: 'Left mass', unit: 'g', dp: 0 }, { key: 'dL', label: 'Left distance', unit: 'cm', dp: 0 },
      { key: 'mR', label: 'Right mass', unit: 'g', dp: 0 }, { key: 'dR', label: 'Right distance', unit: 'cm', dp: 0 },
      { key: 'acw', label: 'Anticlockwise moment', unit: 'N m', dp: 3 }, { key: 'cw', label: 'Clockwise moment', unit: 'N m', dp: 3 }, { key: 'bal', label: 'Balanced?', num: false }
    ],
    graph: { x: 'dR', y: 'cw', group: 'set' },
    hints: ['Weight (N) = mass (kg) × 9.81. 200 g = 0.200 kg.', 'Moment = force × distance, with the distance in metres.', 'Balanced: clockwise moment = anticlockwise moment.', 'Pivot at 30 cm: the beam’s weight (1.18 N) acts at its centre, 20 cm to the right of the pivot.'],
    analyse: [
      { id: 'pom', q: 'Use two of your balanced rows to test the principle of moments. Show the calculation.', marks: 3, lines: 4, points: [
        { re: [/0\.\d+\s*n ?m|\d+\s*n ?cm|n m/], marks: 1, ok: 'Moments calculated.', miss: 'Calculate the clockwise and anticlockwise moments in N m.' },
        { re: [/equal|same|balance/], marks: 1, ok: 'They are equal.', miss: 'Compare them.' },
        { re: [/principle|clockwise.{0,30}anticlockwise/], marks: 1, ok: 'Principle stated.', miss: 'State the principle of moments.' }] },
      { id: 'X', q: 'Find the mass of X from your balanced reading. Show your working.', marks: 3, lines: 3, number: { value: 150, tol: 0.05, unit: 'g', dp: 0, hint: 'm_X × d_L = m_R × d_R, so m_X = m_R × d_R ÷ d_L.' } },
      { id: 'calc', q: 'A 600 N child sits 1.5 m from the pivot of a see-saw. How far from the pivot must a 450 N child sit on the other side to balance?', marks: 2, lines: 2, number: { value: 2.0, tol: 0.01, unit: 'm', dp: 1 } }
    ],
    evaluate: [
      { id: 'beam', q: 'With the pivot at the 30 cm mark, the beam balanced with less mass on the right than you expected. Explain.', marks: 2, lines: 3, points: [
        { re: [/weight of the (beam|rule|ruler)|beam.{0,20}weight|centre of (mass|gravity)/], marks: 1, ok: 'The beam’s weight has a moment.', miss: 'What else has a weight?' },
        { re: [/clockwise|right of the pivot|20 cm|helps|adds/], marks: 1, ok: 'It acts on the right, adding a clockwise moment.', miss: 'Say where it acts and which way it turns the beam.' }] },
      { id: 'err', q: 'Give two sources of error and how to reduce them.', marks: 2, lines: 3, points: [
        { re: [/friction|pivot/], marks: 1, ok: 'Friction at the pivot.', miss: 'For example: friction at the pivot; use a knife edge.' },
        { re: [/string|loop|reading|parallax|level|masses? (are )?not exact|repeat|thin/], marks: 1, ok: 'A second source.', miss: 'For example: reading the distance to a thick loop, or judging when it is level; use thin loops and repeat.' }] }
    ],
    model: '<ul><li>Moments about the pivot: anticlockwise = m<sub>L</sub> g d<sub>L</sub>; clockwise = m<sub>R</sub> g d<sub>R</sub> (+ beam weight 0.120 × 9.81 N × 0.20 m when the pivot is at 30 cm). g = 9.81 N/kg.</li><li>Balanced when the moments differ by less than 0.5% (friction at the pivot). X = 150 g. The tilt shown is exaggerated so small differences are visible.</li></ul>',
    setup: setup
  };

  function setup(api) {
    function m() { var v = api.vals(), mL = v.mL === 'X' ? 150 : +v.mL, acw = mL / 1000 * g * v.dL / 100, cw = +v.mR / 1000 * g * v.dR / 100 + (v.piv === 'o' ? 0.120 * g * 0.20 : 0); return { mL: mL, acw: acw, cw: cw, bal: Math.abs(cw - acw) <= 0.005 * Math.max(cw, acw) }; }
    api.stage.innerHTML = '<svg viewBox="0 0 420 240" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="Metre rule on a pivot with masses hanging on each side" id="mm-sv"></svg>';
    var sv = api.stage.querySelector('#mm-sv');
    function draw() {
      var v = api.vals(), r = m(), dd = '<defs><linearGradient id="mo-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fde68a"/><stop offset=".5" stop-color="#f59e0b"/><stop offset="1" stop-color="#b45309"/></linearGradient></defs>', diff = r.cw - r.acw, ang = Math.max(-12, Math.min(12, diff * 40)), px = 210, py = 90, sc = 3.6, pivAt = v.piv === 'o' ? 30 : 50, h = dd;
      h += '<path d="M' + (px - 14) + ',' + (py + 50) + ' L' + px + ',' + (py + 4) + ' L' + (px + 14) + ',' + (py + 50) + ' Z" fill="url(#vg-metal)" filter="url(#vg-shadow)"/><rect x="150" y="' + (py + 50) + '" width="120" height="8" rx="2" fill="url(#vg-metal)"/><text x="' + (px + 18) + '" y="' + (py + 46) + '" font-size="10" fill="#475569">pivot</text>';
      h += '<g transform="rotate(' + ang + ' ' + px + ' ' + py + ')"><rect x="' + (px - pivAt * sc) + '" y="' + (py - 6) + '" width="' + (100 * sc) + '" height="10" rx="2" fill="url(#mo-w)" stroke="#92400e" filter="url(#vg-shadow)"/>';
      for (var c = 0; c <= 100; c += 10) h += '<line x1="' + (px + (c - pivAt) * sc) + '" y1="' + (py - 6) + '" x2="' + (px + (c - pivAt) * sc) + '" y2="' + (py - 1) + '" stroke="#a16207"/>';
      var hang = function (d, mass, lab, col) { var x = px + d * sc, n = Math.max(1, Math.round(mass / 50)); return '<line x1="' + x + '" y1="' + (py + 4) + '" x2="' + x + '" y2="' + (py + 30) + '" stroke="#334155"/><rect x="' + (x - 10) + '" y="' + (py + 30) + '" width="20" height="' + (6 + n * 4) + '" rx="2" fill="' + col + '"/><text x="' + (x - 14) + '" y="' + (py + 52 + n * 4) + '" font-size="10" font-weight="700">' + lab + '</text>'; };
      h += hang(-v.dL, r.mL, v.mL === 'X' ? 'X' : v.mL + ' g', '#2563eb') + hang(v.dR, +v.mR, v.mR + ' g', '#dc2626') + '</g>';
      h += '<text x="12" y="200" font-size="12">↺ anticlockwise: ' + r.acw.toFixed(3) + ' N m</text><text x="230" y="200" font-size="12">↻ clockwise: ' + r.cw.toFixed(3) + ' N m</text>';
      h += '<text x="12" y="225" font-size="14" font-weight="800" fill="' + (r.bal ? '#16a34a' : '#b45309') + '">' + (r.bal ? '✔ Balanced: the beam is level' : diff > 0 ? 'Tips clockwise (right side down)' : 'Tips anticlockwise (left side down)') + '</text>';
      sv.innerHTML = h;
      api.readings([['Anticlockwise', r.acw.toFixed(3) + ' N m'], ['Clockwise', r.cw.toFixed(3) + ' N m'], ['Balanced?', r.bal ? 'yes' : 'no']]);
    }
    api.actions([
      { id: 'rec', label: '➕ Record', main: true, fn: function () { var v = api.vals(), r = m(); api.record({ set: (v.piv === 'o' ? 'Pivot at 30 cm' : 'Pivot at centre') + (v.mL === 'X' ? ', unknown X' : ''), mL: v.mL === 'X' ? null : r.mL, dL: v.dL, mR: +v.mR, dR: v.dR, acw: v.mL === 'X' ? null : +r.acw.toFixed(3), cw: +r.cw.toFixed(3), bal: r.bal ? 'yes' : 'no' }); if (!r.bal) api.status('Recorded, but the beam is not balanced yet. Move the right-hand mass.'); } }
    ]);
    api.onChange = function () { var v = api.vals(); if (v.piv === 'o' && v.dL > 30) { api.setControl('dL', 30); api.status('With the pivot at 30 cm there are only 30 cm of rule on the left.'); } draw(); }; api.onShow = draw;
    api.status('Slide the right-hand mass until the beam is level, then record.');
    draw();
  }
})();
