/* Infrared laboratory: emission and absorption by different surfaces (Leslie cube) · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  // surface: [name, emissivity]
  var SURF = { black: ['Matt black', 0.95], white: ['Matt white', 0.85], dull: ['Dull (unpolished) aluminium', 0.3], shiny: ['Shiny silver', 0.05] };
  LABS.leslie = {
    id: 'leslie', title: 'Infrared laboratory: which surfaces emit and absorb best?',
    tags: ['Physics', 'Thermal physics', 'Light and EM spectrum', 'MYP 3–5', 'IGCSE', 'IB DP'],
    background: '<p>All objects emit <b>infrared radiation</b>; the hotter they are, the more they emit. A <b>Leslie cube</b> is a hollow metal cube with four different faces, filled with hot water so every face is at the same temperature.</p>' +
      '<p>An infrared detector held the same distance from each face shows that <b>matt black</b> surfaces are the best emitters and <b>shiny silver</b> the worst. Good emitters are also good <b>absorbers</b>; shiny surfaces are good <b>reflectors</b>. The <b>emissivity</b> (0 to 1) measures how well a surface emits compared with a perfect black body.</p>' +
      '<p>This is why solar panels are black, emergency blankets and kettles are shiny, and houses in hot countries are painted white.</p>',
    objectives: ['Compare infrared emission from four surfaces at the same temperature.', 'Investigate how emission depends on temperature.', 'Compare absorption by black and shiny surfaces.', 'Apply the results to everyday design.'],
    rq: 'Which type of surface emits (and absorbs) the most infrared radiation?',
    hypPrompt: 'Predict which face of the Leslie cube will give the highest detector reading. Explain.',
    hypothesis: { marks: 2, points: [{ re: [/black/], marks: 1, ok: 'Matt black.', miss: 'Name the surface (matt black).' }, { re: [/emit|radiat/], marks: 1, ok: 'Best emitter.', miss: 'Explain that black surfaces are the best emitters.' }] },
    variables: { iv: 'type of surface; water temperature', dv: 'infrared detector reading (W/m²)', cv: ['the same distance from the detector to each face (10 cm)', 'the same water temperature for all faces', 'the same detector, no draughts'] },
    apparatus: ['Leslie cube', 'Kettle of hot water', 'Infrared detector or thermopile with meter', 'Thermometer', 'Two metal plates (black and shiny) with wax and drawing pins, and a heater (absorption test)'],
    safety: ['Hot water and the cube can scald: fill carefully on a heatproof mat.', 'The heater gets very hot.'],
    method: ['Fill the cube with water at the chosen temperature.', 'Turn the cube so each face points at the detector and press <b>Read</b> for each face. Record.', 'Repeat at other temperatures.', 'Absorption test: press <b>Absorption test</b> to heat two plates equally and time how long the wax takes to melt and the pins to fall.'],
    controls: [
      { id: 's', label: 'Face pointing at the detector', type: 'select', value: 'black', options: Object.keys(SURF).map(function (k) { return [k, SURF[k][0]]; }) },
      { id: 'T', label: 'Water temperature', type: 'range', min: 40, max: 90, step: 10, value: 80, unit: '°C' }
    ],
    columns: [{ key: 's', label: 'Surface', num: false, group: true }, { key: 'T', label: 'Water temperature', unit: '°C', dp: 0 }, { key: 'R', label: 'Detector reading', unit: 'W/m²', dp: 0 }],
    graph: { x: 'T', y: 'R', group: 's' },
    hints: ['At the same temperature only the surface differs.', 'Reading ∝ emissivity × (T⁴ − T_room⁴) with T in kelvin.', 'Black pin falls first in the absorption test.'],
    analyse: [
      { id: 'rank', q: 'Rank the four surfaces from best to worst emitter using your data.', marks: 2, lines: 2, points: [{ re: [/black.{0,40}white.{0,40}dull.{0,40}(shiny|silver)/], marks: 2, ok: 'Correct order.', miss: 'Order: matt black, matt white, dull aluminium, shiny silver.' }] },
      { id: 'ratio', q: 'At 80 °C, how many times more infrared does the matt black face emit than the shiny face?', marks: 2, lines: 2, number: { value: 19, tol: 0.15, unit: '', dp: 0, hint: 'Divide the black reading by the shiny reading.' } },
      { id: 'use', q: 'Explain why a solar water heater panel is painted matt black but a vacuum flask has silvered walls.', marks: 3, lines: 4, points: [
        { re: [/black.{0,40}absorb|absorb.{0,40}black/], marks: 1, ok: 'Black absorbs.', miss: 'Black is the best absorber of infrared.' },
        { re: [/shiny|silver/], marks: 1, ok: 'Shiny walls.', miss: 'Mention the shiny walls.' },
        { re: [/reflect|poor emitter|emit (less|little)|reduce.{0,20}(radiat|loss)/], marks: 1, ok: 'Reflect, poor emitter.', miss: 'Shiny surfaces reflect infrared and are poor emitters, reducing heat loss by radiation.' }] }
    ],
    evaluate: [{ id: 'ev', q: 'Why must the detector be the same distance from each face, and why should you take readings quickly?', marks: 2, lines: 3, points: [
      { re: [/distance.{0,40}(affects|changes|less|spread)|inverse square|further.{0,20}less/], marks: 1, ok: 'Reading depends on distance.', miss: 'The reading falls with distance, so distance must be controlled.' },
      { re: [/cool|temperature (drops|falls|changes)/], marks: 1, ok: 'The water cools.', miss: 'The water cools, so all faces should be read at the same temperature.' }] }],
    model: '<ul><li>Reading = 0.4 × εσ(T⁴ − T<sub>room</sub>⁴) with T<sub>room</sub> = 20 °C (scaled to a typical school thermopile at 10 cm). Emissivities: matt black 0.95, matt white 0.85, dull aluminium 0.30, shiny silver 0.05 (typical values). ±2 % meter noise.</li><li>Absorption test: time for wax to melt ∝ 1/absorptivity (black about 2 min, shiny about 20 min).</li></ul>',
    setup: setup
  };
  function setup(api) {
    var last = null, abs = null;
    api.stage.innerHTML = '<svg viewBox="0 0 420 240" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="A Leslie cube and an infrared detector" id="le-sv"></svg>';
    var sv = api.stage.querySelector('#le-sv'), FC = { black: '#111827', white: '#f8fafc', dull: '#9ca3af', shiny: 'url(#shine)' };
    function reading() { var v = api.vals(), s = 5.67e-8, T = v.T + 273, R = 293; return 0.4 * SURF[v.s][1] * s * (Math.pow(T, 4) - Math.pow(R, 4)); }
    function draw() {
      var v = api.vals(), h = '<defs><linearGradient id="shine" x1="0" x2="1"><stop offset="0" stop-color="#f1f5f9"/><stop offset=".5" stop-color="#94a3b8"/><stop offset="1" stop-color="#e2e8f0"/></linearGradient></defs>';
      h += '<rect x="60" y="70" width="110" height="110" fill="' + FC[v.s] + '" stroke="#334155" stroke-width="3"/><polygon points="60,70 90,45 200,45 170,70" fill="#cbd5e1" stroke="#334155"/><polygon points="170,70 200,45 200,155 170,180" fill="#94a3b8" stroke="#334155"/>';
      h += '<text x="115" y="200" font-size="11" text-anchor="middle">' + SURF[v.s][0] + ' face · water ' + v.T + ' °C</text>';
      for (var i = 0; i < Math.round(SURF[v.s][1] * 6); i++) h += '<path d="M' + (180 + i * 6) + ' ' + (95 + i * 12) + ' q 15 -6 30 0 t 30 0" stroke="#ef4444" stroke-width="2" fill="none"/>';
      h += '<rect x="300" y="105" width="80" height="40" rx="6" fill="#334155"/><circle cx="300" cy="125" r="10" fill="#0f172a"/><text x="340" y="160" font-size="10" text-anchor="middle">IR detector (10 cm)</text>';
      h += '<rect x="290" y="30" width="110" height="50" rx="6" fill="#0f172a"/><text x="345" y="62" font-size="18" fill="#86efac" text-anchor="middle" font-family="monospace">' + (last != null ? last : '—') + '</text><text x="345" y="94" font-size="10" text-anchor="middle">W/m²</text>';
      if (abs) h += '<text x="20" y="228" font-size="11">Absorption test: black plate pin fell after ' + abs[0] + ' s; shiny plate after ' + abs[1] + ' s.</text>';
      sv.innerHTML = h;
    }
    api.actions([
      { id: 'r', label: '📟 Read', main: true, fn: function () { last = Math.round(reading() * (1 + (Math.random() - 0.5) * 0.04)); draw(); api.readings([['Reading', last + ' W/m²'], ['Emissivity (data book)', SURF[api.vals().s][1]]]); } },
      { id: 'rec', label: '➕ Record', fn: function () { if (last == null) { api.status('Read the detector first.'); return; } var v = api.vals(); api.record({ s: SURF[v.s][0], T: v.T, R: last }); } },
      { id: 'abs', label: '🕯 Absorption test', fn: function () { abs = [Math.round(120 * (1 + (Math.random() - 0.5) * 0.1)), Math.round(1200 * (1 + (Math.random() - 0.5) * 0.1))]; draw(); api.status('The pin on the matt black plate fell first: black absorbs infrared best.'); } }
    ]);
    api.onChange = function () { last = null; draw(); }; api.onShow = draw; api.status('Choose a face and read the detector.'); draw();
  }
})();
