/* EduZella Immersive: vectors in three dimensions (mathematics). Every value is calculated from the components. The arrow for a × b shows its direction only
   and is always drawn 3 units long. Mathematical axes, with z upwards, are drawn right-handed. Author: EduZella. */
(function () {
var T = THREE, O = {}, A = [3, 1, 2], B = [-1, 3, 1], keep = null, sum = true, cross = true, comp = true, th = 60;
function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
function len(a) { return Math.hypot(a[0], a[1], a[2]); }
function crs(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
function ang() { var la = len(A), lb = len(B); return la && lb ? Math.acos(Math.max(-1, Math.min(1, dot(A, B) / (la * lb)))) * 180 / Math.PI : null; }
function f2(v) { return String(Math.round(v * 100) / 100); }
function br(v) { return '(' + v.map(f2).join(', ') + ')'; }
function M(v) { return [v[0], v[2], -v[1]]; }
var TX = [['Vector a', 'A vector has a size and a direction. This one is a = (a₁, a₂, a₃): go a₁ along x, a₂ along y and a₃ up z. Its length is |a| = √(a₁² + a₂² + a₃²).'],
  ['Vector b', 'Vector b has its own three components. Change them with the sliders and watch the arrow move.'],
  ['a + b', 'To add two vectors, add their components. In the picture, a + b is the diagonal of the parallelogram with sides a and b: go along a, then along b.'],
  ['Angle and scalar product', 'The scalar product a · b = a₁b₁ + a₂b₂ + a₃b₃ is a number, not a vector. It also equals |a||b| cos θ, so it gives the angle between the vectors. It is zero when they are perpendicular.'],
  ['Vector product a × b', 'The vector product a × b is a vector at right angles to both a and b. Its direction follows the right-hand rule. Here the arrow shows the direction only: it is always drawn 3 units long.'],
  ['Components', 'The dashed lines drop from the tip of a to the x–y plane. They show its components: how far along x and y, and how far up z.'],
  ['Right-handed axes', 'These axes are right-handed. Curl the fingers of your right hand from x towards y, and your thumb points along z. Each square of the grid is 1 unit.'],
  ['Area of the parallelogram', '|a × b| = |a||b| sin θ. This is the area of the parallelogram with sides a and b. It is zero when the vectors are parallel.']];
var spots = TX.map(function (s, i) { return { n: s[0], t: s[1], p: [0, 0, 0], cam: [8, 6, 10], look: [0, 1, 0], off: function () { return (i === 2 && !sum) || ((i === 4 || i === 7) && (!cross || len(crs(A, B)) < 1e-6)) || (i === 5 && !comp); } }; });
function place() { var c = crs(A, B), lc = len(c) || 1, a = ang() || 0, la = len(A) || 1, lb = len(B) || 1, mid = [A[0] / la + B[0] / lb, A[1] / la + B[1] / lb, A[2] / la + B[2] / lb], lm = len(mid) || 1;
  [A, B, [A[0] + B[0], A[1] + B[1], A[2] + B[2]], mid.map(function (v) { return v / lm * 1.3; }), c.map(function (v) { return v / lc * 3; }), [A[0], A[1], 0], [6.4, 0, 0], [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2, (A[2] + B[2]) / 2]].forEach(function (v, i) { var p = M(v); spots[i].p[0] = p[0]; spots[i].p[1] = p[1] + (i === 5 || i === 6 ? 0.3 : 0.15); spots[i].p[2] = p[2]; spots[i].cam = [p[0] * 0.5 + 7, p[1] * 0.5 + 5.5, p[2] * 0.5 + 9]; spots[i].look = [p[0] * 0.6, p[1] * 0.6 + 0.6, p[2] * 0.6]; }); }
function draw() {
  place(); if (O.sh) O.sh(); if (!O.g) return; var g = O.g, Y = new T.Vector3(0, 1, 0);
  while (g.children.length) { var c = g.children[0]; g.remove(c); if (c.geometry && c.geometry !== O.cg && c.geometry !== O.kg) c.geometry.dispose(); }
  function V(v) { var p = M(v); return new T.Vector3(p[0], p[1], p[2]); }
  function arrow(v, mat, name, col) { var to = V(v), l = to.length(); if (l < 1e-6) return; var d = to.clone().normalize(), hd = Math.min(0.55, l * 0.35), s = new T.Mesh(O.cg, mat), k = new T.Mesh(O.kg, mat); s.scale.set(0.07, l - hd, 0.07); s.position.copy(d).multiplyScalar((l - hd) / 2); s.quaternion.setFromUnitVectors(Y, d); k.scale.set(0.2, hd, 0.2); k.position.copy(d).multiplyScalar(l - hd / 2); k.quaternion.setFromUnitVectors(Y, d); s.castShadow = k.castShadow = true; g.add(s); g.add(k); O.lab(name, to.clone().multiplyScalar(1 + 0.5 / l), g, 0.62, col); }
  function line(P, mat) { var ln = new T.Line(new T.BufferGeometry().setFromPoints(P), mat); if (mat.isLineDashedMaterial) ln.computeLineDistances(); g.add(ln); }
  var S = [A[0] + B[0], A[1] + B[1], A[2] + B[2]], cx = crs(A, B), lc = len(cx), a = ang();
  arrow(A, O.ma, 'a', '#7fb4ff'); arrow(B, O.mb, 'b', '#ffb07a');
  if (sum) { arrow(S, O.ms, 'a + b', '#7ee0a0'); line([V(A), V(S)], O.dash); line([V(B), V(S)], O.dash); }
  if (cross && lc > 1e-6) { arrow(cx.map(function (v) { return v / lc * 3; }), O.mc, 'a × b', '#c9a8ff'); var pg = new T.BufferGeometry().setFromPoints([new T.Vector3(), V(A), V(S), new T.Vector3(), V(S), V(B)]); g.add(new T.Mesh(pg, O.mp)); }
  if (comp) { var fa = [A[0], A[1], 0]; line([V(A), V(fa)], O.dash); line([new T.Vector3(), V(fa)], O.dash); line([V(fa), V([A[0], 0, 0])], O.dash); line([V(fa), V([0, A[1], 0])], O.dash); }
  if (a != null && a > 0.5 && a < 179.5) { var u = V(A).normalize(), w = V(B).normalize(), ax = new T.Vector3().crossVectors(u, w).normalize(), P = [], t = u.angleTo(w); for (var i = 0; i <= 24; i++) P.push(u.clone().applyAxisAngle(ax, t * i / 24).multiplyScalar(0.9)); line(P, O.arc); O.lab(a.toFixed(1) + '°', u.clone().applyAxisAngle(ax, t / 2).multiplyScalar(1.45), g, 0.5, '#ffe27a'); }
}
function reads(b, U) {
  var rd = U.reads(b, [['a', 'Vector a and its length'], ['b', 'Vector b and its length'], ['s', 'a + b'], ['d', 'Scalar product a · b'], ['t', 'Angle between a and b'], ['c', 'Vector product a × b'], ['m', '|a × b| = area of the parallelogram']]);
  O.sh = function () { var a = ang(), c = crs(A, B); rd('a', br(A) + ',  |a| = ' + len(A).toFixed(2)); rd('b', br(B) + ',  |b| = ' + len(B).toFixed(2)); rd('s', br([A[0] + B[0], A[1] + B[1], A[2] + B[2]])); rd('d', f2(dot(A, B))); rd('t', a == null ? 'not defined for the zero vector' : a.toFixed(1) + '°'); rd('c', br(c)); rd('m', len(c).toFixed(2)); }; O.sh();
}
function setTh(v) { th = v; var r = v * Math.PI / 180; A = [4, 0, 0]; B = [3 * Math.cos(r), 3 * Math.sin(r), 0].map(function (x) { return Math.abs(x) < 1e-9 ? 0 : x; }); draw(); }
VFE.world('vectors', {
  title: 'Vectors in 3D', alt: 'Two vectors drawn as arrows from the origin of 3D axes, with their sum, the angle between them and their vector product.', vr: { s: 4.5, p: [0, -5.6, 10] },
  q: 'How can numbers describe a direction in space?', intro: 'A pilot, a game designer and an engineer all need to describe directions in three dimensions. A vector does it with three numbers. Two products of vectors then answer two useful questions: what is the angle between two directions, and which direction is at right angles to both? Your job is to change two vectors and find out what the scalar product and the vector product tell you.', hint: 'Make the two vectors perpendicular, then parallel, and watch the two products.',
  how: 'Move the sliders to change the components of a and b. Drag to turn the axes and look from every side. Tap a number to study it.',
  hud: function () { var a = ang(); return [['a · b', f2(dot(A, B))], ['Angle', a == null ? '–' : a.toFixed(1) + '°'], ['|a × b|', len(crs(A, B)).toFixed(2)]]; },
  sound: function (C, n) { n('lowpass', 280, 0.25, 0.08, 0.15); },
  build: function (E) {
    var S = E.scene, cache = {}; O = {}; A = [3, 1, 2]; B = [-1, 3, 1]; keep = null; sum = true; cross = true; comp = true;
    S.background = E.canvas(16, 256, function (x, W, H) { var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#182a52'); g.addColorStop(0.6, '#0d1834'); g.addColorStop(1, '#090f22'); x.fillStyle = g; x.fillRect(0, 0, W, H); });
    E.env(0xcfe0ff, 0x5a76a8, 0x161d32, [[5, 8, 6, 8, 5, 8], [-8, 4, 5, 3, 7, 4], [0, 5, -8, 9, 3, 2]]); S.add(new T.HemisphereLight(0xe2ecff, 0x202a44, 0.65)); E.sun(0xfff4e4, 1.1, [5, 11, 8], 10);
    function pm(c) { return new T.MeshPhysicalMaterial({ color: c, roughness: 0.3, clearcoat: 0.6, emissive: c, emissiveIntensity: 0.12 }); }
    O.cg = new T.CylinderGeometry(1, 1, 1, 18); O.kg = new T.ConeGeometry(1, 1, 22); O.ma = pm(0x2f7cf2); O.mb = pm(0xf2762a); O.ms = pm(0x2fb45a); O.mc = pm(0x8b5cf6);
    O.mp = new T.MeshBasicMaterial({ color: 0x8b5cf6, transparent: true, opacity: 0.2, side: T.DoubleSide, depthWrite: false }); O.dash = new T.LineDashedMaterial({ color: 0xb9c6e0, dashSize: 0.16, gapSize: 0.12 }); O.arc = new T.LineBasicMaterial({ color: 0xffe27a });
    O.lab = function (txt, p, par, s, col) { var k = txt + (col || ''), tx = cache[k] || (cache[k] = E.canvas(256, 96, function (x, W, H) { x.font = 'italic 700 ' + (txt.length > 3 ? 46 : 62) + 'px Georgia,serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 8; x.strokeStyle = 'rgba(8,14,30,.85)'; x.strokeText(txt, W / 2, H / 2); x.fillStyle = col || '#ffffff'; x.fillText(txt, W / 2, H / 2); })), sp = new T.Sprite(new T.SpriteMaterial({ map: tx, transparent: true, depthTest: false, depthWrite: false })); sp.scale.set(s * 2.67, s, 1); sp.position.copy(p); sp.renderOrder = 9; par.add(sp); };
    var gd = new T.GridHelper(12, 12, 0x6a7fb8, 0x2c3a66); S.add(gd); var axm = E.mat(0xdfe8fa, { roughness: 0.4 }), fl = E.mesh(new T.PlaneGeometry(12, 12), new T.ShadowMaterial({ opacity: 0.25 }), [0, -0.01, 0]); fl.rotation.x = -Math.PI / 2;
    [[[6.4, 0, 0], 'x'], [[0, 6.4, 0], 'y'], [[0, 0, 5.4], 'z']].forEach(function (q) { var p = M(q[0]), to = new T.Vector3(p[0], p[1], p[2]), l = to.length(), d = to.clone().normalize(), s = E.mesh(O.cg, axm, null, null, false), k = E.mesh(O.kg, axm, null, null, false); s.scale.set(0.025, l, 0.025); s.position.copy(d).multiplyScalar(l / 2); s.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d); k.scale.set(0.09, 0.3, 0.09); k.position.copy(to); k.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d); O.lab(q[1], to.clone().multiplyScalar(1.09), S, 0.6, '#dfe8fa'); });
    O.g = new T.Group(); S.add(O.g); draw(); E.view([8.5, 6.5, 10.5], [0, 1.2, 0], 4, 40);
  },
  spots: spots,
  controls: function (b, E, U) {
    if (keep) { A = keep[0]; B = keep[1]; keep = null; draw(); }
    ['a₁ (along x)', 'a₂ (along y)', 'a₃ (up z)', 'b₁ (along x)', 'b₂ (along y)', 'b₃ (up z)'].forEach(function (n, i) { var v = i < 3 ? A : B, j = i % 3; U.slider(b, n, -4, 4, Math.round(v[j]), 1, function (x) { return String(x); }, function (x) { (i < 3 ? A : B)[j] = x; draw(); }); });
    var q = U.btns(b, [['Hide a + b', function () { sum = !sum; lb(); draw(); }], ['Hide a × b', function () { cross = !cross; lb(); draw(); }], ['Hide the components', function () { comp = !comp; lb(); draw(); }]]);
    function lb() { q[0].textContent = sum ? 'Hide a + b' : 'Show a + b'; q[1].textContent = cross ? 'Hide a × b' : 'Show a × b'; q[2].textContent = comp ? 'Hide the components' : 'Show the components'; } lb();
    reads(b, U); b.appendChild(U.el('p', 'mute', 'Blue: a. Orange: b. Green: a + b. Purple: the direction of a × b, with the parallelogram whose area is |a × b|. The grid is the x–y plane, and each square is 1 unit.'));
  },
  onstep: function (k, E) { if (k === 'test') { if (!keep) keep = [A.map(Math.round), B.map(Math.round)]; setTh(th); if (E.home) E.fly(E.home[0], E.home[1]); } else if (keep && k !== 'explore') { A = keep[0]; B = keep[1]; keep = null; draw(); } },
  testTitle: 'Turn one vector and record both products', testText: 'Here a = (4, 0, 0) and b has length 3. Turn b round from 0° to 180° in steps of 15° and record the scalar product and the size of the vector product at each angle. Then look at the shapes of the two graphs.', model: 'Every value is calculated exactly from the components and rounded to two decimal places. There is no measurement error.',
  test: function (b, E, U) {
    var tab; if (!keep) keep = [A.map(Math.round), B.map(Math.round)]; U.slider(b, 'Angle between a and b', 0, 180, th, 15, function (v) { return v + '°'; }, setTh); setTh(th);
    U.btns(b, [['Record', function () { tab.add([th, f2(dot(A, B)), f2(len(crs(A, B)))]); }, 1]]); reads(b, U);
    tab = U.table(b, [['Angle', '°'], ['a · b', ''], ['|a × b|', '']], { x: 0, y: [1, 2], join: 1, x0: 0, x1: 180, y0: -12, y1: 12, xl: 'Angle between a and b / °', yl: 'Value of the product' });
  },
  exp: ['Explain the two products', 'Explain what the scalar product and the vector product tell you about two vectors, using your results.', ['The scalar product a · b = a₁b₁ + a₂b₂ + a₃b₃ = |a||b| cos θ is a number. In the results it followed a cosine curve: greatest at 0°, zero at 90° and most negative at 180°.', 'So a · b = 0 is a test for perpendicular vectors, and cos θ = a · b ÷ (|a||b|) gives the angle between any two vectors.', 'The vector product a × b is a vector at right angles to both a and b, with direction given by the right-hand rule.', 'Its size is |a||b| sin θ. In the results it followed a sine curve: zero at 0° and 180°, and greatest at 90°. It is the area of the parallelogram with sides a and b.', 'So a × b = 0 is a test for parallel vectors, and a × b gives a normal to the plane that contains a and b.']],
  chTitle: 'Challenge: use the products', chText: 'Use the axes and your results.',
  challenge: function (b, E, U) { U.quiz(b, [
    ['a = (3, 1, 2) and b = (−1, 3, 1). What is a · b?', ['2', '8', '−2'], 0, '3 × (−1) + 1 × 3 + 2 × 1 = −3 + 3 + 2 = 2.', 'multiply matching components and add.'],
    ['Two vectors are perpendicular. What is their scalar product?', ['1', '0', '|a||b|'], 1, 'cos 90° = 0, so |a||b| cos θ = 0.', 'look at your results at 90°.'],
    ['What kind of quantity is a × b?', ['A number', 'A vector in the plane of a and b', 'A vector at right angles to both a and b'], 2, 'That is why it is used to find a normal to a plane.', 'turn the axes and look at the purple arrow.'],
    ['In your results, at which angle is |a × b| greatest?', ['0°', '90°', '180°'], 1, '|a × b| = |a||b| sin θ, and sin θ is greatest at 90°.', 'look at your graph.'],
    ['What does |a × b| measure?', ['The area of the parallelogram with sides a and b', 'The length of a + b', 'The angle between a and b'], 0, 'Half of it is the area of the triangle with sides a and b.', 'open point 8.']]); },
  can: ['I can add vectors and find the length of a vector in three dimensions.', 'I can use the scalar product to find an angle and to test for perpendicular vectors.', 'I can say what the vector product is and what its size measures.']
});
})();
