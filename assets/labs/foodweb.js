/* Ecosystem laboratory: energy flow, food chains and pyramids · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  var CHAINS = {
    savanna: ['Savanna (Maasai Mara)', ['Grass', 'Zebra', 'Lion'], ['producer', 'primary consumer', 'secondary consumer']],
    lake: ['Lake (Lake Victoria)', ['Phytoplankton', 'Zooplankton', 'Small fish (omena)', 'Nile perch'], ['producer', 'primary consumer', 'secondary consumer', 'tertiary consumer']],
    forest: ['Forest', ['Oak leaves', 'Caterpillars', 'Blue tits', 'Sparrowhawk'], ['producer', 'primary consumer', 'secondary consumer', 'tertiary consumer']]
  };
  LABS.foodweb = {
    id: 'foodweb', title: 'Ecosystem laboratory: energy flow through food chains',
    tags: ['Biology', 'Ecology', 'ESS', 'MYP 1–5', 'IGCSE', 'IB DP', 'A Level', 'Kenya CBE'],
    background: '<p>Energy enters most ecosystems as sunlight. <b>Producers</b> capture a small fraction of it by photosynthesis; the energy in their biomass is <b>gross primary production</b> minus their own respiration (= <b>net primary production</b>).</p>' +
      '<p>At each step along a food chain much energy is lost: respiration (released as heat), parts not eaten (roots, bones), and material not absorbed (faeces). Typically only about <b>10 %</b> (often 5–20 %) passes to the next trophic level. This is why food chains are short and why <b>pyramids of energy</b> are always pyramid-shaped.</p>' +
      '<p>Efficiency of transfer = energy in the next level ÷ energy in this level × 100 %.</p>',
    objectives: ['Calculate the energy at each trophic level and the efficiency of transfer.', 'Draw a pyramid of energy to scale.', 'Explain where energy is lost between trophic levels.', 'Explain why food chains rarely have more than four or five levels.'],
    rq: 'How much of the energy captured by producers reaches the top predator, and why?',
    hypPrompt: 'If grass on a patch of savanna stores 100 000 kJ, predict roughly how much energy reaches the lions. Explain.',
    hypothesis: { marks: 2, points: [
      { re: [/1 ?000|1,000|about 1 ?%|one per ?cent/], marks: 1, ok: 'About 1000 kJ (1 %).', miss: 'Estimate: about 10 % at each of two steps gives 1000 kJ.' },
      { re: [/heat|respir|lost|not eaten|faeces|waste/], marks: 1, ok: 'Energy lost at each step.', miss: 'Explain where energy is lost (respiration, heat, parts not eaten, faeces).' }] },
    variables: { iv: 'ecosystem and transfer efficiency', dv: 'energy at each trophic level (kJ per m² per year)', cv: ['the same producer energy', 'one year of production'] },
    apparatus: ['Model ecosystem (this simulation)', 'Graph paper for a scaled pyramid'],
    safety: ['No hazards.'],
    method: ['Choose an ecosystem, the energy stored by producers and the transfer efficiency.', 'Press <b>Run a year</b> and watch the energy flow along the chain.', 'Record the energy at each level.', 'Change the efficiency (5 %, 10 %, 20 %) and compare the energy reaching the top predator.'],
    controls: [
      { id: 'eco', label: 'Ecosystem', type: 'select', value: 'savanna', options: Object.keys(CHAINS).map(function (k) { return [k, CHAINS[k][0]]; }) },
      { id: 'E0', label: 'Net primary production', type: 'range', min: 5000, max: 30000, step: 5000, value: 20000, unit: 'kJ/m²/yr' },
      { id: 'eff', label: 'Transfer efficiency', type: 'range', min: 5, max: 20, step: 5, value: 10, unit: '%' }
    ],
    columns: [{ key: 'eco', label: 'Ecosystem', num: false, group: true }, { key: 'lvl', label: 'Trophic level', dp: 0 }, { key: 'org', label: 'Organism', num: false }, { key: 'E', label: 'Energy', unit: 'kJ/m²/yr', dp: 1 }, { key: 'eff', label: 'Efficiency used', unit: '%', dp: 0 }],
    graph: { x: 'lvl', y: 'E', group: 'eco' },
    hints: ['Energy at next level = energy at this level × efficiency ÷ 100.', 'Use a log scale or a scaled bar width if the top bars are too small to draw.', 'Most energy is lost as heat from respiration.'],
    analyse: [
      { id: 'top', q: 'With 20 000 kJ/m²/yr in the producers and 10 % efficiency, how much energy reaches the lions?', marks: 2, lines: 2, number: { value: 200, tol: 0.02, unit: 'kJ/m²/yr', dp: 0, hint: '20 000 × 0.1 × 0.1.' } },
      { id: 'eff', q: 'In the lake, zooplankton contain 1 800 kJ/m²/yr and small fish 160 kJ/m²/yr. Calculate the efficiency of this transfer.', marks: 2, lines: 2, number: { value: 8.9, tol: 0.03, unit: '%', dp: 1 } },
      { id: 'short', q: 'Use your results to explain why food chains rarely have more than four or five trophic levels.', marks: 3, lines: 4, points: [
        { re: [/(little|not enough|too little|very small).{0,30}energy|energy.{0,30}(too small|very small|not enough)/], marks: 1, ok: 'Too little energy left.', miss: 'Say too little energy is left at the top.' },
        { re: [/lost|heat|respir/], marks: 1, ok: 'Lost at each level.', miss: 'Explain it is lost at every level (heat from respiration).' },
        { re: [/\d+ ?%|\d+ ?kj/], marks: 1, ok: 'Numbers used.', miss: 'Use numbers from your results.' }] }
    ],
    evaluate: [{ id: 'lim', q: 'Real food webs are more complex than a single chain. Give two reasons why measured efficiencies vary between ecosystems.', marks: 2, lines: 4, points: [
      { re: [/endotherm|warm.?blooded|mammal|bird|ectotherm|cold.?blooded/], marks: 1, ok: 'Endotherms lose more heat.', miss: 'Endotherms (mammals, birds) lose more energy as heat than ectotherms.' },
      { re: [/digest|cellulose|meat|plant material|herbivore|carnivore|indigestible/], marks: 1, ok: 'Digestibility of food.', miss: 'Plant material (cellulose) is harder to digest than meat.' }] }],
    model: '<ul><li>Energy at level n+1 = energy at level n × efficiency. Typical NPP values: tropical grassland about 9 000–20 000 kJ/m²/yr. Efficiencies shown are typical teaching values (5–20 %).</li></ul>',
    setup: setup
  };
  function setup(api) {
    var t = 0, raf = 0, last = 0, ran = false;
    api.stage.innerHTML = '<svg viewBox="0 0 420 300" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="A food chain and a pyramid of energy" id="fw-sv"></svg>';
    var sv = api.stage.querySelector('#fw-sv');
    function levels() { var v = api.vals(), c = CHAINS[v.eco], E = v.E0; return c[1].map(function (o, i) { var e = E; E = E * v.eff / 100; return [o, c[2][i], e]; }); }
    function draw() {
      var L = levels(), n = L.length, cols = ['#16a34a', '#84cc16', '#f59e0b', '#dc2626'];
      var h = '';
      L.forEach(function (l, i) {
        var x = 20 + i * (380 / n), show = !ran || t > i * 0.8;
        h += '<rect x="' + x + '" y="20" width="' + (380 / n - 20) + '" height="40" rx="8" fill="' + cols[i] + '" opacity="' + (show ? 1 : .25) + '"/><text x="' + (x + (380 / n - 20) / 2) + '" y="45" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">' + l[0] + '</text>';
        if (i < n - 1) h += '<path d="M' + (x + 380 / n - 20) + ' 40 l18 0" stroke="#334155" stroke-width="3"/>';
        var w = Math.max(3, 360 * Math.pow(l[2] / L[0][2], 0.5)), y = 250 - i * 42;
        h += '<rect x="' + (210 - w / 2) + '" y="' + y + '" width="' + w + '" height="34" fill="' + cols[i] + '" opacity="' + (show ? .85 : .2) + '"/><text x="' + (210 + w / 2 + 6) + '" y="' + (y + 22) + '" font-size="11" fill="#111827">' + (show ? Math.round(l[2]).toLocaleString() + ' kJ' : '') + '</text>';
        if (show && i > 0) h += '<text x="12" y="' + (y + 22) + '" font-size="10" fill="#b91c1c">−' + (100 - api.vals().eff) + ' % lost</text>';
      });
      h += '<text x="210" y="80" text-anchor="middle" font-size="11" fill="#475569">pyramid of energy (bar width ∝ √energy so the top is visible)</text>';
      sv.innerHTML = h;
      api.readings(L.map(function (l) { return [l[0] + ' (' + l[1] + ')', Math.round(l[2]).toLocaleString() + ' kJ/m²/yr']; }));
    }
    function tick(now) { var dt = (now - last) / 1000; last = now; if (ran) t += dt; draw(); if (t < 4) raf = requestAnimationFrame(tick); }
    api.actions([
      { id: 'run', label: '▶ Run a year', main: true, fn: function () { ran = true; t = 0; last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); api.status('Energy flows from the producers up the chain.'); } },
      { id: 'rec', label: '➕ Record all levels', fn: function () { var v = api.vals(); levels().forEach(function (l, i) { api.record({ eco: CHAINS[v.eco][0].split(' (')[0], lvl: i + 1, org: l[0], E: +l[2].toFixed(1), eff: v.eff }); }); } }
    ]);
    api.onChange = function () { ran = false; draw(); }; api.onShow = draw; api.status('Choose an ecosystem and press Run a year.'); draw();
  }
})();
