/* Density laboratory: mass, volume by displacement, floating and sinking · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  // name, density kg/m³ (g/cm³ × 1000), volume cm³, colour
  var OBJ = { cork: ['Cork stopper', 240, 18, '#d6a56b'], pine: ['Pine wood block', 500, 40, '#e9c98a'], ice: ['Ice cube', 917, 25, '#dbeafe'], wax: ['Candle wax', 900, 30, '#fef3c7'],
    pvc: ['PVC plastic', 1380, 20, '#94a3b8'], rubber: ['Rubber bung', 1100, 16, '#475569'], al: ['Aluminium cylinder', 2700, 12, '#cbd5e1'], steel: ['Steel bolt', 7850, 6, '#64748b'], stone: ['Pebble', 2600, 14, '#a8a29e'] };
  var LIQ = { water: ['Tap water', 1000, '#bfdbfe'], salt: ['Salt water (saturated)', 1200, '#a5f3fc'], oil: ['Vegetable oil', 920, '#fde68a'], meth: ['Methylated spirit', 800, '#e9d5ff'] };
  LABS.density = {
    id: 'density', title: 'Density laboratory: mass, volume and floating',
    tags: ['Physics', 'Chemistry', 'Matter', 'MYP 1–5', 'IGCSE', 'Kenya CBE'],
    background: '<p><b>Density</b> is mass per unit volume: <b>ρ = m ÷ V</b>. Common units are g/cm³ and kg/m³ (1 g/cm³ = 1000 kg/m³). Water has a density of 1.0 g/cm³.</p>' +
      '<p>Mass is measured on a balance. The volume of an irregular object is found by <b>displacement</b>: lower it into a measuring cylinder of liquid and read how much the level rises. An object that floats has to be pushed under with a thin pin (a sinker) to measure its whole volume.</p>' +
      '<p>An object <b>floats</b> if its density is less than the liquid\'s and <b>sinks</b> if it is greater. A floating object sinks until it displaces its own weight of liquid (Archimedes\' principle), so the fraction under the surface = ρ<sub>object</sub> ÷ ρ<sub>liquid</sub>.</p>',
    objectives: ['Measure mass with a balance and volume by displacement.', 'Calculate density and use the correct units.', 'Predict and test whether objects float or sink in different liquids.', 'Use a mass–volume graph: its gradient is the density.'],
    rq: 'How can we find the density of an object, and does density decide whether it floats?',
    hypPrompt: 'Predict which objects will float in water and explain why, using the word density.',
    hypothesis: { marks: 2, points: [
      { re: [/cork|wood|wax|ice|pine/], marks: 1, ok: 'You named floating objects.', miss: 'Name the objects you think will float.' },
      { re: [/less dense|lower density|density.{0,30}(less|lower|smaller)|less than (1|water)/], marks: 1, ok: 'Linked to density.', miss: 'Say that objects less dense than water float.' }] },
    variables: { iv: 'the object (its material), and the liquid', dv: 'mass (g), volume (cm³), and whether it floats', cv: ['read the cylinder at eye level, at the bottom of the meniscus', 'dry the object between trials', 'remove air bubbles stuck to the object', 'zero (tare) the balance first'] },
    apparatus: ['Top-pan balance (±0.1 g)', '100 cm³ measuring cylinder (±1 cm³)', 'Objects: cork, pine, ice, wax, PVC, rubber, aluminium, steel, a pebble', 'Liquids: water, salt water, oil, methylated spirit', 'Thin pin (sinker) for floating objects', 'Paper towel'],
    safety: ['Methylated spirit is flammable: no flames nearby.', 'Wipe up spills at once; wet floors are slippery.', 'Lower objects gently so the glass cylinder does not crack.'],
    method: ['Choose an object and press <b>Weigh</b> to read its mass.', 'Choose a liquid. Read the starting volume in the cylinder.', 'Press <b>Lower into the cylinder</b>. If it floats, press it under with the pin to read the full volume.', 'Volume of object = final reading − starting reading. Press <b>Record</b>.', 'Repeat for every object, then try other liquids. Plot mass against volume.'],
    controls: [
      { id: 'obj', label: 'Object', type: 'select', value: 'al', options: Object.keys(OBJ).map(function (k) { return [k, OBJ[k][0]]; }) },
      { id: 'liq', label: 'Liquid in the cylinder', type: 'select', value: 'water', options: Object.keys(LIQ).map(function (k) { return [k, LIQ[k][0]]; }) }
    ],
    columns: [
      { key: 'obj', label: 'Object', num: false, group: true }, { key: 'liq', label: 'Liquid', num: false }, { key: 'm', label: 'Mass', unit: 'g', dp: 1 },
      { key: 'v0', label: 'Start reading', unit: 'cm³', dp: 0 }, { key: 'v1', label: 'Final reading', unit: 'cm³', dp: 0 }, { key: 'V', label: 'Volume', unit: 'cm³', dp: 0 },
      { key: 'rho', label: 'Density', unit: 'g/cm³', dp: 2 }, { key: 'fl', label: 'Floats?', num: false }
    ],
    graph: { x: 'V', y: 'm' },
    hints: ['Density = mass ÷ volume. Keep units: g and cm³ give g/cm³.', 'Volume by displacement = final reading − starting reading.', 'A floating object only sinks part-way; push it under to measure its whole volume.', 'On a mass–volume graph, objects of the same material lie on one straight line through the origin; the gradient is the density.'],
    analyse: [
      { id: 'al', q: 'Use your results to calculate the density of the aluminium cylinder in g/cm³.', marks: 2, lines: 2, number: { value: 2.7, tol: 0.1, unit: 'g/cm³', dp: 2, hint: 'Divide the mass by the volume you measured by displacement.' } },
      { id: 'rule', q: 'State the rule that decides whether an object floats or sinks. Use two objects as evidence.', marks: 3, lines: 3, points: [
        { re: [/less dense|lower density|density.{0,30}(less|lower|smaller) than/], marks: 1, ok: 'Floats if less dense than the liquid.', miss: 'State: an object floats if it is less dense than the liquid.' },
        { re: [/more dense|denser|higher density|density.{0,30}(more|greater|higher|bigger) than/], marks: 1, ok: 'Sinks if denser.', miss: 'Add that it sinks if it is denser than the liquid.' },
        { re: [/\d\.\d/], marks: 1, ok: 'Used values as evidence.', miss: 'Quote density values for two objects as evidence.' }] },
      { id: 'ice', q: 'Ice floats in water but sinks in methylated spirit. Explain why, using density values.', marks: 2, lines: 3, points: [
        { re: [/0\.9|917/], marks: 1, ok: 'Ice density about 0.92 g/cm³.', miss: 'Give the density of ice, about 0.92 g/cm³.' },
        { re: [/0\.8|800|meth.{0,40}less dense|spirit.{0,40}(less|lower)/], marks: 1, ok: 'Methylated spirit is less dense (0.80).', miss: 'Compare with methylated spirit, 0.80 g/cm³, which is less dense than ice.' }] }
    ],
    evaluate: [
      { id: 'err', q: 'The measuring cylinder reads to the nearest 1 cm³. Why is the density of the small steel bolt less reliable than that of the pine block? Suggest an improvement.', marks: 3, lines: 4, points: [
        { re: [/small volume|only \d|percentage (error|uncertainty)|uncertaint|1 cm/], marks: 1, ok: 'Small volume, large percentage uncertainty.', miss: 'Explain that a small volume (6 cm³) read to ±1 cm³ has a large percentage uncertainty.' },
        { re: [/narrower|smaller (measuring )?cylinder|10 cm|burette|eureka|overflow|several bolts|more bolts|many/], marks: 1, ok: 'An improvement.', miss: 'Suggest a narrower 10 cm³ cylinder, a eureka can, or measuring several bolts together.' },
        { re: [/repeat|average|mean/], marks: 1, ok: 'Repeat and average.', miss: 'Repeat the measurement and take a mean.' }] }
    ],
    model: '<ul><li>Densities (g/cm³): cork 0.24, pine 0.50, ice 0.917, wax 0.90, PVC 1.38, rubber 1.10, aluminium 2.70, steel 7.85, pebble 2.6. Liquids: water 1.00, saturated salt water 1.20, oil 0.92, methylated spirit 0.80.</li><li>Balance reads to ±0.1 g; the cylinder to the nearest 1 cm³ with a small reading error. Floating objects float with a fraction ρ<sub>obj</sub>/ρ<sub>liquid</sub> submerged until pushed under.</li></ul>',
    setup: setup
  };

  function setup(api) {
    var st = { weighed: false, inside: false, pushed: false, v0: 50, m: 0 };
    api.stage.innerHTML = '<svg viewBox="0 0 420 300" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="A balance and a measuring cylinder with an object" id="dn-sv"></svg>';
    var sv = api.stage.querySelector('#dn-sv');
    function o() { return OBJ[api.vals().obj]; } function l() { return LIQ[api.vals().liq]; }
    function floats() { return o()[1] < l()[1]; }
    function subFrac() { return st.pushed || !floats() ? 1 : o()[1] / l()[1]; }
    function level() { return st.v0 + (st.inside ? o()[2] * subFrac() : 0); }
    function draw() {
      var lv = level(), cy0 = 260, scale = 1.6, top = cy0 - lv * scale, ob = o(), sz = Math.cbrt(ob[2]) * 9;
      var h = '<rect x="20" y="230" width="120" height="14" rx="4" fill="#334155"/><rect x="30" y="244" width="100" height="26" rx="4" fill="#1e293b"/><text x="80" y="263" text-anchor="middle" font-size="13" fill="#86efac" font-family="monospace">' + (st.weighed ? st.m.toFixed(1) + ' g' : '0.0 g') + '</text>';
      if (st.weighed && !st.inside) h += '<rect x="' + (80 - sz / 2) + '" y="' + (230 - sz) + '" width="' + sz + '" height="' + sz + '" rx="3" fill="' + ob[3] + '" stroke="#334155"/>';
      h += '<path d="M240,40 L240,262 L320,262 L320,40" fill="url(#vg-glass)" stroke="#64748b" stroke-width="2.4" filter="url(#vg-shadow)"/><rect x="242" y="' + top + '" width="76" height="' + (cy0 - top) + '" fill="' + l()[2] + '" opacity=".85"/>';
      for (var v = 0; v <= 130; v += 10) { var y = cy0 - v * scale; if (y < 40) break; h += '<line x1="320" y1="' + y + '" x2="' + (v % 50 ? 328 : 334) + '" y2="' + y + '" stroke="#334155"/>' + (v % 20 === 0 ? '<text x="338" y="' + (y + 4) + '" font-size="10">' + v + '</text>' : ''); }
      if (st.inside) { var sub = subFrac(), bottom = floats() && !st.pushed ? top + sz * sub : cy0 - 4, yTop = bottom - sz; h += '<rect x="' + (280 - sz / 2) + '" y="' + yTop + '" width="' + sz + '" height="' + sz + '" rx="3" fill="' + ob[3] + '" stroke="#334155"/>'; if (st.pushed) h += '<line x1="280" y1="10" x2="280" y2="' + yTop + '" stroke="#111827" stroke-width="2"/>'; }
      h += '<text x="225" y="30" font-size="12" fill="#334155">' + l()[0] + ': reading ' + Math.round(lv) + ' cm³</text>';
      if (st.inside) h += '<text x="20" y="40" font-size="14" font-weight="700" fill="' + (floats() ? '#15803d' : '#b91c1c') + '">' + (floats() ? 'It floats' + (st.pushed ? ' (pushed under)' : '') : 'It sinks') + '</text>';
      sv.innerHTML = h;
      api.readings([['Mass', st.weighed ? st.m.toFixed(1) + ' g' : '—'], ['Start reading', st.v0 + ' cm³'], ['Reading now', Math.round(lv) + ' cm³']]);
    }
    function reset() { st.weighed = false; st.inside = false; st.pushed = false; st.v0 = 50; draw(); }
    api.actions([
      { id: 'w', label: '⚖ Weigh', main: true, fn: function () { var ob = o(); st.m = ob[1] / 1000 * ob[2] + (Math.random() - 0.5) * 0.2; st.weighed = true; draw(); api.status('Mass ' + st.m.toFixed(1) + ' g. Now lower it into the cylinder.'); } },
      { id: 'in', label: '⬇ Lower into the cylinder', fn: function () { if (!st.weighed) { api.status('Weigh the object first.'); return; } st.inside = true; draw(); api.status(floats() ? 'It floats! Push it under with the pin to measure its whole volume.' : 'It sinks to the bottom. Read the new level.'); } },
      { id: 'push', label: '📌 Push under with the pin', fn: function () { if (!st.inside) return; st.pushed = true; draw(); api.status('Fully under. Read the level.'); } },
      { id: 'rec', label: '➕ Record', fn: function () {
        if (!st.inside) { api.status('Lower the object in first.'); return; }
        if (floats() && !st.pushed) { api.status('Push it fully under before you record its volume.'); return; }
        var v1 = Math.round(level() + (Math.random() - 0.5) * 0.8), V = v1 - st.v0;
        api.record({ obj: o()[0], liq: l()[0], m: +st.m.toFixed(1), v0: st.v0, v1: v1, V: V, rho: V > 0 ? +(st.m / V).toFixed(2) : null, fl: floats() ? 'floats' : 'sinks' }); } },
      { id: 'reset', label: '↺ Empty and refill', fn: function () { reset(); api.status('Fresh liquid at 50 cm³.'); } }
    ]);
    api.onChange = function () { reset(); };
    api.onShow = draw;
    api.status('Choose an object, then press Weigh.');
    draw();
  }
})();
