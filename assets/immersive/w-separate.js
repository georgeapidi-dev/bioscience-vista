/* EduZella Immersive: separation lab and refinery. Filtration and crystallisation, distillation of ethanol and water, and a fractionating column.
   Boiling points are data-book values for straight-chain alkanes (rounded to 1 °C). Tray temperatures are rounded for a simple model of a column;
   a real refinery separates lubricating oil and bitumen in a second column at low pressure. The distillation curves are a smooth model of 50 cm³ of
   ethanol mixed with 50 cm³ of water, with and without a fractionating column. Author: EduZella. */
(function () {
var T = THREE, O = {}, st = 0, mx = 0, me = 0, fr = 0, frun = false, vol = 0, drun = false, col = 1, nc = 8, clock = 0, done = null;
var MIX = [['Sand and water', 'the sand'], ['Salt solution', 'the salt crystals'], ['Salt solution', 'the pure water'], ['Ethanol and water', 'the ethanol'], ['Crude oil', 'petrol, diesel and the other fractions']];
var MT = ['Filtration', 'Crystallisation', 'Simple distillation', 'Fractional distillation'];
var RIGHT = [0, 1, 2, 3, 3];
var WHY = [
  ['Works. Sand does not dissolve, so its grains are too big to pass through the paper. The sand is the residue and the water is the filtrate.', 'Does not suit. Crystallisation is for a solid that has dissolved, and sand has not.', 'It would work, but it wastes energy: filtering takes a minute.', 'Not needed: only one liquid is present.'],
  ['Does not work. The salt is dissolved, so its particles pass through the paper with the water.', 'Works. Heat to evaporate some of the water, stop when crystals start to form, and leave the solution to cool. Then filter and dry the crystals.', 'It collects the water and leaves salt in the flask. To get good crystals, crystallisation is better.', 'Not needed: salt does not boil anywhere near 100 °C.'],
  ['Does not work. The dissolved salt passes through the paper.', 'It gives the salt, but the water escapes into the air.', 'Works. The water boils and leaves, and the condenser turns the steam back into pure water. The salt stays in the flask.', 'Not needed: only the water boils.'],
  ['Does not work. Both are liquids and pass through the paper.', 'Does not work. There is no dissolved solid.', 'Only partly works. The boiling points, 78 °C and 100 °C, are close, so a lot of water comes over with the ethanol.', 'Works. Ethanol boils at 78 °C and water at 100 °C. The column lets the water condense and run back, so mostly ethanol leaves at the top.'],
  ['Does not work. Crude oil is a mixture of liquids.', 'Does not work. The aim is to separate liquids.', 'Does not work well. There are too many liquids with boiling points close together.', 'Works. Each fraction condenses at its own height in the column.']];
var BP = { 1: -162, 2: -89, 3: -42, 4: -1, 5: 36, 6: 69, 7: 98, 8: 126, 9: 151, 10: 174, 11: 196, 12: 216, 13: 235, 14: 254, 15: 271, 16: 287, 17: 302, 18: 316, 19: 330, 20: 343, 21: 357, 22: 369, 23: 380, 24: 391, 25: 402 };
// from the bottom of the column to the top: name, tray temperature, colour, use
var FR = [['Bitumen', 370, 0x1c1714, 'making roads'], ['Lubricating oil', 345, 0x5a3a1c, 'lubricants, waxes and polishes'], ['Fuel oil', 310, 0x7d4a18, 'fuel for ships and home heating'], ['Diesel oil', 250, 0xb8761f, 'fuel for diesel engines'], ['Kerosene', 170, 0xd9a13b, 'jet fuel'], ['Naphtha', 120, 0xe7c566, 'making chemicals'], ['Petrol', 30, 0xf3dfa0, 'fuel for cars'], ['Refinery gas', 20, 0xbfe6ff, 'gas for heating and cooking']];
function frac(n) { var b = BP[n]; if (b > 370) return 0; for (var i = 1; i < 7; i++) if (b > FR[i][1]) return i; return 7; }
function head(v, c) { return c ? 78 + 22 / (1 + Math.exp(-(v - 52) / 1.2)) : 81 + 19 / (1 + Math.exp(-(v - 45) / 11)); }
function yT(i) { return 0.75 + i * 0.62; }
function comp(n) { return 'C' + String(n).replace(/\d/g, function (d) { return '₀₁₂₃₄₅₆₇₈₉'[d]; }) + 'H' + String(2 * n + 2).replace(/\d/g, function (d) { return '₀₁₂₃₄₅₆₇₈₉'[d]; }); }
function pose() {
  if (!O.fil) return; O.fil.scale.y = Math.max(0.02, fr); O.pour.scale.y = Math.max(0.02, 1 - fr); O.pour.visible = fr < 0.97; O.drip.visible = frun; O.sand.visible = fr > 0.02;
  O.rec.scale.y = Math.max(0.02, vol / 100); O.pot.scale.y = 1 - 0.75 * vol / 100; O.colm.visible = !!col; O.th.scale.y = head(vol, col) / 100;
  var x = O.scr.image.getContext('2d'); x.fillStyle = '#0b1a14'; x.fillRect(0, 0, 320, 128); x.fillStyle = '#7dffb0'; x.font = '700 24px system-ui'; x.textAlign = 'left'; x.fillText('TEMP', 14, 38); x.fillText('VOLUME', 14, 100); x.textAlign = 'right'; x.font = '700 42px system-ui'; x.fillText((vol || drun ? head(vol, col) : 21).toFixed(0) + ' °C', 306, 48); x.fillText(vol.toFixed(0) + ' cm³', 306, 110); O.scr.needsUpdate = true;
}
function show() { if (O.s) O.s(); pose(); }
function track(dt) {   // molecules rise until they reach a tray that is cooler than their boiling point
  clock += dt; O.mol.forEach(function (m) { var i = frac(m.n), u = (clock * 0.22 + m.o) % 1, top = i === 7 ? 5.5 : yT(i) + 0.14, y0 = 0.62, a = m.a + clock * 0.5; if (i === 0) { m.b.position.set(4.4 + Math.cos(m.a) * 0.55 + u * 0.6, 0.34, Math.sin(m.a) * 0.5); return; }
    if (u < 0.7) m.b.position.set(4.4 + Math.cos(a) * 0.42, y0 + (top - y0) * u / 0.7, Math.sin(a) * 0.42); else { var w = (u - 0.7) / 0.3; m.b.position.set(4.4 + Math.cos(a) * 0.42 * (1 - w) + w * 1.6, i === 7 ? top + w * 0.1 : yT(i) + 0.12, Math.sin(a) * 0.42 * (1 - w)); } });
}
function pick() { if (O.star) { O.star.n = nc; O.star.b.scale.setScalar(1); } show(); }
function press(ch, k) { [].forEach.call(ch, function (q, j) { q.setAttribute('aria-pressed', String(j === k)); }); }
function pMix(b, U) {
  b.appendChild(U.el('p', 'mute', 'Choose a mixture and what you want from it. Then choose a method.'));
  press(U.btns(b, MIX.map(function (m, i) { return [m[0] + ': get ' + m[1], function () { mx = i; done = null; O.re(); }]; })), mx);
  press(U.btns(b, MT.map(function (m, i) { return [m, function () { me = i; done = [mx, i]; if (i === 0) { fr = 0; frun = !!O.fil; if (!O.fil) fr = 1; } O.re(); }]; })), done ? me : -1);
  var rd = U.reads(b, [['r', 'Result']]); O.s = function () { rd('r', done ? WHY[done[0]][done[1]] : 'choose a method'); }; O.s();
}
function pDist(b, U) {
  press(U.btns(b, [['With a fractionating column', function () { col = 1; vol = 0; drun = false; O.re(); }], ['Without a column', function () { col = 0; vol = 0; drun = false; O.re(); }]]), col ? 0 : 1);
  U.btns(b, [['Heat the flask', function () { if (!O.fil) { vol = 90; show(); return; } if (vol >= 90) vol = 0; drun = true; }, 1], ['Reset', function () { vol = 0; drun = false; show(); }]]);
  var rd = U.reads(b, [['t', 'Temperature of the vapour'], ['v', 'Liquid collected'], ['w', 'What is coming over']]);
  O.s = function () { var h = head(vol, col); rd('t', vol || drun ? h.toFixed(0) + ' °C' : '21 °C, not boiling yet'); rd('v', vol.toFixed(0) + ' cm³'); rd('w', !vol && !drun ? 'nothing yet' : h < 79.5 ? 'nearly all ethanol' : h > 98.5 ? 'water' : 'a mixture of ethanol and water'); }; O.s();
}
function pRef(b, U) {
  U.slider(b, 'Carbon atoms in the molecule', 1, 25, nc, 1, function (v) { return v + ' carbon atoms, ' + comp(v); }, function (v) { nc = v; pick(); });
  var rd = U.reads(b, [['b', 'Boiling point'], ['f', 'Fraction'], ['w', 'Where it leaves'], ['u', 'Use of this fraction']]);
  O.s = function () { var i = frac(nc); rd('b', BP[nc] < 0 ? '−' + Math.abs(BP[nc]) + ' °C' : BP[nc] + ' °C'); rd('f', FR[i][0]); rd('w', i === 0 ? 'the bottom: it does not boil at 370 °C' : i === 7 ? 'the top: it is still a gas at 20 °C' : 'the tray at about ' + FR[i][1] + ' °C'); rd('u', FR[i][3]); }; O.s();
}
var CAM = [[[-4, 2.9, 5.6], [-4, 1.3, 0]], [[-0.3, 3.3, 7.2], [-0.2, 1.8, 0]], [[4.7, 3.9, 9.2], [4.9, 2.9, 0]]];
function look(E, k) { st = k; if (E && E.home) E.fly(CAM[k][0], CAM[k][1]); }
VFE.world('separate', {
  title: 'Separation lab and refinery', alt: 'A filter funnel, a distillation apparatus and a tall fractionating column with trays, side by side, in 3D.', vr: { s: 3.6, p: [0, -1.7, 6.5] },
  q: 'Petrol, jet fuel and road tar all come out of the same black liquid. How are they separated?', intro: 'Almost nothing in nature is pure. Sea water, crude oil and the juice in a fruit are all mixtures. Because the substances in a mixture are not chemically combined, a physical difference between them, such as particle size, solubility or boiling point, is enough to pull them apart. Here you will choose the right method for five mixtures, distil ethanol from water, and send molecules up a refinery column.', hint: 'Compare a molecule with one carbon atom and a molecule with twenty. Which one is harder to turn into a gas?',
  how: 'Choose a station: pick a method, distil, or run the refinery. Drag to look round. Tap a number to study it.',
  hud: function () { return st === 1 ? [['Vapour', (vol || drun ? head(vol, col) : 21).toFixed(0) + ' °C'], ['Collected', vol.toFixed(0) + ' cm³']] : st === 2 ? [['Molecule', comp(nc)], ['Boils at', (BP[nc] < 0 ? '−' : '') + Math.abs(BP[nc]) + ' °C'], ['Fraction', FR[frac(nc)][0]]] : [['Mixture', MIX[mx][0]], ['You want', MIX[mx][1]]]; },
  sound: function (C, nz) { nz('lowpass', 240, 0.4, 0.08, 0.12); },
  build: function (E) {
    var M = function (g, m, p, r, sh) { var o = E.mesh(g, m, p, null, sh); if (r) o.rotation.set(r[0], r[1], r[2]); return o; }, Cy = function (a, b, h, m, p, r, n) { return M(new T.CylinderGeometry(a, b, h, n || 28), m, p, r); };   // r: rotation
    var S = E.scene; O = {}; st = 0; mx = 0; fr = 0; frun = false; vol = 0; drun = false; col = 1; nc = 8; clock = 0; done = null;
    S.background = E.canvas(16, 256, function (x, W, H) { var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#143b45'); g.addColorStop(0.62, '#0b2130'); g.addColorStop(1, '#091421'); x.fillStyle = g; x.fillRect(0, 0, W, H); }); S.fog = new T.Fog(0x0b2130, 20, 55);
    E.env(0xbfe2ee, 0x4f7f90, 0x13202a, [[5, 8, 6, 8, 5, 7], [-8, 4, 5, 3, 7, 4], [0, 4, -8, 9, 3, 2]]); S.add(new T.HemisphereLight(0xdff4ff, 0x203038, 0.6)); E.sun(0xfff3e2, 1.2, [5, 12, 8], 10);
    var dark = E.mat(0x1c2c3a, { metalness: 0.6, roughness: 0.34 }), steel = E.mat(0xaebac6, { metalness: 0.85, roughness: 0.3 }), glass = function (o) { return new T.MeshPhysicalMaterial({ color: 0xd8f0ff, transparent: true, opacity: o, roughness: 0.04, side: T.DoubleSide, depthWrite: false }); }, liq = function (c, o) { return new T.MeshPhysicalMaterial({ color: c, transparent: true, opacity: o, roughness: 0.08, depthWrite: false }); }, G = function (g, o, p, r) { var m = M(g, glass(o), p, r, false); m.renderOrder = 6; return m; };
    E.rbox(14.6, 0.3, 5, 0.08, E.mat(0x1d2c38, { roughness: 0.5, metalness: 0.3 }), [0.5, -0.15, 0]); M(new T.BoxGeometry(14.62, 0.02, 0.02), new T.MeshBasicMaterial({ color: 0x5cf0d0 }), [0.5, -0.02, 2.5], null, false);
    // 1. filtration: stand, funnel with folded paper, sand, beaker; an evaporating basin with crystals
    E.rbox(1.1, 0.08, 1.2, 0.03, dark, [-4.6, 0.04, -0.4]); Cy(0.05, 0.05, 3.1, steel, [-5, 1.6, -0.4], null, 12); M(new T.TorusGeometry(0.42, 0.035, 10, 32), steel, [-4.4, 1.95, 0], [Math.PI / 2, 0, 0]); Cy(0.03, 0.03, 0.65, steel, [-4.78, 1.95, -0.22], [0, 0.5, Math.PI / 2], 8);
    G(new T.CylinderGeometry(0.72, 0.07, 0.95, 40, 1, true), 0.22, [-4.4, 2.1, 0]); G(new T.CylinderGeometry(0.07, 0.05, 0.75, 16, 1, true), 0.3, [-4.4, 1.28, 0]);
    M(new T.CylinderGeometry(0.62, 0.03, 0.82, 40, 1, true), new T.MeshStandardMaterial({ color: 0xfbfaf4, roughness: 1, side: T.DoubleSide, transparent: true, opacity: 0.75 }), [-4.4, 2.12, 0], null, false);
    O.pour = M(new T.CylinderGeometry(0.46, 0.03, 0.6, 32).translate(0, 0.3, 0), liq(0xb79a66, 0.7), [-4.4, 1.76, 0], null, false); O.sand = M(new T.CylinderGeometry(0.3, 0.03, 0.36, 28), E.mat(0xd8b46a, { roughness: 1 }), [-4.4, 1.93, 0]); O.drip = M(new T.SphereGeometry(0.045, 12, 10), liq(0x9fd8ff, 0.9), [-4.4, 0.8, 0], null, false);
    G(new T.CylinderGeometry(0.55, 0.55, 1.05, 40, 1, true), 0.2, [-4.4, 0.55, 0]); Cy(0.55, 0.55, 0.04, glass(0.3), [-4.4, 0.03, 0], null, 40).castShadow = false; O.fil = M(new T.CylinderGeometry(0.52, 0.52, 0.6, 36).translate(0, 0.3, 0), liq(0x9fd8ff, 0.6), [-4.4, 0.05, 0], null, false);
    M(new T.SphereGeometry(0.55, 36, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), new T.MeshStandardMaterial({ color: 0xf5f5f0, roughness: 0.4, side: T.DoubleSide }), [-2.9, 0.56, 0.5]).scale.y = 0.75; Cy(0.47, 0.47, 0.02, liq(0xa6dcff, 0.6), [-2.9, 0.4, 0.5], null, 36);
    for (var i = 0; i < 26; i++) { var a = i * 2.4, r = 0.4 * Math.sqrt(i / 26); M(new T.BoxGeometry(0.07, 0.07, 0.07), E.mat(0xffffff, { roughness: 0.2 }), [-2.9 + Math.cos(a) * r, 0.42 + (i % 3) * 0.015, 0.5 + Math.sin(a) * r], [0, a, 0], false); }
    // 2. distillation: heater, flask, column, thermometer, condenser with cooling water, receiver
    Cy(0.62, 0.68, 0.34, dark, [-1.4, 0.17, 0], null, 40); O.hot = Cy(0.5, 0.5, 0.03, new T.MeshBasicMaterial({ color: 0x50260f }), [-1.4, 0.36, 0], null, 36);
    G(new T.SphereGeometry(0.62, 40, 28), 0.18, [-1.4, 0.98, 0]); O.pot = M(new T.SphereGeometry(0.575, 36, 20, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5).translate(0, 0.575, 0), liq(0xaee0ff, 0.65), [-1.4, 0.42, 0], null, false); G(new T.CylinderGeometry(0.17, 0.17, 0.4, 24, 1, true), 0.25, [-1.4, 1.72, 0]);
    O.colm = new T.Group(); S.add(O.colm); var bead = new T.SphereGeometry(0.075, 12, 10), bm = glass(0.6); for (i = 0; i < 60; i++) { var bb = new T.Mesh(bead, bm); bb.position.set(-1.4 + Math.cos(i * 2.4) * 0.11, 1.95 + i * 0.02, Math.sin(i * 2.4) * 0.11); O.colm.add(bb); }
    G(new T.CylinderGeometry(0.22, 0.22, 1.35, 28, 1, true), 0.22, [-1.4, 2.55, 0]); G(new T.CylinderGeometry(0.14, 0.14, 0.7, 24, 1, true), 0.25, [-1.4, 3.5, 0]);
    Cy(0.05, 0.05, 1.5, glass(0.5), [-1.4, 4, 0], null, 12); O.th = M(new T.CylinderGeometry(0.026, 0.026, 1.3, 8).translate(0, 0.65, 0), new T.MeshBasicMaterial({ color: 0xe5484d }), [-1.4, 3.35, 0], null, false); M(new T.SphereGeometry(0.07, 12, 10), new T.MeshBasicMaterial({ color: 0xe5484d }), [-1.4, 3.33, 0], null, false);
    var P = [new T.Vector3(-1.4, 3.35, 0), new T.Vector3(1.5, 1.75, 0)], d = P[1].clone().sub(P[0]), L = d.length(), rz = Math.atan2(d.y, d.x) - Math.PI / 2, at = function (u) { var v = P[0].clone().addScaledVector(d, u); return [v.x, v.y, v.z]; };
    G(new T.CylinderGeometry(0.075, 0.075, L, 16, 1, true), 0.4, at(0.5), [0, 0, rz]); G(new T.CylinderGeometry(0.21, 0.21, L * 0.6, 28, 1, true), 0.2, at(0.55), [0, 0, rz]); M(new T.CylinderGeometry(0.19, 0.19, L * 0.58, 24), liq(0x6cc4ff, 0.22), at(0.55), [0, 0, rz], false);
    E.tube([[0.95, 1.85, 0.1], [1.0, 1.2, 0.5], [0.8, 0.3, 0.9], [0.7, 0.03, 1.8]], 0.05, E.mat(0x3f8fe0, { roughness: 0.6 })); E.tube([[-0.45, 2.95, -0.1], [-0.4, 3.3, -0.4], [-0.1, 2.0, -0.9], [0.1, 0.03, -1.7]], 0.05, E.mat(0xe0705a, { roughness: 0.6 }));
    G(new T.CylinderGeometry(0.07, 0.06, 0.45, 14, 1, true), 0.4, [1.5, 1.55, 0]); G(new T.CylinderGeometry(0.1, 0.52, 0.6, 36, 1, true), 0.2, [1.5, 0.95, 0]); G(new T.CylinderGeometry(0.52, 0.52, 0.6, 36, 1, true), 0.2, [1.5, 0.34, 0]); O.rec = M(new T.CylinderGeometry(0.49, 0.49, 0.6, 32).translate(0, 0.3, 0), liq(0xc6ecff, 0.65), [1.5, 0.05, 0], null, false); O.dd = M(new T.SphereGeometry(0.04, 10, 8), liq(0xc6ecff, 0.95), [1.5, 1.2, 0], null, false);
    Cy(0.045, 0.045, 4.2, steel, [-2.1, 2.1, -0.7], null, 12); E.rbox(1.3, 0.07, 0.8, 0.03, dark, [-1.7, 0.04, -0.7]); Cy(0.03, 0.03, 0.95, steel, [-1.75, 1.75, -0.35], [Math.PI / 2, 0, -0.8], 8);
    E.rbox(1.5, 0.74, 0.5, 0.05, dark, [0.25, 0.37, 1.55]); O.scr = E.canvas(320, 128, function () {}); M(new T.PlaneGeometry(1.32, 0.53), new T.MeshBasicMaterial({ map: O.scr }), [0.25, 0.39, 1.81], null, false);
    // 3. the refinery column, cut open at the front, with a furnace pipe, trays and outlets
    var shell = new T.MeshStandardMaterial({ color: 0x8c9aa8, metalness: 0.7, roughness: 0.4, side: T.DoubleSide }), cut = 0.95; M(new T.CylinderGeometry(0.95, 0.95, 5.4, 48, 1, true, cut, Math.PI * 2 - 2 * cut), shell, [4.4, 2.75, 0]); M(new T.SphereGeometry(0.95, 48, 16, cut + Math.PI / 2, Math.PI * 2 - 2 * cut, 0, Math.PI / 2), shell, [4.4, 5.45, 0]).scale.y = 0.4; Cy(1.05, 1.1, 0.12, dark, [4.4, 0.06, 0], null, 48);
    FR.forEach(function (f, i) { var y = i === 0 ? 0.3 : i === 7 ? 5.55 : yT(i), m = E.mat(f[2], { roughness: 0.35, metalness: 0.1 });
      if (i && i < 7) { Cy(0.9, 0.9, 0.05, steel, [4.4, y, 0], null, 44); Cy(0.84, 0.84, 0.05, m, [4.4, y + 0.04, 0], null, 44); } if (!i) Cy(0.88, 0.88, 0.3, m, [4.4, 0.28, 0], null, 44);
      Cy(0.085, 0.085, 1.2, steel, [5.85, y + 0.02, 0], [0, 0, Math.PI / 2], 16); E.sign(f[0] + (i === 7 ? '' : i ? '  ' + f[1] + ' °C' : '  over 370 °C'), 2.1, 0.34, '#f3fbff', '#123040', [7.45, y + 0.02, 0], null); });
    E.tube([[2.4, 0.2, 0.9], [2.8, 0.5, 0.6], [3.2, 0.62, 0.3], [3.7, 0.62, 0]], 0.13, E.mat(0x2a1c14, { roughness: 0.4 })); E.rbox(0.9, 0.8, 0.8, 0.05, E.mat(0x7a3b22, { roughness: 0.8 }), [2.45, 0.4, 0.9]); E.sign('FURNACE', 0.8, 0.24, '#ffd9b0', '#4a2114', [2.45, 0.45, 1.32], null);
    var bg = new T.SphereGeometry(0.055, 12, 10); O.mol = []; for (i = 0; i < 66; i++) { var n = 1 + (i * 7) % 25, f = FR[frac(n)], b = new T.Mesh(bg, new T.MeshStandardMaterial({ color: n > 22 ? 0x3a2c22 : f[2], roughness: 0.35, emissive: n > 22 ? 0 : f[2], emissiveIntensity: 0.18 })); S.add(b); O.mol.push({ b: b, n: n, o: (i * 0.618) % 1, a: i * 2.4 }); }
    O.star = { b: new T.Mesh(new T.SphereGeometry(0.12, 20, 16), new T.MeshBasicMaterial({ color: 0x5cffd2 })), n: nc, o: 0.1, a: 1.2 }; S.add(O.star.b); O.mol.push(O.star);
    track(0.01); show(); E.view([2.2, 4.8, 16.4], [1.9, 2.3, 0], 3, 30); E.ctl.maxPolarAngle = Math.PI / 2 + 0.03;
    E.upd.push(function (dt) {
      track(dt); if (frun) { fr = Math.min(1, fr + dt * 0.16); O.drip.position.y = 0.9 - ((clock * 1.6) % 1) * 0.6; if (fr >= 1) frun = false; pose(); }
      O.dd.visible = drun; O.hot.material.color.set(drun ? 0xff7a2c : 0x50260f); if (drun) { vol = Math.min(90, vol + dt * 7); O.dd.position.y = 1.3 - ((clock * 1.8) % 1) * 0.9; if (vol >= 90) drun = false; show(); }
    });
  },
  spots: [
    { n: 'Filtration', p: [-4.4, 2.75, 0.4], t: 'Filtration separates an insoluble solid from a liquid. The solid is too large to pass through the tiny holes in the paper and stays behind as the residue. The liquid that passes through is the filtrate. Anything dissolved goes through too.', s: 0 },
    { n: 'Crystallisation', p: [-2.9, 0.85, 0.6], t: 'Crystallisation separates a dissolved solid from its solution. Heat the solution to evaporate some of the solvent, stop when crystals start to form, then leave it to cool. The solid is less soluble in cold water, so crystals grow. Filter them off and dry them.', s: 0 },
    { n: 'Choosing a solvent', p: [-3.6, 0.35, 1.1], t: 'To separate two solids, find a solvent that dissolves only one of them. For sand and salt, add water, stir and filter: the sand stays on the paper and the salt can be crystallised from the filtrate.', s: 0 },
    { n: 'Fractionating column', p: [-1.75, 2.6, 0.2], t: 'The glass beads give a large surface. The column is hotter at the bottom than at the top. Water vapour condenses on the beads and runs back, while ethanol, with the lower boiling point, reaches the top first.', s: 1 },
    { n: 'Condenser', p: [0.2, 2.95, 0.2], t: 'Cold water flows round the outside of the inner tube, in at the lower end and out at the upper end. It cools the vapour, which condenses to a liquid called the distillate.', s: 1 },
    { n: 'Testing for purity', p: [-1.1, 4.3, 0.2], t: 'A pure substance melts and boils at one fixed temperature. An impure one melts below its true melting point, over a range, and boils above its true boiling point. A steady reading on this thermometer shows that one substance is coming over.', s: 1 },
    { n: 'Hot at the bottom, cool at the top', p: [4.4, 3.4, 0.98], t: 'Crude oil is heated in a furnace until most of it is vapour, and the vapour rises up the column. Each molecule rises until it reaches a tray that is cooler than its boiling point. There it condenses and is led away. The liquids on each tray are a fraction: a mixture of molecules with similar boiling points.', s: 2 },
    { n: 'Long chains, short chains', p: [4.4, 0.95, 1.0], t: 'From the bottom of the column to the top, the molecules have shorter chains. Shorter chains have weaker forces between them, so these fractions have lower boiling points, are more volatile (turn to vapour more easily) and are less viscous (runnier).', s: 2 }
  ].map(function (s) { s.cam = CAM[s.s][0]; s.look = CAM[s.s][1]; return s; }),
  controls: function (b, E, U) {
    var ch = U.btns(b, [['Pick a method', function () { sw(0); }], ['Distil', function () { sw(1); }], ['Refinery', function () { sw(2); }]]), box = U.el('div'), k = st; box.style.cssText = 'display:grid;gap:14px'; b.appendChild(box);
    function sw(i, still) { k = i; press(ch, i); box.innerHTML = ''; O.s = null; [pMix, pDist, pRef][i](box, U); if (still) st = i; else look(E, i); }
    O.re = function () { sw(k, 1); show(); }; sw(k, 1);
  },
  onstep: function (k, E) { if (E.home && k !== 'explore' && k !== 'test') E.fly(E.home[0], E.home[1]); },
  testTitle: 'Two investigations', testText: 'First distil ethanol and water twice, with and without a fractionating column, recording the temperature for every 10 cm³ you collect. Then choose at least eight molecules of different lengths and find out where each one leaves the refinery column.', model: 'Boiling points are data-book values for straight-chain alkanes. The trays and their temperatures are simplified: a real refinery has many more trays and separates the heaviest oils in a second column. Distillation temperatures have a random error of about 0.5 °C.',
  test: function (b, E, U) {
    var ch = U.btns(b, [['Distil ethanol and water', function () { sw(0); }], ['Molecules in the column', function () { sw(1); }]]), box = U.el('div'), tab, m = 0; box.style.cssText = 'display:grid;gap:14px'; b.appendChild(box);
    function sw(i, still) { m = i; press(ch, i); box.innerHTML = ''; O.s = null;
      if (i === 0) { pDist(box, U); U.btns(box, [['Distil and record every 10 cm³', function () { var L = col ? 'With column' : 'No column'; vol = O.fil ? 0 : 90; drun = !!O.fil; show(); if (tab.rows.some(function (r) { return r[0] === L; })) return; for (var v = 0; v <= 90; v += 10) tab.add([L, v, (head(v, col) + (Math.random() - 0.5)).toFixed(1)]); }, 1]]);
        tab = U.table(box, [['Apparatus', ''], ['Volume collected', 'cm³'], ['Temperature', '°C']], { x: 1, y: [2], by: 0, join: 1, x0: 0, x1: 90, y0: 70, y1: 105, xl: 'Volume collected / cm³', yl: 'Temperature / °C' }); }
      else { pRef(box, U); U.btns(box, [['Record this molecule', function () { if (tab.rows.some(function (r) { return +r[0] === nc; })) return; tab.add([nc, BP[nc], FR[frac(nc)][0]]); }, 1]]);
        tab = U.table(box, [['Carbon atoms', ''], ['Boiling point', '°C'], ['Fraction', '']], { x: 0, y: [1], x0: 0, x1: 28, y0: -200, y1: 600, xl: 'Carbon atoms in the molecule', yl: 'Boiling point / °C' }); }
      if (still) st = i + 1; else look(E, i + 1); }
    O.re = function () { sw(m, 1); show(); }; sw(0);
  },
  exp: ['Explain separation', 'Explain how a mixture can be separated by a physical difference between its substances, using distillation and the refinery column as examples.', ['The substances in a mixture are not chemically combined, so a physical difference can separate them. Filtration uses solubility and particle size. Distillation uses boiling points.', 'Simple distillation separates a liquid from a dissolved solid. Fractional distillation separates liquids with different boiling points.', 'With a column, the temperature stays near 78 °C while ethanol comes over and then rises quickly to 100 °C when the ethanol has gone. Without a column it climbs all the time, because a mixture comes over.', 'In a refinery column the temperature falls from bottom to top. Each molecule condenses at the height where the tray is cooler than its boiling point.', 'Longer chains have stronger forces of attraction between the molecules, so more energy is needed to separate them and the boiling point is higher. Long molecules are collected near the bottom, short ones near the top.']],
  chTitle: 'Challenge: separation', chText: 'Use the three stations and your results.',
  challenge: function (b, E, U) { U.quiz(b, [
    ['Which method gives pure water from sea water?', ['Filtration', 'Crystallisation', 'Simple distillation'], 2, 'The water boils off and is condensed, and the salt stays in the flask. In crystallisation the water is lost to the air.', 'try each method on the salt solution.'],
    ['During fractional distillation of ethanol and water the thermometer stays at 78 °C. What does this show?', ['Ethanol is coming over', 'Water is coming over', 'The heater has stopped working'], 0, 'Ethanol boils at 78 °C. The reading rises only when nearly all the ethanol has gone.', 'look at your first graph.'],
    ['Where is the refinery column hottest?', ['At the top', 'At the bottom', 'It is the same temperature everywhere'], 1, 'Hot vapour from the furnace enters near the bottom and cools as it rises.', 'read the tray temperatures.'],
    ['Why does kerosene leave the column higher up than fuel oil?', ['Its molecules are longer', 'It is more viscous', 'Its molecules are shorter, so it has a lower boiling point'], 2, 'Shorter molecules have weaker forces between them, so they stay as vapour until they reach a cooler tray.', 'send 12 and then 20 carbon atoms up the column.'],
    ['A solid melts between 112 °C and 118 °C. What can you say about it?', ['It is impure', 'It is pure', 'It is an element'], 0, 'A pure substance has a sharp melting point. Melting over a range shows a mixture.', 'open point 6.']]); },
  can: ['I can choose a suitable method to separate a mixture and give the reason.', 'I can describe filtration, crystallisation, simple distillation and fractional distillation.', 'I can use melting and boiling points to judge purity.', 'I can explain how crude oil is separated into fractions and describe how their properties change.']
});
})();
