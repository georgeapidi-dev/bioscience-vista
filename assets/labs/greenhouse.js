/* Climate laboratory: the greenhouse effect, CO₂ and feedbacks · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  var LAMBDA = 0.8;   // climate sensitivity parameter, K per W/m² (about 3 K for doubled CO₂)
  LABS.greenhouse = {
    id: 'greenhouse', title: 'Climate laboratory: greenhouse gases, albedo and global temperature',
    tags: ['Environmental science', 'ESS', 'Geography', 'Chemistry', 'MYP 3–5', 'IGCSE', 'IB DP', 'Kenya CBE'],
    background: '<p>The Sun\'s short-wave radiation passes through the atmosphere and warms the surface. The warm surface emits long-wave infrared. <b>Greenhouse gases</b> (water vapour, carbon dioxide, methane, nitrous oxide) absorb infrared and re-emit it in all directions, including back down. This natural <b>greenhouse effect</b> keeps the average surface temperature about 15 °C instead of about −18 °C.</p>' +
      '<p>Adding CO₂ creates a <b>radiative forcing</b>: an energy imbalance in W/m². A widely used approximation is ΔF = 5.35 ln(C ÷ 280) W/m², where 280 ppm is the pre-industrial level. The temperature change at balance is about ΔT = λ ΔF.</p>' +
      '<p><b>Albedo</b> is the fraction of sunlight reflected. Melting ice lowers albedo, so more sunlight is absorbed and more ice melts: a <b>positive feedback</b>. The oceans store heat, so warming lags behind the change in CO₂.</p>',
    objectives: ['Explain the greenhouse effect in terms of short-wave and long-wave radiation.', 'Investigate how CO₂ concentration and albedo affect global temperature.', 'Describe a positive feedback (ice–albedo) and the lag caused by the oceans.', 'Evaluate the strengths and limits of a simple climate model.'],
    rq: 'How does the concentration of carbon dioxide affect the global average temperature, and how do feedbacks change the result?',
    hypPrompt: 'Predict what happens to the global average temperature if atmospheric CO₂ doubles from 280 ppm to 560 ppm. Explain.',
    hypothesis: { marks: 2, points: [
      { re: [/increase|rise|warm|higher|hotter/], marks: 1, ok: 'Temperature rises.', miss: 'Say what happens to temperature.' },
      { re: [/infrared|long.?wave|absorb|trap|re.?emit|greenhouse/], marks: 1, ok: 'Explained with infrared absorption.', miss: 'Explain: more CO₂ absorbs and re-emits more infrared back towards the surface.' }] },
    variables: { iv: 'CO₂ concentration (ppm); ice–albedo feedback on or off', dv: 'global average temperature change (°C) after the model settles', cv: ['the same solar output', 'run the model for the same number of years', 'the same climate sensitivity'] },
    apparatus: ['A simple energy-balance climate model (this simulation)', 'Real data for comparison: Mauna Loa CO₂ record (about 420 ppm in 2023–24), and NASA/NOAA global temperature records (about 1.1–1.2 °C warming since 1850–1900)'],
    safety: ['No practical hazards. Be careful when drawing conclusions from a simplified model.'],
    method: ['Set CO₂ to 280 ppm (pre-industrial). Press <b>Run 200 years</b> and record the temperature change.', 'Repeat for 350, 420, 560, 840 and 1120 ppm.', 'Turn the ice–albedo feedback on and repeat.', 'Plot temperature change against CO₂, and against ln(CO₂ ÷ 280).', 'Watch the temperature curve during a run: how long does it take to settle?'],
    controls: [
      { id: 'co2', label: 'CO₂ concentration', type: 'range', min: 180, max: 1120, step: 20, value: 420, unit: 'ppm' },
      { id: 'fb', label: 'Ice–albedo feedback', type: 'select', value: 'off', options: [['off', 'Off'], ['on', 'On']] },
      { id: 'aer', label: 'Aerosol pollution (cooling)', type: 'select', value: 'none', options: [['none', 'None'], ['some', 'Some (−0.5 W/m²)']] }
    ],
    columns: [
      { key: 'co2', label: 'CO₂', unit: 'ppm', dp: 0 }, { key: 'fb', label: 'Feedback', num: false, group: true }, { key: 'lnr', label: 'ln(C ÷ 280)', dp: 3 },
      { key: 'F', label: 'Forcing', unit: 'W/m²', dp: 2 }, { key: 'dT', label: 'Temperature change', unit: '°C', dp: 2 }, { key: 'T', label: 'Global temperature', unit: '°C', dp: 1 }
    ],
    graph: { x: 'co2', y: 'dT', group: 'fb' },
    hints: ['Each doubling of CO₂ gives the same forcing, 5.35 × ln 2 ≈ 3.7 W/m².', 'So ΔT against ln(C/280) is a straight line; ΔT against C curves.', 'With the feedback on, the same CO₂ gives a bigger warming.', 'The ocean\'s heat capacity makes the temperature rise slowly over decades.'],
    analyse: [
      { id: 'dbl', q: 'From your data, what is the warming for doubled CO₂ (560 ppm) without the feedback?', marks: 2, lines: 2, number: { value: 2.97, tol: 0.08, unit: '°C', dp: 1, hint: 'Run 560 ppm with the feedback off and read the temperature change: about 3 °C.' } },
      { id: 'shape', q: 'Describe the shape of your graph of temperature change against CO₂, and explain what the ln(C ÷ 280) graph shows.', marks: 3, lines: 4, points: [
        { re: [/curve|level|less steep|diminish|logarithm/], marks: 1, ok: 'The graph curves (each extra ppm warms less).', miss: 'Describe the shape: it curves, getting less steep.' },
        { re: [/straight|linear|proportional/], marks: 1, ok: 'ΔT against ln ratio is a straight line.', miss: 'Say the ln(C/280) graph is a straight line.' },
        { re: [/each doubling|double.{0,30}same|same.{0,30}doubl/], marks: 1, ok: 'Each doubling gives the same warming.', miss: 'Conclude: each doubling of CO₂ gives about the same warming.' }] },
      { id: 'fb', q: 'Explain how the ice–albedo feedback changes your results.', marks: 3, lines: 4, points: [
        { re: [/more warming|larger|bigger|amplif|increase/], marks: 1, ok: 'Feedback amplifies warming.', miss: 'Say the feedback gives more warming.' },
        { re: [/ice melt|less ice|melting/], marks: 1, ok: 'Ice melts.', miss: 'Explain that warming melts ice.' },
        { re: [/albedo.{0,30}(fall|decrease|lower)|less reflect|darker|absorb more/], marks: 1, ok: 'Lower albedo, more absorption.', miss: 'Link to albedo: less sunlight is reflected and more is absorbed.' }] }
    ],
    evaluate: [
      { id: 'lim', q: 'Give two limitations of this simple model compared with real climate models.', marks: 2, lines: 4, points: [
        { re: [/cloud|water vapour|vapor|methane|other gases|carbon cycle|vegetation/], marks: 1, ok: 'Missing processes.', miss: 'Name a missing process: clouds, water vapour, other gases, the carbon cycle.' },
        { re: [/one number|global average|regional|no regions|uniform|single box|ocean circulation|not (show|include) (weather|regions)/], marks: 1, ok: 'Only a global average.', miss: 'Say it gives one global average, with no regions, seasons or ocean currents.' }] }
    ],
    model: '<ul><li>Forcing: ΔF = 5.35 ln(C/280) W/m² (Myhre et al., 1998), plus −0.5 W/m² for aerosols if chosen.</li><li>Equilibrium warming ΔT = λ ΔF with λ = 0.8 K/(W/m²), so doubled CO₂ gives about 3 °C, in the middle of the IPCC likely range (2.5–4 °C). Ice–albedo feedback raises the effective λ by 25 %.</li><li>The ocean is a single heat store, so warming approaches equilibrium with a time constant of about 30 years. Pre-industrial global temperature taken as 13.8 °C.</li></ul>',
    setup: setup
  };

  function setup(api) {
    api.stage.innerHTML = '<svg viewBox="0 0 420 300" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="Earth with incoming sunlight, outgoing infrared and a temperature graph" id="gh-sv"></svg>';
    var sv = api.stage.querySelector('#gh-sv'), hist = [], dT = 0, yr = 0, raf = 0, last = 0, running = false;
    function forcing() { var v = api.vals(); return 5.35 * Math.log(v.co2 / 280) + (v.aer === 'some' ? -0.5 : 0); }
    function eq() { var v = api.vals(); return LAMBDA * (v.fb === 'on' ? 1.25 : 1) * forcing(); }
    function draw() {
      var v = api.vals(), gh = Math.min(1, (v.co2 - 180) / 940), ice = Math.max(0, 1 - Math.max(0, dT) / 6);
      var h = '<rect x="0" y="0" width="420" height="300" fill="#0b1220" rx="12"/><defs><radialGradient id="gh-sun"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#facc15"/><stop offset="1" stop-color="#f59e0b" stop-opacity="0"/></radialGradient><radialGradient id="gh-e" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#93c5fd"/><stop offset=".55" stop-color="#1d4ed8"/><stop offset="1" stop-color="#0b1a4a"/></radialGradient><radialGradient id="gh-at" cx=".5" cy=".5" r=".5"><stop offset=".82" stop-color="#60a5fa" stop-opacity="0"/><stop offset=".9" stop-color="#93c5fd" stop-opacity=".35"/><stop offset="1" stop-color="#93c5fd" stop-opacity="0"/></radialGradient></defs><circle cx="30" cy="30" r="34" fill="url(#gh-sun)"/>';
      h += '<circle cx="120" cy="230" r="100" fill="url(#gh-at)"/><circle cx="120" cy="230" r="80" fill="url(#gh-e)"/><path d="M60 200 Q90 180 120 200 T180 205 L170 230 Q130 250 80 235 Z" fill="#16a34a" opacity=".85"/><path d="M70 255 Q100 245 125 262 L110 285 Q85 280 70 270 Z" fill="#a16207" opacity=".6"/><ellipse cx="95" cy="170" rx="30" ry="7" fill="#fff" opacity=".35"/>';
      h += '<ellipse cx="120" cy="158" rx="' + (40 * ice) + '" ry="10" fill="#f8fafc"/>';
      h += '<circle cx="120" cy="230" r="112" fill="none" stroke="#f97316" stroke-width="' + (4 + gh * 16) + '" opacity="' + (0.15 + gh * 0.35) + '"/>';
      h += '<line x1="45" y1="45" x2="105" y2="155" stroke="#facc15" stroke-width="4"/><path d="M105 155 l-12 -4 l6 -10 z" fill="#facc15"/>';
      h += '<path d="M140 150 Q150 120 160 100 Q168 85 175 70" fill="none" stroke="#ef4444" stroke-width="3" stroke-dasharray="6 4"/><path d="M160 110 Q190 120 170 145" fill="none" stroke="#ef4444" stroke-width="3"/>';
      h += '<text x="182" y="62" font-size="11" fill="#fca5a5">infrared out</text><text x="185" y="132" font-size="11" fill="#fca5a5">re-emitted back</text><text x="40" y="80" font-size="11" fill="#fde68a">sunlight in</text>';
      var X0 = 300, Y0 = 270, W = 108, H = 170;
      h += '<rect x="' + (X0 - 30) + '" y="' + (Y0 - H - 20) + '" width="' + (W + 40) + '" height="' + (H + 50) + '" fill="#fff" rx="8"/><line x1="' + X0 + '" y1="' + Y0 + '" x2="' + (X0 + W) + '" y2="' + Y0 + '" stroke="#334155"/><line x1="' + X0 + '" y1="' + Y0 + '" x2="' + X0 + '" y2="' + (Y0 - H) + '" stroke="#334155"/>';
      for (var k = 0; k <= 6; k++) h += '<text x="' + (X0 - 4) + '" y="' + (Y0 - k * H / 6 + 4) + '" font-size="9" text-anchor="end">' + k + '</text>';
      h += '<text x="' + (X0 + W / 2) + '" y="' + (Y0 + 16) + '" font-size="10" text-anchor="middle">years (0–200)</text><text x="' + (X0 + 4) + '" y="' + (Y0 - H - 6) + '" font-size="10">ΔT (°C)</text>';
      if (hist.length > 1) h += '<polyline points="' + hist.map(function (q) { return (X0 + q[0] / 200 * W).toFixed(1) + ',' + (Y0 - Math.max(-1, q[1]) / 6 * H).toFixed(1); }).join(' ') + '" fill="none" stroke="#dc2626" stroke-width="2.5"/>';
      sv.innerHTML = h;
      api.readings([['CO₂', v.co2 + ' ppm'], ['Forcing', forcing().toFixed(2) + ' W/m²'], ['Year', Math.round(yr)], ['ΔT', dT.toFixed(2) + ' °C'], ['Global T', (13.8 + dT).toFixed(1) + ' °C']]);
    }
    function tick(now) {
      var dt = Math.min(0.1, (now - last) / 1000) * 40 * (window.BV_SIMSPEED || 1); last = now;
      if (running) { var target = eq(); for (var i = 0; i < 4; i++) { dT += (target - dT) * (dt / 4) / 30; yr += dt / 4; } hist.push([yr, dT]); if (yr >= 200) { running = false; api.status('200 years done. Press Record.'); } }
      draw(); raf = requestAnimationFrame(tick);
    }
    api.actions([
      { id: 'run', label: '▶ Run 200 years', main: true, fn: function () { dT = 0; yr = 0; hist = [[0, 0]]; running = true; api.status('Running: 1 second = 40 years.'); } },
      { id: 'rec', label: '➕ Record', fn: function () { if (yr < 199) { api.status('Run the full 200 years first, so the temperature settles.'); return; } var v = api.vals(); api.record({ co2: v.co2, fb: v.fb === 'on' ? 'feedback on' : 'feedback off', lnr: +Math.log(v.co2 / 280).toFixed(3), F: +forcing().toFixed(2), dT: +dT.toFixed(2), T: +(13.8 + dT).toFixed(1) }); } }
    ]);
    api.onChange = function () { running = false; yr = 0; dT = 0; hist = []; };
    api.onShow = draw;
    api.status('Choose a CO₂ level and press Run 200 years.');
    last = performance.now(); raf = requestAnimationFrame(tick);
  }
})();
