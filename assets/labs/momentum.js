/* Momentum laboratory: collisions on an air track · BioScienceVista · by BioScienceVista (29 Nov 2026)
   15 Dec 2026 (George: match the Edexcel International A Level Physics core practical 10): a second set-up, steel ball bearings
   colliding on a table top, filmed at 60 frames per second and analysed with video-analysis software (ICT). Steel balls: coefficient of
   restitution 0.90, rolling losses about 3 %, positions read to ±1 mm from the video. */
(function () {
  var LABS = window.LABS = window.LABS || {};
  LABS.momentum = {
    id: 'momentum', title: 'Momentum laboratory: collisions and explosions on an air track',
    tags: ['Physics', 'Momentum', 'IGCSE', 'Edexcel', 'IB DP', 'A Level', 'Kenya CBE'],
    background: '<p><b>Momentum</b> p = mass × velocity (kg m/s). It is a vector: direction matters, so velocities to the left are negative.</p>' +
      '<p>In a collision or explosion with no external force, the <b>total momentum is conserved</b>: total momentum before = total momentum after. This follows from Newton\'s third law: the two gliders push on each other with equal and opposite forces for the same time.</p>' +
      '<p><b>Video analysis (ICT).</b> Small spheres such as steel <b>ball bearings</b> can be rolled into each other on a flat table top and filmed from above at a known frame rate (for example 60 frames per second) with a ruler in view. Software tracks each ball frame by frame; velocity = distance moved ÷ (number of frames ÷ frame rate). Real steel balls are not perfectly elastic: the <b>coefficient of restitution</b> e = (speed of separation) ÷ (speed of approach) is about 0.9.</p>' +
      '<p><b>Kinetic energy</b> (½mv²) is conserved only in an <b>elastic</b> collision. When gliders stick together (perfectly inelastic) some kinetic energy is transferred to heat and sound. An air track removes almost all friction.</p>',
    objectives: ['Measure velocities with light gates before and after a collision.', 'Use ICT (video analysis) to analyse collisions between small spheres such as ball bearings.', 'Show that total momentum is conserved.', 'Compare kinetic energy in elastic and inelastic collisions.', 'Use conservation of momentum to predict velocities.'],
    rq: 'Is total momentum the same before and after a collision, and is kinetic energy?',
    hypPrompt: 'Glider A (0.40 kg) moving at 0.50 m/s hits a stationary glider B (0.40 kg) and they stick together. Predict their speed afterwards and explain.',
    hypothesis: { marks: 2, points: [
      { re: [/0?\.25|half/], marks: 1, ok: '0.25 m/s.', miss: 'Predict the speed: the momentum 0.20 kg m/s is shared by 0.80 kg, so 0.25 m/s.' },
      { re: [/momentum.{0,40}(conserv|same|constant)|conserv.{0,30}momentum/], marks: 1, ok: 'Conservation of momentum.', miss: 'Use conservation of momentum in your reason.' }] },
    variables: { iv: 'masses of the gliders, starting velocity, type of collision', dv: 'velocities after the collision (m/s)', cv: ['level track (no slope)', 'air supply on (friction negligible)', 'the same card length on each glider for the light gates'] },
    apparatus: ['Air track with blower', 'Two gliders with 10.0 cm cards', 'Extra 0.20 kg masses', 'Velcro pads (sticky) or magnet/spring bumpers (elastic)', 'Two light gates and data logger', 'Elastic launcher'],
    safety: ['Keep fingers clear of the track ends and bumpers.', 'Do not overload the gliders.'],
    method: ['Choose the masses, the starting velocity of A and the type of collision. B starts at rest unless you choose otherwise.', 'Press <b>Launch</b>. The light gates time each card (10.0 cm) before and after.', 'Read the velocities and press <b>Record</b>.', 'Repeat with different masses and with elastic, sticky and explosion set-ups.', 'Compare total momentum and total kinetic energy before and after.', '<b>Ball bearings (video analysis):</b> choose <b>Ball bearings on a table, filmed at 60 fps</b> and the two ball masses. Launch, then read the velocities the video analysis gives. Compare momentum before and after, and calculate the coefficient of restitution.'],
    controls: [
      { id: 'kit', label: 'Set-up', type: 'select', value: 'track', options: [['track', 'Air track with gliders and light gates'], ['balls', 'Ball bearings on a table, filmed at 60 fps (video analysis)']] },
      { id: 'gA', label: 'Mass of ball A (ball bearings only)', type: 'range', min: 8, max: 64, step: 8, value: 16, unit: 'g' },
      { id: 'gB', label: 'Mass of ball B (ball bearings only)', type: 'range', min: 8, max: 64, step: 8, value: 16, unit: 'g' },
      { id: 'mA', label: 'Mass of glider A (air track only)', type: 'range', min: 0.2, max: 1.0, step: 0.2, value: 0.4, dp: 1, unit: 'kg' },
      { id: 'mB', label: 'Mass of glider B (air track only)', type: 'range', min: 0.2, max: 1.0, step: 0.2, value: 0.4, dp: 1, unit: 'kg' },
      { id: 'uA', label: 'Starting velocity of A', type: 'range', min: 0.2, max: 1.0, step: 0.1, value: 0.5, dp: 1, unit: 'm/s' },
      { id: 'type', label: 'Type', type: 'select', value: 'stick', options: [['stick', 'Sticky (Velcro, or Blu-Tack on the balls): perfectly inelastic'], ['elastic', 'Spring bumpers, or bare steel balls: (nearly) elastic'], ['explode', 'Explosion: both start at rest, spring released (air track only)']] }
    ],
    columns: [
      { key: 'type', label: 'Type', num: false, group: true }, { key: 'mA', label: 'm A', unit: 'kg', dp: 3 }, { key: 'mB', label: 'm B', unit: 'kg', dp: 3 },
      { key: 'uA', label: 'u A', unit: 'm/s', dp: 3 }, { key: 'vA', label: 'v A', unit: 'm/s', dp: 3 }, { key: 'vB', label: 'v B', unit: 'm/s', dp: 3 },
      { key: 'p0', label: 'p before', unit: 'kg m/s', dp: 4 }, { key: 'p1', label: 'p after', unit: 'kg m/s', dp: 4 }, { key: 'k0', label: 'KE before', unit: 'J', dp: 5 }, { key: 'k1', label: 'KE after', unit: 'J', dp: 5 }
    ],
    graph: { x: 'p0', y: 'p1', group: 'type' },
    hints: ['Velocity = card length ÷ time through the gate (0.100 m ÷ t).', 'Take right as positive: a glider moving left has a negative velocity.', 'Total momentum = m_A v_A + m_B v_B.', 'KE = ½ m v² for each glider; add them.', 'Video analysis: v = distance moved between two frames ÷ time between them (frames ÷ 60 s). Coefficient of restitution e = (v_B − v_A) ÷ u_A when B starts at rest.'],
    analyse: [
      { id: 'cons', q: 'Use three of your results to show whether total momentum is conserved.', marks: 3, lines: 4, points: [
        { re: [/\d\.\d+/], marks: 1, ok: 'Values used.', miss: 'Quote momentum values before and after.' },
        { re: [/same|equal|conserv|constant|within/], marks: 1, ok: 'Momentum conserved.', miss: 'Say that total momentum before equals total momentum after (within experimental error).' },
        { re: [/error|uncertain|small difference|friction|air resistance|timing/], marks: 1, ok: 'Small differences explained.', miss: 'Explain any small difference (timing error, a little friction).' }] },
      { id: 'ke', q: 'For a sticky collision with equal masses, what fraction of the kinetic energy is lost? Where does it go?', marks: 3, lines: 3, points: [
        { re: [/half|50 ?%|0\.5/], marks: 2, ok: 'Half is lost.', miss: 'Calculate KE before and after: with equal masses half of the kinetic energy is lost.' },
        { re: [/heat|thermal|sound|deform/], marks: 1, ok: 'To heat and sound.', miss: 'Say where it goes: heat (internal energy) and sound.' }] },
      { id: 'expl', q: 'In an explosion both gliders start at rest. What is the total momentum afterwards, and why do they move in opposite directions?', marks: 2, lines: 3, points: [
        { re: [/zero|0 kg|\b0\b/], marks: 1, ok: 'Total momentum zero.', miss: 'State the total momentum after is zero.' },
        { re: [/opposite|equal and opposite|cancel|third law/], marks: 1, ok: 'Equal and opposite momenta.', miss: 'Explain: their momenta are equal and opposite, so they cancel.' }] },
      { id: 'balls', q: 'Video analysis: a 16 g steel ball moving at 0.400 m/s hits a stationary 16 g ball. Afterwards A moves at 0.020 m/s and B at 0.380 m/s. Calculate the coefficient of restitution.', marks: 2, lines: 2, number: { value: 0.9, tol: 0.03, dp: 2, hint: 'e = speed of separation ÷ speed of approach = (0.380 − 0.020) ÷ 0.400.' } },
      { id: 'ict', q: 'Give two advantages of using video analysis (ICT) rather than a stopwatch to measure the velocities of the ball bearings.', marks: 2, lines: 3, points: [
        { re: [/frame|reaction time|human|precis|accura|resolution/], marks: 1, ok: 'No reaction time; precise timing from frames.', miss: 'For example: the frame rate gives precise times, with no human reaction time.' },
        { re: [/many|several|track|position|graph|replay|both balls|record|repeat|before and after/], marks: 1, ok: 'Tracks many positions, can be replayed.', miss: 'For example: it tracks both balls at many positions before and after, and the video can be replayed and checked.' }] }
    ],
    evaluate: [
      { id: 'imp', q: 'Suggest two reasons why momentum after was slightly less than before, and how to reduce them.', marks: 3, lines: 4, points: [
        { re: [/friction|air resistance|drag|not level|slope/], marks: 1, ok: 'Friction or slope.', miss: 'Mention friction/air resistance or a track that is not level.' },
        { re: [/timing|light gate|card length|measur/], marks: 1, ok: 'Measurement error.', miss: 'Mention timing or card-length measurement error.' },
        { re: [/level|spirit level|air supply|repeat|average|longer card|data logger/], marks: 1, ok: 'An improvement.', miss: 'Suggest an improvement: level the track, check the air supply, repeat and average.' }] }
    ],
    model: '<ul><li>One-dimensional collisions. Sticky: v = (m_A u_A + m_B u_B)/(m_A + m_B). Elastic: the standard elastic-collision equations. Explosion: a spring gives 0.050 J shared so that total momentum stays zero.</li><li>Ball bearings: coefficient of restitution 0.90 for bare steel balls (0 with Blu-Tack); speeds fall by about 3 % from rolling losses; video positions read to ±1 mm over about 10 frames at 60 fps (about ±1.5 % in each velocity).</li><li>A small friction loss (about 1 % of speed between the gates) and timing error (±0.2 ms on about 0.1–0.5 s) are included.</li></ul>',
    setup: setup
  };

  function setup(api) {
    api.stage.innerHTML = '<svg viewBox="0 0 420 220" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="Two gliders on an air track with light gates" id="mo-sv"></svg>';
    var sv = api.stage.querySelector('#mo-sv'), anim = null, raf = 0, xA = 60, xB = 230, res = null;
    function outcome() {
      var v = api.vals(), balls = v.kit === 'balls', type = balls && v.type === 'explode' ? 'elastic' : v.type, mA = balls ? v.gA / 1000 : v.mA, mB = balls ? v.gB / 1000 : v.mB, uA = type === 'explode' ? 0 : v.uA, vA, vB;
      if (type === 'stick') vA = vB = mA * uA / (mA + mB);
      else if (type === 'elastic') { var e = balls ? 0.9 : 1; vA = (mA - e * mB) / (mA + mB) * uA; vB = (1 + e) * mA / (mA + mB) * uA; }
      else { var E = 0.05; vB = Math.sqrt(2 * E * mA / (mB * (mA + mB))); vA = -mB * vB / mA; }
      var loss = balls ? 0.97 : 0.99;
      return { mA: mA, mB: mB, uA: uA, vA: vA * loss, vB: vB * loss, type: type, balls: balls };
    }
    function ball(x, m, c, lab) { var r = 5 + Math.cbrt(m) * 1.6; return '<circle cx="' + x + '" cy="' + (148 - r) + '" r="' + r + '" fill="' + c + '" stroke="#1f2937"/><circle cx="' + (x - r / 3) + '" cy="' + (148 - r * 1.35) + '" r="' + (r / 3) + '" fill="#fff" opacity=".55"/><text x="' + x + '" y="' + (lab === 'A' ? 112 - 2 * r : 128 - 2 * r) + '" text-anchor="middle" font-size="10" font-weight="700">' + lab + ' ' + m + ' g</text>'; }
    function glider(x, m, c, lab) { var w = 40 + m * 30; return '<rect x="' + (x - w / 2) + '" y="120" width="' + w + '" height="28" rx="5" fill="' + c + '"/><rect x="' + (x - 3) + '" y="100" width="6" height="20" fill="#111827"/><text x="' + x + '" y="139" text-anchor="middle" font-size="11" fill="#fff" font-weight="700">' + lab + ' ' + m.toFixed(1) + ' kg</text>'; }
    function draw() {
      var v = api.vals();
      if (v.kit === 'balls') {
        var hb = '<rect x="10" y="148" width="400" height="22" fill="#a16207"/><rect x="10" y="148" width="400" height="4" fill="#ca8a04"/>';
        for (var mm = 0; mm <= 380; mm += 20) hb += '<rect x="' + (20 + mm) + '" y="172" width="1" height="' + (mm % 100 ? 5 : 9) + '" fill="#334155"/>' + (mm % 100 ? '' : '<text x="' + (20 + mm) + '" y="192" font-size="9" text-anchor="middle">' + mm / 1000 + ' m</text>');
        hb += '<rect x="330" y="8" width="80" height="30" rx="6" fill="#0f172a"/><circle cx="346" cy="23" r="8" fill="#334155" stroke="#94a3b8"/><text x="384" y="27" font-size="10" fill="#e2e8f0" text-anchor="middle">60 fps</text>';
        hb += ball(xA, v.gA, '#94a3b8', 'A') + ball(xB, v.gB, '#64748b', 'B');
        if (res) hb += '<text x="12" y="30" font-size="13" fill="#334155">video: u_A = ' + res.uA.toFixed(3) + ' m/s</text><text x="12" y="50" font-size="13" fill="#334155">after: v_A = ' + res.vA.toFixed(3) + ', v_B = ' + res.vB.toFixed(3) + ' m/s</text>';
        sv.innerHTML = hb; return;
      }
      var h = '<rect x="10" y="148" width="400" height="14" rx="4" fill="#94a3b8"/>' + Array.from({ length: 20 }, function (_, i) { return '<circle cx="' + (20 + i * 20) + '" cy="155" r="1.5" fill="#334155"/>'; }).join('');
      h += '<rect x="140" y="80" width="6" height="70" fill="#334155"/><text x="143" y="74" text-anchor="middle" font-size="10">gate 1</text><rect x="320" y="80" width="6" height="70" fill="#334155"/><text x="323" y="74" text-anchor="middle" font-size="10">gate 2</text>';
      h += glider(xA, v.mA, '#2563eb', 'A') + glider(xB, v.mB, '#dc2626', 'B');
      if (res) h += '<text x="12" y="30" font-size="13" fill="#334155">before: u_A = ' + res.uA.toFixed(3) + ' m/s</text><text x="12" y="50" font-size="13" fill="#334155">after: v_A = ' + res.vA.toFixed(3) + ', v_B = ' + res.vB.toFixed(3) + ' m/s</text>';
      sv.innerHTML = h;
    }
    function run() {
      cancelAnimationFrame(raf); var o = outcome(), t = 0, last = performance.now(), hit = o.type === 'explode';
      xA = o.type === 'explode' ? 205 : 40; xB = 230 + (o.type === 'explode' ? 25 : 0); res = null;
      var vA = o.uA, vB = 0, wA = o.balls ? 2 * (5 + Math.cbrt(o.mA * 1000) * 1.6) : 40 + o.mA * 30, wB = o.balls ? 2 * (5 + Math.cbrt(o.mB * 1000) * 1.6) : 40 + o.mB * 30;
      if (o.type === 'explode') { vA = o.vA; vB = o.vB; }
      function step(now) {
        var dt = Math.min(0.04, (now - last) / 1000); last = now; t += dt;
        if (!hit && xA + wA / 2 >= xB - wB / 2) { hit = true; vA = o.vA; vB = o.vB; }
        xA += vA * dt * 200; xB += vB * dt * 200; draw();
        if (t < 4 && xA > -40 && xB < 460) raf = requestAnimationFrame(step);
        else { var nz = o.balls ? 0.03 : 0.006, noise = function (x) { return x * (1 + (Math.random() - 0.5) * nz); }; res = { uA: noise(o.uA), vA: noise(o.vA), vB: noise(o.vB) }; draw();
          var p0 = o.mA * res.uA, p1 = o.mA * res.vA + o.mB * res.vB, k0 = .5 * o.mA * res.uA * res.uA, k1 = .5 * o.mA * res.vA * res.vA + .5 * o.mB * res.vB * res.vB;
          api.readings([['p before', p0.toFixed(4) + ' kg m/s'], ['p after', p1.toFixed(4) + ' kg m/s'], ['KE before', k0.toFixed(5) + ' J'], ['KE after', k1.toFixed(5) + ' J']].concat(o.balls && o.type === 'elastic' && res.uA ? [['Restitution e', ((res.vB - res.vA) / res.uA).toFixed(2)]] : []));
          api.status(o.balls ? 'Video analysed (60 fps). Right is positive. Press Record to save these readings.' : 'Done. Right is positive. Press Record to save these readings.'); }
      }
      raf = requestAnimationFrame(step);
    }
    api.actions([
      { id: 'go', label: '▶ Launch', main: true, fn: run },
      { id: 'rec', label: '➕ Record', fn: function () {
        if (!res) { api.status('Launch first.'); return; } var o = outcome(), names = o.balls ? { stick: 'balls, sticky', elastic: 'balls, bare steel', explode: 'balls, bare steel' } : { stick: 'sticky', elastic: 'elastic', explode: 'explosion' };
        var p0 = o.mA * res.uA, p1 = o.mA * res.vA + o.mB * res.vB;
        api.record({ type: names[o.type], mA: o.mA, mB: o.mB, uA: +res.uA.toFixed(3), vA: +res.vA.toFixed(3), vB: +res.vB.toFixed(3), p0: +p0.toFixed(4), p1: +p1.toFixed(4), k0: +(.5 * o.mA * res.uA * res.uA).toFixed(5), k1: +(.5 * o.mA * res.vA * res.vA + .5 * o.mB * res.vB * res.vB).toFixed(5) }); } }
    ]);
    api.onChange = function () { cancelAnimationFrame(raf); res = null; xA = 60; xB = 230; draw(); };
    api.onShow = draw;
    api.status('Set the masses and type, then Launch.');
    draw();
  }
})();
