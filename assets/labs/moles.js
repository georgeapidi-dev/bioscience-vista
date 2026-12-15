/* Moles laboratory: metals and acid, gas volume, molar volume and the limiting reactant · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  var MET = { mg: ['Magnesium ribbon', 24.3, 'Mg + 2HCl → MgCl₂ + H₂', 1], zn: ['Zinc powder', 65.4, 'Zn + 2HCl → ZnCl₂ + H₂', 1], caco3: ['Calcium carbonate (marble powder)', 100.1, 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂', 1] };
  var VM = 24000;   // cm³ per mole at room temperature and pressure
  LABS.moles = {
    id: 'moles', title: 'Moles laboratory: gas volumes, molar volume and the limiting reactant',
    tags: ['Chemistry', 'Quantitative chemistry', 'MYP 4–5', 'IGCSE', 'IB DP', 'A Level', 'Kenya CBE'],
    background: '<p>Chemists count particles in <b>moles</b>. One mole contains 6.02 × 10²³ particles (the <b>Avogadro constant</b>) and has a mass equal to the relative formula mass in grams: <b>n = m ÷ M</b>.</p>' +
      '<p>A balanced equation gives the <b>mole ratio</b>. In Mg + 2HCl → MgCl₂ + H₂, one mole of magnesium makes one mole of hydrogen. One mole of any gas occupies about <b>24 dm³ (24 000 cm³)</b> at room temperature and pressure: the <b>molar volume</b>.</p>' +
      '<p>If one reactant runs out first, it is the <b>limiting reactant</b>: it decides how much product forms. The other is <b>in excess</b>. Here the acid is fixed at 10.0 cm³ of 1.00 mol/dm³ HCl (0.0100 mol).</p>',
    objectives: ['Calculate moles from mass, and moles of acid from volume and concentration.', 'Collect a gas in a gas syringe and measure its volume.', 'Plot gas volume against mass of metal and find the limiting reactant.', 'Find the molar volume of a gas from your results.'],
    rq: 'How does the volume of gas produced depend on the mass of metal added to a fixed amount of acid?',
    hypPrompt: 'Predict the shape of the graph of gas volume against mass of magnesium as you add more and more magnesium to the same acid.',
    hypothesis: { marks: 3, points: [
      { re: [/proportional|straight|linear|doubl|increase/], marks: 1, ok: 'Rises in proportion at first.', miss: 'Describe the first part of the graph.' },
      { re: [/level|flat|plateau|stops (increasing|rising)|constant|maximum/], marks: 1, ok: 'Then levels off.', miss: 'What happens when there is a lot of magnesium?' },
      { re: [/acid (runs out|used up|is (the )?limiting)|limiting|all (the )?acid/], marks: 1, ok: 'The acid runs out (limiting).', miss: 'Explain why: which reactant runs out?' }] },
    variables: { iv: 'mass of metal (g)', dv: 'volume of gas collected (cm³)', cv: ['volume and concentration of acid (10.0 cm³ of 1.00 mol/dm³ HCl)', 'temperature and pressure (room conditions)', 'wait until the reaction stops before reading'] },
    apparatus: ['Conical flask with bung and delivery tube', '100 cm³ gas syringe (two joined for larger volumes)', 'Balance reading to 0.001 g', 'Measuring cylinder, 10 cm³', 'Magnesium ribbon, zinc powder, marble powder', '1.00 mol/dm³ hydrochloric acid'],
    safety: ['Hydrochloric acid is an irritant: wear goggles.', 'Hydrogen is flammable: no flames nearby.', 'Do not let the gas syringe plunger fly out: use a large enough syringe.'],
    method: ['Choose a metal and weigh a mass of it.', 'Press <b>Add to the acid</b>. Wait until the syringe stops moving.', 'Press <b>Record</b>: the volume is read from the syringe.', 'Repeat with masses from 0.020 g to 0.200 g of magnesium.', 'Plot volume against mass. Find where the line levels off, and use the straight part to find the molar volume.'],
    controls: [
      { id: 'met', label: 'Solid', type: 'select', value: 'mg', options: Object.keys(MET).map(function (k) { return [k, MET[k][0]]; }) },
      { id: 'm', label: 'Mass of solid', type: 'range', min: 0.02, max: 0.8, step: 0.01, value: 0.06, unit: 'g' }
    ],
    columns: [
      { key: 'met', label: 'Solid', num: false, group: true }, { key: 'm', label: 'Mass', unit: 'g', dp: 3 }, { key: 'n', label: 'Moles of solid', unit: 'mol', dp: 5 },
      { key: 'V', label: 'Gas volume', unit: 'cm³', dp: 0 }, { key: 'left', label: 'Solid left over?', num: false }
    ],
    graph: { x: 'm', y: 'V', group: 'met' },
    hints: ['Moles of metal = mass ÷ Ar (Mg = 24.3).', 'Moles of acid = 10.0 ÷ 1000 × 1.00 = 0.0100 mol. The equation needs 2 HCl per metal atom.', 'Gas volume = moles of gas × 24 000 cm³.', 'Molar volume = volume ÷ moles of gas, from a point on the straight part.'],
    analyse: [
      { id: 'vm', q: 'Use a point on the straight part of your magnesium graph to calculate the molar volume of hydrogen in cm³/mol.', marks: 3, lines: 3, number: { value: 24000, tol: 0.05, unit: 'cm³/mol', dp: 0, hint: 'Moles of H₂ = moles of Mg = mass ÷ 24.3. Molar volume = volume ÷ moles.' } },
      { id: 'lim', q: 'At what mass of magnesium does the graph level off? Explain why, using moles.', marks: 3, lines: 4, points: [
        { re: [/0\.1[12]\d?/], marks: 1, ok: 'About 0.12 g.', miss: 'Read the mass where the line levels off.' },
        { re: [/0\.01|0\.005|acid/], marks: 1, ok: 'Moles of acid used.', miss: 'Use the moles: 0.0100 mol HCl reacts with 0.00500 mol Mg.' },
        { re: [/limiting|runs out|used up|excess/], marks: 1, ok: 'Acid limiting.', miss: 'Say which reactant is limiting after that point.' }] },
      { id: 'calc', q: 'What volume of carbon dioxide forms when 0.250 g of calcium carbonate (Mr 100.1) reacts with excess acid?', marks: 2, lines: 2, number: { value: 59.9, tol: 0.03, unit: 'cm³', dp: 0, hint: 'n = 0.250 ÷ 100.1; 1 mol CaCO₃ gives 1 mol CO₂; × 24 000.' } }
    ],
    evaluate: [
      { id: 'err', q: 'Give two reasons why the measured volume may be smaller than the calculated value.', marks: 2, lines: 3, points: [
        { re: [/leak|escape|bung|before (putting|fitting)|lost/], marks: 1, ok: 'Gas escapes.', miss: 'For example: gas escapes before the bung is in, or through a leak.' },
        { re: [/oxide|coat|impur|dissolv|sticks?|friction|not (all|fully) react|syringe/], marks: 1, ok: 'A second reason.', miss: 'For example: an oxide coating on the magnesium, some gas dissolves, or the plunger sticks.' }] },
      { id: 'imp', q: 'How could the experiment be made more accurate?', marks: 1, lines: 2, points: [
        { re: [/clean|sandpaper|emery|tube inside|test tube|repeat|average|balance|0\.001|burette|check (for )?leak/], marks: 1, ok: 'A valid improvement.', miss: 'For example: clean the ribbon with sandpaper, put the metal in a small tube inside the flask, repeat and average.' }] }
    ],
    model: '<ul><li>10.0 cm³ of 1.00 mol/dm³ HCl = 0.0100 mol. Gas moles = smaller of (moles of solid) and (0.0100 ÷ 2). Volume = moles × 24 000 cm³.</li><li>About 2% of the gas is lost (dissolving, delay fitting the bung); the syringe reads to ±1 cm³ and holds up to 200 cm³ (two syringes).</li></ul>',
    setup: setup
  };

  function setup(api) {
    var raf = 0, V = 0, res = null;
    api.stage.innerHTML = '<svg viewBox="0 0 420 240" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="Conical flask of acid connected to a gas syringe" id="mo-sv"></svg>';
    var sv = api.stage.querySelector('#mo-sv');
    function calc() { var v = api.vals(), M = MET[v.met], n = v.m / M[1], gas = Math.min(n, 0.01 / 2), Vt = gas * VM * 0.98; return { n: n, Vt: Vt, left: n > 0.005 }; }
    function draw(frac, bub) {
      var h = '<path d="M30,190 L130,190 L140,210 L20,210 Z" fill="url(#vg-acid)" opacity=".55"/><path d="M60,90 L60,130 L20,210 L140,210 L100,130 L100,90 Z" fill="url(#vg-glass)" stroke="#64748b" stroke-width="2" filter="url(#vg-shadow)"/>';
      h += '<rect x="55" y="82" width="50" height="12" fill="#78350f"/><path d="M80,82 V60 H200" fill="none" stroke="#475569" stroke-width="3"/>';
      if (bub) for (var i = 0; i < 6; i++) h += '<circle cx="' + (50 + Math.random() * 60) + '" cy="' + (175 + Math.random() * 30) + '" r="2.5" fill="#fff" stroke="#93c5fd"/>';
      if (res && frac < 1) h += '<rect x="65" y="' + (196 - 4 * (1 - frac)) + '" width="' + (30 * (1 - frac * (res.left ? 0.6 : 1))) + '" height="4" fill="#94a3b8"/>';
      if (res && frac >= 1 && res.left) h += '<rect x="65" y="196" width="12" height="4" fill="#94a3b8"/><text x="22" y="228" font-size="10" fill="#475569">some solid left over</text>';
      var px = Math.min(200, V) * 0.95;   // 200 cm³ scale
      h += '<rect x="200" y="50" width="200" height="22" rx="3" fill="url(#vg-glass)" stroke="#64748b" filter="url(#vg-shadow)"/><rect x="' + (202 + px) + '" y="46" width="6" height="30" fill="#475569"/><line x1="' + (205 + px) + '" y1="61" x2="410" y2="61" stroke="#475569" stroke-width="3"/>';
      for (var c = 0; c <= 200; c += 20) h += '<line x1="' + (202 + c * 0.95) + '" y1="72" x2="' + (202 + c * 0.95) + '" y2="' + (c % 100 ? 78 : 82) + '" stroke="#334155"/>' + (c % 40 ? '' : '<text x="' + (196 + c * 0.95) + '" y="94" font-size="9">' + c + '</text>');
      h += '<text x="200" y="40" font-size="10" fill="#475569">gas syringe (cm³)</text><text x="240" y="140" font-size="22" font-weight="800">' + Math.round(V) + ' cm³</text><text x="240" y="160" font-size="11" fill="#475569">' + E(MET[api.vals().met][2]) + '</text>';
      sv.innerHTML = h;
    }
    function E(s) { return String(s); }
    function add() {
      cancelAnimationFrame(raf); res = calc(); V = 0; var t0 = performance.now(), k = api.vals().met === 'zn' ? 1.2 : api.vals().met === 'caco3' ? 0.9 : 2.5;
      (function step(now) { var t = (now - t0) / 1000 * (window.BV_SIMSPEED || 1), f = 1 - Math.exp(-k * t); V = res.Vt * f; draw(f, f < 0.97); if (f < 0.995) raf = requestAnimationFrame(step); else { V = res.Vt; draw(1, false); api.status('The syringe has stopped at ' + Math.round(V) + ' cm³. Press Record.'); api.readings([['Mass', api.vals().m.toFixed(3) + ' g'], ['Moles of solid', res.n.toFixed(5) + ' mol'], ['Gas', Math.round(V) + ' cm³']]); } })(t0);
    }
    api.actions([
      { id: 'go', label: '⚗ Add to the acid', main: true, fn: add },
      { id: 'rec', label: '➕ Record', fn: function () { if (!res || V < res.Vt * 0.99) { api.status('Wait for the reaction to finish first.'); return; } var v = api.vals();
        api.record({ met: MET[v.met][0].split(' (')[0], m: v.m, n: +res.n.toFixed(5), V: Math.round(V + (Math.random() - 0.5) * 2), left: res.left ? 'yes' : 'no' }); res = null; } }
    ]);
    api.onChange = function () { cancelAnimationFrame(raf); res = null; V = 0; draw(0, false); };
    api.onShow = function () { draw(res ? 1 : 0, false); };
    api.status('Weigh the solid, add it to the acid and wait for the syringe to stop.');
    draw(0, false);
  }
})();
