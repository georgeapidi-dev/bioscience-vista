/* Atomic structure laboratory: Rutherford's alpha-scattering experiment · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  LABS.rutherford = {
    id: 'rutherford', title: 'Atomic structure laboratory: the gold foil (alpha scattering) experiment',
    tags: ['Physics', 'Chemistry', 'Atomic structure', 'MYP 3–5', 'IGCSE', 'IB DP', 'A Level'],
    background: '<p>In 1909 Geiger and Marsden, working with Ernest Rutherford, fired <b>alpha particles</b> (positive, ⁴₂He nuclei) at very thin gold foil and counted them at different angles with a zinc sulfide screen and microscope.</p>' +
      '<p>The <b>plum pudding model</b> (J. J. Thomson) predicted that all alpha particles would pass straight through with tiny deflections. Instead: <b>most passed straight through</b> (the atom is mostly empty space), <b>a few were deflected</b> (by something positive), and about <b>1 in 8000 bounced back</b> by more than 90° (the positive charge and almost all the mass are in a tiny, dense <b>nucleus</b>).</p>' +
      '<p>Rutherford\'s formula predicts that the number scattered through angle θ is proportional to 1 ÷ sin⁴(θ/2).</p>',
    objectives: ['Describe the alpha-scattering experiment and its results.', 'Explain how each result supports the nuclear model and rules out the plum pudding model.', 'Compare counts at different angles with the 1/sin⁴(θ/2) prediction.', 'Explain the effect of a thicker foil or a different metal.'],
    rq: 'What does the pattern of alpha-particle scattering tell us about the structure of the atom?',
    hypPrompt: 'If the plum pudding model were correct, what would happen to alpha particles fired at gold foil?',
    hypothesis: { marks: 2, points: [
      { re: [/straight through|pass through|not deflect|little deflection|tiny deflection/], marks: 1, ok: 'All pass through.', miss: 'Say they would all pass through.' },
      { re: [/spread|evenly|diffuse|no concentrat|charge spread/], marks: 1, ok: 'Charge spread out.', miss: 'Explain: the positive charge is spread out, so there is no strong repulsion.' }] },
    variables: { iv: 'detector angle θ; foil metal and thickness', dv: 'alpha particles counted per minute', cv: ['the same alpha source and counting time', 'vacuum in the chamber', 'the same distance from foil to detector'] },
    apparatus: ['Alpha source (americium-241) in a lead holder', 'Thin metal foil (gold, silver, aluminium)', 'Evacuated chamber', 'Rotatable detector (ZnS screen or solid-state detector) and counter'],
    safety: ['Sealed alpha sources: handle with tongs, never point at anyone, store in a lead box. Simulation only in school.'],
    method: ['Choose the foil and set the detector angle.', 'Press <b>Count for 1 minute</b> and record the count.', 'Repeat for angles from 10° to 150°.', 'Plot count against angle (use a log scale for the count).', 'Compare with the plum pudding prediction (switch the model to see what Thomson expected).'],
    controls: [
      { id: 'th', label: 'Detector angle θ', type: 'range', min: 10, max: 150, step: 10, value: 10, unit: '°' },
      { id: 'foil', label: 'Foil', type: 'select', value: 'au', options: [['au', 'Gold (Z = 79)'], ['ag', 'Silver (Z = 47)'], ['al', 'Aluminium (Z = 13)']] },
      { id: 'mod', label: 'Model', type: 'select', value: 'nuc', options: [['nuc', 'Real atom (nuclear model)'], ['pp', 'Plum pudding prediction']] }
    ],
    columns: [{ key: 'foil', label: 'Foil and model', num: false, group: true }, { key: 'th', label: 'Angle', unit: '°', dp: 0 }, { key: 'n', label: 'Count', unit: 'per min', dp: 0 }, { key: 'pred', label: 'Rutherford prediction', unit: 'per min', dp: 0 }],
    graph: { x: 'th', y: 'n', group: 'foil' },
    hints: ['At small angles the count is huge: most alpha particles hardly deflect.', 'Rutherford: N ∝ Z² ÷ sin⁴(θ/2).', 'A higher atomic number (more protons) scatters more strongly.', 'Plum pudding: almost nothing beyond a few degrees.'],
    analyse: [
      { id: 'res', q: 'Describe the three main results and what each tells us about the atom.', marks: 3, lines: 5, points: [
        { re: [/most.{0,40}(straight|through)|(straight|through).{0,40}most/], marks: 1, ok: 'Most pass straight through: mostly empty space.', miss: 'Most pass straight through, so the atom is mostly empty space.' },
        { re: [/deflect.{0,60}(positive|charge)|(positive|charge).{0,60}deflect/], marks: 1, ok: 'Some deflected: positive charge.', miss: 'Some are deflected by a concentrated positive charge.' },
        { re: [/(bounce|back|reflect|large angle).{0,60}(nucleus|dense|small|mass)|(nucleus|dense).{0,60}(bounce|back)/], marks: 1, ok: 'A few bounce back: tiny dense nucleus.', miss: 'A very few bounce back: the mass is in a tiny, dense nucleus.' }] },
      { id: 'ratio', q: 'Using Rutherford\'s formula, how many times more particles reach 30° than 60°?', marks: 2, lines: 2, number: { value: Math.pow(Math.sin(Math.PI / 6), 4) / Math.pow(Math.sin(Math.PI / 12), 4), tol: 0.05, unit: '', dp: 1, hint: 'Ratio = sin⁴(30°) ÷ sin⁴(15°).' } },
      { id: 'z', q: 'Compare gold and aluminium foil at the same angle. Explain.', marks: 2, lines: 3, points: [
        { re: [/gold.{0,40}(more|higher|larger)|alumin.{0,40}(fewer|less|lower)/], marks: 1, ok: 'Gold scatters more.', miss: 'Gold scatters more at large angles.' },
        { re: [/proton|charge|atomic number|z/], marks: 1, ok: 'More protons, larger charge.', miss: 'Gold nuclei have more protons (larger positive charge).' }] }
    ],
    evaluate: [{ id: 'ev', q: 'Why must the chamber be a vacuum and the foil very thin?', marks: 2, lines: 3, points: [
      { re: [/air.{0,40}(absorb|stop)|alpha.{0,40}(range|short)|few cm/], marks: 1, ok: 'Alpha particles are absorbed by air.', miss: 'Alpha particles travel only a few cm in air.' },
      { re: [/one nucleus|single (scattering|deflection)|multiple|many atoms/], marks: 1, ok: 'Single scattering events.', miss: 'Thin foil means each particle meets only one nucleus (single scattering).' }] }],
    model: '<ul><li>Counts per minute = 3.0 × (Z ÷ 79)² ÷ sin⁴(θ/2) (Rutherford\'s formula, scaled to a typical school detector), with random counting (Poisson) error.</li><li>Plum pudding prediction: deflections of about 1° at most, so essentially no counts beyond 10°. The animation shows the paths qualitatively.</li></ul>',
    setup: setup
  };
  function setup(api) {
    var last = null, raf = 0, parts = [];
    api.stage.innerHTML = '<svg viewBox="0 0 420 260" style="width:100%;height:auto;background:#0b1220;border-radius:12px" role="img" aria-label="Alpha particles fired at gold foil, scattering from nuclei" id="ru-sv"></svg>';
    var sv = api.stage.querySelector('#ru-sv');
    function Z() { return ({ au: 79, ag: 47, al: 13 })[api.vals().foil]; }
    function pred(th) { return 3.0 * Math.pow(Z() / 79, 2) / Math.pow(Math.sin(th * Math.PI / 360), 4); }
    function pois(l) { if (l > 50) return Math.max(0, Math.round(l + Math.sqrt(l) * (Math.random() * 2 - 1) * 1.2)); var L = Math.exp(-l), k = 0, p = 1; do { k++; p *= Math.random(); } while (p > L); return k - 1; }
    function spawn() { var b = (Math.random() - 0.5) * 120, v = api.vals(), ang;
      if (v.mod === 'pp') ang = (Math.random() - 0.5) * 2 * Math.PI / 180; else { var bb = Math.max(0.01, Math.abs(b) / 60); ang = 2 * Math.atan((Z() / 79) * 0.003 / (bb * bb)) * (b < 0 ? 1 : -1); }
      parts.push({ x: 20, y: 130 + b, a: 0, turn: ang, t: 0 }); }
    function draw() {
      var v = api.vals(), h = '<rect x="20" y="115" width="34" height="30" fill="#64748b"/><text x="37" y="160" fill="#cbd5e1" font-size="9" text-anchor="middle">α source</text><rect x="208" y="40" width="4" height="180" fill="#facc15" opacity=".7"/><text x="210" y="30" fill="#fde68a" font-size="10" text-anchor="middle">foil</text>';
      var th = v.th * Math.PI / 180; h += '<circle cx="' + (210 + 150 * Math.cos(th)) + '" cy="' + (130 - 150 * Math.sin(th)) + '" r="9" fill="#22c55e"/><text x="' + (210 + 150 * Math.cos(th)) + '" y="' + (130 - 150 * Math.sin(th) - 12) + '" fill="#86efac" font-size="10" text-anchor="middle">detector ' + v.th + '°</text>';
      parts.forEach(function (p) { h += '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="2.5" fill="#f87171"/>'; });
      sv.innerHTML = h;
    }
    function tick() { if (Math.random() < 0.6) spawn(); parts.forEach(function (p) { if (p.x >= 208 && !p.done) { p.a = p.turn; p.done = 1; } p.x += 3 * Math.cos(p.a); p.y -= 3 * Math.sin(p.a); }); parts = parts.filter(function (p) { return p.x > 0 && p.x < 420 && p.y > 0 && p.y < 260; }).slice(-150); draw(); raf = requestAnimationFrame(tick); }
    api.actions([
      { id: 'c', label: '⏱ Count for 1 minute', main: true, fn: function () { var v = api.vals(), lam = v.mod === 'pp' ? (v.th <= 10 ? 2 : 0) : pred(v.th); last = { th: v.th, n: pois(lam), p: lam }; api.readings([['Angle', v.th + '°'], ['Count', last.n + ' per min'], ['Rutherford prediction', Math.round(lam) + ' per min']]); api.status('Counted for one minute at ' + v.th + '°.'); } },
      { id: 'rec', label: '➕ Record', fn: function () { if (!last) { api.status('Count first.'); return; } var v = api.vals(); api.record({ foil: ({ au: 'gold', ag: 'silver', al: 'aluminium' })[v.foil] + (v.mod === 'pp' ? ', plum pudding' : ''), th: last.th, n: last.n, pred: Math.round(last.p) }); } }
    ]);
    api.onChange = function () { last = null; }; api.onShow = draw; api.status('Set the detector angle and count.'); raf = requestAnimationFrame(tick);
  }
})();
