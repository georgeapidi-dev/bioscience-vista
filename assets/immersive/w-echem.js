/* EduZella Immersive: electrochemical cells. Cell voltages are worked out from standard electrode potentials in data books (1 mol dm⁻³ solutions, 25 °C).
   The mass of copper plated in electrolysis follows Faraday's law, m = I t M ÷ (2F), with F = 96 485 C mol⁻¹. A recorded reading has a small random error.
   The moving electrons and ions are a picture of the model. Author: EduZella. */
(function () {
var T = THREE, O = {}, mode = 0, L = 1, Rm = 5, cur = 1, tmin = 10, on = true, tm = 0;
var ME = [['Magnesium', 'Mg', -2.37, 0xd9dde3, 'Mg²⁺', 0xdff1ff, 2], ['Zinc', 'Zn', -0.76, 0xa9b4bf, 'Zn²⁺', 0xdff1ff, 2], ['Iron', 'Fe', -0.45, 0x7d858f, 'Fe²⁺', 0xcfe8c2, 2], ['Nickel', 'Ni', -0.26, 0xb8b9a8, 'Ni²⁺', 0x7fd08a, 2], ['Lead', 'Pb', -0.13, 0x6f7480, 'Pb²⁺', 0xdff1ff, 2], ['Copper', 'Cu', 0.34, 0xc8763a, 'Cu²⁺', 0x4aa3f0, 2], ['Silver', 'Ag', 0.8, 0xe6e8ec, 'Ag⁺', 0xdff1ff, 1]];
function volt() { return ME[Rm][2] - ME[L][2]; }
function neg() { return volt() >= 0 ? L : Rm; }
function mass() { return cur * tmin * 60 * 63.5 / (2 * 96485); }
var spots = [
  ['Negative electrode', 0, 'The metal that loses electrons more easily becomes the negative electrode. Its atoms are oxidised: they leave the metal as positive ions and their electrons go into the wire. This electrode slowly gets thinner. It is called the anode.'],
  ['Positive electrode', 0, 'Electrons arrive here through the wire. Positive ions in the solution take them and are reduced to metal atoms, which coat the electrode. This electrode is the cathode of the cell.'],
  ['Salt bridge', 0, 'A tube of salt solution joins the two beakers. Its ions move to keep each solution neutral: negative ions towards the side that is making positive ions, positive ions the other way. Without it, the current stops at once.'],
  ['Voltmeter', 0, 'The voltmeter reads the difference between the two electrode potentials. A pair of metals far apart in the reactivity series gives a large voltage.'],
  ['Electrons in the wire', 0, 'Electrons (yellow) flow through the wire from the negative electrode to the positive electrode. In the solutions, the charge is carried by ions, not by electrons.'],
  ['Solution of ions', 0, 'Each metal dips into a solution of its own ions, at 1 mol dm⁻³. Copper(II) ions are blue and nickel ions are green; most of the others are colourless.'],
  ['Power supply', 1, 'In electrolysis a power supply pushes electrons round the circuit, so that a reaction which would not happen by itself is forced to go. The size of the current is the charge that passes each second.'],
  ['Copper plating', 1, 'At the negative electrode (the cathode), copper ions gain two electrons each and become copper atoms: Cu²⁺ + 2e⁻ → Cu. The electrode gains mass. At the positive copper electrode, copper atoms lose electrons and go into solution.']
].map(function (s, i) { return { n: s[0], t: s[2], m: s[1], p: [[-2.2, 2.9, 0.5], [2.2, 2.9, 0.5], [0, 3.05, 0], [0, 5.3, 0.4], [-1.2, 4.55, 0], [2.2, 0.9, 1.15], [0, 5.1, 0.4], [-1.1, 1.6, 0.8]][i], cam: [1, 4.2, 10.5], look: [0, 2.4, 0], off: function () { return mode !== s[1]; } }; });
function set() {
  if (O.sh) O.sh(); if (!O.el) return; var v = volt(), cell = mode === 0;
  O.cellG.visible = cell; O.lysG.visible = !cell; O.el[0].material.color.set(ME[L][3]); O.el[1].material.color.set(ME[Rm][3]); O.sol[0].material.color.set(ME[L][5]); O.sol[1].material.color.set(ME[Rm][5]);
  var x = O.scr.image.getContext('2d'); x.fillStyle = '#0b1a14'; x.fillRect(0, 0, 256, 128); x.fillStyle = '#7dffb0'; x.font = '700 30px system-ui'; x.textAlign = 'left'; x.fillText(cell ? 'V' : 'A', 16, 40); x.font = '700 70px system-ui'; x.textAlign = 'right'; x.fillText(cell ? (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(2) : cur.toFixed(1), 240, 104); O.scr.needsUpdate = true;
  O.lab[0].set(ME[L][1]); O.lab[1].set(ME[Rm][1]); O.dep.scale.set(1 + mass() * 0.9, 1, 1 + mass() * 0.9);
}
function panel(b, U, k) {
  if (k === 0) { U.slider(b, 'Left electrode', 1, ME.length, L + 1, 1, function (v) { return ME[v - 1][0] + ' in ' + ME[v - 1][4] + ' solution'; }, function (v) { L = v - 1; set(); }); U.slider(b, 'Right electrode', 1, ME.length, Rm + 1, 1, function (v) { return ME[v - 1][0] + ' in ' + ME[v - 1][4] + ' solution'; }, function (v) { Rm = v - 1; set(); });
    var rd = U.reads(b, [['v', 'Voltmeter reading'], ['n', 'Negative electrode (oxidation)'], ['p', 'Positive electrode (reduction)'], ['e', 'Electrons flow in the wire']]);
    O.sh = function () { var v = volt(), a = neg(), c = a === L ? Rm : L; rd('v', Math.abs(v).toFixed(2) + ' V'); if (L === Rm) { rd('n', 'none: the two metals are the same'); rd('p', 'none'); rd('e', 'no current'); return; } rd('n', ME[a][0] + ': ' + ME[a][1] + ' → ' + ME[a][4] + ' + ' + (ME[a][6] === 1 ? '' : '2') + 'e⁻'); rd('p', ME[c][0] + ': ' + ME[c][4] + ' + ' + (ME[c][6] === 1 ? '' : '2') + 'e⁻ → ' + ME[c][1]); rd('e', 'from ' + ME[a][0].toLowerCase() + ' to ' + ME[c][0].toLowerCase()); }; }
  else { U.slider(b, 'Current', 0.2, 2, cur, 0.2, function (v) { return v.toFixed(1) + ' A'; }, function (v) { cur = v; set(); }); U.slider(b, 'Time', 0, 30, tmin, 5, function (v) { return v + ' min'; }, function (v) { tmin = v; set(); });
    var r2 = U.reads(b, [['q', 'Charge passed'], ['m', 'Mass of copper plated on the cathode']]); O.sh = function () { r2('q', (cur * tmin * 60).toFixed(0) + ' C'); r2('m', mass().toFixed(3) + ' g'); }; }
  set();
}
VFE.world('echem', {
  title: 'Electrochemical cells', alt: 'Two beakers with metal electrodes joined by a salt bridge and a voltmeter, in 3D, and a copper plating cell with a power supply.', vr: { s: 3.6, p: [0, -1.9, 6] },
  q: 'How can two pieces of metal and some salty water make electricity?', intro: 'Every battery, from a watch cell to an electric car, works in the same way: two different materials that pull on electrons with different strength. Join them and electrons flow from one to the other. Run the idea backwards and you can coat a spoon with silver or purify copper. Your job is to build cells from seven metals, find the pattern in their voltages, and then measure how much copper a current can plate.', hint: 'Think of the reactivity series. Which metal in a pair gives up its electrons more easily?',
  how: 'Choose the two metals and read the voltmeter. Watch the electrons in the wire and the ions in the salt bridge. Drag to look round. Tap a number to study it.',
  hud: function () { return mode === 0 ? [['Cell', ME[L][1] + ' | ' + ME[Rm][1]], ['Voltage', Math.abs(volt()).toFixed(2) + ' V'], ['Negative', L === Rm ? 'none' : ME[neg()][0]]] : [['Current', cur.toFixed(1) + ' A'], ['Time', tmin + ' min'], ['Copper plated', mass().toFixed(3) + ' g']]; },
  sound: function (C, n) { n('bandpass', 120, 0.2, 0.3, 0.05); n('lowpass', 200, 0.3, 0.08, 0.15); },
  build: function (E) {
    var S = E.scene, r = E.UI.rng(31), i; O = {}; mode = 0; L = 1; Rm = 5; cur = 1; tmin = 10; on = true;
    S.background = E.canvas(16, 256, function (x, W, H) { var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#15324f'); g.addColorStop(0.62, '#0b1c36'); g.addColorStop(1, '#0a1226'); x.fillStyle = g; x.fillRect(0, 0, W, H); }); S.fog = new T.Fog(0x0b1c36, 18, 50);
    E.env(0xbcd8f5, 0x52749e, 0x151d30, [[5, 8, 6, 8, 5, 7], [-8, 4, 5, 3, 7, 4], [0, 4, -8, 9, 3, 2]]); S.add(new T.HemisphereLight(0xdcecff, 0x232d44, 0.55)); E.sun(0xfff3e2, 1.2, [5, 11, 8], 9);
    var dark = E.mat(0x18243c, { metalness: 0.6, roughness: 0.32 }), steel = E.mat(0xcdd6e0, { metalness: 0.95, roughness: 0.22 }), glass = function (o) { return new T.MeshPhysicalMaterial({ color: 0xd4ecff, transparent: true, opacity: o, roughness: 0.04, side: T.DoubleSide, depthWrite: false }); };
    E.rbox(11, 0.3, 5.6, 0.08, E.mat(0x202b40, { roughness: 0.5, metalness: 0.3 }), [0, -0.15, 0.2]); E.mesh(new T.BoxGeometry(11.02, 0.02, 0.02), new T.MeshBasicMaterial({ color: 0x4be3ff }), [0, -0.02, 3], null, false);
    function label(p, par) { var c = E.canvas(128, 64, function () {}), sp = new T.Sprite(new T.SpriteMaterial({ map: c, transparent: true, depthTest: false })); sp.scale.set(1.1, 0.55, 1); sp.position.set(p[0], p[1], p[2]); sp.renderOrder = 9; par.add(sp); return { set: function (t) { var x = c.image.getContext('2d'); x.clearRect(0, 0, 128, 64); x.font = '700 44px Inter,system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 7; x.strokeStyle = 'rgba(8,14,30,.85)'; x.strokeText(t, 64, 32); x.fillStyle = '#fff'; x.fillText(t, 64, 32); c.needsUpdate = true; } }; }
    function beaker(x, par) { E.mesh(new T.CylinderGeometry(1.25, 1.25, 2.6, 48, 1, true), glass(0.18), [x, 1.3, 0], par, false).renderOrder = 4; E.cyl(1.25, 1.25, 0.06, glass(0.3), [x, 0.03, 0], par, 48).castShadow = false; var s = E.mesh(new T.CylinderGeometry(1.2, 1.2, 1.9, 48), new T.MeshPhysicalMaterial({ color: 0xdff1ff, transparent: true, opacity: 0.62, roughness: 0.05, depthWrite: false }), [x, 1.0, 0], par, false); s.renderOrder = 2; return s; }
    // the voltaic cell
    var C = O.cellG = new T.Group(); S.add(C); O.sol = [beaker(-2.2, C), beaker(2.2, C)]; O.el = [-2.2, 2.2].map(function (x) { return E.rbox(0.7, 2.9, 0.16, 0.03, new T.MeshStandardMaterial({ color: 0xaaaaaa, metalness: 0.85, roughness: 0.35 }), [x, 1.75, 0], C); }); O.lab = [label([-2.2, 3.55, 0.2], C), label([2.2, 3.55, 0.2], C)];
    E.tube([[-1.55, 1.2, 0], [-1.5, 2.7, 0], [-0.8, 3.1, 0], [0.8, 3.1, 0], [1.5, 2.7, 0], [1.55, 1.2, 0]], 0.17, new T.MeshPhysicalMaterial({ color: 0xf4f1e6, transparent: true, opacity: 0.55, roughness: 0.2 }), C, 40);
    O.wire = [[-2.2, 3.2, 0], [-2.2, 4.3, 0], [-1, 4.6, 0], [-0.55, 4.6, 0]]; E.tube(O.wire, 0.035, E.mat(0x2a2f3a), C, 20); E.tube([[2.2, 3.2, 0], [2.2, 4.3, 0], [1, 4.6, 0], [0.55, 4.6, 0]], 0.035, E.mat(0xc0392b), C, 20);
    O.ions = new T.InstancedMesh(new T.SphereGeometry(0.06, 8, 6), new T.MeshBasicMaterial({ color: 0xffffff }), 16); O.ions.frustumCulled = false; C.add(O.ions);
    // meter and its screen (voltmeter for the cell, ammeter for electrolysis)
    E.rbox(1.5, 1, 0.7, 0.06, dark, [0, 4.6, 0]); O.scr = E.canvas(256, 128, function () {}); E.mesh(new T.PlaneGeometry(1.15, 0.58), new T.MeshBasicMaterial({ map: O.scr }), [0, 4.66, 0.36], null, false);
    O.elec = new T.InstancedMesh(new T.SphereGeometry(0.055, 8, 6), new T.MeshBasicMaterial({ color: 0xffe14a }), 14); O.elec.frustumCulled = false; S.add(O.elec);
    // the electrolysis cell
    var Y = O.lysG = new T.Group(); S.add(Y); var s2 = E.mesh(new T.CylinderGeometry(1.9, 1.9, 2.4, 56, 1, true), glass(0.18), [0, 1.2, 0], Y, false); s2.renderOrder = 4; E.mesh(new T.CylinderGeometry(1.84, 1.84, 1.8, 56), new T.MeshPhysicalMaterial({ color: 0x4aa3f0, transparent: true, opacity: 0.5, roughness: 0.05, depthWrite: false }), [0, 0.95, 0], Y, false).renderOrder = 2;
    var cu = new T.MeshStandardMaterial({ color: 0xc8763a, metalness: 0.85, roughness: 0.35 }); E.rbox(0.7, 2.9, 0.16, 0.03, cu, [1.1, 1.75, 0], Y); E.rbox(0.7, 2.9, 0.16, 0.03, E.mat(0x8a929c, { metalness: 0.85, roughness: 0.35 }), [-1.1, 1.75, 0], Y); O.dep = E.rbox(0.74, 1.75, 0.2, 0.03, cu, [-1.1, 0.98, 0], Y);
    E.tube([[-1.1, 3.2, 0], [-1.1, 4.3, 0], [-0.9, 4.6, 0], [-0.75, 4.6, 0]], 0.035, E.mat(0x2a2f3a), Y, 20); E.tube([[1.1, 3.2, 0], [1.1, 4.3, 0], [0.9, 4.6, 0], [0.75, 4.6, 0]], 0.035, E.mat(0xc0392b), Y, 20); E.rbox(1.6, 0.9, 1.1, 0.06, E.mat(0x2f6fe8, { roughness: 0.4, metalness: 0.3 }), [0, 4.55, -1.1], Y); E.sign('POWER SUPPLY', 1.3, 0.3, '#f6f9ff', '#10203c', [0, 4.2, -0.54], Y);
    O.cui = new T.InstancedMesh(new T.SphereGeometry(0.07, 8, 6), new T.MeshBasicMaterial({ color: 0xbfe4ff }), 18); O.cui.frustumCulled = false; Y.add(O.cui); O.cq = []; for (i = 0; i < 18; i++) O.cq.push([r(), 0.3 + r() * 1.4, (r() - 0.5) * 1.6]);
    set(); E.view([1.2, 4.4, 11.5], [0, 2.4, 0], 3, 28); E.ctl.maxPolarAngle = Math.PI / 2 + 0.03;
    var m4 = new T.Matrix4(), v = new T.Vector3(), I = new T.Quaternion(), s1 = new T.Vector3(1, 1, 1), s0 = new T.Vector3(0.001, 0.001, 0.001), WP = [[-2.2, 3.2], [-2.2, 4.3], [-1, 4.6], [1, 4.6], [2.2, 4.3], [2.2, 3.2]], BP = [[-1.55, 1.3], [-1.5, 2.7], [-0.8, 3.1], [0.8, 3.1], [1.5, 2.7], [1.55, 1.3]];
    function along(P, t) { var n = P.length - 1, f = Math.max(0, Math.min(n - 1e-4, t * n)), k = Math.floor(f), a = P[k], b = P[k + 1]; return v.set(a[0] + (b[0] - a[0]) * (f - k), a[1] + (b[1] - a[1]) * (f - k), 0); }
    E.upd.push(function (dt) {
      tm += dt; var i, flow = mode === 0 ? (L === Rm ? 0 : (neg() === L ? 1 : -1)) : -1, sp = mode === 0 ? 0.12 + Math.abs(volt()) * 0.09 : 0.1 + cur * 0.12, P = mode === 0 ? WP : [[1.1, 3.2], [1.1, 4.3], [0.4, 4.6], [-0.4, 4.6], [-1.1, 4.3], [-1.1, 3.2]];
      for (i = 0; i < 14; i++) { var t = ((i / 14 + tm * sp * (mode === 0 ? flow : 1)) % 1 + 1) % 1; O.elec.setMatrixAt(i, m4.compose(along(P, t), I, flow ? s1 : s0)); } O.elec.instanceMatrix.needsUpdate = true;
      if (mode === 0) { for (i = 0; i < 16; i++) { var pos = i < 8, t2 = ((i / 8 + tm * 0.09 * (pos ? flow : -flow)) % 1 + 1) % 1; along(BP, t2); v.z = (i % 2 ? 0.07 : -0.07); O.ions.setMatrixAt(i, m4.compose(v, I, flow ? s1 : s0)); O.ions.setColorAt(i, new T.Color(pos ? 0xff7a6a : 0x6ab8ff)); } O.ions.instanceMatrix.needsUpdate = true; if (O.ions.instanceColor) O.ions.instanceColor.needsUpdate = true; }
      else { O.cq.forEach(function (q, k) { q[0] = (q[0] + dt * (0.05 + cur * 0.06)) % 1; O.cui.setMatrixAt(k, m4.compose(v.set(1.0 - 2.0 * q[0], q[1] + Math.sin(tm * 2 + k) * 0.04, q[2] * (0.25 + 0.75 * Math.sin(q[0] * Math.PI))), I, s1)); }); O.cui.instanceMatrix.needsUpdate = true; }
    });
  },
  spots: spots, onspot: function (s, E) { if (s && s.off()) { mode = s.m; set(); if (O.re) O.re(); } },
  controls: function (b, E, U) {
    var ch = U.btns(b, [['A cell from two metals', function () { go(0); }], ['Electrolysis: plating copper', function () { go(1); }]]), box = U.el('div'); box.style.cssText = 'display:grid;gap:14px'; b.appendChild(box);
    function go(k) { mode = k; [].forEach.call(ch, function (c, i) { c.setAttribute('aria-pressed', String(i === k)); }); box.innerHTML = ''; O.sh = null; panel(box, U, k); } O.re = function () { go(mode); }; go(mode);
    b.appendChild(U.el('p', 'mute', 'Yellow dots: electrons in the wire. In the salt bridge, red dots are positive ions and blue dots are negative ions. Voltages are for standard conditions: solutions of 1 mol dm⁻³ at 25 °C. The meter shows + when the right-hand electrode is the positive one.'));
  },
  onstep: function (k, E) { if (k === 'test' && E.home) E.fly(E.home[0], E.home[1]); },
  testTitle: 'Two investigations', testText: 'First build cells from different pairs of metals and record the voltage and which metal is negative. Use the results to put the seven metals in order. Then plate copper: record the mass gained by the cathode at several times, for two different currents.', model: 'Cell voltages come from standard electrode potentials in data books, with a random error of about 0.01 V. The mass of copper follows Faraday’s law with a random error of about 1%. Real cells give a little less, because of their internal resistance.',
  test: function (b, E, U) {
    var ch = U.btns(b, [['Cells', function () { go(0); }], ['Electrolysis', function () { go(1); }]]), box = U.el('div'), tab; box.style.cssText = 'display:grid;gap:14px'; b.appendChild(box);
    function go(k) { mode = k; [].forEach.call(ch, function (c, i) { c.setAttribute('aria-pressed', String(i === k)); }); box.innerHTML = ''; O.sh = null; panel(box, U, k);
      U.btns(box, [['Record', function () { if (k === 0) { if (L === Rm) return; var a = neg(), c = a === L ? Rm : L; tab.add([ME[a][0], ME[c][0], (Math.abs(volt()) + (Math.random() - 0.5) * 0.02).toFixed(2)]); } else tab.add([cur.toFixed(1) + ' A', tmin, (mass() * (0.99 + Math.random() * 0.02)).toFixed(3)]); }, 1]]);
      tab = k === 0 ? U.table(box, [['Negative electrode', ''], ['Positive electrode', ''], ['Voltage', 'V']], null) : U.table(box, [['Current', ''], ['Time', 'min'], ['Mass of copper', 'g']], { x: 1, y: [2], by: 0, line: 1, x0: 0, x1: 30, xl: 'Time / min', yl: 'Mass of copper plated / g' }); }
    go(0);
  },
  exp: ['Explain cells and electrolysis', 'Explain what decides the voltage of a cell, and what your electrolysis results show.', ['In a cell, the more reactive metal is oxidised: its atoms lose electrons and become ions. It is the negative electrode. The electrons flow through the wire to the other electrode, where ions are reduced.', 'The voltage is the difference between the two electrode potentials, so metals far apart in the reactivity series give a large voltage, and two pieces of the same metal give none.', 'The salt bridge completes the circuit: ions move through it so that neither solution builds up a charge.', 'From the results the order of the metals, from most to least easily oxidised, is magnesium, zinc, iron, nickel, lead, copper, silver.', 'In electrolysis a power supply forces electrons onto the cathode, where Cu²⁺ + 2e⁻ → Cu. The mass plated is proportional to the charge passed, so it doubles when the time or the current doubles.']],
  chTitle: 'Challenge: cells and electrolysis', chText: 'Use the cells and your results.',
  challenge: function (b, E, U) { U.quiz(b, [
    ['In a zinc and copper cell, which metal is the negative electrode?', ['Copper, because it is less reactive', 'Zinc, because it loses electrons more easily', 'Neither'], 1, 'Zinc atoms are oxidised: Zn → Zn²⁺ + 2e⁻. The electrons flow to the copper.', 'build the cell and read the panel.'],
    ['What is the voltage of a zinc and copper cell under standard conditions?', ['1.10 V', '0.42 V', '0.34 V'], 0, '0.34 − (−0.76) = 1.10 V.', 'build the cell and read the voltmeter.'],
    ['What does the salt bridge do?', ['It carries electrons between the beakers', 'It stops the solutions from reacting', 'It lets ions move, so the circuit is complete and the solutions stay neutral'], 2, 'Electrons travel only in the wire. In solution the charge is carried by ions.', 'open point 3.'],
    ['In your results, which pair of metals gave the largest voltage?', ['Magnesium and silver', 'Zinc and iron', 'Copper and silver'], 0, 'They are furthest apart in the reactivity series: 0.80 − (−2.37) = 3.17 V.', 'look for the largest number in your table.'],
    ['In the electrolysis, the current is doubled and the time is kept the same. What happens to the mass of copper plated?', ['It stays the same', 'It doubles', 'It halves'], 1, 'Twice the current is twice the charge each second, so twice as many copper ions are reduced.', 'compare your two lines at the same time.']]); },
  can: ['I can explain how a cell made from two metals produces a voltage.', 'I can use cell voltages to put metals in order of reactivity.', 'I can explain why the mass plated in electrolysis depends on current and time.']
});
})();
