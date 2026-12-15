/* Radioactive decay laboratory: Geiger counter, background count and half-life · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  var SRC = { pa: ['Protactinium-234m (β)', 70, 'beta'], rn: ['Radon-220 (α)', 56, 'alpha'], i: ['Iodine-128 (β, γ)', 1500, 'beta'], dice: ['400 dice: a model (one "throw" = 1 minute; a six decays)', null, 'model'] };
  LABS.halflife = {
    id: 'halflife', title: 'Radioactive decay laboratory: Geiger counter and half-life',
    tags: ['Physics', 'Nuclear physics', 'MYP 4–5', 'IGCSE', 'IB DP', 'A Level', 'Kenya CBE'],
    background: '<p>Unstable nuclei <b>decay</b> randomly, giving out alpha, beta or gamma radiation. We cannot say when one nucleus will decay, but in a large number a fixed fraction decays each second. The <b>activity</b> (decays per second, becquerel Bq) falls in the same way.</p>' +
      '<p>The <b>half-life</b> is the time for half the unstable nuclei, or half the activity, to go. After 1 half-life ½ remains, after 2 half-lives ¼, after 3 half-lives ⅛, and so on: an <b>exponential decay</b> curve.</p>' +
      '<p>A Geiger–Müller tube counts radiation. It also picks up <b>background radiation</b> from rocks, the air (radon), cosmic rays and medical sources, so we measure the background first and subtract it. Because decay is random, counts jump about: count for longer to make them more reliable.</p>',
    objectives: ['Measure and subtract the background count.', 'Plot corrected count rate against time and find the half-life from the graph.', 'See that decay is random but predictable for large numbers.', 'Use a dice model of decay.'],
    rq: 'How does the count rate from a radioactive source change with time, and what is its half-life?',
    hypPrompt: 'Predict the shape of the graph of count rate against time. Will it fall by the same amount every minute?',
    hypothesis: { marks: 2, points: [
      { re: [/curve|exponential|levels? off|slows|gradual|never (reaches|zero)/], marks: 1, ok: 'A curve that levels off.', miss: 'Describe the shape: a curve that falls quickly then more slowly.' },
      { re: [/half|same fraction|proportion|not the same amount|halves/], marks: 1, ok: 'Same fraction each time.', miss: 'Say it falls by the same fraction (for example halving) in equal times, not the same amount.' }] },
    variables: { iv: 'time (s)', dv: 'count rate (counts per 10 s), corrected for background', cv: ['the same distance from source to tube', 'the same counting time for each reading', 'the same tube and counter settings'] },
    apparatus: ['Geiger–Müller tube and counter (scaler)', 'Sealed radioactive source in a holder (protactinium generator, radon bottle or iodine)', 'Stopwatch', 'Tongs', '400 dice and a tray for the model'],
    safety: ['Handle sources only with tongs, held at arm’s length, pointing away from people.', 'Never point a source at anyone; keep exposure time short.', 'Return the source to its lead-lined box straight after use. Wash your hands.'],
    method: ['First press <b>Count background</b> with no source: count for 60 s and work out the background per 10 s.', 'Choose a source and press <b>Start</b>.', 'Every 10 s (lab time), press <b>Record</b> to save the counts in the last 10 s.', 'Subtract the background to get the corrected count.', 'Plot corrected count against time and read the half-life from the graph. Try the dice model too.'],
    controls: [
      { id: 'src', label: 'Source', type: 'select', value: 'pa', options: Object.keys(SRC).map(function (k) { return [k, SRC[k][0]]; }) },
      { id: 'd', label: 'Distance from source to tube', type: 'range', min: 2, max: 20, step: 1, value: 5, unit: 'cm' }
    ],
    columns: [
      { key: 'src', label: 'Source', num: false, group: true }, { key: 't', label: 'Time', unit: 's', dp: 0 }, { key: 'n', label: 'Counts (or dice left)', unit: '', dp: 0 },
      { key: 'bg', label: 'Background', unit: '', dp: 1 }, { key: 'c', label: 'Corrected', unit: '', dp: 1 }
    ],
    graph: { x: 't', y: 'c', group: 'src' },
    hints: ['Corrected count = measured count − background count (for the same counting time).', 'Half-life: find the time for the corrected count to fall from any value to half that value. Do it 2 or 3 times and average.', 'Alpha is stopped by a few cm of air: move the tube close for radon.', 'Random decay makes points scatter: draw a smooth best-fit curve, not dot to dot.'],
    analyse: [
      { id: 'hl', q: 'Use your graph to find the half-life of protactinium-234m. Show how you read it.', marks: 3, lines: 3, number: { value: 70, tol: 0.15, unit: 's', dp: 0, hint: 'Read the time for the corrected count to halve, two or three times, and average.' } },
      { id: 'frac', q: 'A source has a half-life of 8 days. What fraction of it is left after 24 days?', marks: 1, lines: 1, points: [{ re: [/1\s*\/\s*8|one.?eighth|0\.125|12\.5\s*%/], marks: 1, ok: '⅛.', miss: '24 days is 3 half-lives: ½ × ½ × ½.' }] },
      { id: 'rand', q: 'Explain why the counts jump up and down, and how you can still get a reliable half-life.', marks: 2, lines: 3, points: [
        { re: [/random/], marks: 1, ok: 'Decay is random.', miss: 'Say that radioactive decay is random.' },
        { re: [/best.?fit|smooth curve|longer|average|repeat|many nuclei|large number/], marks: 1, ok: 'Use a best-fit curve or count for longer.', miss: 'Draw a smooth best-fit curve, count for longer, or average several half-life readings.' }] }
    ],
    evaluate: [
      { id: 'bg', q: 'Why must you subtract the background count? Name two sources of background radiation.', marks: 3, lines: 3, points: [
        { re: [/not from the source|always there|adds|too high|include|otherwise/], marks: 1, ok: 'Background is not from the source.', miss: 'Explain: the tube also counts radiation that is not from the source.' },
        { re: [/radon|rock|granite|soil|ground|building/], marks: 1, ok: 'A natural source.', miss: 'Name a source such as radon gas or rocks.' },
        { re: [/cosmic|space|sun|medical|x.?ray|food|nuclear (power|weapon|test)|body/], marks: 1, ok: 'A second source.', miss: 'For example: cosmic rays, medical X-rays, food and drink.' }] },
      { id: 'dice', q: 'How is the dice model like radioactive decay, and how is it different?', marks: 2, lines: 3, points: [
        { re: [/random|chance|probabilit|same (chance|fraction)|1\s*\/\s*6/], marks: 1, ok: 'Random, fixed chance.', miss: 'Like decay: each die has a fixed chance of "decaying" each throw, at random.' },
        { re: [/far fewer|small number|400|not continuous|steps|throws|real nuclei|billions|no radiation/], marks: 1, ok: 'A difference.', miss: 'Different: far fewer dice than nuclei, and time goes in steps (throws).' }] }
    ],
    model: '<ul><li>Half-lives: Pa-234m 70 s, Rn-220 56 s, I-128 25 min. Counts follow a Poisson distribution about the expected value. Background 0.4 counts/s (about 4 per 10 s).</li><li>The count rate falls with distance (inverse square), and alpha from radon is absorbed by air: about 4 cm range. Dice model: each die has a 1/6 chance of decaying per throw (half-life ≈ 3.8 throws).</li></ul>',
    setup: setup
  };

  function poisson(mu) { if (mu > 40) return Math.max(0, Math.round(mu + Math.sqrt(mu) * gauss())); var L = Math.exp(-mu), k = 0, p = 1; do { k++; p *= Math.random(); } while (p > L); return k - 1; }
  function gauss() { var u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function setup(api) {
    var t = 0, run = false, raf = 0, last = 0, bg = null, win = [], dice = 400, clicks = [];
    api.stage.innerHTML = '<svg viewBox="0 0 420 300" style="width:100%;height:auto;background:#0f172a;border-radius:12px" role="img" aria-label="A Geiger counter near a radioactive source" id="hl-sv"></svg>';
    var sv = api.stage.querySelector('#hl-sv');
    function rate0() { var v = api.vals(), s = SRC[v.src]; if (s[2] === 'model') return 0; var r = 40 * Math.pow(5 / v.d, 2); if (s[2] === 'alpha') r *= v.d <= 4 ? 1 : Math.exp(-(v.d - 4) * 1.5); return r; }   // counts/s at t = 0
    function rate(tt) { var s = SRC[api.vals().src]; return rate0() * Math.pow(0.5, tt / s[1]); }
    function draw() {
      var v = api.vals(), s = SRC[v.src], model = s[2] === 'model', h = '';
      if (model) { var n = Math.min(dice, 400); for (var i = 0; i < 400; i++) h += '<rect x="' + (14 + (i % 25) * 15) + '" y="' + (20 + Math.floor(i / 25) * 15) + '" width="11" height="11" rx="2" fill="' + (i < n ? '#f8fafc' : '#334155') + '"/>';
        h += '<text x="14" y="285" font-size="13" fill="#e2e8f0">Dice left: ' + dice + ' · throws: ' + Math.round(t / 60) + '</text>'; }
      else { var dx = 60 + v.d * 12;
        h += '<rect x="26" y="116" width="48" height="48" rx="8" fill="url(#vg-metal)" filter="url(#vg-shadow)"/><g filter="url(#vg-shadow)"><circle cx="50" cy="140" r="17" fill="#facc15" stroke="#a16207"/><path d="M50 140 L42.4 126.7 A15.3 15.3 0 0 1 57.7 126.7 Z" fill="#0f172a"/><path d="M50 140 L65.3 140.0 A15.3 15.3 0 0 1 57.7 153.3 Z" fill="#0f172a"/><path d="M50 140 L42.4 153.3 A15.3 15.3 0 0 1 34.7 140.0 Z" fill="#0f172a"/><circle cx="50" cy="140" r="3.7" fill="#facc15" stroke="#0f172a" stroke-width="1.5"/></g><text x="34" y="185" font-size="10" fill="#e2e8f0">source</text>' +
          '<rect x="' + dx + '" y="128" width="90" height="24" rx="12" fill="#94a3b8"/><rect x="' + (dx + 90) + '" y="134" width="60" height="12" fill="#475569"/><text x="' + dx + '" y="118" font-size="10" fill="#e2e8f0">GM tube · ' + v.d + ' cm</text>' +
          '<rect x="270" y="30" width="130" height="64" rx="8" fill="#1e293b" stroke="#64748b"/><text x="282" y="72" font-size="26" font-weight="800" fill="#4ade80" font-family="monospace">' + String(win.reduce(function (a, b) { return a + b; }, 0)).padStart(5, '0') + '</text><text x="282" y="88" font-size="9" fill="#94a3b8">counts in last 10 s</text>';
        clicks = clicks.filter(function (c) { return performance.now() - c < 140; }); clicks.forEach(function (c, i) { h += '<circle cx="' + (dx + 20 + (i * 17) % 60) + '" cy="140" r="5" fill="#f472b6" opacity=".8"/>'; });
        h += '<text x="14" y="285" font-size="13" fill="#e2e8f0">⏱ ' + Math.round(t) + ' s' + (bg != null ? ' · background ' + bg.toFixed(1) + ' per 10 s' : ' · background not measured yet') + '</text>'; }
      sv.innerHTML = h;
    }
    function tick(now) {
      var dt = Math.min(0.1, (now - last) / 1000) * (window.BV_SIMSPEED || 1) * 4; last = now;   // four lab seconds per real second
      if (run) { var steps = Math.ceil(dt / 0.25); for (var i = 0; i < steps; i++) { var h = dt / steps, n = poisson((rate(t) + 0.4) * h); win.push(n); if (n) clicks.push(performance.now()); t += h; }
        var keep = Math.round(10 / (dt / steps || 0.25)); if (win.length > keep) win = win.slice(win.length - keep); }
      draw(); raf = requestAnimationFrame(tick);
    }
    function throwDice() { var d = 0; for (var i = 0; i < dice; i++) if (Math.random() < 1 / 6) d++; dice -= d; t += 60; draw(); api.status(d + ' dice showed a six and "decayed". ' + dice + ' left.'); }
    api.actions([
      { id: 'bg', label: '🌍 Count background (60 s)', fn: function () { var n = poisson(0.4 * 60); bg = n / 6; api.status('Background: ' + n + ' counts in 60 s = ' + bg.toFixed(1) + ' per 10 s.'); draw(); } },
      { id: 'go', label: '▶ Start / throw the dice', main: true, fn: function () { if (SRC[api.vals().src][2] === 'model') { throwDice(); return; } run = !run; api.status(run ? 'Counting. Record every 10 s.' : 'Paused.'); } },
      { id: 'rec', label: '➕ Record', fn: function () { var v = api.vals(), s = SRC[v.src], model = s[2] === 'model';
        var n = model ? dice : win.reduce(function (a, b) { return a + b; }, 0), b = model ? 0 : (bg == null ? 0 : bg);
        if (!model && bg == null) api.status('Tip: count the background first, then subtract it.');
        api.record({ src: model ? 'Dice model' : s[0].split(' (')[0], t: model ? Math.round(t / 60) : Math.round(t), n: n, bg: +b.toFixed(1), c: +(n - b).toFixed(1) }); } },
      { id: 'reset', label: '↺ Fresh source', fn: function () { t = 0; run = false; win = []; dice = 400; draw(); api.status('A fresh source. Start counting.'); } }
    ]);
    api.onChange = function (v, id) { if (id === 'src') { t = 0; run = false; win = []; dice = 400; } draw(); };
    api.onShow = function () { draw(); };
    api.status('Count the background first. Then choose a source and press Start.');
    draw(); last = performance.now(); raf = requestAnimationFrame(tick);
  }
})();
