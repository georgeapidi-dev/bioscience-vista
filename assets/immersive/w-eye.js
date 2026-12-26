/* EduZella Immersive: the human eye. A simplified "reduced eye" with typical teaching values: the unfocused lens system has 58.8 D, and the lens can add up to 4 D.
   Differences in eyeball length and the focusing error are drawn larger than life so that they can be seen. Author: EduZella. */
(function () {
var T = THREE, O = {}, LX = 0.8, st = { d: 8, light: 50, eye: 0, corr: 0 }, R = null, cvE = null;
var DIST = [0.1, 0.15, 0.2, 0.25, 0.33, 0.5, 1, 2, 6], EYE = [['Normal eye', 1.70], ['Short sight', 1.77], ['Long sight', 1.63]], CORR = [['No glasses', 0], ['Diverging lens, −2.5 D', -2.5], ['Converging lens, +2.5 D', 2.5]];
function dl(u) { return u >= 6 ? '6 m (far away)' : u >= 1 ? u + ' m' : Math.round(u * 100) + ' cm'; }
function calc() {
  var r = EYE[st.eye][1], Pmin = 100 / 1.7, Pc = CORR[st.corr][1], u = DIST[st.d], need = 100 / r + 1 / u - Pc, P = Math.max(Pmin, Math.min(Pmin + 4, need)), den = P + Pc - 1 / u, v = den > 0 ? 100 / den : 99;
  return { r: r, P: P, acc: P - Pmin, v: v, sharp: Math.abs(need - P) < 0.06, front: v < r, pupil: 8 - 6 * st.light / 100, u: u, Pc: Pc };
}
function update() {
  if (!O.ball) return; var c = R = calc(), k = c.r / 1.7, xr = LX - 3.3 * (1 + 3 * (k - 1)), sx = (1.45 - xr + 0.06) / 4; O.ball.scale.x = sx; O.ball.position.x = 1.45 - 2 * sx; O.xr = xr;
  O.lens.scale.set(0.3 + 0.07 * c.acc, 1, 1); O.cil.scale.setScalar(1 - 0.045 * c.acc); var pr = c.pupil / 8 * 0.56; O.iris.geometry.dispose(); O.iris.geometry = new T.RingGeometry(pr, 1.16, 48); O.iris.geometry.rotateY(Math.PI / 2);
  O.gl.forEach(function (g, i) { g.visible = i + 1 === st.corr; });
  var xf = xr + Math.max(-1.7, Math.min(2.3, (c.r - c.v) / 1.7 * 3.3 * 6)); if (c.sharp) xf = xr; var far = c.u >= 6, ox = far ? 8.5 : 3.7 + Math.min(c.u, 2) * 2.2, p = O.rays.geometry.attributes.position, n = 0, blur = 0;
  function seg(a, b, c2, d) { p.setXYZ(n++, a, b, 0); p.setXYZ(n++, c2, d, 0); }
  [-1, -0.5, 0, 0.5, 1].forEach(function (q) { var h = q * pr * 0.92, yr = h * (xr - xf) / (LX - xf); seg(ox, far ? h : 0, LX, h); if (xf > xr) { seg(LX, h, xf, 0); seg(xf, 0, xr, yr); } else { seg(LX, h, xr, yr); seg(xr, yr, xr, yr); } blur = Math.max(blur, Math.abs(yr)); });
  p.needsUpdate = true; O.obj.position.x = far ? 7.6 : ox; O.obj.visible = true; O.spot.position.set(xr + 0.03, 0, 0); O.spot.scale.setScalar(Math.max(0.05, blur) * 1.1 + 0.02); c.blur = c.sharp ? 0 : blur; spots[4].p[0] = xr + 0.6; spots[5].p[0] = xr + 0.08; spots[6].p[0] = xr - 0.55; chart();
}
function chart() {   // what the person sees
  if (!cvE || !cvE.isConnected || !R) return; var x = cvE.getContext('2d'), W = cvE.width, H = cvE.height, b = R.blur * 26, lum = 0.55 + 0.45 * st.light / 100; x.filter = 'none'; x.fillStyle = 'rgb(' + [248, 250, 252].map(function (v) { return Math.round(v * lum); }).join() + ')'; x.fillRect(0, 0, W, H); x.filter = b > 0.3 ? 'blur(' + b.toFixed(1) + 'px)' : 'none'; x.fillStyle = '#10203c'; x.textAlign = 'center'; x.font = '700 96px system-ui'; x.fillText('E Z', W / 2, 104); x.font = '700 44px system-ui'; x.fillText('L E A R N', W / 2, 164); x.font = '700 24px system-ui'; x.fillText('s c i e n c e   2 0 2 6', W / 2, 204); x.filter = 'none';
}
var spots = [
  ['Cornea', [1.9, 0.3, 0], [5.2, 1.2, 4.6], 'The clear front of the eye. It bends light the most: about two thirds of the focusing is done here, before the light reaches the lens.'],
  ['Iris and pupil', [1.12, 0.85, 0], [4.8, 1.6, 3.6], 'The iris is a ring of muscle, and the pupil is the hole in its middle. In bright light circular muscles contract and the pupil narrows to about 2 mm. In dim light radial muscles contract and it widens to about 8 mm. This is a reflex, and it protects the retina.'],
  ['Lens', [0.8, 0, 0.4], [2.6, 0.9, 4.4], 'A clear, elastic lens does the fine focusing. It becomes fatter to focus on near objects and thinner for distant ones. This is called accommodation.'],
  ['Ciliary muscle', [0.8, 1.05, 0], [2.4, 2, 4.2], 'A ring of muscle round the lens, joined to it by suspensory ligaments. When the muscle contracts the ring gets smaller, the ligaments slacken, and the lens springs into a fatter shape.'],
  ['Retina', [-1.2, -1.4, -0.2], [0.6, -0.2, 5], 'The light-sensitive layer. Rod cells work in dim light and give no colour. Cone cells need brighter light and give colour vision. The image on the retina is upside down; the brain turns it over.'],
  ['Fovea', [-2.4, 0.05, 0], [-0.6, 0.7, 4.6], 'A small pit packed with cone cells, right where light from the thing you look at is focused. Vision is sharpest here.'],
  ['Optic nerve', [-3, -0.5, 0], [-1.6, -0.4, 5], 'Carries impulses from the retina to the brain. Where it leaves the eye there are no rods or cones: the blind spot.'],
  ['Sclera', [-0.6, 2, -0.1], [1, 3, 5.2], 'The tough white outer coat. It keeps the shape of the eyeball. Under it, the dark choroid supplies blood and stops light reflecting inside the eye.']
].map(function (s) { return { n: s[0], p: s[1], cam: s[2], look: [s[1][0] * 0.7, s[1][1] * 0.6, 0], t: s[3] }; });
function chips(b, U, list, key, done) { var q = U.btns(b, list.map(function (x, i) { return [x[0], function () { st[key] = i; m(); update(); if (done) done(); }]; })); function m() { [].forEach.call(q, function (c, i) { c.setAttribute('aria-pressed', String(i === st[key])); }); } m(); }
function sliders(b, U, done) {
  U.slider(b, 'Look at an object', 0, 8, st.d, 1, function (v) { return dl(DIST[v]); }, function (v) { st.d = v; update(); if (done) done(); });
  chips(b, U, EYE, 'eye', done); chips(b, U, CORR, 'corr', done);
}
function see(b, U) { cvE = U.el('canvas'); cvE.width = 480; cvE.height = 230; cvE.style.cssText = 'width:100%;border-radius:12px;display:block'; cvE.setAttribute('role', 'img'); cvE.setAttribute('aria-label', 'What this eye sees: letters that are sharp or blurred'); b.appendChild(U.el('p', 'mute', 'What this eye sees:')); b.appendChild(cvE); chart(); }
VFE.world('eye', {
  title: 'The eye', alt: 'A human eye in 3D, cut open to show the cornea, iris, lens, retina and optic nerve, with rays of light meeting on the retina.', vr: { s: 4, p: [0.5, -5.2, 8] },
  q: 'How does one eye focus on a page in your hand and then on a distant mountain?', intro: 'A camera focuses by moving its lens. Your eye cannot do that. You are looking into a human eye that has been cut open. Light from an object enters at the front and must meet exactly on the retina at the back. Your job is to find out how the eye changes its focus, and what goes wrong in short and long sight.', hint: 'Look at the shape of the lens when the object is near, and again when it is far.',
  how: 'Move the object nearer and further and watch the lens and the rays. Change the light, the eye and the glasses. Tap a number to study it.',
  hud: function () { var c = R || calc(); return [['Lens power', c.P.toFixed(1) + ' D'], ['Pupil', c.pupil.toFixed(1) + ' mm'], ['Image', c.sharp ? 'sharp' : c.front ? 'blurred: focus in front' : 'blurred: focus behind']]; }, sound: function (C, n) { n('lowpass', 180, 0.5, 0.15, 0.25); },
  build: function (E) {
    var S = E.scene, i; O = {}; st = { d: 8, light: 50, eye: 0, corr: 0 }; cvE = null;
    S.background = E.canvas(16, 256, function (x, W, H) { var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#16324e'); g.addColorStop(0.6, '#0b1b34'); g.addColorStop(1, '#0a1124'); x.fillStyle = g; x.fillRect(0, 0, W, H); }); S.fog = new T.Fog(0x0b1b34, 18, 50);
    E.env(0xc4dcf5, 0x54749c, 0x151d30, [[5, 8, 6, 8, 5, 7], [-8, 4, 5, 3, 7, 4]]); S.add(new T.HemisphereLight(0xe2efff, 0x232d44, 0.55)); E.sun(0xfff3e2, 1.1, [3, 9, 8], 8);
    function pm(o) { return new T.MeshPhysicalMaterial(Object.assign({ roughness: 0.35, clearcoat: 0.5, clearcoatRoughness: 0.3, side: T.DoubleSide }, o)); }
    function shell(r, t0, t1, mat, par) { var P = []; for (var k = 0; k <= 40; k++) { var t = t0 + (t1 - t0) * k / 40; P.push(new T.Vector2(Math.max(0.0001, r * Math.sin(t)), r * Math.cos(t))); } var g = new T.LatheGeometry(P, 56, Math.PI / 2, Math.PI); g.rotateZ(-Math.PI / 2); return E.mesh(g, mat, null, par, false); }
    O.ball = new T.Group(); S.add(O.ball); shell(2, 0.62, Math.PI, pm({ color: 0xf4f1ea, roughness: 0.6 }), O.ball); shell(1.94, 0.62, Math.PI, pm({ color: 0x5a2a22 }), O.ball); shell(1.9, 0.75, Math.PI, pm({ color: 0xf0946a, roughness: 0.5 }), O.ball);
    var cut = new T.RingGeometry(1.9, 2, 64, 1, 0.62, 2 * Math.PI - 1.24); E.mesh(cut, new T.MeshBasicMaterial({ color: 0xfdfbf6, side: T.DoubleSide }), null, O.ball, false).rotation.z = Math.PI;
    var on = E.cyl(0.3, 0.34, 1.5, pm({ color: 0xf0e2a8, roughness: 0.6 }), [-2.6, -0.5, 0], O.ball, 24); on.rotation.z = Math.PI / 2 + 0.22; E.mesh(new T.SphereGeometry(0.09, 16, 12), new T.MeshBasicMaterial({ color: 0xffe14a }), [-1.87, 0, 0], O.ball, false); E.mesh(new T.SphereGeometry(0.2, 18, 12), pm({ color: 0xfbe9c0 }), [-1.82, -0.42, 0], O.ball, false);
    var F = new T.Group(); S.add(F); var co = shell(1.25, 0, 1.193, new T.MeshPhysicalMaterial({ color: 0xcfe9ff, transparent: true, opacity: 0.3, roughness: 0.03, side: T.DoubleSide, depthWrite: false }), F); co.position.x = 0.62;
    O.iris = E.mesh(new T.RingGeometry(0.3, 1.16, 48), pm({ color: 0x7a4a22, roughness: 0.6 }), [1.12, 0, 0], F, false); O.lens = E.mesh(new T.SphereGeometry(0.66, 40, 28), new T.MeshPhysicalMaterial({ color: 0xe8f6ff, transparent: true, opacity: 0.55, roughness: 0.02, clearcoat: 1 }), [LX, 0, 0], F, false);
    O.cil = new T.Group(); O.cil.position.x = LX; F.add(O.cil); var to = E.mesh(new T.TorusGeometry(1.02, 0.13, 14, 60), pm({ color: 0xd9728a }), null, O.cil, false); to.rotation.y = Math.PI / 2; var lg = new T.RingGeometry(0.62, 0.95, 48); lg.rotateY(Math.PI / 2); E.mesh(lg, new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.22, side: T.DoubleSide, depthWrite: false }), null, O.cil, false);
    O.gl = [-1, 1].map(function (s) { var g = E.mesh(new T.SphereGeometry(1, 36, 24), new T.MeshPhysicalMaterial({ color: s > 0 ? 0xa5f3fc : 0xc7d2fe, transparent: true, opacity: 0.45, roughness: 0.03 }), [3, 0, 0], null, false); g.scale.set(s > 0 ? 0.16 : 0.08, 1.05, 1.05); return g; });
    var rg = new T.BufferGeometry(); rg.setAttribute('position', new T.BufferAttribute(new Float32Array(30 * 3), 3)); O.rays = new T.LineSegments(rg, new T.LineBasicMaterial({ color: 0xffb02e, transparent: true, opacity: 0.95, depthTest: false })); O.rays.renderOrder = 4; O.rays.frustumCulled = false; S.add(O.rays);
    O.obj = E.mesh(new T.SphereGeometry(0.13, 20, 14), new T.MeshBasicMaterial({ color: 0xffb02e }), [7, 0, 0], null, false); O.spot = E.mesh(new T.SphereGeometry(1, 16, 12), new T.MeshBasicMaterial({ color: 0xfff3a0, transparent: true, opacity: 0.85, depthTest: false }), null, null, false); O.spot.scale.setScalar(0.05); O.spot.renderOrder = 5;
    E.view([2.6, 1.6, 9.4], [0.8, 0, 0], 2.2, 22); update();
  },
  spots: spots, controls: function (b, E, U) { sliders(b, U); U.slider(b, 'Light level', 0, 100, st.light, 10, function (v) { return v + '%'; }, function (v) { st.light = v; update(); }); see(b, U); b.appendChild(U.el('p', 'mute', 'Orange lines are rays of light from the object. The yellow patch shows where they land on the retina: a small dot is a sharp image. Differences in eyeball length and the focusing error are drawn larger than life.')); },
  onstep: function (k) { if (k !== 'explore' && k !== 'test') cvE = null; },
  testTitle: 'Measure how the eye focuses', testText: 'Start with the normal eye and no glasses. Record the lens power at each distance, from 6 m down to 10 cm, and find the nearest point at which the image is still sharp. Then test short sight and long sight, without glasses and with them.', model: 'A simplified eye with typical values. The lens system is 58.8 D when relaxed, and the lens can add up to 4 D, as in a young adult. A child can add more, and from about 45 years the lens is stiffer and adds less. D is the dioptre, the unit of lens power: power = 1 ÷ focal length in metres.',
  test: function (b, E, U) {
    var tab; sliders(b, U); see(b, U);
    U.btns(b, [['Record', function () { var c = calc(); tab.add([EYE[st.eye][0] + (st.corr ? ', ' + (st.corr === 1 ? 'diverging' : 'converging') : ''), c.u, c.P.toFixed(1), c.sharp ? 'sharp' : c.front ? 'blurred, in front' : 'blurred, behind']); }, 1]]);
    tab = U.table(b, [['Eye', ''], ['Object distance', 'm'], ['Lens power', 'D'], ['Image', '']], null);
  },
  exp: ['Explain focusing and its faults', 'Use your results to explain how the eye focuses, and how glasses correct short and long sight.', ['The cornea and the lens refract light so that the rays meet on the retina.', 'For a near object the rays spread out more, so more bending is needed. The ciliary muscle contracts, the suspensory ligaments slacken and the lens becomes fatter and more powerful.', 'For a distant object the ciliary muscle relaxes, the ligaments pull tight and the lens is thin.', 'In short sight the eyeball is too long (or the lens too strong), so light from distant objects meets in front of the retina. A diverging lens corrects it.', 'In long sight the eyeball is too short (or the lens too weak), so light from near objects would meet behind the retina. A converging lens corrects it.']],
  chTitle: 'Challenge: the eye at work', chText: 'Use the model and your results.',
  challenge: function (b, E, U) { U.quiz(b, [
    ['You walk out of a dark room into bright sunlight. What happens in the iris?', ['Radial muscles contract and the pupil widens', 'Circular muscles contract and the pupil narrows', 'The lens becomes thinner'], 1, 'The pupil narrows to about 2 mm, so less light reaches the retina.', 'set the light level to 100% and watch the pupil.'],
    ['You look up from a book to a bird far away. What happens?', ['The ciliary muscle relaxes, the ligaments tighten and the lens becomes thinner', 'The ciliary muscle contracts and the lens becomes fatter', 'The cornea changes shape'], 0, 'A thinner lens is less powerful, which suits the nearly parallel rays from a distant object.', 'compare the lens at 25 cm and at 6 m.'],
    ['A student sees her book clearly, but the board is blurred. Which lens does she need?', ['A converging lens', 'A diverging lens', 'No lens can help'], 1, 'She is short-sighted. A diverging lens spreads the rays a little, so they meet further back, on the retina.', 'in short sight, light from far objects meets in front of the retina.'],
    ['In your results, what was the nearest distance at which the normal eye gave a sharp image?', ['10 cm', '25 cm', '1 m'], 1, 'At 25 cm the lens uses all of its extra 4 D. Nearer than that, the image is blurred. This distance is called the near point.', 'look for the last sharp reading in your table.'],
    ['Many people need reading glasses after the age of about 45. Why?', ['The eyeball grows longer', 'The lens becomes less elastic, so it cannot become fat enough', 'The retina stops working'], 1, 'A stiffer lens can add less power, so the near point moves further away.', 'which part changes shape to focus on near objects?']]); },
  can: ['I can name the parts of the eye and state what each one does.', 'I can explain how the eye focuses on near and distant objects.', 'I can explain short sight and long sight and how lenses correct them.']
});
})();
