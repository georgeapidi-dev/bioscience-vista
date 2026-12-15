/* Ventilation rate laboratory: exercise, carbon dioxide and fitness · BioScienceVista · by BioScienceVista (7 Dec 2026)
   MYP 4 (Grade 9) Biology, body systems: what makes us breathe faster and deeper? A volunteer does step-ups at different rates, or
   breathes air with added carbon dioxide while at rest. Students count breaths for 30 s, read the tidal volume from a spirometer trace
   and calculate ventilation rate = breathing rate × tidal volume. A fitter and a less fit volunteer can be compared at the same workload.
   Added 7 Dec 2026 (George): altitude, air temperature, smoking and age, each measured at rest. Their effects use the same model as the
   Grade 9 exam-style task (/simulations/ventilation-task/), so the two give consistent results. */
(function () {
  var LABS = window.LABS = window.LABS || {};
  var VOL = [['unfit', 'Less fit volunteer (little regular exercise)'], ['fit', 'Fitter volunteer (trains 4 times a week)']];
  var FACT = [['ex', 'Exercise intensity (step-ups per minute)'], ['co2', 'Carbon dioxide in the inhaled air (at rest)'], ['alt', 'Altitude (at rest)'], ['temp', 'Air temperature (at rest)'], ['smoke', 'Smoking (at rest)'], ['age', 'Age of the volunteer (at rest)']];
  var FNAME = { ex: 'Exercise', co2: 'Carbon dioxide', alt: 'Altitude', temp: 'Air temperature', smoke: 'Smoking', age: 'Age' };
  var SMOKE = [['0', 'Non-smoker'], ['5', 'Light smoker (5 cigarettes a day)'], ['20', 'Heavy smoker (20 cigarettes a day)']];
  function kPa(alt) { return 101.3 * Math.exp(-alt / 8400); }
  var P = {   // resting breathing rate (/min), resting tidal volume (dm³), largest tidal volume in exercise (dm³), VE curve a, b, time constant of TV rise
    unfit: { br: 12, tv: 0.50, tvmax: 2.0, a: 0.60, b: 0.012, tau: 30 },
    fit: { br: 11, tv: 0.55, tvmax: 2.6, a: 0.45, b: 0.008, tau: 40 }
  };

  // the true (average) response of a volunteer; s = step-ups per minute, c = % CO2 in the inhaled air
  function model(who, s, c, x) {
    var p = P[who], ve0 = p.br * p.tv;
    var veEx = ve0 + p.a * s + p.b * s * s;                       // ventilation rises faster at higher work rates
    var tvEx = p.tv + (p.tvmax - p.tv) * (1 - Math.exp(-s / p.tau));   // breaths get deeper first, then tidal volume levels off
    var k = 1 + 0.12 * c * c;                                     // ventilation response to inhaled CO2 (about ×2 at 3 %, ×4 at 5 %)
    var ve = veEx * k, tv = Math.min(p.tvmax, tvEx * (1 + 0.08 * c * c));
    var br = ve / tv;
    if (x) {   // resting factors (same rules as the Grade 9 exam-style task)
      var a = x.age; if (a < 16) { br += (16 - a) * 0.75; tv -= (16 - a) * 0.028; } else if (a > 30) { br += (a - 30) * 0.05; tv -= (a - 30) * 0.0015; }   // children: faster, smaller breaths
      var drop = 1 - kPa(x.alt) / 101.3; br *= 1 + drop * 1.1; tv *= 1 + drop * 0.9;                    // altitude: less oxygen in each breath
      if (x.temp > 24) br += (x.temp - 24) * 0.18; if (x.temp < 12) br += (12 - x.temp) * 0.08;          // heat: faster breathing
      var g = x.cig; br += g <= 5 ? g * 0.36 : 1.8 + (g - 5) * 0.1333; tv -= g <= 5 ? g * 0.006 : 0.03 + (g - 5) * 0.00267;   // smoking: damaged alveoli and airways
      tv = Math.max(0.18, tv); ve = br * tv;
    }
    return { ve: ve, tv: tv, br: br };
  }
  function gauss() { var u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function trial(who, s, c, x) {   // one measurement, with the natural variation between repeats
    var m = model(who, s, c, x), f = 1 + 0.05 * gauss(), tv = m.tv * (1 + 0.04 * gauss()), br = m.br * f;
    var count = Math.max(2, Math.round(br * 0.5 + (Math.random() - 0.5)));   // breaths counted in 30 s (± a part-breath at the end)
    var tvRead = Math.round(tv / 0.05) * 0.05;                         // read from the trace to the nearest 0.05 dm³
    return { count: count, br: count * 2, tv: +tvRead.toFixed(2), ve: +(count * 2 * tvRead).toFixed(1), trueBr: br, trueTv: tv };
  }
  function meanVE(trials, vol, steps) {   // exercise trials only
    var r = trials.filter(function (t) { return t.vol === vol && t.fac === 'Exercise' && t.steps === steps; });
    return r.length ? r.reduce(function (a, t) { return a + (+t.ve); }, 0) / r.length : null;
  }
  var NAME = { unfit: 'Less fit', fit: 'Fitter' };

  LABS.ventilation = {
    id: 'ventilation', title: 'Ventilation rate laboratory: exercise, carbon dioxide and fitness',
    tags: ['Biology', 'Body systems', 'MYP 4 (Grade 9)', 'MYP 5', 'IGCSE', 'Criteria B and C'],
    background: '<p><b>Ventilation</b> is the movement of air into and out of the lungs. When you breathe in, the <b>diaphragm</b> contracts and flattens and the <b>external intercostal muscles</b> pull the ribs up and out. The volume of the chest increases, the pressure inside falls below the air pressure outside, and air flows in. When these muscles relax, the chest volume decreases and air is pushed out.</p>' +
      '<p>Three measurements describe breathing:</p><ul><li><b>Breathing rate</b>: the number of breaths per minute (about 12 at rest for an adult).</li><li><b>Tidal volume</b>: the volume of air breathed in or out in one breath (about 0.5 dm³ at rest).</li><li><b>Ventilation rate</b> (minute volume): the volume of air breathed in per minute.<br><b>ventilation rate (dm³/min) = breathing rate (breaths/min) × tidal volume (dm³)</b><br>At rest: 12 × 0.5 = 6 dm³ per minute.</li></ul>' +
      '<p><b>Why ventilation changes.</b> During exercise, muscle cells respire faster. They use more oxygen and make more <b>carbon dioxide</b>. Carbon dioxide dissolves in the blood and makes it slightly more acidic. Sensors called <b>chemoreceptors</b> (in the brain stem and in the walls of large arteries) detect the rise in carbon dioxide and send nerve impulses to the breathing centre in the <b>medulla</b> of the brain. The breathing centre makes the diaphragm and intercostal muscles contract more often and more strongly, so we breathe <b>faster and deeper</b>. More oxygen is taken in and the extra carbon dioxide is removed.</p>' +
      '<p>Breathing air that already contains extra carbon dioxide has the same effect even at rest. Normal air contains only about 0.04 % carbon dioxide. This is why rising carbon dioxide, not falling oxygen, is the main signal that controls breathing.</p>' +
      '<p><b>Other factors.</b></p><ul><li><b>Altitude.</b> Higher up, the air pressure is lower, so each breath contains fewer oxygen molecules (at 3000 m about 30 % fewer than at sea level; Nairobi is at about 1800 m). To get enough oxygen, people breathe faster and deeper. Over weeks the body adapts, for example by making more red blood cells.</li>' +
      '<li><b>Air temperature.</b> In hot air (above about 25 °C) breathing speeds up a little: the body loses heat by breathing out warm, moist air, and a higher body temperature raises the rate of respiration. Very cold air also makes breathing slightly faster.</li>' +
      '<li><b>Smoking.</b> Tar and smoke damage the alveoli and narrow the airways, and carbon monoxide in smoke takes up space on haemoglobin. Gas exchange is less efficient, so smokers breathe faster with shallower breaths, even at rest.</li>' +
      '<li><b>Age.</b> Children have smaller lungs, so their tidal volume is smaller, and they breathe faster. Older adults lose some elasticity in their lungs and strength in their breathing muscles, so they breathe slightly faster with smaller breaths.</li></ul>' +
      '<p><b>Fitness.</b> Regular training strengthens the breathing muscles and the heart, and muscles become better at using oxygen. At the same workload, a fitter person usually takes <b>deeper but fewer</b> breaths and needs a lower ventilation rate.</p>',
    objectives: ['Measure breathing rate and tidal volume, and calculate ventilation rate.', 'Investigate how exercise intensity, inhaled carbon dioxide, altitude, air temperature, smoking and age affect ventilation rate.', 'Explain the changes using respiration, carbon dioxide, chemoreceptors and the brain.', 'Compare a fitter and a less fit volunteer, and evaluate the reliability of the method.'],
    rq: 'How does exercise intensity (0 to 40 step-ups per minute) affect the ventilation rate of a fitter and a less fit volunteer?',
    hypPrompt: 'Predict how ventilation rate changes as the number of step-ups per minute increases, and whether the fitter volunteer will breathe more or less air per minute. Give a scientific reason ("If … then … because …").',
    hypothesis: { marks: 3, model: 'If the step-up rate increases, then the ventilation rate will increase, because the muscles respire faster, use more oxygen and make more carbon dioxide, so the volunteer breathes faster and deeper. At the same step-up rate the fitter volunteer will have a lower ventilation rate, because training strengthens the breathing muscles and the muscles use oxygen more efficiently.', points: [
      { re: [/(ventilation|breath\w*|minute volume).*(increase|rise|higher|more|faster|deeper)|(increase|rise|more|faster).*(ventilation|breath)/], marks: 1, ok: 'You predict ventilation rises with exercise.', miss: 'Predict what happens to ventilation rate as the step-up rate increases.' },
      { re: [/carbon dioxide|co2|co₂|oxygen|o2|o₂|respir/], marks: 1, ok: 'You give a reason with respiration, O₂ or CO₂.', miss: 'Explain: muscles respire faster, need more oxygen and make more carbon dioxide.' },
      { re: [/fit\w*.*(less|lower|smaller|fewer|deeper)|(less|lower|smaller).*(fit)|trained|athlete/], marks: 1, ok: 'You predict a difference between the volunteers.', miss: 'Predict whether the fitter volunteer will need more or less air per minute at the same workload.' }] },
    variables: { iv: 'exercise intensity: step-ups per minute (0, 10, 20, 30, 40), kept by a metronome. A second investigation: % carbon dioxide in the inhaled air at rest (0.04 to 5 %)',
      dv: 'ventilation rate (dm³ per minute), calculated from breaths counted in 30 s and tidal volume read from the spirometer trace',
      cv: ['height of the step (30 cm)', 'time spent exercising before measuring (3 minutes)', 'the same volunteer for each set of readings', 'resting for 5 minutes between trials so breathing returns to normal', 'room temperature and the time of day', 'no food or caffeine just before the test'] },
    apparatus: ['Step or bench 30 cm high', 'Metronome (sets the step-up rate)', 'Stopwatch', 'Spirometer or breathing sensor with a clean mouthpiece and nose clip', 'Bag of air with a known % of carbon dioxide (virtual only: see safety)'],
    safety: ['Only healthy volunteers who agree to take part; anyone can stop at any time. Stop if the volunteer feels dizzy, breathless or unwell.', 'People with asthma, heart conditions or other health problems should not exercise for this test.', 'Breathing air with extra carbon dioxide causes headaches, dizziness and panic and must never be done in a school laboratory. In this lab it is simulated only.', 'Use a new or sterilised mouthpiece for every person, and keep personal data private.'],
    method: ['Choose the <b>Less fit volunteer</b> and the factor <b>Exercise intensity</b>. Set the step-ups to <b>0</b> (at rest).', 'Press <b>▶ Start the test</b>. The volunteer exercises for 3 minutes, then breathing is measured for 30 s: count the breaths (each rise of the trace is one breath) and read the tidal volume from the trace.', 'Press <b>➕ Record trial</b>. (In the table the CO₂ column is left blank for exercise trials, and the step-ups column for CO₂ trials.) Breathing rate = breaths in 30 s × 2; ventilation rate = breathing rate × tidal volume.', 'Repeat <b>three times</b> at each step-up rate: 0, 10, 20, 30 and 40 per minute.', 'Repeat the whole investigation with the <b>Fitter volunteer</b>.', 'Second investigation: choose <b>Carbon dioxide in the inhaled air</b> and record three trials at 0.04, 1, 2, 3, 4 and 5 % with the volunteer at rest. In <b>4 Results</b>, set the graph x-axis to <b>CO₂ in inhaled air</b>.', 'Third investigation: choose <b>Altitude</b>, <b>Air temperature</b>, <b>Smoking</b> or <b>Age</b>. Record three trials at each value (for example altitude 0, 1000, 2000, 3000, 4000 and 5000 m; temperature 10 to 40 °C; age 8, 12, 16, 25, 40, 60 and 75 years). Set the graph x-axis to that factor.'],
    controls: [
      { id: 'vol', label: 'Volunteer', type: 'select', value: 'unfit', options: VOL },
      { id: 'fac', label: 'Factor to investigate', type: 'select', value: 'ex', options: FACT },
      { id: 'steps', label: 'Step-ups per minute (exercise intensity)', min: 0, max: 40, step: 10, value: 0, unit: 'per min' },
      { id: 'co2', label: 'Carbon dioxide in the inhaled air', min: 0, max: 5, step: 1, value: 0, unit: '%', fmt: function (v) { return v === 0 ? '0.04' : String(v); } },
      { id: 'alt', label: 'Altitude', min: 0, max: 5000, step: 500, value: 0, unit: 'm' },
      { id: 'temp', label: 'Air temperature', min: 10, max: 40, step: 5, value: 20, unit: '°C' },
      { id: 'smoke', label: 'Smoking', type: 'select', value: '0', options: SMOKE },
      { id: 'age', label: 'Age of the volunteer', min: 8, max: 75, step: 1, value: 25, unit: 'years' },
      // Phase 2 (15 Dec 2026): counting method and a real mistake (not resting between trials)
      { id: 'cnt', label: 'Measuring the breathing rate', type: 'select', value: 'c30', options: [['c30', 'Count breaths for 30 s, then double'], ['c60', 'Count breaths for a full 60 s'], ['sensor', 'Breathing-rate sensor (spirometer)']] },
      { id: 'rest', label: 'Rest for 5 minutes between trials, until breathing is back to normal', type: 'check', value: true },
      { id: 'speed', label: 'Playback speed', type: 'select', value: '3', options: [['1', 'Real time (30 s)'], ['3', '3 times faster'], ['6', '6 times faster']] }
    ],
    columns: [
      { key: 'vol', label: 'Volunteer', num: false, group: true }, { key: 'fac', label: 'Factor', num: false, group: true },
      { key: 'steps', label: 'Step-ups', unit: 'per min', dp: 0 }, { key: 'co2', label: 'CO₂ in inhaled air', unit: '%', dp: 2 },
      { key: 'alt', label: 'Altitude', unit: 'm', dp: 0 }, { key: 'temp', label: 'Air temperature', unit: '°C', dp: 0 }, { key: 'cig', label: 'Cigarettes per day', dp: 0 }, { key: 'age', label: 'Age', unit: 'years', dp: 0 },
      { key: 'count', label: 'Breaths counted', dp: 0 }, { key: 'br', label: 'Breathing rate', unit: 'breaths/min', dp: 0 },
      { key: 'tv', label: 'Tidal volume', unit: 'dm³', dp: 2 }, { key: 've', label: 'Ventilation rate', unit: 'dm³/min', dp: 1 }, { key: 'how', label: 'Method', num: false }
    ],
    graph: { x: 'steps', y: 've', group: 'vol' },
    hints: ['One breath = one rise and fall of the spirometer trace. Count only complete breaths in the 30 s.', 'Breathing rate (per minute) = breaths counted in 30 s × 2.', 'Ventilation rate = breathing rate × tidal volume. Check: at rest it should be about 6 dm³/min.', 'Your three repeats are not identical. Work out the mean for each step-up rate, and look for any result far from the others (an anomaly).', 'To compare the two volunteers fairly, change only the volunteer and keep the step-up rate the same.'],
    analyse: [
      { id: 'calc', model: 'Breathing rate = 9 × 2 = 18 breaths per minute. Ventilation rate = 18 × 0.6 = <b>10.8 dm³/min</b>.', q: 'A student counts 9 breaths in 30 s and reads a tidal volume of 0.6 dm³. Calculate the ventilation rate.', marks: 2, lines: 2,
        number: { value: 10.8, tol: 0.01, unit: 'dm³/min', dp: 1, hint: 'First find the breathing rate per minute (9 × 2 = 18), then multiply by the tidal volume.' } },
      { id: 'mean', q: 'Use your results: calculate the mean ventilation rate of the less fit volunteer at 40 step-ups per minute.', marks: 2, lines: 2,
        number: { value: function (c) { return meanVE(c.trials, 'Less fit', 40); }, tol: 0.05, unit: 'dm³/min', dp: 1, missing: 'Record at least one trial for the less fit volunteer at 40 step-ups per minute (0.04 % CO₂) first.', hint: 'Add the ventilation rates of your trials at 40 step-ups per minute and divide by the number of trials.' } },
      { id: 'trend', model: 'As the step-up rate increases from 0 to 40 per minute, the ventilation rate increases: from about 6 dm³/min at rest to about 45–50 dm³/min for the less fit volunteer. Both the breathing rate and the tidal volume increase. Tidal volume rises most at first and then levels off, while breathing rate keeps rising, so the graph gets steeper at high intensities.', q: 'Describe the effect of exercise intensity on ventilation rate. Use numbers from your results.', marks: 3, lines: 4, points: [
        { re: [/(ventilation|it).*(increase|rise|go(es)? up|higher)|(increase|rise).*(ventilation)|the (more|higher|greater).*the (more|higher|greater)/], marks: 1, ok: 'Ventilation increases as intensity increases.', miss: 'State the trend: as step-ups per minute increase, ventilation rate …' },
        { re: [/\d+(\.\d+)? ?(dm|l\b|litre)/, /from \d.*to \d/, /\d.*(at|for) (0|rest)|(rest|0).*\d.*\d/], marks: 1, ok: 'You quote values from your data.', miss: 'Quote values, e.g. "from 6 dm³/min at rest to … dm³/min at 40 step-ups per minute".' },
        { re: [/(rate|breaths|breathing rate).*(and|as well as|both).*(tidal|deeper|depth)|(tidal|deeper|depth).*(and|as well as|both).*(rate|faster|breaths)|faster and deeper|deeper and faster|not (a )?straight|steeper|curve|more (quickly|steeply)/], marks: 1, ok: 'You describe more detail: both rate and depth, or the shape of the curve.', miss: 'Add detail: does breathing get faster, deeper or both? Is the graph a straight line or does it get steeper?' }] },
      { id: 'why', model: 'During exercise, muscle cells respire faster, so they use more oxygen and produce more carbon dioxide. The carbon dioxide concentration of the blood rises (the blood becomes slightly more acidic). Chemoreceptors detect this and send nerve impulses to the breathing centre in the medulla, which makes the diaphragm and intercostal muscles contract more often and more strongly. Breathing becomes faster and deeper, so more oxygen is taken in and the extra carbon dioxide is removed.', q: 'Explain why ventilation rate increases during exercise.', marks: 4, lines: 5, points: [
        { re: [/respir/], marks: 1, ok: 'Muscle cells respire faster.', miss: 'Start with the muscles: what process speeds up in the muscle cells?' },
        { re: [/(more|increase|rise|higher).*(carbon dioxide|co2|co₂)|(carbon dioxide|co2|co₂).*(increase|rise|higher|builds?)/], marks: 1, ok: 'More carbon dioxide is made.', miss: 'Say what happens to the carbon dioxide concentration in the blood.' },
        { re: [/chemoreceptor|brain|medulla|receptor|detect|sensor|nerve/], marks: 1, ok: 'The rise is detected and the brain responds.', miss: 'Name what detects the change and what sends the message: chemoreceptors and the breathing centre in the brain (medulla).' },
        { re: [/(more|supply|take in|get).*(oxygen|o2|o₂)|(oxygen|o2|o₂).*(more|supply|needed|demand)|remove.*(carbon dioxide|co2|co₂)|(diaphragm|intercostal).*(contract|faster|stronger|harder)/], marks: 1, ok: 'You give the effect: more O₂ in, more CO₂ out (or stronger breathing muscles).', miss: 'Finish the chain: faster, deeper breathing supplies more oxygen and removes the extra carbon dioxide.' }] },
      { id: 'co2', model: 'Ventilation rate increases as the % of carbon dioxide in the inhaled air increases: there is little change at 1 % (about 6.7 dm³/min), it roughly doubles at 3 % (about 12.5 dm³/min) and is about four times the resting value at 5 % (about 24 dm³/min). With more CO₂ in the inhaled air, less CO₂ diffuses out of the blood in the alveoli, so blood CO₂ rises; chemoreceptors detect it and the breathing centre makes breathing deeper and faster.', q: 'Describe and explain how the % of carbon dioxide in the inhaled air affects the ventilation rate of a person at rest. Use your results.', marks: 3, lines: 4, points: [
        { re: [/(increase|rise|higher|more).*(ventilation|breath)|(ventilation|breath).*(increase|rise|higher|more)/], marks: 1, ok: 'More CO₂ in the air raises ventilation.', miss: 'Describe the trend from your carbon dioxide trials.' },
        { re: [/\d ?%.*\d|\d.*\d ?%|(1|2|3|4|5) ?%|small(er)? (effect|change|increase).*(1|low)|(above|over|after) (2|3)/], marks: 1, ok: 'You use your data or describe the shape (small effect at first, large above about 3 %).', miss: 'Use values: e.g. little change at 1 % but about four times the resting value at 5 %.' },
        { re: [/(blood|body).*(carbon dioxide|co2|co₂)|(carbon dioxide|co2|co₂).*(blood|detect|chemoreceptor|brain)|chemoreceptor|cannot (remove|lose|get rid)|harder to remove|diffus/], marks: 1, ok: 'You explain: CO₂ builds up in the blood and is detected.', miss: 'Explain: with more CO₂ in the inhaled air, less CO₂ diffuses out of the blood, so blood CO₂ rises and chemoreceptors trigger faster, deeper breathing.' }] },
      { id: 'other', model: 'Example, altitude: as altitude increases from 0 to 5000 m, ventilation rate at rest rises from about 6.0 to about 12.6 dm³/min. The air pressure falls (about 56 kPa at 5000 m), so each breath contains fewer oxygen molecules; to take in enough oxygen the volunteer breathes faster and deeper. Other factors: smoking (20 a day) raises it to about 6.8 dm³/min with faster, shallower breaths, because tar and smoke damage the alveoli and reduce gas exchange; an 8-year-old breathes about 18 times a minute with a tidal volume of about 0.28 dm³, because children have smaller lungs; air temperature has little effect up to about 25 °C, then a small rise to about 7.4 dm³/min at 40 °C as the body loses heat by breathing.', q: 'Choose ONE of altitude, air temperature, smoking or age. Describe its effect on ventilation rate using your results, and explain the effect.', marks: 3, lines: 5, points: [
        { re: [/(altitude|height|higher up|temperature|hot|warm|smok|cigarette|age|older|younger|child)/], marks: 1, ok: 'You name the factor and its effect.', miss: 'Name the factor you chose and say whether ventilation rate goes up or down as it increases.' },
        { re: [/\d+(\.\d+)? ?(dm|l\b|litre)|from \d.*to \d|\d+ ?(m\b|°|years|cigarettes|a day).*\d/], marks: 1, ok: 'You quote values from your data.', miss: 'Quote values: e.g. "… dm³/min at 0 m but … dm³/min at 4000 m".' },
        { re: [/(less|lower|fewer|reduced) (oxygen|o2|o₂|air pressure|pressure)|air pressure|thin(ner)? air|oxygen (per|in each) breath|lose heat|heat loss|body temperature|metabol|respir.*(faster|rate)|tar|carbon monoxide|alveol|surface area|gas exchange|airways|small(er)? lungs|elastic|weaker (muscles|diaphragm)/], marks: 1, ok: 'You explain the effect with a scientific reason.', miss: 'Explain why, e.g. altitude: less oxygen in each breath; smoking: damaged alveoli so less efficient gas exchange; age: children have smaller lungs.' }] },
      { id: 'fit', model: 'At 30 step-ups per minute the fitter volunteer has a lower ventilation rate (about 27 dm³/min) than the less fit volunteer (about 35 dm³/min). The fitter volunteer takes deeper breaths (tidal volume about 1.6 dm³ against 1.45 dm³) but fewer of them (about 16 against 24 per minute). Training strengthens the diaphragm and intercostal muscles and the heart, and trained muscles use oxygen more efficiently, so less carbon dioxide builds up at the same workload.', q: 'Compare the breathing of the fitter and the less fit volunteer at 30 step-ups per minute. Suggest a reason for the difference.', marks: 3, lines: 4, points: [
        { re: [/fit\w*.*(lower|less|smaller).*(ventilation|air)|(ventilation|air).*(lower|less|smaller).*fit|less fit.*(higher|more|greater)/], marks: 1, ok: 'The fitter volunteer has a lower ventilation rate.', miss: 'State which volunteer has the higher ventilation rate at the same workload.' },
        { re: [/(deeper|larger|bigger|greater).*(tidal|breath)|(tidal).*(larger|bigger|greater|higher)|fewer breaths|(lower|slower).*breathing rate|breathing rate.*(lower|slower)/], marks: 1, ok: 'Fitter: deeper but fewer breaths.', miss: 'Compare the breathing rate and the tidal volume as well, not only the ventilation rate.' },
        { re: [/stronger.*(muscle|diaphragm|intercostal|heart)|(diaphragm|intercostal).*stronger|train|larger (lungs|vital capacity|heart)|efficient|less (carbon dioxide|co2|co₂)/], marks: 1, ok: 'A valid reason linked to training.', miss: 'Suggest why: training strengthens the diaphragm and intercostal muscles, and fitter muscles produce less CO₂ at the same workload.' }] }
    ],
    evaluate: [
      { id: 'restq', q: 'What went wrong? A student did the trials one straight after another without resting. Their results at 0 and 10 step-ups per minute (done after a 40 step-up trial) were much higher than yours. Explain why, and how to fix it.', marks: 3, lines: 4, points: [
        { re: [/(still|already) (breathing|out of breath)|not (back )?(to|at) (normal|rest)|recover|oxygen (debt|deficit)|lactic|excess (post|co2|carbon)/], marks: 1, ok: 'The volunteer had not recovered.', miss: 'The volunteer had not recovered from the previous exercise: breathing was still raised.' },
        { re: [/co2|carbon dioxide|oxygen debt|lactate|lactic/], marks: 1, ok: 'You give the reason breathing stays raised.', miss: 'After exercise there is still extra carbon dioxide (and an oxygen debt), so ventilation stays high for a few minutes.' },
        { re: [/rest|wait|recover|back to (the )?resting|normal before|random order/], marks: 1, ok: 'You give the fix.', miss: 'Fix: rest until the breathing rate is back to its resting value (about 5 minutes) before each trial.' }] },
      { id: 'cntq', q: 'Explain why counting breaths for 60 s, or using a sensor, gives a more precise breathing rate than counting for 30 s and doubling.', marks: 2, lines: 3, points: [
        { re: [/part[- ]?breath|half a breath|miss(ed)? a breath|count(ing)? error|±\s*1|one breath/], marks: 1, ok: 'You name the counting error.', miss: 'Counting can be out by part of a breath at the end of the time.' },
        { re: [/doubl|× ?2|times two|multipl/], marks: 1, ok: 'Doubling doubles the error.', miss: 'Doubling a 30 s count doubles that error; a 60 s count (or a sensor) avoids it.' }] },
      { id: 'rep', model: 'Breathing varies naturally from minute to minute, and the count can miss part of a breath at the end of the 30 s (multiplying by 2 doubles that error). Repeating and calculating a mean reduces the effect of these random errors, makes the result more reliable and shows up anomalous results, which can be left out of the mean.', q: 'Your three repeat trials at the same step-up rate gave different results. Explain why, and why you should repeat trials and calculate a mean.', marks: 2, lines: 3, points: [
        { re: [/natural|variation|vary|varies|not (exactly )?the same|different (each|every)|random|count(ing)? error|miscount|part.?breath|nervous|aware/], marks: 1, ok: 'You give a reason for the variation.', miss: 'Give a reason: breathing varies naturally from minute to minute, and counting can be out by part of a breath.' },
        { re: [/reliab|anomal|outlier|more accurate|closer to the true|reduce.*(effect|error)|average out|trust/], marks: 1, ok: 'A mean makes the result more reliable and shows anomalies.', miss: 'Say what a mean of repeats does: it reduces the effect of random variation and helps you spot anomalies.' }] },
      { id: 'ctrl', model: 'Keep the step height (30 cm) and the time spent exercising (3 minutes) the same, and rest for 5 minutes between trials. If the step height changed, the volunteer would do more or less work at the same step rate, which would itself change the ventilation rate, so the comparison would not be fair.', q: 'State two variables that must be kept the same when comparing the two volunteers, and explain why one of them matters.', marks: 3, lines: 4, points: [
        { re: [/step (height|size)|height of (the )?step|same step|30 ?cm/, /(step.?up|exercise) rate|metronome|same (rate|pace|speed|intensity)/, /(time|duration|length|how long).*(exercis|step)|(exercis|step).*(time|duration|minutes)/], marks: 1, ok: 'First valid variable.', miss: 'For example: step height, step-up rate or how long they exercise.' },
        { re: [/rest(ing)? (between|before)|recover|temperature|time of day|caffeine|food|eat|same (method|person)|posture|age|sex|gender|mouthpiece/], marks: 1, ok: 'Second valid variable.', miss: 'For example: rest between trials, room temperature, food or caffeine before the test.' },
        { re: [/because|so that|otherwise|would (also )?(change|affect|increase)|fair/], marks: 1, ok: 'You explain why it matters.', miss: 'Explain: if it changed, it would also change the ventilation rate, so the test would not be fair.' }] },
      { id: 'imp', model: 'Limitation: shallow breaths and part-breaths are hard to see and can be missed, and a volunteer who knows they are being watched may change their breathing. Improvement: use a spirometer or breathing-rate sensor, or count for a full 60 s without telling the volunteer when counting starts.', q: 'Counting breaths by watching the chest is less accurate than using a spirometer. Suggest one limitation of the counting method and one improvement.', marks: 2, lines: 3, points: [
        { re: [/(shallow|small) breaths|hard to see|miss(ed)?|part.?breath|aware|conscious|change (their|his|her) breathing|clothing|only 30 ?s|×2|x ?2|doubl|human error/], marks: 1, ok: 'A valid limitation.', miss: 'For example: shallow breaths are hard to see, part-breaths at the end are missed, and a volunteer who knows they are watched may change their breathing.' },
        { re: [/spirometer|sensor|monitor|data ?logger|full minute|60 ?s|one minute|longer|don.?t (tell|know)|without (telling|knowing)|distract|video|repeat/], marks: 1, ok: 'A valid improvement.', miss: 'For example: use a spirometer or breathing sensor, count for a full minute, or count without the volunteer knowing.' }] },
      { id: 'real', model: 'Compare people who already smoke with non-smokers of the same age, sex and fitness (or use published data for people who live at different altitudes). Problem: the groups also differ in other ways (age, fitness, lifestyle, adaptation to altitude), so other variables are not controlled and the difference may not be caused by the factor alone.', q: 'In a real school investigation you cannot ask anyone to smoke or take a class to 4000 m. Suggest how you could collect real data on smoking or altitude, and one problem with that data.', marks: 2, lines: 3, points: [
        { re: [/(existing|already|current) smokers|people who (already )?smoke|compare (smokers|people)|survey|questionnaire|people (who )?liv(e|ing) (at|in|high)|mountain (town|village)|published|secondary data|database|internet|records|hospital|doctor/], marks: 1, ok: 'Use people who already smoke or live at altitude, or published data.', miss: 'Suggest a source: compare people who already smoke with non-smokers, or use published data for people living at different altitudes.' },
        { re: [/other (variables|factors)|not (be )?controlled|cannot control|differ(ent)? in (age|fitness|sex)|age|fitness|acclimati|adapt|lifestyle|diet|honest|lie|reliab|small sample/], marks: 1, ok: 'You give a problem: other variables are not controlled.', miss: 'Give a problem: the groups also differ in age, fitness or lifestyle (or have adapted to altitude), so other variables are not controlled.' }] },
      { id: 'eth', model: 'Breathing extra carbon dioxide causes headaches, dizziness and panic and, at high levels, can make a person lose consciousness. It would put the volunteer at risk of harm, which is unsafe and unethical.', q: 'Explain why the carbon dioxide investigation should only be done as a simulation in school.', marks: 1, lines: 2, points: [
        { re: [/harm|danger|unsafe|unwell|dizz|headache|panic|toxic|poison|faint|ethic|health|risk/], marks: 1, ok: 'Breathing extra CO₂ can harm the volunteer.', miss: 'Think about the volunteer\'s safety: what does breathing extra carbon dioxide do to a person?' }] }
    ],
    model: '<ul><li>Resting values: less fit volunteer 12 breaths/min × 0.50 dm³ = 6.0 dm³/min; fitter volunteer 11 breaths/min × 0.55 dm³ ≈ 6.1 dm³/min. These are typical healthy adult values.</li>' +
      '<li>Exercise (s step-ups per minute on a 30 cm step): ventilation = resting value + a × s + b × s², with a = 0.60, b = 0.012 (less fit) and a = 0.45, b = 0.008 (fitter). At 40 per minute this gives about 49 and 37 dm³/min.</li>' +
      '<li>Tidal volume rises first and then levels off: TV = TV<sub>rest</sub> + (TV<sub>max</sub> − TV<sub>rest</sub>)(1 − e<sup>−s/τ</sup>), with TV<sub>max</sub> = 2.0 dm³ and τ = 30 (less fit), 2.6 dm³ and τ = 40 (fitter). Breathing rate = ventilation ÷ tidal volume.</li>' +
      '<li>Carbon dioxide at rest: ventilation is multiplied by 1 + 0.12 c² (c = % CO₂): about ×1.1 at 1 %, ×2 at 3 % and ×4 at 5 %, close to classic laboratory data. Most of the rise is in tidal volume.</li>' +
      '<li>Each trial varies at random (ventilation about ± 5 %, tidal volume ± 4 %), the breath count can be out by part of a breath, and tidal volume is read to the nearest 0.05 dm³, so repeats differ as they would in a real class.</li>' +
      '<li>Resting factors (the same rules as the Grade 9 exam-style task). Age: below 16 years, breathing rate + 0.75 per year younger and tidal volume − 0.028 dm³ per year; above 30, + 0.05 breaths/min and − 0.0015 dm³ per year. Altitude: air pressure = 101.3 e<sup>−h/8400</sup> kPa; with d = the fraction of pressure lost, breathing rate × (1 + 1.1d) and tidal volume × (1 + 0.9d). Temperature: + 0.18 breaths/min per °C above 24 °C, + 0.08 per °C below 12 °C. Smoking: + 1.8 breaths/min and − 0.03 dm³ (5 a day), + 3.8 and − 0.07 dm³ (20 a day).</li>' +
      '<li>Simplifications: the volunteer is always in a steady state; one factor is changed at a time; the altitude effect is for a short visit (people who live at altitude adapt); stress and illness are not modelled.</li></ul>',
    setup: setup
  };

  function setup(api) {
    var fx = api.fx, raf = null, playing = false, t0 = 0, W = 680, H = 330, cur = null, done = false;
    var GX = 70, GW = 590, GY = 64, GH = 190, VMAX = 3, TMAX = 30;
    // the volunteer is a 3D chest model (organ3d.js, 8 Dec 2026); the canvas keeps the trace, the stopwatch and the breath counter
    api.stage.innerHTML = '<div id="vn-3d" style="height:300px;margin-bottom:8px"></div><canvas id="vn-cv" width="680" height="330" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="A volunteer breathing through a spirometer, with the chest, lungs and diaphragm, and the spirometer trace"></canvas>' +
      '<p class="small" id="vn-cap" style="margin:6px 0;font-weight:700" aria-live="polite"></p>' +
      '<p class="small muted" style="margin:0">Lab by BioScienceVista · Diagram drawn for BSV Science</p>';
    var cv = api.stage.querySelector('#vn-cv'), c = cv.getContext('2d'), cap = api.stage.querySelector('#vn-cap');
    var M3 = window.BV3D ? BV3D.chest(api.stage.querySelector('#vn-3d'), { spirometer: true }) : null;

    function what(k) {   // the conditions of this test, in words
      return k.fac === 'ex' ? (k.s ? k.s + ' step-ups per minute for 3 min (30 cm step)' : 'At rest (sitting)')
        : k.fac === 'co2' ? 'At rest, breathing air with ' + (k.co2 === 0.04 ? '0.04' : k.co2) + ' % CO₂'
        : k.fac === 'alt' ? 'At rest at ' + k.x.alt + ' m (air pressure ' + fx(kPa(k.x.alt), 0) + ' kPa)'
        : k.fac === 'temp' ? 'At rest in air at ' + k.x.temp + ' °C'
        : k.fac === 'smoke' ? 'At rest: ' + SMOKE.filter(function (o) { return +o[0] === k.x.cig; })[0][1].toLowerCase()
        : 'At rest: volunteer aged ' + k.x.age + ' years';
    }
    function cfg() {   // the settings that apply: one factor at a time
      var v = api.vals(), ex = v.fac === 'ex';
      var f = v.fac, isC = f === 'co2';
      return { v: v, vol: v.vol, fac: f, s: ex ? v.steps : 0, cpc: isC ? v.co2 : 0, co2: isC && v.co2 ? v.co2 : 0.04,
        x: { alt: f === 'alt' ? v.alt : 0, temp: f === 'temp' ? v.temp : 20, cig: f === 'smoke' ? +v.smoke : 0, age: f === 'age' ? v.age : 25 } };
    }
    function vol(t) {   // lung volume change (dm³) at time t in the measuring period
      if (!cur) return 0; var per = 60 / cur.m.trueBr, ph = (t % per) / per;
      return cur.m.trueTv * (0.5 - 0.5 * Math.cos(2 * Math.PI * ph));
    }
    function countAt(t) { if (!cur) return 0; return Math.min(cur.m.count, Math.floor(t * cur.m.trueBr / 60 + 0.02)); }

    function draw(t) {
      c.clearRect(0, 0, W, H);
      var k = cfg(), f = cur ? vol(t) / Math.max(cur.m.trueTv, 0.4) : 0;   // 0 = breathed out, 1 = breathed in
      // ---- the volunteer, in 3D above: lungs fill, ribs lift, the diaphragm flattens; tar for smokers ----
      var dv0 = cur && t > 0 && t < TMAX ? vol(t + 0.05) - vol(t) : 0;
      if (M3) M3.set(f, dv0 > 0 ? 1 : dv0 < 0 ? -1 : 0, k.x.cig >= 20 ? 3 : k.x.cig > 0 ? 1.2 : 0);
      c.fillStyle = '#0f172a'; c.font = 'bold 13px system-ui'; c.textAlign = 'left';
      c.fillText((k.vol === 'fit' ? 'Fitter' : 'Less fit') + ' volunteer · ' + what(k), 10, 18);
      var note = k.fac === 'alt' && k.x.alt ? '⛰ ' + Math.round(100 * (1 - kPa(k.x.alt) / 101.3)) + ' % less oxygen in each breath' : k.fac === 'temp' ? '🌡 air ' + k.x.temp + ' °C' : k.x.cig ? 'Dark spots in the 3D lungs: tar' : '';
      if (dv0) { c.fillStyle = dv0 > 0 ? '#0369a1' : '#b45309'; c.font = 'bold 12px system-ui'; c.fillText(dv0 > 0 ? '⬇ breathing in: diaphragm and intercostals contract' : '⬆ breathing out: muscles relax', 10, 36); }
      if (note) { c.fillStyle = '#475569'; c.font = '600 11px system-ui'; c.textAlign = 'right'; c.fillText(note, W - 10, 36); }

      // ---- the spirometer trace ----
      c.strokeStyle = '#e2e8f0'; c.lineWidth = 1; c.fillStyle = '#64748b'; c.font = '10px system-ui';
      for (var vv = 0; vv <= VMAX + 1e-9; vv += 0.25) { var yy = GY + GH - vv / VMAX * GH; c.beginPath(); c.moveTo(GX, yy); c.lineTo(GX + GW, yy); c.strokeStyle = vv % 0.5 === 0 ? '#cbd5e1' : '#eef2f7'; c.stroke(); if (vv % 0.5 === 0) { c.textAlign = 'right'; c.fillText(vv.toFixed(1), GX - 4, yy + 3); } }
      for (var s = 0; s <= TMAX; s += 5) { var xx = GX + s / TMAX * GW; c.strokeStyle = '#cbd5e1'; c.beginPath(); c.moveTo(xx, GY); c.lineTo(xx, GY + GH); c.stroke(); c.textAlign = 'center'; c.fillText(s + ' s', xx, GY + GH + 13); }
      c.save(); c.translate(GX - 30, GY + GH / 2); c.rotate(-Math.PI / 2); c.textAlign = 'center'; c.fillText('Volume breathed in / dm³', 0, 0); c.restore();
      c.fillStyle = '#0f172a'; c.font = 'bold 12px system-ui'; c.textAlign = 'left'; c.fillText('Spirometer trace (30 s measuring period)', GX, GY - 10);
      if (cur) {
        c.strokeStyle = '#2563eb'; c.lineWidth = 2; c.beginPath();
        for (var tt = 0; tt <= t; tt += 0.04) { var x2 = GX + tt / TMAX * GW, y2 = GY + GH - vol(tt) / VMAX * GH; tt ? c.lineTo(x2, y2) : c.moveTo(x2, y2); }
        c.stroke();
        if (done) {   // mark one tidal volume so it can be read from the grid
          var per = 60 / cur.m.trueBr, tp = per * 1.5, xp = GX + tp / TMAX * GW, ytop = GY + GH - cur.m.trueTv / VMAX * GH, ybot = GY + GH;
          c.strokeStyle = '#dc2626'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(xp, ytop); c.lineTo(xp, ybot); c.moveTo(xp - 5, ytop); c.lineTo(xp + 5, ytop); c.moveTo(xp - 5, ybot); c.lineTo(xp + 5, ybot); c.stroke();
          c.fillStyle = '#dc2626'; c.font = 'bold 11px system-ui'; c.textAlign = 'left'; c.fillText('tidal volume', xp + 6, (ytop + ybot) / 2);
        }
      }
      // stopwatch and breath counter
      c.fillStyle = '#fff'; c.strokeStyle = '#cbd5e1'; c.lineWidth = 1; c.beginPath(); c.roundRect ? c.roundRect(GX, 268, GW, 52, 10) : c.rect(GX, 268, GW, 52); c.fill(); c.stroke();
      c.fillStyle = '#0f172a'; c.font = 'bold 22px ui-monospace,monospace'; c.textAlign = 'left'; c.fillText('⏱ ' + fx(Math.min(t, TMAX), 1) + ' s', GX + 14, 302);
      c.font = 'bold 16px system-ui'; c.fillText('Breaths counted: ' + (cur ? countAt(Math.min(t, TMAX)) : 0), GX + 170, 300);
    }
    function readings() {
      var k = cfg(), m = cur && done ? cur.m : null;
      var cond = { ex: ['Step-ups', k.s + ' per min'], co2: ['CO₂ in inhaled air', (k.co2 === 0.04 ? '0.04' : k.co2) + ' %'], alt: ['Altitude', k.x.alt + ' m · ' + fx(kPa(k.x.alt), 0) + ' kPa'], temp: ['Air temperature', k.x.temp + ' °C'], smoke: ['Cigarettes per day', k.x.cig], age: ['Age', k.x.age + ' years'] }[k.fac];
      api.readings([['Volunteer', NAME[k.vol]], ['Factor', FNAME[k.fac]], cond,
        ['Breaths counted', m && m.count != null ? m.count : '—'], ['Breathing rate', m ? m.br + ' per min' : '—'], ['Tidal volume', m ? fx(m.tv, 2) + ' dm³' : '—'], ['Ventilation rate', m ? fx(m.ve, 1) + ' dm³/min' : '—']]);
    }
    function frame() {
      var spd = +api.vals().speed, t = Math.min(TMAX, (performance.now() - t0) / 1000 * spd);
      draw(t);
      cap.textContent = 'Count the breaths: each rise of the blue trace is one breath in. ' + fx(TMAX - t, 0) + ' s left.';
      if (t >= TMAX) {
        playing = false; done = true; api.label('run', '▶ Start the test'); api.enable('rec', true); draw(TMAX); readings();
        cap.textContent = 'Time! ' + cur.m.count + ' breaths in 30 s, so the breathing rate is ' + cur.m.br + ' per minute. Read the tidal volume at the red line.';
        api.status('Measured: ' + cur.m.count + ' breaths in 30 seconds, tidal volume ' + fx(cur.m.tv, 2) + ' cubic decimetres, ventilation rate ' + fx(cur.m.ve, 1) + ' cubic decimetres per minute. Press Record trial.');
        return;
      }
      raf = requestAnimationFrame(frame);
    }
    /* Phase 2: the counting method changes the counting error; not resting leaves part of the previous trial's extra breathing */
    var prevTrue = null;
    function adjust(m) {
      var v = api.vals(), br = m.trueBr, tv = m.trueTv;
      if (v.rest === false && prevTrue && prevTrue.ve > br * tv) { var extra = (prevTrue.ve - br * tv) * 0.4; br += extra / tv * 0.6; tv += extra / br * 0.4; }
      prevTrue = { ve: m.trueBr * m.trueTv };
      var count, brR;
      if (v.cnt === 'sensor') { brR = +br.toFixed(1); count = null; }
      else if (v.cnt === 'c60') { count = Math.max(2, Math.round(br + (Math.random() - 0.5))); brR = count; }
      else { count = Math.max(2, Math.round(br * 0.5 + (Math.random() - 0.5))); brR = count * 2; }
      var tvR = +(Math.round(tv / 0.05) * 0.05).toFixed(2);
      return { count: count, br: brR, tv: tvR, ve: +(brR * tvR).toFixed(1), trueBr: br, trueTv: tv,
        how: (v.cnt === 'sensor' ? 'sensor' : v.cnt === 'c60' ? '60 s count' : '30 s count × 2') + (v.rest === false ? ', no rest' : '') };
    }
    function start() {
      if (playing) return; var k = cfg();
      cur = { k: k, m: adjust(trial(k.vol, k.s, k.cpc, k.x)) }; done = false; playing = true; api.enable('rec', false); api.label('run', '⏳ Measuring…');
      api.status(k.fac === 'ex' && k.s ? 'The volunteer has done ' + k.s + ' step-ups per minute for 3 minutes. Now count the breaths for 30 seconds.' : what(k) + '. Count the breaths for 30 seconds.');
      readings(); t0 = performance.now(); cancelAnimationFrame(raf); frame();
    }
    api.actions([
      { id: 'run', label: '▶ Start the test', main: true, fn: start },
      { id: 'rec', label: '➕ Record trial', fn: function () {
        if (!cur || !done) return api.status('Run the test first.');
        var k = cur.k, f = k.fac; api.record({ vol: NAME[k.vol], fac: FNAME[f], steps: f === 'ex' ? k.s : '', co2: f === 'co2' ? k.co2 : '', alt: f === 'alt' ? k.x.alt : '', temp: f === 'temp' ? k.x.temp : '', cig: f === 'smoke' ? k.x.cig : '', age: f === 'age' ? k.x.age : '', count: cur.m.count, br: cur.m.br, tv: cur.m.tv, ve: cur.m.ve, how: cur.m.how });
        api.enable('rec', false);
      } }
    ]);
    api.enable('rec', false);
    api.onChange = function (v, id) {
      if (id === 'speed') return;
      if (playing) { playing = false; cancelAnimationFrame(raf); api.label('run', '▶ Start the test'); }
      cur = null; done = false; api.enable('rec', false); draw(0); readings(); cap.textContent = '';
      if (id === 'fac') api.status(v.fac === 'ex' ? 'Exercise investigation: only the step-up setting is used; everything else stays normal (sea level, 20 °C, non-smoker, age 25, normal air).' : FNAME[v.fac] + ' investigation: the volunteer stays at rest and only the ' + FNAME[v.fac].toLowerCase() + ' setting is used; the other settings stay normal.');
    };
    draw(0); readings();
    api.status('Choose the volunteer and the factor, then press ▶ Start the test.');
    window.BV_VN = { model: model, trial: trial };
  }
})();
