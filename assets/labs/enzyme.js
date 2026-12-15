/* Enzyme activity laboratory · BioScienceVista · by BioScienceVista */
(function () {
  var M = window.LABM, LABS = window.LABS = window.LABS || {};
  LABS.enzyme = {
    id: 'enzyme', title: 'Enzyme activity laboratory',
    tags: ['Biology', 'Molecular biology', 'MYP 4–5', 'IB DP C1.1', 'IGCSE', 'A Level'],
    background: '<p>Enzymes are globular proteins that speed up reactions. The substrate binds to the <b>active site</b>, forming an enzyme–substrate complex, and leaves as product. The enzyme is not used up.</p>' +
      '<p><b>Temperature.</b> Warmer molecules move faster, so enzyme and substrate collide more often and with more energy: the rate rises. Above the optimum, bonds holding the enzyme\'s shape break, the active site changes shape and the enzyme is <b>denatured</b>; the rate falls steeply.</p>' +
      '<p><b>pH</b> changes the charges on the active site. Each enzyme has an optimum pH: pepsin in the stomach works best near pH 2, salivary amylase near pH 7.</p>' +
      '<p><b>Substrate concentration.</b> More substrate means more collisions until every active site is busy (saturated). Then the rate levels off at V<sub>max</sub>.</p>' +
      '<p><b>Inhibitors.</b> A competitive inhibitor fits the active site and competes with the substrate, so lots of substrate overcomes it. A non-competitive inhibitor binds elsewhere and changes the active site, so extra substrate cannot overcome it. Examples in this lab: <b>acarbose</b> (competitive) and <b>copper(II) ions</b> (non-competitive) for amylase; <b>hydroxylamine</b> (competitive) and <b>copper(II) ions</b> for catalase; <b>pepstatin</b> (competitive) and <b>mercury(II) ions</b> for pepsin. The model treats every inhibitor with the same strength, so compare the <i>pattern</i>, not the exact numbers.</p>',
    objectives: ['Measure the initial rate of an enzyme-controlled reaction.', 'Find the optimum temperature and pH of an enzyme from your own data.', 'Explain the shape of rate graphs using collisions, active sites and denaturation.', 'Compare competitive and non-competitive inhibition.'],
    rq: 'How does temperature affect the initial rate of reaction of salivary amylase? (Then extend it: pH, substrate concentration, enzyme concentration and inhibitors.)',
    hypPrompt: 'Predict how the rate will change from 0 °C to 70 °C, and explain why: "If … then … because …"',
    hypothesis: { marks: 3, points: [
      { re: [/\bif\b.*\bthen\b|\bas\b.*\b(increase|rise)s?\b/], marks: 1, ok: 'Clear prediction.', miss: 'Write the prediction as "If … then …".' },
      { re: [/kinetic|collision|collide|move faster|more energy/], marks: 1, ok: 'You explain the rise with kinetic energy and collisions.', miss: 'Explain the rise: molecules gain kinetic energy and collide more often.' },
      { re: [/denatur|active site.*(shape|change)|shape.*active site/], marks: 1, ok: 'You explain the fall with denaturation.', miss: 'Explain what happens above the optimum: the active site changes shape (denaturation).' }],
      wrong: [{ re: /enzymes? (are|is|get|gets)? ?killed|kills? the enzyme/, msg: 'Enzymes are not alive, so they are not killed: they are denatured.' }] },
    variables: { iv: 'temperature (°C)', dv: 'initial rate of reaction (mmol/dm³ of product per minute), measured over the first minute',
      cv: ['pH of the buffer (pH 6.8 for amylase)', 'starting substrate concentration (20 mmol/dm³)', 'enzyme concentration (1.0, relative)', 'no inhibitor', 'time over which the rate is measured (60 s)'] },
    apparatus: ['Enzyme solution and buffer solutions (pH 1–12)', 'Substrate solution (e.g. 1 % starch for amylase)', 'Thermostatic water baths, 0–90 °C', 'Thermometer, stopwatch, pipettes', 'Colorimeter or iodine test to follow the reaction', 'Test tubes and rack'],
    safety: ['Wear eye protection: buffers can be acidic or alkaline.', 'Take care with water baths above 50 °C: use tongs or a test-tube holder.', 'Hydrogen peroxide (catalase) is an irritant: wash off spills with water.', 'Enzymes can cause allergies: avoid skin contact and do not breathe in powders.'],
    method: ['Choose the enzyme and set the pH, substrate and enzyme concentration. Leave them the same for the whole temperature investigation.', 'Choose your instruments: the thermometer and how you measure the enzyme. Better instruments give smaller uncertainties and less random error. Tick <b>equilibrate</b> so both tubes reach the bath temperature before you mix them.', 'Set the temperature and press <b>Start</b>. The model runs for 3 minutes (shown faster).', 'When it stops, press <b>Record trial</b> to add the initial rate to your results table.', 'Repeat each temperature three times. Change the temperature in steps of 10 °C (smaller steps near the optimum).', 'In <b>4 Results</b>, plot the mean initial rate against temperature.'],
    controls: [
      { id: 'enz', label: 'Enzyme', type: 'select', value: 'amylase', options: Object.keys(M.ENZYMES).map(function (k) { return [k, M.ENZYMES[k].name]; }) },
      { id: 'T', label: 'Temperature', min: 0, max: 90, step: 1, value: 37, unit: '°C' },
      { id: 'pH', label: 'pH', min: 1, max: 12, step: 0.1, value: 6.8, dp: 1 },
      { id: 'S', label: 'Substrate concentration', min: 1, max: 100, step: 1, value: 20, unit: 'mmol/dm³' },
      { id: 'E', label: 'Enzyme concentration (relative)', min: 0.2, max: 2, step: 0.1, value: 1, dp: 1 },
      { id: 'inh', label: 'Inhibitor', type: 'select', value: 'none', options: [['none', 'None'], ['comp', 'Competitive: acarbose'], ['non', 'Non-competitive: copper(II) ions (copper sulfate)']] },
      { id: 'I', label: 'Inhibitor concentration', min: 0, max: 10, step: 0.5, value: 4, unit: 'mmol/dm³', dp: 1 },
      // Phase 2 (15 Dec 2026): real-lab choices. Instruments change the uncertainty and random error; skipping equilibration is a real mistake.
      { id: 'thermo', label: 'Thermometer', type: 'select', value: 'glass', options: [['glass', 'Liquid-in-glass, ±0.5 °C'], ['probe', 'Digital probe, ±0.1 °C']] },
      { id: 'vol', label: 'Measuring the enzyme', type: 'select', value: 'pip', options: [['pip', '1 cm³ graduated pipette, ±0.01 cm³'], ['drop', 'Dropper (counting drops), about ±0.05 cm³']] },
      { id: 'eq', label: 'Leave both tubes in the water bath for 5 minutes before mixing (equilibrate)', type: 'check', value: true }
    ],
    columns: [
      { key: 'enzyme', label: 'Enzyme', num: false, group: true }, { key: 'T', label: 'Temperature', unit: '°C', dp: 0 }, { key: 'pH', label: 'pH', dp: 1 },
      { key: 'S', label: 'Substrate', unit: 'mmol/dm³', dp: 0 }, { key: 'E', label: 'Enzyme conc.', dp: 1 }, { key: 'inh', label: 'Inhibitor', num: false, group: true },
      { key: 'rate', label: 'Initial rate', unit: 'mmol/dm³/min', dp: 2 }, { key: 'P3', label: 'Product after 3 min', unit: 'mmol/dm³', dp: 2 },
      { key: 'uT', label: 'Temperature uncertainty ±', unit: '°C', dp: 1 }, { key: 'eqd', label: 'Equilibrated', num: false, group: true }
    ],
    graph: { x: 'T', y: 'rate', group: 'enzyme' },
    hints: ['Keep everything except temperature the same. Change only one control at a time.', 'Repeat each temperature three times; the results table and graph use the mean.', 'Near the peak, try steps of 2–5 °C to find the optimum more precisely.', 'To compare inhibitors, set the temperature and pH to the optimum, then vary the substrate concentration from 1 to 100 mmol/dm³ with each inhibitor.'],
    analyse: [
      { id: 'opt', q: 'From your results, what is the optimum temperature of the enzyme you tested most? Give a number.', marks: 1, lines: 1,
        number: { value: function (c) { return bestX(c.trials, 'T'); }, abs: 4, tol: 0, unit: '°C', dp: 0, missing: 'Record trials at several temperatures (with the same enzyme) first.' } },
      { id: 'shape', q: 'Describe and explain the shape of your graph of initial rate against temperature.', marks: 4, lines: 5, points: [
        { re: [/(increase|rise|go(es)? up).*(optimum|peak|maximum)|up to/], marks: 1, ok: 'You describe the rise to a peak.', miss: 'Describe the rise up to the optimum.' },
        { re: [/kinetic|collision|collide/], marks: 1, ok: 'Rise explained with kinetic energy / collisions.', miss: 'Explain the rise: more kinetic energy, more frequent successful collisions.' },
        { re: [/(decrease|fall|drop|go(es)? down)/], marks: 1, ok: 'You describe the fall.', miss: 'Describe the steep fall above the optimum.' },
        { re: [/denatur|active site.*shape|shape.*active site|bonds? break/], marks: 1, ok: 'Fall explained with denaturation.', miss: 'Explain the fall: bonds break, the active site changes shape, substrate no longer fits.' }],
        wrong: [{ re: /killed|dies|die\b/, msg: 'Enzymes are not living, so they cannot be killed; they are denatured.', minus: 1 }] },
      { id: 'inhib', q: 'Compare the effect of a competitive and a non-competitive inhibitor at high substrate concentration. Explain the difference.', marks: 3, lines: 4, points: [
        { re: [/competitive.*(overcome|same|reach|catch up|no (real )?effect|little effect)|(overcome|outcompete).*competitive/], marks: 1, ok: 'Competitive inhibition is overcome by more substrate.', miss: 'State that at high substrate the competitive inhibitor has little effect.' },
        { re: [/non.?competitive.*(lower|still|cannot|can\'t|reduced|less)|(lower|reduced) (vmax|maximum)/], marks: 1, ok: 'Non-competitive lowers the maximum rate.', miss: 'State that the non-competitive inhibitor still lowers the maximum rate.' },
        { re: [/(compete|same shape|binds? to the active site|fits? the active site).*|allosteric|another site|different site|elsewhere|changes? the (shape of the )?active site/], marks: 1, ok: 'Mechanism explained.', miss: 'Explain where each inhibitor binds: active site, or another (allosteric) site that changes the active site.' }] },
      { id: 'concl', q: 'Write a conclusion that answers the research question. Quote figures from your results.', marks: 3, lines: 4, points: [
        { re: [/\d/], marks: 1, ok: 'You quote data.', miss: 'Quote at least two values from your table (temperature and rate).' },
        { re: [/optimum|peak|maximum|highest/], marks: 1, ok: 'You state the optimum.', miss: 'State the optimum temperature.' },
        { re: [/(as|when) (the )?temperature (increase|rise)|increas.*then.*decreas|rise.*then.*fall/], marks: 1, ok: 'You describe the overall relationship.', miss: 'Describe the trend: rate rises to the optimum, then falls.' }] }
    ],
    evaluate: [
      { id: 'unc', q: 'Your thermometer reads to ±0.5 °C and a digital probe reads to ±0.1 °C. Explain whether this uncertainty matters more near the optimum or far from it, and which instrument you would choose.', marks: 3, lines: 4, points: [
        { re: [/optimum|peak|steep|changes? (quickly|fast|a lot)|sensitive|denatur/], marks: 1, ok: 'You link the uncertainty to how fast the rate changes near the optimum.', miss: 'Near the optimum (and above it) the rate changes a lot for a small change in temperature, so a small temperature error matters more there.' },
        { re: [/probe|digital|0\.1|data ?logger|more precise|higher resolution|smaller uncertainty/], marks: 1, ok: 'You choose the more precise instrument.', miss: 'Choose the digital probe (±0.1 °C): its smaller uncertainty.' },
        { re: [/(small|tiny|insignificant|negligible).*(compar|step|interval|10)|step|interval|percentage uncertainty|%/], marks: 1, ok: 'You compare the uncertainty with the size of your temperature steps.', miss: 'Compare ±0.5 °C with your temperature steps (e.g. 10 °C): it is small there, but not for 2 °C steps near the optimum.' }] },
      { id: 'wrong', q: 'What went wrong? Another student forgot to equilibrate: they mixed enzyme and substrate straight from the bench (22 °C) and then put the tube in the bath. Their rate at 5 °C was higher than yours and their rate at 60 °C was different from yours. Explain why, and how to fix it.', marks: 3, lines: 4, points: [
        { re: [/room temperature|22|bench|not (yet|at) the (bath|set) temperature|actual temperature|warm(er)?|cool(er)?|took time/], marks: 1, ok: 'You explain that the mixture was not at the set temperature.', miss: 'Explain that the mixture started near room temperature (22 °C), so for the first minute it was not at the bath temperature.' },
        { re: [/(5|cold|low).*(warm|faster|higher|more kinetic)|(60|hot|high).*(cool|less denatur|not (fully )?denatur|still active)/], marks: 1, ok: 'You link this to the rates at 5 °C and 60 °C.', miss: 'At 5 °C the mixture was warmer than 5 °C, so the rate was higher; at 60 °C it was cooler at first, so less enzyme had denatured.' },
        { re: [/equilibrat|leave .*(in )?(the )?(water )?bath|pre-?warm|pre-?cool|wait .*(5|five) ?min/], marks: 1, ok: 'You give the fix: equilibrate first.', miss: 'Fix: leave both tubes in the bath for about 5 minutes before mixing (equilibrate).' }] },
      { id: 'rep', q: 'Why did you repeat each temperature and calculate a mean?', marks: 2, lines: 3, points: [
        { re: [/anomal|outlier|odd result/], marks: 1, ok: 'Repeats help spot anomalies.', miss: 'Mention spotting anomalies.' },
        { re: [/reliab|random error|variation|precis|consistent/], marks: 1, ok: 'A mean reduces the effect of random error.', miss: 'Mention random error / reliability.' }] },
      { id: 'lim', q: 'Give one way a real laboratory experiment would differ from this model, and how you would control it.', marks: 2, lines: 3, points: [
        { re: [/temperature.*(change|drop|vary|not constant)|water bath|equilibrat|pre.?warm|acclimat/], marks: 1, ok: 'Temperature control is a real issue.', miss: 'For example: solutions must reach the bath temperature before mixing (equilibrate for 5 minutes).' },
        { re: [/timing|reaction time|end.?point|colou?r.*judg|subjective|human|colorimeter|stopwatch|data logger/], marks: 1, ok: 'Measurement error in the real lab.', miss: 'Mention a measurement problem, e.g. judging a colour change, and a fix (colorimeter, data logger).' }] },
      { id: 'ext', q: 'Suggest a further investigation you could carry out with this lab, and predict its result.', marks: 2, lines: 3, points: [
        { re: [/ph|substrate|enzyme concentration|inhibitor|pepsin|catalase|thermostable|taq/], marks: 1, ok: 'A suitable new independent variable.', miss: 'Name one new variable to change.' },
        { re: [/predict|expect|will|would/], marks: 1, ok: 'You make a prediction.', miss: 'Say what you expect to happen.' }] }
    ],
    model: '<ul><li>Rate follows the <b>Michaelis–Menten</b> equation: v = V<sub>max</sub>[S] / (K<sub>m</sub> + [S]), with V<sub>max</sub> proportional to enzyme concentration.</li>' +
      '<li><b>Temperature</b>: the rate constant follows the Arrhenius equation (activation energy 50 kJ/mol, so about ×1.9 per 10 °C) multiplied by the fraction of enzyme still folded (a two-state unfolding curve). Denaturation in the model is instant; in real enzymes it also depends on how long they are heated.</li>' +
      '<li><b>pH</b>: activity is a bell-shaped curve around each enzyme\'s optimum pH.</li>' +
      '<li><b>Inhibitors</b>: competitive raises K<sub>m</sub> to K<sub>m</sub>(1 + [I]/K<sub>i</sub>); non-competitive lowers V<sub>max</sub> to V<sub>max</sub>/(1 + [I]/K<sub>i</sub>), with K<sub>i</sub> = 2 mmol/dm³.</li>' +
      '<li>Substrate is used up as the reaction runs, so the product curve flattens over time. The <b>initial rate</b> is product formed in the first minute.</li>' +
      '<li>Each reading has a random error of about ±3 %, like a real measurement. The particles on screen show proportions, not real numbers of molecules.</li>' +
      '<li><b>Instruments</b> (Phase 2): the true temperature in the tube differs from the reading by up to the thermometer\'s uncertainty (±0.5 °C or ±0.1 °C). Measuring the enzyme with a dropper adds about ±8 % random error to the amount of enzyme; a graduated pipette adds about ±1 %. <b>Not equilibrating</b>: the mixture starts at room temperature (22 °C) and warms or cools towards the bath, so during the first minute its average temperature is about one third of the way back towards 22 °C.</li>' +
      '<li>Enzyme constants are typical classroom values, not measured data for one particular enzyme.</li></ul>',
    setup: setup
  };

  function bestX(trials, key) {   // x with the highest mean rate, using the enzyme with most trials
    if (!trials.length) return null;
    var cnt = {}; trials.forEach(function (t) { cnt[t.enzyme] = (cnt[t.enzyme] || 0) + 1; });
    var enz = Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a]; })[0], by = {};
    trials.filter(function (t) { return t.enzyme === enz; }).forEach(function (t) { (by[t[key]] = by[t[key]] || []).push(t.rate); });
    var best = null, bv = -1; Object.keys(by).forEach(function (x) { var m = by[x].reduce(function (s, v) { return s + v; }, 0) / by[x].length; if (m > bv) { bv = m; best = +x; } });
    return Object.keys(by).length >= 3 ? best : null;
  }

  function setup(api) {
    var E = api.E, fx = api.fx;
    api.stage.innerHTML = '<canvas class="vl-stage" id="ez-cv" height="260" style="height:260px" aria-label="Particles in the reaction mixture"></canvas>' +
      '<p class="vl-note" style="margin:.4em 0"><span style="color:#2563eb">● enzyme</span> · <span style="color:#d97706">●● substrate (e.g. starch, a chain)</span> · <span style="color:#059669">●● product (e.g. maltose)</span> · <span style="color:#c2410c">▲ inhibitor</span> · background colour shows temperature</p>' +
      '<canvas class="vl-chart" id="ez-ch" style="height:220px"></canvas>';
    var cv = api.stage.querySelector('#ez-cv'), ch = api.stage.querySelector('#ez-ch'), raf = null, run = null, last = null, parts = [], enzymes = [], inhs = [];
    function o() { var v = api.vals(); return { enzyme: v.enz, T: v.T, pH: v.pH, S: v.S, E: v.E, inh: v.inh, I: v.inh === 'none' ? 0 : v.I, thermo: v.thermo || 'glass', vol: v.vol || 'pip', eq: v.eq !== false }; }
    // the conditions the enzyme really meets in this trial: thermometer error, measuring error, and the start temperature if not equilibrated
    function real(v) {
      var uT = v.thermo === 'probe' ? 0.1 : 0.5, gauss = function () { return (Math.random() + Math.random() + Math.random() - 1.5) / 1.5; };
      var T = v.T + gauss() * uT; if (!v.eq) T = T + (22 - T) * 0.35;
      var E = v.E * (1 + gauss() * (v.vol === 'drop' ? 0.08 : 0.01));
      return Object.assign({}, v, { T: T, E: Math.max(0.05, E), uT: uT });
    }
    function rnd(a, b) { return a + Math.random() * (b - a); }
    function build() {
      var W = cv.clientWidth || 500, H = 260, v = o(); parts = []; enzymes = []; inhs = [];
      var n = Math.max(6, Math.min(140, Math.round(v.S * 1.4)));
      for (var i = 0; i < n; i++) parts.push({ x: rnd(10, W - 10), y: rnd(10, H - 10), vx: rnd(-1, 1), vy: rnd(-1, 1), p: false });
      for (var j = 0; j < Math.round(v.E * 6); j++) enzymes.push({ x: rnd(30, W - 30), y: rnd(30, H - 30), vx: rnd(-.4, .4), vy: rnd(-.4, .4), a: rnd(0, 6) });
      for (var k = 0; k < Math.round(v.I * 2); k++) if (v.inh !== 'none') inhs.push({ x: rnd(10, W - 10), y: rnd(10, H - 10), vx: rnd(-1, 1), vy: rnd(-1, 1) });
    }
    function draw(frac) {
      var dpr = window.devicePixelRatio || 1, W = cv.clientWidth || 500, H = 260; cv.width = W * dpr; cv.height = H * dpr;
      var c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
      var tv = Math.max(0, Math.min(1, o().T / 90)), bg = c.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, 'rgb(' + Math.round(224 + 30 * tv) + ',' + Math.round(242 - 30 * tv) + ',' + Math.round(254 - 70 * tv) + ')'); bg.addColorStop(1, '#ffffff'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
      function sph(x, y, r, col) { var g = c.createRadialGradient(x - r * .35, y - r * .35, r * .1, x, y, r); g.addColorStop(0, '#fff'); g.addColorStop(.35, col); g.addColorStop(1, 'rgba(0,0,0,.45)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
      var v = o(), f = M.enzymeFactors(M.ENZYMES[v.enzyme], v.T, v.pH), sp = 0.4 + v.T / 40;
      var want = Math.round(parts.length * frac), have = parts.filter(function (p) { return p.p; }).length;
      for (var i = 0; i < parts.length && have < want; i++) if (!parts[i].p) { parts[i].p = true; have++; }
      function move(p, s) { p.x += p.vx * s; p.y += p.vy * s; if (p.x < 6 || p.x > W - 6) p.vx *= -1; if (p.y < 6 || p.y > H - 6) p.vy *= -1; p.x = Math.max(6, Math.min(W - 6, p.x)); p.y = Math.max(6, Math.min(H - 6, p.y)); }
      parts.forEach(function (p) { move(p, sp); if (p.p) { c.strokeStyle = '#047857'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(p.x - 3, p.y); c.lineTo(p.x + 3, p.y); c.stroke(); sph(p.x - 3.2, p.y, 3.2, '#10b981'); sph(p.x + 3.2, p.y, 3.2, '#10b981'); } else { c.strokeStyle = '#b45309'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(p.x - 5, p.y + 1); c.lineTo(p.x + 5, p.y - 1); c.stroke(); sph(p.x - 4, p.y + 1, 3.4, '#f59e0b'); sph(p.x + 4, p.y - 1, 3.4, '#f59e0b'); } });
      inhs.forEach(function (p) { move(p, sp); var g = c.createLinearGradient(p.x - 4, p.y - 4, p.x + 4, p.y + 4); g.addColorStop(0, '#fdba74'); g.addColorStop(1, '#c2410c'); c.fillStyle = g; c.beginPath(); c.moveTo(p.x, p.y - 5); c.lineTo(p.x + 5, p.y + 4); c.lineTo(p.x - 5, p.y + 4); c.closePath(); c.fill(); });
      var denat = 1 - f.folded, phOff = 1 - f.ph;
      enzymes.forEach(function (e) {
        move(e, sp * 0.4); e.a += 0.01;
        c.save(); c.translate(e.x, e.y); c.rotate(e.a); var eg = c.createRadialGradient(-6, -6, 2, 0, 0, 22); eg.addColorStop(0, '#bfdbfe'); eg.addColorStop(.55, denat > .5 ? '#64748b' : '#2563eb'); eg.addColorStop(1, '#1e3a8a'); c.fillStyle = eg; c.shadowColor = 'rgba(15,23,42,.3)'; c.shadowBlur = 4; c.beginPath();
        for (var k = 0; k <= 40; k++) { var t = k / 40 * Math.PI * 2, r = 16 + (denat * 6 + phOff * 3) * Math.sin(5 * t + e.a * 3);
          var notch = denat < 0.5 && Math.abs(Math.atan2(Math.sin(t), Math.cos(t))) < 0.45 ? 7 * (1 - denat * 2) * (1 - phOff * 0.6) : 0;
          var rr = r - notch; k ? c.lineTo(rr * Math.cos(t), rr * Math.sin(t)) : c.moveTo(rr * Math.cos(t), rr * Math.sin(t)); }
        c.fill(); c.shadowBlur = 0; c.restore();
      });
      inset(c, W, denat, phOff, frac);
      c.fillStyle = '#334155'; c.font = '12px system-ui'; c.fillText(v.T + ' °C · pH ' + fx(v.pH, 1) + (denat > 0.5 ? ' · enzyme denatured (active site lost its shape)' : phOff > 0.7 ? ' · active site charges changed by pH' : ''), 8, 16);
    }
    function inset(c, W, denat, phOff, frac) {   // close-up: active site, enzyme–substrate complex, products; shape changes when denatured
      var x0 = W - 150, y0 = 28, cx = x0 + 70, cy = y0 + 70, t = performance.now() / 1000, ph = (t % 4) / 4, bad = denat > .5 || phOff > .7;
      c.fillStyle = 'rgba(255,255,255,.93)'; c.strokeStyle = '#cbd5e1'; c.lineWidth = 1.5; c.beginPath(); c.roundRect ? c.roundRect(x0, y0 - 18, 146, 152, 12) : c.rect(x0, y0 - 18, 146, 152); c.fill(); c.stroke();
      c.fillStyle = '#334155'; c.font = 'bold 11px system-ui'; c.fillText('close-up', x0 + 8, y0 - 4);
      var eg = c.createRadialGradient(cx - 14, cy - 10, 4, cx, cy + 10, 52); eg.addColorStop(0, '#bfdbfe'); eg.addColorStop(.6, bad ? '#64748b' : '#2563eb'); eg.addColorStop(1, '#1e3a8a'); c.fillStyle = eg; c.beginPath();
      for (var k = 0; k <= 60; k++) { var a = k / 60 * Math.PI * 2, r = 30 + (bad ? 5 * Math.sin(6 * a + t) : 0), notch = !bad && Math.abs(Math.atan2(Math.sin(a + Math.PI / 2), Math.cos(a + Math.PI / 2))) < .42 ? 12 : 0, rr = r - notch; var px = cx + rr * Math.cos(a), py = cy + 22 + rr * Math.sin(a); k ? c.lineTo(px, py) : c.moveTo(px, py); } c.fill();
      if (!bad) { var sy = ph < .4 ? y0 + 8 + ph / .4 * 22 : cy - 6, split = ph > .65; c.fillStyle = '#f59e0b';
        if (!split) { [[-7, 0], [7, 0]].forEach(function (d) { var g = c.createRadialGradient(cx + d[0] - 2, sy - 2, 1, cx + d[0], sy, 7); g.addColorStop(0, '#fff'); g.addColorStop(.4, '#f59e0b'); g.addColorStop(1, '#92400e'); c.fillStyle = g; c.beginPath(); c.arc(cx + d[0], sy, 7, 0, 7); c.fill(); }); }
        else { var o2 = (ph - .65) / .35 * 30; [[-7 - o2, -o2], [7 + o2, -o2]].forEach(function (d) { var g = c.createRadialGradient(cx + d[0] - 2, cy - 6 + d[1] - 2, 1, cx + d[0], cy - 6 + d[1], 6); g.addColorStop(0, '#fff'); g.addColorStop(.4, '#10b981'); g.addColorStop(1, '#065f46'); c.fillStyle = g; c.beginPath(); c.arc(cx + d[0], cy - 6 + d[1], 6, 0, 7); c.fill(); }); } }
      c.fillStyle = '#0f172a'; c.font = '600 10px system-ui'; c.textAlign = 'center';
      c.fillText(bad ? (denat > .5 ? 'denatured: active site lost' : 'pH changed the active site') : ph < .4 ? 'substrate collides' : ph < .65 ? 'enzyme–substrate complex' : 'products released', cx, y0 + 128); c.textAlign = 'start';
      if (!bad) { c.strokeStyle = '#475569'; c.lineWidth = 1; c.beginPath(); c.moveTo(cx + 10, cy - 6); c.lineTo(cx + 34, cy - 20); c.stroke(); c.textAlign = 'end'; c.fillText('active site', cx + 70, cy - 23); c.textAlign = 'start'; }
    }
    function liveChart(series) {
      api.chart(ch, { xLabel: 'Time / s', yLabel: 'Product / mmol dm⁻³', xmin: 0, xmax: 180, ymin: 0, series: series });
    }
    function readings(r, P, t) {
      var v = o();
      api.readings([['Time', t + ' s'], ['Product', fx(P, 2) + ' mmol/dm³'], ['Rate now', fx(r.v, 2) + ' mmol/dm³/min'], ['V max', fx(r.Vmax, 2) + ' mmol/dm³/min'], ['Active enzyme', Math.round(r.f.folded * r.f.ph * 100) + ' %'], ['Km', fx(r.Km, 1) + ' mmol/dm³']]);
    }
    function idle() {
      cancelAnimationFrame(raf); var r = M.enzymeRate(o()); build();
      (function loop() { draw(0); raf = requestAnimationFrame(loop); })();
      readings(r, 0, 0); api.status('Set the conditions, then press Start.');
      liveChart(last ? [{ name: 'last run', pts: last.pts, color: '#94a3b8', dash: true }] : [{ pts: [] }]);
      api.enable('rec', false);
    }
    function start() {
      cancelAnimationFrame(raf); build();
      var v = o(), rv = real(v), course = M.enzymeTimeCourse(rv, 180), noise = 1 + (Math.random() * 2 - 1) * 0.03, t0 = performance.now(), dur = 6000;
      var pts = course.map(function (p) { return [p.t, p.P * noise]; });
      run = { v: v, rv: rv, pts: pts, noise: noise };
      api.enable('start', false); api.enable('rec', false); api.status('Reaction running… (3 minutes shown in 6 seconds)');
      (function loop() {
        var k = Math.min(1, (performance.now() - t0) / dur), t = Math.round(k * 180), P = pts[t][1];
        draw(Math.min(1, P / v.S)); readings(M.enzymeRate(Object.assign({}, v, { S: Math.max(0, v.S - P) })), P, t);
        liveChart((last ? [{ name: 'last run', pts: last.pts, color: '#94a3b8', dash: true }] : []).concat([{ name: 'this run', pts: pts.slice(0, t + 1), color: '#0072B2' }]));
        if (k < 1) raf = requestAnimationFrame(loop);
        else { api.enable('start', true); api.enable('rec', true); api.status('Finished. Initial rate = ' + fx(pts[60][1], 2) + ' mmol/dm³ per min. Press Record trial.'); (function idleLoop() { draw(Math.min(1, P / v.S)); raf = requestAnimationFrame(idleLoop); })(); }
      })();
    }
    api.actions([
      { id: 'start', label: '▶ Start', main: true, fn: start },
      { id: 'stop', label: '■ Stop / reset', fn: function () { if (run && run.pts) last = run; run = null; api.enable('start', true); idle(); } },
      { id: 'rec', label: '➕ Record trial', fn: function () {
        if (!run) return; var v = run.v, e = M.ENZYMES[v.enzyme];
        api.record({ enzyme: e.name.split(' (')[0], T: v.T, pH: v.pH, S: v.S, E: v.E, inh: v.inh === 'none' ? 'none' : M.inhName(v.enzyme, v.inh) + (v.inh === 'comp' ? ' (competitive)' : ' (non-competitive)'), rate: run.pts[60][1], P3: run.pts[180][1], uT: run.rv.uT, eqd: v.eq ? 'yes' : 'no' });
        last = run; api.enable('rec', false);
      } }
    ]);
    // the inhibitor list names a real inhibitor for the enzyme chosen (14 Dec 2026)
    function nameInhibitors() { var v = api.vals(), sel = document.getElementById('c-inh'); if (!sel) return; Array.prototype.forEach.call(sel.options, function (op) { if (op.value === 'comp') op.textContent = 'Competitive: ' + M.inhName(v.enz, 'comp'); else if (op.value === 'non') op.textContent = 'Non-competitive: ' + M.inhName(v.enz, 'non'); }); }
    api.onChange = function (v, id) { if (id === 'enz' || !id) nameInhibitors(); if (id) { if (run) last = run; run = null; api.enable('start', true); idle(); } };
    setTimeout(nameInhibitors, 0);
    api.onShow = function () { if (!run) idle(); };
    idle();
  }
})();
