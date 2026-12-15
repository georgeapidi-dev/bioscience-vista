/* Electricity laboratory: series and parallel circuits · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  LABS.seriesparallel = {
    id: 'seriesparallel', title: 'Electricity laboratory: series and parallel circuits',
    tags: ['Physics', 'Electricity', 'MYP 1–5', 'IGCSE', 'IB DP', 'Kenya CBE'],
    background: '<p>In a <b>series</b> circuit there is one path. The <b>current is the same</b> everywhere, the supply p.d. is <b>shared</b> between the components (V = V₁ + V₂ + …) and the total resistance is the sum: <b>R = R₁ + R₂ + …</b>. Adding bulbs makes each one dimmer; if one breaks, they all go out.</p>' +
      '<p>In a <b>parallel</b> circuit each branch is connected across the supply, so <b>each branch has the full p.d.</b> The current from the supply <b>splits</b> between the branches (I = I₁ + I₂ + …) and the total resistance is <b>less</b> than the smallest branch: 1/R = 1/R₁ + 1/R₂ + … Bulbs stay bright, and one can be switched off without the others. House lighting is wired in parallel.</p>',
    objectives: ['Measure current with an ammeter (in series) and p.d. with a voltmeter (in parallel).', 'Find the rules for current and p.d. in series and parallel circuits.', 'Calculate the total resistance of resistors in series and in parallel.', 'Explain why homes are wired in parallel.'],
    rq: 'How are current and potential difference shared in series and parallel circuits?',
    hypPrompt: 'Predict what happens to the brightness of the bulbs when you add a second bulb in series, and in parallel.',
    hypothesis: { marks: 2, points: [{ re: [/series.{0,40}dimmer|dimmer.{0,40}series/], marks: 1, ok: 'Series: dimmer.', miss: 'Series: both bulbs are dimmer.' }, { re: [/parallel.{0,40}(same|bright)|(same|bright).{0,40}parallel/], marks: 1, ok: 'Parallel: same brightness.', miss: 'Parallel: each bulb is as bright as one alone.' }] },
    variables: { iv: 'circuit type and the resistors', dv: 'currents (A) and p.d.s (V)', cv: ['the same 6.0 V supply', 'the same resistors', 'meters zeroed'] },
    apparatus: ['6.0 V supply', 'Resistors 10 Ω, 20 Ω, 30 Ω (or bulbs)', 'Ammeters and a voltmeter', 'Connecting leads and a switch'],
    safety: ['Low voltage only. Switch off between changes; resistors can get hot.'],
    method: ['Choose series or parallel and the two resistors. Press <b>Switch on</b>.', 'Read the supply current I and the currents and p.d.s for R₁ and R₂. Record.', 'Repeat with other resistors and with the other circuit type.', 'Check: series V₁ + V₂ = 6.0 V; parallel I₁ + I₂ = I.'],
    controls: [
      { id: 'type', label: 'Circuit', type: 'select', value: 'series', options: [['series', 'Series'], ['parallel', 'Parallel']] },
      { id: 'R1', label: 'R₁', type: 'select', value: '10', options: [['10', '10 Ω'], ['20', '20 Ω'], ['30', '30 Ω']] },
      { id: 'R2', label: 'R₂', type: 'select', value: '20', options: [['10', '10 Ω'], ['20', '20 Ω'], ['30', '30 Ω']] }
    ],
    columns: [{ key: 'type', label: 'Circuit', num: false, group: true }, { key: 'R1', label: 'R₁', unit: 'Ω', dp: 0 }, { key: 'R2', label: 'R₂', unit: 'Ω', dp: 0 }, { key: 'I', label: 'Supply current I', unit: 'A', dp: 3 }, { key: 'I1', label: 'I₁', unit: 'A', dp: 3 }, { key: 'I2', label: 'I₂', unit: 'A', dp: 3 }, { key: 'V1', label: 'V₁', unit: 'V', dp: 2 }, { key: 'V2', label: 'V₂', unit: 'V', dp: 2 }, { key: 'Rt', label: 'Total R = 6.0 ÷ I', unit: 'Ω', dp: 1 }],
    graph: { x: 'R2', y: 'I', group: 'type' },
    hints: ['Series: I is the same; V₁ + V₂ = 6.0 V; R = R₁ + R₂.', 'Parallel: V₁ = V₂ = 6.0 V; I = I₁ + I₂; 1/R = 1/R₁ + 1/R₂.', 'Total resistance = supply p.d. ÷ supply current.'],
    analyse: [
      { id: 'ser', q: 'For 10 Ω and 20 Ω in series, calculate the current and the p.d. across the 20 Ω resistor.', marks: 2, lines: 3, points: [{ re: [/0\.2\b|0\.20/], marks: 1, ok: 'I = 0.20 A.', miss: 'I = 6.0 ÷ 30 = 0.20 A.' }, { re: [/4(\.0)? ?v/], marks: 1, ok: 'V = 4.0 V.', miss: 'V = 0.20 × 20 = 4.0 V.' }] },
      { id: 'par', q: 'Calculate the total resistance of 10 Ω and 20 Ω in parallel.', marks: 2, lines: 2, number: { value: 6.67, tol: 0.02, unit: 'Ω', dp: 2, hint: '1/R = 1/10 + 1/20.' } },
      { id: 'home', q: 'Use your results to explain why houses are wired in parallel.', marks: 2, lines: 3, points: [{ re: [/full|same (p\.?d|voltage)|230|each.{0,30}(p\.?d|voltage)/], marks: 1, ok: 'Each gets the full p.d.', miss: 'Each appliance gets the full mains p.d.' }, { re: [/independent|switch.{0,30}(separately|on its own|without)|one fails|others (still|keep)/], marks: 1, ok: 'Switched independently.', miss: 'Each can be switched on and off without affecting the others.' }] }
    ],
    evaluate: [{ id: 'ev', q: 'In parallel, I₁ + I₂ was very slightly different from I. Suggest why.', marks: 2, lines: 3, points: [{ re: [/meter|ammeter.{0,30}(error|resistance|precision|resolution)|resolution|round/], marks: 1, ok: 'Meter resolution or resistance.', miss: 'Ammeter resolution or its own small resistance.' }, { re: [/wire|lead|contact|tolerance|warm/], marks: 1, ok: 'Leads, contacts or resistor tolerance.', miss: 'Resistance of leads and contacts, or resistor tolerance.' }] }],
    model: '<ul><li>Ideal 6.0 V supply with 0.2 Ω internal resistance; resistors exact; meters read to 0.001 A and 0.01 V.</li></ul>',
    setup: setup
  };
  function setup(api) {
    var on = false;
    api.stage.innerHTML = '<svg viewBox="0 0 420 260" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="A series or parallel circuit with meters" id="sp-sv"></svg>';
    var sv = api.stage.querySelector('#sp-sv');
    function calc() { var v = api.vals(), a = +v.R1, b = +v.R2, r = 0.2, R = v.type === 'series' ? a + b : a * b / (a + b), I = 6 / (R + r), Vt = I * R;
      return v.type === 'series' ? { I: I, I1: I, I2: I, V1: I * a, V2: I * b, R: R } : { I: I, I1: Vt / a, I2: Vt / b, V1: Vt, V2: Vt, R: R }; }
    function meter(x, y, t, val, col) { return '<circle cx="' + x + '" cy="' + y + '" r="16" fill="#fff" stroke="' + col + '" stroke-width="2.5"/><text x="' + x + '" y="' + (y + 5) + '" font-size="13" font-weight="700" text-anchor="middle" fill="' + col + '">' + t + '</text>' + (on ? '<text x="' + x + '" y="' + (y + 32) + '" font-size="11" text-anchor="middle">' + val + '</text>' : ''); }
    function res(x, y, w, hgt, lab, glow) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hgt + '" fill="' + (on ? 'rgba(250,204,21,' + glow + ')' : '#fff') + '" stroke="#334155" stroke-width="2.5"/><text x="' + (x + w / 2) + '" y="' + (y + hgt / 2 + 4) + '" font-size="11" text-anchor="middle">' + lab + '</text>'; }
    function draw() {
      var v = api.vals(), c = calc(), s = v.type === 'series', h = '<line x1="40" y1="40" x2="380" y2="40" stroke="#334155" stroke-width="3"/><line x1="40" y1="40" x2="40" y2="220" stroke="#334155" stroke-width="3"/><line x1="380" y1="40" x2="380" y2="220" stroke="#334155" stroke-width="3"/><line x1="40" y1="220" x2="190" y2="220" stroke="#334155" stroke-width="3"/><line x1="230" y1="220" x2="380" y2="220" stroke="#334155" stroke-width="3"/>';
      h += '<line x1="200" y1="205" x2="200" y2="235" stroke="#334155" stroke-width="4"/><line x1="212" y1="210" x2="212" y2="230" stroke="#334155" stroke-width="2"/><text x="206" y="252" font-size="10" text-anchor="middle">6.0 V</text>';
      h += meter(40, 130, 'A', c.I.toFixed(3) + ' A', '#dc2626');
      if (s) { h += res(120, 28, 60, 24, 'R₁ ' + v.R1 + ' Ω', Math.min(1, c.V1 / 6)) + res(250, 28, 60, 24, 'R₂ ' + v.R2 + ' Ω', Math.min(1, c.V2 / 6)); h += '<path d="M120 40 L120 80 M180 40 L180 80" stroke="#64748b" stroke-dasharray="4 3"/>' + meter(150, 90, 'V', c.V1.toFixed(2) + ' V', '#1d4ed8') + '<path d="M250 40 L250 80 M310 40 L310 80" stroke="#64748b" stroke-dasharray="4 3"/>' + meter(280, 90, 'V', c.V2.toFixed(2) + ' V', '#1d4ed8'); }
      else { h += '<line x1="120" y1="40" x2="120" y2="160" stroke="#334155" stroke-width="3"/><line x1="300" y1="40" x2="300" y2="160" stroke="#334155" stroke-width="3"/><line x1="120" y1="100" x2="300" y2="100" stroke="#334155" stroke-width="3"/><line x1="120" y1="160" x2="300" y2="160" stroke="#334155" stroke-width="3"/>';
        h += res(180, 88, 60, 24, 'R₁ ' + v.R1 + ' Ω', Math.min(1, c.I1 / 0.6)) + res(180, 148, 60, 24, 'R₂ ' + v.R2 + ' Ω', Math.min(1, c.I2 / 0.6)) + meter(150, 100, 'A', 'I₁ ' + c.I1.toFixed(3), '#dc2626') + meter(150, 160, 'A', 'I₂ ' + c.I2.toFixed(3), '#dc2626') + meter(340, 130, 'V', c.V1.toFixed(2) + ' V', '#1d4ed8'); }
      if (!on) h += '<text x="210" y="140" font-size="13" text-anchor="middle" fill="#64748b">switch off</text>';
      sv.innerHTML = h;
      api.readings(on ? [['Supply current', c.I.toFixed(3) + ' A'], ['I₁', c.I1.toFixed(3) + ' A'], ['I₂', c.I2.toFixed(3) + ' A'], ['V₁', c.V1.toFixed(2) + ' V'], ['V₂', c.V2.toFixed(2) + ' V']] : [['Circuit', 'off']]);
    }
    api.actions([
      { id: 'on', label: '🔌 Switch on / off', main: true, fn: function () { on = !on; draw(); } },
      { id: 'rec', label: '➕ Record', fn: function () { if (!on) { api.status('Switch on first.'); return; } var v = api.vals(), c = calc(); api.record({ type: v.type, R1: +v.R1, R2: +v.R2, I: +c.I.toFixed(3), I1: +c.I1.toFixed(3), I2: +c.I2.toFixed(3), V1: +c.V1.toFixed(2), V2: +c.V2.toFixed(2), Rt: +(6 / c.I).toFixed(1) }); } }
    ]);
    api.onChange = draw; api.onShow = draw; api.status('Choose the circuit and switch on.'); draw();
  }
})();
