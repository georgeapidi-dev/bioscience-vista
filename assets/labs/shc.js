/* Specific heat capacity laboratory: heating blocks and water with an immersion heater · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  var MAT = { al: ['Aluminium block (1.0 kg)', 900, 1.0], cu: ['Copper block (1.0 kg)', 385, 1.0], fe: ['Iron block (1.0 kg)', 450, 1.0], water: ['Water (0.50 kg in a beaker)', 4200, 0.5], oil: ['Cooking oil (0.50 kg)', 1900, 0.5] };
  LABS.shc = {
    id: 'shc', title: 'Specific heat capacity laboratory: heating metals, water and oil',
    tags: ['Physics', 'Thermal physics', 'MYP 3–5', 'IGCSE', 'IB DP', 'A Level', 'Kenya CBE'],
    background: '<p>The <b>specific heat capacity</b> c of a material is the energy needed to raise the temperature of 1 kg of it by 1 °C (or 1 K). Its unit is J/(kg °C). Water has a very high value, 4200 J/(kg °C): this is why the sea warms slowly and why water is used in central heating and car radiators.</p>' +
      '<p>An electric immersion heater transfers energy <b>E = P × t</b> (power × time) to the material. The temperature rise ΔT depends on that energy, the mass m and c: <b>E = m c ΔT</b>. So <b>c = E ÷ (m ΔT)</b>.</p>' +
      '<p>Some energy always escapes to the surroundings, so the measured temperature rise is a little smaller than it should be and the calculated c is a little too high. Insulation reduces this.</p>',
    objectives: ['Measure the energy supplied with a joulemeter or from power × time.', 'Plot temperature against energy supplied and use the gradient to find c.', 'Compare metals, water and oil.', 'Explain the effect of energy losses and insulation.'],
    rq: 'How much energy does it take to raise the temperature of different materials, and what is their specific heat capacity?',
    hypPrompt: 'Predict which will heat up fastest with the same heater: aluminium, copper or water. Give a reason.',
    hypothesis: { marks: 2, points: [
      { re: [/copper/], marks: 1, ok: 'Copper heats fastest.', miss: 'Name the material you think will heat up fastest.' },
      { re: [/specific heat|less energy|lower c|low (specific )?heat|capacity/], marks: 1, ok: 'Linked to specific heat capacity.', miss: 'Give the reason in terms of how much energy each kilogram needs per degree.' }] },
    variables: { iv: 'energy supplied (J), by heating for longer', dv: 'temperature rise (°C)', cv: ['the same mass of material', 'the same heater power', 'the same insulation', 'start from room temperature'] },
    apparatus: ['Metal blocks (aluminium, copper, iron) with holes for a heater and thermometer', 'Beaker of water and of oil', '12 V immersion heater (50 W)', 'Joulemeter or ammeter and voltmeter', 'Thermometer or temperature probe', 'Stopwatch', 'Insulating jacket', 'A drop of oil in the thermometer hole for good contact'],
    safety: ['The heater and block get hot: do not touch them while on, and let them cool before handling.', 'Never switch on the heater unless it is inside the block or liquid.', 'Keep water away from the power supply.'],
    method: ['Choose a material and whether it is insulated. Read the starting temperature.', 'Switch on the heater. Every minute press <b>Record</b> to save the time, energy supplied and temperature.', 'Record for 10 minutes, then switch off.', 'Repeat with the other materials, and once without insulation.', 'Plot temperature against energy supplied. Gradient = 1 ÷ (m c).'],
    controls: [
      { id: 'mat', label: 'Material', type: 'select', value: 'al', options: Object.keys(MAT).map(function (k) { return [k, MAT[k][0]]; }) },
      { id: 'P', label: 'Heater power', type: 'range', min: 20, max: 100, step: 10, value: 50, unit: 'W' },
      { id: 'ins', label: 'Insulation', type: 'select', value: 'yes', options: [['yes', 'Insulating jacket on'], ['no', 'No insulation']] }
    ],
    columns: [
      { key: 'mat', label: 'Material', num: false, group: true }, { key: 't', label: 'Time', unit: 's', dp: 0 }, { key: 'E', label: 'Energy supplied', unit: 'J', dp: 0 },
      { key: 'T', label: 'Temperature', unit: '°C', dp: 1 }, { key: 'dT', label: 'Temperature rise', unit: '°C', dp: 1 }
    ],
    graph: { x: 'E', y: 'dT', group: 'mat' },
    hints: ['Energy = power × time, with time in seconds.', 'c = E ÷ (m × ΔT). Use the mass shown for the material.', 'From a graph of ΔT against E, the gradient is 1/(mc), so c = 1 ÷ (m × gradient).', 'Heat losses make ΔT smaller than it should be, so c comes out too big.'],
    analyse: [
      { id: 'cal', q: 'Use your results for the insulated aluminium block to calculate its specific heat capacity.', marks: 3, lines: 3, number: { value: 900, tol: 0.08, unit: 'J/(kg °C)', dp: 0, hint: 'c = E ÷ (m ΔT), with m = 1.0 kg.' } },
      { id: 'rank', q: 'Rank the materials from the one that heated fastest to the slowest. Explain the order.', marks: 2, lines: 3, points: [
        { re: [/copper.*(iron|alumin).*(water|oil)|copper.*iron.*alumin/], marks: 1, ok: 'Correct order.', miss: 'Copper heats fastest, then iron, then aluminium; water is slowest per kilogram.' },
        { re: [/specific heat|lower c|less energy|energy per/], marks: 1, ok: 'Explained with c.', miss: 'Explain using specific heat capacity: a lower c needs less energy per kilogram per degree.' }] },
      { id: 'water', q: 'How much energy is needed to heat 2.0 kg of water from 20 °C to 100 °C?', marks: 2, lines: 2, number: { value: 672000, tol: 0.02, unit: 'J', dp: 0, hint: 'E = m c ΔT, with c = 4200 J/(kg °C).' } }
    ],
    evaluate: [
      { id: 'loss', q: 'Compare your value of c for aluminium with and without insulation. Explain the difference.', marks: 3, lines: 4, points: [
        { re: [/higher|bigger|larger|more/], marks: 1, ok: 'Uninsulated c is higher.', miss: 'Say which value is higher.' },
        { re: [/loss|lost|escape|surroundings|heat(s)? the air|transferred to the (air|room|surroundings)/], marks: 1, ok: 'Energy lost to the surroundings.', miss: 'Explain: energy is lost to the surroundings, so ΔT is smaller.' },
        { re: [/smaller (temperature )?rise|less (temperature )?rise|δt|delta t|rise is (less|smaller)/], marks: 1, ok: 'Smaller ΔT gives larger c.', miss: 'Link it: a smaller temperature rise in c = E ÷ (mΔT) gives a larger c.' }] },
      { id: 'imp', q: 'Give two improvements to this experiment.', marks: 2, lines: 3, points: [
        { re: [/insulat|lid|lag/], marks: 1, ok: 'Insulation.', miss: 'Insulate the block or put a lid on the beaker.' },
        { re: [/oil in the hole|thermal contact|stir|data logger|probe|joulemeter|keep heating after|highest temperature|repeat/], marks: 1, ok: 'A second improvement.', miss: 'For example: oil in the thermometer hole, stir the water, use a joulemeter or data logger, or record the highest temperature after switching off.' }] }
    ],
    model: '<ul><li>c: aluminium 900, copper 385, iron 450, water 4200, cooking oil 1900 J/(kg °C). Block mass 1.0 kg; liquids 0.50 kg. Start at 21 °C.</li><li>Energy lost to the surroundings at a rate proportional to (T − 21 °C): 0.12 W/°C with insulation, 1.5 W/°C without. The heater warms up over the first 20 s. Thermometer reads to ±0.2 °C.</li></ul>',
    setup: setup
  };

  function setup(api) {
    var t = 0, T = 21, on = false, raf = 0, last = 0, Tamb = 21;
    api.stage.innerHTML = '<svg viewBox="0 0 420 300" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="A block or beaker heated by an immersion heater with a thermometer" id="sh-sv"></svg>';
    var sv = api.stage.querySelector('#sh-sv');
    function m() { return MAT[api.vals().mat]; }
    function E() { return api.vals().P * Math.max(0, t - 20 * (1 - Math.exp(-t / 20))); }   // heater warm-up
    function draw() {
      var v = api.vals(), liquid = v.mat === 'water' || v.mat === 'oil', heat = Math.min(1, (T - 21) / 40), col = 'rgb(' + Math.round(148 + 107 * heat) + ',' + Math.round(163 - 80 * heat) + ',' + Math.round(184 - 140 * heat) + ')';
      var h = v.ins === 'yes' ? '<rect x="90" y="96" width="200" height="164" rx="10" fill="#fde68a" stroke="#ca8a04" stroke-dasharray="6 3"/>' : '';
      h += liquid ? '<path d="M110,110 L110,250 L270,250 L270,110" fill="url(#vg-glass)" stroke="#64748b" stroke-width="2.4" filter="url(#vg-shadow)"/><rect x="112" y="140" width="156" height="108" fill="' + (v.mat === 'water' ? '#93c5fd' : '#fcd34d') + '" opacity=".8"/>'
        : '<rect x="110" y="120" width="160" height="128" rx="4" fill="' + ({ al: 'url(#vg-metal)', cu: 'url(#vg-copper)', fe: 'url(#sh-fe)' })[v.mat] + '" stroke="#334155" filter="url(#vg-shadow)"/><defs><linearGradient id="sh-fe" x1="0" x2="1"><stop offset="0" stop-color="#44403c"/><stop offset=".45" stop-color="#a8a29e"/><stop offset="1" stop-color="#292524"/></linearGradient></defs><text x="190" y="240" font-size="10" text-anchor="middle" fill="#fff">1 kg block</text>';
      h += '<rect x="150" y="70" width="14" height="150" rx="5" fill="' + (on ? '#ef4444' : '#64748b') + '"/><text x="132" y="62" font-size="11">heater ' + v.P + ' W</text>' +
        '<rect x="218" y="50" width="10" height="170" rx="5" fill="#fff" stroke="#334155"/><rect x="220" y="' + (210 - Math.min(150, (T - 15) * 2.2)) + '" width="6" height="' + Math.min(150, (T - 15) * 2.2) + '" fill="#dc2626"/><circle cx="223" cy="216" r="8" fill="#dc2626"/>' +
        '<text x="300" y="80" font-size="22" font-weight="800" fill="' + col + '">' + T.toFixed(1) + ' °C</text><text x="300" y="104" font-size="12" fill="#475569">⏱ ' + Math.floor(t / 60) + ' min ' + Math.round(t % 60) + ' s</text>' +
        '<text x="300" y="124" font-size="12" fill="#475569">⚡ ' + Math.round(E()) + ' J</text><text x="12" y="290" font-size="11" fill="#475569">' + m()[0] + (v.ins === 'yes' ? ' · insulated' : '') + '</text>';
      sv.innerHTML = h;
    }
    function tick(now) {
      var dt = Math.min(0.1, (now - last) / 1000) * 60 * (window.BV_SIMSPEED || 1); last = now;   // one real second = one minute of heating
      var v = api.vals(), mm = m(), k = v.ins === 'yes' ? 0.12 : 1.5, steps = Math.ceil(dt / 0.5), h = dt / steps;
      for (var i = 0; i < steps; i++) { var Pin = on ? v.P * (1 - Math.exp(-t / 20)) : 0; T += (Pin - k * (T - Tamb)) * h / (mm[2] * mm[1]); if (on) t += h; }
      draw(); api.readings([['Time', Math.round(t) + ' s'], ['Energy supplied', Math.round(E()) + ' J'], ['Temperature', T.toFixed(1) + ' °C'], ['Rise', (T - 21).toFixed(1) + ' °C']]);
      raf = requestAnimationFrame(tick);
    }
    function reset() { t = 0; T = 21; on = false; draw(); }
    api.actions([
      { id: 'on', label: '⚡ Switch heater on / off', main: true, fn: function () { on = !on; api.status(on ? 'Heating. One second here is one minute in the lab. Record every minute.' : 'Heater off. The temperature may still rise a little as heat spreads.'); } },
      { id: 'rec', label: '➕ Record', fn: function () { var rd = T + (Math.random() - 0.5) * 0.4; api.record({ mat: m()[0].split(' (')[0] + (api.vals().ins === 'yes' ? '' : ', no insulation'), t: Math.round(t), E: Math.round(E()), T: +rd.toFixed(1), dT: +(rd - 21).toFixed(1) }); } },
      { id: 'reset', label: '↺ New block (cool to 21 °C)', fn: function () { reset(); api.status('Fresh material at room temperature, 21 °C.'); } }
    ]);
    api.onChange = function (v, id) { if (id === 'mat' || id === 'ins') reset(); };
    api.onShow = function () { draw(); };
    api.status('Switch the heater on, then press Record every minute.');
    draw(); last = performance.now(); raf = requestAnimationFrame(tick);
  }
})();
