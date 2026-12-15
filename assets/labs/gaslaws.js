/* Gas laws laboratory: Boyle's law, Charles's law and the pressure law · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  var R = 8.314, N = 0.00205;   // mol of air trapped: 50 cm³ at 100 kPa and 20 °C
  LABS.gaslaws = {
    id: 'gaslaws', title: 'Gas laws laboratory: pressure, volume and temperature',
    tags: ['Physics', 'Chemistry', 'Gases', 'MYP 4–5', 'IGCSE', 'IB DP', 'A Level'],
    background: '<p>Gas particles move randomly and collide with the walls of their container. Each collision pushes on the wall; the total force per unit area is the <b>pressure</b>.</p>' +
      '<ul><li><b>Boyle\'s law</b> (constant temperature): halve the volume and the particles hit the walls twice as often, so the pressure doubles. p ∝ 1/V, or pV = constant.</li>' +
      '<li><b>Charles\'s law</b> (constant pressure): heating makes particles move faster, so the gas expands. V ∝ T, with T in kelvin.</li>' +
      '<li><b>Pressure law</b> (constant volume): heating makes particles hit harder and more often. p ∝ T (kelvin).</li></ul>' +
      '<p>Together: <b>pV = nRT</b> (ideal gas equation), with T in kelvin (K = °C + 273). Extending a V–T or p–T graph back to zero gives <b>absolute zero</b>, −273 °C.</p>',
    objectives: ['Investigate how the pressure, volume and temperature of a fixed mass of gas are related.', 'Plot p against 1/V and V or p against T, and explain the shapes using particles.', 'Find absolute zero by extrapolation.', 'Use pV = nRT.'],
    rq: 'How do the pressure, volume and temperature of a fixed mass of trapped air depend on each other?',
    hypPrompt: 'Predict what happens to the pressure of trapped air when you halve its volume at constant temperature. Explain using particles.',
    hypothesis: { marks: 2, points: [
      { re: [/double|twice|2 ?×|increase/], marks: 1, ok: 'Pressure doubles.', miss: 'Say what happens to the pressure (it doubles).' },
      { re: [/collision|collide|hit (the )?walls?|more often|frequen/], marks: 1, ok: 'Particle explanation.', miss: 'Explain with collisions: particles hit the walls more often.' }] },
    variables: { iv: 'volume (Boyle) or temperature (Charles, pressure law)', dv: 'pressure (kPa) or volume (cm³)', cv: ['the same mass of air (no leaks)', 'wait for the temperature to settle after each change', 'read the scale at eye level'] },
    apparatus: ['Syringe or glass tube with trapped air', 'Pressure gauge (Bourdon gauge) or pressure sensor', 'Water bath with heater and thermometer', 'Clamp and stand'],
    safety: ['Do not push the syringe past the gauge\'s maximum pressure.', 'Hot water bath: avoid scalds and use a heatproof mat.'],
    method: ['Choose an experiment. For Boyle\'s law, set the volume and press <b>Read</b>; record the pressure. Repeat from 20 to 60 cm³.', 'For Charles\'s law, the piston is free so the pressure stays 100 kPa: set the water bath temperature and record the volume.', 'For the pressure law, the volume is fixed: set the temperature and record the pressure.', 'Plot p against 1/V (Boyle) or V and p against temperature, and extend the line to find absolute zero.'],
    controls: [
      { id: 'mode', label: 'Experiment', type: 'select', value: 'boyle', options: [['boyle', 'Boyle\'s law: change volume, constant temperature'], ['charles', 'Charles\'s law: change temperature, constant pressure'], ['press', 'Pressure law: change temperature, constant volume']] },
      { id: 'V', label: 'Volume (Boyle\'s law)', type: 'range', min: 20, max: 60, step: 5, value: 50, unit: 'cm³' },
      { id: 'T', label: 'Water bath temperature', type: 'range', min: 0, max: 100, step: 10, value: 20, unit: '°C' }
    ],
    columns: [
      { key: 'mode', label: 'Experiment', num: false, group: true }, { key: 'T', label: 'Temperature', unit: '°C', dp: 0 }, { key: 'TK', label: 'Temperature', unit: 'K', dp: 0 },
      { key: 'V', label: 'Volume', unit: 'cm³', dp: 1 }, { key: 'iV', label: '1/V', unit: 'cm⁻³', dp: 4 }, { key: 'p', label: 'Pressure', unit: 'kPa', dp: 1 }, { key: 'pV', label: 'p × V', unit: 'kPa cm³', dp: 0 }
    ],
    graph: { x: 'iV', y: 'p', group: 'mode' },
    hints: ['For Boyle\'s law, work out p × V for each row: it should stay about the same.', 'p against 1/V is a straight line through the origin.', 'Kelvin = °C + 273.', 'Extend the V–temperature (°C) line back to V = 0: it meets the axis near −273 °C.'],
    analyse: [
      { id: 'pv', q: 'Calculate p × V for three of your Boyle\'s law readings. What do you notice? Write the relationship.', marks: 3, lines: 3, points: [
        { re: [/constant|same|about 5000|≈ ?5000|5\s?000/], marks: 1, ok: 'pV is constant (about 5000 kPa cm³).', miss: 'Notice that p × V is about the same each time, about 5000 kPa cm³.' },
        { re: [/inversely|p ?∝ ?1 ?\/ ?v|pv ?= ?(constant|k)|p ?= ?k ?\/ ?v/], marks: 1, ok: 'Inverse proportion.', miss: 'Write the law: p is inversely proportional to V (pV = constant).' },
        { re: [/\d{4}/], marks: 1, ok: 'Values quoted.', miss: 'Quote your calculated values.' }] },
      { id: 'zero', q: 'Use your Charles\'s law results to estimate absolute zero in °C.', marks: 2, lines: 2, number: { value: -273, tol: 0.06, unit: '°C', dp: 0, hint: 'Find where the V–temperature line would reach V = 0 (about −273 °C).' } },
      { id: 'n', q: 'Use pV = nRT with your reading at 20 °C and 50 cm³ to find the amount of air trapped, in mol. (R = 8.31 J K⁻¹ mol⁻¹; convert kPa to Pa and cm³ to m³.)', marks: 3, lines: 3, number: { value: N, tol: 0.06, unit: 'mol', dp: 5, hint: 'n = pV ÷ RT = (100 000 × 50 × 10⁻⁶) ÷ (8.31 × 293).' } }
    ],
    evaluate: [
      { id: 'wait', q: 'In Boyle\'s law, why should you wait a short time after pushing the piston before reading the pressure? What happens if the syringe leaks?', marks: 3, lines: 4, points: [
        { re: [/warm|heat|temperature (rises|changes|goes up)|compress.{0,20}(heats|warms)|return to room/], marks: 1, ok: 'Compression warms the gas.', miss: 'Explain that compressing the gas warms it, so wait for it to return to room temperature.' },
        { re: [/leak.{0,60}(lower|less|drop|decrease|smaller)|fewer particles|mass (decreases|changes)|less gas/], marks: 1, ok: 'A leak lowers the pressure.', miss: 'A leak lets air escape: fewer particles, so the pressure is lower than expected.' },
        { re: [/pv.{0,30}(fall|decrease|not constant|drop)|not constant/], marks: 1, ok: 'pV would not be constant.', miss: 'Say that pV would then fall, not stay constant.' }] }
    ],
    model: '<ul><li>Ideal gas: pV = nRT with n = 0.00205 mol (50 cm³ at 100 kPa and 20 °C). Readings have a small random error (±0.5 kPa, ±0.3 cm³).</li><li>Charles\'s law: pressure held at 100 kPa by a free piston. Pressure law: volume fixed at 50 cm³.</li></ul>',
    setup: setup
  };

  function setup(api) {
    api.stage.innerHTML = '<svg viewBox="0 0 420 300" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="Gas trapped in a syringe with a pressure gauge, in a water bath" id="gl-sv"></svg>';
    var sv = api.stage.querySelector('#gl-sv'), parts = [], raf = 0, last = performance.now();
    for (var i = 0; i < 40; i++) parts.push([Math.random(), Math.random(), Math.random() * 6.28]);
    function state() {
      var v = api.vals(), TK = v.T + 273, p, V;
      if (v.mode === 'boyle') { TK = 293; V = v.V; p = N * R * TK / (V * 1e-6) / 1000; }
      else if (v.mode === 'charles') { p = 100; V = N * R * TK / (p * 1000) * 1e6; }
      else { V = 50; p = N * R * TK / (V * 1e-6) / 1000; }
      return { TK: TK, T: TK - 273, p: p, V: V, mode: v.mode };
    }
    function draw() {
      var gd = '<defs><radialGradient id="gl-p" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#3b82f6"/><stop offset="1" stop-color="#1e3a8a"/></radialGradient></defs>', s = state(), len = s.V * 3.2, x0 = 60, speed = Math.sqrt(s.TK / 293);
      var h = gd + (s.mode !== 'boyle' ? '<rect x="30" y="140" width="280" height="130" rx="8" fill="' + (s.T > 50 ? '#fecaca' : s.T < 10 ? '#bfdbfe' : '#dbeafe') + '" opacity=".8"/><text x="40" y="262" font-size="12">water bath ' + s.T + ' °C</text>' : '');
      h += '<rect x="' + (x0 + 2) + '" y="172" width="' + len + '" height="56" fill="#e0f2fe"/><rect x="' + x0 + '" y="170" width="250" height="60" rx="6" fill="url(#vg-glass)" stroke="#64748b" stroke-width="2" filter="url(#vg-shadow)"/>';
      h += '<rect x="' + (x0 + len) + '" y="168" width="10" height="64" rx="2" fill="#1e293b"/><rect x="' + (x0 + len + 10) + '" y="194" width="' + (250 - len + 30) + '" height="12" fill="url(#vg-metal)"/><text x="' + (x0 + len + 16) + '" y="188" font-size="9" fill="#475569">piston</text>';
      parts.forEach(function (q) { h += '<circle cx="' + (x0 + 6 + q[0] * (len - 12)) + '" cy="' + (176 + q[1] * 48) + '" r="3.6" fill="url(#gl-p)"/>'; });
      var ang = -210 + Math.min(240, s.p / 300 * 240);
      h += '<line x1="' + x0 + '" y1="200" x2="40" y2="200" stroke="#475569" stroke-width="4"/><line x1="40" y1="200" x2="40" y2="120" stroke="#475569" stroke-width="4"/><circle cx="40" cy="80" r="40" fill="#fff" stroke="#334155" stroke-width="3"/>';
      for (var k = 0; k <= 6; k++) { var a = (-210 + k * 40) * Math.PI / 180; h += '<line x1="' + (40 + 32 * Math.cos(a)) + '" y1="' + (80 + 32 * Math.sin(a)) + '" x2="' + (40 + 38 * Math.cos(a)) + '" y2="' + (80 + 38 * Math.sin(a)) + '" stroke="#334155"/>'; }
      var aa = ang * Math.PI / 180; h += '<line x1="40" y1="80" x2="' + (40 + 30 * Math.cos(aa)) + '" y2="' + (80 + 30 * Math.sin(aa)) + '" stroke="#dc2626" stroke-width="3"/><text x="40" y="104" text-anchor="middle" font-size="10">kPa</text>';
      h += '<text x="100" y="40" font-size="16" font-weight="800" fill="#1d4ed8">p = ' + s.p.toFixed(1) + ' kPa</text><text x="100" y="62" font-size="14" fill="#334155">V = ' + s.V.toFixed(1) + ' cm³ · T = ' + s.TK + ' K</text>';
      sv.innerHTML = h;
      api.readings([['Pressure', s.p.toFixed(1) + ' kPa'], ['Volume', s.V.toFixed(1) + ' cm³'], ['Temperature', s.T + ' °C = ' + s.TK + ' K']]);
      return speed;
    }
    function tick(now) {
      var dt = Math.min(0.05, (now - last) / 1000); last = now; var sp = Math.sqrt(state().TK / 293);
      parts.forEach(function (q) { q[0] += Math.cos(q[2]) * dt * 0.8 * sp; q[1] += Math.sin(q[2]) * dt * 1.6 * sp; if (q[0] < 0 || q[0] > 1) { q[2] = Math.PI - q[2]; q[0] = Math.max(0, Math.min(1, q[0])); } if (q[1] < 0 || q[1] > 1) { q[2] = -q[2]; q[1] = Math.max(0, Math.min(1, q[1])); } });
      draw(); raf = requestAnimationFrame(tick);
    }
    api.actions([{ id: 'rec', label: '➕ Read and record', main: true, fn: function () {
      var s = state(), p = s.p + (Math.random() - 0.5), V = s.V + (Math.random() - 0.5) * 0.6, names = { boyle: 'Boyle (20 °C)', charles: 'Charles (100 kPa)', press: 'Pressure law (50 cm³)' };
      api.record({ mode: names[s.mode], T: s.T, TK: s.TK, V: +V.toFixed(1), iV: +(1 / V).toFixed(4), p: +p.toFixed(1), pV: Math.round(p * V) }); } }]);
    api.onChange = function (v, id) { if (id === 'mode') api.status(v.mode === 'boyle' ? 'Boyle\'s law: change the volume with the slider; temperature stays 20 °C.' : v.mode === 'charles' ? 'Charles\'s law: change the water bath temperature; the piston moves to keep 100 kPa.' : 'Pressure law: the piston is clamped at 50 cm³; change the temperature.'); };
    api.status('Boyle\'s law: change the volume with the slider, then Read and record.');
    raf = requestAnimationFrame(tick);
  }
})();
