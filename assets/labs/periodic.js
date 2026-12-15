/* Periodic table laboratory: group 1 with water and halogen displacement · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  // group 1: [name, symbol, atomic number, time to react (s) for a 2 mm cube, observation, melting point °C, atomic radius pm]
  var G1 = { li: ['Lithium', 'Li', 3, 60, 'floats, fizzes steadily, slowly gets smaller', 181, 152], na: ['Sodium', 'Na', 11, 12, 'floats, melts into a silvery ball, fizzes rapidly, moves around', 98, 186], k: ['Potassium', 'K', 19, 4, 'melts, fizzes violently, lilac flame, may spit', 63, 227] };
  var HAL = { cl: ['Chlorine water', 'Cl₂'], br: ['Bromine water', 'Br₂'], i: ['Iodine solution', 'I₂'] }, SALT = { kcl: ['Potassium chloride', 'Cl⁻'], kbr: ['Potassium bromide', 'Br⁻'], ki: ['Potassium iodide', 'I⁻'] };
  var RANK = { cl: 3, br: 2, i: 1 }, ION = { kcl: 'cl', kbr: 'br', ki: 'i' };
  LABS.periodic = {
    id: 'periodic', title: 'Periodic table laboratory: reactivity trends in groups 1 and 7',
    tags: ['Chemistry', 'The periodic table', 'MYP 3–5', 'IGCSE', 'IB DP', 'Kenya CBE'],
    background: '<p>Elements in the same <b>group</b> have the same number of outer-shell electrons, so they react in similar ways, but their reactivity changes down the group.</p>' +
      '<p><b>Group 1 (alkali metals)</b> lose one electron to form 1+ ions. Down the group the outer electron is <b>further from the nucleus</b> and more <b>shielded</b>, so it is lost more easily: <b>reactivity increases</b>. With water they form a metal hydroxide (alkaline) and hydrogen: 2Na + 2H₂O → 2NaOH + H₂.</p>' +
      '<p><b>Group 7 (halogens)</b> gain one electron to form 1− ions. Down the group the incoming electron is attracted less strongly, so <b>reactivity decreases</b>. A more reactive halogen <b>displaces</b> a less reactive one from a solution of its salt: Cl₂ + 2KBr → 2KCl + Br₂ (the solution turns orange).</p>',
    objectives: ['Compare the reactions of lithium, sodium and potassium with water.', 'Carry out halogen displacement reactions and record colour changes.', 'Explain both trends using electron arrangement, distance and shielding.', 'Write word and balanced symbol equations, including ionic equations.'],
    rq: 'How does reactivity change down group 1 and down group 7, and why?',
    hypPrompt: 'Predict how reactivity changes down group 1 and down group 7. Explain one of the trends.',
    hypothesis: { marks: 2, points: [
      { re: [/group 1.{0,40}increas|increas.{0,40}group 1|more reactive down group 1|potassium.{0,30}most/], marks: 1, ok: 'Group 1: increases.', miss: 'Group 1 reactivity increases down the group.' },
      { re: [/group 7.{0,40}decreas|decreas.{0,40}group 7|less reactive down group 7|chlorine.{0,30}most/], marks: 1, ok: 'Group 7: decreases.', miss: 'Group 7 reactivity decreases down the group.' }] },
    variables: { iv: 'the element', dv: 'time to react completely; colour change', cv: ['2 mm cube of metal', 'the same volume of water at 20 °C', 'the same volumes and concentrations of halogen and salt solutions'] },
    apparatus: ['Trough of water with universal indicator', 'Lithium, sodium, potassium (teacher demonstration, small pieces)', 'Safety screen, tweezers, filter paper', 'Chlorine, bromine and iodine water; potassium chloride, bromide and iodide solutions', 'Spotting tile and dropping pipettes'],
    safety: ['Alkali metals: teacher demonstration only, behind a safety screen, rice-grain sized pieces, goggles for everyone.', 'Halogen solutions are toxic and corrosive: small volumes, good ventilation, goggles and gloves.'],
    method: ['Group 1: choose a metal and press <b>Add to water</b>. Time how long it takes to react and note what you see. Record.', 'Group 7: choose a halogen solution and a salt solution and press <b>Mix</b>. Note the colour. Record.', 'Complete a 3 × 3 displacement grid.', 'Use your results to place each group in order of reactivity.'],
    controls: [
      { id: 'mode', label: 'Experiment', type: 'select', value: 'g1', options: [['g1', 'Group 1 metal with water'], ['g7', 'Group 7 displacement']] },
      { id: 'm', label: 'Group 1 metal', type: 'select', value: 'li', options: Object.keys(G1).map(function (k) { return [k, G1[k][0]]; }) },
      { id: 'h', label: 'Halogen solution', type: 'select', value: 'cl', options: Object.keys(HAL).map(function (k) { return [k, HAL[k][0]]; }) },
      { id: 's', label: 'Salt solution', type: 'select', value: 'kbr', options: Object.keys(SALT).map(function (k) { return [k, SALT[k][0]]; }) }
    ],
    columns: [{ key: 'exp', label: 'Experiment', num: false, group: true }, { key: 'what', label: 'Reactants', num: false }, { key: 'Zn', label: 'Atomic number', dp: 0 }, { key: 't', label: 'Time to react', unit: 's', dp: 0 }, { key: 'obs', label: 'Observation', num: false }],
    graph: { x: 'Zn', y: 't', group: 'exp' },
    hints: ['Faster reaction = more reactive.', 'Displacement only happens if the halogen added is more reactive than the halide ion in the salt.', 'Bromine in solution is orange; iodine is brown (blue-black with starch).', 'Explain with: outer electron, distance from nucleus, shielding, attraction.'],
    analyse: [
      { id: 'g1', q: 'Explain why potassium reacts faster with water than lithium.', marks: 4, lines: 5, points: [
        { re: [/more shells|further from|larger atom|bigger atom|atomic radius/], marks: 1, ok: 'Outer electron further from the nucleus.', miss: 'Potassium\'s outer electron is further from the nucleus (more shells).' },
        { re: [/shield/], marks: 1, ok: 'More shielding.', miss: 'More inner shells shield it.' },
        { re: [/weaker attraction|less attract|attracted less|held less/], marks: 1, ok: 'Weaker attraction.', miss: 'So it is attracted less strongly by the nucleus.' },
        { re: [/lost (more )?easily|lose.{0,20}(more )?easily|easier to lose/], marks: 1, ok: 'Lost more easily.', miss: 'So it is lost more easily.' }] },
      { id: 'eq', q: 'Write a balanced symbol equation for chlorine reacting with potassium bromide solution.', marks: 2, lines: 2, points: [
        { re: [/cl2 ?\+ ?2 ?kbr|cl₂ ?\+ ?2 ?kbr/], marks: 1, ok: 'Reactants correct.', miss: 'Cl₂ + 2KBr on the left.' },
        { re: [/2 ?kcl ?\+ ?br2|2 ?kcl ?\+ ?br₂/], marks: 1, ok: 'Products correct.', miss: '2KCl + Br₂ on the right.' }] }
    ],
    evaluate: [{ id: 'ev', q: 'Why are the group 1 times only a rough guide to reactivity?', marks: 2, lines: 3, points: [
      { re: [/size|mass|same size|cube|surface area/], marks: 1, ok: 'Pieces differ in size.', miss: 'The pieces are hard to cut to exactly the same size.' },
      { re: [/oxide|coating|tarnish|oil/], marks: 1, ok: 'Oxide or oil coating.', miss: 'An oxide layer or oil on the surface changes the time.' }] }],
    model: '<ul><li>Times for a 2 mm cube in water at 20 °C are typical demonstration values (Li about 60 s, Na about 12 s, K about 4 s), with ±15 % variation. Atomic radii (pm): Li 152, Na 186, K 227.</li><li>Displacement: a reaction happens only when the halogen is above the halide in reactivity (Cl₂ > Br₂ > I₂). Colours: bromine orange, iodine brown.</li></ul>',
    setup: setup
  };
  function setup(api) {
    var res = null;
    api.stage.innerHTML = '<svg viewBox="0 0 420 240" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="A trough of water or a spotting tile" id="pt-sv"></svg>';
    var sv = api.stage.querySelector('#pt-sv');
    function draw() {
      var v = api.vals(), h = '';
      if (v.mode === 'g1') { var m = G1[v.m], col = res ? '#c4b5fd' : '#bbf7d0';
        h += '<rect x="62" y="104" width="296" height="94" rx="9" fill="' + col + '" opacity=".85"/><path d="M62 104 q148 6 296 0" stroke="#fff" stroke-width="2" opacity=".7" fill="none"/><rect x="60" y="90" width="300" height="110" rx="10" fill="url(#vg-glass)" stroke="#64748b" stroke-width="2.5" filter="url(#vg-shadow)"/><text x="210" y="225" text-anchor="middle" font-size="11">water + universal indicator' + (res ? ' (purple: alkaline)' : '') + '</text>';
        if (res) { h += '<circle cx="200" cy="92" r="9" fill="#e5e7eb" stroke="#64748b"/>' + (v.m === 'k' ? '<path d="M200 82 q-8 -20 0 -34 q8 14 0 34" fill="#c084fc"/>' : '') + '<text x="210" y="40" text-anchor="middle" font-size="13" font-weight="700">' + m[0] + ': ' + res.t + ' s</text><text x="210" y="60" text-anchor="middle" font-size="11">' + m[4] + '</text>'; for (var b = 0; b < (v.m === 'k' ? 10 : v.m === 'na' ? 6 : 3); b++) h += '<circle cx="' + (170 + b * 7) + '" cy="' + (86 - b % 3 * 6) + '" r="3" fill="none" stroke="#1d4ed8"/>'; }
      } else { var cols = { cl: '#f0fdf4', br: '#fdba74', i: '#92400e' }, out = res ? res.col : '#f8fafc';
        h += '<circle cx="210" cy="130" r="60" fill="' + out + '" stroke="#475569" stroke-width="3"/><text x="210" y="215" text-anchor="middle" font-size="12">' + HAL[v.h][0] + ' + ' + SALT[v.s][0] + '</text>' + (res ? '<text x="210" y="40" text-anchor="middle" font-size="13" font-weight="700">' + res.obs + '</text>' : ''); }
      sv.innerHTML = h;
    }
    api.actions([
      { id: 'go', label: '⚗ Add to water / Mix', main: true, fn: function () { var v = api.vals();
        if (v.mode === 'g1') { var m = G1[v.m]; res = { t: Math.round(m[3] * (1 + (Math.random() - 0.5) * 0.3)), obs: m[4] }; }
        else { var r = RANK[v.h] > RANK[ION[v.s]]; res = { obs: r ? 'colour change: ' + ({ br: 'orange (bromine formed)', i: 'brown (iodine formed)' })[ION[v.s]] : 'no reaction (no colour change)', col: r ? ({ br: '#fdba74', i: '#a16207' })[ION[v.s]] : ({ cl: '#f7fee7', br: '#fed7aa', i: '#d6b48a' })[v.h] }; }
        draw(); api.status(res.obs); } },
      { id: 'rec', label: '➕ Record', fn: function () { if (!res) { api.status('Do the reaction first.'); return; } var v = api.vals();
        if (v.mode === 'g1') api.record({ exp: 'group 1 + water', what: G1[v.m][0], Zn: G1[v.m][2], t: res.t, obs: G1[v.m][4] });
        else api.record({ exp: 'halogen displacement', what: HAL[v.h][1] + ' + ' + SALT[v.s][1], Zn: null, t: null, obs: res.obs }); } }
    ]);
    api.onChange = function () { res = null; draw(); }; api.onShow = draw; api.status('Choose an experiment.'); draw();
  }
})();
