/* EduZella Immersive: osmosis. Sugar solutions at 20 °C: solute potential = −RTc = −2.44c MPa (c in mol/dm³).
   Plant cell: turgor is zero at 0.30 mol/dm³ and the wall pushes back at 6 MPa for each doubling of volume (model value).
   Red blood cell: normal at 0.30 mol/dm³, bursts at 1.6 times its normal volume. Potato: a curve fitted to typical class results, zero change at 0.27 mol/dm³.
   In the tank the pressure of the higher water level is made much larger than in real life, so that it settles inside the tank. Author: EduZella. */
(function () {
var T = THREE, O = {}, st = 0, cl = 0, cr = 0.6, vl = 100, vr = 100, run = true, ce = 0.3, pv = 1, bv = 1, burst = false, pc = 0, pt = 60;
var RT = 2.44, CI = 0.30, EL = 6, PR = 0.0089, TUBE = [0, 0.2, 0.4, 0.6, 0.8, 1];
function f(x, d) { var t = Math.abs(x).toFixed(d); return (x < 0 && +t ? '−' : '') + t; }
function conc(c, v) { return c * 100 / v; }
function drive() { return conc(cr, vr) - conc(cl, vl) - PR * (vr - vl); }   // positive: net movement to the right
// plant cell: volume relative to the volume at which the membrane just stops pushing on the wall
function plantV(c) { if (c >= CI) return CI / c; var a = 1, b = 1.3; for (var i = 0; i < 40; i++) { var m = (a + b) / 2; if (-RT * CI / m + EL * (m - 1) < -RT * c) a = m; else b = m; } return a; }
function turgor(v) { return v > 1 ? EL * (v - 1) : 0; }
function bloodV(c) { return 0.4 + 0.6 * CI / Math.max(c, 0.001); }
function potato(c, t) { return (50 * Math.exp(-c / 0.7) - 34) * (1 - Math.exp(-t / 25)); }
function state(v) { return v > 1.03 ? 'turgid' : v >= 0.985 ? 'flaccid' : 'plasmolysed'; }
function kind(c) { return c < 0.285 ? 'hypotonic' : c > 0.315 ? 'hypertonic' : 'isotonic'; }
function tankReset() { vl = vr = 100; O.nr = O.nl = 0; }
function show() { if (O.s) O.s(); pose(); }
function press(ch, k) { [].forEach.call(ch, function (q, j) { q.setAttribute('aria-pressed', String(j === k)); }); }
function finish() { for (var i = 0; i < 4000; i++) { var d = drive() * 0.4; vr += d; vl -= d; if (Math.abs(d) < 1e-5) break; } }
/* one step of time in the tank */
function stepTank(dt) { var d = drive() * 9 * dt; vr += d; vl -= d; }
// the shape of a red blood cell: a disc with a dip, a sphere when swollen, spiky when shrunken
function bloodShape(v) {
  var g = O.bg, a = g.attributes.position, b = O.bb, s = Math.min(1, Math.max(0, (v - 1) / 0.55)), k = Math.min(1, Math.max(0, (1 - v) / 0.3)), R = 1.25, V0 = 4.05;
  for (var i = 0; i < a.count; i++) { var x = b[i * 3], y = b[i * 3 + 1], z = b[i * 3 + 2], q = Math.min(1, Math.hypot(x, z)), q2 = q * q, dy = Math.sign(y) * Math.sqrt(Math.max(0, 1 - q2)) * (0.207 + 2.003 * q2 - 1.123 * q2 * q2) * 0.5 * R * 1.1;
    var rs = 1.17, X = x * R * (1 - s) + x * rs * s, Y = dy * (1 - s) + y * rs * s, Z = z * R * (1 - s) + z * rs * s;
    if (k > 0) { var sp = Math.pow(Math.max(0, Math.sin(x * 9 + 1) * Math.sin(y * 9 + 2) * Math.sin(z * 9)), 0.6), sh = 1 - 0.3 * k + 0.32 * k * sp; Y = Y * (1 - 0.35 * k) + y * 0.62 * 0.35 * k; X *= sh; Y *= sh + 0.25 * k; Z *= sh; }
    a.setXYZ(i, X, Y, Z); }
  a.needsUpdate = true; g.computeVertexNormals();
}
// a box with round sides; e near 0.12 is boxy, e near 0.6 is rounded
function sbox(g, b, hx, hy, hz, e) { var a = g.attributes.position; function p(u) { return Math.sign(u) * Math.pow(Math.abs(u), e); } for (var i = 0; i < a.count; i++) { var x = b[i * 3], y = b[i * 3 + 1], z = b[i * 3 + 2], r = Math.hypot(y, z), cy = r ? y / r : 0, cz = r ? z / r : 0; a.setXYZ(i, p(x) * hx, p(r) * p(cy) * hy, p(r) * p(cz) * hz); } a.needsUpdate = true; g.computeVertexNormals(); }
function plantShape(v) {
  var w = v > 1 ? 1 + (v - 1) * 0.33 : 1, wall = 2.1, e = v >= 1 ? 0.16 : 0.16 + Math.min(1, (1 - v) / 0.5) * 0.44, k = v >= 1 ? w : Math.pow(v, 1 / 3) * (1 + (e - 0.16) * 0.5); O.wall.scale.set(w, w + (v > 1 ? (v - 1) * 0.5 : 0), w + (v > 1 ? (v - 1) * 0.5 : 0));
  sbox(O.pg, O.pb, wall * 0.955 * k, 0.955 * k, 0.86 * k, e); sbox(O.vg, O.vb, wall * 0.83 * k, 0.8 * k, 0.7 * k, Math.min(0.75, e + 0.12)); O.nuc.position.set(-wall * 0.62 * k, 0.3 * k, 0.72 * k * (e > 0.35 ? 0.85 : 1)); O.vm.color.setHSL(0.87, 0.85, 0.3 - 0.13 * Math.min(1, Math.max(0, (1 - v) / 0.6)));
}
function pose() {
  if (!O.g) return; O.g.forEach(function (g, i) { g.visible = i === st; });
  if (st === 0) { O.wl.scale.y = vl / 100; O.wr.scale.y = vr / 100; O.wl.position.y = 0.35 + 1.25 * vl / 100; O.wr.position.y = 0.35 + 1.25 * vr / 100; O.sl.position.y = 0.35 + 2.5 * vl / 100; O.sr.position.y = 0.35 + 2.5 * vr / 100; var d = drive(); O.arr.visible = Math.abs(d) > 0.01; O.arr.scale.setScalar(0.45 + Math.min(0.6, Math.abs(d))); O.arr.rotation.y = d < 0 ? Math.PI : 0; }
  if (st === 1) { plantShape(pv); bloodShape(burst ? 1.6 : bv); O.bm.opacity = burst ? 0.28 : 1; O.bm.transparent = burst; O.bm.depthWrite = !burst; O.leak.visible = burst; O.sol.color.setHSL(0.56, 0.5, 0.7 - 0.25 * ce); }
  if (st === 2) TUBE.forEach(function (c, i) { var m = potato(c, pt), k = 1 + m / 100 / 3 * 2.2; O.pot[i].scale.set(k, k, k); O.pot[i].rotation.z = 0.1 + (m < 0 ? -m * 0.006 : 0); O.tag[i].visible = Math.abs(c - pc) < 0.01; });
}
function pTank(b, U) {
  U.slider(b, 'Sugar on the left', 0, 1, cl, 0.1, function (v) { return v.toFixed(1) + ' mol/dm³'; }, function (v) { cl = v; tankReset(); if (!O.g) finish(); show(); });
  U.slider(b, 'Sugar on the right', 0, 1, cr, 0.1, function (v) { return v.toFixed(1) + ' mol/dm³'; }, function (v) { cr = v; tankReset(); if (!O.g) finish(); show(); });
  U.btns(b, [['Start again', function () { tankReset(); if (!O.g) finish(); show(); }]]);
  var rd = U.reads(b, [['l', 'Left: volume and concentration'], ['r', 'Right: volume and concentration'], ['n', 'Net movement of water']]);
  O.s = function () { var d = drive(); rd('l', vl.toFixed(0) + ' cm³, ' + conc(cl, vl).toFixed(2) + ' mol/dm³'); rd('r', vr.toFixed(0) + ' cm³, ' + conc(cr, vr).toFixed(2) + ' mol/dm³'); rd('n', Math.abs(d) < 0.01 ? 'none: water crosses equally both ways' : d > 0 ? 'left to right' : 'right to left'); }; O.s();
}
function pCell(b, U) {
  U.slider(b, 'Sugar outside the cells', 0, 1, ce, 0.05, function (v) { return v.toFixed(2) + ' mol/dm³'; }, function (v) { ce = v; burst = false; if (!O.g) settle(); show(); });
  U.btns(b, [['Pure water', function () { ce = 0; burst = false; if (!O.g) settle(); O.re(); }], ['Same as the cells', function () { ce = 0.3; burst = false; if (!O.g) settle(); O.re(); }], ['Strong solution', function () { ce = 0.8; burst = false; if (!O.g) settle(); O.re(); }]]);
  var rd = U.reads(b, [['k', 'The solution is'], ['p', 'Plant cell'], ['a', 'Red blood cell'], ['o', 'Water potential outside'], ['s', 'Solute potential in the plant cell'], ['t', 'Pressure potential in the plant cell']]);
  O.s = function () { var tp = turgor(pv), sp = -RT * CI / pv; rd('k', kind(ce) + (kind(ce) === 'isotonic' ? ' to these cells' : '')); rd('p', state(pv) + ', volume ' + (pv * 100).toFixed(0) + '%'); rd('a', burst ? 'burst (lysis)' : (bv > 1.05 ? 'swollen' : bv < 0.95 ? 'shrunken and spiky (crenated)' : 'normal') + ', volume ' + (bv * 100).toFixed(0) + '%'); rd('o', f(-RT * ce, 2) + ' MPa'); rd('s', f(sp, 2) + ' MPa'); rd('t', f(tp, 2) + ' MPa'); }; O.s();
}
function settle() { pv = plantV(ce); bv = bloodV(ce); if (bv >= 1.6) { burst = true; bv = 1.6; } }
function pPot(b, U, rec) {
  U.slider(b, 'Sugar solution', 0, 1, pc, 0.2, function (v) { return v.toFixed(1) + ' mol/dm³'; }, function (v) { pc = v; show(); });
  U.slider(b, 'Time in the solution', 0, 120, pt, 10, function (v) { return v + ' min'; }, function (v) { pt = v; show(); });
  if (rec) return; var rd = U.reads(b, [['m', 'Change in mass'], ['w', 'What happened']]);
  O.s = function () { var m = potato(pc, pt); rd('m', (m > 0 ? '+' : '') + f(m, 1) + '%'); rd('w', !pt ? 'not started' : m > 0.5 ? 'more water entered than left: the strip is longer and firm' : m < -0.5 ? 'more water left than entered: the strip is shorter and soft' : 'almost no net movement'); }; O.s();
}
function look(E, k) { st = k; if (k === 0) tankReset(); if (E && E.home) E.fly(CAM[k][0], CAM[k][1]); else if (!O.g) { finish(); settle(); } show(); }
var CAM = [[[0.6, 3.4, 8.6], [0, 1.9, 0]], [[0.2, 3.5, 8.6], [0, 1.75, 0]], [[0, 3.1, 8], [0, 1.45, 0]]], P = [pTank, pCell, pPot], NAME = ['Membrane', 'Two cells', 'Potato strips'];
VFE.world('osmosis', {
  title: 'Osmosis', alt: 'A glass tank divided by a membrane with pores, with small blue water molecules and large orange sugar molecules moving on both sides, in 3D.', vr: { s: 3, p: [0, -1.2, 5.6] },
  q: 'A slice of cucumber goes soft in salty water. A slice in pure water stays crisp. What moved, and which way?', intro: 'Water is always passing in and out of cells. When more passes one way than the other, a plant can stand up or wilt, and a blood cell can swell until it bursts. Here you can watch water cross a membrane, put a plant cell and a blood cell in the same solution, and use potato strips to measure what is inside a cell.', hint: 'Look at the size of the pores. Which molecules can pass through?',
  how: 'Choose a station. Change the sugar and watch which way the water moves. Drag to look round. Tap a number to study it.',
  hud: function () { return st === 0 ? [['Left', conc(cl, vl).toFixed(2) + ' mol/dm³'], ['Right', conc(cr, vr).toFixed(2) + ' mol/dm³'], ['Net water', Math.abs(drive()) < 0.01 ? 'none' : drive() > 0 ? 'to the right' : 'to the left']] : st === 1 ? [['Outside', ce.toFixed(2) + ' mol/dm³'], ['Plant cell', state(pv)], ['Blood cell', burst ? 'burst' : (bv * 100).toFixed(0) + '%']] : [['Solution', pc.toFixed(1) + ' mol/dm³'], ['Time', pt + ' min'], ['Mass', (potato(pc, pt) > 0 ? '+' : '') + f(potato(pc, pt), 1) + '%']]; },
  sound: function (C, nz) { nz('lowpass', 260, 0.3, 0.07, 0.1); },
  build: function (E) {
    O = {}; st = 0; cl = 0; cr = 0.6; ce = 0.3; pv = 1; bv = 1; burst = false; pc = 0; pt = 60; tankReset(); var S = E.scene, i, r = E.UI ? E.UI.rng(5) : Math.random;
    S.background = E.canvas(16, 256, function (x, W, H) { var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#123a52'); g.addColorStop(0.6, '#0c2438'); g.addColorStop(1, '#071420'); x.fillStyle = g; x.fillRect(0, 0, W, H); }); S.fog = new T.Fog(0x0c2438, 18, 50);
    E.env(0xc9ecfa, 0x4f7f96, 0x10202c, [[5, 8, 6, 8, 5, 7], [-8, 4, 5, 3, 7, 4], [0, 4, -8, 9, 3, 2]]); S.add(new T.HemisphereLight(0xe4f6ff, 0x24343e, 0.6)); E.sun(0xfff6e8, 1.0, [4, 10, 8], 8);
    E.rbox(11, 0.3, 4.6, 0.08, E.mat(0x1c3344, { roughness: 0.5, metalness: 0.2 }), [0, -0.15, 0]);
    var G = O.g = [new T.Group(), new T.Group(), new T.Group()]; G.forEach(function (g) { S.add(g); });
    function M(g, m, p, r0, k, sh) { var o = E.mesh(g, m, p, G[k], sh); if (r0) o.rotation.set(r0[0], r0[1], r0[2]); return o; }
    var glass = new T.MeshPhysicalMaterial({ color: 0xd8f2ff, transparent: true, opacity: 0.16, roughness: 0.04, clearcoat: 1, depthWrite: false, side: T.DoubleSide });
    // 1: the tank
    [[0, 1.95, 1.06, 6.3, 3.6, 0.06], [0, 1.95, -1.06, 6.3, 3.6, 0.06]].forEach(function (q) { M(new T.BoxGeometry(q[3], q[4], q[5]), glass, [q[0], q[1], q[2]], null, 0, false); }); [-3.12, 3.12].forEach(function (x) { M(new T.BoxGeometry(0.06, 3.6, 2.12), glass, [x, 1.95, 0], null, 0, false); }); E.rbox(6.5, 0.2, 2.4, 0.05, E.mat(0x2c4a5e, { metalness: 0.4, roughness: 0.4 }), [0, 0.12, 0], G[0]);
    function water() { return new T.MeshPhysicalMaterial({ color: 0x5cc4f0, transparent: true, opacity: 0.17, roughness: 0.05, depthWrite: false }); }
    O.wl = M(new T.BoxGeometry(3.02, 2.5, 2.04), water(), [-1.57, 1.6, 0], null, 0, false); O.wr = M(new T.BoxGeometry(3.02, 2.5, 2.04), water(), [1.57, 1.6, 0], null, 0, false);
    var sm = new T.MeshBasicMaterial({ color: 0x9fe4ff, transparent: true, opacity: 0.55, side: T.DoubleSide, depthWrite: false }); O.sl = M(new T.PlaneGeometry(3.02, 2.04), sm, [-1.57, 2.85, 0], [-Math.PI / 2, 0, 0], 0, false); O.sr = M(new T.PlaneGeometry(3.02, 2.04), sm, [1.57, 2.85, 0], [-Math.PI / 2, 0, 0], 0, false);
    var sh = new T.Shape(); sh.moveTo(-1.03, 0.22); sh.lineTo(1.03, 0.22); sh.lineTo(1.03, 3.74); sh.lineTo(-1.03, 3.74); O.pore = []; for (var a = 0; a < 5; a++) for (var b = 0; b < 9; b++) { var h = new T.Path(), px = -0.8 + a * 0.4, py = 0.45 + b * 0.385; h.absarc(px, py, 0.085, 0, 6.283, true); sh.holes.push(h); O.pore.push([py, -px]); }
    var mg = new T.ExtrudeGeometry(sh, { depth: 0.07, bevelEnabled: false, curveSegments: 6 }); mg.translate(0, 0, -0.035); M(mg, new T.MeshStandardMaterial({ color: 0xe9c46a, roughness: 0.6, transparent: true, opacity: 0.82, side: T.DoubleSide }), [0, 0, 0], [0, Math.PI / 2, 0], 0, false);
    O.W = []; O.Z = []; var NW = E.low ? 130 : 220, NS = 40; O.im = new T.InstancedMesh(new T.SphereGeometry(0.062, 10, 8), new T.MeshStandardMaterial({ color: 0x55bdf5, roughness: 0.25, emissive: 0x0d4a75, emissiveIntensity: 0.6 }), NW); O.is = new T.InstancedMesh(E.join([[new T.IcosahedronGeometry(0.13, 1), E.M(-0.1, 0, 0), 0xc24e06], [new T.IcosahedronGeometry(0.13, 1), E.M(0.1, 0.03, 0), 0xdc7414]]), new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.4 }), NS * 2);
    [O.im, O.is].forEach(function (m) { m.frustumCulled = false; G[0].add(m); });
    function mk(s, sp) { return { s: s, p: new T.Vector3(s * (0.3 + r() * 2.6), 0.45 + r() * 2.2, (r() - 0.5) * 1.8), v: new T.Vector3((r() - 0.5), (r() - 0.5), (r() - 0.5)).normalize().multiplyScalar(sp * (0.7 + r() * 0.6)), k: 0 }; }
    for (i = 0; i < NW; i++) O.W.push(mk(i % 2 ? 1 : -1, 1.5)); for (i = 0; i < NS * 2; i++) O.Z.push(mk(i < NS ? -1 : 1, 0.6));
    O.arr = new T.Group(); O.arr.position.set(0, 4.35, 0); G[0].add(O.arr); var am = new T.MeshBasicMaterial({ color: 0x5ce1ff }), a1 = new T.Mesh(new T.CylinderGeometry(0.09, 0.09, 1.3, 16), am), a2 = new T.Mesh(new T.ConeGeometry(0.24, 0.5, 20), am); a1.rotation.z = a2.rotation.z = -Math.PI / 2; a1.position.x = -0.25; a2.position.x = 0.62; O.arr.add(a1); O.arr.add(a2);
    // 2: a plant cell and a red blood cell in one dish
    M(new T.BoxGeometry(9.2, 3.3, 3.1), new T.MeshPhysicalMaterial({ color: 0xd8f2ff, transparent: true, opacity: 0.1, roughness: 0.04, depthWrite: false }), [0, 1.8, 0], null, 1, false); O.sol = new T.MeshPhysicalMaterial({ color: 0x8cc8e8, transparent: true, opacity: 0.12, roughness: 0.05, depthWrite: false }); M(new T.BoxGeometry(9.05, 3.0, 2.95), O.sol, [0, 1.68, 0], null, 1, false);
    var PC = new T.Group(); PC.position.set(-1.75, 1.75, 0); PC.rotation.y = 0.22; G[1].add(PC); var BC = new T.Group(); BC.position.set(2.75, 1.75, 0); BC.rotation.set(0.62, 0, -0.18); G[1].add(BC);
    function sph() { return new T.SphereGeometry(1, E.low ? 48 : 80, E.low ? 32 : 52); } function base(g) { return Float32Array.from(g.attributes.position.array); }
    var wg = sph(), wb = base(wg); sbox(wg, wb, 2.12, 1, 0.92, 0.13); O.wall = new T.Mesh(wg, new T.MeshPhysicalMaterial({ color: 0x7cc455, transparent: true, opacity: 0.17, roughness: 0.35, side: T.DoubleSide, depthWrite: false })); O.wall.renderOrder = 3; PC.add(O.wall); var eg = new T.EdgesGeometry(new T.BoxGeometry(4.24, 2, 1.84)); O.wall.add(new T.LineSegments(eg, new T.LineBasicMaterial({ color: 0xcdeeb4, transparent: true, opacity: 0.55 })));
    O.pg = sph(); O.pb = base(O.pg); var pm = new T.Mesh(O.pg, new T.MeshPhysicalMaterial({ color: 0xe8cf7a, transparent: true, opacity: 0.2, roughness: 0.25, depthWrite: false })); pm.renderOrder = 2; PC.add(pm); O.vm = new T.MeshPhysicalMaterial({ color: 0x8a1560, transparent: true, opacity: 0.93, roughness: 0.3, clearcoat: 0.3, envMapIntensity: 0.5 }); O.vg = sph(); O.vb = base(O.vg); var vm = new T.Mesh(O.vg, O.vm); vm.renderOrder = 1; PC.add(vm);
    O.nuc = new T.Mesh(new T.SphereGeometry(0.2, 24, 18), E.mat(0x7a5a2c, { roughness: 0.5 })); PC.add(O.nuc);
    O.bg = sph(); O.bb = base(O.bg); O.bm = new T.MeshPhysicalMaterial({ color: 0x9c0f12, roughness: 0.42, clearcoat: 0.3, envMapIntensity: 0.6 }); O.bc = new T.Mesh(O.bg, O.bm); O.bc.castShadow = true; BC.add(O.bc);
    O.leak = new T.Group(); for (i = 0; i < 40; i++) { var q = new T.Mesh(new T.SphereGeometry(0.05, 8, 6), new T.MeshBasicMaterial({ color: 0xd84a3a, transparent: true, opacity: 0.7 })), d = new T.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize().multiplyScalar(0.6 + r() * 1.1); q.position.copy(d); O.leak.add(q); } O.leak.position.set(2.75, 1.75, 0); G[1].add(O.leak);
    O.wa = []; var wgm = new T.SphereGeometry(0.055, 8, 6), wmm = new T.MeshBasicMaterial({ color: 0x6cd6ff }); for (i = 0; i < 60; i++) { var w = new T.Mesh(wgm, wmm), n = new T.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize(); G[1].add(w); O.wa.push({ m: w, n: n, u: r(), c: i % 2 }); }
    // 3: potato strips in six tubes
    E.rbox(7.4, 0.18, 1.3, 0.05, E.mat(0x8a5a34, { roughness: 0.7 }), [0, 0.12, 0], G[2]); E.rbox(7.4, 0.14, 1.3, 0.05, E.mat(0x8a5a34, { roughness: 0.7 }), [0, 1.95, 0], G[2]); [-3.6, 3.6].forEach(function (x) { E.rbox(0.18, 2.0, 1.2, 0.04, E.mat(0x74492a, { roughness: 0.7 }), [x, 1.05, 0], G[2]); });
    O.pot = []; O.tag = []; TUBE.forEach(function (c, j) { var x = -2.85 + j * 1.14; M(new T.CylinderGeometry(0.42, 0.42, 2.6, 32, 1, true), glass, [x, 1.62, 0], null, 2, false); M(new T.SphereGeometry(0.42, 32, 16, 0, 6.283, Math.PI / 2, Math.PI / 2), glass, [x, 0.32 + 0.0, 0], null, 2, false).scale.y = 0.35; M(new T.CylinderGeometry(0.39, 0.39, 2.0, 32), new T.MeshPhysicalMaterial({ color: new T.Color(0x9fdcf6).lerp(new T.Color(0xf0b45a), c * 0.6), transparent: true, opacity: 0.32, roughness: 0.05, depthWrite: false }), [x, 1.28, 0], null, 2, false);
      var po = M(new T.BoxGeometry(0.3, 1.25, 0.3), E.mat(0xf1dfa2, { roughness: 0.65 }), [x, 1.0, 0], [0, 0.3, 0.1], 2); O.pot.push(po); E.sign(c.toFixed(1), 0.62, 0.34, '#f4f0e2', '#14232e', [x, 2.0, 0.68], G[2]); var tg = M(new T.TorusGeometry(0.5, 0.045, 12, 40), new T.MeshBasicMaterial({ color: 0x5ce1ff }), [x, 2.95, 0], [Math.PI / 2, 0, 0], 2, false); O.tag.push(tg); });
    E.sign('Sugar solution, mol/dm³', 3.4, 0.3, '#0c2438', '#d6f0fb', [0, 0.12, 0.7], G[2]);
    show(); E.view(CAM[0][0], CAM[0][1], 3, 24); E.ctl.maxPolarAngle = Math.PI / 2 + 0.03;
    var m4 = new T.Matrix4(), qt = new T.Quaternion(), sc = new T.Vector3(1, 1, 1), eu = new T.Euler(), zero = new T.Vector3(0, 0, 0), tick = 0, tt = 0;
    E.upd.push(function (dt) { tt += dt;
      if (st === 0) { stepTank(dt); tick -= dt; if (tick < 0) { tick = 0.25; if (O.s) O.s(); } pose(); var top = [0.3 + 2.5 * vl / 100, 0.3 + 2.5 * vr / 100], want = Math.round(O.W.length * vr / (vl + vr)), have = 0; O.W.forEach(function (w) { if (w.s > 0) have++; });
        O.W.forEach(function (w, i) { var p = w.p, v = w.v, lim = top[w.s > 0 ? 1 : 0]; p.addScaledVector(v, dt); if (p.y < 0.32) { p.y = 0.32; v.y = Math.abs(v.y); } if (p.y > lim) { p.y = lim; v.y = -Math.abs(v.y); } if (Math.abs(p.z) > 0.95) { p.z = Math.sign(p.z) * 0.95; v.z = -Math.sign(p.z) * Math.abs(v.z); } if (Math.abs(p.x) > 3.02) { p.x = Math.sign(p.x) * 3.02; v.x = -Math.sign(p.x) * Math.abs(v.x); }
          if (p.x * w.s < 0.1) { var go = v.x * w.s < 0, c = w.s > 0 ? conc(cr, vr) : conc(cl, vl), ok = Math.random() < 0.5 * (1 - 0.45 * c); if (w.s > 0 ? have < want - 1 : have > want + 1) ok = false; else if (w.s > 0 ? have > want + 2 : have < want - 2) ok = true; var ot = top[w.s > 0 ? 0 : 1]; if (go && ok && p.y < ot) { var bp = O.pore[(i * 7 + Math.floor(tt * 3)) % 45], y = Math.min(bp[0], ot - 0.05); p.y = y; p.z = bp[1]; have -= w.s; w.s = -w.s; p.x = w.s * 0.12; } else if (go) { p.x = w.s * 0.1; v.x = w.s * Math.abs(v.x); } }
          m4.makeTranslation(p.x, p.y, p.z); O.im.setMatrixAt(i, m4); }); O.im.instanceMatrix.needsUpdate = true;
        O.Z.forEach(function (w, i) { var j = i % 40, on = j < Math.round((i < 40 ? cl : cr) * 40), p = w.p, v = w.v, lim = top[w.s > 0 ? 1 : 0] - 0.1; p.addScaledVector(v, dt); if (p.y < 0.45) { p.y = 0.45; v.y = Math.abs(v.y); } if (p.y > lim) { p.y = lim; v.y = -Math.abs(v.y); } if (Math.abs(p.z) > 0.8) { p.z = Math.sign(p.z) * 0.8; v.z = -Math.sign(p.z) * Math.abs(v.z); } if (p.x * w.s > 2.8) { p.x = w.s * 2.8; v.x = -w.s * Math.abs(v.x); } if (p.x * w.s < 0.3) { p.x = w.s * 0.3; v.x = w.s * Math.abs(v.x); }
          eu.set(tt * 0.7 + i, tt * 0.5 + i * 2, 0); qt.setFromEuler(eu); m4.compose(p, qt, on ? sc : zero); O.is.setMatrixAt(i, m4); }); O.is.instanceMatrix.needsUpdate = true; }
      if (st === 1) { var a = plantV(ce), b = burst ? 1.6 : Math.min(1.6, bloodV(ce)), k = Math.min(1, dt * 1.1), o1 = pv, o2 = bv; pv += (a - pv) * k; bv += (b - bv) * k; if (!burst && bloodV(ce) >= 1.6 && bv > 1.57) burst = true; if (Math.abs(o1 - pv) + Math.abs(o2 - bv) > 1e-4) show(); if (burst) { O.leak.visible = true; O.leak.scale.setScalar(1 + 0.12 * Math.sin(tt * 0.8)); }
        O.wa.forEach(function (w) { var d = w.c ? a - pv : burst ? 0 : b - bv, dir = d > 0.004 ? -1 : d < -0.004 ? 1 : (w.u * 60 | 0) % 2 ? 1 : -1; w.u = (w.u + dt * 0.35) % 1; var u = dir > 0 ? w.u : 1 - w.u, k2 = 0.75 + u * 0.75; if (w.c) w.m.position.set(-1.75 + w.n.x * 2.6 * k2, 1.75 + w.n.y * 1.25 * k2, w.n.z * 1.2 * k2 + 0.1); else w.m.position.set(2.75 + w.n.x * 1.45 * k2, 1.75 + w.n.y * 1.2 * k2, w.n.z * 1.3 * k2); }); }
    });
  },
  spots: [
    { s: 0, n: 'Partially permeable membrane', p: [0, 2.4, 1.0], t: 'The membrane has very small pores. Water molecules are small enough to pass. Sugar molecules are too large. A membrane that lets some molecules pass and not others is called partially permeable. In a real cell membrane, most of the water passes through protein channels called aquaporins.' },
    { s: 0, n: 'Water molecules', p: [-2.2, 1.0, 0.7], t: 'The small blue balls are water molecules. They move at random in every direction, and they cross the membrane both ways all the time. Osmosis is the net movement of water: more go one way than the other. The drawing shows a few hundred. A real drop holds more than a thousand million million million.' },
    { s: 0, n: 'Sugar molecules', p: [2.2, 1.6, 0.7], t: 'The orange shapes are sugar (sucrose) molecules. Water molecules are attracted to them, so fewer are free to cross. A solution with more sugar has a lower water potential.' },
    { s: 0, n: 'The water levels', p: [2.4, 3.2, 0.7], t: 'Net movement goes from the dilute side to the concentrated side, so the level there rises. The higher level pushes back. When this pressure balances the difference in concentration, water crosses equally in both directions. This is dynamic equilibrium.' },
    { s: 1, n: 'Cell wall', p: [-3.2, 2.75, 0.7], t: 'The wall is made of cellulose. It is strong and it lets water and sugar pass freely. It does not let the cell burst. In pure water the cell pushes on the wall and the wall pushes back: this is turgor pressure. It keeps soft plants upright.' },
    { s: 1, n: 'Vacuole and cell membrane', p: [-1.4, 1.75, 0.95], t: 'This is a cell of red onion. Its vacuole holds coloured cell sap. In a strong solution water leaves, the vacuole gets smaller and darker, and the cell membrane pulls away from the wall. The cell is plasmolysed. The space is filled with the solution from outside.' },
    { s: 1, n: 'Red blood cell', p: [2.75, 2.1, 1.0], t: 'An animal cell has no wall. In pure water it swells and bursts (lysis). In a strong solution it shrinks and becomes spiky (crenated). This is why the kidneys keep the concentration of blood plasma almost constant, and why a drip in hospital has the same concentration as the blood.' },
    { s: 2, n: 'Potato strips', p: [-2.85, 1.2, 0.4], t: 'Each strip was cut to the same size, dried with paper and weighed. After an hour it is dried and weighed again. Percentage change in mass is used because the strips do not all start with the same mass.' },
    { s: 2, n: 'Where the change is zero', p: [-1.4, 1.2, 0.4], t: 'Between 0.2 and 0.4 mol/dm³ the strip gains no mass and loses none. Here the solution has the same water potential as the potato cells. Reading this point from a graph tells you the concentration inside the cells.' }
  ].map(function (s) { s.cam = CAM[s.s][0]; s.look = CAM[s.s][1]; s.off = function () { return s.s !== st; }; return s; }),
  onspot: function (s) { if (s && s.s !== undefined && s.s !== st) { st = s.s; if (O.sync) O.sync(); show(); } },
  controls: function (b, E, U) { var ch = U.btns(b, NAME.map(function (n, i) { return [n, function () { sw(i); }]; })), box = U.el('div'); box.style.cssText = 'display:grid;gap:14px'; b.appendChild(box); function sw(i, still) { press(ch, i); box.innerHTML = ''; O.s = null; if (still) st = i; else look(E, i); P[i](box, U); show(); } O.re = O.sync = function () { sw(st, 1); }; if (!O.g) { finish(); settle(); } sw(st, 1); },
  onstep: function (k, E) { if (E.home) E.fly(CAM[st][0], CAM[st][1]); },
  testTitle: 'Two investigations', testText: 'First find the concentration inside potato cells from the change in mass of the strips. Then measure how the volume of the plant cell and the red blood cell changes with the solution outside.', model: 'The potato results follow a curve fitted to typical class results, with a random error of about 1% of the mass. The cell volumes come from a simple model in which only water crosses the membrane.',
  test: function (b, E, U) {
    var ch = U.btns(b, [['Potato strips', function () { go(0); }], ['Two cells', function () { go(1); }]]), box = U.el('div'), tab, m = 0; box.style.cssText = 'display:grid;gap:14px'; b.appendChild(box);
    function go(k, still) { m = k; press(ch, k); box.innerHTML = ''; O.s = null; if (still) st = k ? 1 : 2; else look(E, k ? 1 : 2); if (k) pCell(box, U); else pPot(box, U, 1);
      U.btns(box, k ? [['Record both volumes', function () { settle(); show(); tab.add([ce.toFixed(2), (plantV(ce) * 100 * (1 + (Math.random() - 0.5) * 0.01)).toFixed(0), burst ? 'burst' : (bv * 100 * (1 + (Math.random() - 0.5) * 0.01)).toFixed(0)]); }, 1]] : [['Dry and weigh the strip', function () { if (!pt) return; var m0 = 4.6 + Math.random() * 0.8, m1 = m0 * (1 + potato(pc, pt) / 100 + (Math.random() - 0.5) * 0.014); m0 = +m0.toFixed(2); m1 = +m1.toFixed(2); tab.add([pt + ' min', pc.toFixed(1), m0.toFixed(2), m1.toFixed(2), ((m1 - m0) / m0 * 100).toFixed(1)]); }, 1]]);
      tab = k ? U.table(box, [['Sugar outside', 'mol/dm³'], ['Plant cell', '%'], ['Blood cell', '%']], { x: 0, y: [1, 2], x0: 0, x1: 1, y0: 0, y1: 180, xl: 'Sugar outside / mol/dm³', yl: 'Volume / % of normal' }) : U.table(box, [['Time', ''], ['Sugar', 'mol/dm³'], ['Mass before', 'g'], ['Mass after', 'g'], ['Change', '%']], { x: 1, y: [4], by: 0, join: 1, x0: 0, x1: 1, y0: -30, y1: 20, xl: 'Sugar solution / mol/dm³', yl: 'Change in mass / %' }); show(); }
    O.re = function () { go(m, 1); }; O.sync = null; go(0);
  },
  exp: ['Explain osmosis', 'Explain why the cucumber slice goes soft in salty water, and why a red blood cell bursts in pure water but a plant cell does not. Use the word net.', ['Osmosis is the net movement of water molecules through a partially permeable membrane, from a dilute solution (higher water potential) to a concentrated solution (lower water potential).', 'Water moves both ways all the time. Net movement stops when the water potential is the same on both sides.', 'In salty water more water leaves the cucumber cells than enters. The cells lose turgor pressure and become flaccid, so the slice is soft.', 'In pure water, water enters both cells. The strong cellulose wall of the plant cell pushes back, so it becomes turgid. The red blood cell has only a thin membrane, so it bursts.', 'The potato strips have no change in mass at about 0.27 mol/dm³. This solution has the same water potential as the potato cells.', 'For higher levels: water potential = solute potential + pressure potential. In a turgid cell the solute potential is negative and the pressure potential is positive.']],
  chTitle: 'Challenge: osmosis', chText: 'Use the tank, the cells and your potato graph.',
  challenge: function (b, E, U) { U.quiz(b, [
    ['Pure water is on the left and sugar solution is on the right. Which statement is correct?', ['Water moves only from left to right', 'Water moves both ways, but more moves from left to right', 'Sugar moves from right to left'], 1, 'Water molecules cross in both directions. The net movement is towards the sugar solution. Sugar is too large to pass.', 'watch the blue balls at the membrane.'],
    ['A plant cell is put in 0.8 mol/dm³ sugar solution. What does it look like after some time?', ['Turgid', 'Burst', 'Plasmolysed'], 2, 'Water leaves by osmosis, and the cell membrane pulls away from the wall.', 'set 0.80 at the two cells.'],
    ['A strip of potato has a mass of 5.00 g at the start and 5.60 g after an hour in water. What is the percentage change?', ['+12%', '+0.6%', '+11%'], 0, '(5.60 − 5.00) ÷ 5.00 × 100 = +12%. Divide by the mass at the start.', 'use the change divided by the first mass.'],
    ['Why is a red blood cell more easily damaged in pure water than a plant cell?', ['It has no cell wall', 'It has no membrane', 'It contains no water'], 0, 'The cellulose wall of a plant cell pushes back and stops the cell from bursting.', 'open points 5 and 7.'],
    ['A potato graph crosses zero change at 0.27 mol/dm³. What does this tell you?', ['No water molecules move at this concentration', 'The potato cells hold no sugar', 'The solution and the potato cells have the same water potential'], 2, 'Water still moves both ways, but there is no net movement, so the mass does not change.', 'open point 9.']]); },
  can: ['I can define osmosis with the words net, water and partially permeable membrane.', 'I can describe turgid, flaccid and plasmolysed plant cells.', 'I can explain why animal cells burst or shrink.', 'I can use a graph of percentage change in mass to find the concentration inside cells.']
});
})();
