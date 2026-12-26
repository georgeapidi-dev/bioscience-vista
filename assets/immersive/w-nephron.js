/* EduZella Immersive: one nephron of the kidney. Typical teaching values for an adult. The moving dots show the pattern of filtration and reabsorption,
   not real numbers of molecules, and the nephron is not to scale (a real loop of Henle is far longer and thinner). Author: EduZella. */
(function () {
var T = THREE, O = {}, st = { adh: 50, bg: 5 }, PT = [], cv = null, n1 = 25;
var PP = [[-2.2, 3.2, 0], [-1.7, 3.7, 0.3], [-1.2, 3, -0.3], [-0.7, 3.7, 0.2], [-0.2, 3, -0.2], [0.3, 3.5, 0.2], [0.7, 2.7, 0], [0.7, 1.5, 0], [0.7, 0, 0], [0.7, -1.5, 0], [0.7, -2.9, 0], [1.15, -3.5, 0], [1.6, -2.9, 0], [1.6, -1.5, 0], [1.6, 0, 0], [1.6, 1.5, 0], [1.6, 2.6, 0], [2, 3.3, 0.25], [2.5, 2.8, -0.25], [2.9, 3.5, 0.2], [3.4, 3, 0], [3.9, 2.4, 0], [4, 1, 0], [4, -1, 0], [4, -3, 0], [4, -4.7, 0]];
var SEG = [[0, 6, 0.27, 0xf0b35a], [6, 11, 0.17, 0x7fc7e8], [11, 16, 0.23, 0x4f8fd8], [16, 20, 0.25, 0xe8926a], [20, 25, 0.31, 0xb48ae0]], KC = [0x4aa8ff, 0xb070f0, 0x4fd36a, 0xf2c53a];
function urine() { var a = st.adh / 100, vol = 12 * Math.pow(0.5 / 12, a); return { vol: vol, osm: Math.min(1200, 600 / vol), glu: Math.max(0, st.bg - 10) * 0.125 }; }
function rng(a, b) { return (a + Math.random() * (b - a)) / n1; }
function fate(k) {   // where a particle leaves the tubule (as a share of the way along), or 2 if it reaches the urine
  var q = Math.random(), a = st.adh / 100;
  if (k === 2) return st.bg > 10 && q < (st.bg - 10) / st.bg ? 2 : rng(0.6, 5.6);
  if (k === 0) return q < 0.65 ? rng(0.6, 5.8) : q < 0.8 ? rng(6.3, 10.5) : q < 0.85 ? rng(16.3, 19.8) : Math.random() < 0.2 + 0.75 * a ? rng(20.5, 24.6) : 2;
  if (k === 1) return q < 0.65 ? rng(0.6, 5.8) : q < 0.9 ? rng(12.3, 15.8) : q < 0.97 ? rng(16.3, 19.8) : 2;
  return q < 0.4 ? rng(0.6, 5.8) : q < 0.5 ? rng(21, 24.6) : 2;
}
function spawn(p, first) { var q = Math.random(); p.k = q < 0.5 ? 0 : q < 0.7 ? 1 : q < 0.85 ? 2 : 3; p.t = first ? Math.random() : 0; p.end = fate(p.k); p.a = 0; p.o = [(Math.random() - 0.5), (Math.random() - 0.5), (Math.random() - 0.5)]; p.x = [(Math.random() - 0.5) * 0.8, (Math.random() - 0.5) * 0.8, -0.6 - Math.random() * 0.5]; if (first && p.t > p.end) p.t = p.end * Math.random(); }
var spots = [
  ['Glomerulus', [-3.1, 3.2, 0.7], 'A knot of blood capillaries. The vessel that leaves it is narrower than the one that enters, so the blood pressure inside is high. Water and small molecules are forced out through the capillary wall. This is ultrafiltration. Blood cells and large proteins (dark red) are too big and stay in the blood.'],
  ['Bowman’s capsule', [-2.45, 2.45, 0.5], 'A cup that collects the filtrate: water, glucose, amino acids, salts and urea. About 125 cm³ of filtrate is made every minute, or 180 dm³ a day. Almost all of it must be taken back.'],
  ['Proximal convoluted tubule', [-0.7, 3.75, 0.45], 'Selective reabsorption. All the glucose and amino acids, and most of the water and salts, go back into the blood here. The cells have microvilli, which give a large surface area, and many mitochondria, which supply ATP for active transport.'],
  ['Descending limb', [0.7, 0, 0.3], 'The descending limb of the loop of Henle is permeable to water. Water leaves by osmosis into the salty tissue of the medulla, so the filtrate becomes more concentrated on the way down.'],
  ['Ascending limb', [1.6, 0, 0.35], 'The ascending limb is impermeable to water. It pumps out sodium and chloride ions by active transport. This keeps the medulla salty, which is what later pulls water out of the collecting duct.'],
  ['Distal convoluted tubule', [2.9, 3.55, 0.45], 'More salts are reabsorbed here, and the pH of the blood is adjusted.'],
  ['Collecting duct', [4, -1, 0.45], 'The hormone ADH makes the wall of the collecting duct more permeable to water, by adding water channels called aquaporins. Water then leaves by osmosis into the salty medulla. More ADH means less urine, and more concentrated urine.'],
  ['Blood capillaries', [1.15, -1, -0.5], 'A network of capillaries wraps round the tubule. Everything that is reabsorbed passes into this blood and returns to the body.']
].map(function (s) { return { n: s[0], p: s[1], cam: [s[1][0] * 0.75 + 0.8, s[1][1] * 0.75 + 0.9, 7.2], look: [s[1][0], s[1][1], 0], t: s[2] }; });
function controls(b, U, done) {
  U.slider(b, 'ADH in the blood', 0, 100, st.adh, 10, function (v) { return v === 0 ? 'none (much water drunk)' : v >= 90 ? v + '% (dehydrated)' : v + '%'; }, function (v) { st.adh = v; if (done) done(); });
  U.slider(b, 'Blood glucose', 4, 20, st.bg, 1, function (v) { return v + ' mmol/dm³'; }, function (v) { st.bg = v; if (done) done(); });
}
VFE.world('nephron', {
  title: 'Kidney nephron', alt: 'One nephron of the kidney in 3D: a knot of capillaries in a cup, a long looped tubule and a collecting duct, with coloured particles flowing through.', vr: { s: 4.2, p: [0.6, -5.6, 8.5] },
  q: 'How do your kidneys clean 180 litres of fluid a day and lose only about one and a half?', intro: 'Each of your kidneys has about a million tiny filters like this one, called nephrons. Together they filter all of your blood plasma about 60 times a day. Follow the particles: blue is water, purple is salt, green is glucose and yellow is urea. Your job is to find out what is filtered, what is taken back, and how the body controls the amount of water in the urine.', hint: 'Watch one green particle and one yellow particle. Which of them reaches the end?',
  how: 'Watch the particles flow from the glomerulus to the collecting duct. Change ADH and the blood glucose. Tap a number to study it.',
  hud: function () { var u = urine(); return [['Filtrate', '125 cm³/min'], ['Urine', u.vol.toFixed(1) + ' cm³/min'], ['Glucose in urine', u.glu > 0 ? 'yes' : 'none']]; }, sound: function (C, n) { n('lowpass', 190, 0.5, 0.2, 0.3); },
  build: function (E) {
    var S = E.scene, U = E.UI, r = U.rng(31), i; O = {}; st = { adh: 50, bg: 5 }; PT = []; cv = null;
    S.background = E.canvas(16, 256, function (x, W, H) { var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3a1420'); g.addColorStop(0.5, '#1f0d1c'); g.addColorStop(1, '#0d0a1c'); x.fillStyle = g; x.fillRect(0, 0, W, H); }); S.fog = new T.Fog(0x1f0d1c, 18, 48);
    E.env(0xf2c0b8, 0x7a4a5a, 0x1a1028, [[5, 8, 6, 8, 5, 7], [-8, 4, 5, 3, 7, 4]]); S.add(new T.HemisphereLight(0xffe6e0, 0x2a1a34, 0.55)); E.sun(0xfff1e2, 1.1, [4, 9, 8], 9);
    function pm(o) { return new T.MeshPhysicalMaterial(Object.assign({ roughness: 0.35, clearcoat: 0.5, clearcoatRoughness: 0.3 }, o)); }
    E.mesh(new T.PlaneGeometry(15, 3.8), new T.MeshBasicMaterial({ color: 0x6a2a34, transparent: true, opacity: 0.5 }), [0.6, 3.3, -1.8], null, false); E.mesh(new T.PlaneGeometry(15, 6.8), new T.MeshBasicMaterial({ color: 0x3a1830, transparent: true, opacity: 0.6 }), [0.6, -2, -1.8], null, false); E.sign('CORTEX', 1.5, 0.34, 'rgba(0,0,0,0)', '#f2b8b0', [-5.2, 4.6, -1.7]); E.sign('MEDULLA', 1.7, 0.34, 'rgba(0,0,0,0)', '#d4a0c8', [-5.1, 0.7, -1.7]);
    O.cv = new T.CatmullRomCurve3(PP.map(function (p) { return new T.Vector3(p[0], p[1], p[2]); })); n1 = PP.length - 1;
    SEG.forEach(function (s) { var P = []; for (var k = 0; k <= 60; k++) P.push(O.cv.getPoint((s[0] + (s[1] - s[0]) * k / 60) / n1)); E.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P), 120, s[2], 16), pm({ color: s[3], transparent: true, opacity: 0.3, side: T.DoubleSide, depthWrite: false }), null, null, false); });
    E.mesh(new T.SphereGeometry(1, 48, 32, 0, 6.283, 0.5, 2.64), pm({ color: 0xf2d9a0, transparent: true, opacity: 0.28, side: T.DoubleSide, depthWrite: false }), [-3.1, 3.2, 0], null, false).rotation.z = -Math.PI / 2 - 0.1;
    var gp = [], p = new T.Vector3(); for (i = 0; i < 26; i++) { p.add(new T.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(0.8)); if (p.length() > 0.6) p.setLength(0.55); gp.push([p.x - 3.15, p.y + 3.2, p.z]); } O.gc = new T.CatmullRomCurve3(gp.map(function (q) { return new T.Vector3(q[0], q[1], q[2]); }), true); E.mesh(new T.TubeGeometry(O.gc, 200, 0.09, 10, true), pm({ color: 0xd9303a }));
    E.tube([[-5.6, 4.5, 0], [-4.6, 4, 0], [-3.7, 3.55, 0]], 0.17, pm({ color: 0xd9303a }), null, 30); E.tube([[-3.7, 2.9, 0], [-4.4, 2.3, -0.2], [-3, 1.9, -0.6], [-0.8, 2.2, -0.6], [1.15, 1, -0.6], [1.15, -2.4, -0.6], [2.3, -1, -0.6], [2.7, 2, -0.6], [5.2, 3.9, -0.6]], 0.095, pm({ color: 0xb03a5a }), null, 160);
    O.pt = new T.InstancedMesh(new T.SphereGeometry(1, 12, 8), pm({}), 170); O.pt.frustumCulled = false; O.pt.instanceMatrix.setUsage(T.DynamicDrawUsage); S.add(O.pt); for (i = 0; i < 160; i++) { var q = {}; spawn(q, true); PT.push(q); }
    E.view([1.2, 0.8, 13.5], [0.6, -0.3, 0], 2.5, 26);
    var m = new T.Matrix4(), I = new T.Quaternion(), s3 = new T.Vector3(), v = new T.Vector3(), c = new T.Color(), cp = new T.Color(0x7a1420), tt = 0;
    E.upd.push(function (dt) { tt += dt; PT.forEach(function (q, i) { if (q.a > 0 || q.t >= q.end) { q.a += dt * 1.3; if (q.a >= 1) { spawn(q); } } else { q.t += dt * 0.075; if (q.t >= 1) spawn(q); }
        var u = Math.min(q.t, 0.9999), sg = SEG[u * n1 < 6 ? 0 : u * n1 < 11 ? 1 : u * n1 < 16 ? 2 : u * n1 < 20 ? 3 : 4], rr = sg[2] * 0.62, sz = (q.k === 0 ? 0.055 : 0.07) * (1 - q.a * 0.85); O.cv.getPoint(u, v); v.x += q.o[0] * rr + q.x[0] * q.a; v.y += q.o[1] * rr + q.x[1] * q.a; v.z += q.o[2] * rr + q.x[2] * q.a; m.compose(v, I, s3.set(sz, sz, sz)); O.pt.setMatrixAt(i, m); O.pt.setColorAt(i, c.set(KC[q.k])); });
      for (var j = 0; j < 10; j++) { O.gc.getPoint((tt * 0.05 + j / 10) % 1, v); m.compose(v, I, s3.set(0.085, 0.085, 0.085)); O.pt.setMatrixAt(160 + j, m); O.pt.setColorAt(160 + j, cp); } O.pt.instanceMatrix.needsUpdate = true; if (O.pt.instanceColor) O.pt.instanceColor.needsUpdate = true; });
  },
  spots: spots, controls: function (b, E, U) { controls(b, U); b.appendChild(U.el('p', 'mute', '<b>Particles:</b> water blue, salt purple, glucose green, urea yellow, blood proteins dark red. A particle that leaves the tubule sideways has been reabsorbed into the blood. The dots show the pattern, not real numbers of molecules.')); },
  testTitle: 'Measure the urine', testText: 'Choose what to change. Record at least six values across the range, and keep the other condition the same.', model: 'Typical teaching values for an adult, with a random error of about 2%. Filtrate is made at 125 cm³ per minute. In this model glucose appears in the urine when blood glucose rises above 10 mmol/dm³, the renal threshold. mOsm/kg is a measure of how concentrated a solution is; blood plasma is about 300.',
  test: function (b, E, U) {
    var box = U.el('div'), chips = U.btns(b, [['Change ADH', function () { go(0); }], ['Change blood glucose', function () { go(1); }]]), tab, rd; box.style.cssText = 'display:grid;gap:14px'; b.appendChild(box);
    function nz(v) { return v * (0.98 + Math.random() * 0.04); }
    function go(k) { [].forEach.call(chips, function (c, i) { c.setAttribute('aria-pressed', String(i === k)); }); box.innerHTML = ''; function sh() { var u = urine(); rd('v', u.vol.toFixed(1) + ' cm³/min'); rd('o', Math.round(u.osm / 10) * 10 + ' mOsm/kg'); rd('g', u.glu > 0 ? u.glu.toFixed(2) + ' mmol/min' : 'none'); }
      controls(box, U, sh); rd = U.reads(box, [['v', 'Urine flow'], ['o', 'Urine concentration'], ['g', 'Glucose in the urine']]); sh();
      U.btns(box, [['Record', function () { var u = urine(); if (k) { var f = st.bg * 0.125; tab.add([st.bg, nz(f).toFixed(2), nz(Math.min(f, 1.25)).toFixed(2), u.glu > 0 ? nz(u.glu).toFixed(2) : '0.00']); } else tab.add([st.adh, nz(u.vol).toFixed(1), Math.round(nz(u.osm) / 10) * 10]); }, 1]]);
      tab = k ? U.table(box, [['Blood glucose', 'mmol/dm³'], ['Filtered', 'mmol/min'], ['Reabsorbed', 'mmol/min'], ['In the urine', 'mmol/min']], { x: 0, y: [1, 2, 3], x0: 4, x1: 20, xl: 'Blood glucose / mmol per dm³', yl: 'Glucose / mmol per min', join: 1 }) : U.table(box, [['ADH', '%'], ['Urine flow', 'cm³/min'], ['Concentration', 'mOsm/kg']], { x: 0, y: [1], x0: 0, x1: 100, xl: 'ADH in the blood / %', yl: 'Urine flow / cm³ per min', join: 1 }); }
    go(0);
  },
  exp: ['Explain how the nephron works', 'Explain how the nephron cleans the blood, and what your results show about ADH and glucose.', ['High pressure in the glomerulus forces water and small molecules into Bowman’s capsule. Blood cells and proteins are too large to pass.', 'In the proximal convoluted tubule all the glucose and most of the water and salts are reabsorbed. Glucose is taken back by active transport, using carrier proteins.', 'The loop of Henle makes the medulla salty. This lets water leave the collecting duct by osmosis.', 'ADH makes the collecting duct more permeable to water. With more ADH, more water is reabsorbed, so there is less urine and it is more concentrated.', 'There is a limited number of glucose carriers. Above the renal threshold they are all in use, so the extra glucose stays in the filtrate and appears in the urine. This is a sign of diabetes.', 'Urea is a waste product. About half of it stays in the filtrate and leaves in the urine.']],
  chTitle: 'Challenge: the kidney at work', chText: 'Use the model and your results.',
  challenge: function (b, E, U) { U.quiz(b, [
    ['Why is there normally no protein in the filtrate?', ['Protein is reabsorbed in the loop of Henle', 'Protein molecules are too large to pass through the filter', 'Protein is broken down in the glomerulus'], 1, 'Only small molecules pass through the capillary wall and its basement membrane.', 'watch the dark red particles.'],
    ['With no ADH, about how much urine is made each minute in your results?', ['0.5 cm³', '2.5 cm³', '12 cm³'], 2, 'Without ADH the collecting duct lets very little water out, so a large volume of dilute urine is made.', 'look at your table for ADH 0%.'],
    ['On a hot day you sweat a lot and drink nothing. What happens?', ['More ADH is released, and the urine is less in volume and more concentrated', 'Less ADH is released, and more urine is made', 'ADH does not change'], 0, 'The brain detects that the blood is too concentrated and the pituitary gland releases more ADH.', 'which way must the body move water to save it?'],
    ['In your results, above about what blood glucose does glucose first appear in the urine?', ['5 mmol/dm³', '10 mmol/dm³', '20 mmol/dm³'], 1, 'Above the renal threshold the carriers cannot reabsorb all the glucose.', 'find where the "in the urine" line leaves zero.'],
    ['The cells of the proximal convoluted tubule have many mitochondria. Why?', ['To make urea', 'To supply ATP for active transport', 'To filter the blood'], 1, 'Reabsorbing glucose and salts against a concentration gradient needs energy.', 'which kind of transport needs energy?']]); },
  can: ['I can describe ultrafiltration and selective reabsorption.', 'I can explain how ADH controls the volume and concentration of urine.', 'I can explain why glucose appears in the urine above a threshold.']
});
})();
