/* Homeostasis laboratory: blood glucose, insulin and glucagon · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  LABS.glucose = {
    id: 'glucose', title: 'Homeostasis laboratory: controlling blood glucose',
    tags: ['Biology', 'Human physiology', 'Homeostasis', 'MYP 4–5', 'IGCSE', 'IB DP', 'A Level', 'Kenya CBE'],
    background: '<p><b>Homeostasis</b> keeps internal conditions within narrow limits. Blood glucose is normally about <b>4–6 mmol/L</b> when fasting (about 72–108 mg/dL).</p>' +
      '<p>After a meal, glucose rises. β cells in the <b>pancreas</b> (islets of Langerhans) release <b>insulin</b>. Insulin makes liver and muscle cells take up glucose and store it as <b>glycogen</b>, so blood glucose falls. When glucose falls (fasting, exercise), α cells release <b>glucagon</b>, which makes the liver break glycogen down into glucose. This is <b>negative feedback</b>: a change triggers a response that reverses it.</p>' +
      '<p>In <b>type 1 diabetes</b> the β cells are destroyed, so little or no insulin is made; people inject insulin. In <b>type 2 diabetes</b> cells respond less to insulin (insulin resistance). Both lead to high blood glucose.</p>',
    objectives: ['Describe how insulin and glucagon keep blood glucose within limits by negative feedback.', 'Interpret glucose and hormone graphs after a meal and during exercise.', 'Compare a healthy person with type 1 and type 2 diabetes.', 'Explain how injected insulin is used to manage type 1 diabetes.'],
    rq: 'How does the body keep blood glucose concentration within limits after a meal and during exercise, and what changes in diabetes?',
    hypPrompt: 'Predict how blood glucose and insulin change in the two hours after a sugary drink in a healthy person.',
    hypothesis: { marks: 2, points: [
      { re: [/rise|increase|go(es)? up/], marks: 1, ok: 'Glucose rises first.', miss: 'Say glucose rises after the drink.' },
      { re: [/insulin.{0,60}(rise|increase|released|secret)|(fall|return|back).{0,30}normal/], marks: 1, ok: 'Insulin brings it back.', miss: 'Say insulin is released and glucose returns to normal.' }] },
    variables: { iv: 'the person (healthy, type 1, type 2), meal size, exercise, insulin injection', dv: 'blood glucose concentration (mmol/L) over time', cv: ['start after an overnight fast', 'measure at the same intervals', 'the same meal for each comparison'] },
    apparatus: ['Glucose meter and test strips (simulated)', 'Glucose drink (glucose tolerance test) or a meal', 'Timer'],
    safety: ['In a real class glucose is measured only by trained staff with clean lancets. Never share lancets.', 'This simulation is not medical advice.'],
    method: ['Choose the person. Press <b>Start the day</b>: they begin fasting at 5 mmol/L.', 'Give a meal or a glucose drink, and record glucose every 15 minutes with <b>Record</b>.', 'Try exercise, and for type 1 diabetes try an insulin injection before the meal.', 'Plot glucose against time for each person and compare peaks and how fast glucose returns to normal.'],
    controls: [
      { id: 'who', label: 'Person', type: 'select', value: 'healthy', options: [['healthy', 'Healthy'], ['t1', 'Type 1 diabetes (no insulin made)'], ['t2', 'Type 2 diabetes (insulin resistance)']] },
      { id: 'meal', label: 'Carbohydrate in meal', type: 'range', min: 25, max: 100, step: 25, value: 75, unit: 'g' }
    ],
    columns: [
      { key: 'who', label: 'Person', num: false, group: true }, { key: 't', label: 'Time', unit: 'min', dp: 0 }, { key: 'g', label: 'Glucose', unit: 'mmol/L', dp: 1 },
      { key: 'ins', label: 'Insulin', unit: 'relative', dp: 1 }, { key: 'gcg', label: 'Glucagon', unit: 'relative', dp: 1 }, { key: 'ev', label: 'Event', num: false }
    ],
    graph: { x: 't', y: 'g', group: 'who' },
    hints: ['Normal range: about 4–6 mmol/L when fasting and below about 7.8 mmol/L two hours after a glucose drink.', 'Insulin rises soon after glucose rises; glucagon rises when glucose falls.', 'Type 1: no insulin, so glucose stays high. Type 2: insulin is made but works less well.', 'Exercise uses glucose in muscles, so blood glucose falls.'],
    analyse: [
      { id: 'peak', q: 'Compare the peak glucose and the time to return below 7.8 mmol/L for the healthy person and the person with type 1 diabetes.', marks: 3, lines: 4, points: [
        { re: [/higher|greater|bigger/], marks: 1, ok: 'Type 1 peak is higher.', miss: 'Say which peak is higher.' },
        { re: [/longer|slower|does not return|stays high|never/], marks: 1, ok: 'Stays high much longer.', miss: 'Compare how long it stays high.' },
        { re: [/\d+(\.\d)? ?mmol|\d+ ?min/], marks: 1, ok: 'Values quoted.', miss: 'Quote values from your results.' }] },
      { id: 'nf', q: 'Use your results to explain why blood glucose control is an example of negative feedback.', marks: 3, lines: 4, points: [
        { re: [/rise|increase|high/], marks: 1, ok: 'A rise is detected.', miss: 'Start with the change: glucose rises.' },
        { re: [/insulin/], marks: 1, ok: 'Insulin released.', miss: 'Say the pancreas releases insulin.' },
        { re: [/(fall|decrease|back|return|reverse).{0,40}(normal|set point|range)?|reverses?/], marks: 1, ok: 'The change is reversed.', miss: 'Finish: the response brings glucose back down, reversing the change.' }] },
      { id: 'mg', q: 'Convert a glucose reading of 11.1 mmol/L to mg/dL. (1 mmol/L of glucose = 18 mg/dL.)', marks: 1, lines: 1, number: { value: 200, tol: 0.02, unit: 'mg/dL', dp: 0 } }
    ],
    evaluate: [
      { id: 'lim', q: 'Give two ways this model is simpler than a real person, and one reason why real readings vary.', marks: 3, lines: 4, points: [
        { re: [/adrenaline|cortisol|other hormones|liver|kidney|stress|sleep|fat|protein|fibre|type of food/], marks: 1, ok: 'Other factors.', miss: 'Name a missing factor: adrenaline, stress, the type of food (fibre, fat).' },
        { re: [/one (meal|person)|average|same every time|no individual|people differ|age|weight|body mass/], marks: 1, ok: 'People differ.', miss: 'Say real people differ (body mass, fitness, age).' },
        { re: [/meter|strip|accura|error|±|uncertain|finger/], marks: 1, ok: 'Meter accuracy.', miss: 'Mention meter accuracy (about ±15 %) or sampling technique.' }] }
    ],
    model: '<ul><li>A compartment model: glucose enters from the gut over about 60–90 minutes after a meal; insulin secretion rises with glucose above 5 mmol/L and increases uptake; glucagon releases glucose from the liver below 4.5 mmol/L.</li><li>Type 1: insulin secretion is zero unless injected. Type 2: insulin is made but its effect is reduced to 25 % and released more slowly. Exercise adds glucose uptake by muscle. Values are typical teaching values, not for diagnosis.</li></ul>',
    setup: setup
  };

  function setup(api) {
    api.stage.innerHTML = '<svg viewBox="0 0 420 300" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="Blood glucose graph over the day with insulin and glucagon" id="gc-sv"></svg>';
    var sv = api.stage.querySelector('#gc-sv'), S, raf = 0, last = 0, running = false, events = [];
    function reset() { S = { t: 0, g: 5, gut: 0, ins: 1, gcg: 0.2, ex: 0, inj: 0, hist: [] }; events = []; }
    reset();
    function step(h) {
      var v = api.vals(), sens = v.who === 't2' ? 0.25 : 1;
      var target = v.who === 't1' ? 0 : Math.max(0, 1 + 1.5 * (S.g - 5));
      S.ins += (target + S.inj * 5 - S.ins) * h / (v.who === 't2' ? 30 : 16); S.inj = Math.max(0, S.inj - h / 150);
      S.gcg += (Math.max(0, 1 + 2.5 * (4.5 - S.g)) - S.gcg) * h / 10;
      var absorb = S.gut * h / 35; S.gut -= absorb;
      var uptake = (0.012 * S.ins * sens + 0.002 + S.ex * 0.012) * S.g * h, release = (0.065 + 0.03 * S.gcg) * h * (S.g < 7 ? 1 : 0.5);
      S.g = Math.max(2.2, S.g + absorb * 0.25 - uptake + release);
      S.t += h; if (S.ex > 0) S.ex = Math.max(0, S.ex - h / 45);
    }
    function draw() {
      var X0 = 50, Y0 = 250, W = 350, H = 200, gy = function (g) { return Y0 - g / 20 * H; }, tx = function (t) { return X0 + t / 360 * W; };
      var h = '<rect x="' + X0 + '" y="' + gy(6) + '" width="' + W + '" height="' + (gy(4) - gy(6)) + '" fill="#bbf7d0" opacity=".6"/><text x="' + (X0 + W - 4) + '" y="' + (gy(6) - 4) + '" font-size="10" text-anchor="end" fill="#15803d">normal fasting 4–6</text>';
      h += '<line x1="' + X0 + '" y1="' + gy(7.8) + '" x2="' + (X0 + W) + '" y2="' + gy(7.8) + '" stroke="#f59e0b" stroke-dasharray="5 4"/>';
      h += '<line x1="' + X0 + '" y1="' + Y0 + '" x2="' + (X0 + W) + '" y2="' + Y0 + '" stroke="#334155"/><line x1="' + X0 + '" y1="' + Y0 + '" x2="' + X0 + '" y2="' + (Y0 - H) + '" stroke="#334155"/>';
      for (var g = 0; g <= 20; g += 5) h += '<text x="' + (X0 - 6) + '" y="' + (gy(g) + 4) + '" font-size="10" text-anchor="end">' + g + '</text>';
      for (var t = 0; t <= 360; t += 60) h += '<text x="' + tx(t) + '" y="' + (Y0 + 14) + '" font-size="10" text-anchor="middle">' + t + '</text>';
      h += '<text x="' + (X0 + W / 2) + '" y="' + (Y0 + 30) + '" font-size="11" text-anchor="middle">time (min)</text><text x="14" y="' + (Y0 - H / 2) + '" font-size="11" transform="rotate(-90 14 ' + (Y0 - H / 2) + ')" text-anchor="middle">glucose (mmol/L)</text>';
      if (S.hist.length > 1) {
        h += '<polyline points="' + S.hist.map(function (q) { return tx(q[0]).toFixed(1) + ',' + gy(q[1]).toFixed(1); }).join(' ') + '" fill="none" stroke="#dc2626" stroke-width="3"/>';
        h += '<polyline points="' + S.hist.map(function (q) { return tx(q[0]).toFixed(1) + ',' + (Y0 - Math.min(10, q[2]) / 10 * 60).toFixed(1); }).join(' ') + '" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="4 3"/>';
        h += '<polyline points="' + S.hist.map(function (q) { return tx(q[0]).toFixed(1) + ',' + (Y0 - Math.min(10, q[3]) / 10 * 60).toFixed(1); }).join(' ') + '" fill="none" stroke="#16a34a" stroke-width="2" stroke-dasharray="2 3"/>';
      }
      events.forEach(function (e) { h += '<line x1="' + tx(e[0]) + '" y1="' + (Y0 - H) + '" x2="' + tx(e[0]) + '" y2="' + Y0 + '" stroke="#94a3b8" stroke-dasharray="2 3"/><text x="' + (tx(e[0]) + 3) + '" y="' + (Y0 - H + 12) + '" font-size="10" fill="#475569">' + e[1] + '</text>'; });
      h += '<text x="60" y="28" font-size="11" fill="#dc2626">— glucose</text><text x="150" y="28" font-size="11" fill="#2563eb">- - insulin</text><text x="240" y="28" font-size="11" fill="#16a34a">··· glucagon</text>';
      sv.innerHTML = h;
      api.readings([['Time', Math.round(S.t) + ' min'], ['Glucose', S.g.toFixed(1) + ' mmol/L'], ['Insulin', S.ins.toFixed(1)], ['Glucagon', S.gcg.toFixed(1)]]);
    }
    function tick(now) {
      var dt = Math.min(0.1, (now - last) / 1000) * 30 * (window.BV_SIMSPEED || 1); last = now;
      if (running) { for (var i = 0; i < 6; i++) step(dt / 6); if (!S.hist.length || S.t - S.hist[S.hist.length - 1][0] >= 2) S.hist.push([S.t, S.g, S.ins, S.gcg]); if (S.t >= 360) { running = false; api.status('Six hours done.'); } }
      draw(); raf = requestAnimationFrame(tick);
    }
    function ev(lab) { events.push([S.t, lab]); }
    api.actions([
      { id: 'go', label: '▶ Start the day', main: true, fn: function () { reset(); running = true; api.status('Fasting at 5 mmol/L. One second = 30 minutes. Give a meal when ready.'); } },
      { id: 'meal', label: '🍚 Eat the meal', fn: function () { if (!running) { api.status('Start the day first.'); return; } S.gut += api.vals().meal; ev('meal'); } },
      { id: 'ex', label: '🏃 Exercise (30 min)', fn: function () { if (!running) return; S.ex = 1; ev('exercise'); } },
      { id: 'inj', label: '💉 Inject insulin', fn: function () { if (!running) return; S.inj = 1; ev('insulin'); } },
      { id: 'pause', label: '⏸ Pause / resume', fn: function () { running = !running; } },
      { id: 'rec', label: '➕ Record', fn: function () { var names = { healthy: 'healthy', t1: 'type 1', t2: 'type 2' }, e = events.length ? events[events.length - 1][1] : '—'; api.record({ who: names[api.vals().who], t: Math.round(S.t), g: +(S.g * (1 + (Math.random() - 0.5) * 0.04)).toFixed(1), ins: +S.ins.toFixed(1), gcg: +S.gcg.toFixed(1), ev: e }); } }
    ]);
    api.onChange = function (v, id) { if (id === 'who') { running = false; reset(); } };
    api.onShow = draw;
    api.status('Choose the person and press Start the day.');
    last = performance.now(); raf = requestAnimationFrame(tick);
  }
})();
