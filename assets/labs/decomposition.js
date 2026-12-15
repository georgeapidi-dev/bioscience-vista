/* Decomposition laboratory: leaf litter bags and the carbon cycle · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  LABS.decomposition = {
    id: 'decomposition', title: 'Decomposition laboratory: what controls the rate of decay?',
    tags: ['Biology', 'Ecology', 'Nutrient cycles', 'ESS', 'MYP 3–5', 'IGCSE', 'IB DP', 'Kenya CBE'],
    background: '<p><b>Decomposers</b> (bacteria and fungi) and <b>detritivores</b> (earthworms, woodlice, millipedes) break down dead organic matter. They respire, releasing <b>carbon dioxide</b> back to the atmosphere, and release mineral ions such as nitrates and phosphates into the soil, so nutrients are <b>recycled</b>.</p>' +
      '<p>Decay is fastest when it is <b>warm</b> (enzymes work faster, up to an optimum), <b>moist</b> (microbes need water), with <b>oxygen</b> (aerobic respiration) and when detritivores can reach the material and break it into smaller pieces (larger <b>surface area</b>).</p>' +
      '<p>Ecologists measure decay with <b>litter bags</b>: mesh bags of dried leaves left on or in the soil. Fine mesh keeps out detritivores; coarse mesh lets them in. The bags are dried and weighed at intervals.</p>',
    objectives: ['Measure the rate of decomposition from the loss in dry mass of leaf litter.', 'Investigate the effect of temperature, moisture, oxygen and detritivores.', 'Calculate percentage mass loss and the rate per week.', 'Link decomposition to the carbon and nitrogen cycles.'],
    rq: 'How do temperature, moisture and detritivores affect the rate at which leaf litter decomposes?',
    hypPrompt: 'Predict which litter bag will lose mass fastest: fine or coarse mesh, in warm moist soil or cold dry soil. Explain.',
    hypothesis: { marks: 2, points: [
      { re: [/coarse|large mesh|big holes/], marks: 1, ok: 'Coarse mesh lets detritivores in.', miss: 'Say which mesh (coarse lets detritivores in).' },
      { re: [/warm.{0,40}moist|moist.{0,40}warm|enzymes?|microbes?|bacteria|fungi/], marks: 1, ok: 'Warm, moist conditions favour microbes.', miss: 'Explain with microbes and enzymes: warm and moist is best.' }] },
    variables: { iv: 'temperature, moisture, mesh size, oxygen', dv: 'percentage loss in dry mass after a number of weeks', cv: ['the same leaf species and starting dry mass (10.0 g)', 'dry the leaves to constant mass before weighing', 'the same soil type'] },
    apparatus: ['Nylon litter bags: fine (0.5 mm) and coarse (5 mm) mesh', 'Dried leaves, 10.0 g per bag', 'Incubators or field sites at different temperatures', 'Oven at 60 °C and a balance (±0.01 g)', 'Labels and a trowel'],
    safety: ['Wear gloves when handling soil; wash hands afterwards.', 'Check for allergies to moulds before handling decaying leaves.'],
    method: ['Choose the conditions and mesh size, and press <b>Bury bags</b>.', 'Every 2 weeks press <b>Dig up, dry and weigh</b>: the bag is dried to constant mass and weighed.', 'Record the dry mass and calculate the percentage lost.', 'Repeat for other conditions. Plot percentage mass remaining against time.'],
    controls: [
      { id: 'T', label: 'Soil temperature', type: 'range', min: 5, max: 35, step: 5, value: 20, unit: '°C' },
      { id: 'w', label: 'Soil moisture', type: 'select', value: 'moist', options: [['dry', 'Dry'], ['moist', 'Moist'], ['wet', 'Waterlogged (little oxygen)']] },
      { id: 'mesh', label: 'Mesh size', type: 'select', value: 'coarse', options: [['fine', 'Fine (microbes only)'], ['coarse', 'Coarse (detritivores can enter)']] }
    ],
    columns: [
      { key: 'cond', label: 'Conditions', num: false, group: true }, { key: 'wk', label: 'Week', dp: 0 }, { key: 'm', label: 'Dry mass', unit: 'g', dp: 2 },
      { key: 'rem', label: 'Mass remaining', unit: '%', dp: 1 }, { key: 'loss', label: 'Mass lost', unit: '%', dp: 1 }
    ],
    graph: { x: 'wk', y: 'rem', group: 'cond' },
    hints: ['% remaining = dry mass ÷ 10.0 g × 100.', 'Rate = % lost ÷ number of weeks.', 'A 10 °C rise roughly doubles microbial activity up to about 35 °C.', 'Waterlogged soil lacks oxygen, so aerobic decomposers slow down.'],
    analyse: [
      { id: 'rate', q: 'For the coarse-mesh bag at 20 °C in moist soil, calculate the mean rate of mass loss in % per week over 8 weeks.', marks: 2, lines: 2, number: { value: function (c) { var r = c.trials.filter(function (t) { return t.cond === '20 °C, moist, coarse' && t.wk === 8; })[0]; return r ? r.loss / 8 : 4.2; }, tol: 0.1, unit: '% per week', dp: 1, hint: 'Divide the % mass lost at week 8 by 8.' } },
      { id: 'mesh', q: 'Compare fine and coarse mesh bags in the same conditions. Explain the difference.', marks: 3, lines: 4, points: [
        { re: [/coarse.{0,40}(faster|more|quicker)|fine.{0,40}(slower|less)/], marks: 1, ok: 'Coarse decays faster.', miss: 'Say which decays faster.' },
        { re: [/detritivor|earthworm|woodlice|millipede/], marks: 1, ok: 'Detritivores.', miss: 'Name the detritivores that enter coarse bags.' },
        { re: [/surface area|smaller pieces|break (it )?up|fragment/], marks: 1, ok: 'Larger surface area for microbes.', miss: 'They break leaves into small pieces, increasing the surface area for microbes.' }] },
      { id: 'cycle', q: 'Explain how decomposition returns carbon and nitrogen to the environment.', marks: 3, lines: 4, points: [
        { re: [/respir/], marks: 1, ok: 'Respiration.', miss: 'Decomposers respire.' },
        { re: [/carbon dioxide|co2|co₂/], marks: 1, ok: 'CO₂ released.', miss: 'Respiration releases carbon dioxide.' },
        { re: [/ammoni|nitrate|mineral|nitrif/], marks: 1, ok: 'Nitrogen released as ammonium/nitrates.', miss: 'Proteins are broken down to ammonium, then nitrates (nitrification).' }] }
    ],
    evaluate: [
      { id: 'ev', q: 'Suggest two sources of error in a field litter-bag experiment and how to reduce them.', marks: 2, lines: 4, points: [
        { re: [/soil (stuck|attached)|roots? grow|clean|brush|wash/], marks: 1, ok: 'Soil and roots in the bag.', miss: 'Soil or roots can get into the bags: clean them before drying.' },
        { re: [/replicat|several bags|repeat|mean|average|constant mass|dry/], marks: 1, ok: 'Replicates or drying to constant mass.', miss: 'Use several replicate bags and dry to constant mass.' }] }
    ],
    model: '<ul><li>Decay follows m = 10 e<sup>−kt</sup>. k (per week) = 0.03 × 2<sup>(T−20)/10</sup> × moisture factor (dry 0.3, moist 1, waterlogged 0.45) × mesh factor (fine 1, coarse 1.8). Above 35 °C activity is not modelled.</li><li>Each weighing has ±2 % natural variation between bags.</li></ul>',
    setup: setup
  };
  function setup(api) {
    var wk = 0, buried = false;
    api.stage.innerHTML = '<svg viewBox="0 0 420 260" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="Litter bags of leaves in the soil" id="dc-sv"></svg>';
    var sv = api.stage.querySelector('#dc-sv');
    function k() { var v = api.vals(); return 0.03 * Math.pow(2, (v.T - 20) / 10) * ({ dry: 0.3, moist: 1, wet: 0.45 })[v.w] * (v.mesh === 'coarse' ? 1.8 : 1); }
    function mass() { return 10 * Math.exp(-k() * wk); }
    function draw() {
      var v = api.vals(), m = mass(), soil = v.w === 'dry' ? '#d6b98c' : v.w === 'moist' ? '#8b5e34' : '#5b3a1e';
      var h = '<rect x="0" y="80" width="420" height="180" fill="' + soil + '"/>' + (v.w === 'wet' ? '<rect x="0" y="80" width="420" height="14" fill="#60a5fa" opacity=".6"/>' : '') + '<rect x="0" y="0" width="420" height="80" fill="#e0f2fe"/>';
      h += '<rect x="110" y="120" width="200" height="90" rx="8" fill="none" stroke="#e5e7eb" stroke-width="3" stroke-dasharray="' + (v.mesh === 'fine' ? '2 2' : '8 6') + '"/>';
      var n = Math.round(m * 3); for (var i = 0; i < n; i++) h += '<ellipse cx="' + (130 + (i * 37) % 160) + '" cy="' + (140 + (i * 23) % 55) + '" rx="' + (12 * Math.max(0.4, m / 10)) + '" ry="6" fill="#65a30d" transform="rotate(' + (i * 40) + ' ' + (130 + (i * 37) % 160) + ' ' + (140 + (i * 23) % 55) + ')"/>';
      if (v.mesh === 'coarse' && buried) h += '<path d="M60 200 q15 -10 30 0 q15 10 30 0" stroke="#f472b6" stroke-width="6" fill="none"/><path d="M320 180 q12 -8 24 0 q12 8 24 0" stroke="#f472b6" stroke-width="6" fill="none"/>';
      h += '<text x="12" y="30" font-size="15" font-weight="700" fill="#0f172a">Week ' + wk + ' · ' + v.T + ' °C · ' + v.w + ' · ' + v.mesh + ' mesh</text><text x="12" y="54" font-size="13" fill="#334155">' + (buried ? 'Dry mass now about ' + m.toFixed(2) + ' g' : 'Bags not buried yet') + '</text>';
      sv.innerHTML = h;
      api.readings([['Week', wk], ['Expected mass', buried ? m.toFixed(2) + ' g' : '10.00 g'], ['Decay constant', k().toFixed(3) + ' /week']]);
    }
    api.actions([
      { id: 'b', label: '🪴 Bury bags', main: true, fn: function () { wk = 0; buried = true; draw(); api.status('Bags buried with 10.00 g of dry leaves. Dig one up every 2 weeks.'); } },
      { id: 'd', label: '⛏ Dig up, dry and weigh (+2 weeks)', fn: function () { if (!buried) { api.status('Bury the bags first.'); return; } wk += 2; draw();
        var v = api.vals(), m = mass() * (1 + (Math.random() - 0.5) * 0.04);
        api.record({ cond: v.T + ' °C, ' + v.w + ', ' + v.mesh, wk: wk, m: +m.toFixed(2), rem: +(m * 10).toFixed(1), loss: +(100 - m * 10).toFixed(1) }); if (wk >= 16) api.status('16 weeks done. Change the conditions and bury new bags.'); } }
    ]);
    api.onChange = function () { buried = false; wk = 0; draw(); };
    api.onShow = draw; api.status('Set the conditions and bury the bags.'); draw();
  }
})();
