/* Osmosis and diffusion laboratory · BioScienceVista · by BioScienceVista */
(function () {
  var M = window.LABM, LABS = window.LABS = window.LABS || {};
  LABS.osmosis = {
    id: 'osmosis', title: 'Osmosis laboratory: plant and animal cells',
    tags: ['Biology', 'Cell biology', 'MYP 3–5', 'IB DP B2.1', 'IGCSE', 'A Level'],
    background: '<p><b>Diffusion</b> is the net movement of particles from a higher to a lower concentration, by random motion. <b>Osmosis</b> is the diffusion of <b>water</b> across a partially permeable membrane.</p>' +
      '<p>Scientists describe the tendency of water to move with <b>water potential</b> (Ψ, in kPa). Pure water has Ψ = 0; dissolving solutes makes Ψ negative. Water always moves from a higher (less negative) to a lower (more negative) water potential.</p>' +
      '<p>A <b>plant cell</b> has a strong cellulose wall. When water enters, the cell pushes on the wall and becomes <b>turgid</b>; the wall stops it bursting. In a concentrated solution the cell loses water, becomes <b>flaccid</b>, and the membrane pulls away from the wall: <b>plasmolysis</b>.</p>' +
      '<p>An <b>animal cell</b> such as a red blood cell has no wall. In pure water it swells and bursts (<b>haemolysis</b>); in a concentrated solution it shrinks and crinkles (<b>crenation</b>).</p>' +
      '<p>When the solution outside has the same water potential as the cell, there is no net movement: the solution is <b>isotonic</b>.</p>',
    objectives: ['Predict the direction of water movement using water potential.', 'Measure the percentage change in cell volume in sucrose solutions of different concentrations.', 'Estimate the isotonic concentration of a tissue from a graph.', 'Explain why plant cells become turgid but red blood cells burst.'],
    rq: 'How does the concentration of sucrose solution (0 to 1.0 mol/dm³) affect the percentage change in volume of plant cells (potato tissue)?',
    hypPrompt: 'Predict what happens to the volume of potato cells in pure water and in 1.0 mol/dm³ sucrose, and explain using the words water potential or concentration and osmosis.',
    hypothesis: { marks: 3, points: [
      { re: [/\bif\b.*\bthen\b|\bas\b.*(increase|decrease)/], marks: 1, ok: 'Clear prediction.', miss: 'Write the prediction as "If … then …".' },
      { re: [/(water|pure).*(gain|increase|swell|bigger|turgid|enter)|(gain|increase|swell).*water/], marks: 1, ok: 'Cells gain water in dilute solutions.', miss: 'Predict what happens in pure water (volume increases).' },
      { re: [/water potential|osmosis|partially permeable|concentration gradient|higher.*lower|dilute.*concentrated/], marks: 1, ok: 'You give a scientific reason.', miss: 'Explain with osmosis: water moves from higher to lower water potential across the membrane.' }],
      wrong: [{ re: /(sugar|sucrose|salt|solute)s? (move|moves|diffuse|go|goes|enter)/, msg: 'In osmosis it is water that crosses the membrane, not the sugar.' }] },
    variables: { iv: 'concentration of the sucrose solution (mol/dm³)', dv: 'percentage change in cell volume after 30 minutes (in a real lab: % change in mass of potato cylinders)',
      cv: ['temperature (20 °C)', 'membrane permeability (normal)', 'time in solution (30 minutes)', 'same type of tissue (potato)', 'volume of solution'] },
    apparatus: ['Potato, cork borer and ruler (for cylinders of equal size)', 'Sucrose solutions 0, 0.2, 0.4, 0.6, 0.8 and 1.0 mol/dm³', 'Boiling tubes and rack, labels', 'Paper towel to blot cylinders', 'Balance (±0.01 g), stopwatch', 'Microscope, slides and red onion or blood cell images for the cell views'],
    safety: ['Cut away from your body with the cork borer and knife, on a tile.', 'Wipe up spills of sugar solution so nobody slips.', 'Do not taste any solution in the laboratory.'],
    method: ['Choose <b>Plant cell (potato)</b>. Leave permeability at 1.0 and temperature at 20 °C.', 'Set the sucrose concentration and press <b>Start</b>. The cell sits in the solution for 30 minutes (shown faster).', 'Press <b>Record trial</b> to add the % volume change to your table. Repeat each concentration.', 'Use at least six concentrations from 0 to 1.0 mol/dm³.', 'Plot % change against concentration. Where the line crosses 0 % is the isotonic concentration.', 'Then try the <b>red blood cell</b>, and change permeability or temperature to see how the <i>rate</i> changes.'],
    controls: [
      { id: 'cell', label: 'Cell', type: 'select', value: 'plant', options: [['plant', 'Plant cell (potato tissue)'], ['animal', 'Animal cell (red blood cell)']] },
      { id: 'C', label: 'Sucrose concentration outside', min: 0, max: 1, step: 0.05, value: 0.4, unit: 'mol/dm³', dp: 2 },
      { id: 'perm', label: 'Membrane water permeability (relative; aquaporins)', min: 0.2, max: 2, step: 0.1, value: 1, dp: 1 },
      { id: 'T', label: 'Temperature', min: 5, max: 40, step: 1, value: 20, unit: '°C' },
      // Phase 2 (15 Dec 2026): weighing potato cylinders as in the real practical (plant cells only)
      { id: 'bal', label: 'Balance (potato cylinders)', type: 'select', value: 'fine', options: [['fine', 'Two-decimal balance, ±0.01 g'], ['coarse', 'One-decimal balance, ±0.1 g']] },
      { id: 'blot', label: 'Blot each cylinder dry in the same way before weighing', type: 'check', value: true }
    ],
    columns: [
      { key: 'cell', label: 'Cell', num: false, group: true }, { key: 'C', label: 'Sucrose', unit: 'mol/dm³', dp: 2 }, { key: 'perm', label: 'Permeability', dp: 1 },
      { key: 'T', label: 'Temperature', unit: '°C', dp: 0 }, { key: 'mins', label: 'Time', unit: 'min', dp: 0 }, { key: 'pc', label: 'Change (mass: potato; volume: blood cell)', unit: '%', dp: 1 },
      { key: 'half', label: 'Time to half change', unit: 'min', dp: 1 }, { key: 'state', label: 'Cell state', num: false }, { key: 'psiOut', label: 'Ψ outside', unit: 'kPa', dp: 0 },
      { key: 'm0', label: 'Mass before', unit: 'g', dp: 2 }, { key: 'm1', label: 'Mass after', unit: 'g', dp: 2 }, { key: 'uM', label: 'Balance uncertainty ±', unit: 'g', dp: 2 }, { key: 'blotted', label: 'Blotted', num: false, group: true }
    ],
    graph: { x: 'C', y: 'pc', group: 'cell' },
    hints: ['Water moves from a dilute solution (high water potential) into a more concentrated one (lower water potential).', 'Record the 0 mol/dm³ trial first: the cell should gain water.', 'The isotonic point is where the line crosses 0 % change. Read it from the x-axis.', 'Changing permeability or temperature changes how fast water moves, not where it ends up. Compare the "time to half change" column.'],
    analyse: [
      { id: 'iso', q: 'Use your plant-cell results to estimate the isotonic sucrose concentration (where there is no change in volume).', marks: 2, lines: 1,
        number: { value: function (c) { return isotonic(c.trials); }, abs: 0.05, tol: 0, unit: 'mol/dm³', dp: 2, missing: 'Record plant-cell trials on both sides of 0 % change first.', hint: 'Find where your line crosses 0 % on the x-axis.' } },
      { id: 'dir', q: 'Explain why the potato cells increased in volume in 0.1 mol/dm³ sucrose but decreased in 0.8 mol/dm³.', marks: 4, lines: 5, points: [
        { re: [/water potential|concentration/], marks: 1, ok: 'You use water potential / concentration.', miss: 'Compare the water potential (or solute concentration) inside and outside.' },
        { re: [/higher.*(outside|solution).*(0\.1|dilute)|0\.1.*higher|dilute.*(higher water potential|into the cell|enter)|water (moves|enters|goes) in/], marks: 1, ok: 'Water enters in the dilute solution.', miss: 'In 0.1 mol/dm³ the solution has a higher water potential than the cell, so water enters.' },
        { re: [/0\.8.*(lower|leaves|out)|(leaves|moves out|lost).*0\.8|concentrated.*(leave|out|lose)|water (moves|leaves|goes) out/], marks: 1, ok: 'Water leaves in the concentrated solution.', miss: 'In 0.8 mol/dm³ the solution has a lower water potential, so water leaves.' },
        { re: [/osmosis/], marks: 1, ok: 'You name osmosis.', miss: 'Name the process: osmosis across the partially permeable membrane.' }],
        wrong: [{ re: /(sugar|sucrose|solute)s? (move|moves|diffus|enter|went|go)/, msg: 'Sucrose does not cross the membrane in this model; only water moves.', minus: 1 }] },
      { id: 'burst', q: 'In pure water the red blood cell bursts but the plant cell does not. Explain why.', marks: 3, lines: 4, points: [
        { re: [/cell wall|cellulose/], marks: 1, ok: 'The cell wall is the key.', miss: 'Mention the cellulose cell wall.' },
        { re: [/pressure|turgid|turgor|pushes|resist/], marks: 1, ok: 'Wall pressure stops further water entry.', miss: 'Explain that the wall pushes back (turgor / wall pressure), so the cell becomes turgid.' },
        { re: [/no (cell )?wall|lack|without|does not have|doesn\'t have/], marks: 1, ok: 'The animal cell has no wall.', miss: 'Say that the red blood cell has no wall, so it keeps swelling until the membrane breaks (haemolysis).' }] },
      { id: 'concl', q: 'Write a conclusion answering the research question. Include your isotonic concentration and figures from your table.', marks: 3, lines: 4, points: [
        { re: [/\d/], marks: 1, ok: 'You quote data.', miss: 'Quote values from your table.' },
        { re: [/(as|when).*concentration (increase|rise).*(decrease|smaller|less|fall)|higher concentration.*(decrease|loss|lose)|negative correlation/], marks: 1, ok: 'You state the trend.', miss: 'State the trend: as the concentration increases, the % change in volume decreases.' },
        { re: [/isotonic|no (net )?change|0 ?%/], marks: 1, ok: 'You include the isotonic point.', miss: 'Include the isotonic concentration.' }] }
    ],
    evaluate: [
      { id: 'balq', q: 'Each potato cylinder weighs about 2 g. Work out the percentage uncertainty of one mass reading on a ±0.1 g balance and on a ±0.01 g balance, and say which you would use and why.', marks: 3, lines: 4, points: [
        { re: [/\b5\s*%|5 per ?cent|0\.1\s*\/\s*2/], marks: 1, ok: '±0.1 g on 2 g is ±5 %.', miss: '±0.1 g ÷ 2 g × 100 = ±5 %.' },
        { re: [/0\.5\s*%|0\.01\s*\/\s*2/], marks: 1, ok: '±0.01 g on 2 g is ±0.5 %.', miss: '±0.01 g ÷ 2 g × 100 = ±0.5 %.' },
        { re: [/0\.01|two.?decimal|more precise|smaller (percentage )?uncertainty|changes? (are|is) small|bigger cylinders|larger (pieces|cylinders|mass)/], marks: 1, ok: 'You choose the better balance (or bigger cylinders).', miss: 'Choose the ±0.01 g balance: the mass changes near the isotonic point are small, so a ±5 % uncertainty would hide them (or use larger cylinders).' }] },
      { id: 'wrong', q: 'What went wrong? A student forgot to blot the cylinders before weighing them at the end. Every percentage change came out higher than yours. Explain why, and how this affects their estimate of the isotonic concentration.', marks: 3, lines: 4, points: [
        { re: [/surface water|water (left )?on the (surface|outside)|wet|extra (water|mass)|not dried/], marks: 1, ok: 'You explain the extra surface water.', miss: 'Water left on the surface adds mass that the cells did not take up.' },
        { re: [/systematic|all (the )?(results|values|readings)|every (result|value|reading)|same direction|shift(ed)? up/], marks: 1, ok: 'You recognise a systematic error.', miss: 'It is a systematic error: it raises every result in the same direction.' },
        { re: [/(isotonic|cross(es)?|zero|x-?intercept).*(too )?high(er)?|overestimat/], marks: 1, ok: 'You say the isotonic estimate is too high.', miss: 'The whole line moves up, so it crosses 0 % at a higher concentration: the isotonic estimate is too high.' }] },
      { id: 'pc', q: 'Why do scientists record percentage change instead of the final volume or mass?', marks: 2, lines: 3, points: [
        { re: [/different (starting|initial|start)|not (all )?the same (size|mass)|start(ing)? (mass|size|volume)/], marks: 1, ok: 'Samples start at different sizes.', miss: 'The pieces do not all start at the same mass or volume.' },
        { re: [/compar/], marks: 1, ok: 'Percentage change lets you compare.', miss: 'Percentage change allows a fair comparison.' }] },
      { id: 'lim', q: 'Give one source of error in the real potato experiment that this model does not have, and how to reduce it.', marks: 2, lines: 3, points: [
        { re: [/blot|dry|surface water|towel/], marks: 1, ok: 'Surface water is a real error.', miss: 'For example: water left on the surface; blot every cylinder in the same way.' },
        { re: [/size|cut|cork borer|same length|surface area|balance|precision|evaporat|cover/], marks: 1, ok: 'A second control or improvement.', miss: 'Mention cutting identical cylinders, or covering tubes to stop evaporation.' }] },
      { id: 'rate', q: 'You changed the permeability or temperature. Did it change the final % change, the rate, or both? Use your table.', marks: 2, lines: 3, points: [
        { re: [/rate|faster|slower|quicker|time to half|speed/], marks: 1, ok: 'You comment on the rate.', miss: 'Compare the "time to half change": the rate changes.' },
        { re: [/(final|end|equilibrium).*(same|similar|not change|unchanged)|same (final|end)/], marks: 1, ok: 'The end point stays the same.', miss: 'State that the final change (equilibrium) is the same, because it depends on the water potentials.' }] }
    ],
    model: '<ul><li>Water flux J = L<sub>p</sub> × (Ψ<sub>outside</sub> − Ψ<sub>cell</sub>), where L<sub>p</sub> is the membrane\'s water permeability.</li>' +
      '<li>Solute potential is calculated from the van \'t Hoff equation ψ<sub>s</sub> = −CRT (C in mol/dm³, R = 8.314, T in K, giving kPa). Sucrose cannot cross the membrane.</li>' +
      '<li>The cell contents equal 0.40 mol/dm³ (potato) or 0.30 mol/dm³ (red blood cell). About 30 % of a cell\'s volume is solid material that does not change.</li>' +
      '<li>Plant cell: the wall acts like a stiff spring (elastic modulus 3 MPa). Above its relaxed size, pressure potential rises; below it, the protoplast pulls away from the wall (plasmolysis) and pressure potential is 0.</li>' +
      '<li>Red blood cell: no wall, pressure potential 0. It bursts at 1.6 times its starting volume. Its membrane is about 10 times more permeable to water than potato cells, so it reaches equilibrium in minutes.</li>' +
      '<li>Permeability rises about 2.4 % per °C (water is less viscous when warm). Temperature hardly changes the final volume.</li>' +
      '<li>Real potato cylinders also lose or gain water through damaged cells and surface films, so real results scatter more.</li></ul>',
    setup: setup
  };

  function isotonic(trials) {
    var by = {}; trials.filter(function (t) { return t.cell === 'plant'; }).forEach(function (t) { (by[t.C] = by[t.C] || []).push(t.pc); });
    var pts = Object.keys(by).map(function (c) { var a = by[c]; return [+c, a.reduce(function (s, v) { return s + v; }, 0) / a.length]; }).sort(function (a, b) { return a[0] - b[0]; });
    for (var i = 1; i < pts.length; i++) if (pts[i - 1][1] >= 0 && pts[i][1] <= 0) { var a = pts[i - 1], b = pts[i]; return a[1] === b[1] ? a[0] : a[0] + (b[0] - a[0]) * a[1] / (a[1] - b[1]); }
    return null;
  }

  function setup(api) {
    var fx = api.fx;
    api.stage.innerHTML = '<svg id="os-sv" viewBox="0 0 520 280" style="width:100%;height:auto;background:#f4f7fb;border-radius:12px" role="img" aria-label="Cell in solution"></svg><canvas class="vl-chart" id="os-ch" style="height:210px"></canvas>';
    var sv = api.stage.querySelector('#os-sv'), ch = api.stage.querySelector('#os-ch'), raf = null, run = null, last = null;
    function o() { var v = api.vals(); return { cell: v.cell, Cout: v.C, perm: v.perm, T: v.T, minutes: v.cell === 'plant' ? 30 : 5, bal: v.bal || 'fine', blot: v.blot !== false }; }
    // weighing a potato cylinder (Phase 2): readings rounded to the balance, surface water if not blotted
    function weigh(pc, v) {
      var res = v.bal === 'coarse' ? 0.1 : 0.01, r = function (m) { return +(Math.round(m / res) * res).toFixed(2); };
      var m0 = 1.8 + Math.random() * 0.4, m1 = m0 * (1 + pc / 100) + (v.blot ? (Math.random() - 0.5) * 0.01 : 0.05 + Math.random() * 0.06);
      var a = r(m0), b = r(m1); return { m0: a, m1: b, uM: res, pc: (b - a) / a * 100 };
    }
    function stateOf(r, cell) {
      if (cell === 'animal') return r.burst ? 'burst (haemolysis)' : r.change > 3 ? 'swollen' : r.change < -3 ? 'shrunken (crenated)' : 'normal';
      return r.plasmolysed ? 'plasmolysed' : r.change > 1 ? 'turgid' : r.change < -1 ? 'flaccid' : 'unchanged';
    }
    function draw(V, cell, psiCell, psiOut, burst) {
      var water = Math.max(0, Math.min(1, 1 - api.vals().C)), bg = 'rgb(' + Math.round(255 - 60 * (1 - water)) + ',' + Math.round(250 - 20 * (1 - water)) + ',' + Math.round(255 - 140 * (1 - water)) + ')';
      var h = '<rect x="0" y="0" width="520" height="280" fill="' + bg + '"/><text x="12" y="20" font-size="13" fill="#334155">Outside: ' + fx(api.vals().C, 2) + ' mol/dm³ sucrose · Ψ = ' + fx(psiOut, 0) + ' kPa</text>';
      var cx = 210, cy = 150; h += '<defs><radialGradient id="os-rbc" cx=".5" cy=".5" r=".55"><stop offset="0" stop-color="#fca5a5"/><stop offset=".45" stop-color="#ef4444"/><stop offset=".85" stop-color="#b91c1c"/><stop offset="1" stop-color="#7f1d1d"/></radialGradient>' +
        '<radialGradient id="os-vac" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#f0f9ff"/><stop offset="1" stop-color="#7dd3fc"/></radialGradient><radialGradient id="os-cyt" cx=".5" cy=".5" r=".7"><stop offset="0" stop-color="#f7fee7"/><stop offset="1" stop-color="#bef264"/></radialGradient>' +
        '<radialGradient id="os-nuc" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fce7f3"/><stop offset=".5" stop-color="#db2777"/><stop offset="1" stop-color="#831843"/></radialGradient><linearGradient id="os-chl" x1="0" x2="1"><stop offset="0" stop-color="#15803d"/><stop offset=".5" stop-color="#4ade80"/><stop offset="1" stop-color="#166534"/></linearGradient>' +
        '<pattern id="os-wall" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><rect width="8" height="8" fill="#a3e635"/><line x1="0" y1="0" x2="0" y2="8" stroke="#65a30d" stroke-width="2"/></pattern>' +
        '<filter id="os-sh"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-opacity=".25"/></filter></defs>';
      if (cell === 'plant') {
        var Vw = 1 - 300 / 3000, s = Math.sqrt(Math.max(V, 0.33) / 1), wallS = Math.sqrt(Math.max(V, Vw) / 1);
        var w = 200 * wallS, hh = 130 * wallS, pw = 196 * s * (V < Vw ? 0.98 : 1), ph = 126 * s * (V < Vw ? 0.98 : 1);
        h += '<rect x="' + (cx - w / 2 - 6) + '" y="' + (cy - hh / 2 - 6) + '" width="' + (w + 12) + '" height="' + (hh + 12) + '" rx="6" fill="url(#os-wall)" stroke="#3f6212" stroke-width="2" filter="url(#os-sh)"/>';
        h += '<rect x="' + (cx - pw / 2) + '" y="' + (cy - ph / 2) + '" width="' + pw + '" height="' + ph + '" rx="' + (V < Vw ? 30 : 6) + '" fill="url(#os-cyt)" stroke="#1b5e20" stroke-width="2"/>';
        h += '<rect x="' + (cx - pw * 0.36) + '" y="' + (cy - ph * 0.32) + '" width="' + pw * 0.72 + '" height="' + ph * 0.64 + '" rx="14" fill="url(#os-vac)" stroke="#0369a1" stroke-width="1.5"/>';
        h += '<circle cx="' + (cx - pw * 0.4) + '" cy="' + (cy - ph * 0.3) + '" r="11" fill="url(#os-nuc)"/>';
        for (var i = 0; i < 6; i++) h += '<ellipse cx="' + (cx - pw * 0.42 + (i % 3) * pw * 0.42) + '" cy="' + (cy + (i < 3 ? -1 : 1) * ph * 0.42) + '" rx="9" ry="4.5" fill="url(#os-chl)" stroke="#14532d" stroke-width=".6"/>';
        h += (window.VLArt ? VLArt.label(cx - w / 2 - 4, cy - hh / 2 + 10, cx - w / 2 - 30, cy - hh / 2 - 22, 'cell wall', '#3f6212') + VLArt.label(cx - pw / 2 + 2, cy + ph / 2 - 12, cx - w / 2 - 30, cy + hh / 2 + 22, 'membrane', '#14532d') + VLArt.label(cx + pw * .2, cy, cx + w / 2 + 16, cy - hh / 2 - 22, 'vacuole (cell sap)', '#0369a1') + VLArt.label(cx - pw * .4, cy - ph * .3, cx - w / 2 - 30, cy - 10, 'nucleus', '#9d174d') + VLArt.label(cx + pw * .42, cy + ph * .42, cx + w / 2 + 16, cy + hh / 2 + 22, 'chloroplast', '#15803d') : '');
      } else {
        var r = 60 * Math.cbrt(Math.max(V, 0.33)), thick = V < 1.25 ? Math.max(0.15, 1 - (V - 0.6) * 1.2) : 0;
        if (burst) { for (var k = 0; k < 9; k++) { var a = k * 0.7; h += '<path d="M' + (cx + 70 * Math.cos(a)) + ',' + (cy + 70 * Math.sin(a)) + ' q10,-12 22,0" stroke="#c62828" stroke-width="4" fill="none"/>'; } h += '<text x="' + cx + '" y="' + cy + '" text-anchor="middle" font-size="15" fill="#b71c1c">Membrane burst (haemolysis)</text>'; }
        else if (V < 0.95) { var pts = []; for (var j = 0; j < 48; j++) { var t = j / 48 * Math.PI * 2, rr = r * (1 + 0.12 * Math.sin(9 * t) * Math.min(1, (1 - V) * 3)); pts.push((cx + rr * Math.cos(t)).toFixed(1) + ',' + (cy + rr * Math.sin(t)).toFixed(1)); } h += '<polygon points="' + pts.join(' ') + '" fill="url(#os-rbc)" stroke="#7f1d1d" stroke-width="1.5" filter="url(#os-sh)"/>'; }
        else { h += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="url(#os-rbc)" stroke="#7f1d1d" stroke-width="1.5" filter="url(#os-sh)"/>'; if (thick > 0.2) h += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r * 0.45 * thick + '" fill="#fecaca" opacity=".75"/><text x="' + cx + '" y="' + (cy - r - 8) + '" text-anchor="middle" font-size="10" fill="#7f1d1d">' + (thick > 0.2 ? 'biconcave disc: pale centre is thinner' : 'swollen: biconcave shape lost') + '</text>'; }
        h += '<text x="' + cx + '" y="' + (cy + 105) + '" text-anchor="middle" font-size="12" fill="#b71c1c">red blood cell (no wall)</text>';
      }
      var net = psiOut - psiCell, n = burst ? 0 : Math.min(5, Math.round(Math.abs(net) / 60));
      for (var q = 0; q < n; q++) { var y = 70 + q * 32, inward = net > 0;
        h += '<line x1="' + (inward ? 440 : 360) + '" y1="' + y + '" x2="' + (inward ? 360 : 440) + '" y2="' + y + '" stroke="#0072B2" stroke-width="3" marker-end="url(#ar)"/>'; }
      h += '<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0L10,5L0,10z" fill="#0072B2"/></marker></defs>';
      h += '<text x="400" y="250" text-anchor="middle" font-size="12" fill="#334155">' + (burst ? '' : n ? 'net water movement ' + (net > 0 ? 'INTO' : 'OUT OF') + ' the cell' : 'no net water movement') + '</text>';
      if (!burst) { var mx = 470, my = 40, tt = performance.now() / 1000, dir = net > 0 ? -1 : net < 0 ? 1 : 0;
        h += '<rect x="' + (mx - 48) + '" y="' + (my - 18) + '" width="96" height="178" rx="10" fill="#fff" stroke="#cbd5e1" filter="url(#os-sh)"/><text x="' + mx + '" y="' + (my - 4) + '" font-size="9" text-anchor="middle" font-weight="700" fill="#334155">membrane close-up</text>' +
          '<line x1="' + mx + '" y1="' + (my + 4) + '" x2="' + mx + '" y2="' + (my + 122) + '" stroke="#92400e" stroke-width="4" stroke-dasharray="10 5"/><text x="' + (mx - 24) + '" y="' + (my + 140) + '" font-size="8" text-anchor="middle" fill="#334155">cell</text><text x="' + (mx + 24) + '" y="' + (my + 140) + '" font-size="8" text-anchor="middle" fill="#334155">outside</text>';
        for (var wq = 0; wq < 14; wq++) { var lane = wq % 7, ph2 = ((tt * .35 + wq * .137) % 1), side = wq < 7 ? -1 : 1, xw = dir && lane < Math.min(6, 1 + Math.round(Math.abs(net) / 40)) ? mx + dir * (-40 + 80 * ph2) * -1 : mx + side * (10 + 30 * ((wq * .37) % 1)); xw = Math.max(mx - 44, Math.min(mx + 44, xw)); h += '<circle cx="' + xw.toFixed(1) + '" cy="' + (my + 12 + lane * 16) + '" r="3.2" fill="#38bdf8" stroke="#0369a1" stroke-width=".8"/>'; }
        var nS = Math.round(api.vals().C * 10); for (var sq = 0; sq < nS; sq++) h += '<rect x="' + (mx + 12 + (sq * 13) % 30) + '" y="' + (my + 10 + (sq * 29) % 110) + '" width="7" height="7" rx="1.5" fill="#fbbf24" stroke="#92400e" stroke-width=".8"/>';
        h += '<text x="' + mx + '" y="' + (my + 152) + '" font-size="8" text-anchor="middle" fill="#0369a1">● water  </text><text x="' + (mx + 22) + '" y="' + (my + 152) + '" font-size="8" fill="#92400e">■ sucrose</text>'; }
      sv.innerHTML = h;
    }
    function readings(p, cell, state) {
      api.readings([['Time', fx(p.t, 1) + ' min'], ['Volume change', fx((p.V - 1) * 100, 1) + ' %'], ['Ψ cell', fx(p.psi, 0) + ' kPa'], ['Solute potential ψs', fx(p.psiS, 0) + ' kPa'], ['Pressure potential ψp', fx(p.psiP, 0) + ' kPa'], ['Ψ outside', fx(p.psiOut, 0) + ' kPa'], ['State', state || '']]);
    }
    function chart(pts, mins) {
      api.chart(ch, { xLabel: 'Time / min', yLabel: 'Volume change / %', xmin: 0, xmax: mins, series: (last && last.mins === mins ? [{ name: 'last run', pts: last.pts, color: '#94a3b8', dash: true }] : []).concat([{ name: 'this run', pts: pts, color: '#0072B2' }]) });
    }
    function idle() {
      cancelAnimationFrame(raf); var v = o(), r = M.osmosis(Object.assign({}, v, { minutes: 0.001 })), p = r.series[0];
      draw(1, v.cell, p.psi, p.psiOut, false); readings(p, v.cell, ''); chart([], v.minutes); api.enable('rec', false);
      api.status('Set the solution, then press Start.');
    }
    function start() {
      cancelAnimationFrame(raf); var v = o(), r = M.osmosis(v), noise = (Math.random() * 2 - 1) * 0.6, t0 = performance.now(), dur = 6000;
      var pts = r.series.map(function (p) { return [p.t, (p.V - 1) * 100 + noise * Math.min(1, p.t / 3)]; });
      var fin = r.series[r.series.length - 1].V - 1, half = null;
      r.series.some(function (p) { if (Math.abs(p.V - 1) >= Math.abs(fin) / 2 && Math.abs(fin) > 0.005) { half = p.t; return true; } });
      run = { v: v, r: r, pts: pts, half: half, mins: v.minutes };
      api.enable('start', false); api.enable('rec', false); api.status('Cell in solution… (' + v.minutes + ' minutes shown in 6 seconds)');
      (function loop() {
        var k = Math.min(1, (performance.now() - t0) / dur), idx = Math.min(r.series.length - 1, Math.round(k * (r.series.length - 1))), p = r.series[idx];
        var burstNow = r.burst && p.V >= 1.6 - 1e-6, st = stateOf({ change: (p.V - 1) * 100, burst: burstNow, plasmolysed: v.cell === 'plant' && p.V < 0.88 }, v.cell);
        draw(p.V, v.cell, p.psi, p.psiOut, burstNow); readings(p, v.cell, st); chart(pts.slice(0, idx + 1), v.minutes);
        if (k < 1) raf = requestAnimationFrame(loop);
        else { run.state = st; api.enable('start', true); api.enable('rec', true); api.status('Finished: volume change ' + fx(pts[pts.length - 1][1], 1) + ' % (' + st + '). Press Record trial.'); }
      })();
    }
    api.actions([
      { id: 'start', label: '▶ Start', main: true, fn: start },
      { id: 'stop', label: '■ Reset', fn: function () { if (run) last = run; run = null; api.enable('start', true); idle(); } },
      { id: 'rec', label: '➕ Record trial', fn: function () {
        if (!run) return; var v = run.v;
        var pc = run.pts[run.pts.length - 1][1], w = v.cell === 'plant' ? weigh(pc, v) : null;
        api.record({ cell: v.cell === 'plant' ? 'plant' : 'red blood cell', C: v.Cout, perm: v.perm, T: v.T, mins: v.minutes, pc: w ? w.pc : pc, half: run.half, state: run.state, psiOut: run.r.psiOut,
          m0: w ? w.m0 : null, m1: w ? w.m1 : null, uM: w ? w.uM : null, blotted: w ? (v.blot ? 'yes' : 'no') : null });
        if (w) api.status('Recorded: ' + fx(w.m0, 2) + ' g before, ' + fx(w.m1, 2) + ' g after (' + fx(w.pc, 1) + ' % change, from the balance readings).');
        last = run; api.enable('rec', false);
      } }
    ]);
    api.onChange = function (v, id) { if (id) { if (run) last = run; run = null; api.enable('start', true); idle(); } };
    idle();
  }
})();
