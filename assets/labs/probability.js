/* Probability laboratory: coins, dice, spinners and relative frequency · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  var EXP = {
    coin: ['Toss a coin: heads', 1 / 2, function () { return Math.random() < 0.5; }],
    six: ['Roll a dice: a six', 1 / 6, function () { return Math.random() * 6 < 1; }],
    two: ['Roll two dice: a total of 7', 6 / 36, function () { return (1 + Math.floor(Math.random() * 6)) + (1 + Math.floor(Math.random() * 6)) === 7; }],
    dbl: ['Roll two dice: a double', 1 / 6, function () { return Math.floor(Math.random() * 6) === Math.floor(Math.random() * 6); }],
    spin: ['Spinner (red 1/4, blue 3/4): red', 1 / 4, function () { return Math.random() < 0.25; }],
    bias: ['A mystery dice: a six (is it fair?)', 0.25, function () { return Math.random() < 0.25; }],
    hh: ['Toss two coins: two heads', 1 / 4, function () { return Math.random() < 0.5 && Math.random() < 0.5; }]
  };
  LABS.probability = {
    id: 'probability', title: 'Probability laboratory: relative frequency and the law of large numbers',
    tags: ['Mathematics', 'Probability and statistics', 'MYP 1–5', 'IGCSE', 'IB DP', 'Kenya CBE', 'Cambridge Lower Secondary'],
    background: '<p>The <b>theoretical probability</b> of an event, when all outcomes are equally likely, is P = number of favourable outcomes ÷ total number of outcomes. A fair dice gives P(six) = 1/6.</p>' +
      '<p>In an experiment, the <b>relative frequency</b> = number of times the event happened ÷ number of trials. It is an <b>estimate</b> of the probability. With only a few trials it can be far off; with many trials it settles close to the true probability. This is the <b>law of large numbers</b>.</p>' +
      '<p>The <b>expected frequency</b> = probability × number of trials. If a dice gives far more sixes than expected over a large number of trials, it may be <b>biased</b>.</p>',
    objectives: ['Work out theoretical probabilities, including for two dice and two coins (use a sample space diagram).', 'Run trials and calculate relative frequencies.', 'See relative frequency settle as the number of trials grows.', 'Use expected frequency to decide whether a dice is fair.'],
    rq: 'How close does the relative frequency get to the theoretical probability as the number of trials increases?',
    hypPrompt: 'If you roll a fair dice 60 times, how many sixes do you expect? Will you get exactly that? What about 6000 rolls?',
    hypothesis: { marks: 3, points: [
      { re: [/\b10\b|ten/], marks: 1, ok: 'About 10 sixes.', miss: 'Work out the expected number: 1/6 × 60.' },
      { re: [/not exactly|not always|about|around|roughly|close|vary|random|might not/], marks: 1, ok: 'Not exactly: it varies.', miss: 'Say whether you will get exactly that number.' },
      { re: [/1000|closer|more (trials|rolls)|larger|settle|nearer|more accurate/], marks: 1, ok: 'More trials, closer to 1/6.', miss: 'Say what happens with many more rolls: about 1000 sixes, and the fraction gets closer to 1/6.' }] },
    variables: { iv: 'number of trials', dv: 'relative frequency of the event', cv: ['the same experiment (coin, dice, spinner)', 'fair, random trials: each trial independent'] },
    apparatus: ['Coins, fair dice, a spinner (simulated here)', 'A mystery dice that may be biased', 'Tally chart or the results table', 'Calculator'],
    safety: ['No hazards: this is a simulation. Take a short screen break every 30 minutes.'],
    method: ['Choose an experiment. Write down its theoretical probability (for two dice, draw the 6 × 6 sample space).', 'Press <b>Do 10 trials</b> a few times, then <b>Record</b> after 10, 50, 100, 500 and 1000 trials.', 'The table works out the relative frequency for you. Compare it with the theoretical probability.', 'Press <b>Start again</b> and repeat with a different experiment.', 'Test the mystery dice: is it fair?'],
    controls: [
      { id: 'exp', label: 'Experiment', type: 'select', value: 'six', options: Object.keys(EXP).map(function (k) { return [k, EXP[k][0]]; }) },
      { id: 'n', label: 'Trials per press', type: 'select', value: '10', options: [['1', '1'], ['10', '10'], ['100', '100'], ['1000', '1000']] }
    ],
    columns: [
      { key: 'exp', label: 'Experiment', num: false, group: true }, { key: 'n', label: 'Trials', unit: '', dp: 0 }, { key: 'k', label: 'Successes', unit: '', dp: 0 },
      { key: 'rf', label: 'Relative frequency', unit: '', dp: 3 }, { key: 'ef', label: 'Expected (if fair)', unit: '', dp: 1 }
    ],
    graph: { x: 'n', y: 'rf', group: 'exp' },
    hints: ['Relative frequency = successes ÷ trials.', 'Two dice: there are 6 × 6 = 36 equally likely outcomes. Count the ones that total 7.', 'Expected frequency = probability × number of trials.', 'A small difference from the expected value is normal. A large one after many trials suggests bias.'],
    analyse: [
      { id: 'p7', q: 'Use a sample space diagram to find the theoretical probability of a total of 7 with two dice. Compare it with your relative frequency after 1000 trials.', marks: 3, lines: 3, points: [
        { re: [/6\s*\/\s*36|1\s*\/\s*6|0\.16|0\.17|16\.7/], marks: 2, ok: '6/36 = 1/6.', miss: 'Count the pairs: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) = 6 out of 36.' },
        { re: [/0\.1[4-9]|close|similar|near|about the same/], marks: 1, ok: 'Compared.', miss: 'Quote your relative frequency and say how close it is.' }] },
      { id: 'lln', q: 'Describe what your graph shows as the number of trials increases.', marks: 2, lines: 3, points: [
        { re: [/closer|settle|level|converge|approach|nearer|less (spread|variation)|steadies/], marks: 1, ok: 'It settles towards the probability.', miss: 'Say what happens to the relative frequency as trials increase.' },
        { re: [/few trials|small number|early|start|at first|jumps|varies a lot/], marks: 1, ok: 'Large swings with few trials.', miss: 'Describe what it is like with only a few trials.' }] },
      { id: 'exp', q: 'A spinner lands on red with probability 1/4. How many reds do you expect in 200 spins?', marks: 1, lines: 1, number: { value: 50, tol: 0.001, unit: '', dp: 0 } }
    ],
    evaluate: [
      { id: 'bias', q: 'Is the mystery dice fair? Use your results and the expected frequency to justify your answer.', marks: 3, lines: 4, points: [
        { re: [/not fair|biased|unfair|loaded/], marks: 1, ok: 'Biased.', miss: 'Give your decision.' },
        { re: [/0\.2[2-8]|about (a )?quarter|1\s*\/\s*4|25\s*%/], marks: 1, ok: 'Relative frequency about 0.25.', miss: 'Quote its relative frequency of a six after many trials.' },
        { re: [/expect|1\s*\/\s*6|0\.16|0\.17|many trials|large number|1000/], marks: 1, ok: 'Compared with 1/6 over many trials.', miss: 'Compare with the expected 1/6 and say why many trials make you confident.' }] },
      { id: 'lim', q: 'Why can a fair coin give 7 heads in 10 tosses?', marks: 1, lines: 2, points: [
        { re: [/random|chance|small (number|sample)|few trials|independent|each toss/], marks: 1, ok: 'Chance, with a small sample.', miss: 'Each toss is random; with only 10 tosses large differences from 5 are common.' }] }
    ],
    model: '<ul><li>Trials use the browser’s random number generator. Theoretical probabilities: coin ½, six 1/6, total of 7 6/36, a double 6/36, red ¼, two heads ¼.</li><li>The mystery dice gives a six with probability 0.25 (it is biased).</li></ul>',
    setup: setup
  };

  function setup(api) {
    var n = 0, k = 0, hist = [], last = '';
    api.stage.innerHTML = '<svg viewBox="0 0 420 260" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="Live relative frequency against number of trials" id="pb-sv"></svg>';
    var sv = api.stage.querySelector('#pb-sv');
    function draw() {
      var e = EXP[api.vals().exp], p = e[1], h = '<rect x="40" y="20" width="360" height="190" fill="#fff" stroke="#cbd5e1"/>', top = Math.min(1, Math.max(0.6, p * 2.2));
      var Y = function (r) { return 210 - r / top * 190; };
      for (var i = 0; i <= 4; i++) { var r = top * i / 4; h += '<line x1="40" x2="400" y1="' + Y(r) + '" y2="' + Y(r) + '" stroke="#e2e8f0"/><text x="4" y="' + (Y(r) + 4) + '" font-size="10">' + r.toFixed(2) + '</text>'; }
      if (api.vals().exp !== 'bias') h += '<line x1="40" x2="400" y1="' + Y(p) + '" y2="' + Y(p) + '" stroke="#16a34a" stroke-dasharray="6 4" stroke-width="2"/><text x="300" y="' + (Y(p) - 6) + '" font-size="11" fill="#16a34a">theoretical ' + p.toFixed(3) + '</text>';
      if (hist.length > 1) { var N = hist[hist.length - 1][0], pts = hist.map(function (q) { return (40 + 360 * Math.log(q[0]) / Math.log(Math.max(10, N))).toFixed(1) + ',' + Y(q[1]).toFixed(1); }); h += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#2563eb" stroke-width="2"/>'; }
      h += '<text x="40" y="232" font-size="11" fill="#475569">number of trials (log scale) → ' + n + '</text><text x="40" y="250" font-size="12" font-weight="700">' + k + ' successes in ' + n + ' trials · relative frequency ' + (n ? (k / n).toFixed(3) : '—') + (last ? ' · last: ' + last : '') + '</text>';
      sv.innerHTML = h;
    }
    function run(m) { var e = EXP[api.vals().exp]; for (var i = 0; i < m; i++) { var s = e[2](); k += s ? 1 : 0; n++; if (n < 50 || n % Math.ceil(n / 50) === 0) hist.push([n, k / n]); last = s ? '✔' : '✘'; } draw(); api.readings([['Trials', n], ['Successes', k], ['Relative frequency', (k / n).toFixed(3)], ['Expected if fair', (e[1] * n).toFixed(1)]]); }
    api.actions([
      { id: 'go', label: '🎲 Do the trials', main: true, fn: function () { run(+api.vals().n); } },
      { id: 'rec', label: '➕ Record', fn: function () { if (!n) { api.status('Do some trials first.'); return; } var e = EXP[api.vals().exp]; api.record({ exp: e[0].split(':')[0] + ': ' + e[0].split(': ')[1], n: n, k: k, rf: +(k / n).toFixed(3), ef: +(e[1] * n).toFixed(1) }); } },
      { id: 'new', label: '↺ Start again', fn: function () { n = 0; k = 0; hist = []; last = ''; draw(); api.status('Counts reset.'); } }
    ]);
    api.onChange = function (v, id) { if (id === 'exp') { n = 0; k = 0; hist = []; last = ''; } draw(); };
    api.onShow = function () { draw(); };
    api.status('Choose an experiment, do some trials, and record after 10, 50, 100, 500 and 1000.');
    draw();
  }
})();
