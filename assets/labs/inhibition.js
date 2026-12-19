/* Inhibition-zone laboratory: antiseptics and antibiotics on bacterial growth (required practical: microorganisms) · BioScienceVista · by BioScienceVista (17 Dec 2026)
   Illustrative model: the zone sizes are teaching values, not measurements of real products. */
(function () {
  var LABS = window.LABS = window.LABS || {};
  // name, zone factor for E. coli, zone factor for Micrococcus, kind
  var AGENT = {
    abp: ['Antibiotic P (penicillin-type)', 5, 11, 'antibiotic'],
    abs: ['Antibiotic S (broad-spectrum)', 9, 10, 'antibiotic'],
    asx: ['Antiseptic X (mouthwash)', 6, 7, 'antiseptic'],
    dis: ['Disinfectant D (cleaning product)', 10, 11, 'disinfectant'],
    wat: ['Sterile water (control)', 0, 0, 'control']
  };
  var BACT = { ec: ['E. coli (harmless lab strain)', 1], mc: ['Micrococcus luteus (harmless lab strain)', 2] };
  var POS = [[-50, -50], [50, -50], [-50, 50], [50, 50]];   // disc positions, px from the centre of the dish
  var PXMM = 2.67;                                          // pixels per millimetre on the dish drawing (90 mm dish)
  LABS.inhibition = {
    id: 'inhibition', title: 'Inhibition-zone laboratory: antiseptics and antibiotics on bacterial growth',
    tags: ['Biology', 'Microbiology', 'Required practical', 'GCSE', 'IGCSE', 'MYP 4–5'],
    background: '<p>Bacteria can be grown on <b>agar jelly</b> in a Petri dish. When many bacteria are spread over the agar they form a cloudy <b>lawn</b>. A paper disc soaked in an <b>antibiotic</b>, <b>antiseptic</b> or <b>disinfectant</b> releases the chemical into the agar. If the chemical stops the bacteria growing or kills them, a <b>clear zone</b> (an inhibition zone) appears around the disc. The stronger the effect, the larger the zone.</p>' +
      '<p>To keep the investigation safe, microbiologists use <b>aseptic technique</b>: sterile agar and equipment, a flame near the work, a lid that is lifted only briefly, and a lid taped with <b>two short pieces of tape</b> so air can still enter. Schools incubate plates at <b>25 °C or below</b>, because <b>human pathogens grow best at 37 °C</b>. Only harmless strains are used.</p>' +
      '<p>The <b>area</b> of a zone shows the effect better than the diameter. Area = π × r², where r is the radius (half the diameter). The values here are illustrative teaching values.</p>',
    objectives: ['Describe how to prepare and incubate an agar plate using aseptic technique.', 'Measure the diameter of an inhibition zone and calculate its area (π r²).', 'Compare how different antiseptics and antibiotics affect bacterial growth.', 'Explain the safety and control measures in the practical.'],
    rq: 'How does the type and concentration of an antiseptic or antibiotic affect the size of the inhibition zone around a disc?',
    hypPrompt: 'Predict how the concentration of an antibiotic will affect the size of the clear zone. Explain why.',
    hypothesis: { marks: 2, points: [
      { re: [/(higher|greater|more|increas|stronger)[^.]{0,60}(larger|bigger|greater|wider|increas)[^.]{0,30}(zone|area|clear)|(larger|bigger|wider)[^.]{0,20}(zone|area)[^.]{0,60}(higher|greater|more|stronger)/], marks: 1, ok: 'Higher concentration gives a larger zone.', miss: 'Predict that a higher concentration gives a larger clear zone.' },
      { re: [/kill|stop[^.]{0,20}grow|inhibit|prevent[^.]{0,20}grow|diffus|spread/], marks: 1, ok: 'Explained: the chemical diffuses into the agar and kills or stops the bacteria growing.', miss: 'Explain: the chemical diffuses into the agar and kills the bacteria or stops them growing.' }] },
    variables: { iv: 'type or concentration of the antimicrobial on the disc', dv: 'diameter (and area) of the clear zone after 48 hours', cv: ['same bacteria and the same volume of culture spread on each plate', 'same type and size of paper disc and same volume of liquid on it', 'same agar, same incubation time (48 hours) and same temperature (25 °C)', 'same aseptic technique for every plate'] },
    apparatus: ['Sterile nutrient agar plates', 'Broth culture of a harmless bacterium (lab strain)', 'Sterile spreader or cotton swab', 'Sterile paper discs soaked in test solutions', 'Sterile forceps', 'Bunsen burner or heat source', 'Sticky tape, marker pen and a ruler (mm)', 'Incubator at 25 °C'],
    safety: ['Use only harmless strains supplied by your teacher; never grow bacteria from the environment.', 'Incubate at 25 °C or below. Do not incubate at 37 °C in school.', 'Tape the lid with two short pieces of tape. Never seal it fully, and never open the plate after incubation.', 'Wash hands, disinfect the bench, and let the teacher sterilise the plates (autoclave) before disposal.', 'Disinfectants can burn skin: they are only for surfaces and never for use on people.'],
    method: ['Choose the <b>bacterium</b>, the <b>technique</b> and the <b>incubation temperature</b> for the plate.', 'Choose an <b>agent</b> and a <b>concentration</b>, then press <b>Add disc</b>. A plate holds up to four discs.', 'Press <b>Incubate for 48 hours</b>.', 'Press <b>Measure and record</b>. The diameter of each clear zone is measured across the dish, including the disc.', 'Use a new plate to change the bacterium, the technique or the temperature. Repeat for other discs and compare.'],
    controls: [
      { id: 'bact', label: 'Bacterium on the plate', type: 'select', value: 'ec', options: Object.keys(BACT).map(function (k) { return [k, BACT[k][0]]; }) },
      { id: 'tech', label: 'Technique', type: 'select', value: 'good', options: [['good', 'Aseptic technique, lid taped with two short pieces'], ['open', 'Lid left open for a long time'], ['sealed', 'Lid sealed all the way round with tape']] },
      { id: 'T', label: 'Incubation temperature', type: 'select', value: '25', options: [['4', '4 °C (fridge)'], ['25', '25 °C (school maximum)'], ['30', '30 °C'], ['37', '37 °C (body temperature)']] },
      { id: 'agent', label: 'Agent on the next disc', type: 'select', value: 'abp', options: Object.keys(AGENT).map(function (k) { return [k, AGENT[k][0]]; }) },
      { id: 'conc', label: 'Concentration of the next disc', type: 'select', value: '100', options: [['25', '25 %'], ['50', '50 %'], ['75', '75 %'], ['100', '100 %']] }
    ],
    columns: [{ key: 'agent', label: 'Agent', num: false, group: true }, { key: 'conc', label: 'Concentration', unit: '%', dp: 0 }, { key: 'd', label: 'Zone diameter', unit: 'mm', dp: 0 }, { key: 'r', label: 'Zone radius', unit: 'mm', dp: 1 }, { key: 'area', label: 'Zone area', unit: 'mm²', dp: 0 }],
    graph: { x: 'conc', y: 'area', group: 'agent' },
    hints: ['Radius = diameter ÷ 2. Area = π × radius² (use π = 3.14).', 'The disc itself is about 6 mm across. A disc with no clear zone measures about 6 mm.', 'Compare discs on the same plate: the bacteria, time and temperature are then the same for all of them.', 'Sterile water is the control: it shows that the paper disc alone does not stop the bacteria growing.', 'Repeat each disc on more than one plate and calculate a mean.'],
    analyse: [
      { id: 'trend', q: 'Describe how the size of the clear zone changes as the concentration of an antibiotic increases. Quote values from your table.', marks: 3, lines: 4, points: [
        { re: [/(increas|larger|bigger|greater|wider|rise|grow)/], marks: 1, ok: 'The zone gets larger as the concentration increases.', miss: 'State that the zone gets larger as concentration increases.' },
        { re: [/\d/], marks: 1, ok: 'Values quoted.', miss: 'Quote at least two values from your table.' },
        { re: [/mm|area|diameter|radius/], marks: 1, ok: 'Units or measurement named.', miss: 'Give the units (mm or mm²).' }] },
      { id: 'area', q: 'A zone has a diameter of 20 mm. Calculate the area of the clear zone. Show your working.', marks: 3, lines: 3, points: [
        { re: [/10/], marks: 1, ok: 'Radius = 10 mm.', miss: 'Radius = 20 ÷ 2 = 10 mm.' },
        { re: [/3\.14|π|pi/], marks: 1, ok: 'Uses π r².', miss: 'Use area = π × r².' },
        { re: [/314|3\.1\d{2}|\b31[0-9]\b/], marks: 1, ok: 'About 314 mm².', miss: 'Area = 3.14 × 10 × 10 = 314 mm².' }] },
      { id: 'why', q: 'Explain why a clear zone forms around a disc soaked in antibiotic.', marks: 3, lines: 4, points: [
        { re: [/diffus|spread|soak|move out|seep/], marks: 1, ok: 'The antibiotic diffuses into the agar.', miss: 'The antibiotic diffuses out of the disc into the agar.' },
        { re: [/kill|stop|inhibit|prevent|destroy/], marks: 1, ok: 'It kills the bacteria or stops them growing.', miss: 'It kills the bacteria or stops them growing.' },
        { re: [/clear|no (bacteria|growth|lawn)|empty|absence/], marks: 1, ok: 'So no lawn grows near the disc and the agar stays clear.', miss: 'So no bacteria grow near the disc and the agar stays clear.' }] },
      { id: 'compare', q: 'Compare the antiseptic with the antibiotic on the same bacterium. Which gave the larger zone at 100 %, and what does this suggest about its effect?', marks: 2, lines: 3, points: [
        { re: [/larger|bigger|greater|smaller|less|more/], marks: 1, ok: 'Comparison made.', miss: 'State which gave the larger zone, using your values.' },
        { re: [/more effective|stronger|kills more|better|less effective|weaker|inhibit/], marks: 1, ok: 'Linked a larger zone to a stronger effect on the bacteria.', miss: 'A larger zone shows the agent was more effective at stopping the bacteria.' }] }
    ],
    evaluate: [
      { id: 'temp', q: 'Why are school plates incubated at 25 °C or below and not at 37 °C?', marks: 2, lines: 3, points: [
        { re: [/pathogen|harmful|disease|dangerous|human/], marks: 1, ok: 'Human pathogens grow best near 37 °C.', miss: 'Human pathogens grow best at about 37 °C.' },
        { re: [/safe|avoid|reduce|risk|harmless|less likely|not grow/], marks: 1, ok: 'A lower temperature reduces the risk of growing harmful bacteria.', miss: 'A lower temperature reduces the risk of growing harmful bacteria.' }] },
      { id: 'tape', q: 'Why should the lid be taped with two short pieces of tape and not sealed all the way round?', marks: 2, lines: 3, points: [
        { re: [/oxygen|air/], marks: 1, ok: 'Oxygen can get in.', miss: 'Oxygen (air) must be able to enter the dish.' },
        { re: [/anaerob|pathogen|harmful|dangerous/], marks: 1, ok: 'Without oxygen, harmful anaerobic bacteria could grow.', miss: 'Without oxygen, harmful anaerobic bacteria could grow.' }] },
      { id: 'repeat', q: 'Suggest two ways to make your results more reliable.', marks: 2, lines: 3, points: [
        { re: [/repeat|more than one|several|replicate|again/], marks: 1, ok: 'Repeat and calculate a mean.', miss: 'Repeat the investigation and calculate a mean.' },
        { re: [/measure|two (directions|diameters)|average|mean|same (size|volume)|control/], marks: 1, ok: 'Measure each zone more carefully or control a variable.', miss: 'Measure each zone in two directions, or keep disc size and culture volume the same.' }] }
    ],
    model: '<ul><li>Each disc releases its chemical into the agar. Zone diameter = 6 mm (the disc) + factor × ln(1 + concentration ÷ 20) × a temperature adjustment. The factors differ between the agent and the bacterium, so some agents work better on one bacterium.</li><li>Sterile water gives no clear zone: it is the control.</li><li>At 4 °C the bacteria do not grow, so no lawn forms and no zones can be seen. At 37 °C the lawn grows faster and zones are a little smaller.</li><li>Poor technique lets mould and other microbes land on the plate; sealing the lid fully is unsafe, so the plate is rejected.</li><li>Each measurement has a random error of about ±1 mm. These are teaching values, not measurements of real products.</li></ul>',
    setup: setup
  };
  function setup(api) {
    var discs = [], done = false, base = null;   // discs on this plate: [agent, conc, true diameter]
    var tag = function (v) { return v.bact + '|' + v.tech + '|' + v.T; };
    api.stage.innerHTML = '<svg viewBox="0 0 420 290" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="A Petri dish with paper discs on a bacterial lawn" id="in-sv"></svg>';
    var sv = api.stage.querySelector('#in-sv');
    function grows(v) { return +v.T >= 15; }
    function tf(v) { var T = +v.T; return T >= 37 ? 0.9 : T >= 30 ? 0.97 : 1; }
    function zone(v, ag, conc) {
      var A = AGENT[ag], f = BACT[v.bact][1] === 1 ? A[1] : A[2];
      if (!f) return 6;
      return Math.round((6 + f * Math.log(1 + conc / 20) * tf(v)) * 10) / 10;
    }
    function draw() {
      var v = api.vals(), cx = 210, cy = 150, h = '<ellipse cx="' + cx + '" cy="' + (cy + 8) + '" rx="132" ry="124" fill="#0f172a" opacity=".10"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="128" fill="#e0f2fe" stroke="#64748b" stroke-width="3"/><circle cx="' + cx + '" cy="' + cy + '" r="120" fill="#fde68a" stroke="#d6b45b" stroke-width="2"/>';
      if (done && grows(v)) h += '<circle cx="' + cx + '" cy="' + cy + '" r="118" fill="#f5f0dc" opacity=".92"/>';
      discs.forEach(function (d, i) {
        var x = cx + POS[i][0], y = cy + POS[i][1];
        if (done && grows(v)) h += '<circle cx="' + x + '" cy="' + y + '" r="' + (d[2] / 2 * PXMM).toFixed(1) + '" fill="#fde68a" stroke="#d6b45b" stroke-width="1.5" stroke-dasharray="3 2"/>';
        h += '<circle cx="' + x + '" cy="' + y + '" r="' + (3 * PXMM).toFixed(1) + '" fill="#fff" stroke="#94a3b8" stroke-width="1.5"/><text x="' + x + '" y="' + (y + 3) + '" font-size="9" font-weight="700" text-anchor="middle" fill="#334155">' + (i + 1) + '</text>';
      });
      if (done && v.tech === 'open') h += '<g fill="#6b7a4a" opacity=".85"><circle cx="165" cy="215" r="9"/><circle cx="262" cy="118" r="6"/><circle cx="196" cy="95" r="5"/><circle cx="238" cy="230" r="7"/></g>';
      h += '<text x="14" y="22" font-size="13" font-weight="700" fill="#111827">' + BACT[v.bact][0].split(' (')[0] + ' · ' + v.T + ' °C · ' + (done ? '48 h' : 'before incubation') + '</text>';
      h += '<text x="14" y="278" font-size="11" fill="#475569">' + discs.length + ' of 4 discs on the plate' + (discs.length ? ': ' + discs.map(function (d, i) { return (i + 1) + ' ' + AGENT[d[0]][0].split(' (')[0] + ' ' + d[1] + '%'; }).join(' · ') : '') + '</text>';
      sv.innerHTML = h;
      api.readings([['Discs on plate', discs.length + ' / 4'], ['Incubated', done ? 'yes, 48 h' : 'no']]);
    }
    function resetPlate() { discs = []; done = false; draw(); }
    api.actions([
      { id: 'add', label: '➕ Add disc', main: true, fn: function () {
          if (done) { api.status('The plate has been incubated. Press New plate to start again.'); return; }
          if (discs.length >= 4) { api.status('The plate is full. Incubate it.'); return; }
          var v = api.vals(); discs.push([v.agent, +v.conc, zone(v, v.agent, +v.conc)]); base = tag(v); draw(); api.status('Disc ' + discs.length + ' added: ' + AGENT[v.agent][0] + ', ' + v.conc + ' %.'); } },
      { id: 'inc', label: '🧫 Incubate for 48 hours', fn: function () {
          var v = api.vals();
          if (!discs.length) { api.status('Add at least one disc first.'); return; }
          if (v.tech === 'sealed') { api.status('Rejected: a fully sealed plate may grow harmful anaerobic bacteria. Tape with two short pieces and try again.'); return; }
          if (+v.T >= 37) api.status('Warning: schools must not incubate at 37 °C. The result is shown for teaching only.');
          done = true; draw();
          if (!grows(v)) api.status('At ' + v.T + ' °C the bacteria hardly grow, so there is no lawn and no zones can be seen.');
          else if (v.tech === 'open') api.status('48 h: mould spots have grown on the plate. Contamination makes the results unreliable.');
          else if (+v.T < 37) api.status('48 h: the lawn has grown. Look for clear zones around the discs.'); } },
      { id: 'rec', label: '📏 Measure and record', fn: function () {
          var v = api.vals();
          if (!done) { api.status('Incubate the plate first.'); return; }
          if (!grows(v)) { api.status('There is no lawn to measure at this temperature.'); return; }
          discs.forEach(function (d) {
            var m = Math.max(6, Math.round(d[2] + (Math.random() * 2 - 1))), r = m / 2;
            api.record({ agent: AGENT[d[0]][0].split(' (')[0] + ' (' + BACT[v.bact][0].split(' (')[0] + ')', conc: d[1], d: m, r: Math.round(r * 10) / 10, area: Math.round(Math.PI * r * r) });
          });
          api.status('Recorded ' + discs.length + ' disc' + (discs.length > 1 ? 's' : '') + '. Use the table to compare the areas.'); } },
      { id: 'new', label: '🔄 New plate', fn: function () { resetPlate(); api.status('A new plate is ready.'); } }
    ]);
    api.onChange = function () { var v = api.vals(); if (base && tag(v) !== base && discs.length) { discs = []; done = false; base = null; api.status('The plate settings changed, so a new plate was prepared.'); } draw(); };
    api.onShow = draw; api.status('Choose the plate settings, then add discs.'); draw();
  }
})();
