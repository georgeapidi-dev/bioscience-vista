/* MYP 4 (Grade 9) exam-style task, Criteria B and C: factors affecting ventilation rate · BioScienceVista · by BioScienceVista (26 Nov 2026).
   Students design an investigation into ONE factor (altitude / atmospheric pressure, air temperature, stress or emotion, age, smoking),
   run it in a breathing simulator that records every trial automatically, process the data (means, ranges), draw the graph in the
   built-in graphing tool, analyse, and evaluate. Every written answer gets rule-based feedback against the MYP Sciences strands;
   the marks give a level (1-8) for Criterion B and for Criterion C. Saved in the browser and, signed in, sent to the teacher (Lab work). */
(function () {
  var host = document.getElementById('vt'); if (!host) return;
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var KEY = 'bv-venttask', S = (function () { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } })() || {};
  S.ans = S.ans || {}; S.rows = S.rows || []; S.g = S.g || {}; S.id = S.id || (crypto.randomUUID ? crypto.randomUUID() : String(Date.now())); S.started = S.started || new Date().toISOString();
  function keep() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  /* ---------- the factors and the model ---------- */
  var F = {
    alt: { name: 'Altitude (atmospheric pressure)', iv: 'altitude', unit: 'm', cont: true, levels: [0, 1000, 2000, 2400, 3000, 4000, 5000] },
    temp: { name: 'Air temperature', iv: 'air temperature', unit: '°C', cont: true, levels: [10, 15, 20, 25, 30, 35, 40] },
    stress: { name: 'Stress or emotion', iv: 'stress level', unit: '', cont: false, levels: ['Calm', 'Mildly anxious', 'Very stressed (exam fear)'] },
    age: { name: 'Age', iv: 'age', unit: 'years', cont: true, levels: [8, 12, 16, 25, 40, 60, 75] },
    smoke: { name: 'Smoking', iv: 'smoking', unit: '', cont: false, levels: ['Non-smoker', 'Light smoker (5 a day)', 'Heavy smoker (20 a day)'] }
  };
  function pressure(alt) { return 101.3 * Math.exp(-alt / 8400); }   // kPa
  function model(v) {   // resting values for a healthy volunteer
    var br = 13, tv = 0.5;
    // age: children breathe faster with smaller breaths; older adults slightly faster, smaller tidal volume
    var a = +v.age; if (a < 16) { br += (16 - a) * 0.75; tv -= (16 - a) * 0.028; } else if (a > 30) { br += (a - 30) * 0.05; tv -= (a - 30) * 0.0015; }
    // altitude: less oxygen in each breath (lower partial pressure), so breathe faster and deeper
    var drop = 1 - pressure(+v.alt) / 101.3; br *= 1 + drop * 1.1; tv *= 1 + drop * 0.9;
    // air temperature: above about 25 °C breathing speeds up a little (heat loss, metabolic rate)
    var T = +v.temp; if (T > 24) br += (T - 24) * 0.18; if (T < 12) br += (12 - T) * 0.08;
    // stress: adrenaline raises breathing rate; breaths get a little shallower
    br += { Calm: 0, 'Mildly anxious': 3.5, 'Very stressed (exam fear)': 8 }[v.stress] || 0; tv -= { Calm: 0, 'Mildly anxious': 0.02, 'Very stressed (exam fear)': 0.05 }[v.stress] || 0;
    // smoking: damaged alveoli and airways, so less efficient gas exchange: faster, shallower breathing
    br += { 'Non-smoker': 0, 'Light smoker (5 a day)': 1.8, 'Heavy smoker (20 a day)': 3.8 }[v.smoke] || 0; tv -= { 'Non-smoker': 0, 'Light smoker (5 a day)': 0.03, 'Heavy smoker (20 a day)': 0.07 }[v.smoke] || 0;
    return { br: br, tv: Math.max(0.18, tv) };
  }
  function measure(v) { var m = model(v), r = function () { return (Math.random() + Math.random() + Math.random() - 1.5) / 1.5; };
    var br = Math.max(6, Math.round(m.br + r() * 1.4)), tv = Math.max(0.15, +(m.tv + r() * 0.035).toFixed(2)); return { br: br, tv: tv, ve: +(br * tv).toFixed(2) }; }

  /* ---------- marking rules (MYP Sciences strands) ---------- */
  function mk(id, crit, strand, q, marks, points, lines) { return { id: id, crit: crit, strand: strand, q: q, marks: marks, points: points, lines: lines || 3 }; }
  var B = [
    mk('rq', 'B', 'i', 'Write a focused <b>research question</b> for the factor you chose. Name the independent variable and the dependent variable, with units.', 3, [
      [/how|what is the effect|does .* affect|effect of/i, 'Written as a question to investigate.', 'Write it as a question: "How does … affect …?"'],
      [/ventilation|breath(ing|s)? (rate|per minute)|tidal|minute volume/i, 'Names the dependent variable (ventilation rate / breathing rate).', 'Name the dependent variable: ventilation rate or breaths per minute.'],
      [/altitude|pressure|temperature|stress|anxi|emotion|age|smok/i, 'Names the independent variable.', 'Name your independent variable (altitude, temperature, stress, age or smoking).']]),
    mk('expl', 'B', 'i', 'Explain, using scientific knowledge, why this factor might affect ventilation rate.', 3, [
      [/oxygen|o2|o₂|carbon dioxide|co2|co₂/i, 'Links to oxygen or carbon dioxide.', 'Mention oxygen supply or carbon dioxide levels in the blood.'],
      [/brain|medulla|chemoreceptor|respiratory cent|adrenaline|nervous/i, 'Explains how breathing is controlled (brain / chemoreceptors / adrenaline).', 'Explain what detects the change and controls breathing (brain, chemoreceptors, adrenaline).'],
      [/respir|gas exchange|alveol|partial pressure|haemoglobin|diffus/i, 'Uses respiration / gas exchange ideas.', 'Use ideas about respiration or gas exchange in the alveoli.']]),
    mk('hyp', 'B', 'ii', 'Write a <b>testable hypothesis</b> with a scientific reason ("If … then … because …").', 3, [
      [/if|as .*(increase|decrease|rise|fall)|the (higher|greater|more|older)/i, 'Testable prediction.', 'Make a prediction you can test: "If … increases, then …".'],
      [/(increase|rise|higher|faster|more|decrease|lower|fall)/i, 'States the direction of the change.', 'Say whether ventilation rate will increase or decrease.'],
      [/because|since|due to|as a result/i, 'Gives a reason.', 'Add "because …" with a scientific reason.']]),
    mk('vars', 'B', 'iii', 'Describe your <b>independent variable</b> (the values or levels you will use), your <b>dependent variable</b> (how you will measure it) and <b>three control variables</b>, saying <b>how</b> each will be kept the same.', 6, [
      [/(\d+.*){3,}|levels|range|five|5 |calm|non-smoker/i, 'Gives the levels or range of the independent variable.', 'List the values or levels of the independent variable (at least 5 values if continuous).'],
      [/breaths? .*(minute|60 ?s|count)|count .*breath|spirometer|tidal/i, 'Says how the dependent variable is measured.', 'Explain how you measure it: count breaths for 60 s, or use a spirometer for tidal volume.'],
      [/age|sex|gender|fitness|same (person|volunteer)/i, 'Controls the volunteer (age, sex, fitness).', 'Control the volunteer: same age, sex or fitness.'],
      [/temperature|humid|room|altitude/i, 'Controls the surroundings.', 'Control the room: temperature or altitude (if not your independent variable).'],
      [/rest|sitting|activity|exercise|caffeine|time of day|posture/i, 'Controls activity / posture / caffeine.', 'Control activity: sitting at rest for 5 minutes, no caffeine, same time of day.'],
      [/(same|constant|kept|controlled).*(by|using|with)|by (using|keeping|measuring|choosing)/i, 'Says how the controls are kept the same.', 'Say HOW each control is kept the same, not just which.']], 6),
    mk('method', 'B', 'iv', 'Write a <b>step-by-step method</b> another student could follow. Include the number of repeats and how you will collect sufficient data.', 6, [
      [/1\.|first|step 1|\n.*\n/i, 'Written as clear, ordered steps.', 'Number your steps.'],
      [/rest .*(\d|minute)|sit .*\d|5 min/i, 'Lets the volunteer rest before measuring.', 'Let the volunteer rest (e.g. sit for 5 minutes) before each measurement.'],
      [/60 ?s|one minute|1 min|stopwatch|timer/i, 'Times the count with a stopwatch.', 'Count breaths for 60 s with a stopwatch.'],
      [/repeat|three times|3 times|trials|mean|average/i, 'Repeats each level and takes a mean.', 'Repeat each level at least 3 times and calculate a mean.'],
      [/record|table|write down/i, 'Records results in a table.', 'Record each result in a table.'],
      [/(five|5|six|6|seven|7) (values|levels|altitudes|temperatures|ages)|range of|different (values|levels|ages|altitudes|temperatures)/i, 'Enough values of the independent variable.', 'Test enough different values (at least 5 for a continuous variable).']], 8),
    mk('safety', 'B', 'iv', 'Identify <b>two</b> risks or ethical issues in this investigation and how you would manage them.', 2, [
      [/dizz|faint|unwell|stop|health|asthma|condition|altitude sickness|breathless/i, 'Health risk to the volunteer, with a precaution.', 'Name a health risk (dizziness, asthma, altitude sickness) and a precaution.'],
      [/consent|volunteer|permission|privacy|anonym|ethic|cannot ask|not ask (anyone|people) to smoke|stress (them|people)/i, 'Ethical issue (consent, privacy, not causing harm).', 'Ethics: get consent, keep data private, never ask anyone to smoke or be stressed for a test.']])
  ];
  var C = [
    mk('trend', 'C', 'ii', 'Describe the <b>trend</b> in your results. Quote data from your table, including the means.', 3, [
      [/increase|decrease|rise|fall|higher|lower|more|less/i, 'States the trend.', 'State the trend: as … increases, ventilation rate …'],
      [/\d+(\.\d+)?/, 'Quotes data.', 'Quote numbers from your results.'],
      [/mean|average/i, 'Uses the means.', 'Refer to the mean values.']]),
    mk('calc', 'C', 'i', 'Calculate the <b>percentage change</b> in mean ventilation rate from the lowest to the highest level of your independent variable. Show your working.', 2, [
      [/[-−]|÷|\/|minus|difference/i, 'Shows working.', 'Show working: (new − old) ÷ old × 100.'],
      [/%|percent/i, 'Gives the answer as a percentage.', 'Give the answer as a percentage.']]),
    mk('explain', 'C', 'ii', 'Explain the trend using scientific reasoning.', 4, [
      [/oxygen|o2|o₂/i, 'Uses oxygen supply or demand.', 'Explain with oxygen supply or demand.'],
      [/carbon dioxide|co2|co₂|ph|acid/i, 'Uses carbon dioxide / blood pH.', 'Mention carbon dioxide or blood pH detected by chemoreceptors.'],
      [/brain|medulla|chemoreceptor|respiratory cent|adrenaline/i, 'Explains the control of breathing.', 'Name what detects the change and increases breathing.'],
      [/tidal|depth|deeper|shallow|breaths? per minute|rate × volume|rate x volume|multipl/i, 'Links breathing rate and depth to ventilation rate.', 'Ventilation rate = breaths per minute × tidal volume: say which changed.']]),
    mk('hypev', 'C', 'iii', 'Evaluate your <b>hypothesis</b>: was it supported? Use your data.', 2, [
      [/support|correct|confirm|agree|refute|not supported|partly|wrong/i, 'Judges the hypothesis.', 'Say whether it was supported, partly supported or not supported.'],
      [/\d|data|results|mean/i, 'Uses evidence from the data.', 'Back your judgement with data.']]),
    mk('methev', 'C', 'iv', 'Evaluate the <b>validity of your method</b>. Give strengths and weaknesses, including the reliability of the data (look at the ranges of your repeats).', 4, [
      [/strength|reliable|repeat|controlled|fair/i, 'Gives a strength.', 'Give a strength (e.g. repeats, controlled variables).'],
      [/weak|limitation|error|anomal|vary|variation|range|spread/i, 'Gives a weakness / source of error.', 'Give a weakness: variation between repeats, anomalies.'],
      [/conscious|aware|counting .*change|know .*watched|natural/i, 'Notes that knowing you are being watched changes breathing.', 'Volunteers who know their breaths are being counted may breathe differently.'],
      [/one (person|volunteer)|sample size|more (people|volunteers)|simulat|model/i, 'Comments on sample size or the simulation.', 'Comment on sample size, or on using a simulation instead of real people.']]),
    mk('improve', 'C', 'v', 'Suggest <b>improvements</b> to the method and an <b>extension</b> to the investigation.', 3, [
      [/more (volunteers|people|repeats|values|levels)|larger sample|repeat/i, 'Improvement to the amount of data.', 'Improve reliability: more volunteers, more repeats.'],
      [/spirometer|sensor|data logger|chest strap|monitor|video|count without|unaware/i, 'Improvement to the measurement.', 'Improve the measurement: spirometer, chest strap sensor, or count without the volunteer knowing.'],
      [/extend|extension|another factor|also (test|investigate)|exercise|heart rate|oxygen saturation|different/i, 'Suggests an extension.', 'Suggest an extension: another factor, or measure heart rate or blood oxygen too.']])
  ];
  // graph marks (strand C i): checked from the graph tool settings
  function graphMarks() { var g = S.g, f = F[S.factor || 'alt'], got = [], tips = [];
    var okType = f.cont ? (g.type === 'scatter' || g.type === 'line') : g.type === 'bar'; (okType ? got : tips).push(okType ? 'Suitable type of graph.' : (f.cont ? 'A continuous independent variable needs a scatter or line graph, not a bar chart.' : 'A categoric independent variable needs a bar chart.'));
    var xl = (g.xl || '').trim(), yl = (g.yl || '').trim();
    var ax = /altitude|temperature|stress|anxi|age|smok/i.test(xl) && /ventilation|breath|tidal/i.test(yl); (ax ? got : tips).push(ax ? 'Axes show the right variables (independent on x, dependent on y).' : 'Put the independent variable on the x-axis and ventilation rate on the y-axis.');
    var un = /\/|\(|dm|m\b|°c|year|min/i.test(yl) && (f.unit ? /\/|\(|m\b|°c|year/i.test(xl) : true); (un ? got : tips).push(un ? 'Axis titles include units.' : 'Add units to the axis titles, e.g. "Ventilation rate / dm³ per min".');
    var mean = !!g.mean; (mean ? got : tips).push(mean ? 'Plots the means.' : 'Plot the mean of your repeats.');
    var tit = (g.title || '').length > 12; (tit ? got : tips).push(tit ? 'Graph has a title.' : 'Give the graph a full title.');
    return { got: got.length, max: 5, ok: got, tips: tips }; }
  function score(q, a) { a = String(a || ''); var got = 0, ok = [], tips = []; q.points.forEach(function (p) { if (p[0].test(a)) { got++; ok.push(p[1]); } else tips.push(p[2]); }); if (a.trim().split(/\s+/).length < 6) { got = Math.min(got, 1); } return { got: Math.min(got, q.marks), max: q.marks, ok: ok, tips: tips }; }
  function level(got, max) { var f = max ? got / max : 0; return f >= 0.9 ? 8 : f >= 0.78 ? 7 : f >= 0.66 ? 6 : f >= 0.54 ? 5 : f >= 0.42 ? 4 : f >= 0.3 ? 3 : f >= 0.15 ? 2 : f > 0 ? 1 : 0; }

  /* ---------- page ---------- */
  var css = '.vt{display:grid;gap:14px}.vt-tabs{display:flex;flex-wrap:wrap;gap:6px}.vt-tabs button{font:inherit;font-weight:800;border:2px solid #c7d2fe;background:#fff;color:#3730a3;border-radius:999px;padding:8px 14px;cursor:pointer}.vt-tabs button[aria-selected=true]{background:#4338ca;color:#fff;border-color:#4338ca}' +
    '.vt-sec{display:none;gap:12px}.vt-sec.on{display:grid}.vt-card{background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:14px 16px;box-shadow:0 6px 18px rgba(15,23,42,.05)}.vt-card h3{margin:0 0 8px;color:#312e81}' +
    '.vt-q{display:grid;gap:6px;margin:0 0 14px}.vt-q textarea{width:100%;border-radius:10px;border:1.5px solid #cbd5e1;padding:8px;font:inherit;min-height:70px}.vt-q .tag{display:inline-block;font-size:.75rem;font-weight:800;padding:2px 8px;border-radius:999px;background:#e0e7ff;color:#3730a3;margin-right:6px}' +
    '.vt-fb{font-size:.88rem;border-radius:10px;padding:8px 10px;background:#f8fafc;border:1px solid #e2e8f0}.vt-fb .ok{color:#166534}.vt-fb .tip{color:#9a3412}.vt-btn{font:inherit;font-weight:700;border:0;border-radius:999px;padding:8px 14px;cursor:pointer;background:#e2e8f0;color:#0f172a}' +
    '.vt-btn.main{background:#4338ca;color:#fff}.vt-btn.sm{font-size:.8rem;padding:5px 11px}.vt-btn[disabled]{opacity:.45}.vt-two{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:12px}@media(max-width:860px){.vt-two{grid-template-columns:1fr}}' +
    '.vt-ctl{display:grid;gap:8px}.vt-ctl label{display:grid;gap:3px;font-weight:600;font-size:.9rem}.vt-ctl select,.vt-ctl input[type=range]{font:inherit;width:100%}.vt-ctl label.iv{background:#fef3c7;border-radius:10px;padding:6px 8px;border:2px solid #f59e0b}' +
    '.vt-read{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.vt-read div{background:linear-gradient(135deg,#eef2ff,#ecfeff);border:1px solid #c7d2fe;border-radius:12px;padding:7px 9px}.vt-read span{display:block;font-size:.74rem;font-weight:700;color:#475569}.vt-read b{font-size:1.1rem;color:#1e1b4b}' +
    '.vt table{border-collapse:collapse;width:100%;font-size:.86rem}.vt th,.vt td{border:1px solid #e2e8f0;padding:5px 7px;text-align:left}.vt th{background:#eef2ff}.vt .mean td{background:#fefce8;font-weight:700}.vt-tw{overflow-x:auto}' +
    '.vt-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px}.vt-g label{display:grid;gap:3px;font-size:.86rem;font-weight:600}.vt-g input,.vt-g select{font:inherit;padding:6px;border-radius:9px;border:1px solid #cbd5e1}' +
    '.vt-score{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px}.vt-score div{border-radius:14px;padding:12px;background:#f5f3ff;border:2px solid #c4b5fd}.vt-score b{font-size:1.6rem;color:#4c1d95}' +
    '.vt-ctx{background:linear-gradient(135deg,#eef2ff,#fdf2f8);border:0}.vt-fac{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px}.vt-fac button{font:inherit;text-align:left;border:2px solid #c7d2fe;background:#fff;border-radius:14px;padding:10px;cursor:pointer}.vt-fac button[aria-pressed=true]{border-color:#4338ca;background:#eef2ff;box-shadow:0 0 0 3px #c7d2fe}' +
    '@media print{.vt-tabs,.vt-btn,.tc-bar{display:none}.vt-sec{display:grid!important}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var SECS = [['task', '1 Task'], ['B', '2 Design (Criterion B)'], ['exp', '3 Experiment'], ['res', '4 Results and graph'], ['C', '5 Analyse and evaluate (Criterion C)'], ['sub', '6 Marks and hand in']];
  function qhtml(q) { return '<div class="vt-q" data-q="' + q.id + '"><div><span class="tag">Criterion ' + q.crit + ' · strand ' + q.strand + '</span><span class="tag" style="background:#fef3c7;color:#92400e">' + q.marks + ' marks</span></div><div>' + q.q + '</div>' +
    '<textarea rows="' + q.lines + '" data-a="' + q.id + '">' + E(S.ans[q.id] || '') + '</textarea><div><button type="button" class="vt-btn sm" data-chk="' + q.id + '">Check my answer</button></div><div class="vt-fb" data-fb="' + q.id + '" hidden></div></div>'; }
  host.innerHTML = '<div class="vt"><nav class="vt-tabs" role="tablist">' + SECS.map(function (s, i) { return '<button type="button" role="tab" data-s="' + s[0] + '" aria-selected="' + (i === 0) + '">' + s[1] + '</button>'; }).join('') + '</nav>' +
    // 1 task
    '<section class="vt-sec on" data-sec="task"><div class="vt-card vt-ctx"><h3>🏃 The context</h3><p>Kenyan distance runners often train in <b>Iten, 2,400 m above sea level</b>, where the air pressure is lower and each breath holds less oxygen. Doctors, coaches and teachers want to know which factors change how much air we breathe each minute.</p>' +
    '<p><b>Ventilation rate</b> (minute volume) is the volume of air breathed in or out each minute:<br><b>ventilation rate (dm³/min) = breathing rate (breaths/min) × tidal volume (dm³)</b>. At rest an adult breathes about 12–16 times a minute, with a tidal volume of about 0.5 dm³.</p></div>' +
    '<div class="vt-card"><h3>📝 Your task (Criteria B and C)</h3><ol><li><b>Choose one factor</b> below to investigate.</li><li><b>Design</b> your investigation (Criterion B): research question, hypothesis, variables, method and safety.</li><li><b>Carry it out</b> in the breathing simulator. Every trial is <b>recorded automatically</b>.</li>' +
    '<li><b>Process and present</b> your data: the means are calculated for you; draw your graph with the graphing tool.</li><li><b>Analyse and evaluate</b> (Criterion C).</li><li><b>Hand in</b>: you get marks and an estimated level for each criterion.</li></ol>' +
    '<p class="small" style="color:#64748b">Time: about 80 minutes. Criterion B: 23 marks. Criterion C: 23 marks (including 5 for your graph).</p></div>' +
    '<div class="vt-card"><h3>Choose your factor</h3><div class="vt-fac">' + Object.keys(F).map(function (k) { return '<button type="button" data-f="' + k + '" aria-pressed="' + (S.factor === k) + '"><b>' + E(F[k].name) + '</b><br><span class="small">' + (F[k].cont ? 'continuous: ' + F[k].levels.join(', ') + ' ' + F[k].unit : 'categoric: ' + F[k].levels.join(' · ')) + '</span></button>'; }).join('') + '</div><p class="small" id="vt-fn"></p></div></section>' +
    // 2 design
    '<section class="vt-sec" data-sec="B"><div class="vt-card"><h3>Criterion B: Inquiring and designing</h3><p class="small">Write in full sentences. Press <b>Check my answer</b> for feedback; you can improve your answer as many times as you like.</p>' + B.map(qhtml).join('') + '</div></section>' +
    // 3 experiment
    '<section class="vt-sec" data-sec="exp"><div class="vt-two"><div class="vt-card"><h3>🫁 Breathing simulator</h3><div id="vt-3d" style="height:280px;margin-bottom:8px"></div><svg id="vt-svg" viewBox="0 0 560 320" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="A volunteer breathing, with a spirometer trace"></svg>' +
    '<div class="vt-read" id="vt-read" aria-live="polite"></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" class="vt-btn main" id="vt-go">▶ Measure for 60 s</button><span class="small" id="vt-st" style="align-self:center"></span></div></div>' +
    '<div class="vt-card"><h3>🎚️ Variables</h3><p class="small">Your independent variable is highlighted. Keep every other variable the same: they are your <b>control variables</b>.</p><div class="vt-ctl">' +
    '<label data-v="alt">Altitude (m) <output id="o-alt"></output><input type="range" id="c-alt" min="0" max="5000" step="100" value="0"><span class="small" id="o-p"></span></label>' +
    '<label data-v="temp">Air temperature (°C) <output id="o-temp"></output><input type="range" id="c-temp" min="5" max="40" step="1" value="20"></label>' +
    '<label data-v="stress">Stress or emotion<select id="c-stress">' + F.stress.levels.map(function (x) { return '<option>' + x + '</option>'; }).join('') + '</select></label>' +
    '<label data-v="age">Age of volunteer (years) <output id="o-age"></output><input type="range" id="c-age" min="6" max="80" step="1" value="16"></label>' +
    '<label data-v="smoke">Smoking<select id="c-smoke">' + F.smoke.levels.map(function (x) { return '<option>' + x + '</option>'; }).join('') + '</select></label></div>' +
    '<p class="small">Each measurement counts the breaths for 60 s and reads the tidal volume from the spirometer. The trial is added to your results table automatically. Do at least <b>3 repeats</b> at each level.</p></div></div></section>' +
    // 4 results
    '<section class="vt-sec" data-sec="res"><div class="vt-card"><h3>📋 Results (recorded automatically)</h3><div class="vt-tw" id="vt-tab"></div><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="vt-btn sm" id="vt-csv">⬇ CSV</button><button type="button" class="vt-btn sm" id="vt-undo">↶ Remove last trial</button></div></div>' +
    '<div class="vt-card"><h3>📈 Graphing tool</h3><p class="small">Set up your graph. Choose the type, the variables, and write the title and axis titles with units yourself: these are marked (Criterion C, strand i).</p><div class="vt-g">' +
    '<label>Graph type<select id="g-type"><option value="">choose…</option><option value="scatter">Scatter graph (points)</option><option value="line">Line graph</option><option value="bar">Bar chart</option></select></label>' +
    '<label>Plot<select id="g-what"><option value="ve">Ventilation rate (dm³/min)</option><option value="br">Breathing rate (breaths/min)</option><option value="tv">Tidal volume (dm³)</option></select></label>' +
    '<label><span><input type="checkbox" id="g-mean"> Plot the means</span><span><input type="checkbox" id="g-bars"> Show range bars</span><span><input type="checkbox" id="g-fit"> Line of best fit</span></label>' +
    '<label>Graph title<input id="g-title" placeholder="e.g. The effect of … on …"></label><label>x-axis title (with unit)<input id="g-xl" placeholder="e.g. Altitude / m"></label><label>y-axis title (with unit)<input id="g-yl" placeholder="e.g. Ventilation rate / dm³ per min"></label></div>' +
    '<svg id="vt-gr" viewBox="0 0 640 380" style="width:100%;height:auto;background:#fff;border:1px solid #e2e8f0;border-radius:12px;margin-top:10px" role="img" aria-label="Your graph"></svg><div class="vt-fb" id="vt-gfb" hidden></div><button type="button" class="vt-btn sm" id="vt-gchk" style="margin-top:6px">Check my graph</button></div></section>' +
    // 5 analyse and evaluate
    '<section class="vt-sec" data-sec="C"><div class="vt-card"><h3>Criterion C: Processing and evaluating</h3><p class="small">Use your own results and graph.</p>' + C.map(qhtml).join('') + '</div></section>' +
    // 6 marks
    '<section class="vt-sec" data-sec="sub"><div class="vt-card"><h3>Your marks</h3><div class="vt-score" id="vt-score"></div><p class="small">Levels are estimated from the marks, using the MYP Sciences criterion descriptors (levels 1–8). Your teacher confirms the final level.</p>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="vt-btn main" id="vt-sub">✓ Hand in to my teacher</button><button type="button" class="vt-btn" id="vt-print">🖨 Print my report</button></div><p class="small" id="vt-msg"></p></div></section></div>';

  var $ = function (q) { return host.querySelector(q); }, $$ = function (q) { return host.querySelectorAll(q); };
  function show(s) { $$('.vt-tabs button').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.s === s); }); $$('.vt-sec').forEach(function (x) { x.classList.toggle('on', x.dataset.sec === s); }); if (s === 'res') { table(); graph(); } if (s === 'sub') marks(); if (s === 'exp') draw(0, 0); }
  $$('.vt-tabs button').forEach(function (b) { b.onclick = function () { show(b.dataset.s); }; });
  function setFactor(k) { S.factor = k; keep(); $$('[data-f]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.f === k); }); $('#vt-fn').innerHTML = '✓ You are investigating <b>' + E(F[k].name) + '</b>. Next: <b>2 Design</b>.';
    $$('.vt-ctl label').forEach(function (l) { l.classList.toggle('iv', l.dataset.v === k); }); }
  $$('[data-f]').forEach(function (b) { b.onclick = function () { setFactor(b.dataset.f); }; }); if (S.factor) setFactor(S.factor);
  // answers
  $$('[data-a]').forEach(function (t) { t.oninput = function () { S.ans[t.dataset.a] = t.value; keep(); }; });
  $$('[data-chk]').forEach(function (b) { b.onclick = function () { var q = B.concat(C).filter(function (x) { return x.id === b.dataset.chk; })[0], r = score(q, S.ans[q.id]), fb = host.querySelector('[data-fb="' + q.id + '"]');
    fb.hidden = false; fb.innerHTML = '<b>' + r.got + ' / ' + r.max + '</b>' + r.ok.map(function (x) { return '<div class="ok">✓ ' + E(x) + '</div>'; }).join('') + r.tips.slice(0, 3).map(function (x) { return '<div class="tip">➜ ' + E(x) + '</div>'; }).join(''); }; });

  /* ---------- simulator ---------- */
  function vals() { return { alt: +$('#c-alt').value, temp: +$('#c-temp').value, stress: $('#c-stress').value, age: +$('#c-age').value, smoke: $('#c-smoke').value }; }
  function outs() { var v = vals(); $('#o-alt').textContent = v.alt + ' m'; $('#o-temp').textContent = v.temp + ' °C'; $('#o-age').textContent = v.age + ' years'; $('#o-p').textContent = 'Air pressure ≈ ' + pressure(v.alt).toFixed(1) + ' kPa (' + Math.round(pressure(v.alt) / 101.3 * 100) + '% of sea level)'; }
  ['alt', 'temp', 'stress', 'age', 'smoke'].forEach(function (id) { $('#c-' + id).addEventListener('input', function () { outs(); if (!busy) draw(0, 0); }); });
  var busy = false, cur = null, t0 = 0, trace = [], M3 = null;
  function draw(sec, breaths) {
    var v = vals(), m = cur || model(v), ph = (sec * m.br / 60) % 1, inf = Math.sin(ph * Math.PI * 2 - Math.PI / 2) * .5 + .5, o = '';
    var sky = v.alt > 1500 ? '#dbeafe' : '#f0f9ff'; o += '<rect width="560" height="320" fill="' + sky + '"/>';
    if (v.alt > 1500) o += '<path d="M0 230 L80 150 L150 210 L230 120 L320 220 L400 160 L560 240 L560 320 L0 320Z" fill="#cbd5e1"/><path d="M215 132 L230 120 L245 132 Z" fill="#fff"/>';
    o += '<rect y="270" width="560" height="50" fill="#86efac"/>';
    // the volunteer's chest is the 3D model above (organ3d.js, 8 Dec 2026): lungs fill and empty, tar for smokers
    var cx = 140;
    if (!M3 && window.BV3D && $('#vt-3d')) M3 = BV3D.chest($('#vt-3d'), { spirometer: true });
    if (M3) M3.set(inf, busy ? (Math.cos(ph * Math.PI * 2 - Math.PI / 2) > 0 ? 1 : -1) : 0, v.smoke === 'Non-smoker' ? 0 : /heavy/i.test(v.smoke) ? 3 : /light/i.test(v.smoke) ? 1 : 2);
    o += '<text x="' + cx + '" y="160" font-size="13" text-anchor="middle" font-family="system-ui" fill="#334155">The volunteer\'s chest is the 3D model above.</text>';
    if (v.stress !== 'Calm') o += '<text x="' + (cx + 32) + '" y="52" font-size="22">' + (v.stress.indexOf('Very') === 0 ? '😰' : '😟') + '</text>';
    if (v.smoke !== 'Non-smoker') o += '<text x="' + (cx - 64) + '" y="80" font-size="20">🚬</text>';
    o += '<text x="' + cx + '" y="300" font-size="13" text-anchor="middle" font-family="system-ui" fill="#14532d">volunteer, ' + v.age + ' years</text>';
    if (v.temp >= 30) o += '<text x="20" y="40" font-size="26">☀️</text>'; if (v.temp <= 10) o += '<text x="20" y="40" font-size="26">❄️</text>';
    // breath arrows
    var dir = Math.cos(ph * Math.PI * 2 - Math.PI / 2) > 0 ? 'in' : 'out'; if (busy) o += '<text x="' + (cx + 40) + '" y="85" font-size="13" font-family="system-ui" fill="#0369a1" font-weight="700">' + (dir === 'in' ? '← breathe in' : 'breathe out →') + '</text>';
    // spirometer trace
    o += '<rect x="270" y="40" width="270" height="170" rx="10" fill="#fff" stroke="#94a3b8"/><text x="280" y="58" font-size="12" font-family="system-ui" fill="#334155" font-weight="700">Spirometer: lung volume against time</text>';
    if (trace.length > 1) o += '<polyline fill="none" stroke="#7c3aed" stroke-width="2.5" points="' + trace.map(function (p) { return (280 + p[0] / 60 * 250).toFixed(1) + ',' + (190 - p[1] * 120).toFixed(1); }).join(' ') + '"/>';
    o += '<text x="280" y="226" font-size="11" font-family="system-ui" fill="#475569">0 s</text><text x="520" y="226" font-size="11" font-family="system-ui" fill="#475569">60 s</text>';
    // stopwatch
    o += '<circle cx="400" cy="262" r="34" fill="#f8fafc" stroke="#334155" stroke-width="3" filter="url(#vg-shadow)"/><line x1="400" y1="262" x2="' + (400 + Math.sin(sec / 60 * 6.283) * 26).toFixed(1) + '" y2="' + (262 - Math.cos(sec / 60 * 6.283) * 26).toFixed(1) + '" stroke="#dc2626" stroke-width="3"/><text x="452" y="258" font-size="14" font-family="system-ui" font-weight="800">' + sec.toFixed(0) + ' s</text><text x="452" y="278" font-size="13" font-family="system-ui">breaths: ' + breaths + '</text>';
    $('#vt-svg').innerHTML = o;
    var last = S.rows[S.rows.length - 1];
    $('#vt-read').innerHTML = [['Breaths counted', busy ? breaths : last ? last.br : '—'], ['Tidal volume', last && !busy ? last.tv + ' dm³' : '…'], ['Ventilation rate', last && !busy ? last.ve + ' dm³/min' : '…']].map(function (x) { return '<div><span>' + x[0] + '</span><b>' + x[1] + '</b></div>'; }).join('');
  }
  function frame() { var sec = Math.min(60, (performance.now() - t0) / 1000 * 6), v = vals(), m = cur, br = Math.floor(sec * m.br / 60);
    var ph = (sec * m.br / 60) % 1; trace.push([sec, 0.25 + (Math.sin(ph * Math.PI * 2 - Math.PI / 2) * .5 + .5) * m.tv * 1.1]);
    draw(sec, br);
    if (sec < 60) requestAnimationFrame(frame); else {
      busy = false; $('#vt-go').disabled = false; var f = S.factor || 'alt', lv = f === 'alt' ? v.alt : f === 'temp' ? v.temp : f === 'age' ? v.age : f === 'stress' ? v.stress : v.smoke;
      var same = S.rows.filter(function (r) { return String(r.level) === String(lv); }).length;
      S.rows.push({ factor: f, level: lv, trial: same + 1, alt: v.alt, temp: v.temp, stress: v.stress, age: v.age, smoke: v.smoke, br: m.br, tv: m.tv, ve: m.ve, at: new Date().toISOString() }); keep(); send();
      $('#vt-st').textContent = '✓ Trial ' + (same + 1) + ' at ' + lv + (F[f].unit ? ' ' + F[f].unit : '') + ' recorded automatically. ' + (same + 1 < 3 ? 'Repeat it.' : 'Now change your independent variable.'); draw(60, m.br); } }
  $('#vt-go').onclick = function () { if (busy) return; if (!S.factor) { $('#vt-st').textContent = 'Choose your factor on the Task tab first.'; return; } busy = true; this.disabled = true; cur = measure(vals()); trace = []; t0 = performance.now(); $('#vt-st').textContent = 'Counting breaths for 60 s…'; requestAnimationFrame(frame); };
  outs(); draw(0, 0);

  /* ---------- results table and graph ---------- */
  function groups() { var f = S.factor || 'alt', G = {}, order = []; S.rows.filter(function (r) { return r.factor === f; }).forEach(function (r) { var k = String(r.level); if (!G[k]) { G[k] = []; order.push(k); } G[k].push(r); });
    if (F[f].cont) order.sort(function (a, b) { return a - b; }); else order.sort(function (a, b) { return F[f].levels.indexOf(a) - F[f].levels.indexOf(b); }); return order.map(function (k) { return [k, G[k]]; }); }
  function stat(rs, key) { var a = rs.map(function (r) { return r[key]; }), m = a.reduce(function (s, x) { return s + x; }, 0) / a.length; return { mean: m, min: Math.min.apply(null, a), max: Math.max.apply(null, a) }; }
  function table() { var f = S.factor || 'alt', gs = groups();
    if (!gs.length) { $('#vt-tab').innerHTML = '<p class="small">No trials yet. Go to <b>3 Experiment</b>.</p>'; return; }
    $('#vt-tab').innerHTML = '<table><tr><th>' + E(F[f].name) + (F[f].unit ? ' / ' + F[f].unit : '') + '</th><th>Trial</th><th>Breathing rate / breaths per min</th><th>Tidal volume / dm³</th><th>Ventilation rate / dm³ per min</th></tr>' +
      gs.map(function (g) { var rs = g[1], b = stat(rs, 'br'), tv = stat(rs, 'tv'), ve = stat(rs, 've');
        return rs.map(function (r, i) { return '<tr><td>' + (i ? '' : E(g[0])) + '</td><td>' + r.trial + '</td><td>' + r.br + '</td><td>' + r.tv.toFixed(2) + '</td><td>' + r.ve.toFixed(2) + '</td></tr>'; }).join('') +
          '<tr class="mean"><td></td><td>Mean (range)</td><td>' + b.mean.toFixed(1) + ' (' + b.min + '–' + b.max + ')</td><td>' + tv.mean.toFixed(2) + '</td><td>' + ve.mean.toFixed(2) + ' (' + ve.min.toFixed(2) + '–' + ve.max.toFixed(2) + ')</td></tr>'; }).join('') + '</table>' +
      '<p class="small">Controls used in your trials: ' + ['alt', 'temp', 'stress', 'age', 'smoke'].filter(function (k) { return k !== f; }).map(function (k) { var vs = {}; S.rows.filter(function (r) { return r.factor === f; }).forEach(function (r) { vs[r[k]] = 1; }); var n = Object.keys(vs).length; return F[k].name + (n > 1 ? ' <b style="color:#b91c1c">changed (' + n + ' values: not controlled!)</b>' : ' kept the same ✓'); }).join(' · ') + '</p>'; }
  ['g-type', 'g-what', 'g-mean', 'g-bars', 'g-fit', 'g-title', 'g-xl', 'g-yl'].forEach(function (id) { var el = $('#' + id), k = id.slice(2); if (S.g[k] != null) { if (el.type === 'checkbox') el.checked = !!S.g[k]; else el.value = S.g[k]; }
    el.addEventListener('input', function () { S.g[k] = el.type === 'checkbox' ? el.checked : el.value; keep(); graph(); }); });
  function graph() { var f = S.factor || 'alt', gs = groups(), g = S.g, key = g.what || 've', svg = $('#vt-gr'), o = '';
    var L = 80, T = 40, W = 520, Hh = 270;
    o += '<text x="320" y="24" text-anchor="middle" font-size="15" font-family="system-ui" font-weight="800" fill="#1e1b4b">' + E(g.title || '(add a title)') + '</text>';
    o += '<line x1="' + L + '" y1="' + (T + Hh) + '" x2="' + (L + W) + '" y2="' + (T + Hh) + '" stroke="#0f172a" stroke-width="2"/><line x1="' + L + '" y1="' + T + '" x2="' + L + '" y2="' + (T + Hh) + '" stroke="#0f172a" stroke-width="2"/>';
    o += '<text x="' + (L + W / 2) + '" y="' + (T + Hh + 42) + '" text-anchor="middle" font-size="13" font-family="system-ui" fill="#334155">' + E(g.xl || '(x-axis title)') + '</text><text transform="translate(22 ' + (T + Hh / 2) + ') rotate(-90)" text-anchor="middle" font-size="13" font-family="system-ui" fill="#334155">' + E(g.yl || '(y-axis title)') + '</text>';
    if (!gs.length || !g.type) { svg.innerHTML = o + '<text x="320" y="190" text-anchor="middle" font-size="14" font-family="system-ui" fill="#64748b">' + (!gs.length ? 'Record some trials first.' : 'Choose a graph type.') + '</text>'; return; }
    var pts = []; gs.forEach(function (gg, i) { var rs = gg[1], s = stat(rs, key), xv = F[f].cont ? +gg[0] : i; if (g.mean) pts.push({ x: xv, y: s.mean, lo: s.min, hi: s.max, lab: gg[0] }); else rs.forEach(function (r) { pts.push({ x: xv, y: r[key], lab: gg[0] }); }); });
    var ymax = Math.max.apply(null, pts.map(function (p) { return p.hi || p.y; })) * 1.15, ymin = 0, xs = pts.map(function (p) { return p.x; }), xmin = F[f].cont ? Math.min.apply(null, xs) : -0.6, xmax = F[f].cont ? Math.max.apply(null, xs) : gs.length - 0.4;
    if (F[f].cont) { var pad = (xmax - xmin) * 0.08 || 1; xmin -= pad; xmax += pad; if (xmin < 0 && Math.min.apply(null, xs) >= 0) xmin = 0; }
    var X = function (v) { return L + (v - xmin) / (xmax - xmin) * W; }, Y = function (v) { return T + Hh - (v - ymin) / (ymax - ymin) * Hh; };
    for (var k = 0; k <= 5; k++) { var yv = ymin + (ymax - ymin) * k / 5; o += '<line x1="' + L + '" y1="' + Y(yv) + '" x2="' + (L + W) + '" y2="' + Y(yv) + '" stroke="#e2e8f0"/><text x="' + (L - 8) + '" y="' + (Y(yv) + 4) + '" text-anchor="end" font-size="11" font-family="system-ui">' + yv.toFixed(key === 'tv' ? 2 : 1) + '</text>'; }
    if (F[f].cont) { var raw = (xmax - xmin) / 6, mag = Math.pow(10, Math.floor(Math.log10(raw))), stp = [1, 2, 5, 10].map(function (m) { return m * mag; }).filter(function (m) { return m >= raw; })[0]; for (var xv2 = Math.ceil(xmin / stp) * stp; xv2 <= xmax; xv2 += stp) o += '<line x1="' + X(xv2) + '" y1="' + (T + Hh) + '" x2="' + X(xv2) + '" y2="' + (T + Hh + 5) + '" stroke="#0f172a"/><text x="' + X(xv2) + '" y="' + (T + Hh + 18) + '" text-anchor="middle" font-size="11" font-family="system-ui">' + Math.round(xv2) + '</text>'; }
    else gs.forEach(function (gg, i) { o += '<text x="' + X(i) + '" y="' + (T + Hh + 18) + '" text-anchor="middle" font-size="11" font-family="system-ui">' + E(gg[0].split(' (')[0]) + '</text>'; });
    if (g.type === 'bar') pts.forEach(function (p) { o += '<rect x="' + (X(p.x) - 24) + '" y="' + Y(p.y) + '" width="48" height="' + (Y(0) - Y(p.y)) + '" fill="#818cf8" opacity=".85"/>'; });
    if (g.type === 'line' && pts.length > 1) o += '<polyline fill="none" stroke="#4338ca" stroke-width="2.5" points="' + pts.slice().sort(function (a, b) { return a.x - b.x; }).map(function (p) { return X(p.x).toFixed(1) + ',' + Y(p.y).toFixed(1); }).join(' ') + '"/>';
    if (g.type !== 'bar') pts.forEach(function (p) { o += '<circle cx="' + X(p.x) + '" cy="' + Y(p.y) + '" r="5" fill="#4338ca"/>'; });
    if (g.bars && g.mean) pts.forEach(function (p) { o += '<line x1="' + X(p.x) + '" y1="' + Y(p.lo) + '" x2="' + X(p.x) + '" y2="' + Y(p.hi) + '" stroke="#0f172a" stroke-width="1.5"/><line x1="' + (X(p.x) - 6) + '" y1="' + Y(p.lo) + '" x2="' + (X(p.x) + 6) + '" y2="' + Y(p.lo) + '" stroke="#0f172a"/><line x1="' + (X(p.x) - 6) + '" y1="' + Y(p.hi) + '" x2="' + (X(p.x) + 6) + '" y2="' + Y(p.hi) + '" stroke="#0f172a"/>'; });
    if (g.fit && pts.length > 1 && F[f].cont) { var n = pts.length, sx = 0, sy = 0, sxx = 0, sxy = 0, syy = 0; pts.forEach(function (p) { sx += p.x; sy += p.y; sxx += p.x * p.x; sxy += p.x * p.y; syy += p.y * p.y; });
      var b = (n * sxy - sx * sy) / (n * sxx - sx * sx || 1), a = (sy - b * sx) / n, r = (n * sxy - sx * sy) / Math.sqrt((n * sxx - sx * sx) * (n * syy - sy * sy) || 1);
      var x1 = Math.min.apply(null, xs), x2 = Math.max.apply(null, xs); o += '<line x1="' + X(x1) + '" y1="' + Y(a + b * x1) + '" x2="' + X(x2) + '" y2="' + Y(a + b * x2) + '" stroke="#dc2626" stroke-width="2" stroke-dasharray="7 4"/>' +
        '<text x="' + (L + W - 4) + '" y="' + (T + 16) + '" text-anchor="end" font-size="12" font-family="system-ui" fill="#b91c1c">best-fit line: y = ' + a.toFixed(2) + (b >= 0 ? ' + ' : ' − ') + Math.abs(b).toPrecision(3) + 'x,  r² = ' + (r * r).toFixed(2) + '</text>'; }
    svg.innerHTML = o; }
  $('#vt-gchk').onclick = function () { var r = graphMarks(), fb = $('#vt-gfb'); fb.hidden = false; fb.innerHTML = '<b>' + r.got + ' / 5</b>' + r.ok.map(function (x) { return '<div class="ok">✓ ' + E(x) + '</div>'; }).join('') + r.tips.map(function (x) { return '<div class="tip">➜ ' + E(x) + '</div>'; }).join(''); };
  $('#vt-undo').onclick = function () { S.rows.pop(); keep(); table(); graph(); };
  $('#vt-csv').onclick = function () { var rows = S.rows, h = ['Factor', 'Level', 'Trial', 'Altitude/m', 'Air temperature/°C', 'Stress', 'Age/years', 'Smoking', 'Breathing rate/breaths per min', 'Tidal volume/dm3', 'Ventilation rate/dm3 per min'];
    var q = function (v) { v = String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }, csv = [h.join(',')].concat(rows.map(function (r) { return [F[r.factor].name, r.level, r.trial, r.alt, r.temp, r.stress, r.age, r.smoke, r.br, r.tv, r.ve].map(q).join(','); })).join('\r\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv' })); a.download = 'ventilation-rate-results.csv'; document.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 500); };

  /* ---------- marks, hand in ---------- */
  function totals() { var b = B.map(function (q) { return score(q, S.ans[q.id]); }), c = C.map(function (q) { return score(q, S.ans[q.id]); }), g = graphMarks();
    var bg = b.reduce(function (s, x) { return s + x.got; }, 0), bm = b.reduce(function (s, x) { return s + x.max; }, 0), cg = c.reduce(function (s, x) { return s + x.got; }, 0) + g.got, cm = c.reduce(function (s, x) { return s + x.max; }, 0) + 5;
    var enough = groups().length >= (F[S.factor || 'alt'].cont ? 5 : 3) && groups().every(function (x) { return x[1].length >= 3; });
    return { bg: bg, bm: bm, cg: cg, cm: cm, lb: level(bg, bm), lc: level(cg, cm), enough: enough }; }
  function marks() { var t = totals();
    $('#vt-score').innerHTML = '<div><span>Criterion B: Inquiring and designing</span><br><b>' + t.bg + ' / ' + t.bm + '</b><br>Estimated level <b style="font-size:1.2rem">' + t.lb + '</b> / 8</div>' +
      '<div><span>Criterion C: Processing and evaluating</span><br><b>' + t.cg + ' / ' + t.cm + '</b><br>Estimated level <b style="font-size:1.2rem">' + t.lc + '</b> / 8</div>' +
      '<div><span>Data collected</span><br><b>' + S.rows.length + ' trials</b><br>' + (t.enough ? '✓ Enough levels and repeats' : '➜ Collect ' + (F[S.factor || 'alt'].cont ? '5' : '3') + ' or more levels, 3 repeats each') + '</div>'; }
  function send(final) {
    var D = window.BVS && window.BVS.db; if (!D || !D.auth) return Promise.resolve('Saved in this browser. Sign in to hand in to your teacher.');
    var t = totals();
    return D.auth.getSession().then(function (r) { var u = r.data && r.data.session && r.data.session.user; if (!u) return 'Saved in this browser. Sign in to hand in to your teacher.';
      var row = { id: S.id, student_id: u.id, sim: 'venttask', sim_title: 'Ventilation rate: MYP 4 Criteria B and C task', variables: [{ factor: S.factor }], data: S.rows, answers: Object.assign({ Page: location.pathname, graph: S.g }, S.ans),
        scores: { B: t.bg, B_max: t.bm, B_level: t.lb, C: t.cg, C_max: t.cm, C_level: t.lc }, score: t.bg + t.cg, max_score: t.bm + t.cm, hints: 0, trials: S.rows.length, started_at: S.started, updated_at: new Date().toISOString() };
      if (final) row.submitted_at = new Date().toISOString();
      return D.from('sim_attempts').upsert(row).then(function (x) { return x.error ? 'Saved in this browser (could not reach your account just now).' : final ? '✓ Handed in. Your teacher can see it under Lab work.' : '✓ Saved to your account.'; }); }).catch(function () { return 'Saved in this browser.'; }); }
  $('#vt-sub').onclick = function () { var m = $('#vt-msg'); m.textContent = 'Handing in…'; send(true).then(function (x) { m.textContent = x; }); };
  $('#vt-print').onclick = function () { $$('.vt-sec').forEach(function (x) { x.classList.add('on'); }); table(); graph(); marks(); setTimeout(function () { window.print(); }, 200); };
  setInterval(function () { if (Object.keys(S.ans).length) send(false); }, 120000);
})();
