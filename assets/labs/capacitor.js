/* Electricity laboratory: charging and discharging a capacitor · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  LABS.capacitor = {
    id: 'capacitor', title: 'Electricity laboratory: charge, current and capacitors',
    tags: ['Physics', 'Electricity', 'IGCSE', 'IB DP', 'A Level'],
    background: '<p><b>Electric current</b> is the rate of flow of charge: <b>I = Q ÷ t</b>, so charge Q = I t (coulombs). A <b>capacitor</b> stores charge on two plates separated by an insulator. The charge stored is proportional to the potential difference: <b>Q = C V</b>, where C is the capacitance in farads (F).</p>' +
      '<p>When a capacitor <b>discharges</b> through a resistor R, the current is large at first and falls as the capacitor empties: the p.d., current and charge all fall <b>exponentially</b>: V = V₀ e<sup>−t/RC</sup>. The <b>time constant τ = RC</b> is the time for the p.d. to fall to 37 % of its starting value; after about 5RC the capacitor is almost empty.</p>' +
      '<p>Charging is the mirror image: V = V₀(1 − e<sup>−t/RC</sup>). Energy stored = ½ C V².</p>',
    objectives: ['Record p.d. and current while a capacitor charges and discharges.', 'Find the time constant from a graph and compare it with RC.', 'Calculate charge stored (Q = CV) and charge flowed (area under I–t).', 'Explain the exponential shape.'],
    rq: 'How do the p.d. across a capacitor and the current change with time as it charges and discharges, and how does RC affect this?',
    hypPrompt: 'Predict how the current changes while a capacitor discharges through a resistor. Explain.',
    hypothesis: { marks: 2, points: [
      { re: [/decreas|fall|drop|less/], marks: 1, ok: 'Current falls.', miss: 'Say what happens to the current.' },
      { re: [/p\.?d|voltage|less charge|charge (falls|decreases)|exponential|slower/], marks: 1, ok: 'As the p.d. falls, the current falls.', miss: 'Explain: as charge leaves, the p.d. falls, so the current falls (I = V/R).' }] },
    variables: { iv: 'capacitance C and resistance R', dv: 'p.d. across the capacitor (V) and current (μA) against time', cv: ['the same supply p.d. (6.0 V)', 'start each discharge from fully charged'] },
    apparatus: ['Electrolytic capacitors 100, 470, 1000 μF', 'Resistors 10, 47, 100 kΩ', '6.0 V supply, two-way switch', 'Voltmeter (or data logger) and microammeter', 'Stopwatch'],
    safety: ['Connect electrolytic capacitors the right way round (+ to +) and do not exceed their voltage rating.', 'Large capacitors can stay charged: discharge them through a resistor before handling.'],
    method: ['Choose C and R. Press <b>Charge</b> and record V and I every few seconds.', 'When fully charged, press <b>Discharge</b> and record V and I with time.', 'Plot V against t and find the time for V to fall to 37 % (2.22 V). This is RC.', 'Repeat with other values of R and C.'],
    controls: [
      { id: 'C', label: 'Capacitance', type: 'select', value: '470', options: [['100', '100 μF'], ['470', '470 μF'], ['1000', '1000 μF']] },
      { id: 'R', label: 'Resistance', type: 'select', value: '47', options: [['10', '10 kΩ'], ['47', '47 kΩ'], ['100', '100 kΩ']] }
    ],
    columns: [{ key: 'run', label: 'Run', num: false, group: true }, { key: 't', label: 'Time', unit: 's', dp: 1 }, { key: 'V', label: 'p.d.', unit: 'V', dp: 2 }, { key: 'I', label: 'Current', unit: 'μA', dp: 1 }, { key: 'Q', label: 'Charge stored', unit: 'mC', dp: 3 }],
    graph: { x: 't', y: 'V', group: 'run' },
    hints: ['RC in seconds: kΩ × μF ÷ 1000 (e.g. 47 kΩ × 470 μF = 22.1 s).', '37 % of 6.0 V = 2.22 V; 63 % = 3.78 V when charging.', 'Q = C V: 470 μF × 6.0 V = 2.82 mC.', 'Plot ln V against t: a straight line with gradient −1/RC.'],
    analyse: [
      { id: 'tau', q: 'From your discharge graph for 470 μF and 47 kΩ, find the time for the p.d. to fall to 2.22 V. Compare with RC.', marks: 3, lines: 3, number: { value: 22.1, tol: 0.06, unit: 's', dp: 1, hint: 'Read the time at 2.22 V; RC = 47 000 × 470 × 10⁻⁶ = 22.1 s.' } },
      { id: 'q', q: 'Calculate the charge stored on the 1000 μF capacitor at 6.0 V, and the energy stored.', marks: 2, lines: 3, points: [
        { re: [/6 ?mc|0\.006|6 ?× ?10.?3|6\.0 ?mc/], marks: 1, ok: 'Q = 6.0 mC.', miss: 'Q = CV = 1000 × 10⁻⁶ × 6.0 = 6.0 × 10⁻³ C.' },
        { re: [/0\.018|18 ?mj|1\.8 ?× ?10.?2/], marks: 1, ok: 'E = 0.018 J.', miss: 'E = ½CV² = 0.5 × 0.001 × 36 = 0.018 J.' }] },
      { id: 'shape', q: 'Explain why the current is largest at the start of the discharge and falls more and more slowly.', marks: 3, lines: 4, points: [
        { re: [/p\.?d|voltage/], marks: 1, ok: 'Current depends on p.d.', miss: 'I = V/R: the current depends on the p.d.' },
        { re: [/charge (leaves|flows|decreases)|less charge|loses charge/], marks: 1, ok: 'Charge leaves, p.d. falls.', miss: 'As charge flows off, the p.d. falls.' },
        { re: [/proportional|exponential|rate.{0,30}(depends|proportional)|smaller current.{0,40}slower/], marks: 1, ok: 'Rate proportional to what is left: exponential.', miss: 'The rate of loss is proportional to the charge left, giving an exponential decay.' }] }
    ],
    evaluate: [{ id: 'ev', q: 'Why is it better to use a data logger than a stopwatch for a 100 μF capacitor with 10 kΩ?', marks: 2, lines: 3, points: [
      { re: [/1 ?s|one second|fast|quick|short time constant/], marks: 1, ok: 'RC is only 1 s.', miss: 'RC = 1 s: the discharge is too fast to time by hand.' },
      { re: [/reaction time|many readings|frequent|accurate/], marks: 1, ok: 'Reaction time; many readings.', miss: 'A logger avoids reaction time and takes many readings per second.' }] }],
    model: '<ul><li>Ideal capacitor and resistor, supply 6.0 V, meters with ±1 % reading error. V = V₀ e<sup>−t/RC</sup> on discharge, V = V₀(1 − e<sup>−t/RC</sup>) on charge; I = (V₀ − V)/R while charging, V/R while discharging.</li></ul>',
    setup: setup
  };
  function setup(api) {
    var V = 0, t = 0, mode = 'off', raf = 0, last = 0, hist = [], run = '';
    api.stage.innerHTML = '<svg viewBox="0 0 420 280" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="Capacitor circuit and a graph of p.d. against time" id="cp-sv"></svg>';
    var sv = api.stage.querySelector('#cp-sv');
    function RC() { var v = api.vals(); return +v.R * 1000 * +v.C * 1e-6; }
    function I() { var v = api.vals(); return (mode === 'charge' ? (6 - V) : mode === 'dis' ? V : 0) / (+v.R * 1000) * 1e6; }
    function draw() {
      var v = api.vals(), h = '<rect x="20" y="30" width="160" height="110" fill="none" stroke="#334155" stroke-width="3"/>';
      h += '<line x1="90" y1="22" x2="90" y2="38" stroke="#334155" stroke-width="4"/><line x1="100" y1="16" x2="100" y2="44" stroke="#334155" stroke-width="2"/><text x="95" y="12" font-size="10" text-anchor="middle">6.0 V</text>';
      h += '<rect x="5" y="70" width="30" height="30" fill="#f8fafc"/><line x1="10" y1="84" x2="30" y2="84" stroke="#334155" stroke-width="4"/><line x1="10" y1="92" x2="30" y2="92" stroke="#334155" stroke-width="4"/><text x="40" y="92" font-size="10">C = ' + v.C + ' μF</text>';
      h += '<rect x="150" y="70" width="20" height="40" rx="3" fill="#fef3c7" stroke="#92400e" stroke-width="2" filter="url(#vg-shadow)"/><text x="125" y="125" font-size="10">R = ' + v.R + ' kΩ</text>';
      var q = V / 6; h += '<text x="20" y="165" font-size="13" font-weight="700" fill="#1d4ed8">V = ' + V.toFixed(2) + ' V</text><text x="20" y="185" font-size="13" font-weight="700" fill="#dc2626">I = ' + I().toFixed(1) + ' μA</text><text x="20" y="205" font-size="12">t = ' + t.toFixed(1) + ' s · RC = ' + RC().toFixed(1) + ' s</text>';
      h += '<rect x="20" y="215" width="140" height="14" fill="#e5e7eb"/><rect x="20" y="215" width="' + (140 * q) + '" height="14" fill="#3b82f6"/><text x="20" y="245" font-size="10">charge stored</text>';
      var X0 = 220, Y0 = 250, W = 185, H = 200, tm = Math.max(5 * RC(), 5);
      h += '<line x1="' + X0 + '" y1="' + Y0 + '" x2="' + (X0 + W) + '" y2="' + Y0 + '" stroke="#334155"/><line x1="' + X0 + '" y1="' + Y0 + '" x2="' + X0 + '" y2="' + (Y0 - H) + '" stroke="#334155"/><text x="' + (X0 - 4) + '" y="' + (Y0 - H + 8) + '" font-size="9" text-anchor="end">6 V</text>';
      h += '<line x1="' + X0 + '" y1="' + (Y0 - 2.22 / 6 * H) + '" x2="' + (X0 + W) + '" y2="' + (Y0 - 2.22 / 6 * H) + '" stroke="#f59e0b" stroke-dasharray="4 3"/><text x="' + (X0 + W) + '" y="' + (Y0 - 2.22 / 6 * H - 3) + '" font-size="9" text-anchor="end">37 %</text>';
      if (hist.length > 1) h += '<polyline points="' + hist.map(function (p) { return (X0 + Math.min(1, p[0] / tm) * W).toFixed(1) + ',' + (Y0 - p[1] / 6 * H).toFixed(1); }).join(' ') + '" fill="none" stroke="#1d4ed8" stroke-width="2.5"/>';
      h += '<text x="' + (X0 + W / 2) + '" y="' + (Y0 + 16) + '" font-size="10" text-anchor="middle">time (0 to ' + tm.toFixed(0) + ' s)</text>';
      sv.innerHTML = h;
      api.readings([['p.d.', V.toFixed(2) + ' V'], ['Current', I().toFixed(1) + ' μA'], ['Time', t.toFixed(1) + ' s'], ['RC', RC().toFixed(1) + ' s']]);
    }
    function tick(now) {
      var dt = Math.min(0.05, (now - last) / 1000) * Math.max(1, RC() / 8) * (window.BV_SIMSPEED || 1); last = now;
      if (mode !== 'off') { var k = Math.exp(-dt / RC()); V = mode === 'charge' ? 6 - (6 - V) * k : V * k; t += dt; if (!hist.length || t - hist[hist.length - 1][0] > RC() / 40) hist.push([t, V]); }
      draw(); raf = requestAnimationFrame(tick);
    }
    var nm = function (w) { var v = api.vals(); return w + ' ' + v.C + ' μF, ' + v.R + ' kΩ'; };
    api.actions([
      { id: 'ch', label: '🔋 Charge', main: true, fn: function () { mode = 'charge'; t = 0; hist = [[0, V]]; run = nm('charge'); api.status('Charging. Record V and I every few seconds.'); } },
      { id: 'dc', label: '⬇ Discharge', fn: function () { mode = 'dis'; t = 0; hist = [[0, V]]; run = nm('discharge'); api.status('Discharging through R. Record V and I.'); } },
      { id: 'rec', label: '➕ Record', fn: function () { if (mode === 'off') { api.status('Charge or discharge first.'); return; } var v = api.vals(), e = 1 + (Math.random() - 0.5) * 0.02; api.record({ run: run, t: +t.toFixed(1), V: +(V * e).toFixed(2), I: +(I() * e).toFixed(1), Q: +(+v.C * 1e-3 * V).toFixed(3) }); } }
    ]);
    api.onChange = function () { mode = 'off'; V = 0; t = 0; hist = []; }; api.onShow = draw; api.status('Press Charge to start.'); last = performance.now(); raf = requestAnimationFrame(tick);
  }
})();
