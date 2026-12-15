/* Human reproduction laboratory: hormones of the menstrual cycle · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  // relative hormone levels by day (0–28) for a typical 28-day cycle, smooth teaching curves
  function g(d, mu, s, h) { return h * Math.exp(-Math.pow((d - mu) / s, 2) / 2); }
  function lev(day, mode) {
    var d = day % 28, preg = mode === 'preg' && day >= 21, pill = mode === 'pill';
    var fsh = pill ? 0.15 : 0.35 + g(d, 2, 3, 0.35) + g(d, 13.5, 0.8, 0.55) + (d > 25 ? (d - 25) * 0.08 : 0);
    var lh = pill ? 0.1 : 0.2 + g(d, 13.5, 0.7, 2.6);
    var oe = pill ? 0.35 : 0.2 + g(d, 12, 2.2, 1.3) + g(d, 21, 3, 0.55);
    var pr = pill ? 0.6 : 0.05 + g(d, 21, 3, 1.6);
    if (preg) { oe = 0.2 + g(21, 21, 3, 0.55) + (day - 21) * 0.05; pr = 1.65 + (day - 21) * 0.04; fsh = 0.2; lh = 0.15; }
    if (preg && day >= 28) { fsh = 0.15; lh = 0.1; }
    var lining = pill ? 1.5 : (d < 5 ? 3 - d * 0.5 : d < 14 ? 1 + (d - 5) * 0.35 : 4.2 + (d < 26 ? (d - 14) * 0.08 : 1 - (d - 26) * 0.6));
    if (preg && day >= 21) lining = 5.2;
    return { fsh: fsh, lh: lh, oe: oe, pr: pr, lining: Math.max(1, lining), mens: !pill && !preg && d < 5 || (pill && d >= 21), ov: !pill && Math.abs(d - 14) < 0.6 && !(mode === 'preg' && day > 28) };
  }
  LABS.menstrual = {
    id: 'menstrual', title: 'Human reproduction laboratory: hormones of the menstrual cycle',
    tags: ['Biology', 'Human physiology', 'Reproduction', 'MYP 3–5', 'IGCSE', 'IB DP', 'A Level', 'Kenya CBE'],
    background: '<p>The menstrual cycle lasts about 28 days and is controlled by four hormones:</p><ul>' +
      '<li><b>FSH</b> (follicle-stimulating hormone, from the pituitary) makes a follicle and its egg mature in the ovary and stimulates oestrogen release.</li>' +
      '<li><b>Oestrogen</b> (from the ovary) builds up the uterus lining, inhibits FSH and, at a high level, triggers a surge of LH.</li>' +
      '<li><b>LH</b> (luteinising hormone, pituitary) surges at about day 14 and causes <b>ovulation</b>; the follicle becomes the corpus luteum.</li>' +
      '<li><b>Progesterone</b> (corpus luteum) keeps the lining thick and inhibits FSH and LH. If there is no pregnancy, the corpus luteum breaks down, progesterone falls and the lining is shed: <b>menstruation</b>.</li></ul>' +
      '<p>If an embryo implants, it releases hCG, which keeps the corpus luteum (and so progesterone) going. The combined contraceptive pill contains oestrogen and progesterone, which inhibit FSH and LH so no egg matures and there is no ovulation.</p>',
    objectives: ['Read hormone levels across the cycle from a graph.', 'Link each hormone to its source and effect.', 'Explain the negative and positive feedback that control the cycle.', 'Explain what changes in pregnancy and with the contraceptive pill.'],
    rq: 'How do FSH, LH, oestrogen and progesterone interact to control the menstrual cycle?',
    hypPrompt: 'Predict which hormone peaks just before ovulation, and what happens to progesterone if the egg is not fertilised.',
    hypothesis: { marks: 2, points: [
      { re: [/\blh\b|luteinising/], marks: 1, ok: 'LH peaks before ovulation.', miss: 'Name the hormone that surges before ovulation (LH).' },
      { re: [/progesterone.{0,40}(fall|drop|decrease)|(fall|drop).{0,40}progesterone/], marks: 1, ok: 'Progesterone falls.', miss: 'Say progesterone falls if there is no pregnancy.' }] },
    variables: { iv: 'day of the cycle; scenario (normal, pregnancy, contraceptive pill)', dv: 'relative levels of FSH, LH, oestrogen and progesterone; thickness of the uterus lining', cv: ['a regular 28-day cycle', 'the same individual'] },
    apparatus: ['Hormone data from blood tests (modelled teaching curves)', 'Graph paper'],
    safety: ['This is a model. Real cycles vary from about 21 to 35 days. Seek medical advice about health questions.'],
    method: ['Press <b>Play the cycle</b>, or move the day slider.', 'At days 1, 7, 12, 14, 18, 21, 26 and 28 press <b>Record</b>.', 'Switch the scenario to pregnancy, then to the contraceptive pill, and compare.', 'Plot all four hormones against day on one graph and mark ovulation and menstruation.'],
    controls: [
      { id: 'day', label: 'Day', type: 'range', min: 1, max: 42, step: 1, value: 1, unit: '' },
      { id: 'mode', label: 'Scenario', type: 'select', value: 'normal', options: [['normal', 'Normal cycles'], ['preg', 'Pregnancy (egg fertilised in cycle 1)'], ['pill', 'Combined contraceptive pill']] }
    ],
    columns: [{ key: 'mode', label: 'Scenario', num: false, group: true }, { key: 'day', label: 'Day', dp: 0 }, { key: 'fsh', label: 'FSH', dp: 2 }, { key: 'lh', label: 'LH', dp: 2 }, { key: 'oe', label: 'Oestrogen', dp: 2 }, { key: 'pr', label: 'Progesterone', dp: 2 }, { key: 'lin', label: 'Lining', unit: 'mm', dp: 1 }],
    graph: { x: 'day', y: 'lh', group: 'mode' },
    hints: ['Use the y-axis menu on the Results graph to switch between hormones.', 'Rising oestrogen → LH surge → ovulation about 1 day later.', 'Progesterone high = lining kept. Progesterone falls = menstruation.', 'Pill: oestrogen and progesterone stay steady, so FSH and LH stay low.'],
    analyse: [
      { id: 'ov', q: 'On which day does ovulation happen, and which hormone causes it?', marks: 2, lines: 2, points: [
        { re: [/1[34]/], marks: 1, ok: 'Day 14.', miss: 'Give the day (about 14).' }, { re: [/\blh\b|luteinising/], marks: 1, ok: 'LH surge.', miss: 'Name LH.' }] },
      { id: 'fb', q: 'Explain one example of negative feedback in the cycle.', marks: 3, lines: 4, points: [
        { re: [/progesterone|oestrogen|estrogen/], marks: 1, ok: 'Names the ovarian hormone.', miss: 'Name oestrogen or progesterone.' },
        { re: [/inhibit|reduce|stop|lower|suppress/], marks: 1, ok: 'Inhibits.', miss: 'Say it inhibits the pituitary hormone.' },
        { re: [/\bfsh\b|\blh\b/], marks: 1, ok: 'FSH or LH.', miss: 'Name FSH or LH.' }] },
      { id: 'pill', q: 'Use your results to explain how the combined pill prevents pregnancy.', marks: 3, lines: 4, points: [
        { re: [/oestrogen|estrogen|progesterone/], marks: 1, ok: 'Contains oestrogen and progesterone.', miss: 'Say what the pill contains.' },
        { re: [/(fsh|lh).{0,40}(low|inhibit|stay|suppress)|inhibit.{0,30}(fsh|lh)/], marks: 1, ok: 'FSH and LH kept low.', miss: 'FSH and LH stay low.' },
        { re: [/no (egg|ovulation)|not (mature|released)|ovulation (does not|doesn.t)/], marks: 1, ok: 'No ovulation.', miss: 'So no egg matures or is released.' }] }
    ],
    evaluate: [{ id: 'ev', q: 'Give two reasons why real hormone data would look different from this model.', marks: 2, lines: 3, points: [
      { re: [/vary|differ|irregular|individual|21|35|length/], marks: 1, ok: 'Cycles vary.', miss: 'Cycle length and hormone levels vary between people and months.' },
      { re: [/measure|blood test|pulse|daily|error|units/], marks: 1, ok: 'Measurement.', miss: 'Hormones are released in pulses and blood tests are not daily.' }] }],
    model: '<ul><li>Smooth teaching curves (relative units, not concentrations) for a 28-day cycle with ovulation on day 14. Pregnancy: hCG maintains the corpus luteum, so progesterone stays high and there is no menstruation. Pill: steady synthetic oestrogen and progestogen for 21 days, then a 7-day break with a withdrawal bleed.</li></ul>',
    setup: setup
  };
  function setup(api) {
    var raf = 0, playing = false, last = 0;
    api.stage.innerHTML = '<svg viewBox="0 0 420 300" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="Hormone levels and uterus lining over the menstrual cycle" id="mc-sv"></svg>';
    var sv = api.stage.querySelector('#mc-sv'), C = { fsh: '#2563eb', lh: '#16a34a', oe: '#db2777', pr: '#f59e0b' };
    function draw() {
      var v = api.vals(), X0 = 40, W = 360, Y0 = 190, H = 150, x = function (d) { return X0 + (d - 1) / 41 * W; }, y = function (q) { return Y0 - q / 3 * H; };
      var h = '<line x1="' + X0 + '" y1="' + Y0 + '" x2="' + (X0 + W) + '" y2="' + Y0 + '" stroke="#334155"/>';
      ['fsh', 'lh', 'oe', 'pr'].forEach(function (k) { var pts = []; for (var d = 1; d <= 42; d += 0.5) pts.push(x(d).toFixed(1) + ',' + y(lev(d, v.mode)[k]).toFixed(1)); h += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + C[k] + '" stroke-width="2.5"/>'; });
      for (var d = 1; d <= 42; d++) { var L = lev(d, v.mode); h += '<rect x="' + x(d) + '" y="' + (270 - L.lining * 10) + '" width="' + (W / 41 + 0.5) + '" height="' + (L.lining * 10) + '" fill="' + (L.mens ? '#ef4444' : '#fda4af') + '"/>'; }
      h += '<line x1="' + x(v.day) + '" y1="30" x2="' + x(v.day) + '" y2="272" stroke="#111827" stroke-dasharray="4 3"/>';
      [1, 7, 14, 21, 28, 35, 42].forEach(function (d) { h += '<text x="' + x(d) + '" y="288" font-size="10" text-anchor="middle">' + d + '</text>'; });
      h += '<text x="' + X0 + '" y="22" font-size="11" fill="' + C.fsh + '">FSH</text><text x="' + (X0 + 40) + '" y="22" font-size="11" fill="' + C.lh + '">LH</text><text x="' + (X0 + 72) + '" y="22" font-size="11" fill="' + C.oe + '">oestrogen</text><text x="' + (X0 + 140) + '" y="22" font-size="11" fill="' + C.pr + '">progesterone</text><text x="' + (X0 + 230) + '" y="22" font-size="11" fill="#e11d48">uterus lining</text>';
      var L2 = lev(v.day, v.mode); if (L2.ov) h += '<text x="' + x(v.day) + '" y="44" font-size="12" font-weight="700" text-anchor="middle">🥚 ovulation</text>';
      sv.innerHTML = h;
      api.readings([['Day', v.day], ['FSH', L2.fsh.toFixed(2)], ['LH', L2.lh.toFixed(2)], ['Oestrogen', L2.oe.toFixed(2)], ['Progesterone', L2.pr.toFixed(2)], ['Lining', L2.lining.toFixed(1) + ' mm' + (L2.mens ? ' (shedding)' : '')]]);
    }
    function tick(now) { if (playing && now - last > 350) { last = now; var d = api.vals().day + 1; if (d > 42) { playing = false; return; } api.setControl('day', d); draw(); } raf = requestAnimationFrame(tick); }
    api.actions([
      { id: 'p', label: '▶ Play the cycle', main: true, fn: function () { playing = !playing; if (playing && api.vals().day >= 42) api.setControl('day', 1); } },
      { id: 'rec', label: '➕ Record this day', fn: function () { var v = api.vals(), L = lev(v.day, v.mode); api.record({ mode: ({ normal: 'normal', preg: 'pregnancy', pill: 'pill' })[v.mode], day: v.day, fsh: +L.fsh.toFixed(2), lh: +L.lh.toFixed(2), oe: +L.oe.toFixed(2), pr: +L.pr.toFixed(2), lin: +L.lining.toFixed(1) }); } }
    ]);
    api.onChange = draw; api.onShow = draw; api.status('Play the cycle or move the day slider.'); draw(); raf = requestAnimationFrame(tick);
  }
})();
