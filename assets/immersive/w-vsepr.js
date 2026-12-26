/* EduZella Immersive: shapes of molecules. Each model is built from the measured bond angles (data-book values, to the nearest 0.5°);
   an angle a student measures is worked out from the positions of the atoms. Lone pairs are drawn as lobes: a picture, not a measured shape. Author: EduZella. */
(function () {
var T = THREE, O = {}, cur = 3, sel = [0, 1], lone = true, angs = true, spin = true, BL = 1.75, D = Math.PI / 180;
var EL = { H: [0xf1f5f9, 0.32, 'Hydrogen'], C: [0x3b4350, 0.48, 'Carbon'], N: [0x2f6fe8, 0.47, 'Nitrogen'], O: [0xe03a32, 0.45, 'Oxygen'], F: [0xa8e04a, 0.42, 'Fluorine'], Cl: [0x2fb45a, 0.54, 'Chlorine'], P: [0xf58a2a, 0.58, 'Phosphorus'], S: [0xecc43a, 0.58, 'Sulfur'], B: [0xf6a8cf, 0.47, 'Boron'] };
function cone(a) { var th = Math.asin(Math.sqrt((1 - Math.cos(a * D)) / 1.5)), o = []; for (var i = 0; i < 3; i++) { var f = i * 2 * Math.PI / 3; o.push([Math.sin(th) * Math.cos(f), -Math.cos(th), Math.sin(th) * Math.sin(f)]); } return o; }
function bent(a) { var h = a / 2 * D; return [[Math.sin(h), -Math.cos(h), 0], [-Math.sin(h), -Math.cos(h), 0]]; }
var eq = [0, 1, 2].map(function (i) { var f = i * 2 * Math.PI / 3; return [Math.cos(f), 0, Math.sin(f)]; }), lp = 57 * D;
var M = [
  { f: 'CO₂', n: 'carbon dioxide', c: 'C', x: 'O', b: [[1, 0, 0], [-1, 0, 0]], l: [], ord: 2, shape: 'Linear', dom: 2 },
  { f: 'BF₃', n: 'boron trifluoride', c: 'B', x: 'F', b: [0, 1, 2].map(function (i) { var f = Math.PI / 2 + i * 2 * Math.PI / 3; return [Math.cos(f), Math.sin(f), 0]; }), l: [], shape: 'Trigonal planar', dom: 3 },
  { f: 'SO₂', n: 'sulfur dioxide', c: 'S', x: 'O', b: bent(119), l: [[0, 1, 0]], ord: 2, shape: 'Bent (V-shaped)', dom: 3 },
  { f: 'CH₄', n: 'methane', c: 'C', x: 'H', b: cone(109.47).concat([[0, 1, 0]]), l: [], shape: 'Tetrahedral', dom: 4 },
  { f: 'NH₃', n: 'ammonia', c: 'N', x: 'H', b: cone(107), l: [[0, 1, 0]], shape: 'Trigonal pyramidal', dom: 4 },
  { f: 'H₂O', n: 'water', c: 'O', x: 'H', b: bent(104.5), l: [[0, Math.cos(lp), Math.sin(lp)], [0, Math.cos(lp), -Math.sin(lp)]], shape: 'Bent (V-shaped)', dom: 4 },
  { f: 'PCl₅', n: 'phosphorus pentachloride', c: 'P', x: 'Cl', b: [[0, 1, 0], [0, -1, 0]].concat(eq), l: [], shape: 'Trigonal bipyramidal', dom: 5, s0: [0, 2] },
  { f: 'SF₆', n: 'sulfur hexafluoride', c: 'S', x: 'F', b: [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], l: [], shape: 'Octahedral', dom: 6, s0: [0, 2] }
];
var TX = [
  'Two electron domains: each double bond counts as one domain. They get as far apart as they can, which is 180°, so the molecule is linear. Each C=O bond is polar, but the two pull in opposite directions, so the molecule has no overall dipole.',
  'Three bonding domains and no lone pair on boron. They lie in one plane at 120° to each other.',
  'Three domains: two bonds and one lone pair. The lone pair takes one corner of the triangle, so the atoms make a bent shape with an angle of about 119°.',
  'Four bonding pairs point to the corners of a tetrahedron, at 109.5°. In three dimensions this is further apart than a flat cross, which would give only 90°.',
  'Four domains: three bonds and one lone pair. A lone pair is held closer to the nucleus and repels more strongly than a bonding pair, so it squeezes the bonds together to 107°.',
  'Four domains: two bonds and two lone pairs. Two lone pairs squeeze the bond angle further, to 104.5°. The bent shape makes water a polar molecule.',
  'Five bonding domains. Three chlorine atoms make a flat triangle at 120°. One more is above and one below, at 90° to the triangle. Phosphorus holds 10 outer electrons here: an expanded octet.',
  'Six bonding domains. Every bond is at 90° to its neighbours. Sulfur holds 12 outer electrons here: an expanded octet.'];
function v3(a, k) { return new T.Vector3(a[0], a[1], a[2]).multiplyScalar(k == null ? 1 : k); }
function angle() { var m = M[cur]; return v3(m.b[sel[0]]).angleTo(v3(m.b[sel[1]])) / D; }
function pick(i, E) { cur = Math.max(0, Math.min(M.length - 1, i)); sel = (M[cur].s0 || [0, 1]).slice(); draw(E); }
function draw(E) {
  if (!O.g) { if (O.sh) O.sh(); return; }
  var g = O.g, m = M[cur], ce = EL[m.c], xe = EL[m.x], Y = new T.Vector3(0, 1, 0); while (g.children.length) g.remove(g.children[0]); E.pick.length = 0;
  function ball(r, col, p, hi) { var s = new T.Mesh(O.sg, O.mat(col, hi)); s.scale.setScalar(r); s.position.copy(p); s.castShadow = true; g.add(s); return s; }
  function rod(a, b, r) { var s = new T.Mesh(O.cg, O.bm), d = b.clone().sub(a); s.scale.set(r, d.length(), r); s.position.copy(a).addScaledVector(d, 0.5); s.quaternion.setFromUnitVectors(Y, d.clone().normalize()); g.add(s); }
  ball(ce[1], ce[0], new T.Vector3()); O.lab(m.c, new T.Vector3(), g, 0.5);
  m.b.forEach(function (d, i) { var e = v3(d, BL), o = new T.Vector3(); if (m.ord === 2) { var sd = new T.Vector3().crossVectors(v3(d), new T.Vector3(0, 0, 1)).normalize().multiplyScalar(0.1); rod(o.clone().add(sd), e.clone().add(sd), 0.055); rod(o.clone().sub(sd), e.clone().sub(sd), 0.055); } else rod(o, e, 0.075); var a = ball(xe[1], xe[0], e, sel.indexOf(i) >= 0 && angs); a.userData.bi = i; E.pick.push(a); O.lab(m.x, e, g, 0.44); });
  if (lone) m.l.forEach(function (d) { var dir = v3(d), s = new T.Mesh(O.sg, O.lm); s.scale.set(0.36, 0.6, 0.36); s.position.copy(dir).multiplyScalar(0.78); s.quaternion.setFromUnitVectors(Y, dir); g.add(s); var sd = new T.Vector3().crossVectors(dir, new T.Vector3(1, 0, 0.3)).normalize().multiplyScalar(0.12); [1, -1].forEach(function (k) { var e = new T.Mesh(O.sg, O.dm); e.scale.setScalar(0.065); e.position.copy(dir).multiplyScalar(0.92).addScaledVector(sd, k); g.add(e); }); });
  if (angs && m.b.length > 1) { var a = v3(m.b[sel[0]]), b = v3(m.b[sel[1]]), pts = [], ax = new T.Vector3().crossVectors(a, b), th = a.angleTo(b); if (ax.lengthSq() < 1e-6) ax.set(0, 0, 1); ax.normalize(); for (var i = 0; i <= 24; i++) pts.push(a.clone().applyAxisAngle(ax, th * i / 24).multiplyScalar(0.85)); g.add(new T.Line(new T.BufferGeometry().setFromPoints(pts), O.am)); O.lab(angle().toFixed(1) + '°', a.clone().applyAxisAngle(ax, th / 2).multiplyScalar(1.22), g, 0.5, '#ffd27a'); }
  if (O.sh) O.sh();
}
var spots = M.map(function (m, i) { return { n: m.shape + ': ' + m.f, p: [0, 0.75, 0], t: m.f + ', ' + m.n + '. ' + TX[i], cam: [3.4, 2.2, 6.6], look: [0, 0, 0], k: i, off: function () { return cur !== i; } }; });
function controls(b, U, E, test) {
  var s = U.slider(b, 'Molecule', 1, M.length, cur + 1, 1, function (v) { return M[v - 1].f + ', ' + M[v - 1].n; }, function (v) { pick(v - 1, E); }); s.get = function () { return cur + 1; };
  var q = U.btns(b, [['Hide lone pairs', function (x) { lone = !lone; x.textContent = lone ? 'Hide lone pairs' : 'Show lone pairs'; draw(E); }], ['Hide the angle', function (x) { angs = !angs; x.textContent = angs ? 'Hide the angle' : 'Show the angle'; draw(E); }], ['Stop turning', function (x) { spin = !spin; x.textContent = spin ? 'Stop turning' : 'Turn slowly'; }]]);
  q[0].textContent = lone ? 'Hide lone pairs' : 'Show lone pairs'; q[1].textContent = angs ? 'Hide the angle' : 'Show the angle'; q[2].textContent = spin ? 'Stop turning' : 'Turn slowly';
  var rd = U.reads(b, (test ? [] : [['s', 'Shape']]).concat([['d', 'Electron domains on the central atom'], ['a', 'Angle between the two marked bonds']]));
  O.sh = function () { var m = M[cur]; if (!test) rd('s', m.shape); rd('d', m.dom + ' (' + m.b.length + ' bonding, ' + m.l.length + ' lone ' + (m.l.length === 1 ? 'pair' : 'pairs') + ')'); rd('a', angle().toFixed(1) + '°'); }; O.sh();
}
VFE.world('vsepr', {
  title: 'Shapes of molecules', alt: 'Eight molecules in 3D, from linear carbon dioxide to octahedral sulfur hexafluoride, with lone pairs and bond angles.', vr: { s: 3, p: [0, -3.9, 6] },
  q: 'Why is methane a tetrahedron, while water is bent?', intro: 'A formula such as CH₄ or H₂O does not tell you the shape of the molecule. The shape decides whether a molecule is polar, how it packs and how it reacts. One simple idea predicts the shapes: the groups of electrons round the central atom repel each other and move as far apart as they can. Your job is to test that idea on eight molecules.', hint: 'Count the groups of electrons round the central atom, and remember the lone pairs.',
  how: 'Choose a molecule and drag to turn it. Tap two outer atoms to measure the angle between their bonds. Tap the number to read about the shape.',
  hud: function () { var m = M[cur]; return [['Molecule', m.f], ['Electron domains', String(m.dom)], ['Angle', angle().toFixed(1) + '°']]; },
  sound: function (C, n) { n('lowpass', 300, 0.3, 0.08, 0.15); },
  build: function (E) {
    var S = E.scene, cache = {}, mats = {}; O = {}; cur = 3; sel = [0, 1]; lone = true; angs = true; spin = true;
    S.background = E.canvas(16, 256, function (x, W, H) { var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1a2c52'); g.addColorStop(0.6, '#0d1a36'); g.addColorStop(1, '#090f22'); x.fillStyle = g; x.fillRect(0, 0, W, H); });
    E.env(0xcfe0ff, 0x5a76a8, 0x161d32, [[5, 8, 6, 8, 5, 8], [-8, 4, 5, 3, 7, 4], [0, 5, -8, 9, 3, 2]]); S.add(new T.HemisphereLight(0xe2ecff, 0x202a44, 0.6)); E.sun(0xfff4e4, 1.2, [4, 9, 7], 6);
    O.sg = new T.SphereGeometry(1, 40, 28); O.cg = new T.CylinderGeometry(1, 1, 1, 20); O.bm = new T.MeshPhysicalMaterial({ color: 0xb9c6d8, roughness: 0.35, metalness: 0.2, clearcoat: 0.4 });
    O.lm = new T.MeshPhysicalMaterial({ color: 0xa78bfa, transparent: true, opacity: 0.42, roughness: 0.3, depthWrite: false }); O.dm = new T.MeshBasicMaterial({ color: 0x2a1466 }); O.am = new T.LineBasicMaterial({ color: 0xffd27a });
    O.mat = function (col, hi) { var k = col + (hi ? 'h' : ''); return mats[k] || (mats[k] = new T.MeshPhysicalMaterial({ color: col, roughness: 0.3, clearcoat: 0.6, clearcoatRoughness: 0.25, emissive: hi ? 0xffb020 : 0x000000, emissiveIntensity: hi ? 0.28 : 0 })); };
    O.lab = function (txt, p, par, s, col) { var k = txt + (col || ''), tx = cache[k] || (cache[k] = E.canvas(192, 96, function (x, W, H) { x.font = '700 ' + (txt.length > 3 ? 44 : 60) + 'px Inter,system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 8; x.strokeStyle = 'rgba(8,14,30,.85)'; x.strokeText(txt, W / 2, H / 2); x.fillStyle = col || '#ffffff'; x.fillText(txt, W / 2, H / 2); })), sp = new T.Sprite(new T.SpriteMaterial({ map: tx, transparent: true, depthTest: false, depthWrite: false })); sp.scale.set(s * 2, s, 1); sp.position.copy(p); sp.renderOrder = 9; par.add(sp); };
    O.g = new T.Group(); S.add(O.g); var fl = E.mesh(new T.CircleGeometry(4.2, 64), new T.ShadowMaterial({ opacity: 0.28 }), [0, -2.35, 0]); fl.rotation.x = -Math.PI / 2;
    E.pick = []; draw(E); E.view([3.4, 2.2, 6.6], [0, 0, 0], 3, 16);
    E.upd.push(function (dt) { if (spin) O.g.rotation.y += dt * 0.32; });
  },
  spots: spots, onspot: function (s, E) { if (s && s.k !== cur) pick(s.k, E); },
  tap: function (h, E, U) { var i = h.object.userData.bi; if (i == null || i === sel[1]) return; sel = [sel[1], i]; angs = true; draw(E); },
  controls: function (b, E, U) { controls(b, U, E); b.appendChild(U.el('p', 'mute', 'The two bonds that are measured have glowing atoms. Tap another outer atom to change them. Purple lobes show lone pairs: they are a picture of where those electrons are, not a measured shape. Grey sticks are bonds, and two sticks side by side are a double bond.')); },
  testTitle: 'Measure the bond angles', testText: 'For each of the eight molecules, count the electron domains and the lone pairs on the central atom, measure the angle between two neighbouring bonds and record it. Then look at how lone pairs change the angle.', model: 'The models are built from measured bond angles in data books, to the nearest 0.5°. The angle you record is worked out from the positions of the atoms you marked.',
  test: function (b, E, U) {
    var tab; controls(b, U, E, 1);
    U.btns(b, [['Record this molecule', function () { var m = M[cur]; tab.add([m.f, m.dom + ' domains', m.l.length, angle().toFixed(1)]); }, 1]]);
    tab = U.table(b, [['Molecule', ''], ['Electron domains', ''], ['Lone pairs', ''], ['Bond angle', '°']], { x: 2, y: [3], by: 1, join: 1, x0: 0, x1: 2, y0: 80, xl: 'Lone pairs on the central atom', yl: 'Bond angle / °' });
  },
  exp: ['Explain the shapes', 'Explain how electron pairs decide the shape of a molecule, and what your results show about lone pairs.', ['Electron domains (bonding pairs, lone pairs, and double bonds counted as one) repel each other and move as far apart as possible.', 'Two domains give 180° (linear), three give 120° (trigonal planar) and four give 109.5° (tetrahedral). Five give 90° and 120°, and six give 90°.', 'The shape is named from the positions of the atoms only, so NH₃ is trigonal pyramidal and H₂O is bent, although both have four domains.', 'Lone pairs repel more strongly than bonding pairs. In the results, the angle fell from 109.5° in CH₄ to 107° in NH₃ and 104.5° in H₂O: about 2.5° for each lone pair.', 'The shape decides polarity. In linear CO₂ the bond dipoles cancel; in bent H₂O they do not, so water is polar.']],
  chTitle: 'Challenge: predict the shape', chText: 'Use the models and your results.',
  challenge: function (b, E, U) { U.quiz(b, [
    ['Why is the bond angle in water (104.5°) smaller than in methane (109.5°)?', ['Oxygen is a bigger atom than carbon', 'The two lone pairs on oxygen repel the bonding pairs more strongly', 'Water has fewer electrons than methane'], 1, 'Lone pairs are closer to the nucleus and repel more than bonding pairs, so they push the bonds together.', 'compare CH₄ and H₂O with lone pairs shown.'],
    ['Which of these molecules is trigonal planar?', ['BF₃', 'NH₃', 'CH₄'], 0, 'Boron has three bonding pairs and no lone pair, so the bonds lie in one plane at 120°.', 'which central atom has no lone pair and only three bonds?'],
    ['A molecule has three bonding pairs and one lone pair round its central atom. What is its shape?', ['Trigonal planar', 'Tetrahedral', 'Trigonal pyramidal'], 2, 'Four domains point to the corners of a tetrahedron, but the shape is named from the atoms only: a pyramid with a triangle as its base.', 'look at ammonia.'],
    ['In your results, how does the bond angle change from CH₄ to NH₃ to H₂O?', ['It falls by about 2.5° for each lone pair', 'It rises by about 2.5° for each lone pair', 'It does not change'], 0, '109.5°, 107° and 104.5°.', 'look at the line for 4 domains on your graph.'],
    ['Each C=O bond in carbon dioxide is polar. Why is the molecule not polar?', ['Carbon and oxygen attract electrons equally', 'The molecule is linear, so the two bond dipoles cancel', 'Double bonds are never polar'], 1, 'The two equal dipoles point in opposite directions. In bent water they do not cancel.', 'look at the shape of CO₂.']]); },
  can: ['I can predict the shape and bond angle of a molecule from its electron domains.', 'I can explain why lone pairs make bond angles smaller.', 'I can use the shape to say whether a molecule is polar.']
});
})();
