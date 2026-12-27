/* EduZella Immersive: metals workshop. Layers of atoms under a press, brass rods pulled to breaking, and nails rusting in six tubes.
   Yield strengths are typical values for soft (annealed) metals and for a hardened aircraft aluminium alloy. The strength of soft brass follows a
   straight line, 220 MPa + 3.5 MPa for each 1% zinc, close to typical published values up to 35% zinc. Rusting rates are chosen for this model:
   real rates depend on temperature, the nail and the water. Author: EduZella. */
(function () {
var T = THREE, O = {}, me = 0, F = 0, slip = 0, day = 0, run = false, foc = 0;
// name, what is in it, stress at which layers slide (MPa), main atom (colour, radius), other atoms (colour, radius, share), use
var ME = [
  ['Aluminium, pure', 'one kind of atom', 30, [0xc9d3dd, 0.3], null, 'food containers and foil: low density and resists corrosion'],
  ['Aluminium alloy', 'aluminium with zinc, magnesium and copper', 500, [0xc9d3dd, 0.3], [0xe08a4a, 0.25, 0.1], 'aircraft: low density, but much stronger than pure aluminium'],
  ['Copper, pure', 'one kind of atom', 50, [0xd98352, 0.3], null, 'electrical wiring: conducts well and is ductile'],
  ['Brass', '70% copper, 30% zinc', 110, [0xd98352, 0.3], [0xaebdd0, 0.335, 0.3], 'musical instruments and taps: harder than copper'],
  ['Iron, pure', 'one kind of atom', 90, [0x8d98a6, 0.3], null, 'too soft for most uses'],
  ['Stainless steel', 'iron with chromium, nickel and a little carbon', 215, [0x8d98a6, 0.3], [0x6fd0c4, 0.33, 0.26], 'cutlery: hard and resists rusting']];
var TU = [['Water and air', 1.5, 'the nail sits in water and touches air', 0x9fd4ff], ['Salt water and air', 4.5, 'the water has salt dissolved in it', 0x8fc6ea], ['Dry air', 0, 'a drying agent removes all the water', 0], ['Boiled water, oil on top', 0, 'boiling drives out the oxygen and the oil keeps it out', 0x9fd4ff], ['Painted, scratched', 0.6, 'water and air reach the iron at the scratch', 0x9fd4ff], ['Galvanised, scratched', 0, 'the zinc coating reacts instead of the iron', 0x9fd4ff]];
function lost(k, d) { return TU[k][1] * d; }                   // mg of iron that has rusted
function strength(z) { return 220 + 3.5 * z; }
function target() { var y = ME[me][2]; return F <= y ? 0 : Math.min(1, (F / y - 1) * 1.6 + 0.25); }
function atoms() {
  if (!O.lay) return; O.lay.forEach(function (g) { while (g.children.length) g.remove(g.children[0]); });
  var m = ME[me], r = VFE_rng(me + 3), A = new T.MeshStandardMaterial({ color: m[3][0], metalness: 0.55, roughness: 0.34 }), B = m[4] && new T.MeshStandardMaterial({ color: m[4][0], metalness: 0.5, roughness: 0.34 });
  O.lay.forEach(function (g, l) { for (var i = 0; i < 7; i++) for (var j = 0; j < 4; j++) { var o = m[4] && r() < m[4][2], b = new T.Mesh(O.sg, o ? B : A), s = o ? m[4][1] : m[3][1]; b.scale.setScalar(s); b.position.set((i - 3) * 0.6 + (l % 2) * 0.3 + (o ? (r() - 0.5) * 0.05 : 0), o ? (r() - 0.5) * 0.09 : 0, (j - 1.5) * 0.6 + (l % 2) * 0.17); b.castShadow = true; g.add(b); } });
}
function VFE_rng(s) { return function () { s = (s * 16807 + 11) % 2147483647; return (s % 10007) / 10007; }; }
function pose() { if (!O.lay) return; O.lay.forEach(function (g, l) { g.position.x = slip * 0.38 * l; }); O.ram.position.x = slip * 0.38 * 3 - 2.75; }
function nails() {
  if (!O.na) return; var c = new T.Color();
  O.na.forEach(function (n, k) { var u = Math.min(1, lost(k, day) / 45); if (k === 4) { n.sc.material.color.setHex(0xb8c2cc).lerp(c.setHex(0xa4481c), Math.min(1, u * 5)); } else if (k === 5) { n.sc.material.color.setHex(0xb8c2cc); } else n.m.color.setHex(0xaeb8c2).lerp(c.setHex(0x9a4319), Math.min(1, u * 1.6)); n.m.metalness = 0.75 - 0.7 * (k < 4 ? Math.min(1, u * 1.6) : 0); n.fl.forEach(function (f, i) { f.visible = i < u * n.fl.length; }); });
  var x = O.cal.image.getContext('2d'); x.fillStyle = '#0b1a14'; x.fillRect(0, 0, 256, 96); x.fillStyle = '#7dffb0'; x.font = '700 48px system-ui'; x.textAlign = 'center'; x.fillText('DAY ' + Math.round(day), 128, 64); O.cal.needsUpdate = true;
}
function show() { if (O.s1) O.s1(); if (O.s2) O.s2(); nails(); }
function pressPanel(b, U) {
  var q = U.btns(b, ME.map(function (m, i) { return [m[0], function () { me = i; F = 0; slip = 0; atoms(); pose(); if (O.re) O.re(); }]; })); [].forEach.call(q, function (e, i) { e.setAttribute('aria-pressed', String(i === me)); });
  U.slider(b, 'Pushing stress on the top layer', 0, 600, F, 10, function (v) { return v + ' MPa'; }, function (v) { F = v; if (!O.lay) slip = target(); show(); });
  var rd = U.reads(b, [['a', 'Made of'], ['y', 'Layers slide at about'], ['s', 'What the layers are doing'], ['u', 'Use']]);
  O.s1 = function () { var m = ME[me]; rd('a', m[1]); rd('y', m[2] + ' MPa'); rd('s', F <= m[2] ? 'holding: the push is not strong enough' : 'sliding: the metal changes shape but does not break'); rd('u', m[5]); }; O.s1();
}
function rustPanel(b, U) {
  U.slider(b, 'Time', 0, 30, Math.round(day), 1, function (v) { return 'day ' + v; }, function (v) { day = v; run = false; show(); });
  U.btns(b, [['Run 30 days', function () { if (!O.na) { day = 30; show(); return; } day = 0; run = true; }, 1], ['New nails', function () { day = 0; run = false; show(); }]]);
  var rd = U.reads(b, TU.map(function (t, i) { return ['t' + i, (i + 1) + '. ' + t[0]]; }));
  O.s2 = function () { TU.forEach(function (t, i) { var m = lost(i, day); rd('t' + i, m > 0 ? m.toFixed(1) + ' mg of iron rusted' : (day > 0 ? 'no rust' : 'new nail') + ': ' + t[2]); }); }; O.s2();
}
function go(E, k) { foc = k; if (!E || !E.home) return; if (k) E.fly([2.7, 2.7, 7.4], [2.6, 1.1, 0]); else E.fly([-3.9, 2.9, 7.4], [-3.7, 1.3, 0]); }
VFE.world('metals', {
  title: 'Metals workshop', alt: 'A block of metal atoms in layers under a press, and a rack of six test tubes with iron nails, on a workshop bench, in 3D.', vr: { s: 3.4, p: [0, -1.7, 6] },
  q: 'Pure iron is soft and rusts away. How do we turn it into bridges, cars and forks that last?', intro: 'Pure metals are often too soft to be useful, and iron has a second problem: it rusts. Rust costs the world an enormous amount of steel every year. The answers are hidden in the atoms. In this workshop you will push layers of atoms until they slide, find out why an alloy is stronger, and leave nails in six tubes to discover what rust needs and how to stop it.', hint: 'Think about what must happen to the layers of atoms when a metal bends. Then think about which substances must touch iron before it rusts.',
  how: 'Choose a metal and push its layers with the slider. Then run the nails for 30 days. Drag to look round. Tap a number to study it.',
  hud: function () { return foc ? [['Day', Math.round(day)], ['Water and air', lost(0, day).toFixed(1) + ' mg rusted'], ['Salt water', lost(1, day).toFixed(1) + ' mg rusted']] : [['Metal', ME[me][0]], ['Push', F + ' MPa'], ['Layers', F > ME[me][2] ? 'sliding' : 'holding']]; },
  sound: function (C, nz) { nz('lowpass', 160, 0.3, 0.08, 0.1); },
  build: function (E) {
    var M = function (g, m, p, r, sh) { var o = E.mesh(g, m, p, null, sh); if (r) o.rotation.set(r[0], r[1], r[2]); return o; }, Cy = function (a, b, h, m, p, r, n) { return M(new T.CylinderGeometry(a, b, h, n || 28), m, p, r); };   // r: rotation
    var S = E.scene; O = {}; me = 0; F = 0; slip = 0; day = 0; run = false; foc = 0;
    S.background = E.canvas(16, 256, function (x, W, H) { var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a3246'); g.addColorStop(0.62, '#151b2c'); g.addColorStop(1, '#0d1220'); x.fillStyle = g; x.fillRect(0, 0, W, H); }); S.fog = new T.Fog(0x151b2c, 18, 50);
    E.env(0xc9d6ea, 0x5c6f90, 0x181c2a, [[5, 8, 6, 8, 5, 7], [-8, 4, 5, 3, 7, 4], [0, 4, -8, 9, 3, 2]]); S.add(new T.HemisphereLight(0xe4ecff, 0x2b3040, 0.6)); E.sun(0xfff0da, 1.2, [4, 11, 8], 9);
    var dark = E.mat(0x232c3e, { metalness: 0.65, roughness: 0.35 }), steel = E.mat(0xaab4c0, { metalness: 0.85, roughness: 0.3 }), glass = function (o) { return new T.MeshPhysicalMaterial({ color: 0xd8eeff, transparent: true, opacity: o, roughness: 0.04, side: T.DoubleSide, depthWrite: false }); };
    E.rbox(14, 0.3, 5.4, 0.08, E.mat(0x252d3d, { roughness: 0.5, metalness: 0.35 }), [0, -0.15, 0.1]); M(new T.BoxGeometry(14.02, 0.02, 0.02), new T.MeshBasicMaterial({ color: 0xffb35c }), [0, -0.02, 2.8], null, false);
    // the press: a base plate, four layers of atoms and a ram that pushes the top layers sideways
    var G = new T.Group(); G.position.set(-4, 0, 0); S.add(G); O.sg = new T.SphereGeometry(1, 24, 18);
    var base = E.rbox(5, 0.24, 2.9, 0.05, dark, [-4, 0.12, 0]); O.lay = [0, 1, 2, 3].map(function (l) { var g = new T.Group(); g.position.y = 0.56 + l * 0.5; G.add(g); return g; });
    O.ram = new T.Group(); G.add(O.ram); var pl = new T.Mesh(new T.BoxGeometry(0.16, 0.75, 2.3), steel), rod = new T.Mesh(new T.CylinderGeometry(0.13, 0.13, 1.5, 20), steel); pl.position.y = rod.position.y = 1.95; rod.position.x = -0.8; rod.rotation.z = Math.PI / 2; pl.castShadow = rod.castShadow = true; O.ram.add(pl); O.ram.add(rod);
    E.sign('LAYERS OF ATOMS', 2.4, 0.3, '#ffe2bd', '#2b2436', [-4, 0.13, 1.5], null);
    // six tubes in a rack
    E.rbox(5.7, 0.14, 0.9, 0.04, dark, [2.9, 0.1, 0]); E.rbox(5.7, 0.1, 0.8, 0.04, dark, [2.9, 1.5, 0]); [-0.0, 5.75].forEach(function (x) { E.rbox(0.1, 1.5, 0.7, 0.03, dark, [x + 0.05, 0.8, 0]); });
    O.na = TU.map(function (t, k) {
      var x = 0.58 + k * 0.93, m = new T.MeshStandardMaterial({ color: 0xaeb8c2, metalness: 0.75, roughness: 0.4 }), n = { m: m, fl: [] };
      var tb = M(new T.CylinderGeometry(0.3, 0.3, 2.3, 32, 1, true), glass(0.2), [x, 1.42, 0], null, false); tb.renderOrder = 6; var bt = M(new T.SphereGeometry(0.3, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), glass(0.2), [x, 0.28 + 0.0, 0], null, false); bt.renderOrder = 6;
      if (t[3]) { var w = Cy(0.275, 0.275, k === 3 ? 1.75 : 0.85, new T.MeshPhysicalMaterial({ color: t[3], transparent: true, opacity: 0.35, roughness: 0.05, depthWrite: false }), [x, k === 3 ? 1.16 : 0.71, 0], null, 28); w.castShadow = false; } else { for (var q = 0; q < 16; q++) M(new T.DodecahedronGeometry(0.07), E.mat(0xf4f6fb, { roughness: 0.9 }), [x + Math.cos(q * 2.4) * 0.16, 0.18 + (q % 4) * 0.07, Math.sin(q * 2.4) * 0.16]); }
      if (k === 3) Cy(0.275, 0.275, 0.16, new T.MeshPhysicalMaterial({ color: 0xf2c84b, transparent: true, opacity: 0.75, roughness: 0.1 }), [x, 2.11, 0], null, 28);
      if (k === 2 || k === 3) Cy(0.29, 0.25, 0.26, E.mat(0x9a6b42, { roughness: 0.9 }), [x, 2.6, 0], null, 24);
      if (k === 4) { m.color.set(0x2f6fd8); m.metalness = 0.1; } if (k === 5) { m.color.set(0xdfe6ee); m.roughness = 0.5; }
      var y0 = k === 2 ? 0.55 : 0.3; Cy(0.075, 0.075, 1.25, m, [x, y0 + 0.65, 0], null, 18); Cy(0.15, 0.15, 0.06, m, [x, y0 + 1.29, 0], null, 22); Cy(0.075, 0.005, 0.16, m, [x, y0, 0], null, 18);
      if (k > 3) n.sc = M(new T.CylinderGeometry(0.079, 0.079, 0.34, 18, 1, true, -0.5, 1.0), new T.MeshStandardMaterial({ color: 0xb8c2cc, metalness: 0.5, roughness: 0.5 }), [x, y0 + 0.62, 0], null, false);
      if (k < 2) for (var f = 0; f < 34; f++) { var a = f * 2.4, h = ((f * 7) % 34) / 34; n.fl.push(M(new T.DodecahedronGeometry(0.028 + (f % 3) * 0.012), new T.MeshStandardMaterial({ color: f % 2 ? 0xb8561f : 0x8a3b12, roughness: 1 }), f % 4 === 3 ? [x + Math.cos(a) * 0.17, 0.06 + 0.02 * (f % 5) , Math.sin(a) * 0.17] : [x + Math.cos(a) * 0.085, y0 + 0.08 + h * 1.1, Math.sin(a) * 0.085], null, false)); }
      E.sign(String(k + 1), 0.3, 0.26, '#fff', '#2b2436', [x, 0.12, 0.47], null); return n;
    });
    // calendar, and three things made of metal
    E.rbox(1.5, 0.7, 0.12, 0.04, dark, [2.9, 3.5, -1.2]); O.cal = E.canvas(256, 96, function () {}); M(new T.PlaneGeometry(1.36, 0.51), new T.MeshBasicMaterial({ map: O.cal }), [2.9, 3.5, -1.13], null, false); Cy(0.05, 0.05, 3.2, dark, [2.9, 1.6, -1.25], null, 10);
    var cu = E.mat(0xd98352, { metalness: 0.9, roughness: 0.28 }); for (var i = 0; i < 9; i++) M(new T.TorusGeometry(0.42, 0.045, 10, 40), cu, [-0.35, 0.07 + i * 0.085, -1.5], [Math.PI / 2, 0, 0]);
    Cy(0.3, 0.3, 0.95, E.mat(0xd3dae2, { metalness: 0.9, roughness: 0.25 }), [0.75, 0.5, -1.6], null, 36); Cy(0.25, 0.3, 0.08, E.mat(0xe4e9ef, { metalness: 0.9, roughness: 0.3 }), [0.75, 1.01, -1.6], null, 36);
    var sp = M(new T.SphereGeometry(0.24, 24, 16), steel, [1.75, 0.09, -1.55]); sp.scale.set(0.8, 0.24, 1.2); E.rbox(0.09, 0.05, 1.0, 0.02, steel, [1.75, 0.07, -0.85]);
    atoms(); pose(); show(); E.view([0.2, 4.4, 14.2], [-0.1, 1.2, 0], 3, 28); E.ctl.maxPolarAngle = Math.PI / 2 + 0.03;
    E.upd.push(function (dt) { var g = target(); if (Math.abs(g - slip) > 0.001) { slip += (g - slip) * Math.min(1, dt * 3); pose(); } if (run) { day = Math.min(30, day + dt * 5); if (day >= 30) { run = false; if (O.re) O.re(); } show(); } });
  },
  spots: [
    { n: 'Layers of atoms', p: [-4, 2.75, 0.7], t: 'A metal is a giant lattice of positive ions in a sea of delocalised electrons. The ions lie in layers. When you push hard enough, a layer slides over the one below and the metal bends. The electrons still hold the ions together, so it does not break. That is why metals are malleable and ductile.' },
    { n: 'Why alloys are harder', p: [-3, 1.4, 1.1], t: 'An alloy is a mixture of a metal with other elements. Atoms of a different size disturb the regular layers, so the layers cannot slide over each other so easily. The alloy is harder and stronger than the pure metal. Choose brass or stainless steel and compare the push needed.' },
    { n: 'Copper wire', p: [-0.35, 1.0, -1.4], t: 'Copper is used for electrical wiring because it is a very good conductor and is ductile, so it can be drawn into wires.' },
    { n: 'Aluminium can', p: [0.75, 1.3, -1.6], t: 'Aluminium has a low density and resists corrosion, so it is used for food containers. Its alloys are used in aircraft. Because it also conducts electricity, it is used in overhead cables.' },
    { n: 'Stainless steel spoon', p: [1.75, 0.35, -1.2], t: 'Stainless steel is a mixture of iron with chromium, nickel and carbon. It is hard and resists rusting, so it is used for cutlery.' },
    { n: 'What rust needs', p: [1.05, 2.8, 0.2], t: 'Rust is hydrated iron(III) oxide. It forms only when iron touches both oxygen and water. Compare tubes 1, 3 and 4: take away either one and there is no rust. Salt in tube 2 does not cause rust, but it makes rusting much faster.' },
    { n: 'Barrier methods', p: [4.3, 2.75, 0.2], t: 'Paint, grease and plastic coatings are barriers: they keep oxygen and water away from the iron. If the barrier is scratched, the iron underneath starts to rust, as in tube 5.' },
    { n: 'Galvanising', p: [5.23, 2.75, 0.2], t: 'Galvanising means coating iron or steel with zinc. The zinc is a barrier. It also protects when it is scratched, because zinc is more reactive than iron: zinc atoms lose electrons and are oxidised instead of the iron. This is sacrificial protection.' }
  ].map(function (s, i) { s.cam = i < 2 ? [-3.6, 3, 7] : i < 5 ? [0.9, 2.6, 3.6] : [3, 2.8, 6.8]; s.look = i < 2 ? [-3.7, 1.3, 0] : i < 5 ? [0.7, 0.4, -1.5] : [3, 1.3, 0]; return s; }),
  controls: function (b, E, U) {
    var ch = U.btns(b, [['Push the layers', function () { sw(0); }], ['Rust the nails', function () { sw(1); }]]), box = U.el('div'), k = 0; box.style.cssText = 'display:grid;gap:14px'; b.appendChild(box);
    function sw(i, still) { k = i; [].forEach.call(ch, function (q, j) { q.setAttribute('aria-pressed', String(i === j)); }); box.innerHTML = ''; O.s1 = O.s2 = null; if (i) rustPanel(box, U); else pressPanel(box, U); if (!still) go(E, i); }
    O.re = function () { sw(k, 1); }; sw(0, 1);
  },
  onstep: function (k, E) { if (!E.home) return; if (k === 'test') go(E, 1); else if (k !== 'explore') E.fly(E.home[0], E.home[1]); },
  testTitle: 'Two investigations', testText: 'First find out what rust needs: record the mass of iron that has rusted in each tube every five days. Then pull rods of brass until they break, with at least five different percentages of zinc.', model: 'Rusting rates are chosen for this model, so compare the tubes and do not use the numbers as real data. The breaking stress of soft brass follows a straight line close to typical published values. Readings have a random error of about 2%.',
  test: function (b, E, U) {
    var ch = U.btns(b, [['What does rust need?', function () { sw(0); }], ['Which brass is strongest?', function () { sw(1); }]]), box = U.el('div'), tab, zn = 0; box.style.cssText = 'display:grid;gap:14px'; b.appendChild(box); O.re = null;
    function sw(i) { [].forEach.call(ch, function (q, j) { q.setAttribute('aria-pressed', String(i === j)); }); box.innerHTML = ''; O.s1 = O.s2 = null;
      if (i === 0) { rustPanel(box, U); var tk = 0, tb = U.btns(box, TU.map(function (t, j) { return ['Tube ' + (j + 1), function () { tk = j; mark(); }]; })); function mark() { [].forEach.call(tb, function (q, j) { q.setAttribute('aria-pressed', String(j === tk)); }); } mark();
        U.btns(box, [['Record this tube every 5 days', function () { var L = (tk + 1) + ' ' + TU[tk][0]; if (tab.rows.some(function (r) { return r[0] === L; })) return; for (var d = 0; d <= 30; d += 5) tab.add([L, d, (lost(tk, d) * (1 + (Math.random() - 0.5) * 0.04)).toFixed(1)]); if (O.na) { day = 0; run = true; } else { day = 30; show(); } }, 1]]);
        tab = U.table(box, [['Tube', ''], ['Time', 'days'], ['Iron rusted', 'mg']], { x: 1, y: [2], by: 0, line: 1, x0: 0, x1: 32, y0: 0, y1: 160, xl: 'Time / days', yl: 'Iron rusted / mg' }); }
      else { U.slider(box, 'Zinc in the brass', 0, 35, zn, 5, function (v) { return v + '% zinc, ' + (100 - v) + '% copper'; }, function (v) { zn = v; });
        U.btns(box, [['Pull the rod until it breaks', function () { tab.add([zn, (strength(zn) * (1 + (Math.random() - 0.5) * 0.03)).toFixed(0)]); }, 1]]);
        tab = U.table(box, [['Zinc', '%'], ['Breaking stress', 'MPa']], { x: 0, y: [1], line: 1, x0: 0, x1: 40, y0: 200, y1: 360, xl: 'Zinc / %', yl: 'Breaking stress / MPa' }); box.appendChild(U.el('p', 'mute', 'The breaking stress is the pull on each square millimetre of the rod when it snaps, in newtons.')); }
      if (E.home) { if (i) go(E, 0); } }
    sw(0); foc = 1;
  },
  exp: ['Explain metals, alloys and rust', 'Explain why alloys are harder than pure metals, what iron needs to rust, and how it can be protected.', ['In a pure metal the ions are the same size and lie in regular layers. The layers slide over each other when a force is applied, so the metal is malleable and ductile.', 'In an alloy, atoms of different sizes disturb the layers, so they can no longer slide over each other easily. The alloy is harder and stronger. In your test, the breaking stress of brass rose as the percentage of zinc rose.', 'Iron rusts only when both oxygen and water are present. The rust is hydrated iron(III) oxide. Salt makes rusting faster.', 'Paint, grease and plastic are barriers that keep out oxygen and water.', 'Zinc protects iron even when it is scratched. Zinc is more reactive than iron, so it loses electrons and is oxidised in place of the iron. This is sacrificial protection.']],
  chTitle: 'Challenge: metals', chText: 'Use the press, the tubes and your results.',
  challenge: function (b, E, U) { U.quiz(b, [
    ['Why is brass harder than pure copper?', ['Zinc atoms are a different size, so the layers cannot slide easily', 'Zinc and copper form a compound', 'Brass has no delocalised electrons'], 0, 'Atoms of a different size disturb the regular layers.', 'push copper and then brass with the same stress.'],
    ['A nail is kept in boiled water with a layer of oil on top. Why does it not rust?', ['There is no water', 'There is no oxygen', 'Oil reacts with iron'], 1, 'Boiling drives out the dissolved oxygen and the oil stops more from entering. Rust needs both oxygen and water.', 'compare tubes 1 and 4.'],
    ['Blocks of zinc are fixed to the steel hull of a ship. How do they protect it?', ['They keep the water away from the whole hull', 'They make the steel into an alloy', 'Zinc is more reactive than iron, so it is oxidised first'], 2, 'This is sacrificial protection. The zinc blocks are used up and must be replaced.', 'open point 8.'],
    ['Which metal is best for overhead power cables, and why?', ['Aluminium: it conducts and has a low density', 'Iron: it is the strongest', 'Stainless steel: it does not rust'], 0, 'Aluminium conducts well and is light, so the cables do not sag too much.', 'open point 4.'],
    ['Paint and zinc coatings are both scratched. Which nail rusts, and why?', ['The galvanised nail, because zinc is reactive', 'Neither nail', 'The painted nail, because paint is only a barrier'], 2, 'Once paint is scratched, oxygen and water reach the iron. Zinc still protects the iron, because zinc reacts first.', 'run tubes 5 and 6 for 30 days.']]); },
  can: ['I can explain why metals are malleable.', 'I can explain why alloys are harder than pure metals.', 'I can state the conditions needed for rusting and give the evidence.', 'I can explain barrier methods and sacrificial protection.']
});
})();
