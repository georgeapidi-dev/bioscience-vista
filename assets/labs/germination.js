/* Seed germination laboratory: conditions for germination · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  var SEED = { bean: ['Bean (Phaseolus)', 25, 4], maize: ['Maize', 30, 3], cress: ['Cress', 20, 2] };   // name, optimum °C, days to emerge at optimum
  LABS.germination = {
    id: 'germination', title: 'Seed germination laboratory: water, warmth, oxygen and light',
    tags: ['Biology', 'Plant reproduction', 'MYP 1–5', 'IGCSE', 'Kenya CBE'],
    background: '<p>A seed contains an embryo plant and a food store (cotyledons or endosperm). <b>Germination</b> is the start of growth: the seed absorbs water, enzymes become active and break down stored starch to sugars, the embryo respires to release energy, and the radicle (root) then the plumule (shoot) emerge.</p>' +
      '<p>Seeds need <b>water</b> (to activate enzymes and swell the seed), a suitable <b>temperature</b> (enzymes work best near an optimum) and <b>oxygen</b> (for aerobic respiration). Most seeds do <b>not</b> need light to germinate, because they use their food store; light is needed later for photosynthesis.</p>',
    objectives: ['Plan a controlled experiment to find the conditions needed for germination.', 'Calculate the percentage of seeds that germinate.', 'Explain the role of water, temperature and oxygen.', 'Show that light is not needed for most seeds to germinate.'],
    rq: 'Which conditions do seeds need to germinate?',
    hypPrompt: 'Predict which conditions seeds need to germinate. Will seeds in the dark germinate?',
    hypothesis: { marks: 2, points: [
      { re: [/water/], marks: 1, ok: 'Water needed.', miss: 'Include water.' },
      { re: [/(dark|light).{0,40}(still|will|do) germinate|light (is )?not needed|don.t need light|do not need light/], marks: 1, ok: 'Light not needed.', miss: 'Predict whether seeds germinate in the dark (they do).' }] },
    variables: { iv: 'water, temperature, oxygen, light', dv: 'percentage of seeds that germinate after 7 days', cv: ['20 seeds of the same type and age per dish', 'the same cotton wool', 'count on the same day'] },
    apparatus: ['Petri dishes with cotton wool', '20 seeds per dish (bean, maize or cress)', 'Fridge (4 °C), room (20 °C), incubator (30 °C)', 'Boiled cooled water with oil layer (no oxygen) or a sealed jar with pyrogallol', 'Black box (dark)'],
    safety: ['Pyrogallol (to remove oxygen) is harmful: teacher only.', 'Some seeds are treated with fungicide: wear gloves and wash hands.'],
    method: ['Choose the seed and the conditions for one dish.', 'Press <b>Set up and wait 7 days</b>.', 'Count the seeds that have germinated (radicle visible) and press <b>Record</b>.', 'Change one condition at a time. Keep one dish with all conditions as a control.'],
    controls: [
      { id: 'seed', label: 'Seed', type: 'select', value: 'bean', options: Object.keys(SEED).map(function (k) { return [k, SEED[k][0]]; }) },
      { id: 'water', label: 'Water', type: 'select', value: 'yes', options: [['yes', 'Moist cotton wool'], ['no', 'Dry cotton wool']] },
      { id: 'T', label: 'Temperature', type: 'select', value: '20', options: [['4', '4 °C (fridge)'], ['20', '20 °C (room)'], ['30', '30 °C (incubator)'], ['45', '45 °C (hot)']] },
      { id: 'ox', label: 'Oxygen', type: 'select', value: 'yes', options: [['yes', 'Air'], ['no', 'No oxygen']] },
      { id: 'light', label: 'Light', type: 'select', value: 'light', options: [['light', 'Light'], ['dark', 'Dark']] }
    ],
    columns: [{ key: 'cond', label: 'Conditions', num: false, group: true }, { key: 'n', label: 'Germinated (of 20)', dp: 0 }, { key: 'pc', label: 'Germination', unit: '%', dp: 0 }, { key: 'len', label: 'Mean shoot length', unit: 'mm', dp: 0 }],
    graph: { x: 'n', y: 'pc', group: 'cond' },
    hints: ['% germination = number germinated ÷ 20 × 100.', 'Change only one condition at a time and compare with the control.', 'Seedlings grown in the dark are tall, thin and yellow (etiolated) but they still germinate.'],
    analyse: [
      { id: 'need', q: 'Which conditions are needed for germination? Use your percentages as evidence.', marks: 3, lines: 4, points: [
        { re: [/water/], marks: 1, ok: 'Water.', miss: 'Water is needed.' },
        { re: [/oxygen|air/], marks: 1, ok: 'Oxygen.', miss: 'Oxygen is needed.' },
        { re: [/warm|temperature|20|30/], marks: 1, ok: 'A suitable temperature.', miss: 'A suitable temperature is needed.' }] },
      { id: 'why', q: 'Explain why seeds need oxygen and water to germinate.', marks: 3, lines: 4, points: [
        { re: [/respir/], marks: 1, ok: 'Respiration.', miss: 'Oxygen is for aerobic respiration.' },
        { re: [/energy/], marks: 1, ok: 'Energy for growth.', miss: 'Respiration releases energy for growth.' },
        { re: [/enzyme|amylase|starch|food store|swell|soften/], marks: 1, ok: 'Water activates enzymes.', miss: 'Water activates enzymes (amylase breaks starch to sugar) and softens the seed coat.' }] }
    ],
    evaluate: [{ id: 'ev', q: 'Why use 20 seeds per dish rather than one?', marks: 2, lines: 3, points: [
      { re: [/some seeds (are )?(dead|don.t|do not)|not all seeds|variation|individual|dormant/], marks: 1, ok: 'Seeds vary; some never germinate.', miss: 'Some seeds are dead or dormant, so one seed is unreliable.' },
      { re: [/percentage|reliab|mean|anomal/], marks: 1, ok: 'A percentage is more reliable.', miss: 'A percentage from many seeds is more reliable.' }] }],
    model: '<ul><li>Germination probability = 0.92 × temperature factor (bell-shaped around the seed\'s optimum, near zero at 4 °C and 45 °C) × water (0 if dry) × oxygen (0 if none). Light does not change germination; in the dark shoots are 40 % longer (etiolated).</li><li>20 seeds per dish; the count varies randomly (binomial).</li></ul>',
    setup: setup
  };
  function setup(api) {
    var res = null;
    api.stage.innerHTML = '<svg viewBox="0 0 420 240" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="A petri dish of seeds" id="gm-sv"></svg>';
    var sv = api.stage.querySelector('#gm-sv');
    function p() { var v = api.vals(), s = SEED[v.seed], T = +v.T, tf = Math.exp(-Math.pow((T - s[1]) / 11, 2)); if (T <= 5 || T >= 44) tf *= 0.05; return 0.92 * tf * (v.water === 'yes' ? 1 : 0) * (v.ox === 'yes' ? 1 : 0); }
    function draw() {
      var v = api.vals(), h = (v.light === 'dark' ? '<rect width="420" height="240" fill="#1f2937"/>' : '') + '<ellipse cx="210" cy="146" rx="172" ry="80" fill="#0f172a" opacity=".12"/><ellipse cx="210" cy="140" rx="170" ry="80" fill="' + (v.water === 'yes' ? '#e0f2fe' : '#f5f5f4') + '" stroke="#64748b" stroke-width="3"/>';
      for (var i = 0; i < 20; i++) { var x = 80 + (i % 5) * 65, y = 95 + Math.floor(i / 5) * 30, g = res && i < res.n;
        h += '<ellipse cx="' + x + '" cy="' + y + '" rx="9" ry="6" fill="url(#vg-seed)"/>' + (g ? '<path d="M' + x + ' ' + y + ' q 4 -' + (res.len / 3) + ' 0 -' + (res.len / 2) + '" stroke="' + (v.light === 'dark' ? '#fde047' : '#22c55e') + '" stroke-width="3" fill="none"/>' : ''); }
      h += '<text x="12" y="24" font-size="13" font-weight="700" fill="' + (v.light === 'dark' ? '#fff' : '#111827') + '">' + SEED[v.seed][0] + ' · ' + (v.water === 'yes' ? 'moist' : 'dry') + ' · ' + v.T + ' °C · ' + (v.ox === 'yes' ? 'air' : 'no oxygen') + ' · ' + v.light + (res ? ' · day 7' : '') + '</text>';
      sv.innerHTML = h; api.readings([['Germinated', res ? res.n + ' / 20' : '—'], ['Shoot length', res && res.n ? res.len + ' mm' : '—']]);
    }
    api.actions([
      { id: 'go', label: '▶ Set up and wait 7 days', main: true, fn: function () { var pr = p(), n = 0; for (var i = 0; i < 20; i++) if (Math.random() < pr) n++; var v = api.vals(); res = { n: n, len: n ? Math.round((25 + Math.random() * 6) * (v.light === 'dark' ? 1.4 : 1) * Math.max(0.3, pr)) : 0 }; draw(); api.status('Day 7: ' + n + ' of 20 germinated.'); } },
      { id: 'rec', label: '➕ Record', fn: function () { if (!res) { api.status('Set up the dish first.'); return; } var v = api.vals(); api.record({ cond: (v.water === 'yes' ? 'moist' : 'dry') + ', ' + v.T + ' °C, ' + (v.ox === 'yes' ? 'air' : 'no O₂') + ', ' + v.light, n: res.n, pc: res.n * 5, len: res.len }); } }
    ]);
    api.onChange = function () { res = null; draw(); }; api.onShow = draw; api.status('Choose the conditions, then set up the dish.'); draw();
  }
})();
