/* Membrane transport laboratory: diffusion, facilitated diffusion and active transport · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  LABS.transport = {
    id: 'transport', title: 'Membrane transport laboratory: diffusion, facilitated diffusion and active transport',
    tags: ['Biology', 'Cells', 'Membrane transport', 'MYP 4–5', 'IGCSE', 'IB DP', 'A Level'],
    background: '<p>Substances cross the cell-surface membrane in three main ways:</p><ul>' +
      '<li><b>Simple diffusion</b>: small or lipid-soluble molecules (O₂, CO₂) move through the phospholipid bilayer down a concentration gradient. The rate is proportional to the gradient (Fick\'s law).</li>' +
      '<li><b>Facilitated diffusion</b>: ions and polar molecules (glucose) move through <b>channel or carrier proteins</b>, still down the gradient and without ATP. Because there are a limited number of proteins, the rate levels off (<b>saturation</b>) at high concentrations.</li>' +
      '<li><b>Active transport</b>: <b>carrier proteins (pumps)</b> move substances <b>against</b> the gradient using energy from <b>ATP</b> (respiration), e.g. the Na⁺/K⁺ pump or mineral ion uptake by root hair cells. It stops if respiration is inhibited (for example by cyanide or lack of oxygen).</li></ul>',
    objectives: ['Measure the rate of uptake of a substance at different concentration gradients.', 'Distinguish the three mechanisms from the shape of the rate–concentration graph.', 'Show that active transport needs ATP from respiration.', 'Explain the role of membrane proteins.'],
    rq: 'How does the rate of transport across a membrane depend on the concentration gradient, the number of protein carriers and the supply of ATP?',
    hypPrompt: 'Predict the shape of the graph of rate against concentration difference for facilitated diffusion. Explain.',
    hypothesis: { marks: 2, points: [
      { re: [/level|plateau|flatten|maximum|saturat/], marks: 1, ok: 'Levels off.', miss: 'Describe the shape: it rises then levels off.' },
      { re: [/carrier|channel|protein/], marks: 1, ok: 'Limited carrier proteins.', miss: 'Explain: there are a limited number of carrier or channel proteins.' }] },
    variables: { iv: 'concentration difference across the membrane; number of carrier proteins; respiratory inhibitor', dv: 'rate of uptake (μmol per minute)', cv: ['the same surface area of membrane (same cells)', 'the same temperature (25 °C)', 'the same time'] },
    apparatus: ['Model membrane (this simulation)', 'In real labs: yeast or beetroot discs, radioactively labelled or coloured solutes, a colorimeter'],
    safety: ['Cyanide is extremely toxic: it is used only in the model here.'],
    method: ['Choose a substance (its mechanism) and press <b>Measure for 1 minute</b>.', 'Change the outside concentration and repeat. Record each rate.', 'Change the number of carrier proteins and repeat.', 'For active transport, add the respiratory inhibitor and measure again.', 'Plot rate against concentration difference for each substance.'],
    controls: [
      { id: 'sub', label: 'Substance', type: 'select', value: 'o2', options: [['o2', 'Oxygen (simple diffusion)'], ['glu', 'Glucose (facilitated diffusion)'], ['k', 'Potassium ions K⁺ (active transport into the cell)']] },
      { id: 'c', label: 'Concentration outside', type: 'range', min: 0, max: 100, step: 10, value: 50, unit: 'mmol/dm³' },
      { id: 'n', label: 'Carrier proteins', type: 'select', value: '1', options: [['0.5', 'Few (half)'], ['1', 'Normal'], ['2', 'Many (double)']] },
      { id: 'inh', label: 'Respiratory inhibitor (cyanide)', type: 'select', value: 'no', options: [['no', 'No'], ['yes', 'Yes: no ATP']] }
    ],
    columns: [{ key: 'run', label: 'Substance and conditions', num: false, group: true }, { key: 'dc', label: 'Concentration difference (out − in)', unit: 'mmol/dm³', dp: 0 }, { key: 'r', label: 'Rate of uptake', unit: 'μmol/min', dp: 1 }],
    graph: { x: 'dc', y: 'r', group: 'run' },
    hints: ['Simple diffusion: straight line through the origin.', 'Facilitated: curve that levels off; the plateau doubles with double the carriers.', 'Active transport: works even when the difference is negative (against the gradient) and stops with cyanide.', 'Inside concentration: O₂ 0, glucose 5, K⁺ 140 mmol/dm³.'],
    analyse: [
      { id: 'shape', q: 'Compare the shapes of your graphs for oxygen and glucose and explain the difference.', marks: 3, lines: 4, points: [
        { re: [/oxygen.{0,40}(straight|linear|proportional)|straight.{0,40}oxygen/], marks: 1, ok: 'Oxygen: straight line.', miss: 'Oxygen gives a straight line.' },
        { re: [/glucose.{0,40}(level|plateau|flatten|saturat)/], marks: 1, ok: 'Glucose levels off.', miss: 'Glucose levels off.' },
        { re: [/carrier|protein|channel/], marks: 1, ok: 'Limited carriers.', miss: 'Glucose needs carrier proteins, which become saturated.' }] },
      { id: 'atp', q: 'What happened to potassium uptake when cyanide was added? What does this show?', marks: 3, lines: 4, points: [
        { re: [/stop|fell to (zero|0)|zero|no uptake|0 μmol/], marks: 1, ok: 'Uptake stopped.', miss: 'Say what happened (it stopped).' },
        { re: [/atp|energy/], marks: 1, ok: 'Needs ATP.', miss: 'Active transport needs ATP.' },
        { re: [/respir/], marks: 1, ok: 'From respiration.', miss: 'Cyanide stops respiration, so no ATP is made.' }] }
    ],
    evaluate: [{ id: 'ev', q: 'Why does doubling the number of carrier proteins double the maximum rate for glucose but not change the rate for oxygen?', marks: 2, lines: 3, points: [
      { re: [/oxygen.{0,60}(bilayer|lipid|phospholipid|does not need|without)/], marks: 1, ok: 'Oxygen crosses the bilayer.', miss: 'Oxygen diffuses through the phospholipid bilayer, not through proteins.' },
      { re: [/glucose.{0,60}(carrier|protein)|more carriers/], marks: 1, ok: 'Glucose uses carriers.', miss: 'Glucose can only cross through carriers, so more carriers raise the maximum.' }] }],
    model: '<ul><li>Simple diffusion: rate = 0.6 × (C<sub>out</sub> − C<sub>in</sub>). Facilitated diffusion: rate = V<sub>max</sub> × ΔC ÷ (K + ΔC) with V<sub>max</sub> = 25 × carriers, K = 20 mmol/dm³ (zero if ΔC ≤ 0). Active transport (K⁺): rate = 18 × carriers × C<sub>out</sub> ÷ (10 + C<sub>out</sub>), independent of the gradient, and 0 with cyanide. ±3 % measurement error.</li></ul>',
    setup: setup
  };
  function setup(api) {
    var raf = 0, ps = [];
    api.stage.innerHTML = '<svg viewBox="0 0 420 260" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="A cell membrane with particles crossing" id="tr-sv"></svg>';
    var sv = api.stage.querySelector('#tr-sv'), IN = { o2: 0, glu: 5, k: 140 };
    function rate() { var v = api.vals(), dc = v.c - IN[v.sub], n = +v.n;
      if (v.sub === 'o2') return Math.max(0, 0.6 * dc); if (v.sub === 'glu') return dc <= 0 ? 0 : 25 * n * dc / (20 + dc); return v.inh === 'yes' ? 0 : 18 * n * v.c / (10 + v.c); }
    function draw() {
      var v = api.vals(), r = rate(), h = '<rect x="0" y="0" width="420" height="110" fill="#e0f2fe"/><rect x="0" y="150" width="420" height="110" fill="#fef3c7"/><text x="10" y="20" font-size="12">outside: ' + v.c + ' mmol/dm³</text><text x="10" y="248" font-size="12">inside the cell: ' + IN[v.sub] + ' mmol/dm³</text>';
      for (var x = 0; x < 420; x += 14) h += '<circle cx="' + (x + 7) + '" cy="116" r="6" fill="#fda4af"/><circle cx="' + (x + 7) + '" cy="144" r="6" fill="#fda4af"/><line x1="' + (x + 5) + '" y1="122" x2="' + (x + 5) + '" y2="138" stroke="#f472b6"/><line x1="' + (x + 9) + '" y1="122" x2="' + (x + 9) + '" y2="138" stroke="#f472b6"/>';
      if (v.sub !== 'o2') { var nc = Math.round(4 * +v.n); for (var i = 0; i < nc; i++) { var cx = 30 + i * (380 / nc); h += '<rect x="' + (cx - 10) + '" y="106" width="20" height="48" rx="6" fill="' + (v.sub === 'k' ? '#7c3aed' : '#16a34a') + '"/>'; if (v.sub === 'k' && v.inh === 'no') h += '<text x="' + cx + '" y="170" font-size="9" text-anchor="middle">ATP</text>'; } }
      ps.forEach(function (p) { h += '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="4" fill="' + (v.sub === 'o2' ? '#ef4444' : v.sub === 'glu' ? '#f59e0b' : '#7c3aed') + '"/>'; });
      h += '<text x="410" y="20" font-size="13" font-weight="700" text-anchor="end">' + r.toFixed(1) + ' μmol/min</text>';
      sv.innerHTML = h;
      api.readings([['Concentration difference', (v.c - IN[v.sub]) + ' mmol/dm³'], ['Rate of uptake', r.toFixed(1) + ' μmol/min']]);
    }
    function tick() { var r = rate(); if (Math.random() < r / 40) ps.push({ x: 20 + Math.random() * 380, y: 10, vy: 1.5 + Math.random() }); ps.forEach(function (p) { p.y += p.vy; }); ps = ps.filter(function (p) { return p.y < 250; }); draw(); raf = requestAnimationFrame(tick); }
    api.actions([{ id: 'm', label: '⏱ Measure for 1 minute', main: true, fn: function () { var v = api.vals(), r = rate() * (1 + (Math.random() - 0.5) * 0.06), nm = ({ o2: 'oxygen', glu: 'glucose', k: 'K⁺' })[v.sub] + (v.sub !== 'o2' ? ', carriers ×' + v.n : '') + (v.sub === 'k' && v.inh === 'yes' ? ', cyanide' : ''); api.record({ run: nm, dc: v.c - IN[v.sub], r: +r.toFixed(1) }); } }]);
    api.onChange = function () { ps = []; }; api.onShow = draw; api.status('Choose a substance and concentration, then measure.'); raf = requestAnimationFrame(tick);
  }
})();
