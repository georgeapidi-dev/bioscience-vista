/* Rates of reaction laboratory: marble chips and hydrochloric acid · BioScienceVista · by BioScienceVista */
(function () {
  var LABS = window.LABS = window.LABS || {};
  var AREA = { large: ['Large chips', 1], medium: ['Medium chips', 1.6], small: ['Small chips', 2.6], powder: ['Powder', 8] };
  var MASS = 0.40, VMAX = MASS / 100.09 * 24000;   // 0.40 g CaCO3 → 0.0040 mol → 95.9 cm³ CO2 at RTP (acid in excess)
  function k(v) { return 0.0108 * v.c * AREA[v.size][1] * Math.exp(50000 / 8.314 * (1 / 298.15 - 1 / (v.T + 273.15))); }
  LABS.rates = {
    id: 'rates', title: 'Rates of reaction laboratory: marble chips and acid',
    tags: ['Chemistry', 'Rates of reaction', 'MYP 4–5', 'IB DP R2.2', 'IGCSE', 'A Level'],
    background: '<p>Calcium carbonate (marble) reacts with hydrochloric acid: CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g). Collecting the carbon dioxide in a <b>gas syringe</b> lets you follow the reaction.</p>' +
      '<p><b>Collision theory:</b> particles react only when they collide with the correct orientation and with at least the <b>activation energy</b>. The rate rises when collisions are more frequent or more of them are successful.</p>' +
      '<ul><li><b>Concentration:</b> more acid particles in the same volume, so more frequent collisions.</li><li><b>Surface area:</b> smaller pieces expose more particles to the acid.</li><li><b>Temperature:</b> particles move faster, collide more often and many more have energy ≥ E<sub>a</sub> (the Maxwell–Boltzmann distribution shifts). A 10 °C rise roughly doubles this rate.</li></ul>' +
      '<p>The <b>initial rate</b> is the gradient of the volume–time graph at t = 0. The total volume depends only on the amount of the limiting reactant (here the marble, with the acid in excess).</p>',
    objectives: ['Follow a reaction by measuring the volume of gas produced over time.', 'Find an initial rate from the gradient of a volume–time graph.', 'Explain the effects of concentration, surface area and temperature using collision theory.', 'Use a rate–concentration graph to deduce the order of reaction with respect to the acid.'],
    rq: 'How does the concentration of hydrochloric acid affect the initial rate of reaction with marble chips? (Then test surface area and temperature.)',
    hypPrompt: 'Predict how the initial rate changes as the acid concentration increases, and explain using collision theory.',
    hypothesis: { marks: 3, points: [
      { re: [/increase|faster|higher|more/], marks: 1, ok: 'You predict a faster rate.', miss: 'Say whether the rate increases or decreases.' },
      { re: [/collision|collide/], marks: 1, ok: 'You use collisions.', miss: 'Mention collisions between acid particles and the marble surface.' },
      { re: [/frequen|more often|per second|per unit time|more particles in|closer/], marks: 1, ok: 'You link concentration to collision frequency.', miss: 'Explain: more particles per unit volume means more frequent collisions.' }] },
    variables: { iv: 'concentration of hydrochloric acid (mol/dm³)', dv: 'volume of carbon dioxide collected (cm³) over time; initial rate (cm³/s)',
      cv: ['mass of marble (0.40 g) and chip size', 'volume of acid (50.0 cm³)', 'temperature of the acid', 'the same gas syringe, sealed apparatus'] },
    apparatus: ['Conical flask with bung and delivery tube', '100 cm³ gas syringe and clamp', 'Balance (±0.01 g)', 'Measuring cylinder (50 cm³)', 'Stopwatch', 'Water bath and thermometer', 'Marble chips of different sizes and powdered calcium carbonate', 'Hydrochloric acid 0.50–2.00 mol/dm³'],
    safety: ['Wear eye protection: hydrochloric acid is an irritant (corrosive above 2 mol/dm³).', 'Check the gas syringe plunger moves freely and is clamped; do not let it be pushed out.', 'Wipe up spills at once and wash skin with plenty of water.'],
    method: ['Choose the acid concentration, chip size and temperature.', 'Press <b>Start</b>: 0.40 g of marble drops into 50.0 cm³ of acid and the bung goes in.', 'Watch the gas syringe and the live graph (the first 3 minutes are shown in 9 seconds).', 'Press <b>Record trial</b> to save the volume at each time and the initial rate.', 'Repeat each concentration twice, then change one variable at a time.'],
    controls: [
      { id: 'c', label: 'Acid concentration', type: 'range', min: 0.5, max: 2, step: 0.25, value: 1, dp: 2, unit: 'mol/dm³' },
      { id: 'size', label: 'Size of the marble pieces', type: 'select', value: 'medium', options: [['large', 'Large chips'], ['medium', 'Medium chips'], ['small', 'Small chips'], ['powder', 'Powder']] },
      { id: 'T', label: 'Temperature', type: 'range', min: 15, max: 55, step: 5, value: 25, unit: '°C' },
      // Phase 2 (15 Dec 2026): real-lab choices and a classic mistake
      { id: 'coll', label: 'Collecting the gas', type: 'select', value: 'syr', options: [['syr', 'Gas syringe, read to 0.5 cm³'], ['cyl', 'Upturned measuring cylinder over water, read to 1 cm³']] },
      { id: 'bung', label: 'Seal the flask at once (divided flask, then tip the acid in)', type: 'check', value: true }
    ],
    columns: [
      { key: 'series', label: 'Set', num: false, group: true }, { key: 'c', label: 'Acid conc.', unit: 'mol/dm³', dp: 2 }, { key: 'size', label: 'Pieces', num: false, group: true }, { key: 'T', label: 'Temperature', unit: '°C', dp: 0 },
      { key: 'v30', label: 'Volume at 30 s', unit: 'cm³', dp: 1 }, { key: 'v60', label: 'Volume at 60 s', unit: 'cm³', dp: 1 }, { key: 'v180', label: 'Volume at 180 s', unit: 'cm³', dp: 1 }, { key: 'rate', label: 'Initial rate (first 10 s)', unit: 'cm³/s', dp: 2 }, { key: 'how', label: 'Method', num: false }
    ],
    graph: { x: 'c', y: 'rate', group: 'size' },
    hints: ['Keep the chip size and temperature the same while you change the concentration.', 'The initial rate is the steepest part of the curve, at the very start.', 'If doubling the concentration doubles the initial rate, the reaction is first order with respect to the acid.', 'The final volume is the same for every concentration: the marble is the limiting reactant.'],
    analyse: [
      { id: 'trend', q: 'Describe the effect of acid concentration on the initial rate, using values from your table.', marks: 2, lines: 3, points: [
        { re: [/increas|higher|faster|more/], marks: 1, ok: 'Trend stated.', miss: 'State the trend: higher concentration, higher initial rate.' },
        { re: [/\d/], marks: 1, ok: 'Values quoted.', miss: 'Quote values from your table.' }] },
      { id: 'order', q: 'Use your rate–concentration graph to deduce the order of reaction with respect to hydrochloric acid. Explain.', marks: 2, lines: 3, points: [
        { re: [/first|1st|order (of )?1|order one/], marks: 1, ok: 'First order.', miss: 'Name the order (look at the shape of rate against concentration).' },
        { re: [/straight|proportional|doubl|linear|through (the )?origin/], marks: 1, ok: 'Proportional: a straight line through the origin.', miss: 'Explain: rate is proportional to concentration (straight line through the origin; doubling c doubles the rate).' }] },
      { id: 'vmax', q: 'What is the final volume of gas? Why is it the same for every concentration?', marks: 2, lines: 3, points: [
        { re: [/9[4-7]|96/], marks: 1, ok: 'About 96 cm³.', miss: 'Read the final volume: about 96 cm³.' },
        { re: [/limiting|excess|same (mass|amount) of (marble|calcium carbonate)|marble.*used up/], marks: 1, ok: 'Marble is limiting.', miss: 'Explain: the acid is in excess, so the amount of marble (0.40 g) decides how much CO₂ forms.' }] },
      { id: 'temp', q: 'Explain, using the Maxwell–Boltzmann distribution, why raising the temperature increases the rate so much.', marks: 3, lines: 4, points: [
        { re: [/activation energy|e ?a\b/], marks: 1, ok: 'Activation energy used.', miss: 'Mention the activation energy.' },
        { re: [/more (particles|molecules).*(energy|e ?a)|greater (proportion|fraction)|area under/], marks: 1, ok: 'More particles have E ≥ Ea.', miss: 'Say a greater proportion of particles have energy ≥ Ea.' },
        { re: [/more (frequent|often)|faster|frequency/], marks: 1, ok: 'More frequent collisions.', miss: 'Add: particles move faster, so collide more often (a smaller effect).' }] }
    ],
    evaluate: [
      { id: 'bungq', q: 'What went wrong? A student dropped the chips into the acid and took about 4 seconds to put the bung in. How does this affect their volumes and their initial rate? How should they fix it?', marks: 3, lines: 4, points: [
        { re: [/gas (escap|lost|leak)|lost (some )?gas|escap/], marks: 1, ok: 'Gas escaped before the bung was in.', miss: 'The gas made in the first seconds escaped before the flask was sealed.' },
        { re: [/(volume|reading|initial rate|rate).*(too )?(low|small|less|lower|underestimat)|less gas/], marks: 1, ok: 'Volumes and initial rate are too low.', miss: 'Every volume is too low, and the initial rate is too low, because the fastest part of the reaction was missed.' },
        { re: [/divided flask|tip|thread|small tube|seal (first|before)|bung (in )?first|separate/], marks: 1, ok: 'You give a fix.', miss: 'Fix: use a divided flask, or hang the chips in a small tube on a thread, seal the flask, then tip them in.' }] },
      { id: 'collq', q: 'Explain why a gas syringe gives more accurate volumes of carbon dioxide than an upturned measuring cylinder over water.', marks: 2, lines: 3, points: [
        { re: [/dissolv|soluble|solubility/], marks: 1, ok: 'CO₂ dissolves in the water.', miss: 'Some carbon dioxide dissolves in the water, so less gas is collected.' },
        { re: [/0\.5|smaller (scale|divisions|uncertainty)|more precise|resolution|graduat/], marks: 1, ok: 'The syringe reads more precisely.', miss: 'The syringe is read to 0.5 cm³, a smaller uncertainty than the cylinder\'s 1 cm³.' }] },
      { id: 'err', q: 'Give two sources of error in the real experiment and how to reduce each.', marks: 2, lines: 4, points: [
        { re: [/gas (escap|lost|leak)|before (the )?bung|delay|bung/], marks: 1, ok: 'Gas lost before sealing.', miss: 'Gas escapes before the bung is in: use a divided flask or tip the chips in from a tube on a thread.' },
        { re: [/chip (size|surface)|uneven|same size|mass|syringe (stick|friction)|temperature (change|rise)|exothermic|reading/], marks: 1, ok: 'A second valid source.', miss: 'Chips are never identical in size: use a powder or weigh and sort chips; syringes can stick.' }] },
      { id: 'lim', q: 'Give one simplification in this model compared with a real experiment.', marks: 1, lines: 2, points: [
        { re: [/acid (conc|used)|constant|exothermic|temperature|shape|uniform|ideal|solubility|dissolv|instant/], marks: 1, ok: 'A valid simplification.', miss: 'For example: the acid concentration and temperature are treated as constant, and every chip is identical.' }] }
    ],
    model: '<ul><li><b>Real-lab choices</b> (Phase 2): readings are rounded to the instrument (syringe 0.5 cm³, cylinder 1 cm³); about 10 % of the CO₂ dissolves when it is collected over water; a delayed bung loses the gas made in the first 4 s. The initial rate is your volume at 10 s ÷ 10 s.</li><li>Volume of CO₂: V(t) = V<sub>max</sub>(1 − e<sup>−kt</sup>), with V<sub>max</sub> = 0.40 g ÷ 100.09 g/mol × 24 000 cm³/mol = 95.9 cm³ (gas at room temperature and pressure).</li>' +
      '<li>k = k₀ × [HCl] × (surface-area factor) × e<sup>−Ea/R (1/T − 1/298 K)</sup> with E<sub>a</sub> = 50 kJ/mol, so the reaction is first order in acid and the rate about doubles every 10 °C.</li>' +
      '<li>Surface-area factors: large 1, medium 1.6, small 2.6, powder 8 (relative). The acid is in excess, so its concentration is treated as constant.</li>' +
      '<li>Each reading has a small random error (±0.5 cm³) and the rate a ±3 % run-to-run variation.</li></ul>',
    setup: setup
  };

  function setup(api) {
    var raf = 0, run = null, last = null, bubbles = [];
    api.stage.innerHTML = '<svg viewBox="0 0 420 200" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="Flask of acid connected to a gas syringe" id="rt-sv"></svg><canvas class="vl-chart" id="rt-ch" style="height:240px;margin-top:8px"></canvas>' +
      '<figure style="margin:10px 0 0"><canvas id="rt-pv" width="840" height="240" style="width:100%;height:auto;background:#f0f9ff;border-radius:12px" role="img" aria-label="Particle view: acid particles colliding with the marble surface"></canvas>' +
      '<figcaption class="small" id="rt-pvc" aria-live="polite" style="margin:4px 0 0"></figcaption></figure>';
    var sv = api.stage.querySelector('#rt-sv'), ch = api.stage.querySelector('#rt-ch');
    // ---------- particle view (Phase 4, 15 Dec 2026): a zoom onto the marble surface, linked to the graph ----------
    // The number of acid particles follows the concentration and falls as the acid is used up (the volume on the graph);
    // their speed follows the temperature; the exposed surface follows the piece size; a collision succeeds with a chance that rises
    // with temperature (Ea = 50 kJ/mol, as in the model). It shows proportions, not real numbers of particles.
    var pv = { V: 0, on: false, P: [], fizz: [], hits: [], cv: api.stage.querySelector('#rt-pv'), cap: api.stage.querySelector('#rt-pvc') };
    (function () {
      var c = pv.cv.getContext('2d'), W = 840, H = 240, base = H - 72, slow = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, lastT = performance.now(), seen = true, capT = 0;
      if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { seen = es[0].isIntersecting; }).observe(pv.cv);
      function surf(v) { return Math.min(W - 40, 280 * Math.pow(AREA[v.size][1], 0.6)); }
      function want(v) { return Math.round(v.c * 16 * Math.max(0.08, 1 - pv.V / VMAX)); }
      function tick(now) {
        requestAnimationFrame(tick); if (!seen || !api.stage.isConnected) return;
        var dt = Math.min(0.05, (now - lastT) / 1000); lastT = now; if (slow) dt *= 0.35;
        var v = api.vals(), n = want(v), sp = 260 * Math.sqrt((v.T + 273) / 298), sw = surf(v), sx = (W - sw) / 2, fr = Math.min(0.9, 0.18 * Math.exp(50000 / 8.314 * (1 / 298.15 - 1 / (v.T + 273.15))));
        while (pv.P.length < n) pv.P.push({ x: 20 + Math.random() * (W - 40), y: 20 + Math.random() * (base - 60), a: Math.random() * 6.283, f: 0 });
        if (pv.P.length > n) pv.P.length = n;
        c.clearRect(0, 0, W, H);
        // the marble: one block for chips, many grains for powder
        c.fillStyle = '#e2e8f0'; c.strokeStyle = '#94a3b8';
        if (v.size === 'powder') { for (var g = 0; g < 26; g++) { c.beginPath(); c.arc(30 + g * 30.5, base + 22, 14, 0, 7); c.fill(); c.stroke(); } }
        else { c.fillRect(sx, base, sw, 40); c.strokeRect(sx, base, sw, 40); for (var q = sx + 6; q < sx + sw - 4; q += 14) { c.fillStyle = '#cbd5e1'; c.fillRect(q, base + 8, 8, 8); c.fillStyle = '#e2e8f0'; } }
        var hitY = v.size === 'powder' ? base + 6 : base;
        pv.P.forEach(function (p) {
          p.x += Math.cos(p.a) * sp * dt; p.y += Math.sin(p.a) * sp * dt;
          if (p.x < 10 || p.x > W - 10) { p.a = Math.PI - p.a; p.x = Math.max(10, Math.min(W - 10, p.x)); }
          if (p.y < 10) { p.a = -p.a; p.y = 10; }
          var onSurf = v.size === 'powder' || (p.x > sx && p.x < sx + sw);
          if (p.y > (onSurf ? hitY : base + 30) - 6) {
            p.a = -p.a; p.y = (onSurf ? hitY : base + 30) - 6;
            if (onSurf && pv.on) { var ok = Math.random() < fr; p.f = ok ? 0.5 : 0.25; p.ok = ok; pv.hits.push({ t: now, ok: ok }); if (ok) { pv.fizz.push({ x: p.x, y: hitY - 8, r: 4 }); p.x = 20 + Math.random() * (W - 40); p.y = 20; } }
          }
          if (p.y > base + 24) p.y = base + 24;
          p.f = Math.max(0, p.f - dt);
          c.beginPath(); c.arc(p.x, p.y, 7, 0, 7); c.fillStyle = p.f > 0 ? (p.ok ? '#f97316' : '#94a3b8') : '#2563eb'; c.fill();
          c.fillStyle = '#fff'; c.font = 'bold 8px system-ui'; c.textAlign = 'center'; c.fillText('H⁺', p.x, p.y + 3);
        });
        pv.fizz.forEach(function (b) { b.y -= 60 * dt; b.r += 3 * dt; c.beginPath(); c.arc(b.x, b.y, b.r, 0, 7); c.strokeStyle = '#0369a1'; c.lineWidth = 1.5; c.stroke(); });
        pv.fizz = pv.fizz.filter(function (b) { return b.y > 0; });
        pv.hits = pv.hits.filter(function (h) { return now - h.t < 2000; });
        c.fillStyle = '#0f172a'; c.font = 'bold 15px system-ui'; c.textAlign = 'left'; c.fillText('Particle view: zoomed in on the marble surface', 14, 22);
        c.font = '13px system-ui'; c.fillStyle = '#334155'; c.fillText('blue = acid particle · orange = successful collision (makes CO₂) · grey = collision with too little energy', 14, H - 8);
        if (now - capT > 500) { capT = now; var ok = pv.hits.filter(function (h) { return h.ok; }).length;
          pv.cap.textContent = pv.on ? ('Collisions with the marble in the last 2 s: ' + pv.hits.length + ', of which successful (made CO₂): ' + ok + '. Acid particles shown: ' + n + ' (they are used up as CO₂ is made, so the rate falls and the graph levels off).') : ('Press Start to see the reaction. Acid particles: ' + n + ' · speed set by ' + v.T + ' °C · surface set by ' + AREA[v.size][0].toLowerCase() + '.'); }
      }
      requestAnimationFrame(tick);
    })();
    function draw(V, live) {
      var v = api.vals(), fill = 'url(#q-l)', piece = v.size === 'powder' ? 1.6 : v.size === 'small' ? 4 : v.size === 'medium' ? 6 : 9, h = '';
      h += '<defs><linearGradient id="q-g" x1="0" x2="1"><stop offset="0" stop-color="#cbd5e1" stop-opacity=".6"/><stop offset=".18" stop-color="#fff" stop-opacity=".95"/><stop offset=".5" stop-color="#f8fafc" stop-opacity=".25"/><stop offset="1" stop-color="#94a3b8" stop-opacity=".6"/></linearGradient><radialGradient id="q-b" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#cbd5e1"/><stop offset="1" stop-color="#475569"/></radialGradient><linearGradient id="q-l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfdbfe"/><stop offset="1" stop-color="#60a5fa"/></linearGradient><filter id="q-s"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-opacity=".25"/></filter></defs>';
      h += '<path d="M44,130 l92,0 l18,30 q4,10 -8,10 l-112,0 q-12,0 -8,-10 z" fill="' + fill + '" opacity=".85"/>';
      if (live) { for (var i = 0; i < (v.size === 'powder' ? 30 : 6); i++) h += '<circle cx="' + (60 + (i * 37) % 64) + '" cy="' + (160 - (i * 7) % 12) + '" r="' + piece * (1 - V / VMAX * 0.9) + '" fill="url(#q-b)"/>'; }
      bubbles.forEach(function (b) { h += '<circle cx="' + b.x + '" cy="' + b.y + '" r="' + b.r + '" fill="#fff" fill-opacity=".6" stroke="#0369a1" stroke-width="1"/>'; });
      h += '<path d="M70,40 l0,40 l-40,80 q-4,10 8,10 l104,0 q12,0 8,-10 l-40,-80 l0,-40 z" fill="url(#q-g)" stroke="#64748b" stroke-width="1.8" filter="url(#q-s)"/><rect x="64" y="30" width="32" height="12" rx="3" fill="#78350f"/><path d="M80,30 l0,-14 l150,0 l0,30" stroke="#334155" stroke-width="3" fill="none"/>';
      var px = 240 + V * 1.5;
      h += '<rect x="230" y="38" width="160" height="22" rx="4" fill="url(#q-g)" stroke="#64748b" stroke-width="1.8" filter="url(#q-s)"/><text x="310" y="30" font-size="10" text-anchor="middle" fill="#475569" font-weight="600">gas syringe (cm³)</text><text x="100" y="186" font-size="10" text-anchor="middle" fill="#475569" font-weight="600">conical flask: marble chips + acid</text>';
      for (var g = 0; g <= 100; g += 10) h += '<line x1="' + (240 + g * 1.5) + '" y1="38" x2="' + (240 + g * 1.5) + '" y2="' + (g % 50 ? 44 : 48) + '" stroke="#334155"/>' + (g % 50 ? '' : '<text x="' + (240 + g * 1.5) + '" y="74" font-size="10" text-anchor="middle">' + g + '</text>');
      h += '<rect x="232" y="40" width="' + (px - 232) + '" height="18" fill="#fef3c7" opacity=".8"/><rect x="' + px + '" y="36" width="5" height="26" fill="#334155"/><line x1="' + (px + 5) + '" y1="49" x2="' + (px + 30) + '" y2="49" stroke="#334155" stroke-width="3"/>';
      h += '<text x="310" y="100" font-size="13" text-anchor="middle" font-weight="700">' + V.toFixed(1) + ' cm³ CO₂</text><text x="310" y="118" font-size="11" text-anchor="middle" fill="#475569">' + v.c.toFixed(2) + ' mol/dm³ HCl · ' + AREA[v.size][0].toLowerCase() + ' · ' + v.T + ' °C</text>';
      sv.innerHTML = h;
    }
    function series(pts) { return (last ? [{ name: 'last run', pts: last.pts, color: '#94a3b8', dash: true }] : []).concat(pts ? [{ name: 'this run', pts: pts, color: '#0072B2' }] : [{ pts: [] }]); }
    function chart(pts) { api.chart(ch, { xLabel: 'Time / s', yLabel: 'Volume of CO₂ / cm³', xmin: 0, xmax: 180, ymin: 0, ymax: 100, series: series(pts) }); }
    function idle() { cancelAnimationFrame(raf); bubbles = []; pv.V = 0; pv.on = false; draw(0, false); chart(null); api.readings([['Time', '0 s'], ['Gas collected', '0.0 cm³'], ['Max possible', VMAX.toFixed(1) + ' cm³']]); api.status('Choose the conditions, then press Start.'); api.enable('rec', false); }
    function start() {
      cancelAnimationFrame(raf);
      var v = api.vals(), kk = k(v) * (1 + (Math.random() * 2 - 1) * 0.03), pts = [];
      for (var t = 0; t <= 180; t++) pts.push([t, Math.min(VMAX, VMAX * (1 - Math.exp(-kk * t)) + (t ? (Math.random() - .5) : 0))]);
      // Phase 2: gas lost before sealing, CO₂ dissolving in water, and readings rounded to the instrument
      var loss = v.bung === false ? pts[4][1] : 0, res = v.coll === 'cyl' ? 1 : 0.5, keep = v.coll === 'cyl' ? 0.9 : 1;
      pts = pts.map(function (q) { return [q[0], Math.round(Math.max(0, (q[1] - loss) * keep) / res) * res]; });
      run = { v: v, pts: pts, rate: (pts[10][1] - pts[0][1]) / 10 }; api.enable('start', false); api.enable('rec', false); api.status('Reaction running… (3 minutes shown in 9 seconds)');
      var t0 = performance.now(), dur = 9000;
      (function loop() {
        var f = Math.min(1, (performance.now() - t0) / dur), t = Math.round(f * 180), V = pts[t][1], rnow = VMAX * kk * Math.exp(-kk * t);
        if (Math.random() < Math.min(0.9, rnow / 2)) bubbles.push({ x: 60 + Math.random() * 60, y: 160, r: 1.5 + Math.random() * 2 });
        bubbles.forEach(function (b) { b.y -= 2.2; }); bubbles = bubbles.filter(function (b) { return b.y > 132; });
        pv.V = V; pv.on = f < 1; draw(V, true); chart(pts.slice(0, t + 1));
        api.readings([['Time', t + ' s'], ['Gas collected', V.toFixed(1) + ' cm³'], ['Rate now', rnow.toFixed(2) + ' cm³/s'], ['Max possible', VMAX.toFixed(1) + ' cm³']]);
        if (f < 1) raf = requestAnimationFrame(loop); else { api.enable('start', true); api.enable('rec', true); api.status('Finished. Initial rate ≈ ' + run.rate.toFixed(2) + ' cm³/s. Press Record trial.'); }
      })();
    }
    api.actions([
      { id: 'start', label: '▶ Start', main: true, fn: start },
      { id: 'stop', label: '■ Reset', fn: function () { if (run) last = run; run = null; api.enable('start', true); idle(); } },
      { id: 'rec', label: '➕ Record trial', fn: function () {
        if (!run) return; var v = run.v, p = run.pts;
        api.record({ series: AREA[v.size][0] + ', ' + v.T + ' °C', c: v.c, size: AREA[v.size][0], T: v.T, v30: +p[30][1].toFixed(1), v60: +p[60][1].toFixed(1), v180: +p[180][1].toFixed(1), rate: +run.rate.toFixed(3),
          how: (v.coll === 'cyl' ? 'measuring cylinder over water' : 'gas syringe') + (v.bung === false ? ', bung delayed' : '') });
        last = run; api.enable('rec', false);
      } }
    ]);
    api.onChange = function (v, id) { if (id) { if (run) last = run; run = null; api.enable('start', true); idle(); } };
    api.onShow = function () { if (!run) idle(); };
    idle();
  }
})();
