/* Variation laboratory: continuous and discontinuous variation in a class · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  var CONT = { height: ['Height', 'cm', 158, 8, 130, 190, 5], span: ['Hand span', 'cm', 19.5, 1.5, 15, 25, 1], mass: ['Seed mass (bean)', 'g', 0.75, 0.12, 0.3, 1.2, 0.1] };
  var DISC = { blood: ['ABO blood group', [['O', 0.47], ['A', 0.26], ['B', 0.21], ['AB', 0.06]]], tongue: ['Tongue rolling', [['can roll', 0.7], ['cannot roll', 0.3]]], ear: ['Earlobes', [['free', 0.65], ['attached', 0.35]]] };
  LABS.variation = {
    id: 'variation', title: 'Variation laboratory: continuous and discontinuous variation',
    tags: ['Biology', 'Genetics and variation', 'MYP 1–5', 'IGCSE', 'IB DP', 'Kenya CBE'],
    background: '<p>Individuals of the same species differ: this is <b>variation</b>. <b>Discontinuous variation</b> falls into distinct groups with nothing in between (blood group, tongue rolling); it is usually controlled by one or a few genes and is shown on a <b>bar chart</b>.</p>' +
      '<p><b>Continuous variation</b> has a range of values (height, hand span, seed mass). It is controlled by many genes (<b>polygenic</b>) plus the <b>environment</b> (diet, light, water), and is shown on a <b>histogram</b>; it often forms a bell-shaped <b>normal distribution</b>.</p>' +
      '<p>Variation is the raw material for natural selection.</p>',
    objectives: ['Collect data on continuous and discontinuous features.', 'Draw a frequency table, histogram and bar chart.', 'Calculate the mean, range and standard deviation.', 'Explain the genetic and environmental causes of each type of variation.'],
    rq: 'How do continuous and discontinuous variation differ in a class of students?',
    hypPrompt: 'Predict the shape of a histogram of student heights. Explain why.',
    hypothesis: { marks: 2, points: [
      { re: [/bell|normal|middle|most.{0,20}(average|mean|middle)|symmetr/], marks: 1, ok: 'Bell-shaped.', miss: 'Describe the shape (bell-shaped, most in the middle).' },
      { re: [/many genes|polygen|environment|diet/], marks: 1, ok: 'Many genes and environment.', miss: 'Explain: many genes plus the environment.' }] },
    variables: { iv: 'the feature measured', dv: 'number of students in each category or class interval', cv: ['measure the same way (shoes off, same ruler)', 'students of the same age group'] },
    apparatus: ['Height chart or tape measure', 'Ruler for hand span', 'Balance for seed mass', 'Survey sheet'],
    safety: ['Blood groups are taken from records, never by testing in class.', 'Respect privacy: data are anonymous.'],
    method: ['Choose a continuous feature and press <b>Measure a class of 30</b>. The frequency of each class interval is shown.', 'Press <b>Record</b> to save the frequency table.', 'Choose a discontinuous feature and survey the class.', 'Draw a histogram for the continuous data and a bar chart for the discontinuous data.'],
    controls: [
      { id: 'kind', label: 'Type', type: 'select', value: 'cont', options: [['cont', 'Continuous'], ['disc', 'Discontinuous']] },
      { id: 'cf', label: 'Continuous feature', type: 'select', value: 'height', options: Object.keys(CONT).map(function (k) { return [k, CONT[k][0]]; }) },
      { id: 'df', label: 'Discontinuous feature', type: 'select', value: 'blood', options: Object.keys(DISC).map(function (k) { return [k, DISC[k][0]]; }) }
    ],
    columns: [{ key: 'feat', label: 'Feature', num: false, group: true }, { key: 'cat', label: 'Category / interval', num: false }, { key: 'mid', label: 'Midpoint', dp: 2 }, { key: 'f', label: 'Frequency', dp: 0 }],
    graph: { x: 'mid', y: 'f', group: 'feat' },
    hints: ['Mean from a frequency table = Σ(midpoint × frequency) ÷ Σ frequency.', 'Histogram: bars touch, x-axis continuous. Bar chart: bars separate, categories.', 'About 68 % of values lie within one standard deviation of the mean in a normal distribution.'],
    analyse: [
      { id: 'mean', q: 'Use your height frequency table to estimate the mean height of the class.', marks: 2, lines: 2, number: { value: function (c) { var r = c.trials.filter(function (t) { return t.feat === 'Height'; }); if (!r.length) return 158; var sf = 0, s = 0; r.slice(-8).forEach(function (t) { sf += t.f; s += t.f * t.mid; }); return sf ? s / sf : 158; }, tol: 0.03, unit: 'cm', dp: 1, hint: 'Σ(midpoint × frequency) ÷ 30.' } },
      { id: 'type', q: 'Classify height and blood group as continuous or discontinuous and explain how each is inherited.', marks: 4, lines: 5, points: [
        { re: [/height.{0,40}continuous|continuous.{0,40}height/], marks: 1, ok: 'Height continuous.', miss: 'Height is continuous.' },
        { re: [/blood.{0,40}discontinuous|discontinuous.{0,40}blood/], marks: 1, ok: 'Blood group discontinuous.', miss: 'Blood group is discontinuous.' },
        { re: [/many genes|polygen/], marks: 1, ok: 'Polygenic.', miss: 'Height: many genes.' },
        { re: [/one gene|single gene|alleles?|codomin/], marks: 1, ok: 'One gene, several alleles.', miss: 'Blood group: one gene with alleles IA, IB, i.' }] }
    ],
    evaluate: [{ id: 'ev', q: 'Why might a sample of 30 students from one class not represent the whole school?', marks: 2, lines: 3, points: [
      { re: [/age|year group|small sample|sample size|30 is small|not random|one class/], marks: 1, ok: 'Small or biased sample.', miss: 'One class is a small, non-random sample.' },
      { re: [/larger|more classes|random sampl|whole school/], marks: 1, ok: 'Improvement.', miss: 'Sample more students at random from all year groups.' }] }],
    model: '<ul><li>Continuous features are drawn from normal distributions (height mean 158 cm, SD 8 cm for 14–15-year-olds; hand span 19.5 ± 1.5 cm; bean seed mass 0.75 ± 0.12 g).</li><li>Blood group, tongue-rolling and earlobe frequencies are approximate teaching values (blood group O 47 %, A 26 %, B 21 %, AB 6 %; group O is the most common in East Africa). Real frequencies differ between populations.</li></ul>',
    setup: setup
  };
  function rn() { var u = 0, v = 0; while (!u) u = Math.random(); v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function setup(api) {
    var data = null;
    api.stage.innerHTML = '<svg viewBox="0 0 420 260" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="Histogram or bar chart of class data" id="va-sv"></svg>';
    var sv = api.stage.querySelector('#va-sv');
    function draw() {
      var h = '<line x1="40" y1="220" x2="400" y2="220" stroke="#334155"/><line x1="40" y1="220" x2="40" y2="30" stroke="#334155"/>';
      if (data) { var mx = Math.max.apply(null, data.f), n = data.f.length, w = 360 / n;
        data.f.forEach(function (f, i) { var bh = f / Math.max(1, mx) * 170, gap = data.disc ? w * 0.2 : 0; h += '<rect x="' + (40 + i * w + gap / 2) + '" y="' + (220 - bh) + '" width="' + (w - gap) + '" height="' + bh + '" fill="' + (data.disc ? '#f59e0b' : '#3b82f6') + '" stroke="#fff"/><text x="' + (40 + i * w + w / 2) + '" y="236" font-size="9" text-anchor="middle">' + data.lab[i] + '</text><text x="' + (40 + i * w + w / 2) + '" y="' + (214 - bh) + '" font-size="10" text-anchor="middle">' + f + '</text>'; });
        h += '<text x="220" y="20" font-size="13" font-weight="700" text-anchor="middle">' + data.name + ' (' + (data.disc ? 'bar chart' : 'histogram') + ')</text>'; }
      sv.innerHTML = h;
    }
    api.actions([
      { id: 'm', label: '📏 Measure a class of 30', main: true, fn: function () {
        var v = api.vals();
        if (v.kind === 'cont') { var c = CONT[v.cf], vals = []; for (var i = 0; i < 30; i++) vals.push(Math.min(c[5], Math.max(c[4], c[2] + c[3] * rn())));
          var lo = Math.floor((c[2] - 3 * c[3]) / c[6]) * c[6], bins = []; for (var b = lo; b < c[2] + 3 * c[3]; b += c[6]) bins.push(b);
          var f = bins.map(function (b) { return vals.filter(function (x) { return x >= b && x < b + c[6]; }).length; }), m = vals.reduce(function (s, x) { return s + x; }, 0) / 30;
          data = { disc: false, name: c[0] + ' (' + c[1] + ')', f: f, lab: bins.map(function (b) { return (+b.toFixed(2)) + ''; }), bins: bins, w: c[6], unit: c[1], mean: m };
          api.readings([['Mean (raw data)', m.toFixed(2) + ' ' + c[1]], ['Range', (Math.max.apply(null, vals) - Math.min.apply(null, vals)).toFixed(2) + ' ' + c[1]], ['Students', 30]]);
        } else { var d = DISC[v.df], cnt = d[1].map(function () { return 0; }); for (var j = 0; j < 30; j++) { var r = Math.random(), a = 0; for (var k = 0; k < d[1].length; k++) { a += d[1][k][1]; if (r < a) { cnt[k]++; break; } } }
          data = { disc: true, name: d[0], f: cnt, lab: d[1].map(function (x) { return x[0]; }) }; api.readings(d[1].map(function (x, i) { return [x[0], cnt[i]]; })); }
        draw(); api.status('Class measured. Press Record to save the frequency table.'); } },
      { id: 'rec', label: '➕ Record frequency table', fn: function () { if (!data) { api.status('Measure the class first.'); return; } var nm = data.disc ? data.name : data.name.split(' (')[0];
        data.f.forEach(function (f, i) { api.record({ feat: nm, cat: data.disc ? data.lab[i] : data.bins[i].toFixed(2).replace(/\.?0+$/, '') + '–' + (data.bins[i] + data.w).toFixed(2).replace(/\.?0+$/, ''), mid: data.disc ? i + 1 : +(data.bins[i] + data.w / 2).toFixed(2), f: f }); }); } }
    ]);
    api.onChange = function () { data = null; draw(); }; api.onShow = draw; api.status('Choose a feature and measure the class.'); draw();
  }
})();
