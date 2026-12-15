/* Projectile and motion laboratory: speed, angle, range and motion graphs · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  var g = 9.81;
  LABS.projectile = {
    id: 'projectile', title: 'Projectile laboratory: launch angle, range and motion graphs',
    tags: ['Physics', 'Kinematics', 'MYP 4–5', 'IGCSE', 'IB DP', 'A Level', 'Kenya CBE'],
    background: '<p><b>Kinematics</b> describes motion with displacement s, velocity v, acceleration a and time t. For constant acceleration: v = u + at, s = ut + ½at², v² = u² + 2as.</p>' +
      '<p>A <b>projectile</b> moves sideways and up or down at the same time, and the two motions are <b>independent</b>. Ignoring air resistance, the horizontal velocity u cos θ stays constant, while the vertical velocity changes at g = 9.81 m/s² downwards. The path is a <b>parabola</b>.</p>' +
      '<p>Launched from ground level, the time of flight is t = 2u sin θ ÷ g and the range is R = u² sin 2θ ÷ g, greatest at 45°. On a <b>velocity–time graph</b> the gradient is the acceleration and the area is the displacement.</p>',
    objectives: ['Measure range, maximum height and time of flight for different launch speeds and angles.', 'Find the angle that gives the greatest range.', 'Use the equations of motion and check them against the measurements.', 'Read horizontal and vertical velocity–time graphs.'],
    rq: 'How do the launch angle and the launch speed affect the range of a projectile?',
    hypPrompt: 'Predict which launch angle gives the longest range. If you double the launch speed, what happens to the range?',
    hypothesis: { marks: 2, points: [
      { re: [/45/], marks: 1, ok: '45°.', miss: 'Predict the best angle.' },
      { re: [/four|4 ?times|quadruple|square/], marks: 1, ok: 'Range × 4.', miss: 'What does doubling the speed do? (R depends on u².)' }] },
    variables: { iv: 'launch angle (°), then launch speed (m/s)', dv: 'range (m)', cv: ['launch from ground level', 'the same ball', 'the same launch speed while the angle changes', 'no wind'] },
    apparatus: ['Spring-loaded ball launcher with angle scale', 'Tennis or ping-pong ball', 'Tape measure (20 m)', 'Carbon paper on the landing area to mark the spot', 'Video camera or light gates to measure the launch speed'],
    safety: ['Never aim the launcher at anyone; stand behind it.', 'Clear the landing area before each launch.'],
    method: ['Set the launch speed and angle.', 'Press <b>Launch</b>. The landing spot, highest point and flight time are measured.', 'Press <b>Record</b>.', 'Keep the speed fixed and change the angle from 10° to 80° in 10° steps (and 45°).', 'Then keep the angle at 45° and change the speed. Try air resistance on for a real ball.'],
    controls: [
      { id: 'u', label: 'Launch speed', type: 'range', min: 4, max: 20, step: 1, value: 10, unit: 'm/s' },
      { id: 'th', label: 'Launch angle', type: 'range', min: 5, max: 85, step: 5, value: 45, unit: '°' },
      { id: 'air', label: 'Air resistance', type: 'select', value: 'off', options: [['off', 'Off (ideal)'], ['on', 'On (tennis ball)']] }
    ],
    columns: [
      { key: 'set', label: 'Set-up', num: false, group: true }, { key: 'u', label: 'Speed u', unit: 'm/s', dp: 0 }, { key: 'th', label: 'Angle', unit: '°', dp: 0 },
      { key: 'R', label: 'Range', unit: 'm', dp: 2 }, { key: 'H', label: 'Max height', unit: 'm', dp: 2 }, { key: 'T', label: 'Time of flight', unit: 's', dp: 2 }
    ],
    graph: { x: 'th', y: 'R', group: 'set' },
    hints: ['Split the launch velocity: horizontal u cos θ, vertical u sin θ.', 'At the top the vertical velocity is zero; the horizontal velocity is unchanged.', 'Range = horizontal velocity × time of flight.', 'Complementary angles (30° and 60°) give the same range without air resistance.'],
    analyse: [
      { id: 'best', q: 'Which angle gave the greatest range? Which pairs of angles gave the same range?', marks: 2, lines: 3, points: [
        { re: [/45/], marks: 1, ok: '45°.', miss: 'Give the best angle.' },
        { re: [/30.{0,20}60|60.{0,20}30|20.{0,20}70|70.{0,20}20|10.{0,20}80|add up to 90|complementary/], marks: 1, ok: 'Complementary angles match.', miss: 'Name a pair, such as 30° and 60°.' }] },
      { id: 'R', q: 'Calculate the range of a ball launched at 12 m/s at 30° from ground level, with no air resistance.', marks: 3, lines: 3, number: { value: 12.71, tol: 0.02, unit: 'm', dp: 2, hint: 'R = u² sin 2θ ÷ g.' } },
      { id: 'top', q: 'At the highest point, what are the horizontal and vertical velocity of the ball? Explain.', marks: 2, lines: 3, points: [
        { re: [/vertical.{0,30}(zero|0)|(zero|0).{0,30}vertical/], marks: 1, ok: 'Vertical velocity zero.', miss: 'Give the vertical velocity at the top.' },
        { re: [/horizontal.{0,40}(same|constant|unchanged|u ?cos|not change)/], marks: 1, ok: 'Horizontal velocity unchanged.', miss: 'Give the horizontal velocity: it stays u cos θ, as no horizontal force acts.' }] }
    ],
    evaluate: [
      { id: 'air', q: 'Compare the range with air resistance on and off. How does air resistance change the best angle and the shape of the path?', marks: 3, lines: 4, points: [
        { re: [/shorter|less|smaller|reduc/], marks: 1, ok: 'Range shorter.', miss: 'Compare the ranges.' },
        { re: [/(less|lower|smaller) than 45|below 45|about 4\d|3\d ?°/], marks: 1, ok: 'Best angle below 45°.', miss: 'Say what happens to the best angle.' },
        { re: [/not (symmetric|a parabola)|steeper (on the way )?down|falls (more )?steeply|asymmetric|lopsided/], marks: 1, ok: 'Path no longer symmetrical.', miss: 'Describe the path: it falls more steeply than it rises.' }] },
      { id: 'err', q: 'Give two sources of error in measuring the range of a real launcher, and how to reduce them.', marks: 2, lines: 3, points: [
        { re: [/landing|where it (lands|hits)|bounce|carbon paper|mark/], marks: 1, ok: 'Finding the landing point.', miss: 'For example: the landing point is hard to judge; use carbon paper.' },
        { re: [/speed (varies|not the same)|spring|repeat|average|wind|angle (reading|scale)|height of launch/], marks: 1, ok: 'A second source.', miss: 'For example: the launch speed varies, so repeat and average.' }] }
    ],
    model: '<ul><li>No air resistance: x = u cos θ · t, y = u sin θ · t − ½ g t², g = 9.81 m/s², launched from ground level.</li><li>Air resistance (on): quadratic drag, F = k v² with k/m = 0.012 per m (a tennis ball), solved step by step every 1 ms. Measurements to ±1 cm and ±0.01 s.</li></ul>',
    setup: setup
  };

  function fly(u, th, air) {   // returns the path [[t,x,y,vx,vy]], range, max height, time
    var r = th * Math.PI / 180, vx = u * Math.cos(r), vy = u * Math.sin(r), x = 0, y = 0, t = 0, dt = 0.001, k = air ? 0.012 : 0, H = 0, P = [[0, 0, 0, vx, vy]], step = 0;
    while (true) { var v = Math.sqrt(vx * vx + vy * vy); vx += -k * v * vx * dt; vy += (-g - k * v * vy) * dt; x += vx * dt; y += vy * dt; t += dt; if (y > H) H = y; if (++step % 20 === 0) P.push([t, x, y, vx, vy]); if (y < 0) break; }
    return { P: P, R: x, H: H, T: t };
  }
  function setup(api) {
    var raf = 0, res = null, ghost = [];
    api.stage.innerHTML = '<svg viewBox="0 0 420 280" style="width:100%;height:auto;background:linear-gradient(#e0f2fe,#f8fafc);border-radius:12px" role="img" aria-label="Projectile path with velocity–time graphs" id="pj-sv"></svg>';
    var sv = api.stage.querySelector('#pj-sv');
    function draw(f) {
      var v = api.vals(), maxR = 20 * 20 / g * 1.05, sx = 380 / Math.max(12, maxR * (v.u / 20) * 1.1), X = function (x) { return 20 + x * sx; }, Y = function (y) { return 170 - y * sx; }, h = '';
      h += '<defs><linearGradient id="pj-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bae6fd"/><stop offset="1" stop-color="#f0f9ff"/></linearGradient><linearGradient id="pj-gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4ade80"/><stop offset="1" stop-color="#15803d"/></linearGradient><radialGradient id="pj-b" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#f97316"/><stop offset="1" stop-color="#7c2d12"/></radialGradient></defs><rect x="0" y="0" width="420" height="170" fill="url(#pj-sky)"/><rect x="0" y="170" width="420" height="20" fill="url(#pj-gr)"/>';
      for (var m = 0; m * sx < 390; m += (sx < 15 ? 5 : 2)) h += '<line x1="' + X(m) + '" y1="170" x2="' + X(m) + '" y2="176" stroke="#15803d"/><text x="' + (X(m) - 4) + '" y="186" font-size="8">' + m + '</text>';
      ghost.forEach(function (gp) { h += '<polyline points="' + gp.map(function (p) { return X(p[1]).toFixed(1) + ',' + Y(p[2]).toFixed(1); }).join(' ') + '" fill="none" stroke="#cbd5e1" stroke-width="1.5"/>'; });
      if (res) { var n = Math.max(1, Math.round(res.P.length * f)), pts = res.P.slice(0, n), p = pts[pts.length - 1];
        h += '<polyline points="' + pts.map(function (q) { return X(q[1]).toFixed(1) + ',' + Y(q[2]).toFixed(1); }).join(' ') + '" fill="none" stroke="#2563eb" stroke-width="2"/><circle cx="' + X(p[1]) + '" cy="' + Y(Math.max(0, p[2])) + '" r="5" fill="url(#pj-b)" filter="url(#vg-shadow)" stroke="#a16207"/>';
        // velocity–time graphs
        var gx = 20, gw = 180, T = res.T, top = Math.max(v.u, 1), gy = 200, gh = 70;
        h += '<rect x="' + gx + '" y="' + gy + '" width="' + gw + '" height="' + gh + '" fill="#fff" stroke="#cbd5e1"/><rect x="' + (gx + 200) + '" y="' + gy + '" width="' + gw + '" height="' + gh + '" fill="#fff" stroke="#cbd5e1"/>';
        h += '<line x1="' + (gx + 200) + '" y1="' + (gy + gh / 2) + '" x2="' + (gx + 380) + '" y2="' + (gy + gh / 2) + '" stroke="#e2e8f0"/>';
        h += '<polyline points="' + pts.map(function (q) { return (gx + q[0] / T * gw).toFixed(1) + ',' + (gy + gh - q[3] / top * gh * .9).toFixed(1); }).join(' ') + '" fill="none" stroke="#16a34a" stroke-width="2"/>';
        h += '<polyline points="' + pts.map(function (q) { return (gx + 200 + q[0] / T * gw).toFixed(1) + ',' + (gy + gh / 2 - q[4] / top * gh * .45).toFixed(1); }).join(' ') + '" fill="none" stroke="#dc2626" stroke-width="2"/>';
        h += '<text x="' + gx + '" y="' + (gy - 4) + '" font-size="10" fill="#16a34a">horizontal velocity vₓ against t</text><text x="' + (gx + 200) + '" y="' + (gy - 4) + '" font-size="10" fill="#dc2626">vertical velocity v_y against t</text>'; }
      h += '<text x="250" y="20" font-size="12" font-weight="700">u = ' + v.u + ' m/s · θ = ' + v.th + '°' + (v.air === 'on' ? ' · air on' : '') + '</text>';
      sv.innerHTML = h;
    }
    function launch() {
      cancelAnimationFrame(raf); var v = api.vals(); res = fly(v.u, v.th, v.air === 'on'); var t0 = performance.now(), dur = res.T * 1000 / (window.BV_SIMSPEED || 1);
      (function step(now) { var f = Math.min(1, (now - t0) / dur); draw(f); if (f < 1) raf = requestAnimationFrame(step); else {
        api.readings([['Range', res.R.toFixed(2) + ' m'], ['Max height', res.H.toFixed(2) + ' m'], ['Time of flight', res.T.toFixed(2) + ' s']]); api.status('Landed ' + res.R.toFixed(2) + ' m away. Press Record.'); } })(t0);
    }
    api.actions([
      { id: 'go', label: '🚀 Launch', main: true, fn: launch },
      { id: 'rec', label: '➕ Record', fn: function () { if (!res) { api.status('Launch first.'); return; } var v = api.vals(); ghost.push(res.P); if (ghost.length > 8) ghost.shift();
        api.record({ set: (v.air === 'on' ? 'Air resistance' : 'No air resistance') + ', ' + v.u + ' m/s', u: v.u, th: v.th, R: +(res.R + (Math.random() - 0.5) * 0.02).toFixed(2), H: +res.H.toFixed(2), T: +res.T.toFixed(2) }); } },
      { id: 'clr', label: '🧹 Clear old paths', fn: function () { ghost = []; draw(1); } }
    ]);
    api.onChange = function () { cancelAnimationFrame(raf); res = null; draw(0); };
    api.onShow = function () { draw(res ? 1 : 0); };
    api.status('Set the speed and angle, then launch. Earlier paths stay in grey for comparison.');
    draw(0);
  }
})();
