/* EduZella Immersive: the mole. Molar masses and densities are data-book values; the Avogadro constant is 6.02 × 10²³ per mole and the molar volume
   of a gas at room temperature and pressure is taken as 24 000 cm³ per mole. A recorded reading has a small random error, like a real balance or gas syringe.
   Author: EduZella. */
(function () {
var T = THREE, O = {}, mode = 0, sub = 0, n = 1, mg = 0.24, heated = false, gm = 0.05, NA = 6.02e23, CM = 0.13;
var SUB = [['Carbon', 'C', 12.0, 2.2, 0x2b2d33, 'atoms', 'C = 12.0'], ['Magnesium', 'Mg', 24.3, 1.74, 0xc9ced6, 'atoms', 'Mg = 24.3'], ['Sulfur', 'S', 32.1, 2.07, 0xf2d43a, 'atoms', 'S = 32.1'], ['Iron', 'Fe', 55.8, 7.87, 0x7d858f, 'atoms', 'Fe = 55.8'], ['Copper', 'Cu', 63.5, 8.96, 0xc8763a, 'atoms', 'Cu = 63.5'], ['Water', 'H₂O', 18.0, 1.0, 0x7fc4ff, 'molecules', '2 × 1.0 + 16.0 = 18.0'], ['Sodium chloride', 'NaCl', 58.5, 2.17, 0xf4f6f8, 'formula units', '23.0 + 35.5 = 58.5'], ['Glucose', 'C₆H₁₂O₆', 180.2, 1.54, 0xfbfbf5, 'molecules', '6 × 12.0 + 12 × 1.0 + 6 × 16.0 = 180']];
function sup(e) { return String(e).split('').map(function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]; }).join(''); }
function big(x) { var e = Math.floor(Math.log10(x)), m = x / Math.pow(10, e); if (+m.toFixed(2) >= 10) { m /= 10; e++; } return m.toFixed(2) + ' × 10' + sup(e); }
function mass() { return n * SUB[sub][2]; }
function rad(v) { return Math.pow(v / 0.838, 1 / 3); }   // radius in cm of a heap of volume v cm³ whose height is 0.8 of its radius
function mgo() { return mg * 40.3 / 24.3; }
function gas() { return gm / 24.3 * 24000; }
function scr(big, unit) { if (!O.scr) return; var x = O.scr.image.getContext('2d'); x.fillStyle = '#0b1a14'; x.fillRect(0, 0, 320, 96); x.fillStyle = '#7dffb0'; x.font = '700 30px system-ui'; x.textAlign = 'right'; x.fillText(unit, 306, 74); x.font = '700 62px system-ui'; x.fillText(big, 306 - x.measureText(unit).width * 0.5 - 30, 74); O.scr.needsUpdate = true; }
function set() {
  if (O.sh) O.sh(); if (!O.g0) return; O.g0.visible = mode === 0; O.g1.visible = mode === 1; O.g2.visible = mode === 2;
  var s = SUB[sub], v = mass() / s[3], liquid = sub === 5; O.heap.visible = !liquid; O.liq.visible = O.bk.visible = liquid;
  if (liquid) { var r = Math.pow(v / Math.PI, 1 / 3) * CM; O.liq.scale.set(r, r, r); O.bk.scale.set(r * 1.06, r * 1.5, r * 1.06); } else { var q = rad(v) * CM; O.heap.scale.set(q, q, q); O.heap.material.color.set(s[4]); O.heap.material.metalness = sub === 1 || sub === 3 || sub === 4 ? 0.6 : 0; O.heap.material.roughness = sub === 1 || sub === 3 || sub === 4 ? 0.45 : 0.9; }
  O.rib.visible = !heated; O.ash.visible = heated; O.ash.scale.setScalar(0.2 + mg * 0.22);
  if (mode === 0) scr(mass().toFixed(2), 'g'); else if (mode === 1) scr((heated ? mgo() : mg).toFixed(3), 'g'); else scr((O.gT || 0).toFixed(0), 'cm³');
  O.dsp.position.set(mode === 0 ? 0 : 2.9, mode === 0 ? 0.27 : 0.5, mode === 0 ? 1.62 : 1.27); O.box.visible = mode !== 0;
}
function go(k, E) { mode = k; set(); if (E && E.fly) E.fly(k === 0 ? [0, 3.5, 9.2] : [0.8, 3.6, 9.4], k === 0 ? [0, 1.4, -0.8] : [0.4, 1.9, 0]); }
function panel(b, U, k) {
  if (k === 0) { O.ss = U.slider(b, 'Substance', 1, 8, sub + 1, 1, function (v) { return SUB[v - 1][0] + ', ' + SUB[v - 1][1]; }, function (v) { sub = v - 1; set(); }); U.slider(b, 'Amount', 0.1, 2, n, 0.1, function (v) { return v.toFixed(1) + ' mol'; }, function (v) { n = v; set(); });
    var rd = U.reads(b, [['m', 'Mass of one mole (molar mass)'], ['g', 'Mass on the balance'], ['p', 'Number of particles'], ['c', 'Check: mass ÷ molar mass'], ['v', 'Volume of the sample']]);
    O.sh = function () { var s = SUB[sub]; if (O.ss && +O.ss.value !== sub + 1) { O.ss.value = sub + 1; if (O.ss.show) O.ss.show(); } rd('m', s[2].toFixed(1) + ' g/mol (' + s[6] + ')'); rd('g', mass().toFixed(2) + ' g'); rd('p', big(n * NA) + ' ' + s[5]); rd('c', mass().toFixed(2) + ' ÷ ' + s[2].toFixed(1) + ' = ' + n.toFixed(2) + ' mol'); rd('v', (mass() / s[3]).toPrecision(3) + ' cm³'); }; }
  else if (k === 1) { U.slider(b, 'Mass of magnesium ribbon', 0.12, 0.6, mg, 0.06, function (v) { return v.toFixed(2) + ' g'; }, function (v) { mg = v; heated = false; set(); });
    var r1 = U.reads(b, [['a', 'Magnesium at the start'], ['b', 'Magnesium oxide after heating'], ['o', 'Oxygen gained'], ['r', 'Amounts']]);
    O.sh = function () { var o = mgo() - mg; r1('a', mg.toFixed(2) + ' g'); r1('b', heated ? mgo().toFixed(3) + ' g' : 'not heated yet'); r1('o', heated ? o.toFixed(3) + ' g' : '–'); r1('r', heated ? (mg / 24.3 * 1000).toFixed(1) + ' mmol Mg and ' + (o / 16 * 1000).toFixed(1) + ' mmol O' : '–'); };
    U.btns(b, [['Heat until the mass stops changing', function () { heated = true; O.heat = 3; set(); if (O.rec) O.rec(); }, 1]]); }
  else { U.slider(b, 'Mass of magnesium ribbon', 0.02, 0.1, gm, 0.01, function (v) { return v.toFixed(2) + ' g'; }, function (v) { gm = v; O.gT = 0; set(); });
    var r2 = U.reads(b, [['a', 'Amount of magnesium'], ['v', 'Hydrogen collected'], ['e', 'Equation']]);
    O.sh = function () { r2('a', (gm / 24.3 * 1000).toFixed(2) + ' mmol'); r2('v', O.gT ? O.gT.toFixed(0) + ' cm³' : 'not started'); r2('e', 'Mg + 2HCl → MgCl₂ + H₂'); };
    U.btns(b, [['Drop the magnesium into the acid', function () { O.gT = gas(); O.bub = 2.5; set(); if (O.rec) O.rec(); }, 1]]); }
  set();
}
VFE.world('mole', {
  title: 'The mole', alt: 'A balance with a sample on it and a shelf of dishes that each hold one mole of a different substance, in 3D.', vr: { s: 3.6, p: [0, -1.8, 6.5] },
  q: 'Atoms are far too small to count. So how does a chemist know how many are in a spoonful?', intro: 'A single grain of salt holds about a million million million particles. Nobody can count them, yet every chemical equation is about numbers of particles. Chemists solved this with one idea: count by weighing. Here you will weigh out moles of eight substances, then use the idea to find the formula of magnesium oxide and to measure the volume of one mole of a gas. Covers the Edexcel International GCSE Chemistry practical 1.36, the formula of a metal oxide.', hint: 'A bank counts coins by weighing a bag of them. What would it need to know about one coin?',
  how: 'Choose a substance and an amount, and read the balance. Tap a dish on the shelf to put that substance on the balance. Drag to look round. Tap a number to study it.',
  hud: function () { return mode === 0 ? [['Sample', SUB[sub][1]], ['Amount', n.toFixed(1) + ' mol'], ['Mass', mass().toFixed(2) + ' g']] : mode === 1 ? [['Magnesium', mg.toFixed(2) + ' g'], ['After heating', heated ? mgo().toFixed(3) + ' g' : '–']] : [['Magnesium', gm.toFixed(2) + ' g'], ['Hydrogen', (O.gT || 0).toFixed(0) + ' cm³']]; },
  sound: function (C, nz) { nz('lowpass', 220, 0.3, 0.09, 0.1); },
  build: function (E) {
    var S = E.scene, i; O = {}; mode = 0; sub = 0; n = 1; mg = 0.24; heated = false; gm = 0.05;
    S.background = E.canvas(16, 256, function (x, W, H) { var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#15324f'); g.addColorStop(0.62, '#0b1c36'); g.addColorStop(1, '#0a1226'); x.fillStyle = g; x.fillRect(0, 0, W, H); }); S.fog = new T.Fog(0x0b1c36, 20, 55);
    E.env(0xbcd8f5, 0x52749e, 0x151d30, [[5, 8, 6, 8, 5, 7], [-8, 4, 5, 3, 7, 4], [0, 4, -8, 9, 3, 2]]); S.add(new T.HemisphereLight(0xdcecff, 0x232d44, 0.6)); E.sun(0xfff3e2, 1.2, [5, 11, 8], 10);
    var dark = E.mat(0x18243c, { metalness: 0.6, roughness: 0.32 }), steel = E.mat(0xcdd6e0, { metalness: 0.95, roughness: 0.22 }), glass = function (o) { return new T.MeshPhysicalMaterial({ color: 0xd4ecff, transparent: true, opacity: o, roughness: 0.04, side: T.DoubleSide, depthWrite: false }); }, white = E.mat(0xf3f1ea, { roughness: 0.6 });
    E.rbox(12.5, 0.3, 7, 0.08, E.mat(0x202b40, { roughness: 0.5, metalness: 0.3 }), [0, -0.15, -0.2]); E.mesh(new T.BoxGeometry(12.52, 0.02, 0.02), new T.MeshBasicMaterial({ color: 0x4be3ff }), [0, -0.02, 3.3], null, false);
    var HP = [[0, 0.8], [0.22, 0.76], [0.55, 0.5], [0.85, 0.16], [1, 0]];
    // the display (used by the balance and, beside the other experiments, in a small box)
    O.scr = E.canvas(320, 96, function () {}); O.dsp = E.mesh(new T.PlaneGeometry(1.5, 0.45), new T.MeshBasicMaterial({ map: O.scr }), [0, 0.27, 1.62], null, false); O.box = E.rbox(1.9, 1, 0.8, 0.06, dark, [2.9, 0.5, 0.86]);
    // the balance and the shelf of one-mole samples
    var G = O.g0 = new T.Group(); S.add(G); E.rbox(3.6, 0.54, 2.8, 0.08, dark, [0, 0.27, 0.2], G); E.cyl(1.4, 1.4, 0.07, steel, [0, 0.6, 0], G, 48); E.cyl(1.05, 0.7, 0.05, glass(0.35), [0, 0.67, 0], G, 40).castShadow = false;
    O.heap = E.lathe(HP, new T.MeshStandardMaterial({ color: 0x2b2d33, roughness: 0.9 }), [0, 0.69, 0], G, 28); O.liq = E.mesh(new T.CylinderGeometry(1, 1, 1, 40), new T.MeshPhysicalMaterial({ color: 0x7fc4ff, transparent: true, opacity: 0.6, roughness: 0.05 }), [0, 0.7, 0], G, false); O.liq.geometry.translate(0, 0.5, 0); O.bk = E.mesh(new T.CylinderGeometry(1, 1, 1, 40, 1, true), glass(0.22), [0, 0.7, 0], G, false); O.bk.geometry.translate(0, 0.5, 0);
    E.rbox(10.6, 0.14, 1.4, 0.04, E.mat(0x2a3a58, { roughness: 0.5, metalness: 0.3 }), [0, 1.9, -2.4], G); [-5, 5].forEach(function (x) { E.rbox(0.14, 1.9, 1.2, 0.03, dark, [x, 0.95, -2.4], G); }); O.sx = [];
    SUB.forEach(function (s, k) { var x = -4.55 + k * 1.3, h; O.sx.push(x); E.cyl(0.56, 0.4, 0.05, glass(0.35), [x, 2.0, -2.4], G, 28).castShadow = false; var m = new T.MeshStandardMaterial({ color: s[4], roughness: k === 1 || k === 3 || k === 4 ? 0.45 : 0.9, metalness: k === 1 || k === 3 || k === 4 ? 0.6 : 0, transparent: k === 5, opacity: k === 5 ? 0.6 : 1 });
      if (k === 5) { var r = Math.pow(18 / Math.PI, 1 / 3) * 0.085; h = E.cyl(r, r, r, m, [x, 2.02 + r / 2, -2.4], G, 28); E.mesh(new T.CylinderGeometry(r * 1.06, r * 1.06, r * 1.5, 28, 1, true), glass(0.22), [x, 2.02 + r * 0.75, -2.4], G, false); } else { h = E.lathe(HP, m, [x, 2.02, -2.4], G, 24); h.scale.setScalar(rad(s[2] / s[3]) * 0.085); }
      h.userData.sub = k; E.pick.push(h); E.sign(s[1] + '  ' + s[2].toFixed(1) + ' g', 1.16, 0.26, '#f6f9ff', '#10203c', [x, 1.68, -1.69], G); });
    E.sign('ONE MOLE OF EACH', 3, 0.34, '#10203c', '#8fe9ff', [0, 3.5, -2.9], G);
    // heating magnesium in a crucible
    var C = O.g1 = new T.Group(); S.add(C); E.cyl(0.5, 0.56, 0.12, dark, [0, 0.06, 0], C, 28); E.cyl(0.11, 0.13, 1.15, steel, [0, 0.68, 0], C, 16); O.fl = E.mesh(new T.ConeGeometry(0.17, 0.8, 16), new T.MeshBasicMaterial({ color: 0x6ab8ff, transparent: true, opacity: 0.8 }), [0, 1.62, 0], C, false); O.fl.visible = false;
    E.mesh(new T.TorusGeometry(0.62, 0.035, 8, 36), steel, [0, 2.05, 0], C).rotation.x = Math.PI / 2; for (i = 0; i < 3; i++) { var a = i * 2.094 + 0.5; E.tube([[Math.cos(a) * 0.62, 2.05, Math.sin(a) * 0.62], [Math.cos(a) * 1.15, 0, Math.sin(a) * 1.15]], 0.035, steel, C, 4); }
    E.lathe([[0, 0], [0.3, 0.02], [0.44, 0.3], [0.52, 0.78], [0.47, 0.78], [0.39, 0.3], [0.27, 0.09], [0, 0.09]], white, [0, 2.06, 0], C, 28); O.lid = E.cyl(0.55, 0.5, 0.06, white, [0.16, 2.9, 0], C, 28); O.lid.rotation.z = -0.2;
    var hp = []; for (i = 0; i <= 40; i++) hp.push([Math.cos(i * 0.6) * 0.2, 2.2 + i * 0.008, Math.sin(i * 0.6) * 0.2]); O.rib = E.tube(hp, 0.028, new T.MeshStandardMaterial({ color: 0xc9ced6, metalness: 0.7, roughness: 0.4, emissive: 0xffffff, emissiveIntensity: 0 }), C, 80); O.ash = E.lathe(HP, E.mat(0xf7f7f2, { roughness: 0.95 }), [0, 2.16, 0], C, 20);
    // magnesium and acid: collecting the hydrogen in a gas syringe
    var Y = O.g2 = new T.Group(); S.add(Y); E.lathe([[0, 0], [0.92, 0], [0.97, 0.08], [0.3, 1.55], [0.27, 2.05], [0.32, 2.1]], glass(0.2), [-2, 0.02, 0], Y, 40).castShadow = false; E.lathe([[0, 0.04], [0.9, 0.04], [0.74, 0.46], [0, 0.46]], new T.MeshPhysicalMaterial({ color: 0xcfe9ff, transparent: true, opacity: 0.55, roughness: 0.05 }), [-2, 0.02, 0], Y, 40).castShadow = false; E.cyl(0.29, 0.25, 0.26, E.mat(0xb5651d, { roughness: 0.8 }), [-2, 2.12, 0], Y, 20);
    E.tube([[-2, 2.0, 0], [-2, 2.75, 0], [-1.7, 3.0, 0], [-0.6, 3.0, 0], [0.3, 3.0, 0]], 0.05, new T.MeshPhysicalMaterial({ color: 0xe8f4ff, transparent: true, opacity: 0.6, roughness: 0.1 }), Y, 30);
    var br = E.mesh(new T.CylinderGeometry(0.44, 0.44, 3.3, 32, 1, true), new T.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.1, roughness: 0.04, side: T.FrontSide, depthWrite: false }), [1.95, 3.0, 0], Y, false); br.rotation.z = Math.PI / 2; E.mesh(new T.CylinderGeometry(0.44, 0.1, 0.2, 32), glass(0.3), [0.25, 3.0, 0], Y, false).rotation.z = Math.PI / 2;
    O.pl = new T.Group(); Y.add(O.pl); O.pl.position.set(0.5, 3.0, 0); E.mesh(new T.CylinderGeometry(0.41, 0.41, 0.14, 32), E.mat(0x8894a6, { roughness: 0.5 }), [0, 0, 0], O.pl).rotation.z = Math.PI / 2; E.mesh(new T.CylinderGeometry(0.07, 0.07, 3.3, 12), white, [1.7, 0, 0], O.pl).rotation.z = Math.PI / 2; E.mesh(new T.CylinderGeometry(0.3, 0.3, 0.08, 24), white, [3.36, 0, 0], O.pl).rotation.z = Math.PI / 2;
    O.sc = E.canvas(512, 64, function (x) { x.fillStyle = 'rgba(255,255,255,.9)'; x.fillRect(0, 0, 512, 64); x.fillStyle = '#10203c'; x.font = '700 22px system-ui'; x.textAlign = 'center'; for (var k = 0; k <= 10; k++) { var px = 16 + k * 48; x.fillRect(px - 1, 0, 3, 26); x.fillText(String(k * 10), px, 52); if (k < 10) x.fillRect(px + 23, 0, 2, 14); } }); E.mesh(new T.PlaneGeometry(3.2, 0.4), new T.MeshBasicMaterial({ map: O.sc }), [2.02, 2.36, 0.3], Y, false);
    E.cyl(0.06, 0.06, 3.6, steel, [1.95, 1.8, -0.7], Y, 12); E.rbox(1.6, 0.12, 1.1, 0.03, dark, [1.95, 0.06, -0.6], Y); E.rbox(0.2, 0.2, 0.8, 0.03, dark, [1.95, 3.0, -0.4], Y);
    O.bb = new T.InstancedMesh(new T.SphereGeometry(0.035, 8, 6), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 }), 14); O.bb.frustumCulled = false; Y.add(O.bb); O.gT = 0; O.gv = 0; O.heat = 0; O.bub = 0;
    set(); E.view([0, 3.5, 9.2], [0, 1.4, -0.8], 3, 30); E.ctl.maxPolarAngle = Math.PI / 2 + 0.03;
    var m4 = new T.Matrix4(), I = new T.Quaternion(), v = new T.Vector3(), s1 = new T.Vector3(1, 1, 1), s0 = new T.Vector3(0.001, 0.001, 0.001), tm = 0;
    E.upd.push(function (dt) { tm += dt; O.gv += (O.gT - O.gv) * Math.min(1, dt * 2.2); O.pl.position.x = 0.5 + O.gv / 100 * 3.05; if (O.heat > 0) O.heat -= dt; if (O.bub > 0) O.bub -= dt; O.fl.visible = O.heat > 0; O.fl.scale.set(1, 0.9 + Math.sin(tm * 30) * 0.12, 1); O.rib.material.emissiveIntensity = 0;
      for (var k = 0; k < 14; k++) { var f = (tm * 0.9 + k / 14) % 1; O.bb.setMatrixAt(k, m4.compose(v.set(-2 + Math.sin(k * 2.4) * 0.5 * (1 - f * 0.5), 0.1 + f * 0.38, Math.cos(k * 1.7) * 0.5 * (1 - f * 0.5)), I, O.bub > 0 ? s1 : s0)); } O.bb.instanceMatrix.needsUpdate = true; });
  },
  spots: [
    { n: 'The balance', m: 0, p: [1.5, 1.0, 1.5], t: 'A balance measures mass. Because every atom of an element has (on average) the same mass, a known mass of the element always contains the same number of atoms. Weighing is how chemists count.' },
    { n: 'One mole', m: 0, p: [0, 1.9, 0], t: 'One mole of anything contains 6.02 × 10²³ particles. This number is the Avogadro constant. It is so large that counting one particle each second would take about 2 × 10¹⁶ years, more than a million times the age of the universe.' },
    { n: 'Molar mass', m: 0, k: 0, p: [-4.55, 2.75, -2.4], t: 'The mass of one mole of an element is its relative atomic mass in grams. Carbon has a relative atomic mass of 12.0, so one mole of carbon atoms has a mass of 12.0 g. This is called the molar mass, 12.0 g/mol.' },
    { n: 'Same number, different mass', m: 0, k: 4, p: [0.65, 2.75, -2.4], t: 'Every dish on this shelf holds the same number of particles. One mole of copper weighs 63.5 g and one mole of magnesium weighs 24.3 g, because each copper atom is heavier than each magnesium atom.' },
    { n: 'A mole of a compound', m: 0, k: 5, p: [1.95, 2.75, -2.4], t: 'For a compound, add the atoms in its formula: H₂O is 2 × 1.0 + 16.0 = 18.0 g/mol. One mole of water is only 18 cm³, a little more than a tablespoon, yet it holds 6.02 × 10²³ molecules.' },
    { n: 'Amount = mass ÷ molar mass', m: 0, k: 7, p: [4.55, 2.95, -2.4], t: 'Glucose, C₆H₁₂O₆, has a molar mass of about 180 g/mol, so one mole is a large pile. For any sample: amount in moles = mass in grams ÷ molar mass. 90 g of glucose is 90 ÷ 180 = 0.50 mol.' },
    { n: 'Finding a formula', m: 1, p: [0, 3.35, 0], t: 'Magnesium ribbon is heated in a crucible. It joins with oxygen from the air, so the mass goes up. From the mass of magnesium and the mass of oxygen gained, you can work out the moles of each, and so the formula of magnesium oxide.' },
    { n: 'The volume of a gas', m: 2, p: [1.95, 3.75, 0], t: 'Magnesium reacts with acid to make hydrogen, which pushes out the plunger of the gas syringe. One mole of magnesium makes one mole of hydrogen. At room temperature and pressure, one mole of any gas takes up about 24 000 cm³ (24 dm³).' }
  ].map(function (s) { s.cam = s.m === 0 ? [0, 3.6, 9.4] : [0.8, 3.6, 9]; s.look = s.m === 0 ? [0, 1.5, -0.8] : [0.4, 1.9, 0]; s.off = function () { return mode !== s.m; }; return s; }),
  tap: function (h, E, U) { var k = h.object.userData.sub; if (mode === 0 && k != null) { sub = k; set(); } },
  onspot: function (s, E) { if (!s) return; if (s.m !== mode) { go(s.m, E); if (O.re) O.re(); } if (s.k != null) { sub = s.k; n = 1; set(); if (O.re) O.re(); } },
  controls: function (b, E, U) {
    var ch = U.btns(b, [['Weigh out moles', function () { sw(0); }], ['Heat magnesium', function () { sw(1); }], ['Collect a gas', function () { sw(2); }]]), box = U.el('div'); box.style.cssText = 'display:grid;gap:14px'; b.appendChild(box); O.rec = null;
    function show() { [].forEach.call(ch, function (c, i) { c.setAttribute('aria-pressed', String(i === mode)); }); box.innerHTML = ''; O.sh = null; panel(box, U, mode); } function sw(k) { go(k, E); show(); } O.re = show; show();
    b.appendChild(U.el('p', 'mute', 'The piles are drawn to scale from the density of each substance, so you can compare the space that one mole takes up.'));
  },
  onstep: function (k, E) { if (k === 'explore' && mode !== 0) go(0, E); },
  testTitle: 'Two investigations', testText: 'First find the formula of magnesium oxide: heat at least five different masses of magnesium and record each result. Then find the volume of one mole of gas: react at least five different masses of magnesium with acid and record the hydrogen collected.', model: 'Masses follow the equations 2Mg + O₂ → 2MgO and Mg + 2HCl → MgCl₂ + H₂, with a random error of about 1%. In a real crucible some magnesium oxide escapes as smoke, so real results are usually a little low.',
  test: function (b, E, U) {
    var ch = U.btns(b, [['Formula of magnesium oxide', function () { sw(1); }], ['Volume of one mole of gas', function () { sw(2); }]]), box = U.el('div'), tab; box.style.cssText = 'display:grid;gap:14px'; b.appendChild(box);
    function sw(k) { go(k, E); [].forEach.call(ch, function (c, i) { c.setAttribute('aria-pressed', String(i === k - 1)); }); box.innerHTML = ''; O.sh = null;
      O.rec = function () { if (k === 1) { var w = mgo() * (0.992 + Math.random() * 0.016), o = w - mg; tab.add(['Magnesium', mg.toFixed(2), w.toFixed(3), o.toFixed(3), (mg / 24.3 * 1000).toFixed(1), (o / 16 * 1000).toFixed(1)]); } else { var g = gas() * (0.985 + Math.random() * 0.03); tab.add(['Magnesium', gm.toFixed(2), (gm / 24.3 * 1000).toFixed(2), g.toFixed(0)]); } };
      panel(box, U, k);
      tab = k === 1 ? U.table(box, [['Metal', ''], ['Metal', 'g'], ['Oxide', 'g'], ['Oxygen gained', 'g'], ['Mg', 'mmol'], ['O', 'mmol']], { x: 4, y: [5], by: 0, line: 1, x0: 0, x1: 25, y1: 25, xl: 'Amount of magnesium / mmol', yl: 'Amount of oxygen atoms / mmol' }) : U.table(box, [['Metal', ''], ['Mass', 'g'], ['Mg', 'mmol'], ['Hydrogen', 'cm³']], { x: 2, y: [3], by: 0, line: 1, x0: 0, x1: 5, y1: 100, xl: 'Amount of magnesium / mmol', yl: 'Volume of hydrogen / cm³' });
      box.appendChild(U.el('p', 'mute', k === 1 ? '1 mmol is one thousandth of a mole. The gradient of the line is the number of moles of oxygen atoms that join with one mole of magnesium atoms.' : 'The gradient of the line is the volume of gas, in cm³, made by 1 mmol of magnesium. Multiply it by 1000 to find the volume of one mole of gas.')); }
    O.re = function () { sw(mode === 2 ? 2 : 1); }; sw(1);
  },
  exp: ['Explain the mole', 'Explain how weighing lets a chemist count particles, and what your two graphs show.', ['One mole of any substance contains the same number of particles, 6.02 × 10²³. The mass of one mole, the molar mass, is the relative atomic or formula mass in grams.', 'So amount in moles = mass ÷ molar mass. Equal amounts of different substances have different masses, because their particles have different masses.', 'In the crucible, the gradient of the graph is 1: one mole of magnesium atoms joins with one mole of oxygen atoms. The formula of magnesium oxide is therefore MgO.', 'With acid, the gradient is about 24 cm³ of hydrogen for each mmol of magnesium. One mole of magnesium makes one mole of hydrogen, so one mole of gas has a volume of about 24 000 cm³ at room temperature and pressure.', 'Both lines pass through the origin: no magnesium gives no product. This is direct proportion, and it is why chemists can scale a reaction up or down.']],
  chTitle: 'Challenge: counting by weighing', chText: 'Use the balance and your results.',
  challenge: function (b, E, U) { U.quiz(b, [
    ['What is the mass of one mole of water, H₂O?', ['10.0 g', '18.0 g', '17.0 g'], 1, '2 × 1.0 + 16.0 = 18.0 g.', 'put water on the balance and set the amount to 1.0 mol.'],
    ['Which contains more atoms: one mole of copper (63.5 g) or one mole of magnesium (24.3 g)?', ['They contain the same number', 'The copper, because it is heavier', 'The magnesium, because its atoms are lighter'], 0, 'One mole is always 6.02 × 10²³ particles. The masses differ because the atoms have different masses.', 'open point 4.'],
    ['What is the mass of 0.5 mol of sodium chloride, NaCl (58.5 g/mol)?', ['117 g', '58.5 g', '29.3 g'], 2, 'mass = amount × molar mass = 0.5 × 58.5 = 29.25 g.', 'put sodium chloride on the balance and set 0.5 mol.'],
    ['In the crucible, 0.24 g of magnesium gained about 0.16 g of oxygen. What does this show?', ['The formula is MgO, because 0.01 mol of Mg joined with 0.01 mol of O', 'The formula is Mg₂O, because the mass of magnesium is larger', 'The formula is MgO₂'], 0, '0.24 ÷ 24.3 ≈ 0.01 mol and 0.16 ÷ 16.0 = 0.01 mol: a ratio of 1 to 1.', 'divide each mass by the molar mass of that element.'],
    ['Your gas graph has a gradient of about 24 cm³ per mmol. What is the volume of one mole of hydrogen at room temperature and pressure?', ['24 cm³', '2400 cm³', 'About 24 000 cm³ (24 dm³)'], 2, '1 mol = 1000 mmol, so 24 × 1000 = 24 000 cm³. The same is true for one mole of any gas.', 'read the note under your graph.']]); },
  can: ['I can state what a mole is and use the Avogadro constant.', 'I can work out amount in moles from mass and molar mass.', 'I can use masses to find the formula of a compound.', 'I can use the molar volume of a gas.']
});
})();
