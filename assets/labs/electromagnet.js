/* Electromagnet laboratory: turns, current, core and magnetic field strength · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  var CORE = { air: ['No core (air)', 1], iron: ['Soft iron nail', 60], steel: ['Steel nail', 40], al: ['Aluminium rod', 1], copper: ['Copper rod', 1] };
  LABS.electromagnet = {
    id: 'electromagnet', title: 'Electromagnet laboratory: turns, current and the core',
    tags: ['Physics', 'Electromagnetism', 'MYP 3–5', 'IGCSE', 'IB DP', 'Kenya CBE'],
    background: '<p>A current in a wire makes a <b>magnetic field</b> around it. Coiling the wire into a <b>solenoid</b> concentrates the field inside the coil, so the coil behaves like a bar magnet with north and south poles (find them with the right-hand grip rule).</p>' +
      '<p>The field gets stronger with <b>more turns</b> and a <b>larger current</b>. A core of a <b>magnetic material</b> such as iron makes it much stronger. Soft iron loses its magnetism when the current is switched off, so the electromagnet can be turned on and off; steel keeps some magnetism and becomes a permanent magnet.</p>' +
      '<p>Electromagnets are used in relays, electric bells, loudspeakers, MRI scanners and scrap-yard cranes. The field strength inside a long solenoid is B = μ₀ n I (n = turns per metre).</p>',
    objectives: ['Measure the strength of an electromagnet by the number of paper clips it holds and with a field sensor.', 'Investigate how the number of turns and the current affect its strength.', 'Compare cores of soft iron, steel, aluminium, copper and air.', 'Explain why soft iron is used for electromagnets that switch on and off.'],
    rq: 'How do the number of turns and the current affect the strength of an electromagnet?',
    hypPrompt: 'Predict the effect of doubling the number of turns. Which core will make the strongest magnet, and which will keep its magnetism when switched off?',
    hypothesis: { marks: 3, points: [
      { re: [/doubl|twice|stronger|more (clips|paper)|increase/], marks: 1, ok: 'More turns, stronger.', miss: 'Predict the effect of more turns.' },
      { re: [/iron/], marks: 1, ok: 'An iron core is strongest.', miss: 'Name the best core.' },
      { re: [/steel.{0,40}(keep|stays|permanent|remain)|(keep|stays|permanent|remain).{0,40}steel/], marks: 1, ok: 'Steel keeps its magnetism.', miss: 'Which core keeps its magnetism when switched off?' }] },
    variables: { iv: 'number of turns, then current (A), then the core', dv: 'number of paper clips held; field strength (mT)', cv: ['the same size of paper clip', 'the same coil length', 'switch off between readings so the wire does not get hot'] },
    apparatus: ['Insulated copper wire', 'Iron and steel nails, aluminium and copper rods', 'Low-voltage DC supply with variable resistor', 'Ammeter', 'Small paper clips', 'Magnetic field sensor (Hall probe) and data logger'],
    safety: ['The coil gets hot at large currents: switch off between readings.', 'Use the low-voltage supply only.'],
    method: ['Choose the core, number of turns and current.', 'Press <b>Switch on and test</b>: the electromagnet picks up paper clips and the sensor reads the field.', 'Press <b>Record</b>.', 'Change the turns from 10 to 100 with the current fixed, then the current from 0.5 A to 3.0 A with the turns fixed.', 'Try each core. Press <b>Switch off</b> to see which keep their magnetism.'],
    controls: [
      { id: 'N', label: 'Number of turns', type: 'range', min: 10, max: 100, step: 10, value: 30, unit: '' },
      { id: 'I', label: 'Current', type: 'range', min: 0.5, max: 3, step: 0.5, value: 1.5, unit: 'A' },
      { id: 'core', label: 'Core', type: 'select', value: 'iron', options: Object.keys(CORE).map(function (k) { return [k, CORE[k][0]]; }) }
    ],
    columns: [
      { key: 'core', label: 'Core', num: false, group: true }, { key: 'N', label: 'Turns', unit: '', dp: 0 }, { key: 'I', label: 'Current', unit: 'A', dp: 1 },
      { key: 'B', label: 'Field strength', unit: 'mT', dp: 2 }, { key: 'clips', label: 'Clips held', unit: '', dp: 0 }, { key: 'NI', label: 'Turns × current', unit: 'A', dp: 0 }
    ],
    graph: { x: 'NI', y: 'B', group: 'core' },
    hints: ['Change only one thing at a time.', 'The field is proportional to turns × current until the iron core saturates.', 'Aluminium and copper are not magnetic: they act like air.', 'Count clips held in one chain, picked up the same way each time.'],
    analyse: [
      { id: 'NI', q: 'Describe how the field strength depends on the number of turns and the current. Use your graph of B against turns × current.', marks: 3, lines: 4, points: [
        { re: [/proportional|straight line|doubl|linear/], marks: 1, ok: 'Proportional.', miss: 'Describe the relationship.' },
        { re: [/turns|current/], marks: 1, ok: 'Both turns and current matter.', miss: 'Mention both turns and current.' },
        { re: [/level|curve|saturat|stops increasing|less steep|limit/], marks: 1, ok: 'Iron core saturates at high values.', miss: 'With the iron core, what happens at large turns × current?' }] },
      { id: 'core', q: 'Rank the cores by strength. Explain why aluminium and copper make little difference.', marks: 2, lines: 3, points: [
        { re: [/iron.{0,30}steel.{0,40}(air|alumin|copper)/], marks: 1, ok: 'Iron > steel > air, aluminium, copper.', miss: 'Rank the cores.' },
        { re: [/not magnetic|non.?magnetic|not a magnetic material|cannot be magnetised/], marks: 1, ok: 'Not magnetic materials.', miss: 'Explain why aluminium and copper do not help.' }] },
      { id: 'B', q: 'A solenoid has 2000 turns per metre and a current of 1.5 A. Calculate the field inside it (μ₀ = 4π × 10⁻⁷ T m/A), in mT.', marks: 2, lines: 2, number: { value: 3.77, tol: 0.02, unit: 'mT', dp: 2, hint: 'B = μ₀ n I, then × 1000 for mT.' } }
    ],
    evaluate: [
      { id: 'soft', q: 'Why is soft iron, not steel, used in a scrap-yard crane electromagnet?', marks: 2, lines: 3, points: [
        { re: [/loses?|does not keep|doesn.?t keep|demagneti|temporary/], marks: 1, ok: 'Soft iron loses its magnetism.', miss: 'What does soft iron do when switched off?' },
        { re: [/drop|release|let go|switch(ed)? off/], marks: 1, ok: 'So the load can be dropped.', miss: 'Explain why that matters for the crane.' }] },
      { id: 'err', q: 'Why is counting paper clips a poor way to measure field strength? Suggest a better way.', marks: 2, lines: 3, points: [
        { re: [/whole number|only (count|integer)|jumps|steps|not continuous|how they hang|chain|resolution|different ways/], marks: 1, ok: 'Clips give steps, not exact values.', miss: 'Give a problem with counting clips.' },
        { re: [/sensor|hall probe|teslameter|data logger|magnetometer|compass/], marks: 1, ok: 'Use a field sensor.', miss: 'Suggest a better instrument.' }] }
    ],
    model: '<ul><li>Coil 5 cm long: B = μ₀ (N/0.05) I × k, with k = 1 for air, aluminium and copper; k up to 60 for soft iron and 40 for steel, falling as the core saturates (B ≤ 1.6 T in iron).</li><li>Clips held ≈ 0.35 per mT (whole clips, up to 40). Steel keeps 30% of its field after switching off; soft iron keeps 2%.</li></ul>',
    setup: setup
  };

  function setup(api) {
    var on = false, Bnow = 0, res = null;
    api.stage.innerHTML = '<svg viewBox="0 0 420 250" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="Coil of wire around a core, with paper clips hanging below and a field sensor" id="em-sv"></svg>';
    var sv = api.stage.querySelector('#em-sv');
    function field() { var v = api.vals(), c = CORE[v.core], B0 = 4 * Math.PI * 1e-7 * (v.N / 0.05) * v.I * 1000, k = c[1]; if (k > 1) { var raw = B0 * k; return 1600 * (1 - Math.exp(-raw / 1600)) * (raw > 0 ? 1 : 0); } return B0; }   // mT, with saturation
    function draw() {
      var v = api.vals(), clips = Math.min(40, Math.floor(Bnow * 0.35)), h = '';
      h += '<rect x="130" y="60" width="160" height="34" rx="4" fill="' + ({ air: 'none', iron: 'url(#vg-metal)', steel: '#94a3b8', al: '#e2e8f0', copper: 'url(#vg-copper)' })[v.core] + '" stroke="#334155" stroke-dasharray="' + (v.core === 'air' ? '4 3' : '0') + '"/>';
      var turns = Math.min(30, v.N / 3); for (var i = 0; i < turns; i++) { var x = 140 + i * (140 / turns); h += '<ellipse cx="' + x + '" cy="77" rx="3" ry="22" fill="none" stroke="url(#vg-copper)" stroke-width="3"/>'; }
      h += '<path d="M140,55 V25 H40 V140 H80" fill="none" stroke="' + (on ? '#dc2626' : '#475569') + '" stroke-width="2"/><path d="M280,55 V25 H380 V140 H320" fill="none" stroke="#475569" stroke-width="2"/>';
      h += '<rect x="80" y="125" width="50" height="30" rx="4" fill="#1e293b"/><text x="87" y="145" font-size="11" fill="#fff">' + (on ? v.I + ' A' : 'off') + '</text><rect x="270" y="125" width="50" height="30" rx="4" fill="#334155"/><text x="280" y="145" font-size="11" fill="#fff">DC</text>';
      for (var c = 0; c < clips; c++) { var col = c % 8, row = Math.floor(c / 8); h += '<rect x="' + (150 + col * 16) + '" y="' + (100 + row * 14) + '" width="6" height="12" rx="3" fill="none" stroke="url(#vg-metal)" stroke-width="2"/>'; }
      h += '<rect x="20" y="180" width="390" height="60" rx="8" fill="#fff" stroke="#e2e8f0"/><text x="32" y="205" font-size="13" font-weight="700">Field: ' + Bnow.toFixed(2) + ' mT · Clips held: ' + clips + '</text><text x="32" y="225" font-size="11" fill="#475569">' + CORE[v.core][0] + ' · ' + v.N + ' turns · ' + (on ? 'switched on' : 'switched off') + '</text>';
      if (on && Bnow > 0.5) for (var fl = 1; fl <= 3; fl++) h += '<ellipse cx="210" cy="77" rx="' + (95 + fl * 18) + '" ry="' + (20 + fl * 12) + '" fill="none" stroke="#7c3aed" stroke-width="1" stroke-dasharray="4 4" opacity="' + Math.min(.8, Bnow / 20) + '"/>';
      sv.innerHTML = h; return clips;
    }
    api.actions([
      { id: 'on', label: '⚡ Switch on and test', main: true, fn: function () { on = true; Bnow = field() * (1 + (Math.random() - 0.5) * 0.02); var cl = draw(); res = { B: Bnow, clips: cl }; api.readings([['Field', Bnow.toFixed(2) + ' mT'], ['Clips held', cl], ['Turns × current', Math.round(api.vals().N * api.vals().I) + ' A']]); api.status('Holding ' + cl + ' clips. Press Record.'); } },
      { id: 'off', label: '⏻ Switch off', fn: function () { var keep = { steel: 0.3, iron: 0.02 }[api.vals().core] || 0; on = false; Bnow = Bnow * keep; var cl = draw(); api.status(keep > 0.1 ? 'Switched off: the steel kept some magnetism and still holds ' + cl + ' clips.' : 'Switched off: the clips fall off.'); } },
      { id: 'rec', label: '➕ Record', fn: function () { if (!res) { api.status('Switch on and test first.'); return; } var v = api.vals(); api.record({ core: CORE[v.core][0].split(' (')[0], N: v.N, I: v.I, B: +res.B.toFixed(2), clips: res.clips, NI: Math.round(v.N * v.I) }); res = null; } }
    ]);
    api.onChange = function () { on = false; Bnow = 0; res = null; draw(); };
    api.onShow = draw;
    api.status('Set the turns, current and core, then switch on.');
    draw();
  }
})();
