/* EduZella Immersive: electric circuits. Lamps are treated as 10 ohm resistors in the series and parallel circuits. The filament lamp follows
   I = 0.10 V^0.6 (its resistance rises as it gets hotter). The diode conducts above 0.7 V and is protected by a 10 ohm resistor. Cells and wires are
   taken to have no resistance. Electrons are drawn far fewer and far faster than in a real wire. Author: EduZella. */
(function () {
var T = THREE, O = {}, V = 6, N = 2, par = 0, st = 0, comp = 0, clock = 0;
var R = 10, CO = ['Resistor, 10 Ω', 'Filament lamp', 'Diode'];
function itot() { return par ? N * V / R : V / (N * R); }
function each() { return par ? V / R : V / (N * R); }
function iv(k, v) { var a = Math.abs(v), s = v < 0 ? -1 : 1; return k === 0 ? v / R : k === 1 ? s * 0.1 * Math.pow(a, 0.6) : v > 0.7 ? (v - 0.7) / R : 0; }
function cur() { return st ? iv(comp, V) : itot(); }
function f(x, d) { var t = Math.abs(x).toFixed(d); return (x < 0 && +t ? '−' : '') + t; }
var X = [-1.1, 0.7, 2.5], L = -3.3, B = 0.9, U = 4.1;
function path(j) {   // from the negative terminal round to the positive one
  if (st) return [[L, 2.1], [L, B], [X[2], B], [X[2], U], [L, U], [L, 2.9]];
  if (!par) return [[L, 2.1], [L, B], [X[2] + 0.9, B], [X[2] + 0.9, U], [L, U], [L, 2.9]];
  return [[L, 2.1], [L, B], [X[j], B], [X[j], U], [L, U], [L, 2.9]];
}
function at(p, u) { var s = [], t = 0, i; for (i = 1; i < p.length; i++) { s.push(Math.abs(p[i][0] - p[i - 1][0]) + Math.abs(p[i][1] - p[i - 1][1])); t += s[i - 1]; } u = ((u % 1) + 1) % 1 * t; for (i = 0; i < s.length; i++) { if (u <= s[i]) { var k = u / s[i]; return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k]; } u -= s[i]; } return p[p.length - 1]; }
function meter(c, name, val) { var x = c.image.getContext('2d'); x.fillStyle = '#0b1a14'; x.fillRect(0, 0, 256, 128); x.fillStyle = '#7dffb0'; x.textAlign = 'center'; x.font = '700 58px system-ui'; x.fillText(val, 128, 66); x.font = '600 24px system-ui'; x.fillText(name, 128, 108); c.needsUpdate = true; }
function wires() {
  if (!O.w) return; while (O.w.children.length) O.w.remove(O.w.children[0]);
  function seg(a, b) { var d = Math.hypot(b[0] - a[0], b[1] - a[1]), m = new T.Mesh(new T.CylinderGeometry(0.045, 0.045, d + 0.09, 12), O.wm); m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0.1); if (Math.abs(a[1] - b[1]) < 0.01) m.rotation.z = Math.PI / 2; O.w.add(m); }
  for (var j = 0; j < (par && !st ? N : 1); j++) { var p = path(j); for (var i = 1; i < p.length; i++) seg(p[i - 1], p[i]); }
}
function pose() {
  if (!O.w) return; wires(); O.lamps.forEach(function (l, i) { l.g.visible = !st && i < N; if (par) l.g.position.set(X[i], 2.5, 0.1); else l.g.position.set(X[i] - 0.1, U, 0.1); });
  O.cs.forEach(function (g, i) { g.visible = !!st && i === comp; }); glow(); O.bat.rotation.z = V < 0 ? Math.PI : 0;
  meter(O.am, 'AMMETER', f(cur(), 2) + ' A'); meter(O.vm, 'VOLTMETER', f(V, 1) + ' V');
}
function glow() { var p = Math.min(1, each() * each() * R / 14.4); O.lamps.forEach(function (l) { l.b.material.emissiveIntensity = 2.2 * Math.pow(p, 0.6); l.h.material.opacity = 0.5 * Math.pow(p, 0.6); }); var q = Math.min(1, Math.abs(V * iv(1, V)) / 5.3); O.fb.material.emissiveIntensity = 2.2 * q; O.fh.material.opacity = 0.5 * q; }
function show() { if (O.s) O.s(); pose(); }
function press(ch, k) { [].forEach.call(ch, function (q, j) { q.setAttribute('aria-pressed', String(j === k)); }); }
function pNet(b, U) {
  press(U.btns(b, [['Series', function () { par = 0; O.re(); }], ['Parallel', function () { par = 1; O.re(); }]]), par);
  U.slider(b, 'Number of lamps', 1, 3, N, 1, function (v) { return v + (v > 1 ? ' lamps' : ' lamp') + ' of 10 Ω'; }, function (v) { N = v; show(); });
  U.slider(b, 'Battery voltage', 1, 12, Math.max(1, Math.round(V)), 1, function (v) { return v + ' V'; }, function (v) { V = v; show(); });
  var rd = U.reads(b, [['r', 'Total resistance'], ['i', 'Current from the battery'], ['e', 'Current in each lamp'], ['v', 'Voltage across each lamp'], ['p', 'Power of each lamp']]);
  O.s = function () { var a = each(); rd('r', (V / itot()).toFixed(1) + ' Ω'); rd('i', itot().toFixed(2) + ' A'); rd('e', a.toFixed(2) + ' A'); rd('v', (a * R).toFixed(1) + ' V'); rd('p', (a * a * R).toFixed(2) + ' W'); }; O.s();
}
function pIV(b, U) {
  press(U.btns(b, CO.map(function (c, i) { return [c, function () { comp = i; O.re(); }]; })), comp);
  U.slider(b, 'Voltage across the component', -12, 12, V, 1, function (v) { return f(v, 0) + ' V'; }, function (v) { V = v; show(); });
  var rd = U.reads(b, [['i', 'Current'], ['r', 'Resistance, R = V ÷ I'], ['w', 'What is happening']]);
  O.s = function () { var i = iv(comp, V); rd('i', f(i, 3) + ' A'); rd('r', i ? (V / i).toFixed(1) + ' Ω' : V ? 'very large: no current flows' : 'cannot be worked out at 0 V'); rd('w', !V ? 'no voltage, so no current' : comp === 0 ? 'the resistance stays the same' : comp === 1 ? 'the filament heats up, so its resistance rises' : V < 0 ? 'the diode blocks current in this direction' : V > 0.7 ? 'the diode conducts in this direction' : 'the voltage is too small'); }; O.s();
}
function look(E, k) { st = k; if (!k && V < 1) V = 6; if (E && E.home) E.fly(E.home[0], E.home[1]); show(); }
VFE.world('circuits', {
  title: 'Electric circuits', alt: 'A circuit board standing upright, with a battery, wires, lamps, an ammeter and a voltmeter, and electrons moving round the wires, in 3D.', vr: { s: 3.2, p: [0, -1.4, 6] },
  q: 'One lamp fails in a string of lights and all go dark. One lamp fails at home and the rest stay on. Why?', intro: 'Every device you charge or switch on depends on a circuit. The way its parts are joined decides how much current flows, how bright a lamp is and what happens when something fails. Here you can see the electrons move, build circuits in series and in parallel, and find out which components obey a simple rule and which do not.', hint: 'Follow one electron all the way round. How many lamps must it pass through?',
  how: 'Join lamps in series or in parallel and change the voltage. Then test one component on its own. Drag to look round. Tap a number to study it.',
  hud: function () { return [st ? ['Component', CO[comp]] : ['Circuit', N + (N > 1 ? ' lamps, ' + (par ? 'parallel' : 'series') : ' lamp')], ['Voltage', f(V, 0) + ' V'], ['Current', f(cur(), 2) + ' A']]; },
  sound: function (C, nz) { nz('lowpass', 120, 0.2, 0.06, 0.1); },
  build: function (E) {
    var Mh = function (g, m, p, r, sh) { var o = E.mesh(g, m, p, null, sh); if (r) o.rotation.set(r[0], r[1], r[2]); return o; }, S = E.scene; O = {}; V = 6; N = 2; par = 0; st = 0; comp = 0;
    S.background = E.canvas(16, 256, function (x, W, H) { var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1b2350'); g.addColorStop(0.62, '#10163a'); g.addColorStop(1, '#0a0e24'); x.fillStyle = g; x.fillRect(0, 0, W, H); }); S.fog = new T.Fog(0x10163a, 18, 50);
    E.env(0xc3cdf8, 0x5a64a0, 0x151a34, [[5, 8, 6, 8, 5, 7], [-8, 4, 5, 3, 7, 4], [0, 4, -8, 9, 3, 2]]); S.add(new T.HemisphereLight(0xe0e6ff, 0x262b48, 0.55)); E.sun(0xfff3e2, 1.0, [4, 10, 9], 9);
    var dark = E.mat(0x1d2545, { metalness: 0.5, roughness: 0.4 }), steel = E.mat(0xb6c0d0, { metalness: 0.85, roughness: 0.3 }); O.wm = E.mat(0xd98352, { metalness: 0.85, roughness: 0.3 });
    E.rbox(11, 0.3, 4.2, 0.08, E.mat(0x20284a, { roughness: 0.5, metalness: 0.3 }), [0, -0.15, 0.4]); E.rbox(8.4, 4.7, 0.16, 0.08, E.mat(0x151d3c, { roughness: 0.7 }), [0, 2.5, -0.12]); [-3.6, 3.6].forEach(function (x) { E.rbox(0.3, 0.3, 1.6, 0.05, dark, [x, 0.15, 0.1]); });
    O.w = new T.Group(); S.add(O.w);
    // battery: positive end up
    O.bat = new T.Group(); O.bat.position.set(L, 2.5, 0.12); S.add(O.bat); var bb = new T.Mesh(new T.CylinderGeometry(0.3, 0.3, 0.66, 32), E.mat(0x26314f, { roughness: 0.4 })), bt = new T.Mesh(new T.CylinderGeometry(0.3, 0.3, 0.2, 32), E.mat(0xe0a03a, { metalness: 0.6, roughness: 0.3 })), bn = new T.Mesh(new T.CylinderGeometry(0.11, 0.11, 0.1, 20), steel); bb.position.y = -0.1; bt.position.y = 0.33; bn.position.y = 0.47; O.bat.add(bb); O.bat.add(bt); O.bat.add(bn);
    E.sign('+', 0.24, 0.24, '#e0a03a', '#1b1200', [-0.55, 0.45, -0.1], O.bat); E.sign('−', 0.24, 0.24, '#c6d2ee', '#10163a', [-0.55, -0.45, -0.1], O.bat);
    function lamp() { var g = new T.Group(), s = new T.Mesh(new T.CylinderGeometry(0.17, 0.17, 0.26, 24), steel), b = new T.Mesh(new T.SphereGeometry(0.24, 28, 20), new T.MeshPhysicalMaterial({ color: 0xfff6dd, transparent: true, opacity: 0.85, roughness: 0.1, emissive: 0xffc04a, emissiveIntensity: 0 })), h = new T.Sprite(new T.SpriteMaterial({ map: O.halo, transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending })); s.rotation.x = Math.PI / 2; s.position.z = 0.12; b.position.z = 0.42; h.position.z = 0.5; h.scale.setScalar(1.9); g.add(s); g.add(b); g.add(h); S.add(g); return { g: g, b: b, h: h }; }
    O.halo = E.canvas(128, 128, function (x) { var g = x.createRadialGradient(64, 64, 4, 64, 64, 62); g.addColorStop(0, 'rgba(255,220,140,1)'); g.addColorStop(1, 'rgba(255,190,80,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
    O.lamps = [lamp(), lamp(), lamp()];
    // the three components that can be tested on their own
    var gr = new T.Group(), rb = new T.Mesh(new T.CylinderGeometry(0.17, 0.17, 0.85, 28), E.mat(0xd9c7a0, { roughness: 0.6 })); gr.add(rb); [[0.26, 0x6b3a1a], [0.08, 0x101010], [-0.1, 0x101010], [-0.3, 0xc9a13b]].forEach(function (q) { var m = new T.Mesh(new T.CylinderGeometry(0.175, 0.175, 0.07, 28), E.mat(q[1], { roughness: 0.5 })); m.position.y = q[0]; gr.add(m); });
    var fl = lamp(); O.fb = fl.b; O.fh = fl.h; var gd = new T.Group(), db = new T.Mesh(new T.CylinderGeometry(0.17, 0.17, 0.6, 28), E.mat(0x14161e, { roughness: 0.4 })), dl = new T.Mesh(new T.CylinderGeometry(0.175, 0.175, 0.08, 28), E.mat(0xdfe5ee, { roughness: 0.4 })); dl.position.y = -0.2; gd.add(db); gd.add(dl);
    [gr, fl.g, gd].forEach(function (g) { g.position.set(X[2], 2.5, 0.12); S.add(g); }); O.cs = [gr, fl.g, gd];
    // meters
    function box(p, w) { E.rbox(w, w * 0.62, 0.22, 0.05, dark, p); var c = E.canvas(256, 128, function () {}); Mh(new T.PlaneGeometry(w * 0.88, w * 0.44), new T.MeshBasicMaterial({ map: c }), [p[0], p[1], p[2] + 0.12], null, false); return c; }
    O.am = box([-1.9, B, 0.24], 1.15); O.vm = box([-2.05, 2.5, 0.1], 1.15); [[2.98], [2.02]].forEach(function (q, i) { Mh(new T.BoxGeometry(1.25, 0.035, 0.035), E.mat(i ? 0x3f8fe0 : 0xe0604a, { roughness: 0.6 }), [-2.68, q[0], 0.06], null, false); });
    O.el = []; for (var i = 0; i < 96; i++) { var e = Mh(new T.SphereGeometry(0.06, 12, 10), new T.MeshBasicMaterial({ color: 0x5ce1ff }), [0, 0, 0.17], null, false); O.el.push(e); }
    O.ph = 0; show(); E.view([0.5, 3.3, 9.6], [0.05, 2.35, 0], 3, 26); E.ctl.maxPolarAngle = Math.PI / 2 + 0.03;
    E.upd.push(function (dt) { var n = par && !st ? N : 1, i = st ? cur() : each(); O.ph += dt * i * 0.16; O.el.forEach(function (e, k) { var j = k % n, m = Math.floor(96 / n), q = Math.floor(k / n), p = at(path(j), O.ph + q / m); e.visible = q < (n > 1 ? m : 60); if (n === 1) p = at(path(0), O.ph + q / 60); e.position.set(p[0], p[1], 0.17); }); });
  },
  spots: [
    { n: 'Current', p: [-0.3, B, 0.35], t: 'Current is the rate of flow of charge. It is measured in amperes with an ammeter joined in series. In a metal wire the charge is carried by electrons, shown in blue. They move from the negative terminal to the positive terminal. Conventional current is drawn the other way, from positive to negative.' },
    { n: 'The battery', p: [L, 3.35, 0.3], t: 'The battery does work on the charge and drives it round the whole circuit. Its voltage tells you the energy given to each coulomb of charge: 6 V means 6 joules for each coulomb.' },
    { n: 'The voltmeter', p: [-2.05, 3.05, 0.3], t: 'A voltmeter measures the potential difference between two points, so it is joined in parallel, across a component. It has a very high resistance, so almost no current passes through it.' },
    { n: 'Lamps in series', p: [-1.2, 4.75, 0.3], t: 'In a series circuit there is one path. The current is the same everywhere. The voltage of the battery is shared between the lamps and the resistances add up: R = R₁ + R₂ + R₃. If one lamp fails, the path is broken and all the lamps go out.' },
    { n: 'Lamps in parallel', p: [0.7, 3.25, 0.5], t: 'In a parallel circuit each lamp has its own path. Every lamp gets the full voltage of the battery. The currents in the branches add up to the current from the battery. If one lamp fails, the others stay on, which is why homes are wired in parallel.' },
    { n: 'Resistance', p: [2.5, 1.7, 0.4], t: 'Resistance tells you how hard it is for current to pass: R = V ÷ I, measured in ohms. Moving electrons collide with the vibrating ions of the metal and pass energy to them, so the wire gets warm.' },
    { n: "Ohm's law", p: [3.3, 2.7, 0.4], t: 'A resistor at a constant temperature obeys Ohm’s law: the current is directly proportional to the voltage, so its graph is a straight line through the origin. A filament lamp does not, because the filament gets hot and its resistance rises.' },
    { n: 'The diode', p: [3.3, 3.5, 0.4], t: 'A diode lets current pass in one direction only. It is used to change alternating current into direct current. Light-emitting diodes (LEDs) give out light when they conduct.' }
  ].map(function (s) { s.cam = [s.p[0] * 0.4, 3.0, 7.6]; s.look = [s.p[0] * 0.45, 2.4, 0]; return s; }),
  controls: function (b, E, U) { var ch = U.btns(b, [['Series and parallel', function () { sw(0); }], ['Test one component', function () { sw(1); }]]), box = U.el('div'), k = st; box.style.cssText = 'display:grid;gap:14px'; b.appendChild(box); function sw(i, still) { k = i; press(ch, i); box.innerHTML = ''; O.s = null; if (still) st = i; else look(E, i); (i ? pIV : pNet)(box, U); show(); } O.re = function () { sw(k, 1); }; sw(k, 1); },
  onstep: function (k, E) { if (E.home) E.fly(E.home[0], E.home[1]); },
  testTitle: 'Two investigations', testText: 'First measure the current from the battery with one, two and three lamps, in series and in parallel. Then measure the current through each component at a range of voltages, including negative ones.', model: 'The lamps in the first circuit are treated as 10 Ω resistors. The filament lamp and the diode follow simple formulas with typical shapes. Cells, wires and meters are taken to be ideal. Readings have a random error of about 1%.',
  test: function (b, E, U) {
    var ch = U.btns(b, [['Series and parallel', function () { go(0); }], ['Current and voltage', function () { go(1); }]]), box = U.el('div'), tab, m = 0; box.style.cssText = 'display:grid;gap:14px'; b.appendChild(box); var er = function () { return 1 + (Math.random() - 0.5) * 0.02; };
    function go(k, still) { m = k; press(ch, k); box.innerHTML = ''; O.s = null; if (still) st = k; else look(E, k); (k ? pIV : pNet)(box, U);
      U.btns(box, k ? [['Record from −12 V to 12 V', function () { var n = CO[comp].split(',')[0]; if (tab.rows.some(function (r) { return r[0] === n; })) return; for (var v = -12; v <= 12; v += 3) tab.add([n, v, (iv(comp, v) * er()).toFixed(3)]); }, 1]] : [['Record the current', function () { tab.add([(par ? 'Parallel' : 'Series') + ', ' + V + ' V', N, (itot() * er()).toFixed(2)]); }, 1]]);
      tab = k ? U.table(box, [['Component', ''], ['Voltage', 'V'], ['Current', 'A']], { x: 1, y: [2], by: 0, join: 1, x0: -12, x1: 12, y0: -1.2, y1: 1.2, xl: 'Voltage / V', yl: 'Current / A' }) : U.table(box, [['Circuit', ''], ['Lamps', ''], ['Current', 'A']], { x: 1, y: [2], by: 0, join: 1, x0: 0, x1: 4, y0: 0, xl: 'Number of lamps', yl: 'Current from the battery / A' }); show(); }
    O.re = function () { go(m, 1); }; go(0);
  },
  exp: ['Explain electric circuits', 'Explain how current, voltage and resistance differ in series and parallel circuits, and why a filament lamp does not obey Ohm’s law.', ['In a series circuit the current is the same everywhere and the voltage is shared. Adding lamps increases the total resistance, so the current falls: with 6 V, one lamp takes 0.60 A, two take 0.30 A and three take 0.20 A.', 'In a parallel circuit each lamp has the full voltage and its own current. Adding lamps gives more paths, so the total resistance falls and the current from the battery rises: 0.60 A, 1.20 A, 1.80 A.', 'If a series circuit is broken anywhere, no current flows. In a parallel circuit the other branches still work.', 'A resistor at constant temperature gives a straight line through the origin, so it obeys Ohm’s law.', 'The filament of a lamp gets hotter as the current rises. Its ions vibrate more, electrons collide with them more often, and the resistance rises, so the graph curves. A diode conducts in one direction only.']],
  chTitle: 'Challenge: circuits', chText: 'Use the circuit and your graphs.',
  challenge: function (b, E, U) { U.quiz(b, [
    ['Three 10 Ω lamps are joined in series to a 6 V battery. What is the current?', ['0.20 A', '0.60 A', '1.80 A'], 0, 'The total resistance is 30 Ω. I = V ÷ R = 6 ÷ 30 = 0.20 A.', 'build the circuit and read the ammeter.'],
    ['A second lamp is added in parallel with the first. What happens to the current from the battery?', ['It halves', 'It stays the same', 'It doubles'], 2, 'Each lamp takes the same current as before, and the two currents add up.', 'add a lamp in the parallel circuit.'],
    ['Why are the sockets in a house joined in parallel?', ['It uses less wire', 'Each device gets the full voltage and works on its own', 'It makes the current the same in every device'], 1, 'Each branch has the full mains voltage, and one device can be switched off without affecting the others.', 'open point 5.'],
    ['The current–voltage graph of a filament lamp curves. Why?', ['The filament gets hotter, so its resistance rises', 'The battery runs down', 'The lamp lets current pass in one direction only'], 0, 'At higher current the filament is hotter, so each extra volt adds less current.', 'compare the lamp and the resistor on your graph.'],
    ['How is a voltmeter joined?', ['In series with the component', 'In place of the component', 'In parallel, across the component'], 2, 'It compares two points in the circuit, so it is joined across the component.', 'open point 3.']]); },
  can: ['I can build and compare series and parallel circuits.', 'I can use R = V ÷ I.', 'I can work out total resistance and current.', 'I can describe and explain the graphs for a resistor, a filament lamp and a diode.']
});
})();
