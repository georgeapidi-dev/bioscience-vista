/* States of matter laboratory: heating and cooling curves · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  // substance: [name, mp °C, bp °C or null, c_solid, c_liquid (J/g°C), L_fusion (J/g), start T, mass g]
  var SUBS = { ice: ['Ice → water → steam (100 g)', 0, 100, 2.1, 4.2, 334, -20, 100, 2260], stearic: ['Stearic acid (cooling from 90 °C)', 69, null, 1.7, 2.3, 199, 90, 20, 0], salol: ['Salol (phenyl salicylate, cooling)', 42, null, 1.3, 1.7, 90, 60, 20, 0] };
  LABS.heatingcurve = {
    id: 'heatingcurve', title: 'States of matter laboratory: heating and cooling curves',
    tags: ['Chemistry', 'Physics', 'States of matter', 'MYP 1–5', 'IGCSE', 'IB DP', 'Kenya CBE'],
    background: '<p>In a <b>solid</b> particles vibrate about fixed positions; in a <b>liquid</b> they are close but move past each other; in a <b>gas</b> they are far apart and move fast and randomly.</p>' +
      '<p>When a pure substance is heated, its temperature rises until it reaches the <b>melting point</b>. Then the temperature stays <b>constant</b> while it melts, even though energy is still supplied: the energy (<b>latent heat</b>) is used to overcome the forces between particles, not to make them move faster. The same happens at the boiling point.</p>' +
      '<p>On <b>cooling</b>, a liquid stays at its freezing point while it solidifies, because energy is released as the particles bond. A flat section on the graph shows a change of state and is evidence that the substance is <b>pure</b>; impure substances melt over a range.</p>',
    objectives: ['Record temperature against time while a substance is heated or cooled.', 'Identify the melting, freezing and boiling points from the flat sections.', 'Explain the flat sections using particles and energy.', 'Calculate the specific latent heat from the heater power and the time spent melting.'],
    rq: 'What happens to the temperature of a substance while it changes state?',
    hypPrompt: 'Predict what happens to the temperature of ice at 0 °C while it is melting, even though it is still being heated. Explain.',
    hypothesis: { marks: 2, points: [
      { re: [/stays|constant|same|does not (change|rise)|doesn.t (change|rise)/], marks: 1, ok: 'Temperature stays constant.', miss: 'Say the temperature stays the same while it melts.' },
      { re: [/forces|bonds|attraction|overcome|break|latent/], marks: 1, ok: 'Energy overcomes forces between particles.', miss: 'Explain: the energy is used to overcome forces between particles.' }] },
    variables: { iv: 'time of heating or cooling', dv: 'temperature (°C)', cv: ['the same heater power', 'stir continuously', 'the same mass of substance', 'thermometer bulb fully in the substance'] },
    apparatus: ['Beaker of crushed ice with a 100 W immersion heater (or a Bunsen burner)', 'Boiling tube of stearic acid or salol in a beaker of hot water', 'Thermometer (−10 to 110 °C) or temperature probe', 'Stirrer and stopwatch'],
    safety: ['Steam and boiling water scald: keep hands away, use tongs.', 'Hot stearic acid: do not touch the tube; do not let it splash.', 'Wear eye protection.'],
    method: ['Choose the substance. Press <b>Start</b>.', 'Press <b>Record</b> every 30 seconds (one second here is 15 seconds in the lab).', 'Keep going until after the change of state finishes (for ice, until it boils for a while).', 'Plot temperature against time and mark each state and change of state.'],
    controls: [
      { id: 'sub', label: 'Substance', type: 'select', value: 'ice', options: Object.keys(SUBS).map(function (k) { return [k, SUBS[k][0]]; }) },
      { id: 'P', label: 'Heater power (ice only)', type: 'range', min: 50, max: 200, step: 50, value: 100, unit: 'W' }
    ],
    columns: [{ key: 'sub', label: 'Substance', num: false, group: true }, { key: 't', label: 'Time', unit: 's', dp: 0 }, { key: 'T', label: 'Temperature', unit: '°C', dp: 1 }, { key: 'state', label: 'State', num: false }],
    graph: { x: 't', y: 'T', group: 'sub' },
    hints: ['Flat sections: change of state. Sloping sections: one state warming or cooling.', 'Melting point of ice 0 °C; boiling point of water 100 °C; stearic acid freezes at about 69 °C.', 'Energy to melt = power × time on the flat section. Specific latent heat = energy ÷ mass.', 'Supercooling: a liquid can dip a little below its freezing point before crystals form.'],
    analyse: [
      { id: 'L', q: 'From your ice results, how long (in s) was the temperature at 0 °C? Use the heater power to calculate the specific latent heat of fusion of ice in J/g.', marks: 3, lines: 4, number: { value: 334, tol: 0.1, unit: 'J/g', dp: 0, hint: 'Energy = power × time on the 0 °C flat section; divide by the mass (100 g).' } },
      { id: 'flat', q: 'Explain, in terms of particles, why the temperature stays constant while ice melts.', marks: 3, lines: 4, points: [
        { re: [/energy/], marks: 1, ok: 'Energy still supplied.', miss: 'Say energy is still being supplied.' },
        { re: [/forces|bonds|attraction/], marks: 1, ok: 'Used to overcome forces.', miss: 'It is used to overcome forces of attraction between particles.' },
        { re: [/kinetic|speed|not.{0,20}(faster|speed)|average.{0,20}(energy|speed).{0,20}(same|constant)/], marks: 1, ok: 'Kinetic energy (temperature) unchanged.', miss: 'The particles do not speed up, so their average kinetic energy (temperature) stays the same.' }] },
      { id: 'mp', q: 'Read the freezing point of stearic acid from your cooling curve.', marks: 1, lines: 1, number: { value: 69, tol: 0.03, unit: '°C', dp: 0 } }
    ],
    evaluate: [
      { id: 'err', q: 'Your value for the latent heat of ice is probably too high. Give two reasons and an improvement for each.', marks: 4, lines: 5, points: [
        { re: [/surroundings|room|air.{0,20}(warm|heat)|absorb(s|ed)? heat from|gain(s|ed)? (heat|energy)/], marks: 1, ok: 'Heat gained from the room.', miss: 'Ice also gains energy from the warm room (or loses heat elsewhere).' },
        { re: [/insulat|lag|lid|control experiment|beaker without heater/], marks: 1, ok: 'Improvement: insulate or use a control.', miss: 'Improve: insulate, or run a control beaker without a heater.' },
        { re: [/heater.{0,30}(warm up|not all|loses)|energy (lost|wasted)|heat loss/], marks: 1, ok: 'Not all heater energy reaches the ice.', miss: 'Some heater energy is lost (to the beaker and air).' },
        { re: [/stir|crushed|joulemeter|probe|data logger|repeat/], marks: 1, ok: 'Another improvement.', miss: 'Stir, use crushed ice, a joulemeter or a data logger.' }] }
    ],
    model: '<ul><li>Ice: c(ice) 2.1, c(water) 4.2 J/(g °C), L(fusion) 334 J/g, L(vaporisation) 2260 J/g, 100 g starting at −20 °C, heater power as chosen. Water boiling is stopped after 10 % has boiled away.</li><li>Stearic acid (20 g, freezing point 69 °C) and salol (42 °C) cool in a water bath at 25 °C with Newton\'s law of cooling; a slight supercooling dip of about 0.5 °C is included.</li></ul>',
    setup: setup
  };

  function setup(api) {
    var S, raf = 0, last = 0, run = false;
    api.stage.innerHTML = '<svg viewBox="0 0 560 330" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="A beaker being heated or a tube cooling, with a temperature–time graph" id="hc-sv"></svg>';
    var sv = api.stage.querySelector('#hc-sv');
    function reset() { var s = SUBS[api.vals().sub]; S = { t: 0, T: s[6], q: 0, hist: [], melted: api.vals().sub === 'ice' ? 0 : 1, boiled: 0, sc: false }; }
    reset();
    function state() { var s = SUBS[api.vals().sub]; if (S.boiled > 0) return 'boiling'; if (s[2] != null && S.T >= s[2] - 0.01 && S.melted >= 1) return 'boiling'; if (S.melted <= 0) return 'solid'; if (S.melted >= 1) return 'liquid'; return api.vals().sub === 'ice' ? 'melting' : 'freezing'; }
    function step(h) {
      var k = api.vals().sub, s = SUBS[k], m = s[7];
      if (k === 'ice') {
        var E = api.vals().P * h;
        if (S.melted < 1 && S.T < s[1]) { S.T = Math.min(s[1], S.T + E / (m * s[3])); }
        else if (S.melted < 1) { S.melted = Math.min(1, S.melted + E / (m * s[5])); S.T = 0; }
        else if (S.T < s[2]) { S.T = Math.min(s[2], S.T + E / (m * s[4])); }
        else { S.boiled = Math.min(1, S.boiled + E / (m * s[8])); S.T = 100; if (S.boiled >= 0.1) run = false; }
      } else {
        var kc = 0.004, P = kc * (S.T - 25) * m * 4;   // W lost to the bath
        if (S.melted >= 1 && S.T > s[1] - (S.sc ? 0 : 0.5)) { S.T -= P * h / (m * s[4]); if (S.T <= s[1] - 0.5) S.sc = true; }
        else if (S.melted > 0) { if (S.sc && S.T < s[1]) S.T = Math.min(s[1], S.T + 0.25 * h); else { S.T = s[1]; S.melted = Math.max(0, S.melted - P * h / (m * s[5])); } }
        else { S.T -= P * h / (m * s[3]); if (S.T < 26) run = false; }
      }
      S.t += h;
    }
    function draw() {
      var k = api.vals().sub, s = SUBS[k], ice = k === 'ice', Tmin = ice ? -25 : 20, Tmax = ice ? 110 : 95, tmax = ice ? 1400 : 1800, A = window.VLArt, tt = performance.now() / 1000;
      var st = state(), N = api.stage.clientWidth < 540;
      if (!A) return; sv.setAttribute('viewBox', N ? '0 0 360 560' : '0 0 560 330');
      var h = A.defs() + '<rect width="560" height="560" fill="#f8fafc"/>' + A.bench(300, N ? 360 : 560);
      if (ice) {   // tripod, gauze and Bunsen burner heating a beaker of ice / water
        var liq = st === 'solid' ? '#e0f2fe' : '#93c5fd', cubes = '';
        for (var i = 0; i < Math.round(8 * (1 - S.melted)); i++) { var cx = 52 + (i % 4) * 22 + Math.sin(i * 7) * 2, cy = 190 + Math.floor(i / 4) * 22 - (S.melted > 0 ? 4 : 0); cubes += '<g transform="rotate(' + (i * 13 % 20 - 10) + ' ' + (cx + 9) + ' ' + (cy + 9) + ')"><rect x="' + cx + '" y="' + cy + '" width="18" height="18" rx="4" fill="#f0f9ff" fill-opacity=".85" stroke="#7dd3fc" stroke-width="1.5"/><path d="M' + (cx + 4) + ' ' + (cy + 5) + ' l6 0" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g>'; }
        if (st === 'boiling' || S.T > 90) for (var bb = 0; bb < 9; bb++) { var by = 236 - ((tt * 60 + bb * 23) % 60); cubes += '<circle cx="' + (50 + bb * 10) + '" cy="' + by + '" r="' + (2 + bb % 3) + '" fill="#fff" fill-opacity=".5" stroke="#1d4ed8" stroke-width="1"/>'; }
        if (st === 'boiling') for (var sm = 0; sm < 3; sm++) { var sy = 150 - ((tt * 25 + sm * 20) % 50); cubes += '<path d="M' + (70 + sm * 18) + ' ' + sy + ' q6 -8 0 -16 q-6 -8 0 -16" stroke="#cbd5e1" stroke-width="3" fill="none" opacity="' + (1 - (150 - sy) / 50) + '" stroke-linecap="round"/>'; }
        h += A.tripod(85, 300, 240) + A.burner(85, 300, run, tt, 1, 40) + A.beaker(35, 150, 100, 88, { fill: liq, level: .78 - S.boiled * 2, inside: cubes, ml: 250 });
        h += A.thermometer(118, 236, 120, S.T, Tmin, Tmax, 20);
        h += A.label(60, 200, 22, 128, 'ice', '#0369a1') + A.label(85, 262, 160, 284, run ? 'Bunsen flame (heat in)' : 'Bunsen burner', '#b45309') + A.label(118, 140, 140, 92, 'thermometer');
      } else {   // tube of liquid cooling in a water bath
        h += A.beaker(30, 150, 120, 100, { fill: '#bae6fd', level: .8, op: .55, inside: A.testTube(78, 110, 24, 120, { fill: S.melted > .02 ? '#fef9c3' : '#e7e5e4', level: .55 }) });
        h += A.thermometer(90, 215, 125, S.T, Tmin, Tmax, 10) + A.label(80, 210, 22, 120, s[0].split(' (')[0], '#854d0e') + A.label(140, 220, 165, 270, 'water bath (room temperature)', '#0369a1');
      }
      // particle view of what is inside, matched to the state
      var mode = st === 'solid' ? 'solid' : st === 'liquid' ? 'liquid' : st === 'boiling' ? 'boil' : 'mixed', en = Math.max(0, Math.min(1, (S.T - Tmin) / (Tmax - Tmin)));
      var PX = N ? 290 : 252, PY = N ? 70 : 80; h += A.particles(PX, PY, N ? 46 : 52, mode, en, tt, S.melted, ice ? '#3b82f6' : '#ca8a04') + '<text x="' + PX + '" y="' + (PY + (N ? 62 : 68)) + '" font-size="' + (N ? 8.5 : 10) + '" text-anchor="middle" font-weight="700" fill="#334155">' + ({ solid: 'particles vibrate in place', liquid: 'particles slide past each other', boil: 'particles escape as gas', mixed: 'forces overcome: changing state' })[mode] + '</text>';
      h += A.graph(N ? { x: 48, y: 340, w: 296, h: 170, xr: [0, tmax], yr: [ice ? -20 : 20, ice ? 110 : 100], xt: ice ? 400 : 600, yt: 20, xl: 'time / s', yl: 'temperature / °C', pts: S.hist.concat(run ? [[S.t, S.T]] : []), marks: ice ? [[0, 'melting point'], [100, 'boiling point']] : [[s[1], 'freezing point']] } : { x: 345, y: 26, w: 190, h: 236, xr: [0, tmax], yr: [ice ? -20 : 20, ice ? 110 : 100], xt: ice ? 400 : 600, yt: ice ? 20 : 20, xl: 'time / s', yl: 'temperature / °C', pts: S.hist.concat(run ? [[S.t, S.T]] : []), marks: ice ? [[0, 'melting point'], [100, 'boiling point']] : [[s[1], 'freezing point']] });
      var BX = N ? 210 : 168, BY = N ? 160 : 178; h += '<rect x="' + BX + '" y="' + BY + '" width="150" height="58" rx="12" fill="#fff" stroke="#e2e8f0" filter="url(#va-sh)"/><text x="' + (BX + 75) + '" y="' + (BY + 26) + '" font-size="22" font-weight="800" text-anchor="middle" fill="#b91c1c">' + S.T.toFixed(1) + ' °C</text><text x="' + (BX + 75) + '" y="' + (BY + 46) + '" font-size="11" text-anchor="middle" fill="#334155">' + st + ' · ' + Math.round(S.t) + ' s</text>';
      sv.innerHTML = h;
      api.readings([['Time', Math.round(S.t) + ' s'], ['Temperature', S.T.toFixed(1) + ' °C'], ['State', st]]);
    }
    function tick(now) {
      var dt = Math.min(0.1, (now - last) / 1000) * 15 * (window.BV_SIMSPEED || 1); last = now;
      if (run) { for (var i = 0; i < 10; i++) step(dt / 10); if (!S.hist.length || S.t - S.hist[S.hist.length - 1][0] >= 5) S.hist.push([S.t, S.T]); }
      draw(); raf = requestAnimationFrame(tick);
    }
    api.actions([
      { id: 'go', label: '▶ Start', main: true, fn: function () { reset(); run = true; api.status('Running. One second here is 15 seconds. Record every 30 s.'); } },
      { id: 'pause', label: '⏸ Pause / resume', fn: function () { run = !run; } },
      { id: 'rec', label: '➕ Record', fn: function () { api.record({ sub: SUBS[api.vals().sub][0].split(' (')[0].split(' →')[0], t: Math.round(S.t), T: +(S.T + (Math.random() - 0.5) * 0.3).toFixed(1), state: state() }); } }
    ]);
    api.onChange = function () { run = false; reset(); };
    api.onShow = draw;
    api.status('Choose a substance and press Start.');
    last = performance.now(); raf = requestAnimationFrame(tick);
  }
})();
