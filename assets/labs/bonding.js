/* Structure and bonding laboratory: properties of substances · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  // name, melting point °C, soluble in water?, conducts solid, conducts molten (or n/a), conducts in solution (or null), structure, colour
  var SUB = {
    nacl: ['Sodium chloride (salt)', 801, true, false, true, true, 'giant ionic', '#f8fafc'],
    cuso4: ['Copper(II) sulfate', 110, true, false, null, true, 'giant ionic (decomposes on heating)', '#60a5fa'],
    sugar: ['Sucrose (sugar)', 186, true, false, false, false, 'simple molecular', '#fefce8'],
    wax: ['Paraffin wax', 55, false, false, false, null, 'simple molecular', '#fef3c7'],
    iodine: ['Iodine', 114, false, false, false, null, 'simple molecular', '#4c1d95'],
    sand: ['Silicon dioxide (sand)', 1710, false, false, null, null, 'giant covalent', '#e7d7b1'],
    graphite: ['Graphite', 3650, false, true, null, null, 'giant covalent (layers, delocalised electrons)', '#374151'],
    copper: ['Copper', 1085, false, true, true, null, 'giant metallic', '#d97706']
  };
  LABS.bonding = {
    id: 'bonding', title: 'Structure and bonding laboratory: identifying substances from their properties',
    tags: ['Chemistry', 'Bonding', 'MYP 3–5', 'IGCSE', 'IB DP', 'A Level', 'Kenya CBE'],
    background: '<p>The properties of a substance depend on its <b>structure</b> and <b>bonding</b>:</p><ul>' +
      '<li><b>Giant ionic</b> (e.g. NaCl): strong electrostatic attraction between oppositely charged ions in a lattice. High melting point; often soluble in water; conducts only when molten or dissolved, because the ions can then move.</li>' +
      '<li><b>Simple molecular</b> (e.g. sugar, wax, iodine): strong covalent bonds inside molecules but weak forces between molecules. Low melting point; never conducts (no charged particles that move).</li>' +
      '<li><b>Giant covalent</b> (e.g. sand, diamond, graphite): every atom joined by covalent bonds. Very high melting point; insoluble; does not conduct, except graphite (delocalised electrons between its layers).</li>' +
      '<li><b>Giant metallic</b> (e.g. copper): positive ions in a sea of delocalised electrons. High melting point; conducts when solid and molten; insoluble.</li></ul>',
    objectives: ['Test the melting point, solubility and electrical conductivity of substances.', 'Use the results to classify each substance as ionic, simple molecular, giant covalent or metallic.', 'Explain each property in terms of particles and forces.', 'Explain why ionic compounds conduct only when molten or dissolved.'],
    rq: 'Can we work out the type of structure and bonding in a substance from its physical properties?',
    hypPrompt: 'Predict which substances will conduct electricity when solid, and which only when dissolved. Give a reason.',
    hypothesis: { marks: 2, points: [
      { re: [/copper|graphite|metal/], marks: 1, ok: 'Copper and graphite conduct as solids.', miss: 'Name what conducts when solid (copper, graphite).' },
      { re: [/salt|sodium chloride|ionic|copper sulfate/], marks: 1, ok: 'Ionic substances conduct when dissolved.', miss: 'Name what conducts only when dissolved (ionic, e.g. salt).' }] },
    variables: { iv: 'the substance', dv: 'melting point (°C), solubility in water, conductivity (solid, molten, solution)', cv: ['the same mass of solid', 'the same volume of distilled water', 'the same voltage for the conductivity test', 'clean electrodes between tests'] },
    apparatus: ['Samples: salt, copper(II) sulfate, sugar, wax, iodine, sand, graphite, copper', 'Melting point apparatus / heated block with thermometer', 'Test tubes, distilled water', '6 V conductivity tester with a bulb and ammeter', 'Graphite electrodes'],
    safety: ['Iodine: harmful; use in a fume cupboard, do not heat in the open lab.', 'Copper(II) sulfate is harmful if swallowed and an irritant: wear gloves and eye protection.', 'Molten salt is at 801 °C: this test is shown here as a demonstration only.'],
    method: ['Choose a substance.', 'Press <b>Melting point</b>, <b>Dissolve in water</b> and <b>Test conductivity</b> (solid, then molten or dissolved when possible).', 'Press <b>Record</b> to save the results for that substance.', 'Repeat for all eight substances, then classify each one.'],
    controls: [{ id: 's', label: 'Substance', type: 'select', value: 'nacl', options: Object.keys(SUB).map(function (k) { return [k, SUB[k][0]]; }) }],
    columns: [
      { key: 's', label: 'Substance', num: false }, { key: 'mp', label: 'Melting point', unit: '°C', dp: 0 }, { key: 'sol', label: 'Soluble in water?', num: false },
      { key: 'cs', label: 'Conducts (solid)?', num: false }, { key: 'cm', label: 'Conducts (molten)?', num: false }, { key: 'caq', label: 'Conducts (solution)?', num: false }
    ],
    graph: { x: 'mp', y: 'mp' },
    hints: ['Low melting point (below about 300 °C) and never conducts: simple molecular.', 'High melting point, conducts only molten or dissolved: ionic.', 'Very high melting point, insoluble, no conduction: giant covalent (graphite is the exception that conducts).', 'Conducts as a solid and molten: metallic.'],
    analyse: [
      { id: 'cls', q: 'Classify every substance you tested, giving the evidence for each.', marks: 4, lines: 6, points: [
        { re: [/(salt|sodium chloride|nacl).{0,60}ionic|ionic.{0,60}(salt|sodium chloride)/], marks: 1, ok: 'Salt: ionic.', miss: 'Classify sodium chloride (ionic).' },
        { re: [/(sugar|sucrose|wax|iodine).{0,60}(simple )?molecul|molecul.{0,60}(sugar|wax|iodine)/], marks: 1, ok: 'Simple molecular substances.', miss: 'Classify sugar, wax and iodine (simple molecular).' },
        { re: [/(sand|silicon dioxide|graphite).{0,60}(giant )?covalent|covalent.{0,60}(sand|graphite)/], marks: 1, ok: 'Giant covalent.', miss: 'Classify sand and graphite (giant covalent).' },
        { re: [/copper.{0,40}metal/], marks: 1, ok: 'Copper: metallic.', miss: 'Classify copper (metallic).' }] },
      { id: 'ion', q: 'Explain why sodium chloride does not conduct when solid but does when dissolved in water.', marks: 3, lines: 4, points: [
        { re: [/ions/], marks: 1, ok: 'Mentions ions.', miss: 'Mention ions (not electrons) as the charge carriers.' },
        { re: [/fixed|cannot move|held in (place|a lattice)|not free/], marks: 1, ok: 'Ions fixed in a lattice when solid.', miss: 'Say the ions are fixed in the lattice in the solid.' },
        { re: [/free to move|can move|move freely|mobile/], marks: 1, ok: 'Ions free to move in solution.', miss: 'Say the ions are free to move when dissolved.' }] },
      { id: 'wax', q: 'Wax melts at 55 °C but sand at 1710 °C. Explain the difference in terms of the forces that are overcome.', marks: 3, lines: 4, points: [
        { re: [/weak.{0,40}(between|intermolecular)|intermolecular.{0,30}weak/], marks: 1, ok: 'Weak intermolecular forces in wax.', miss: 'Wax: only weak forces between molecules are overcome.' },
        { re: [/covalent bonds?.{0,40}(break|overcome|strong)|strong covalent/], marks: 1, ok: 'Strong covalent bonds in sand.', miss: 'Sand: many strong covalent bonds must be broken.' },
        { re: [/lot of energy|more energy|much energy|energy/], marks: 1, ok: 'Energy linked.', miss: 'Link to the energy needed.' }] }
    ],
    evaluate: [
      { id: 'cu', q: 'Copper(II) sulfate is ionic but its result for the molten test is missing. Suggest why, and how you could still show that it is ionic.', marks: 2, lines: 3, points: [
        { re: [/decompos|breaks down|loses water|dehydrat/], marks: 1, ok: 'It decomposes before melting.', miss: 'It decomposes (loses water, then breaks down) instead of melting.' },
        { re: [/solution|dissolv|aqueous|electroly/], marks: 1, ok: 'Test its solution.', miss: 'Test the solution: it conducts and is electrolysed.' }] }
    ],
    model: '<ul><li>Melting points: NaCl 801, CuSO₄ decomposes from about 110 (loses water), sucrose 186 (decomposes/caramelises), wax about 55, iodine 114 (sublimes), SiO₂ 1710, graphite about 3650 (sublimes), copper 1085 °C.</li><li>The heated block reaches 350 °C; higher melting points are given from data. Conductivity tested at 6 V.</li></ul>',
    setup: setup
  };

  function setup(api) {
    var R = {};
    api.stage.innerHTML = '<svg viewBox="0 0 420 260" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="Tests on a substance: melting, dissolving and a conductivity circuit with a bulb" id="bd-sv"></svg>';
    var sv = api.stage.querySelector('#bd-sv');
    function S() { return SUB[api.vals().s]; }
    function yn(x) { return x === true ? 'yes' : x === false ? 'no' : '—'; }
    function draw(test) {
      var s = S(), r = R[api.vals().s] || {}, bulb = test === 'cond' ? r.lit : false;
      var h = '<text x="12" y="22" font-size="14" font-weight="700" fill="#111827">' + s[0] + '</text>';
      h += '<rect x="20" y="60" width="60" height="70" rx="6" fill="url(#vg-glass)" stroke="#64748b" stroke-width="1.6" filter="url(#vg-shadow)"/><rect x="34" y="96" width="32" height="26" fill="' + s[7] + '" stroke="#475569"/><text x="50" y="150" font-size="10" text-anchor="middle">sample</text>';
      h += '<path d="M130 60 L130 130 Q130 140 140 140 L160 140 Q170 140 170 130 L170 60" fill="' + (r.sol === 'yes' ? '#bfdbfe' : '#fff') + '" stroke="#334155"/><text x="150" y="160" font-size="10" text-anchor="middle">water</text>' + (r.sol === 'no' ? '<rect x="140" y="122" width="20" height="14" fill="' + s[7] + '"/>' : '');
      h += '<rect x="220" y="80" width="170" height="90" rx="8" fill="none" stroke="url(#vg-copper)" stroke-width="3.5"/><circle cx="305" cy="80" r="14" fill="' + (bulb ? '#fde047' : '#e5e7eb') + '" stroke="#334155" filter="' + (bulb ? 'url(#vg-glow)' : 'url(#vg-shadow)') + '"/>' + (bulb ? '<circle cx="305" cy="80" r="26" fill="#fde047" opacity=".35"/>' : '');
      h += '<rect x="245" y="160" width="6" height="40" fill="#111827"/><rect x="359" y="160" width="6" height="40" fill="#111827"/><rect x="240" y="196" width="130" height="30" rx="4" fill="' + s[7] + '" stroke="#475569" opacity=".85"/><text x="305" y="246" font-size="10" text-anchor="middle">conductivity tester (6 V)</text>';
      h += '<text x="12" y="200" font-size="12" fill="#334155">m.p.: ' + (r.mp != null ? r.mp + ' °C' : '—') + '</text><text x="12" y="218" font-size="12" fill="#334155">soluble: ' + (r.sol || '—') + '</text>';
      sv.innerHTML = h;
      api.readings([['Melting point', r.mp != null ? r.mp + ' °C' : '—'], ['Soluble?', r.sol || '—'], ['Conducts (solid)', r.cs || '—'], ['Molten', r.cm || '—'], ['Solution', r.caq || '—']]);
    }
    function rec() { return R[api.vals().s] = R[api.vals().s] || {}; }
    api.actions([
      { id: 'mp', label: '🌡 Melting point', main: true, fn: function () { var s = S(), r = rec(); r.mp = s[1] + Math.round((Math.random() - 0.5) * 4); draw(); api.status(s[1] > 350 ? 'Above the range of the heated block (350 °C): value from a data book.' : api.vals().s === 'cuso4' ? 'It turns white and decomposes instead of melting (about 110 °C upwards).' : 'It melted at about ' + r.mp + ' °C.'); } },
      { id: 'dis', label: '💧 Dissolve in water', fn: function () { var s = S(), r = rec(); r.sol = s[2] ? 'yes' : 'no'; draw(); api.status(s[2] ? 'It dissolves.' : 'It does not dissolve.'); } },
      { id: 'cs', label: '⚡ Conductivity: solid', fn: function () { var s = S(), r = rec(); r.cs = yn(s[3]); r.lit = s[3]; draw('cond'); api.status(s[3] ? 'The bulb lights.' : 'The bulb stays off.'); } },
      { id: 'cm', label: '⚡ Conductivity: molten', fn: function () { var s = S(), r = rec(); if (s[4] === null) { r.cm = '—'; api.status(s[1] > 1000 ? 'Too high a melting point to test molten in the lab.' : 'It decomposes, so it cannot be tested molten.'); draw(); return; } r.cm = yn(s[4]); r.lit = s[4]; draw('cond'); api.status(s[4] ? 'The bulb lights.' : 'The bulb stays off.'); } },
      { id: 'caq', label: '⚡ Conductivity: solution', fn: function () { var s = S(), r = rec(); if (s[5] === null) { r.caq = 'insoluble'; api.status('It does not dissolve, so there is no solution to test.'); draw(); return; } r.caq = yn(s[5]); r.lit = s[5]; draw('cond'); api.status(s[5] ? 'The bulb lights; bubbles form at the electrodes.' : 'The bulb stays off.'); } },
      { id: 'rec', label: '➕ Record', fn: function () { var s = S(), r = rec(); if (r.mp == null || !r.sol || !r.cs) { api.status('Do the melting, dissolving and solid conductivity tests first.'); return; }
        api.record({ s: s[0], mp: r.mp, sol: r.sol, cs: r.cs, cm: r.cm || '—', caq: r.caq || '—' }); } }
    ]);
    api.onChange = function () { draw(); };
    api.onShow = draw;
    api.status('Choose a substance and run the tests.');
    draw();
  }
})();
