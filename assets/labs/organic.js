/* Organic chemistry laboratory: homologous series and tests for functional groups · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  // name, series, carbons, formula, boiling point (°C)
  var C = [
    ['Methane', 'Alkanes', 1, 'CH₄', -162], ['Ethane', 'Alkanes', 2, 'C₂H₆', -89], ['Propane', 'Alkanes', 3, 'C₃H₈', -42], ['Butane', 'Alkanes', 4, 'C₄H₁₀', -1], ['Pentane', 'Alkanes', 5, 'C₅H₁₂', 36], ['Hexane', 'Alkanes', 6, 'C₆H₁₄', 69], ['Heptane', 'Alkanes', 7, 'C₇H₁₆', 98], ['Octane', 'Alkanes', 8, 'C₈H₁₈', 126],
    ['Ethene', 'Alkenes', 2, 'C₂H₄', -104], ['Propene', 'Alkenes', 3, 'C₃H₆', -48], ['But-1-ene', 'Alkenes', 4, 'C₄H₈', -6], ['Pent-1-ene', 'Alkenes', 5, 'C₅H₁₀', 30], ['Hex-1-ene', 'Alkenes', 6, 'C₆H₁₂', 63],
    ['Methanol', 'Alcohols', 1, 'CH₃OH', 65], ['Ethanol', 'Alcohols', 2, 'C₂H₅OH', 78], ['Propan-1-ol', 'Alcohols', 3, 'C₃H₇OH', 97], ['Butan-1-ol', 'Alcohols', 4, 'C₄H₉OH', 117], ['Pentan-1-ol', 'Alcohols', 5, 'C₅H₁₁OH', 138],
    ['Methanoic acid', 'Carboxylic acids', 1, 'HCOOH', 101], ['Ethanoic acid', 'Carboxylic acids', 2, 'CH₃COOH', 118], ['Propanoic acid', 'Carboxylic acids', 3, 'C₂H₅COOH', 141],
    ['Ethyl ethanoate', 'Esters', 4, 'CH₃COOC₂H₅', 77]
  ];
  var TEST = {
    br: ['Shake with bromine water (orange)', function (s, n) { return s === 'Alkenes' ? 'Orange → colourless: decolourised quickly. A C=C double bond adds bromine.' : 'Stays orange (no reaction in the dark).'; }],
    burn: ['Burn a small sample on a watch glass', function (s, n) { return n <= 1 ? 'Clean blue flame, no soot.' : s === 'Alkenes' ? 'Yellow, very smoky (sooty) flame.' : n <= 3 ? 'Clean flame, mostly blue.' : 'Yellow flame, some soot: longer chains burn less completely.'; }],
    carb: ['Add sodium carbonate solution', function (s) { return s === 'Carboxylic acids' ? 'Fizzes: carbon dioxide gas (turns limewater milky). It is an acid.' : 'No fizzing.'; }],
    dich: ['Warm with acidified potassium dichromate (orange)', function (s) { return s === 'Alcohols' ? 'Orange → green: the alcohol is oxidised (to an aldehyde, then a carboxylic acid).' : 'Stays orange.'; }],
    ind: ['Add universal indicator', function (s) { return s === 'Carboxylic acids' ? 'Orange: pH about 3–4 (a weak acid).' : 'Green: neutral, pH 7 (alkanes and alkenes do not mix with water).'; }],
    smell: ['Waft carefully to smell', function (s) { return s === 'Esters' ? 'Sweet, fruity smell (like pear drops).' : s === 'Carboxylic acids' ? 'Sharp, vinegar smell.' : s === 'Alcohols' ? 'A sharp "spirit" smell.' : 'Petrol-like or no smell (gases).'; }]
  };
  LABS.organic = {
    id: 'organic', title: 'Organic chemistry laboratory: homologous series and functional groups',
    tags: ['Chemistry', 'Organic chemistry', 'MYP 4–5', 'IGCSE', 'IB DP', 'A Level', 'Kenya CBE'],
    background: '<p>Organic compounds are based on chains of carbon atoms. A <b>homologous series</b> is a family with the same <b>functional group</b>, the same general formula and similar chemical properties; each member has one more CH₂ than the one before.</p>' +
      '<ul><li><b>Alkanes</b> CₙH₂ₙ₊₂: saturated, only C–C single bonds. <b>Alkenes</b> CₙH₂ₙ: unsaturated, a C=C double bond, which decolourises bromine water.</li><li><b>Alcohols</b> (–OH) are oxidised by acidified dichromate. <b>Carboxylic acids</b> (–COOH) are weak acids and fizz with carbonates. <b>Esters</b> (–COO–) smell fruity.</li></ul>' +
      '<p>Physical properties change gradually along a series: longer molecules have stronger <b>intermolecular forces</b> (London forces), so the <b>boiling point rises</b>. Alcohols and acids also form hydrogen bonds, so they boil higher than alkanes of similar size.</p>',
    objectives: ['Use chemical tests to identify alkenes, alcohols, carboxylic acids and esters.', 'Measure boiling points and plot them against the number of carbon atoms.', 'Explain the trend using intermolecular forces.', 'Compare series of similar size and explain why alcohols boil higher.'],
    rq: 'How does the boiling point change along a homologous series, and which tests identify each functional group?',
    hypPrompt: 'Predict how the boiling point changes from methane to octane, and why. Which test tells an alkene from an alkane?',
    hypothesis: { marks: 3, points: [
      { re: [/increas|rise|higher|goes up/], marks: 1, ok: 'Boiling point rises.', miss: 'Predict the trend in boiling point.' },
      { re: [/intermolecular|london|van der waals|forces between|attraction/], marks: 1, ok: 'Stronger intermolecular forces.', miss: 'Give the reason: forces between molecules.' },
      { re: [/bromine/], marks: 1, ok: 'Bromine water.', miss: 'Name the test for an alkene.' }] },
    variables: { iv: 'number of carbon atoms in the molecule (and the homologous series)', dv: 'boiling point (°C); the result of each test', cv: ['straight-chain molecules only', 'the same pressure (1 atm)', 'the same volumes of test reagents'] },
    apparatus: ['Samples (gases are supplied in sealed syringes)', 'Boiling-point apparatus: oil bath, thermometer, capillary tube', 'Bromine water, acidified potassium dichromate, sodium carbonate solution, universal indicator, limewater', 'Test tubes, dropping pipettes, water bath', 'Watch glass and splint (teacher demonstration for burning)'],
    safety: ['Organic liquids are flammable: no flames near them; heat with a water bath.', 'Bromine water and dichromate are harmful and toxic: wear gloves and goggles, use a fume cupboard.', 'Waft to smell; never sniff directly. Burning tests are a teacher demonstration in a fume cupboard.'],
    method: ['Choose a compound. Press <b>Measure boiling point</b>.', 'Choose a test and press <b>Do the test</b>; note what you see.', 'Press <b>Record</b> to save the compound, its boiling point and the last observation.', 'Do this for every alkane, then for the alkenes, alcohols and acids.', 'Plot boiling point against the number of carbon atoms, one line per series.'],
    controls: [
      { id: 'c', label: 'Compound', type: 'select', value: '4', options: C.map(function (x, i) { return [String(i), x[0] + ' (' + x[3] + ')']; }) },
      { id: 't', label: 'Test', type: 'select', value: 'br', options: Object.keys(TEST).map(function (k) { return [k, TEST[k][0]]; }) }
    ],
    columns: [
      { key: 'ser', label: 'Series', num: false, group: true }, { key: 'name', label: 'Compound', num: false }, { key: 'n', label: 'Carbon atoms', unit: '', dp: 0 },
      { key: 'bp', label: 'Boiling point', unit: '°C', dp: 0 }, { key: 'obs', label: 'Test and observation', num: false }
    ],
    graph: { x: 'n', y: 'bp', group: 'ser' },
    hints: ['Alkenes decolourise bromine water; alkanes do not.', 'Carbonate + acid → fizzing (CO₂). Dichromate orange → green means an alcohol (primary or secondary).', 'Each extra CH₂ adds more electrons and surface area: stronger London forces.', 'Alcohols have hydrogen bonds between molecules as well.'],
    analyse: [
      { id: 'trend', q: 'Describe and explain the trend in boiling point of the alkanes. Use data.', marks: 3, lines: 4, points: [
        { re: [/increas|rise|higher/], marks: 1, ok: 'Increases.', miss: 'Describe the trend.' },
        { re: [/-?\d{2,3}\s*°?c?.*\d/], marks: 1, ok: 'Data quoted.', miss: 'Quote two boiling points.' },
        { re: [/(stronger|more|larger).{0,30}(intermolecular|london|van der waals|forces)|surface area|more electrons/], marks: 1, ok: 'Stronger intermolecular forces.', miss: 'Explain: longer molecules have stronger intermolecular (London) forces, which need more energy to overcome.' }] },
      { id: 'compare', q: 'Ethanol (Mr 46) boils at 78 °C, but propane (Mr 44) boils at −42 °C. Explain.', marks: 2, lines: 3, points: [
        { re: [/hydrogen bond/], marks: 1, ok: 'Hydrogen bonding.', miss: 'Name the extra force in ethanol.' },
        { re: [/o.?h|hydroxyl|between (the )?molecules|stronger|more energy/], marks: 1, ok: 'Stronger forces between molecules need more energy.', miss: 'Link it to the –OH group and the energy needed to separate the molecules.' }] },
      { id: 'id', q: 'Liquid X does not change bromine water, turns dichromate green and does not fizz with sodium carbonate. What type of compound is X?', marks: 1, lines: 1, points: [{ re: [/alcohol/], marks: 1, ok: 'An alcohol.', miss: 'Which group is oxidised by dichromate?' }] }
    ],
    evaluate: [
      { id: 'soot', q: 'Why do alkenes and longer alkanes burn with a smokier flame? Why is this a problem?', marks: 2, lines: 3, points: [
        { re: [/incomplete|not enough oxygen|higher (proportion|percentage) of carbon|carbon (soot|particles)/], marks: 1, ok: 'Incomplete combustion.', miss: 'Explain: incomplete combustion (a higher proportion of carbon).' },
        { re: [/carbon monoxide|soot|particulate|toxic|lung|pollut|less energy/], marks: 1, ok: 'A problem identified.', miss: 'Give a problem: carbon monoxide, soot (particulates) or less energy released.' }] },
      { id: 'lim', q: 'Give one limitation of identifying a compound by its boiling point alone.', marks: 1, lines: 2, points: [
        { re: [/same|similar|two compounds|isomer|impur|pressure|close/], marks: 1, ok: 'A valid limitation.', miss: 'For example: different compounds can have similar boiling points, and impurities or pressure change it.' }] }
    ],
    model: '<ul><li>Boiling points are data-book values at 1 atm (± a 1 °C reading error). Test results are the standard observations for each functional group.</li><li>Tertiary alcohols, which are not oxidised by dichromate, and branched isomers are not included.</li></ul>',
    setup: setup
  };

  function setup(api) {
    var bp = null, obs = '';
    api.stage.innerHTML = '<svg viewBox="0 0 420 250" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="Structure of the chosen molecule and a test tube showing the test result" id="or-sv"></svg>';
    var sv = api.stage.querySelector('#or-sv');
    function mol(x) {   // a simple displayed formula of the carbon chain
      var n = x[2], s = x[1], h = '', X = 30, Y = 70, w = Math.min(36, 230 / Math.max(n, 1));
      for (var i = 0; i < n; i++) { var cx = X + i * w; h += '<text x="' + cx + '" y="' + Y + '" font-size="14" font-weight="700">C</text>';
        if (i) h += (s === 'Alkenes' && i === 1 ? '<line x1="' + (cx - w + 12) + '" y1="' + (Y - 8) + '" x2="' + (cx - 2) + '" y2="' + (Y - 8) + '" stroke="#111"/><line x1="' + (cx - w + 12) + '" y1="' + (Y - 3) + '" x2="' + (cx - 2) + '" y2="' + (Y - 3) + '" stroke="#111"/>' : '<line x1="' + (cx - w + 12) + '" y1="' + (Y - 5) + '" x2="' + (cx - 2) + '" y2="' + (Y - 5) + '" stroke="#111"/>'); }
      var end = X + (n - 1) * w + 12, grp = { Alcohols: '–O–H', 'Carboxylic acids': '–COOH', Esters: '(–COO–)' }[s];
      if (grp) h += '<text x="' + end + '" y="' + Y + '" font-size="14" font-weight="700" fill="#dc2626">' + grp + '</text>';
      return h + '<text x="30" y="30" font-size="15" font-weight="800">' + x[0] + ' · ' + x[3] + '</text><text x="30" y="100" font-size="11" fill="#475569">' + s + (s === 'Alkenes' ? ' · C=C double bond' : s === 'Alkanes' ? ' · single bonds only (saturated)' : ' · functional group in red') + ' · hydrogens not shown</text>';
    }
    function tube(col) { return '<path d="M332,160 v50 a16,16 0 0 0 32,0 v-50 z" fill="' + col + '"/><path d="M330,120 v90 a18,18 0 0 0 36,0 v-90" fill="url(#vg-glass)" stroke="#64748b" stroke-width="1.8" filter="url(#vg-shadow)"/><rect x="335" y="126" width="3" height="80" rx="1.5" fill="#fff" opacity=".6"/>'; }
    function draw() {
      var x = C[+api.vals().c], t = api.vals().t, col = '#e2e8f0';
      if (obs) { col = /colourless/.test(obs) ? '#f1f5f9' : /green/.test(obs) && t === 'dich' ? '#22c55e' : t === 'br' || t === 'dich' ? '#f97316' : t === 'ind' ? (/Orange/.test(obs) ? '#fb923c' : '#4ade80') : '#e0f2fe'; }
      sv.innerHTML = mol(x) + tube(col) + (obs && /Fizz/.test(obs) ? '<circle cx="342" cy="185" r="3" fill="#fff"/><circle cx="352" cy="170" r="2.5" fill="#fff"/><circle cx="347" cy="200" r="2" fill="#fff"/>' : '') +
        '<text x="30" y="140" font-size="12" font-weight="700">Boiling point: ' + (bp == null ? 'not measured yet' : bp + ' °C') + '</text>' +
        '<foreignObject x="26" y="150" width="290" height="90"><div xmlns="http://www.w3.org/1999/xhtml" style="font:13px system-ui;color:#1e293b">' + (obs ? '<b>Observation:</b> ' + obs : 'Choose a test and press Do the test.') + '</div></foreignObject>';
    }
    api.actions([
      { id: 'bp', label: '🌡 Measure boiling point', fn: function () { var x = C[+api.vals().c]; bp = Math.round(x[4] + (Math.random() - 0.5) * 2); draw(); api.readings([['Compound', x[0]], ['Boiling point', bp + ' °C'], ['Carbon atoms', x[2]]]); } },
      { id: 'test', label: '🧪 Do the test', main: true, fn: function () { var x = C[+api.vals().c], t = api.vals().t; obs = TEST[t][1](x[1], x[2]); draw(); api.status(TEST[t][0] + ': ' + obs); } },
      { id: 'rec', label: '➕ Record', fn: function () { var x = C[+api.vals().c]; if (bp == null) { api.status('Measure the boiling point first.'); return; } api.record({ ser: x[1], name: x[0], n: x[2], bp: bp, obs: obs ? TEST[api.vals().t][0].split(' (')[0] + ': ' + obs : '' }); } }
    ]);
    api.onChange = function (v, id) { if (id === 'c') { bp = null; obs = ''; } if (id === 't') obs = ''; draw(); };
    api.onShow = draw;
    api.status('Choose a compound, measure its boiling point and test it.');
    draw();
  }
})();
