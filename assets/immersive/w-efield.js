/* EduZella Immersive: electric fields. Point charges in a vacuum: E = kQ/r² and V = kQ/r with k = 8.99 × 10⁹ N m² C⁻². Parallel plates: E = V/d,
   with edge effects left out. Field lines are traced from the calculated field. A recorded reading has a random error of about 2%. 1 unit = 1 cm. Author: EduZella. */
(function () {
var T = THREE, O = {}, K = 8.99e9, mode = 2, q = 4, neg = false, sep = 4, pv = 1000, px = 0, py = 2, go = null;
var MODES = ['One point charge', 'Two like charges', 'Two opposite charges', 'Parallel plates'];
function charges() { var s = neg ? -q : q; return mode === 0 ? [{ p: [0, 0, 0], q: s }] : mode === 1 ? [{ p: [-sep / 2, 0, 0], q: q }, { p: [sep / 2, 0, 0], q: q }] : mode === 2 ? [{ p: [-sep / 2, 0, 0], q: q }, { p: [sep / 2, 0, 0], q: -q }] : []; }
function field(x, y, z) {
  if (mode === 3) return Math.abs(x) < sep / 2 && Math.abs(y) < 3 && Math.abs(z) < 3 ? [pv / (sep / 100), 0, 0] : [0, 0, 0];
  var e = [0, 0, 0]; charges().forEach(function (c) { var dx = x - c.p[0], dy = y - c.p[1], dz = z - c.p[2], r2 = dx * dx + dy * dy + dz * dz, r = Math.sqrt(r2); if (r < 1e-4) return; var m = K * c.q * 1e-9 / (r2 / 1e4) / r; e[0] += m * dx; e[1] += m * dy; e[2] += m * dz; }); return e;
}
function pot(x, y, z) { if (mode === 3) { var xx = Math.max(-sep / 2, Math.min(sep / 2, x)); return pv * (1 - (xx + sep / 2) / sep); } var v = 0; charges().forEach(function (c) { v += K * c.q * 1e-9 / (Math.max(0.01, Math.hypot(x - c.p[0], y - c.p[1], z - c.p[2])) / 100); }); return v; }
function mag(e) { return Math.hypot(e[0], e[1], e[2]); }
function sf(v) { if (!isFinite(v)) return '–'; if (Math.abs(v) < 0.5) return '0'; var n = Number(v.toPrecision(3)); return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
function nz(v) { return v * (0.98 + Math.random() * 0.04); }
var SP = [
  ['Positive charge', [0, 1, 2], 'A positive charge. Field lines start on it and point away, because a small positive test charge would be pushed away. The field is strongest close to the charge.'],
  ['Negative charge', [2], 'A negative charge. Field lines end on it, because a positive test charge would be pulled towards it. Between opposite charges, every line runs from the positive one to the negative one.'],
  ['Field lines', [0, 1, 2], 'A field line shows the direction of the force on a small positive charge at each point. Where the lines are close together the field is strong; where they spread out it is weak. Lines never cross.'],
  ['Neutral point', [1], 'Exactly half-way between two equal like charges, their fields are equal in size and opposite in direction, so they cancel. The field strength here is zero, although the potential is not.'],
  ['Test charge', [0, 1, 2, 3], 'A very small positive charge used to explore the field. The arrow shows the direction of the force on it. Field strength is the force on each coulomb of charge: E = F ÷ q, in newtons per coulomb.'],
  ['Positive plate', [3], 'This metal plate is joined to the positive terminal of the supply, so it is at the full voltage. Positive charge is spread evenly over its inner face.'],
  ['Uniform field', [3], 'Between the plates the field lines are parallel and equally spaced, so the field has the same strength and direction everywhere: E = V ÷ d. A charge here feels the same force wherever it is. (Near the edges of real plates the lines bulge outwards.)'],
  ['Negative plate', [3], 'This plate is joined to the negative terminal and is taken as 0 V. The potential falls steadily from the positive plate to this one.']
], spots = SP.map(function (s) { return { n: s[0], t: s[2], m: s[1], p: [0, 0, 0], cam: [4, 4, 14], look: [0, 0, 0], off: function () { return s[1].indexOf(mode) < 0 || (mode === 0 && neg !== (s[0] === 'Negative charge') && /charge$/.test(s[0]) && s[0] !== 'Test charge'); } }; });
SP[1][1].push(0);
function place() { var h = sep / 2, P = [[mode === 0 ? 0 : -h, 0.85, 0], [mode === 0 ? 0 : h, 0.85, 0], [mode === 0 ? 2.4 : 0, mode === 0 ? 2.4 : 3, 0], [0, 0.35, 0], [px, py + 0.6, 0], [-h - 0.2, 3.3, 0], [0, 0.4, 0.3], [h + 0.2, 3.3, 0]]; spots.forEach(function (s, i) { s.p[0] = P[i][0]; s.p[1] = P[i][1]; s.p[2] = P[i][2]; s.cam = [P[i][0] * 0.6 + 3, P[i][1] * 0.6 + 3, 13]; s.look = [P[i][0] * 0.7, P[i][1] * 0.5, 0]; }); }
function rebuild() {
  place(); go = null; if (!O.L) { if (O.sh) O.sh(); return; }
  var L = O.L; while (L.children.length) { var c = L.children[0]; L.remove(c); if (c.geometry && c.geometry !== O.cone && c.geometry !== O.sg && c.geometry !== O.bg) c.geometry.dispose(); }
  function cone(p, d) { var m = new T.Mesh(O.cone, O.lm); m.position.set(p[0], p[1], p[2]); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(d[0], d[1], d[2]).normalize()); L.add(m); }
  function tube(P) { if (P.length < 3) return; L.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P.map(function (a) { return new T.Vector3(a[0], a[1], a[2]); })), Math.min(120, P.length * 2), 0.028, 5), O.lm)); }
  if (mode === 3) { var h = sep / 2; [[-1, O.pp], [1, O.pn]].forEach(function (a) { var b = new T.Mesh(O.bg, a[1]); b.scale.set(0.2, 6, 6); b.position.set(a[0] * (h + 0.1), 0, 0); b.castShadow = true; L.add(b); }); for (var y = -2.4; y <= 2.41; y += 1.2) for (var z = -2.4; z <= 2.41; z += 1.2) { tube([[-h, y, z], [0, y, z], [h, y, z]]); cone([0, y, z], [1, 0, 0]); } }
  else { var C = charges(), src = C.filter(function (c) { return c.q > 0; }), back = !src.length; if (back) src = C;
    C.forEach(function (c) { var s = new T.Mesh(O.sg, c.q > 0 ? O.pp : O.pn); s.scale.setScalar(0.3 + 0.03 * Math.abs(c.q)); s.position.set(c.p[0], c.p[1], c.p[2]); s.castShadow = true; L.add(s); });
    var N = O.low ? 12 : 18; src.forEach(function (c) { for (var i = 0; i < N; i++) { var th = Math.acos(1 - 2 * (i + 0.5) / N), ph = i * 2.39996, d = [Math.sin(th) * Math.cos(ph), Math.cos(th), Math.sin(th) * Math.sin(ph)], p = [c.p[0] + d[0] * 0.45, c.p[1] + d[1] * 0.45, c.p[2] + d[2] * 0.45], P = [p.slice()], done = false;
      for (var k = 0; k < 420 && !done; k++) { var e = field(p[0], p[1], p[2]), m = mag(e); if (m < 1e-9) break; var sg = back ? -1 : 1; p = [p[0] + sg * e[0] / m * 0.12, p[1] + sg * e[1] / m * 0.12, p[2] + sg * e[2] / m * 0.12]; if (Math.hypot(p[0], p[1], p[2]) > 9.5) done = true; C.forEach(function (o) { if (o !== c && Math.hypot(p[0] - o.p[0], p[1] - o.p[1], p[2] - o.p[2]) < 0.42) done = true; }); if (k % 3 === 0 || done) P.push(p.slice()); }
      tube(P); var mi = Math.min(P.length - 2, Math.max(1, Math.round(P.length * 0.3))), a = P[mi], b2 = P[mi + 1] || a, dd = [b2[0] - a[0], b2[1] - a[1], b2[2] - a[2]]; if (back) dd = [-dd[0], -dd[1], -dd[2]]; if (mag(dd) > 1e-6) cone(a, dd); } }); }
  probe(); if (O.sh) O.sh();
}
function probe() { if (!O.pr) return; O.pr.position.set(px, py, 0); var e = field(px, py, 0), m = mag(e); O.ar.visible = m > 1e-6; if (m > 1e-6) { O.ar.position.set(px, py, 0); O.ar.setDirection(new T.Vector3(e[0], e[1], e[2]).normalize()); O.ar.setLength(Math.max(0.6, Math.min(2.6, 0.5 * Math.log10(m) - 0.4)), 0.36, 0.2); } }
function panel(b, U, kind) {
  if (kind == null) { var ch = U.btns(b, MODES.map(function (m, i) { return [m, function () { O.sh = null; mode = i; neg = false; lb(); rebuild(); draw(); }]; })); var lb = function () { [].forEach.call(ch, function (c, i) { c.setAttribute('aria-pressed', String(i === mode)); }); }; lb(); O.re = function () { lb(); draw(); }; }
  var box = U.el('div'); box.style.cssText = 'display:grid;gap:14px'; b.appendChild(box); var rd;
  function draw() { box.innerHTML = '';
    if (mode === 3) { U.slider(box, 'Voltage across the plates', 200, 2000, pv, 200, function (v) { return v + ' V'; }, function (v) { pv = v; rebuild(); }); U.slider(box, 'Distance between the plates', 2, 8, sep, 1, function (v) { return v + ' cm'; }, function (v) { sep = v; px = Math.max(-v / 2, Math.min(v / 2, px)); rebuild(); }); }
    else { U.slider(box, 'Size of the charge', 1, 8, q, 1, function (v) { return (mode === 0 && neg ? '−' : '') + v + ' nC'; }, function (v) { q = v; rebuild(); }); if (mode && kind == null) U.slider(box, 'Distance between the charges', 2, 8, sep, 1, function (v) { return v + ' cm'; }, function (v) { sep = v; rebuild(); }); }
    if (kind === 0) U.slider(box, 'Distance of the test charge from the charge', 2, 10, Math.max(2, Math.round(px)), 1, function (v) { return v + ' cm'; }, function (v) { px = v; py = 0; probe(); place(); O.sh(); });
    else if (kind == null) { U.slider(box, 'Test charge: left and right', -8, 8, px, 0.5, function (v) { return v.toFixed(1) + ' cm'; }, function (v) { px = v; probe(); place(); O.sh(); }); U.slider(box, 'Test charge: up and down', -5, 5, py, 0.5, function (v) { return v.toFixed(1) + ' cm'; }, function (v) { py = v; probe(); place(); O.sh(); });
      var bt = [['Let the test charge go', function () { go = { p: [px, py, 0], v: [0, 0, 0], t: 0 }; }, 1]]; if (mode === 0) bt.push([neg ? 'Make the charge positive' : 'Make the charge negative', function () { O.sh = null; neg = !neg; rebuild(); draw(); }]); U.btns(box, bt); }
    rd = U.reads(box, [['e', 'Field strength at the test charge'], ['v', 'Potential at the test charge']].concat(mode === 0 ? [['r', 'Distance from the charge']] : [])); var hasR = mode === 0;
    O.sh = function () { var e = mag(field(px, py, 0)); rd('e', sf(e) + ' N/C'); rd('v', sf(pot(px, py, 0)) + ' V'); if (hasR && mode === 0) rd('r', Math.hypot(px, py).toFixed(1) + ' cm'); }; O.sh(); }
  draw(); return box;
}
VFE.world('efield', {
  title: 'Electric fields', alt: 'Point charges and a pair of charged plates in 3D, with field lines and a small test charge that measures the field.', vr: { s: 5, p: [0, -6.4, 11] },
  q: 'How can a charge push or pull another charge without touching it?', intro: 'Rub a balloon on your hair and it will pick up bits of paper from a distance. The space round any charge is changed: it contains an electric field, and another charge placed there feels a force. You cannot see a field, but you can map it. Your job is to follow the field lines, measure the field with a small test charge, and find how its strength depends on distance and voltage.', hint: 'A field line shows which way a small positive charge would be pushed. Where would it go near a positive charge? Near a negative one?',
  how: 'Choose an arrangement and drag to turn it. Move the yellow test charge and read the field. Let it go and watch. Tap a number to study it.',
  hud: function () { return [['Arrangement', MODES[mode]], ['Field at test charge', sf(mag(field(px, py, 0))) + ' N/C'], ['Potential', sf(pot(px, py, 0)) + ' V']]; },
  sound: function (C, n) { n('bandpass', 180, 0.2, 0.3, 0.05); n('lowpass', 120, 0.3, 0.08, 0.2); },
  build: function (E) {
    var S = E.scene; O = { low: E.low }; mode = 2; q = 4; neg = false; sep = 4; pv = 1000; px = 0; py = 2; go = null;
    S.background = E.canvas(16, 256, function (x, W, H) { var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1a2450'); g.addColorStop(0.6, '#0d1432'); g.addColorStop(1, '#080c20'); x.fillStyle = g; x.fillRect(0, 0, W, H); });
    E.env(0xcfd8ff, 0x5a66a8, 0x161a32, [[5, 8, 6, 8, 5, 8], [-8, 4, 5, 3, 7, 4], [0, 5, -8, 9, 3, 2]]); S.add(new T.HemisphereLight(0xe2e8ff, 0x202444, 0.6)); E.sun(0xfff4e4, 1.1, [5, 10, 8], 9);
    O.sg = new T.SphereGeometry(1, 32, 22); O.bg = new T.BoxGeometry(1, 1, 1); O.cone = new T.ConeGeometry(0.11, 0.34, 10);
    O.pp = new T.MeshPhysicalMaterial({ color: 0xe5392f, roughness: 0.3, clearcoat: 0.6, emissive: 0x5a0a06, emissiveIntensity: 0.5 }); O.pn = new T.MeshPhysicalMaterial({ color: 0x2f6fe8, roughness: 0.3, clearcoat: 0.6, emissive: 0x06205a, emissiveIntensity: 0.5 }); O.lm = new T.MeshBasicMaterial({ color: 0xffc94a });
    O.L = new T.Group(); S.add(O.L); O.pr = E.mesh(O.sg, new T.MeshBasicMaterial({ color: 0xfff27a }), [px, py, 0], null, false); O.pr.scale.setScalar(0.17); O.ar = new T.ArrowHelper(new T.Vector3(1, 0, 0), new T.Vector3(), 1, 0xffffff, 0.36, 0.2); S.add(O.ar);
    O.tc = E.mesh(O.sg, new T.MeshBasicMaterial({ color: 0x7dffb0 }), [0, 0, 0], null, false); O.tc.scale.setScalar(0.13); O.tc.visible = false;
    var gd = new T.GridHelper(20, 20, 0x3a4a80, 0x222c55); gd.position.y = -5.2; S.add(gd);
    rebuild(); E.view([4.5, 4.5, 15.5], [0, 0, 0], 4, 36);
    E.upd.push(function (dt) {
      if (!go) { O.tc.visible = false; return; } O.tc.visible = true; var e = field(go.p[0], go.p[1], go.p[2]), m = mag(e); go.t += dt;
      if (m < 1e-6 || go.t > 9) { go = null; return; } var a = Math.min(60, 6 + Math.log10(m) * 3); for (var i = 0; i < 3; i++) { go.v[i] = go.v[i] * 0.96 + e[i] / m * a * dt; go.p[i] += go.v[i] * dt; }
      O.tc.position.set(go.p[0], go.p[1], go.p[2]); var hit = Math.hypot(go.p[0], go.p[1], go.p[2]) > 10 || (mode === 3 && Math.abs(go.p[0]) >= sep / 2); charges().forEach(function (c) { if (Math.hypot(go.p[0] - c.p[0], go.p[1] - c.p[1], go.p[2] - c.p[2]) < 0.45) hit = true; }); if (hit) go = null;
    });
  },
  spots: spots, onspot: function (s, E) { if (s && s.off()) { O.sh = null; mode = s.m[0]; neg = s.n === 'Negative charge' && mode === 0; rebuild(); if (VFE.cur && VFE.cur.step === 'explore' && O.re) O.re(); } },
  controls: function (b, E, U) { panel(b, U, null); b.appendChild(U.el('p', 'mute', 'Red: positive. Blue: negative. Gold lines: the electric field, with arrows in the direction of the force on a positive charge. Yellow dot: the test charge, with a white arrow for the force on it. Green dot: the test charge after you let it go. Sizes of the charges are not to scale.')); },
  onstep: function (k, E) { if (k === 'test' && E.home) E.fly(E.home[0], E.home[1]); },
  testTitle: 'Measure two fields', testText: 'First find how the field of a point charge changes with distance: take readings from 2 cm to 10 cm. Then find how the field between parallel plates depends on the voltage and on the gap.', model: 'Readings are calculated for charges in a vacuum, with a random error of about 2%. They are not measurements. Between real plates the field is only uniform away from the edges.',
  test: function (b, E, U) {
    var chips = U.btns(b, [['A point charge', function () { go2(0); }], ['Parallel plates', function () { go2(1); }]]), box = U.el('div'), tab; box.style.cssText = 'display:grid;gap:14px'; b.appendChild(box);
    function go2(k) { [].forEach.call(chips, function (c, i) { c.setAttribute('aria-pressed', String(i === k)); }); box.innerHTML = ''; O.sh = null; mode = k ? 3 : 0; neg = false; if (k) { px = 0; py = 0; } else { px = 5; py = 0; } rebuild(); panel(box, U, k ? 1 : 0);
      U.btns(box, [['Record', function () { var e = nz(mag(field(px, py, 0))); if (k) tab.add([sep + ' cm apart', pv, sf(e).replace(/ /g, '')]); else tab.add(['+' + q + ' nC', px, (1 / Math.pow(px / 100, 2)).toFixed(0), sf(e).replace(/ /g, '')]); }, 1]]);
      tab = k ? U.table(box, [['Plates', ''], ['Voltage', 'V'], ['Field strength', 'N/C']], { x: 1, y: [2], by: 0, line: 1, x0: 0, x1: 2000, xl: 'Voltage across the plates / V', yl: 'Field strength / N per C' }) : U.table(box, [['Charge', ''], ['Distance', 'cm'], ['1 ÷ distance²', 'per m²'], ['Field strength', 'N/C']], { x: 2, y: [3], by: 0, line: 1, x0: 0, x1: 2500, xl: '1 ÷ distance² / per m²', yl: 'Field strength / N per C' }); }
    go2(0);
  },
  exp: ['Explain the two kinds of field', 'Explain what your results show about the field of a point charge and the field between parallel plates.', ['An electric field is a region where a charge feels a force. Field strength is the force on each coulomb: E = F ÷ q.', 'Field lines point away from positive charge and towards negative charge. Closer lines mean a stronger field.', 'For a point charge the lines spread out in all directions, so the field gets weaker with distance. The graph of E against 1 ÷ r² is a straight line through the origin: E = kQ ÷ r². Doubling the distance gives a quarter of the field.', 'Between parallel plates the lines are parallel and evenly spaced, so the field is uniform. E = V ÷ d: it is proportional to the voltage, and a smaller gap gives a stronger field.', 'Half-way between two equal like charges the fields cancel, so the field strength is zero.']],
  chTitle: 'Challenge: predict the field', chText: 'Use the model and your results.',
  challenge: function (b, E, U) { U.quiz(b, [
    ['The distance from a point charge is doubled. What happens to the field strength?', ['It halves', 'It falls to a quarter', 'It doubles'], 1, 'E = kQ ÷ r², so twice the distance gives 1 ÷ 2² of the field.', 'compare your readings at 5 cm and 10 cm.'],
    ['What does the arrow on an electric field line show?', ['The direction of the force on a small positive charge', 'The direction from negative to positive', 'The path of an electron'], 0, 'A positive test charge is pushed away from positive charge and pulled towards negative charge.', 'let the test charge go and watch.'],
    ['Between two parallel plates, away from the edges, the field is…', ['strongest at the positive plate', 'zero in the middle', 'the same everywhere'], 2, 'Parallel, equally spaced field lines show a uniform field.', 'move the test charge between the plates and watch the reading.'],
    ['Two plates are 4.0 cm apart, with 1000 V across them. What is the field strength between them?', ['2500 V m⁻¹', '25 000 V m⁻¹', '250 000 V m⁻¹'], 1, 'E = V ÷ d = 1000 ÷ 0.040 = 25 000 V m⁻¹, which is the same as 25 000 N C⁻¹.', 'change 4.0 cm to metres first.'],
    ['Exactly half-way between two equal positive charges, the field strength is…', ['zero, because the two fields are equal and opposite', 'twice that of one charge', 'the same as for one charge'], 0, 'This is called a neutral point.', 'choose two like charges and put the test charge in the middle.']]); },
  can: ['I can draw and read field lines for point charges and for parallel plates.', 'I can use E = kQ ÷ r² and E = V ÷ d.', 'I can explain where a field is strong, weak, uniform or zero.']
});
})();
