/* EduZella Immersive: projectile motion. Without air resistance the path follows the equations of motion with g = 9.81 m s⁻².
   With air resistance the path is worked out step by step for a tennis ball (drag proportional to speed squared, k = 0.020 per metre): a model. Author: EduZella. */
(function () {
var T = THREE, O = {}, S = 0.2, X0 = -10, G = 9.81, KD = 0.02, u = 20, an = 45, h0 = 0, air = false, arrows = true, fly = false, t = 0, cur = null, last = null, rec = null;
function sim() {
  var a = an * Math.PI / 180, vx = u * Math.cos(a), vy = u * Math.sin(a), P = [], x = 0, y = h0, tt = 0, H = h0, dt = 0.002, n = 0;
  if (!air) { var tf = (vy + Math.sqrt(vy * vy + 2 * G * h0)) / G; for (var i = 0; i <= 240; i++) { tt = tf * i / 240; P.push([tt, vx * tt, h0 + vy * tt - 0.5 * G * tt * tt, vx, vy - G * tt]); } P[240][2] = 0; return { tf: tf, R: vx * tf, H: h0 + vy * vy / (2 * G), P: P }; }
  P.push([0, 0, y, vx, vy]);
  while (n < 20000) { var sp = Math.hypot(vx, vy), ax = -KD * sp * vx, ay = -G - KD * sp * vy, mx = vx + ax * dt / 2, my = vy + ay * dt / 2, ms = Math.hypot(mx, my), nx = x + mx * dt, ny = y + my * dt; if (ny < 0) { var f = y / (y - ny); x += mx * dt * f; tt += dt * f; vx += -KD * ms * mx * dt * f; vy += (-G - KD * ms * my) * dt * f; P.push([tt, x, 0, vx, vy]); break; } vx += -KD * ms * mx * dt; vy += (-G - KD * ms * my) * dt; x = nx; y = ny; tt += dt; H = Math.max(H, y); if (++n % 10 === 0) P.push([tt, x, y, vx, vy]); }
  return { tf: tt, R: x, H: H, P: P };
}
function at(c, tm) { var P = c.P, lo = 0, hi = P.length - 1; if (tm >= c.tf) return P[hi]; while (hi - lo > 1) { var m = (lo + hi) >> 1; if (P[m][0] <= tm) lo = m; else hi = m; } var a = P[lo], b = P[hi], f = (tm - a[0]) / (b[0] - a[0] || 1); return [tm, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f, a[3] + (b[3] - a[3]) * f, a[4] + (b[4] - a[4]) * f]; }
function sc(q) { return [X0 + q[1] * S, q[2] * S + 0.16, 0]; }
var spots = [
  ['Launcher', 'The launcher sets the speed and the angle of the ball at the start. After that, nothing pushes the ball forward. The only force on it is its weight (and air resistance, if you switch that on).'],
  ['A curved path', 'The path is a curve called a parabola. It is the result of two motions at the same time: steady motion sideways and accelerated motion up and down.'],
  ['Highest point', 'At the top, the vertical velocity is zero for an instant, but the ball is still moving sideways at its full horizontal velocity. Its acceleration is still 9.81 m s⁻² downwards.'],
  ['Horizontal velocity', 'No horizontal force acts on the ball, so its horizontal velocity stays the same for the whole flight: launch speed × cos(angle). Watch the blue arrow: its length does not change.'],
  ['Vertical velocity', 'Weight pulls the ball down, so its vertical velocity changes by 9.81 m s⁻¹ every second. The orange arrow shrinks on the way up, is zero at the top, and grows on the way down.'],
  ['Range', 'The range is the horizontal distance to the landing point: horizontal velocity × time of flight. A steep launch stays up longer but moves sideways slowly; a flat launch does the opposite.'],
  ['Equal time intervals', 'The dots mark the ball every quarter of a second. Sideways they are equally spaced. Up and down they are close together near the top, where the ball is slowest.'],
  ['Air resistance', 'A real ball is slowed by the air. The drag force acts against the motion and grows with the square of the speed. The path is then no longer a parabola: it is shorter and falls more steeply than it rises.']
].map(function (s) { return { n: s[0], t: s[1], p: [0, 0, 0], cam: [0, 4, 12], look: [0, 2, 0] }; });
function place() {
  var c = cur || sim(), A = [null, at(c, c.tf * 0.22), c.P.reduce(function (m, q) { return q[2] > m[2] ? q : m; }, c.P[0]), at(c, c.tf * 0.62), at(c, c.tf * 0.82), c.P[c.P.length - 1], at(c, c.tf * 0.42)];
  spots.forEach(function (s, i) { var p = i === 0 ? [X0 - 0.5, h0 * S + 0.95, 0] : i === 7 ? [8.5, 5.4, 0] : sc(A[i]); if (i === 3) p[1] += 0.5; if (i === 6) p[1] += 0.55; if (i === 5) p[1] = 0.55; s.p[0] = p[0]; s.p[1] = p[1]; s.p[2] = p[2]; s.cam = [p[0] * 0.75 + 0.6, p[1] + 2.6, 11.5]; s.look = [p[0] * 0.8, Math.max(1.4, p[1] * 0.8), 0]; });
}
function setup() {
  if (!O.ball) { cur = sim(); place(); if (O.sh) O.sh(0); return; }
  fly = false; t = 0; cur = sim(); var a = an * Math.PI / 180, b = sc(cur.P[0]); O.tower.scale.y = Math.max(0.02, h0 * S); O.tower.position.y = h0 * S / 2; O.gun.position.set(X0, h0 * S + 0.16, 0); O.gun.rotation.z = a; O.ball.position.set(b[0], b[1], b[2]);
  var pos = O.path.geometry.attributes.position; for (var i = 0; i < 241; i++) { var q = sc(at(cur, cur.tf * i / 240)); pos.setXYZ(i, q[0], q[1], q[2]); } pos.needsUpdate = true; O.path.geometry.setDrawRange(0, 0); O.dots.count = 0; O.flag.visible = false; O.ax.visible = O.ay.visible = false; place(); if (O.sh) O.sh(0);
}
function launch(tab) { if (fly) return; if (O.ball && cur && O.path.geometry.drawRange.count > 2) { O.ghost.geometry.attributes.position.copy(O.path.geometry.attributes.position); O.ghost.geometry.attributes.position.needsUpdate = true; O.ghost.visible = true; } setup(); rec = tab || null; if (!O.ball) { land(); return; } fly = true; if (O.sh) O.sh(0); var cx = X0 + cur.R * S / 2, hs = cur.H * S; O.E.fly([cx, 2 + hs * 0.45, Math.max(9, cur.R * S * 0.72 + 5 + hs * 0.6)], [cx, Math.max(1.2, hs * 0.42), 0]); }
function land() { fly = false; if (O.ball) { var e = sc(cur.P[cur.P.length - 1]); O.flag.position.set(e[0], 0, 0); O.flag.visible = true; O.ax.visible = O.ay.visible = false; } last = cur; if (O.sh) O.sh(1); if (rec) { rec.add([u + ' m/s' + (air ? ', with air' : ''), an, h0, cur.tf.toFixed(2), cur.R.toFixed(1), cur.H.toFixed(1)]); rec = null; } }
function controls(b, U, tab) {
  U.slider(b, 'Launch speed', 5, 30, u, 1, function (v) { return v + ' m s⁻¹'; }, function (v) { u = v; setup(); });
  U.slider(b, 'Launch angle', 10, 80, an, 5, function (v) { return v + '°'; }, function (v) { an = v; setup(); });
  U.slider(b, 'Launch height', 0, 10, h0, 1, function (v) { return v + ' m'; }, function (v) { h0 = v; setup(); });
  var q = U.btns(b, [[tab ? 'Launch and record' : 'Launch', function () { launch(tab ? tab() : null); }, 1], ['Air resistance: off', function (x) { air = !air; lb(); setup(); }], ['Hide the velocity arrows', function () { arrows = !arrows; lb(); }]]);
  function lb() { q[1].textContent = air ? 'Air resistance: on (tennis ball)' : 'Air resistance: off'; q[2].textContent = arrows ? 'Hide the velocity arrows' : 'Show the velocity arrows'; } lb();
  var rd = U.reads(b, [['t', 'Time of flight'], ['r', 'Range'], ['h', 'Greatest height above the ground']]);
  O.sh = function (done) { q[0].disabled = fly; rd('t', done ? cur.tf.toFixed(2) + ' s' : fly ? 'in flight' : '–'); rd('r', done ? cur.R.toFixed(1) + ' m' : '–'); rd('h', done ? cur.H.toFixed(1) + ' m' : '–'); }; O.sh(0);
}
VFE.world('projectile', {
  title: 'Projectile motion', alt: 'A launcher on a marked field, in 3D. A ball flies in a curved path, with dots at equal times and arrows for its velocity.', vr: { s: 6, p: [0, -7.5, 14] },
  q: 'At what angle should you launch a ball to make it go as far as possible?', intro: 'A goalkeeper’s kick, a jet of water from a hose and a long jump all follow the same kind of curved path. Once the ball has left the launcher, the only force on it is its weight. Your job is to launch a ball at different speeds, angles and heights, measure where it lands, and find the rules behind the curve.', hint: 'Think of the motion as two separate parts: sideways and up and down. Which part does gravity change?',
  how: 'Set the speed, the angle and the height, then press Launch. Drag to look along the field. Tap a number to study it.',
  hud: function () { return [['Speed', u + ' m/s'], ['Angle', an + '°'], ['Range', last && !fly ? last.R.toFixed(1) + ' m' : '–']]; },
  sound: function (C, n) { n('bandpass', 500, 0.05, 0.3, 0.03); n('lowpass', 160, 0.2, 0.08, 0.2); },
  build: function (E) {
    var S3 = E.scene, i; O = { E: E }; u = 20; an = 45; h0 = 0; air = false; arrows = true; fly = false; last = null; rec = null;
    E.sky(0x2f7fd6, 0xa9d2f7, 0xd6e8d2); S3.fog = new T.Fog(0xcfe4f5, 60, 170); E.env(0x9cc8ff, 0xe4f0ff, 0x6a9a58, [[6, 12, 6, 8, 6, 9]]); S3.add(new T.HemisphereLight(0xdcecff, 0x5c8a4a, 0.75)); E.sun(0xfff4dc, 1.35, [-8, 18, 12], 26);
    var grass = E.canvas(256, 256, function (x, W, H) { for (var k = 0; k < 8; k++) { x.fillStyle = k % 2 ? '#4f9d52' : '#58a85a'; x.fillRect(k * 32, 0, 32, H); } for (k = 0; k < 2600; k++) { x.fillStyle = 'rgba(' + (40 + Math.random() * 50 | 0) + ',' + (120 + Math.random() * 60 | 0) + ',50,.35)'; x.fillRect(Math.random() * W, Math.random() * H, 2, 3); } }, [20, 14]);
    var gr = E.mesh(new T.PlaneGeometry(220, 150), new T.MeshStandardMaterial({ map: grass, roughness: 1 }), [0, 0, 0]); gr.rotation.x = -Math.PI / 2; gr.castShadow = false;
    function lab(txt, p, s, col) { var tx = E.canvas(256, 80, function (x, W, H) { x.font = '700 50px Inter,system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 8; x.strokeStyle = 'rgba(10,30,20,.7)'; x.strokeText(txt, W / 2, H / 2); x.fillStyle = col || '#ffffff'; x.fillText(txt, W / 2, H / 2); }), sp = new T.Sprite(new T.SpriteMaterial({ map: tx, transparent: true, depthWrite: false })); sp.scale.set(s * 3.2, s, 1); sp.position.set(p[0], p[1], p[2]); S3.add(sp); return sp; }
    var wm = new T.MeshBasicMaterial({ color: 0xffffff }); for (i = 0; i <= 110; i += 10) { var ln = E.mesh(new T.PlaneGeometry(0.07, 7), wm, [X0 + i * S, 0.012, 0], null, false); ln.rotation.x = -Math.PI / 2; lab(i + ' m', [X0 + i * S, 0.45, 3.9], 0.6); }
    var cl = E.mesh(new T.PlaneGeometry(22.1, 0.05), wm, [X0 + 11, 0.012, 0], null, false); cl.rotation.x = -Math.PI / 2;
    var dark = E.mat(0x2a3246, { metalness: 0.6, roughness: 0.35 }); O.tower = E.box(0.7, 1, 0.7, E.mat(0x8a95a8, { metalness: 0.4, roughness: 0.5 }), [X0, 0.5, 0]); O.gun = new T.Group(); S3.add(O.gun); var br = E.cyl(0.11, 0.13, 1.1, dark, [0.45, 0, 0], O.gun, 20); br.rotation.z = -Math.PI / 2; E.mesh(new T.SphereGeometry(0.2, 20, 14), dark, [0, 0, 0], O.gun);
    O.ball = E.mesh(new T.SphereGeometry(0.16, 24, 16), new T.MeshPhysicalMaterial({ color: 0xe5392f, roughness: 0.3, clearcoat: 0.6 }), [X0, 0.16, 0]);
    var pg = new T.BufferGeometry(); pg.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(241 * 3), 3)); O.path = new T.Line(pg, new T.LineBasicMaterial({ color: 0x14305c })); O.path.frustumCulled = false; S3.add(O.path);
    var gg = new T.BufferGeometry(); gg.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(241 * 3), 3)); O.ghost = new T.Line(gg, new T.LineBasicMaterial({ color: 0x14305c, transparent: true, opacity: 0.35 })); O.ghost.frustumCulled = false; O.ghost.visible = false; S3.add(O.ghost);
    O.dots = new T.InstancedMesh(new T.SphereGeometry(0.075, 10, 8), new T.MeshBasicMaterial({ color: 0xffe14a }), 40); O.dots.frustumCulled = false; O.dots.count = 0; S3.add(O.dots);
    O.ax = new T.ArrowHelper(new T.Vector3(1, 0, 0), new T.Vector3(), 1, 0x2f8cff, 0.28, 0.16); O.ay = new T.ArrowHelper(new T.Vector3(0, 1, 0), new T.Vector3(), 1, 0xff8a1e, 0.28, 0.16); S3.add(O.ax); S3.add(O.ay);
    O.flag = new T.Group(); S3.add(O.flag); E.cyl(0.03, 0.03, 1.5, E.mat(0xffffff), [0, 0.75, 0], O.flag, 8); var fg = E.mesh(new T.PlaneGeometry(0.6, 0.36), new T.MeshBasicMaterial({ color: 0xffd23a, side: T.DoubleSide }), [0.3, 1.3, 0], O.flag, false);
    setup(); E.view([-4.5, 4.4, 16.5], [-4.5, 2.3, 0], 6, 60); E.ctl.maxPolarAngle = Math.PI / 2 - 0.02;
    var m4 = new T.Matrix4(), dir = new T.Vector3();
    E.upd.push(function (dt) {
      if (!fly) return; t += Math.min(dt, 0.05); var q = at(cur, t), p = sc(q); O.ball.position.set(p[0], p[1], p[2]); O.path.geometry.setDrawRange(0, Math.max(2, Math.round(240 * Math.min(1, t / cur.tf)) + 1));
      var nd = Math.min(40, Math.floor(Math.min(t, cur.tf) / 0.25) + 1); for (var k = O.dots.count; k < nd; k++) { var d = sc(at(cur, k * 0.25)); O.dots.setMatrixAt(k, m4.makeTranslation(d[0], d[1], d[2])); } if (nd !== O.dots.count) { O.dots.count = nd; O.dots.instanceMatrix.needsUpdate = true; }
      O.ax.visible = O.ay.visible = arrows; if (arrows) { O.ax.position.set(p[0], p[1], p[2]); O.ay.position.set(p[0], p[1], p[2]); O.ax.setLength(Math.max(0.05, q[3] * 0.075), 0.28, 0.16); O.ay.setDirection(dir.set(0, q[4] >= 0 ? 1 : -1, 0)); O.ay.setLength(Math.max(0.05, Math.abs(q[4]) * 0.075), Math.min(0.28, Math.abs(q[4]) * 0.06), 0.16); }
      if (t >= cur.tf) land();
    });
  },
  spots: spots,
  controls: function (b, E, U) { controls(b, U, null); b.appendChild(U.el('p', 'mute', 'Yellow dots: the ball every 0.25 s. Blue arrow: horizontal velocity. Orange arrow: vertical velocity. The faint line is the flight before this one. Lines on the grass are 10 m apart.')); },
  onstep: function (k, E) { if (k === 'test' && E.home) E.fly(E.home[0], E.home[1]); },
  testTitle: 'Find how the angle changes the range', testText: 'Keep the speed and the height the same and launch at each angle from 10° to 80°. Find the angle with the greatest range, and compare angles that add up to 90°. Then try another speed, a launch from a height, or air resistance.', model: 'Without air resistance the readings are calculated from the equations of motion with g = 9.81 m s⁻², so they have no measurement error. With air resistance the path is a step-by-step model of a tennis ball.',
  test: function (b, E, U) {
    var tab; controls(b, U, function () { return tab; });
    tab = U.table(b, [['Launch', ''], ['Angle', '°'], ['Height', 'm'], ['Time of flight', 's'], ['Range', 'm'], ['Greatest height', 'm']], { x: 1, y: [4], by: 0, join: 1, x0: 0, x1: 90, xl: 'Launch angle / °', yl: 'Range / m' });
  },
  exp: ['Explain the path of a projectile', 'Explain the shape of the path and what your results show about the angle.', ['The horizontal and vertical motions are independent. Horizontally no force acts, so the velocity is constant. Vertically the weight gives an acceleration of 9.81 m s⁻² downwards.', 'Together these give a parabola. At the top the vertical velocity is zero, but the horizontal velocity is unchanged.', 'Range = horizontal velocity × time of flight. A steeper angle gives more time in the air but less horizontal velocity.', 'From ground level the range is greatest at 45°, and two angles that add up to 90° (such as 30° and 60°) give the same range.', 'Doubling the launch speed makes the range four times greater, because both the time of flight and the horizontal velocity double.', 'With air resistance the range is shorter, the path is not symmetrical, and the best angle is a little below 45°.']],
  chTitle: 'Challenge: predict the flight', chText: 'Use the launcher and your results. Ignore air resistance unless the question says otherwise.',
  challenge: function (b, E, U) { U.quiz(b, [
    ['From ground level, which launch angle gives the greatest range?', ['30°', '45°', '60°'], 1, 'At 45° the product of horizontal velocity and time of flight is greatest.', 'look at the top of your graph.'],
    ['Two balls are launched at the same speed from ground level, one at 30° and one at 60°. Compare their ranges.', ['They are the same', 'The ball at 60° goes further', 'The ball at 30° goes further'], 0, 'Angles that add up to 90° give the same range. The 60° ball goes higher and stays up longer, but moves sideways more slowly.', 'compare these two rows of your table.'],
    ['What is the velocity of the ball at the highest point of its path?', ['Zero', 'Vertical only', 'Horizontal only: the vertical part is zero'], 2, 'The ball is still moving sideways at its full horizontal velocity.', 'watch the two arrows at the top.'],
    ['What happens to the horizontal velocity during the flight?', ['It stays the same, because no horizontal force acts', 'It falls steadily', 'It rises, then falls'], 0, 'The weight acts vertically, so it cannot change the horizontal motion.', 'watch the blue arrow.'],
    ['A ball is launched from the ground at 20 m s⁻¹ at 30° to the horizontal. What is its time of flight? (g = 9.81 m s⁻²)', ['1.02 s', '2.04 s', '4.08 s'], 1, 'Vertical velocity = 20 × sin 30° = 10 m s⁻¹. Time up = 10 ÷ 9.81 = 1.02 s, and the same time down: 2.04 s.', 'set these values and launch.']]); },
  can: ['I can describe the horizontal and vertical motion of a projectile separately.', 'I can explain why 45° gives the greatest range from ground level.', 'I can calculate a time of flight and a range.']
});
})();
