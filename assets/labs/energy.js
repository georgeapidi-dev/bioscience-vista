/* Energy laboratory: stores, transfers and efficiency on a ramp · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  var SURF = { ice: ['Smooth track (low friction)', 0.02], wood: ['Wooden ramp', 0.12], carpet: ['Carpet', 0.30] };
  var g = 9.81;
  LABS.energy = {
    id: 'energy', title: 'Energy laboratory: stores, transfers and efficiency on a ramp',
    tags: ['Physics', 'Energy', 'MYP 3–5', 'IGCSE', 'IB DP', 'A Level', 'Kenya CBE'],
    background: '<p>Energy is stored in different ways: a raised object has a <b>gravitational potential energy</b> store, E<sub>p</sub> = m g h; a moving object has a <b>kinetic energy</b> store, E<sub>k</sub> = ½ m v². Energy is never created or destroyed (<b>conservation of energy</b>), but it can be transferred between stores.</p>' +
      '<p>A trolley released from the top of a ramp transfers energy from its gravitational store to its kinetic store. Friction and air resistance transfer some to the <b>thermal store</b> of the trolley, ramp and air: this energy is <b>wasted</b> (dissipated).</p>' +
      '<p><b>Efficiency</b> = useful energy out ÷ total energy in (× 100 for a percentage). Here the useful energy is the kinetic energy at the bottom. <b>Power</b> is the rate of transferring energy: P = E ÷ t, in watts.</p>',
    objectives: ['Calculate the gravitational potential energy at the top and the kinetic energy at the bottom.', 'Find the energy wasted and the efficiency for different surfaces.', 'Explain where the wasted energy goes.', 'Predict the speed at the bottom from conservation of energy.'],
    rq: 'How does the release height and the surface of a ramp affect the speed at the bottom and the efficiency of the energy transfer?',
    hypPrompt: 'Predict: if you double the height, does the speed at the bottom double? Which surface will waste the most energy?',
    hypothesis: { marks: 3, points: [
      { re: [/not double|less than double|square root|√|1\.4|doesn.?t double|does not double/], marks: 1, ok: 'Speed does not double.', miss: 'Does the speed double? (Ek is proportional to v², so v rises with √h.)' },
      { re: [/carpet|roughest|most friction/], marks: 1, ok: 'Carpet wastes most.', miss: 'Name the surface that wastes most energy.' },
      { re: [/friction|heat|thermal|warm/], marks: 1, ok: 'Wasted to the thermal store by friction.', miss: 'Say where the wasted energy goes.' }] },
    variables: { iv: 'release height (m), and the ramp surface', dv: 'speed at the bottom (m/s), from a light gate', cv: ['the same trolley (mass)', 'the same ramp length', 'released from rest, not pushed'] },
    apparatus: ['Ramp 2.0 m long with clamp stand', 'Trolley (0.50 kg, or 1.0 kg loaded)', 'Light gate and data logger at the bottom', 'Metre rule', 'Surfaces: smooth track, wood, carpet', 'Top-pan balance'],
    safety: ['Put a soft stop at the end of the ramp so the trolley cannot fly off.', 'Keep fingers clear of the moving trolley.'],
    method: ['Measure the mass of the trolley and the vertical height of the top of the ramp.', 'Release the trolley from rest. The light gate gives its speed at the bottom.', 'Press <b>Record</b>: the table works out E<sub>p</sub>, E<sub>k</sub>, energy wasted and efficiency.', 'Repeat for heights from 0.10 m to 1.00 m.', 'Change the surface and the mass, and compare.'],
    controls: [
      { id: 'h', label: 'Release height', type: 'range', min: 0.1, max: 1.0, step: 0.05, value: 0.4, unit: 'm' },
      { id: 's', label: 'Surface', type: 'select', value: 'wood', options: Object.keys(SURF).map(function (k) { return [k, SURF[k][0]]; }) },
      { id: 'm', label: 'Mass of trolley', type: 'select', value: '0.5', options: [['0.5', '0.50 kg'], ['1.0', '1.00 kg']] }
    ],
    columns: [
      { key: 'set', label: 'Surface', num: false, group: true }, { key: 'h', label: 'Height', unit: 'm', dp: 2 }, { key: 'v', label: 'Speed at bottom', unit: 'm/s', dp: 2 },
      { key: 'Ep', label: 'Ep at top', unit: 'J', dp: 2 }, { key: 'Ek', label: 'Ek at bottom', unit: 'J', dp: 2 }, { key: 'W', label: 'Wasted', unit: 'J', dp: 2 }, { key: 'eff', label: 'Efficiency', unit: '%', dp: 0 }
    ],
    graph: { x: 'h', y: 'Ek', group: 'set' },
    hints: ['Ep = m g h with g = 9.81 N/kg and h in metres.', 'Ek = ½ m v².', 'Wasted energy = Ep − Ek.', 'Efficiency = Ek ÷ Ep × 100%. With no friction, v = √(2gh).'],
    analyse: [
      { id: 'v', q: 'With no friction, what speed would a trolley reach after falling a height of 0.80 m?', marks: 2, lines: 2, number: { value: 3.96, tol: 0.02, unit: 'm/s', dp: 2, hint: 'm g h = ½ m v², so v = √(2 g h). The mass cancels.' } },
      { id: 'eff', q: 'Compare the efficiency of the three surfaces. Explain the differences.', marks: 3, lines: 4, points: [
        { re: [/smooth.*(high|most|best)|carpet.*(low|least|worst)/], marks: 1, ok: 'Smooth highest, carpet lowest.', miss: 'Rank the surfaces by efficiency.' },
        { re: [/\d+\s*%/], marks: 1, ok: 'Values quoted.', miss: 'Quote the efficiencies from your table.' },
        { re: [/friction/], marks: 1, ok: 'Friction explains it.', miss: 'Explain using friction: more friction transfers more energy to the thermal store.' }] },
      { id: 'mass', q: 'Does doubling the mass change the speed at the bottom? Explain using the equations.', marks: 2, lines: 3, points: [
        { re: [/\bno\b|same|does not|doesn.?t|unchanged|hardly/], marks: 1, ok: 'No (almost the same).', miss: 'Say whether the speed changes.' },
        { re: [/cancel|both (sides|equations)|mgh ?= ?½ ?mv|m appears|proportional to m/], marks: 1, ok: 'Mass cancels.', miss: 'Explain: m appears in both m g h and ½ m v², so it cancels.' }] }
    ],
    evaluate: [
      { id: 'where', q: 'Describe all the energy transfers from release to the moment the trolley stops at the end.', marks: 3, lines: 4, points: [
        { re: [/gravitational|potential|gpe/], marks: 1, ok: 'Gravitational store at the start.', miss: 'Start with the gravitational potential energy store.' },
        { re: [/kinetic/], marks: 1, ok: 'Kinetic store.', miss: 'Include the kinetic energy store.' },
        { re: [/thermal|heat|sound|surroundings|dissipat/], marks: 1, ok: 'Ends in thermal stores (and sound).', miss: 'Say where it ends up: the thermal store of the surroundings (and some sound).' }] },
      { id: 'imp', q: 'How could you make the ramp more efficient? Give one reason the model is simplified.', marks: 2, lines: 3, points: [
        { re: [/lubric|oil|smooth|wheels?|bearing|stream/], marks: 1, ok: 'Reduce friction.', miss: 'Suggest how to reduce friction.' },
        { re: [/air resistance|rolling|rotat|wheel energy|constant friction|same friction/], marks: 1, ok: 'A valid simplification.', miss: 'For example: friction is taken as a constant fraction; the wheels’ rotational energy and air resistance are left out.' }] }
    ],
    model: '<ul><li>Ramp 2.0 m long. Friction force = μ m g cos θ with μ: smooth 0.02, wood 0.12, carpet 0.30 (a trolley on carpet may not move at small heights).</li><li>v² = 2 g h − 2 μ g L cos θ. The light gate reads to ±0.01 m/s. g = 9.81 N/kg.</li></ul>',
    setup: setup
  };

  function setup(api) {
    var raf = 0, pos = 0, res = null, L = 2.0;
    api.stage.innerHTML = '<svg viewBox="0 0 420 260" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="A trolley rolling down a ramp through a light gate, with energy bars" id="en-sv"></svg>';
    var sv = api.stage.querySelector('#en-sv');
    function vBottom() { var v = api.vals(), th = Math.asin(Math.min(0.99, v.h / L)), mu = SURF[v.s][1], v2 = 2 * g * v.h - 2 * mu * g * L * Math.cos(th); return v2 > 0 ? Math.sqrt(v2) : 0; }
    function draw(frac, ek, ep, w) {
      var v = api.vals(), x0 = 30, y0 = 210 - v.h * 160, x1 = 300, y1 = 210, tx = x0 + (x1 - x0) * frac, ty = y0 + (y1 - y0) * frac, ang = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI;
      var col = { ice: '#bae6fd', wood: '#d6a26a', carpet: '#a855f7' }[v.s], h = '';
      h += '<path d="M' + x0 + ',' + y0 + ' L' + x1 + ',' + y1 + ' L' + x0 + ',' + y1 + ' Z" fill="url(#en-r)" filter="url(#vg-shadow)"/><defs><linearGradient id="en-r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fde68a"/><stop offset="1" stop-color="#b45309"/></linearGradient></defs><line x1="' + x0 + '" y1="' + y0 + '" x2="' + x1 + '" y2="' + y1 + '" stroke="' + col + '" stroke-width="6"/>';
      h += '<line x1="' + (x0 - 12) + '" y1="' + y0 + '" x2="' + (x0 - 12) + '" y2="' + y1 + '" stroke="#64748b"/><text x="2" y="' + ((y0 + y1) / 2) + '" font-size="10">h</text>';
      h += '<g transform="translate(' + tx + ',' + ty + ') rotate(' + ang + ')"><rect x="-14" y="-16" width="28" height="12" rx="3" fill="#2563eb"/><circle cx="-8" cy="-3" r="3" fill="#111"/><circle cx="8" cy="-3" r="3" fill="#111"/></g>';
      h += '<rect x="292" y="170" width="6" height="40" fill="url(#vg-metal)"/><rect x="292" y="168" width="20" height="6" rx="2" fill="#1e293b"/><circle cx="309" cy="171" r="2" fill="#ef4444"/><text x="282" y="164" font-size="9">light gate</text>';
      var tot = Math.max(ep, 0.001), bar = function (x, val, c, lab) { var bh = 120 * val / tot; return '<rect x="' + x + '" y="' + (190 - bh) + '" width="22" height="' + bh + '" fill="' + c + '"/><text x="' + (x - 2) + '" y="206" font-size="9">' + lab + '</text>'; };
      h += '<text x="330" y="40" font-size="10" font-weight="700">energy stores</text>' + bar(330, Math.max(0, ep * (1 - frac)), '#16a34a', 'GPE') + bar(357, ek, '#2563eb', 'KE') + bar(384, w, '#ef4444', 'heat');
      sv.innerHTML = h;
    }
    function go() {
      cancelAnimationFrame(raf); var v = api.vals(), m = +v.m, vb = vBottom(), Ep = m * g * v.h, t0 = performance.now(), T = vb > 0 ? 2 * L / vb : 0;
      if (vb === 0) { draw(0, 0, Ep, 0); api.status('The trolley does not move: friction on this surface is too large for this height. Try higher.'); res = { v: 0, Ep: Ep, Ek: 0 }; return; }
      var meas = Math.max(0, vb + (Math.random() - 0.5) * 0.02), Ek = 0.5 * m * meas * meas;
      (function step(now) { var t = (now - t0) / 1000 * (window.BV_SIMSPEED || 1), f = Math.min(1, (t / T) * (t / T)), ek = Ek * f, ep = Ep;
        draw(f, ek, ep, (Ep - Ek) * f); if (f < 1) raf = requestAnimationFrame(step); else { res = { v: meas, Ep: Ep, Ek: Ek }; api.readings([['Speed at bottom', meas.toFixed(2) + ' m/s'], ['Ep at top', Ep.toFixed(2) + ' J'], ['Ek at bottom', Ek.toFixed(2) + ' J'], ['Efficiency', Math.round(100 * Ek / Ep) + ' %']]); api.status('Light gate: ' + meas.toFixed(2) + ' m/s. Press Record.'); } })(t0);
    }
    api.actions([
      { id: 'go', label: '▶ Release the trolley', main: true, fn: go },
      { id: 'rec', label: '➕ Record', fn: function () { if (!res) { api.status('Release the trolley first.'); return; } var v = api.vals();
        api.record({ set: SURF[v.s][0].split(' (')[0] + (v.m === '1.0' ? ', 1.00 kg' : ''), h: v.h, v: +res.v.toFixed(2), Ep: +res.Ep.toFixed(2), Ek: +res.Ek.toFixed(2), W: +(res.Ep - res.Ek).toFixed(2), eff: Math.round(100 * res.Ek / res.Ep) }); res = null; } }
    ]);
    api.onChange = function () { cancelAnimationFrame(raf); res = null; var v = api.vals(); draw(0, 0, +v.m * g * v.h, 0); };
    api.onShow = function () { api.onChange(); };
    api.status('Set the height, then release the trolley from rest.');
  }
})();
