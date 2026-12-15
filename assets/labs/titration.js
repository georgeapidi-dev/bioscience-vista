/* Acid–base titration laboratory · BioScienceVista · by BioScienceVista */
(function () {
  var M = window.LABM, LABS = window.LABS = window.LABS || {};
  LABS.titration = {
    id: 'titration', title: 'Acid–base titration laboratory',
    tags: ['Chemistry', 'Acids and bases', 'MYP 4–5', 'IB DP R3.1', 'IGCSE', 'A Level'],
    background: '<p>In a <b>titration</b> a solution of known concentration (the titrant, in the burette) is added to a measured volume of another solution until they have exactly reacted. This is the <b>equivalence point</b>. For an acid and an alkali: H⁺(aq) + OH⁻(aq) → H₂O(l).</p>' +
      '<p>The <b>pH curve</b> shows pH against the volume of titrant added. Near equivalence the pH changes very sharply: one drop can change it by several units.</p>' +
      '<p>A <b>strong acid</b> (hydrochloric acid) is fully ionised; a <b>weak acid</b> (ethanoic acid) is only partly ionised, so it starts at a higher pH and gives a buffer region. Halfway to equivalence, pH = pK<sub>a</sub> of the weak acid.</p>' +
      '<p>An <b>indicator</b> changes colour over a pH range. Choose one whose range lies inside the steep part of the curve: phenolphthalein (8.2–10.0) for weak acid + strong base, methyl orange (3.1–4.4) for strong acid + weak base.</p>' +
      '<p>From the titre: moles of base = concentration × volume; for a 1 : 1 reaction, moles of acid = moles of base, so acid concentration = moles ÷ volume of acid.</p>',
    objectives: ['Carry out a titration and record pH against volume added.', 'Identify the equivalence point from the steepest part of a pH curve.', 'Calculate an unknown concentration from a titre.', 'Choose a suitable indicator and find pKa from a weak-acid curve.'],
    rq: 'What is the concentration of the unknown hydrochloric acid, found by titration with 0.100 mol/dm³ sodium hydroxide? (Then compare the pH curves of strong and weak acids and bases.)',
    hypPrompt: 'Predict the shape of the pH curve when sodium hydroxide is added to hydrochloric acid, and where the equivalence point will be.',
    hypothesis: { marks: 3, points: [
      { re: [/low|acidic|ph ?(of )?1|starts? (at|low)/], marks: 1, ok: 'You predict a low starting pH.', miss: 'Say what the pH is at the start (low, about 1).' },
      { re: [/sharp|steep|sudden|rapid|jump/], marks: 1, ok: 'You predict a sharp rise at equivalence.', miss: 'Predict the sudden steep rise near equivalence.' },
      { re: [/\b7\b|neutral|equivalence|equal (moles|amounts)/], marks: 1, ok: 'You place the equivalence point.', miss: 'Say where the equivalence point is (pH 7 for strong acid + strong base).' }] },
    variables: { iv: 'volume of sodium hydroxide added (cm³)', dv: 'pH of the mixture in the flask',
      cv: ['volume of acid in the flask (25.0 cm³, by pipette)', 'concentration of the sodium hydroxide (0.100 mol/dm³)', 'temperature (25 °C)', 'the same indicator throughout'] },
    apparatus: ['50 cm³ burette, clamp and stand', '25.0 cm³ pipette and filler', 'Conical flask on a white tile', 'pH meter (calibrated) and/or indicator', 'Funnel (remove before titrating)', 'Solutions: hydrochloric acid, ethanoic acid, sodium hydroxide, ammonia'],
    safety: ['Wear eye protection: sodium hydroxide is corrosive to eyes, even when dilute.', 'Use a pipette filler; never pipette by mouth.', 'Fill the burette below eye level and remove the funnel.', 'Ammonia solution has an irritating vapour: work in a well-ventilated room.'],
    method: ['Choose the acid, its concentration (start with <b>Unknown</b>) and the base. Choose an indicator.', 'Press <b>Add</b> buttons to run base from the burette into the flask. Add 1 cm³ portions at first, then single drops (0.05 cm³) near the colour change.', 'After each addition press <b>Record reading</b> to save the burette volume and pH.', 'Find the equivalence point (the steepest part of the curve). Note the titre.', 'Press <b>New titration</b> to repeat, or to compare a weak acid or weak base.'],
    controls: [
      { id: 'acid', label: 'Acid in the flask (25.0 cm³)', type: 'select', value: 'HCl', options: [['HCl', 'Hydrochloric acid (strong)'], ['CH3COOH', 'Ethanoic acid (weak)']] },
      { id: 'Ca', label: 'Acid concentration', type: 'select', value: 'unknown', options: [['unknown', 'Unknown (find it!)'], ['0.050', '0.050 mol/dm³'], ['0.100', '0.100 mol/dm³'], ['0.200', '0.200 mol/dm³']] },
      { id: 'base', label: 'Base in the burette', type: 'select', value: 'NaOH', options: [['NaOH', 'Sodium hydroxide (strong)'], ['NH3', 'Ammonia (weak)']] },
      { id: 'Cb', label: 'Base concentration', type: 'select', value: '0.100', options: [['0.050', '0.050 mol/dm³'], ['0.100', '0.100 mol/dm³'], ['0.200', '0.200 mol/dm³']] },
      { id: 'ind', label: 'Indicator', type: 'select', value: 'phenolphthalein', options: [['phenolphthalein', 'Phenolphthalein (8.2–10.0)'], ['methylorange', 'Methyl orange (3.1–4.4)'], ['bromothymol', 'Bromothymol blue (6.0–7.6)'], ['none', 'None (pH meter only)']] },
      // Phase 2 (15 Dec 2026): real-lab choices and a classic mistake
      { id: 'pip', label: 'Measuring 25 cm³ of acid', type: 'select', value: 'pip', options: [['pip', '25.0 cm³ volumetric pipette, ±0.06 cm³'], ['cyl', '25 cm³ measuring cylinder, ±0.5 cm³']] },
      { id: 'rinse', label: 'Rinse the burette with the base solution (not water) before filling it', type: 'check', value: true }
    ],
    columns: [
      { key: 'run', label: 'Titration', num: false, group: true }, { key: 'acid', label: 'Acid', num: false }, { key: 'Ca', label: 'Acid conc.', num: false },
      { key: 'base', label: 'Base', num: false }, { key: 'Cb', label: 'Base conc.', unit: 'mol/dm³', dp: 3 }, { key: 'V', label: 'Volume of base added', unit: 'cm³', dp: 2 },
      { key: 'pH', label: 'pH', dp: 2 }, { key: 'colour', label: 'Indicator colour', num: false }, { key: 'how', label: 'Method', num: false }
    ],
    graph: { x: 'V', y: 'pH', group: 'run' },
    hints: ['Add 1.00 cm³ at a time until the pH starts to change faster, then switch to drops (0.05 cm³).', 'The equivalence point is in the middle of the steep rise. Record many readings there.', 'Concentration of acid = (concentration of base × titre) ÷ 25.0 cm³ for a 1 : 1 reaction.', 'For ethanoic acid, read the pH at half the equivalence volume: that is the pKa.'],
    analyse: [
      { id: 'veq', q: 'What volume of base was needed to reach the equivalence point (the titre) in your unknown-acid titration?', marks: 1, lines: 1,
        number: { value: function (c) { return state.unknownTitre(); }, abs: 0.4, tol: 0, unit: 'cm³', dp: 2, missing: 'Do a titration of the unknown acid first.' } },
      { id: 'conc', model: 'Moles of NaOH = 0.100 mol/dm³ × (titre ÷ 1000) dm³. HCl + NaOH → NaCl + H₂O is a 1 : 1 reaction, so moles of HCl = moles of NaOH. Concentration of HCl = moles ÷ 0.0250 dm³. Example: titre 22.40 cm³ gives 0.002240 mol, so [HCl] = 0.002240 ÷ 0.0250 = <b>0.0896 mol/dm³</b>. The value must come from the student\'s own titre.', q: 'Calculate the concentration of the unknown hydrochloric acid. Show your working.', marks: 3, lines: 4,
        check: function (ans, c) {
          var a = String(ans).toLowerCase(), nums = (a.match(/\d+\.\d+|\d+/g) || []).map(Number);
          var tt = state.unknownTitre(); if (!tt) return { score: 0, fb: 'Do a titration of the unknown acid first.' };
          // Phase 2: marked against the student's own titre and the labelled base concentration (what they would really calculate)
          var want = (state.lastCb || 0.1) * tt / 25.0;
          var final = nums.filter(function (v) { return v > 0.01 && v < 1; }), ok = final.some(function (v) { return Math.abs(v - want) <= want * 0.04; }), s = 0, fb = [];
          if (/mol|moles|×|x|\*/.test(a)) { s++; fb.push('✓ Working shown (moles of base).'); } else fb.push('➜ Show moles of NaOH = concentration × volume (in dm³).');
          if (/1 ?: ?1|same|equal|ratio/.test(a)) { s++; fb.push('✓ 1 : 1 ratio used.'); } else fb.push('➜ State that the reaction is 1 : 1, so moles of acid = moles of base.');
          if (ok) { s++; fb.push('✓ Correct: about ' + want.toFixed(3) + ' mol/dm³.'); } else fb.push('➜ Check the final value: divide moles by 0.0250 dm³.');
          return { score: s, fb: fb.join('<br>') };
        } },
      { id: 'pka', model: 'At half the equivalence volume, half of the ethanoic acid has been neutralised, so [CH₃COOH] = [CH₃COO⁻] and pH = pKa. The pH there is about <b>4.8</b>, so the pKa of ethanoic acid is about 4.8 (Ka ≈ 1.7 × 10⁻⁵ mol/dm³), showing it is a weak acid.', q: 'Titrate ethanoic acid with sodium hydroxide. What is the pH at half the equivalence volume? What does it tell you?', marks: 2, lines: 3,
        check: function (ans) { var a = String(ans).toLowerCase(), m = a.match(/\d+(\.\d+)?/g) || [], s = 0, fb = [];
          if (m.some(function (v) { return Math.abs(+v - 4.76) <= 0.2; })) { s++; fb.push('✓ About 4.76.'); } else fb.push('➜ Read the pH at half the equivalence volume (about 4.8).');
          if (/pka|dissociation constant|ka/.test(a)) { s++; fb.push('✓ It equals the pKa.'); } else fb.push('➜ At half-equivalence [HA] = [A⁻], so pH = pKa.');
          return { score: s, fb: fb.join('<br>') }; } },
      { id: 'ind', q: 'Which indicator would be unsuitable for titrating ethanoic acid with sodium hydroxide? Explain using your pH curve.', marks: 2, lines: 3, points: [
        { re: [/methyl orange/], marks: 1, ok: 'Methyl orange is unsuitable.', miss: 'Name the unsuitable indicator: methyl orange.' },
        { re: [/(range|changes?).*(not|outside|before|below).*(steep|vertical|equivalence)|steep.*(above|between 7|7 (and|to) 11|8.*10)|equivalence.*(above 7|about 8|8\.\d|9)/], marks: 1, ok: 'Explained with the steep region.', miss: 'Explain: its range (3.1–4.4) is below the steep part of the curve (about pH 7–11), so it changes too early.' }] }
    ],
    evaluate: [
      { id: 'pipq', q: 'Calculate the percentage uncertainty in measuring 25 cm³ of acid with a volumetric pipette (±0.06 cm³) and with a measuring cylinder (±0.5 cm³). Which should you use?', marks: 3, lines: 3, points: [
        { re: [/0\.24|0\.2\s*%/], marks: 1, ok: 'Pipette: ±0.24 %.', miss: 'Pipette: 0.06 ÷ 25 × 100 = ±0.24 %.' },
        { re: [/\b2(\.0)?\s*%/], marks: 1, ok: 'Measuring cylinder: ±2 %.', miss: 'Cylinder: 0.5 ÷ 25 × 100 = ±2 %.' },
        { re: [/pipette/], marks: 1, ok: 'Use the volumetric pipette.', miss: 'Use the volumetric pipette: its uncertainty is about eight times smaller.' }] },
      { id: 'wrong', q: 'What went wrong? A student rinsed the burette with distilled water instead of the sodium hydroxide, then filled it. Was their titre too large or too small, and was their acid concentration too high or too low? Explain.', marks: 3, lines: 4, points: [
        { re: [/dilut|water (left|remain)|less concentrated|lower concentration/], marks: 1, ok: 'The base was diluted.', miss: 'Water left in the burette diluted the sodium hydroxide.' },
        { re: [/(titre|volume).*(too )?(large|larger|bigger|more|higher)|more (base|volume|cm)/], marks: 1, ok: 'The titre was too large.', miss: 'More of the diluted base was needed, so the titre was too large.' },
        { re: [/(concentration|answer).*(too )?(high|large|big)|overestimat/], marks: 1, ok: 'The acid concentration was too high.', miss: 'The calculation uses the labelled base concentration, so the acid concentration comes out too high.' }] },
      { id: 'drop', q: 'Why should you add the base drop by drop near the end point?', marks: 1, lines: 2, points: [
        { re: [/overshoot|go past|sharp|one drop|accura|precis|exact/], marks: 1, ok: 'Avoids overshooting the end point.', miss: 'One drop can change the pH by several units, so you could overshoot.' }] },
      { id: 'conc2', q: 'Real titrations are repeated until two titres agree within 0.10 cm³. Why?', marks: 2, lines: 3, points: [
        { re: [/concordant|agree|consistent|reliab|repeat/], marks: 1, ok: 'Concordant results show reliability.', miss: 'Concordant titres show the result is reliable.' },
        { re: [/mean|average|anomal|rough|random/], marks: 1, ok: 'Mean of concordant titres reduces random error.', miss: 'Take the mean of the concordant titres to reduce random error.' }] },
      { id: 'lim', q: 'Give one simplification in this model compared with a real titration.', marks: 1, lines: 2, points: [
        { re: [/temperature|activity|ideal|heat|meniscus|reading|parallax|calibrat|carbon dioxide|co2|drop size|instant|mix|swirl/], marks: 1, ok: 'A valid simplification.', miss: 'For example: the model assumes ideal solutions at 25 °C and perfect mixing.' }] }
    ],
    model: '<ul><li><b>Real-lab choices</b> (Phase 2): the volume of acid really in the flask differs from 25.00 cm³ by up to the pipette\'s (±0.06 cm³) or measuring cylinder\'s (±0.5 cm³) uncertainty. Rinsing the burette with water instead of the base dilutes the base by about 4 %.</li><li>pH is calculated exactly from the <b>charge balance</b> of the mixture: [H⁺] + [Na⁺] + [NH₄⁺] = [OH⁻] + [Cl⁻] + [CH₃COO⁻], solved numerically for [H⁺].</li>' +
      '<li>Constants at 25 °C: K<sub>w</sub> = 1.0 × 10⁻¹⁴, K<sub>a</sub>(ethanoic acid) = 1.74 × 10⁻⁵ (pK<sub>a</sub> 4.76), K<sub>b</sub>(ammonia) = 1.78 × 10⁻⁵.</li>' +
      '<li>Concentrations are used instead of activities (fine for dilute solutions). Volumes add exactly; mixing is instant; temperature stays at 25 °C (the reaction gives out a little heat in reality).</li>' +
      '<li>Indicator colours change gradually across each indicator\'s published range. The pH meter reading has a ±0.01 random error.</li>' +
      '<li>The unknown acid has a concentration between 0.060 and 0.150 mol/dm³, chosen at random for each new titration.</li></ul>',
    setup: setup
  };
  var state = { unknownCa: null, runs: [], unknownTitre: function () { return null; } };

  function setup(api) {
    var fx = api.fx, Va = 25.0, Vb = 0, run = 0, readings = [], trace = [], cur = null;   // trace: the pH meter after every addition (6 Dec 2026)
    api.stage.innerHTML = '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:10px;align-items:start"><svg id="ti-sv" viewBox="0 0 200 342" style="width:100%;max-width:260px;height:auto;justify-self:center" role="img" aria-label="Burette and conical flask"></svg>' +
      '<div><canvas class="vl-chart" id="ti-ch" style="height:260px"></canvas><div class="vl-btns" style="margin-top:6px" id="ti-add"></div></div></div>';
    var sv = api.stage.querySelector('#ti-sv'), ch = api.stage.querySelector('#ti-ch');
    api.stage.querySelector('#ti-add').innerHTML = [[0.05, '1 drop (0.05)'], [0.1, '+0.10'], [0.5, '+0.50'], [1, '+1.00'], [5, '+5.00']].map(function (a) { return '<button type="button" class="vl-btn" data-add="' + a[0] + '">' + a[1] + ' cm³</button>'; }).join('');
    api.stage.querySelectorAll('[data-add]').forEach(function (b) { b.onclick = function () { add(+b.getAttribute('data-add')); }; });
    function conf() {
      var v = api.vals(), Ca = v.Ca === 'unknown' ? state.unknownCa : +v.Ca;
      return { acid: v.acid, Ca: Ca, base: v.base, Cb: +v.Cb, ind: v.ind, unknown: v.Ca === 'unknown' };
    }
    function newRun() {
      run++; Vb = 0; readings = []; trace = [];
      if (api.vals().Ca === 'unknown') state.unknownCa = Math.round((0.06 + Math.random() * 0.09) * 1000) / 1000;
      cur = conf();
      // Phase 2: the real volume of acid in the flask, and the real base concentration if the burette was rinsed with water
      var g = function () { return (Math.random() + Math.random() + Math.random() - 1.5) / 1.5; }, v0 = api.vals();
      cur.Va = 25.0 + g() * (v0.pip === 'cyl' ? 0.5 : 0.06); cur.Cbe = cur.Cb * (v0.rinse === false ? 0.96 : 1);
      cur.how = (v0.pip === 'cyl' ? 'measuring cylinder' : 'pipette') + (v0.rinse === false ? ', burette rinsed with water' : '');
      trace = [[0, +M.titrationPH(cur.acid, cur.Ca, cur.Va, cur.base, cur.Cbe, 0).toFixed(2)]]; cur.name = 'T' + run + ' ' + (cur.acid === 'HCl' ? 'HCl' : 'CH₃COOH') + '/' + cur.base + (cur.unknown ? ' (unknown)' : '');
      draw(); api.status('New titration: 25.0 cm³ of ' + M.ACIDS[cur.acid].name + ' in the flask. Burette reads 0.00 cm³.');
    }
    function pH() { return M.titrationPH(cur.acid, cur.Ca, cur.Va, cur.base, cur.Cbe, Vb); }
    function colourName(p) {
      var d = M.INDICATORS[cur.ind]; if (cur.ind === 'none') return '—';
      var f = (p - d.lo) / (d.hi - d.lo), names = { phenolphthalein: ['colourless', 'pale pink', 'pink'], methylorange: ['red', 'orange', 'yellow'], bromothymol: ['yellow', 'green', 'blue'] }[cur.ind];
      return f <= 0.1 ? names[0] : f >= 0.9 ? names[2] : names[1];
    }
    function draw() {
      var p = pH(), col = M.indicatorColour(cur.ind, p), lvl = 30 + Vb / 50 * 200;
      var lv = Math.min(238, lvl), dripY = 262 + ((performance.now() / 6) % 26);
      var h = '<defs><linearGradient id="ti-g" x1="0" x2="1"><stop offset="0" stop-color="#cbd5e1" stop-opacity=".6"/><stop offset=".2" stop-color="#fff" stop-opacity=".95"/><stop offset=".5" stop-color="#f8fafc" stop-opacity=".3"/><stop offset="1" stop-color="#94a3b8" stop-opacity=".6"/></linearGradient>' +
        '<linearGradient id="ti-l" x1="0" x2="1"><stop offset="0" stop-color="#93c5fd"/><stop offset=".4" stop-color="#dbeafe"/><stop offset="1" stop-color="#60a5fa"/></linearGradient><linearGradient id="ti-f" x1="0" x2="1"><stop offset="0" stop-color="' + col + '" stop-opacity=".95"/><stop offset=".35" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="' + col + '"/></linearGradient>' +
        '<linearGradient id="ti-m" x1="0" x2="1"><stop offset="0" stop-color="#475569"/><stop offset=".5" stop-color="#e2e8f0"/><stop offset="1" stop-color="#334155"/></linearGradient><filter id="ti-s"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-opacity=".25"/></filter></defs>' +
        '<rect x="20" y="4" width="6" height="320" fill="url(#ti-m)"/><rect x="8" y="318" width="70" height="8" rx="2" fill="url(#ti-m)"/><rect x="22" y="120" width="70" height="6" rx="2" fill="url(#ti-m)"/><rect x="84" y="114" width="14" height="18" rx="3" fill="#475569"/>' +
        '<g filter="url(#ti-s)"><rect x="88" y="10" width="24" height="230" rx="4" fill="url(#ti-g)" stroke="#64748b" stroke-width="1.6"/>' +
        '<rect x="90.5" y="' + lv + '" width="19" height="' + Math.max(0, 238 - lv) + '" fill="url(#ti-l)"/><path d="M90.5 ' + lv + ' q9.5 5 19 0" fill="#1d4ed8" opacity=".55"/><rect x="92" y="14" width="3" height="220" rx="1.5" fill="#fff" opacity=".7"/></g>';
      for (var i = 0; i <= 50; i += 1) h += '<line x1="88" y1="' + (30 + i * 4) + '" x2="' + (i % 10 ? (i % 5 ? 93 : 96) : 100) + '" y2="' + (30 + i * 4) + '" stroke="#334155" stroke-width="' + (i % 5 ? .5 : 1) + '"/>' + (i % 10 ? '' : '<text x="84" y="' + (34 + i * 4) + '" font-size="9" text-anchor="end" fill="#0f172a">' + i + '</text>');
      h += '<path d="M96,240 l0,14 l3,9 l2,0 l3,-9 l0,-14" fill="url(#ti-g)" stroke="#64748b"/><rect x="92" y="244" width="30" height="6" rx="3" fill="#1e293b"/><circle cx="122" cy="247" r="4" fill="#334155"/>' +
        (adding ? '<ellipse cx="100" cy="' + dripY.toFixed(1) + '" rx="2" ry="3" fill="#60a5fa"/>' : '') +
        '<rect x="40" y="322" width="120" height="6" rx="2" fill="#fff" stroke="#cbd5e1"/>' +
        '<g filter="url(#ti-s)"><path d="M58,300 l84,0 l6,14 q2,8 -8,8 l-80,0 q-10,0 -8,-8 z" fill="url(#ti-f)"/>' +
        '<path d="M86,270 l0,-6 l28,0 l0,6 l34,46 q2,8 -8,8 l-80,0 q-10,0 -8,-8 z" fill="url(#ti-g)" stroke="#64748b" stroke-width="1.6"/><path d="M70 312 q3 -10 12 -20" stroke="#fff" stroke-width="2.5" opacity=".8" fill="none"/></g>' +
        '<rect x="132" y="150" width="62" height="40" rx="6" fill="#0f172a" filter="url(#ti-s)"/><text x="163" y="168" font-size="10" fill="#94a3b8" text-anchor="middle">pH meter</text><text x="163" y="184" font-size="15" fill="#22c55e" text-anchor="middle" font-family="monospace">' + (p + (Math.random() - .5) * 0.02).toFixed(2) + '</text>' +
        '<path d="M150,190 q-10,60 -30,110" stroke="#334155" fill="none" stroke-width="1.5"/><rect x="117" y="290" width="5" height="22" rx="2" fill="#475569"/>' +
        '<text x="100" y="8" font-size="10" text-anchor="middle" font-weight="700" fill="#0f172a">' + Vb.toFixed(2) + ' cm³ added</text><text x="40" y="112" font-size="8" fill="#475569">burette</text><text x="20" y="296" font-size="8" fill="#475569">conical flask</text><text x="40" y="338" font-size="7" fill="#475569">white tile</text>';
      sv.innerHTML = h;
      var pts = readings.map(function (r) { return [r.V, r.pH]; }), prev = api.trials().filter(function (t) { return t.run !== cur.name; }), groups = {};
      prev.forEach(function (t) { (groups[t.run] = groups[t.run] || []).push([t.V, t.pH]); });
      var series = Object.keys(groups).slice(-3).map(function (k) { return { name: k, pts: groups[k].sort(function (a, b) { return a[0] - b[0]; }), color: '#cbd5e1', dots: false }; });
      if (trace.length > 1) series.push({ name: 'pH meter (not yet recorded)', pts: trace, dots: false, color: '#93c5fd' });
      series.push({ name: cur.name + ' (recorded readings)', pts: pts, dots: true, color: '#0072B2' });
      api.chart(ch, { xLabel: 'Volume of base added / cm³', yLabel: 'pH', xmin: 0, xmax: Math.max(50, Vb + 2), ymin: 0, ymax: 14, series: series });
      api.readings([['Burette', Vb.toFixed(2) + ' cm³'], ['pH', p.toFixed(2)], ['Indicator', colourName(p)], ['Acid', cur.unknown ? 'unknown conc.' : cur.Ca.toFixed(3) + ' mol/dm³'], ['Base', cur.Cb.toFixed(3) + ' mol/dm³'], ['Readings', readings.length]]);
    }
    var adding = 0; function add(v) { adding = 1; clearTimeout(add.t); add.t = setTimeout(function () { adding = 0; draw(); }, 700); (function d() { if (adding) { draw(); requestAnimationFrame(d); } })(); if (Vb + v > 50.0001) { api.status('The burette only holds 50 cm³. Press New titration to refill.'); return; } Vb = Math.round((Vb + v) * 100) / 100; trace.push([Vb, +pH().toFixed(2)]); if (!readings.length && trace.length === 2) api.status('The faint line follows the pH meter. Press Record reading to add a point to your results.'); draw(); }
    function rec() {
      var p = +(pH() + (Math.random() - .5) * 0.02).toFixed(2), row = { run: cur.name, acid: M.ACIDS[cur.acid].name.split(' (')[0], Ca: cur.unknown ? 'unknown' : cur.Ca.toFixed(3), base: M.BASES[cur.base].name.split(' (')[0], Cb: cur.Cb, V: Vb, pH: p, colour: colourName(p), how: cur.how, _Va: cur.Va, _Cbe: cur.Cbe, _unknownCa: cur.unknown ? cur.Ca : null };
      readings.push(row); api.record(row); draw();
    }
    state.unknownTitre = function () {   // the true titre of the most recent unknown titration that the student actually ran past equivalence
      var t = api.trials().filter(function (r) { return r.Ca === 'unknown' && r._unknownCa; }); if (!t.length) return null;
      var lastRun = t[t.length - 1].run, rows = t.filter(function (r) { return r.run === lastRun; }), ca = rows[0]._unknownCa, cb = rows[0].Cb;
      state.unknownCa = ca; state.lastCb = cb; var veq = ca * (rows[0]._Va || Va) / (rows[0]._Cbe || cb);   // Phase 2: the titre the student really saw
      return rows.some(function (r) { return r.V >= veq; }) ? veq : null;
    };
    api.actions([
      { id: 'rec', label: '➕ Record reading', main: true, fn: rec },
      { id: 'new', label: '↺ New titration', fn: newRun }
    ]);
    api.onChange = function (v, id) { if (id) newRun(); };
    newRun();
  }
})();
