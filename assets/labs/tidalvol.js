/* Tidal volume laboratory: measuring breath volume by water displacement · BioScienceVista · by BioScienceVista (7 Dec 2026)
   MYP 4 (Grade 9) Biology, body systems. The school "respirometer" (lung-volume apparatus): an upturned graduated bottle or measuring
   cylinder full of water stands in a trough; the volunteer breathes out through rubber tubing and the exhaled air pushes water out.
   The volume of air collected is read from the scale. Students measure tidal volume (a normal breath) at rest and after exercise and
   vital capacity (the deepest breath out), repeat, calculate means, and judge the precision of two containers and the method's errors. */
(function () {
  var LABS = window.LABS = window.LABS || {};
  var VOL = [['a', 'Student A (14 years, little regular exercise)'], ['b', 'Student B (14 years, plays football 4 times a week)']];
  var ACT = [['rest', 'At rest (sitting for 5 min)'], ['ex', 'Straight after 2 min of running on the spot']];
  var BR = [['tv', 'Normal breath out (tidal volume)'], ['vc', 'Deepest breath in, then deepest breath out (vital capacity)']];
  var CON = [['cyl', '1000 cm³ measuring cylinder (10 cm³ divisions)'], ['bot', '5000 cm³ graduated bottle (100 cm³ divisions)']];
  var TRUE = { a: { tv: 420, tvEx: 1050, vc: 3100 }, b: { tv: 480, tvEx: 1250, vc: 3700 } };   // body-temperature volumes, cm³
  var CAP = { cyl: 1000, bot: 5000 }, DIV = { cyl: 10, bot: 100 }, RES = { cyl: 5, bot: 50 };   // read to half a division
  var COOL = 0.91;   // exhaled air at 37 °C, saturated with water vapour, shrinks to about 0.91 of its volume at 20 °C over water
  var NAME = { a: 'Student A', b: 'Student B' };
  function gauss() { var u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function breath(o) {   // the volume collected in the container (cm³), before reading the scale
    var T = TRUE[o.who], v;
    if (o.br === 'vc') v = T.vc * (1 + 0.03 * gauss());                                   // vital capacity is repeatable
    else v = (o.act === 'ex' ? T.tvEx : T.tv) * (1.08 + 0.09 * gauss());               // people breathe a little deeper when they think about it
    if (Math.random() < 0.2) v *= 0.93;                                                  // sometimes air leaks round the lips
    return Math.max(150, v * COOL);
  }
  function reading(v, con) { var r = RES[con]; return Math.round(v / r) * r; }
  function meanOf(trials, who, act, br) {
    var r = trials.filter(function (t) { return t.who === NAME[who] && t.act === act && t.br === br && typeof t.vcm === 'number'; });
    return r.length ? r.reduce(function (a, t) { return a + t.vcm; }, 0) / r.length : null;
  }

  LABS.tidalvol = {
    id: 'tidalvol', title: 'Tidal volume laboratory: measuring breath volume with a respirometer',
    tags: ['Biology', 'Body systems', 'MYP 4 (Grade 9)', 'MYP 5', 'IGCSE', 'Criteria B and C'],
    background: '<p>The <b>tidal volume</b> is the volume of air breathed in or out in <b>one normal breath</b>. For a teenager or adult at rest it is about <b>0.4 to 0.5 dm³</b> (400 to 500 cm³). During exercise the breaths become deeper, so the tidal volume increases. The <b>vital capacity</b> is the largest volume of air that can be breathed out after the deepest possible breath in: about 3 to 4 dm³ for a 14-year-old. Even after the deepest breath out, about 1 to 1.5 dm³ of air (the <b>residual volume</b>) stays in the lungs, so the alveoli never collapse.</p>' +
      '<p><b>The respirometer (lung-volume apparatus).</b> A container with a volume scale, such as a large graduated bottle or a measuring cylinder, is filled completely with water and turned upside down in a trough of water. A rubber tube runs from a mouthpiece up into the container. When the volunteer breathes out through the tube, the air rises into the container and <b>pushes the same volume of water out</b>. The volume of air collected is read from the scale at the bottom of the curved water surface (the <b>meniscus</b>). This is measuring the volume of a gas by <b>displacement of water</b>.</p>' +
      '<p>Air breathed out is at body temperature (37 °C) and saturated with water vapour. In the container it cools to room temperature, so it <b>contracts slightly</b> and some water vapour condenses. The volume read is therefore a little smaller than the volume that left the lungs.</p>' +
      '<p>1 dm³ = 1000 cm³ = 1 litre. Ventilation rate (dm³ per minute) = breathing rate (breaths per minute) × tidal volume (dm³).</p>',
    objectives: ['Measure the volume of a breath by displacement of water and read a scale correctly at the meniscus.', 'Measure tidal volume at rest and after exercise, and vital capacity; calculate means of repeats.', 'Compare the precision of two containers and identify random and systematic errors.', 'Use tidal volume to calculate ventilation rate.'],
    rq: 'How does 2 minutes of exercise affect the tidal volume of a 14-year-old student, measured with a water-displacement respirometer?',
    hypPrompt: 'Predict how the tidal volume after exercise compares with the tidal volume at rest, and how the vital capacity compares with both. Give a reason.',
    hypothesis: { marks: 3, model: 'If the student has just exercised, then the tidal volume will be larger (about 2 to 2.5 times the resting value), because the muscles respire faster, need more oxygen and must remove more carbon dioxide. The vital capacity will be much larger than both (about 3 dm³), because a normal breath uses only part of the lungs\' capacity.', points: [
      { re: [/(after|during) (the )?exercise.*(larger|bigger|greater|more|increase|higher|deeper)|(larger|bigger|greater|increase|higher|deeper).*(after|during) (the )?exercise|tidal.*(increase|rise|larger|bigger)/], marks: 1, ok: 'Tidal volume is larger after exercise.', miss: 'Predict how tidal volume changes after exercise.' },
      { re: [/(vital capacity|vc|deepest).*(larger|bigger|greatest|more|much|several)|(largest|biggest).*(vital|deepest)/], marks: 1, ok: 'Vital capacity is much larger than tidal volume.', miss: 'Compare the vital capacity with a normal breath.' },
      { re: [/oxygen|o2|o₂|carbon dioxide|co2|co₂|respir|muscle/], marks: 1, ok: 'You explain using respiration, O₂ or CO₂.', miss: 'Give a reason: muscles respire faster, so more O₂ must be taken in and more CO₂ removed.' }] },
    variables: { iv: 'activity before the measurement (at rest or after 2 min of running on the spot); also the type of breath and the container used',
      dv: 'volume of air collected (cm³), read from the scale at the bottom of the meniscus',
      cv: ['the same volunteer', 'the same container, filled completely with water each time', 'the same length and width of rubber tubing', 'breathing out through the mouth only, with a nose clip', 'the same time and intensity of exercise', 'reading the scale at eye level'] },
    apparatus: ['Large graduated bottle (5000 cm³) or measuring cylinder (1000 cm³)', 'Glass or plastic trough of water', 'Rubber tubing about 60 cm long', 'Clean disposable mouthpiece', 'Nose clip', 'Clamp and stand to hold the container upright', 'Stopwatch'],
    safety: ['Breathe OUT through the tube only. Never breathe in through it: you could inhale water.', 'Use a new mouthpiece for each person and disinfect the tubing afterwards.', 'Several deep breaths in a row can make you feel dizzy: rest between vital-capacity trials and sit down if you feel faint.', 'Only healthy volunteers who agree to take part; people with asthma or heart problems should not do the exercise part.', 'Wipe up spilt water at once so no one slips.'],
    method: ['Choose a volunteer, <b>At rest</b>, <b>Normal breath out</b> and a container.', 'Press <b>▶ Fill and turn over</b>: the container is filled with water and turned upside down in the trough, with the tube inside.', 'Press <b>💨 Breathe out</b>. The volunteer breathes in normally through the mouth, then breathes out one normal breath into the tube. Watch the water level fall.', 'Read the volume at the bottom of the meniscus in the magnified view, then press <b>➕ Record</b>. The container is refilled for the next trial.', 'Repeat 3 times. Then measure after 2 minutes of running on the spot (3 repeats).', 'Measure the vital capacity 3 times. Compare the measuring cylinder and the bottle: which is better for each measurement?'],
    controls: [
      { id: 'who', label: 'Volunteer', type: 'select', value: 'a', options: VOL },
      { id: 'act', label: 'Activity before the measurement', type: 'select', value: 'rest', options: ACT },
      { id: 'br', label: 'Breath', type: 'select', value: 'tv', options: BR },
      { id: 'con', label: 'Container', type: 'select', value: 'cyl', options: CON }
    ],
    columns: [
      { key: 'who', label: 'Volunteer', num: false, group: true }, { key: 'act', label: 'Activity', num: false, group: true }, { key: 'br', label: 'Breath', num: false, group: true },
      { key: 'con', label: 'Container', num: false, group: true }, { key: 'rep', label: 'Repeat', dp: 0 }, { key: 'vcm', label: 'Volume of air collected', unit: 'cm³', dp: 0 }, { key: 'vdm', label: 'Volume', unit: 'dm³', dp: 2 }
    ],
    graph: { x: 'rep', y: 'vcm', group: 'act' },
    hints: ['Read the scale at eye level, at the bottom of the curved water surface (the meniscus).', 'The scale on an upside-down container reads downwards: 0 is at the top, where the water starts.', 'Half a division is the best you can read: 5 cm³ on the cylinder, 50 cm³ on the bottle.', 'Divide cm³ by 1000 to get dm³.', 'A vital-capacity breath will not fit in a 1000 cm³ cylinder.'],
    analyse: [
      { id: 'conv', model: '450 ÷ 1000 = <b>0.45 dm³</b>.', q: 'A student collects 450 cm³ of air in one normal breath. Convert this volume to dm³.', marks: 1, lines: 1, number: { value: 0.45, tol: 0.001, unit: 'dm³', dp: 2 } },
      { id: 'mean', q: 'Use your results: calculate the mean tidal volume of Student A at rest, in cm³.', marks: 2, lines: 2,
        number: { value: function (c) { return meanOf(c.trials, 'a', 'At rest', 'Normal breath'); }, tol: 0.03, abs: 3, unit: 'cm³', dp: 0, missing: 'Record at least one normal breath for Student A at rest first.', hint: 'Add your repeat readings for Student A at rest (normal breath) and divide by the number of repeats.' } },
      { id: 'vent', q: 'Student A breathes 14 times per minute at rest. Use your mean tidal volume to calculate the ventilation rate in dm³ per minute.', marks: 2, lines: 2,
        number: { value: function (c) { var m = meanOf(c.trials, 'a', 'At rest', 'Normal breath'); return m == null ? null : 14 * m / 1000; }, tol: 0.05, unit: 'dm³/min', dp: 2, missing: 'Record Student A at rest first.', hint: 'Change your mean to dm³ (÷ 1000), then multiply by 14.' } },
      { id: 'ex', model: 'After exercise the tidal volume is larger: about 900–1150 cm³ compared with about 400 cm³ at rest for Student A, roughly 2.5 times larger. Muscle cells respire faster during exercise, so more oxygen must be taken in and more carbon dioxide removed; deeper breaths move more air with each breath.', q: 'Describe and explain the difference between the tidal volume at rest and after exercise. Use your results.', marks: 3, lines: 4, points: [
        { re: [/(after|during) (the )?exercise.*(larger|bigger|greater|more|increase|higher)|(larger|bigger|greater|increase|higher).*(after|during) exercise|(increase|rise)d? (from|to)/], marks: 1, ok: 'Tidal volume is larger after exercise.', miss: 'Say which tidal volume is larger.' },
        { re: [/\d{3,4} ?(cm|ml)|\d\.\d+ ?dm|times|×|double|twice|%/], marks: 1, ok: 'You quote figures or a comparison.', miss: 'Use numbers: e.g. "from about … cm³ at rest to about … cm³", or "about … times larger".' },
        { re: [/respir/, /(more|extra).*(oxygen|o2|o₂)|(oxygen|o2|o₂).*(more|needed|demand)/, /(remove|more).*(carbon dioxide|co2|co₂)/], marks: 1, ok: 'You explain with respiration, O₂ or CO₂.', miss: 'Explain: muscle cells respire faster, so more oxygen is needed and more carbon dioxide must be removed.' }] },
      { id: 'vc', model: 'A normal breath uses only a small part (about one-seventh) of the vital capacity, so the lungs have a large reserve. When more oxygen is needed, for example during exercise, breaths can become much deeper.', q: 'Your vital capacity is several times larger than your tidal volume. Explain what this shows about normal breathing.', marks: 2, lines: 3, points: [
        { re: [/(only|small) (part|fraction|amount)|not (all|full)|much (less|smaller)|reserve|spare|extra (air|volume)|could breathe (in|out) more/], marks: 1, ok: 'A normal breath uses only a small part of the lungs\' capacity.', miss: 'Say what fraction of the lungs\' capacity a normal breath uses.' },
        { re: [/exercise|deeper|when needed|increase|more (air|oxygen)/], marks: 1, ok: 'The reserve lets breathing get deeper in exercise.', miss: 'Say when the extra capacity is used: in exercise, breaths can get much deeper.' }] }
    ],
    evaluate: [
      { id: 'prec', model: 'Use the 1000 cm³ measuring cylinder for tidal volume: its divisions are 10 cm³, so it can be read to about ± 5 cm³, much more precisely than the bottle (± 50 cm³). Use the 5000 cm³ bottle for vital capacity: about 3000 cm³ of air will not fit in the 1000 cm³ cylinder.', q: 'Which container is better for measuring tidal volume, and which for vital capacity? Explain your choice for each.', marks: 3, lines: 4, points: [
        { re: [/cylinder.*(tidal|normal)|(tidal|normal).*cylinder/], marks: 1, ok: 'The measuring cylinder for tidal volume.', miss: 'Say which container suits a normal breath.' },
        { re: [/(more )?precise|smaller divisions|10 ?cm|finer|resolution|5 ?cm³|more accurate reading/], marks: 1, ok: 'Its smaller divisions make the reading more precise.', miss: 'Explain using the size of the divisions (10 cm³ against 100 cm³).' },
        { re: [/bottle.*(vital|deepest|vc)|(vital|deepest|vc).*bottle|(too small|not big enough|overflow|only 1000|holds? only|not fit)/], marks: 1, ok: 'The bottle for vital capacity: it would not fit in the cylinder.', miss: 'Say why the vital capacity needs the 5000 cm³ bottle.' }] },
      { id: 'sys', model: 'Exhaled air is at 37 °C and saturated with water vapour. In the container it cools to room temperature, so the gas contracts and some water vapour condenses; the volume read is about 9 % smaller than the volume that left the lungs.', q: 'The volume read is a little smaller than the volume of air that left the lungs. Explain why.', marks: 2, lines: 3, points: [
        { re: [/cool|temperature|37|body temp|room temp|cold/], marks: 1, ok: 'The breath cools from 37 °C to room temperature.', miss: 'Think about the temperature of the air in the lungs and in the container.' },
        { re: [/contract|shrink|smaller volume|volume (decreas|falls)|condens|water vapour/], marks: 1, ok: 'So the gas contracts (and water vapour condenses).', miss: 'Say what cooling does to the volume of a gas.' }],
        wrong: [{ re: /dissolv.*oxygen/, msg: 'Oxygen hardly dissolves in the water in the time taken; the main cause is cooling.' }] },
      { id: 'rand', model: 'Reasons: it is hard to breathe "normally" while concentrating on it, so some breaths are deeper; air can leak around the lips or through the nose; breath size varies naturally; the scale may be read at an angle. Improvement: use a nose clip and a good seal, breathe out 5 normal breaths into the container and divide by 5, take more repeats and use the mean, or use a spirometer.', q: 'Suggest two reasons why your repeat readings of a "normal" breath were different, and one improvement to the method.', marks: 3, lines: 4, points: [
        { re: [/(think|aware|conscious|concentrat|nervous|not (a )?normal|deeper than normal|hard to breathe normally)/, /leak|lips|nose|seal|escape/], marks: 1, ok: 'First valid reason.', miss: 'For example: it is hard to breathe "normally" when you are concentrating on it.' },
        { re: [/leak|lips|nose|seal|escape|bubble/, /(read|meniscus|eye level|parallax|scale)/, /vary|varies|natural|different each|each breath/], marks: 1, ok: 'Second valid reason.', miss: 'For example: air leaks round the lips or through the nose, or the scale is read at an angle.' },
        { re: [/nose clip|seal|more repeats|(5|five|more) (repeats|trials|times)|mean|average|several breaths|(10|ten) breaths|divide|eye level|spirometer|sensor|practi[cs]e|distract/], marks: 1, ok: 'A valid improvement.', miss: 'For example: use a nose clip, collect 5 normal breaths and divide by 5, take more repeats, or use a spirometer.' }] },
      { id: 'res', model: 'Even after the deepest breath out, about 1–1.5 dm³ of air (the residual volume) stays in the lungs and never reaches the container, so the total lung capacity cannot be measured this way.', q: 'Explain why this apparatus can never measure the total volume of the lungs.', marks: 1, lines: 2, points: [
        { re: [/residual|always (stays|remains)|cannot (breathe|be breathed) (all|everything) out|air (stays|remains|left)|never (empty|leaves)/], marks: 1, ok: 'The residual volume always stays in the lungs.', miss: 'Think about the air left in the lungs after the deepest breath out.' }] }
    ],
    model: '<ul><li>True volumes leaving the lungs (at body temperature): Student A tidal volume 420 cm³ at rest and 1050 cm³ after running, vital capacity 3100 cm³; Student B 480, 1250 and 3700 cm³. These are typical values for healthy 14-year-olds.</li>' +
      '<li>A "normal" breath taken on purpose is on average 8 % deeper than an unnoticed one, and varies by about ± 9 % from breath to breath. A vital-capacity breath varies by about ± 3 %. In 1 trial in 5, about 7 % of the air leaks round the lips.</li>' +
      '<li>The air cools from 37 °C to 20 °C and water vapour condenses, so the collected volume is 0.91 of the volume breathed out (from the gas laws with water vapour pressures of 6.3 kPa at 37 °C and 2.3 kPa at 20 °C).</li>' +
      '<li>Readings are taken to half a division: 5 cm³ on the 1000 cm³ cylinder and 50 cm³ on the 5000 cm³ bottle. A breath larger than the container cannot be measured: the extra air bubbles out of the bottom.</li></ul>',
    setup: setup
  };

  function setup(api) {
    var fx = api.fx, raf = null, playing = false, t0 = 0, W = 680, H = 360, st = { filled: false, v: 0, target: 0, done: false, over: false };
    var reps = {};
    api.stage.innerHTML = '<svg id="tv-sv" viewBox="0 0 680 360" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="An upturned graduated container full of water in a trough, with a rubber tube for breathing out into it, and a magnified view of the scale"></svg>' +
      '<p class="small" id="tv-cap" style="margin:6px 0;font-weight:700" aria-live="polite"></p><p class="small muted" style="margin:0">Lab by BioScienceVista · Diagram drawn for BSV Science</p>';
    var sv = api.stage.querySelector('#tv-sv'), cap = api.stage.querySelector('#tv-cap');
    // container geometry: the inside runs from y = TOP (closed end, 0 cm³) down to y = BOT (open end, full capacity)
    var CX = 250, TOP = 40, BOT = 290;
    function geom() { var con = api.vals().con; return { con: con, cap: CAP[con], w: con === 'cyl' ? 56 : 120, py: (BOT - TOP) / CAP[con] }; }
    function draw(bub) {
      var g = geom(), v = Math.min(st.v, g.cap), lvl = TOP + v * g.py, h = '';
      h += '<defs><linearGradient id="tv-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bae6fd"/><stop offset="1" stop-color="#38bdf8"/></linearGradient><linearGradient id="tv-g" x1="0" x2="1"><stop offset="0" stop-color="#e0f2fe" stop-opacity=".9"/><stop offset=".2" stop-color="#fff" stop-opacity=".9"/><stop offset=".6" stop-color="#f0f9ff" stop-opacity=".3"/><stop offset="1" stop-color="#bae6fd" stop-opacity=".8"/></linearGradient></defs>';
      // trough with water
      h += '<rect x="120" y="262" width="260" height="78" rx="6" fill="url(#tv-w)" opacity=".85"/><path d="M116,250 L116,344 L384,344 L384,250" fill="none" stroke="#64748b" stroke-width="4"/><line x1="118" y1="262" x2="382" y2="262" stroke="#0284c7" stroke-width="2"/>';
      h += '<text x="250" y="358" text-anchor="middle" font-size="11" fill="#334155">trough of water</text>';
      // the container
      var x0 = CX - g.w / 2;
      if (st.filled) h += '<rect x="' + x0 + '" y="' + lvl + '" width="' + g.w + '" height="' + (BOT - lvl) + '" fill="url(#tv-w)" opacity=".9"/>' + (v > 0 ? '<rect x="' + x0 + '" y="' + TOP + '" width="' + g.w + '" height="' + (lvl - TOP) + '" fill="#f8fafc" opacity=".6"/>' : '') +
        '<path d="M' + x0 + ',' + (lvl - 3) + ' Q' + CX + ',' + (lvl + 4) + ' ' + (x0 + g.w) + ',' + (lvl - 3) + '" stroke="#0369a1" stroke-width="2" fill="none"/>';
      h += '<rect x="' + x0 + '" y="' + (TOP - 6) + '" width="' + g.w + '" height="' + (BOT - TOP + 26) + '" rx="' + (g.con === 'cyl' ? 4 : 12) + '" fill="url(#tv-g)" stroke="#475569" stroke-width="2.5"/>';
      // scale on the container: numbers increase downwards
      var big = g.con === 'cyl' ? 100 : 500, small = DIV[g.con];
      for (var s = 0; s <= g.cap; s += small) { var y = TOP + s * g.py, maj = s % big === 0; if (g.con === 'bot' || s % 50 === 0 || true) h += '<line x1="' + (x0 + g.w) + '" y1="' + y + '" x2="' + (x0 + g.w - (maj ? 14 : 6)) + '" y2="' + y + '" stroke="#1e293b" stroke-width="' + (maj ? 1.4 : .7) + '"/>'; if (maj) h += '<text x="' + (x0 + g.w + 4) + '" y="' + (y + 3) + '" font-size="9" fill="#1e293b">' + s + '</text>'; }
      h += '<text x="' + (x0 + g.w + 4) + '" y="' + (TOP - 12) + '" font-size="10" fill="#1e293b">cm³</text>';
      // clamp
      h += '<rect x="' + (x0 - 40) + '" y="120" width="40" height="10" fill="#94a3b8"/><rect x="' + (x0 - 46) + '" y="20" width="8" height="300" fill="#64748b"/><text x="' + (x0 - 42) + '" y="14" font-size="10" text-anchor="middle" fill="#334155">clamp stand</text>';
      // rubber tube from the mouthpiece into the container
      var tipY = st.filled ? Math.max(TOP + 40, Math.min(lvl + 30, BOT - 30)) : BOT - 30;
      h += '<path d="M40,190 C70,190 80,330 160,330 L' + (CX - 10) + ',330 L' + (CX - 10) + ',' + tipY + '" stroke="#b45309" stroke-width="7" fill="none" stroke-linejoin="round"/>';
      h += '<rect x="20" y="182" width="24" height="16" rx="4" fill="#e2e8f0" stroke="#475569"/><text x="32" y="174" font-size="11" text-anchor="middle" fill="#334155">mouthpiece</text><text x="150" y="322" font-size="10" fill="#334155">rubber tube</text>';
      h += '<text x="32" y="216" font-size="10" text-anchor="middle" fill="#334155">nose clip on</text>';
      // bubbles while breathing out
      (bub || []).forEach(function (b) { h += '<circle cx="' + (CX - 10 + b[0]) + '" cy="' + b[1] + '" r="' + b[2] + '" fill="#fff" stroke="#0284c7" stroke-width="1" opacity=".9"/>'; });
      if (st.over) h += '<text x="' + CX + '" y="' + (BOT + 0) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">full: air bubbling out!</text>';
      if (!st.filled) h += '<text x="' + CX + '" y="160" text-anchor="middle" font-size="12" fill="#475569">Press ▶ Fill and turn over</text>';
      // magnified view of the scale around the meniscus
      var mx = 470, my = 40, mw = 190, mh = 250, span = g.con === 'cyl' ? 60 : 600, c0 = Math.max(0, Math.min(g.cap - span, v - span / 2)), mpy = mh / span;
      h += '<rect x="' + mx + '" y="' + my + '" width="' + mw + '" height="' + mh + '" rx="10" fill="#fff" stroke="#94a3b8"/><text x="' + (mx + mw / 2) + '" y="' + (my - 10) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Magnified scale (read at eye level)</text>';
      h += '<clipPath id="tv-c"><rect x="' + mx + '" y="' + my + '" width="' + mw + '" height="' + mh + '" rx="10"/></clipPath><g clip-path="url(#tv-c)">';
      if (st.filled) { var ly = my + (v - c0) * mpy; h += '<rect x="' + mx + '" y="' + ly + '" width="' + (mw - 70) + '" height="' + (my + mh - ly) + '" fill="url(#tv-w)"/><path d="M' + mx + ',' + (ly - 8) + ' Q' + (mx + (mw - 70) / 2) + ',' + (ly + 6) + ' ' + (mx + mw - 70) + ',' + (ly - 8) + '" stroke="#0369a1" stroke-width="2.5" fill="none"/>';
        if (st.done) h += '<line x1="' + mx + '" y1="' + (ly + 0.5) + '" x2="' + (mx + mw) + '" y2="' + (ly + 0.5) + '" stroke="#dc2626" stroke-dasharray="4 3"/><text x="' + (mx + 6) + '" y="' + (ly + 16) + '" font-size="10" fill="#dc2626">bottom of meniscus</text>'; }
      for (var s2 = Math.ceil(c0 / small) * small; s2 <= c0 + span; s2 += small) { var y2 = my + (s2 - c0) * mpy, mj = s2 % (g.con === 'cyl' ? 50 : 500) === 0, md = g.con === 'cyl' ? s2 % 10 === 0 : true;
        h += '<line x1="' + (mx + mw - 70) + '" y1="' + y2 + '" x2="' + (mx + mw - 70 - (mj ? 34 : 18)) + '" y2="' + y2 + '" stroke="#0f172a" stroke-width="' + (mj ? 2 : 1) + '"/>' + (mj || (g.con === 'cyl' ? s2 % 20 === 0 : s2 % 100 === 0) ? '<text x="' + (mx + mw - 64) + '" y="' + (y2 + 4) + '" font-size="' + (mj ? 13 : 10) + '" font-weight="' + (mj ? 700 : 400) + '" fill="#0f172a">' + s2 + '</text>' : ''); }
      h += '</g><text x="' + (mx + mw / 2) + '" y="' + (my + mh + 16) + '" text-anchor="middle" font-size="10" fill="#475569">one small division = ' + small + ' cm³</text>';
      sv.innerHTML = h;
    }
    function readings() {
      var g = geom(), v = st.done ? reading(Math.min(st.v, g.cap), g.con) : null;
      api.readings([['Container', g.con === 'cyl' ? '1000 cm³ cylinder' : '5000 cm³ bottle'], ['Smallest division', DIV[g.con] + ' cm³'], ['Volume of air collected', st.over ? 'too big to measure' : v != null ? v + ' cm³' : '—'], ['In dm³', st.over ? '—' : v != null ? fx(v / 1000, 2) + ' dm³' : '—']]);
    }
    var bubbles = [];
    function frame() {
      var el = (performance.now() - t0) / 1000, dur = api.vals().br === 'vc' ? 4.5 : 2.2, f = Math.min(1, el / dur), g = geom();
      st.v = st.target * (f < 1 ? (1 - Math.pow(1 - f, 2)) : 1); st.over = st.v > g.cap;
      if (f < 1 && Math.random() < 0.7) bubbles.push([(Math.random() - .5) * 10, Math.max(TOP + 50, Math.min(BOT - 30, TOP + Math.min(st.v, g.cap) * g.py + 40)), 2 + Math.random() * 4]);
      var lvl = TOP + Math.min(st.v, g.cap) * g.py; bubbles = bubbles.map(function (b) { return [b[0] + (Math.random() - .5), b[1] - 6, b[2]]; }).filter(function (b) { return b[1] > lvl + 2 || (st.over && b[1] > TOP); });
      if (st.over) bubbles.push([(Math.random() - .5) * 60, BOT + 10, 3]);
      draw(bubbles);
      if (f >= 1 && !bubbles.filter(function (b) { return b[1] < BOT; }).length || el > dur + 1.5) {
        playing = false; st.done = true; bubbles = []; draw([]); readings(); api.label('blow', '💨 Breathe out');
        if (st.over) { api.status('The container is full and air bubbled out of the bottom, so this breath cannot be measured. Use the 5000 cubic centimetre bottle.'); cap.textContent = 'Too big for this container.'; }
        else { var r = reading(st.v, g.con); api.enable('rec', true); cap.textContent = 'Read the scale at the bottom of the meniscus: about ' + r + ' cm³.'; api.status('The water level has stopped. Read the volume at the bottom of the meniscus, then press Record.'); }
        return;
      }
      raf = requestAnimationFrame(frame);
    }
    function fill() { if (playing) return; st = { filled: true, v: 0, target: 0, done: false, over: false }; api.enable('rec', false); api.enable('blow', true); draw([]); readings(); cap.textContent = 'The container is full of water and upside down in the trough. The scale reads 0 cm³ at the top.'; api.status('Ready. The volunteer breathes in through the mouth, puts the mouthpiece in, then breathes out.'); }
    api.actions([
      { id: 'fill', label: '▶ Fill and turn over', main: true, fn: fill },
      { id: 'blow', label: '💨 Breathe out', fn: function () {
        if (playing) return; if (!st.filled || st.done) fill();
        var v = api.vals(); st.target = breath(v); playing = true; t0 = performance.now(); bubbles = []; api.enable('rec', false); api.label('blow', '⏳ Breathing out…');
        api.status(v.br === 'vc' ? 'Deepest breath in, then breathe out as far as possible into the tube.' : 'One normal breath out into the tube. Watch the water level fall as air collects at the top.');
        cap.textContent = ''; frame();
      } },
      { id: 'rec', label: '➕ Record', fn: function () {
        if (!st.done || st.over) return api.status('Breathe out into the container first.');
        var v = api.vals(), g = geom(), r = reading(st.v, g.con), key = [v.who, v.act, v.br, v.con].join('|'); reps[key] = (reps[key] || 0) + 1;
        var prior = api.trials().filter(function (t) { return t.who === NAME[v.who] && t.act === (v.act === 'rest' ? 'At rest' : 'After exercise') && t.br === (v.br === 'tv' ? 'Normal breath' : 'Vital capacity') && t.con === (v.con === 'cyl' ? 'Cylinder' : 'Bottle'); }).length;
        api.record({ who: NAME[v.who], act: v.act === 'rest' ? 'At rest' : 'After exercise', br: v.br === 'tv' ? 'Normal breath' : 'Vital capacity', con: v.con === 'cyl' ? 'Cylinder' : 'Bottle', rep: prior + 1, vcm: r, vdm: +(r / 1000).toFixed(3) });
        st = { filled: false, v: 0, target: 0, done: false, over: false }; api.enable('rec', false); draw([]); readings(); cap.textContent = 'Recorded. Fill the container again for the next trial.';
      } }
    ]);
    api.enable('rec', false);
    api.onChange = function () { if (playing) { playing = false; cancelAnimationFrame(raf); api.label('blow', '💨 Breathe out'); } st = { filled: false, v: 0, target: 0, done: false, over: false }; api.enable('rec', false); draw([]); readings(); cap.textContent = ''; };
    draw([]); readings();
    api.status('Press ▶ Fill and turn over to set up the respirometer.');
    window.BV_TV = { breath: breath, reading: reading };
  }
})();
