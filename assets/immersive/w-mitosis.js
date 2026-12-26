/* EduZella Immersive: mitosis in an animal or a plant cell, and a count of the stages in a root tip. A model cell with 4 chromosomes (2n = 4).
   Shapes and timings are simplified. The root-tip counts are drawn at random from typical values for onion. Author: EduZella. */
(function () {
var T = THREE, O = {}, t = 0, play = false, plant = false, dist = 1, field = null, cv = null;
var STG = ['Interphase', 'Prophase', 'Metaphase', 'Anaphase', 'Telophase', 'Cytokinesis'];
var CH = [{ L: 1.5, c: 0xe8483f, z: -1.9 }, { L: 1.5, c: 0x4a86f0, z: -0.65 }, { L: 0.95, c: 0xf2806c, z: 0.65 }, { L: 0.95, c: 0x7aa8ff, z: 1.9 }];
function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
function stage() { return Math.min(5, Math.floor(t)); }
function draw() {
  if (!O.cell) return; var cond = sm(t - 1), dec = sm((t - 4.2) / 1), a = sm((t - 2) / 0.6), e = sm(t - 3), fade = 1 - sm((t - 4.7) / 0.6), D = 0.75 * sm(t - 3) + 2.15 * sm((t - 4.3) / 1.5), R = 4 - 0.75 * sm((t - 4.3) / 1.5), k;
  O.cell.forEach(function (m, i) { m.visible = !plant; m.position.x = (i ? 1 : -1) * D; m.scale.setScalar(R / 4); }); O.wall.visible = plant; O.plate.visible = plant && t > 4.6; var pr = 2.75 * sm((t - 4.6) / 1.2); O.plate.scale.set(pr, 1, pr);
  O.env.material.opacity = 0.3 * (1 - sm((t - 1.6) / 0.4)); O.env.visible = t < 2; O.nuc.material.opacity = 1 - sm((t - 1.2) / 0.5); O.nuc.visible = t < 1.7; O.thr.forEach(function (m) { m.material.opacity = 0.95 * (1 - sm((t - 1) / 0.7)); m.visible = t < 1.7; });
  O.dn.forEach(function (g) { g.visible = t > 4.4; }); O.dm[0].opacity = 0.3 * sm((t - 4.4) / 0.6); O.dm[1].opacity = 0.9 * sm((t - 4.9) / 0.7); O.dm[2].opacity = sm((t - 5) / 0.6);
  var cs = sm(t - 1); O.cen.forEach(function (c, i) { var s = i ? 1 : -1; c.visible = !plant; c.position.set(s * (0.28 + (3.3 - 0.28) * cs), 2.25 * (1 - cs), 0); });
  var sp = O.sp.geometry.attributes.position, n = 0, px = 3.3; function seg(x1, y1, z1, x2, y2, z2) { sp.setXYZ(n++, x1, y1, z1); sp.setXYZ(n++, x2, y2, z2); }
  CH.forEach(function (c, j) { var h = c.h, cx = h[0] * (1 - a), cy = h[1] * (1 - a), cz = h[2] + (c.z - h[2]) * a; [-1, 1].forEach(function (s, q) { var g = c.g[q], x = cx + s * (0.13 + 2.87 * e), w = (0.32 + 0.68 * cond) * (1 - 0.62 * dec), l = (1.55 - 0.55 * cond) * (1 - 0.3 * dec);
      g.visible = t > 1.02 && t < 5.4; g.position.set(x, cy, cz); g.rotation.set(h[3] * (1 - a), h[4] * (1 - a), s * (0.3 + 0.5 * Math.sin(Math.PI * e)) * (1 - 0.4 * dec)); g.scale.set(w, l, w); g.children[0].material.opacity = fade; seg(s * px, 0, 0, x, cy, cz); }); });
  for (k = 0; k < 10; k++) { var an = k / 10 * 6.283, y = Math.cos(an) * 1.9, z = Math.sin(an) * 2.6; seg(-px, 0, 0, 0, y, z); seg(px, 0, 0, 0, y, z); } sp.needsUpdate = true; O.sp.material.opacity = 0.75 * sm((t - 1.7) / 0.3) * (1 - sm((t - 4.2) / 0.5)); O.sp.visible = t > 1.7 && t < 4.7;
}
function setT(v) { t = Math.max(0, Math.min(6, v)); draw(); }
var spots = [
  ['Interphase', [0, 2.05, 0], 0.5, 'The cell grows, makes proteins and copies its DNA. The chromosomes are long thin threads, so they cannot be seen one by one. A cell spends most of its life in interphase.'],
  ['Prophase', [-1.1, 0.9, 0.9], 1.7, 'The chromosomes coil up and become short and thick. Each one is now two sister chromatids. The nucleolus disappears, the spindle starts to form and the nuclear envelope breaks down.'],
  ['Metaphase', [0, 1.3, 0], 2.7, 'The chromosomes line up across the equator, the middle of the cell. Spindle fibres from both poles are attached to each centromere.'],
  ['Sister chromatids', [0, 0, 2.2], 2.7, 'The two halves of a chromosome are sister chromatids. They are identical copies, made when the DNA was copied in interphase, and they are joined at the centromere.'],
  ['Spindle', [1.9, 0.5, 0], 2.7, 'The spindle is made of protein fibres called microtubules. In an animal cell they grow from the two centrosomes at the poles. Plant cells have no centrioles, but they still form a spindle.'],
  ['Anaphase', [2, 1.1, 0], 3.6, 'The centromeres divide. The spindle fibres shorten and pull the sister chromatids to opposite poles. Each chromatid is now a chromosome.'],
  ['Telophase', [3, 1.7, 0], 4.75, 'The chromosomes reach the poles and uncoil. A nuclear envelope forms round each group, and the nucleoli come back. There are now two nuclei with the same chromosomes.'],
  ['Cytokinesis', [0, -2.9, 0], 5.7, 'The cytoplasm divides. In an animal cell a ring of protein fibres pulls the membrane inwards until the cell pinches in two. In a plant cell, vesicles build a cell plate across the middle, which becomes the new cell wall.']
].map(function (s) { return { n: s[0], p: s[1], t0: s[2], t: s[3], cam: [s[1][0] * 0.6 + 2.5, s[1][1] * 0.5 + 2.2, 11.5], look: [s[1][0] * 0.5, s[1][1] * 0.4, 0] }; });
/* the root tip: share of cells that are dividing, by distance behind the root cap; and how the dividing cells are spread over the stages */
var MI = [[0.5, 0.09], [1, 0.13], [1.5, 0.1], [2, 0.06], [2.5, 0.03], [3, 0.012], [3.5, 0.004], [4, 0]], SH = [0.55, 0.15, 0.1, 0.2];
function mi(d) { for (var i = 1; i < MI.length; i++) if (d <= MI[i][0]) { var a = MI[i - 1], b = MI[i]; return a[1] + (b[1] - a[1]) * (d - a[0]) / (b[0] - a[0]); } return 0; }
function sample() { var m = mi(dist), c = []; for (var i = 0; i < 200; i++) { var s = 0; if (Math.random() < m) { var q = Math.random(), k = 0; while (k < 3 && q > SH[k]) { q -= SH[k]; k++; } s = k + 1; } c.push([s, Math.random(), Math.random()]); } field = { d: dist, c: c }; paintField(); }
function paintField() {
  if (!cv || !cv.isConnected || !field) return; var x = cv.getContext('2d'), W = cv.width, H = cv.height, cw = W / 20, ch = H / 10; x.fillStyle = '#f6e9ee'; x.fillRect(0, 0, W, H);
  field.c.forEach(function (c, i) { var X = (i % 20) * cw, Y = Math.floor(i / 20) * ch, mx = X + cw / 2, my = Y + ch / 2, s = c[0]; x.strokeStyle = '#b98aa0'; x.lineWidth = 1.5; x.strokeRect(X + 1, Y + 1, cw - 2, ch - 2); x.fillStyle = '#8e1f4c'; x.strokeStyle = '#8e1f4c';
    if (s === 0) { x.fillStyle = '#c2668c'; x.beginPath(); x.arc(mx + (c[1] - 0.5) * 6, my + (c[2] - 0.5) * 8, cw * 0.3, 0, 7); x.fill(); x.fillStyle = '#8e1f4c'; x.beginPath(); x.arc(mx + (c[1] - 0.5) * 6 + 3, my + (c[2] - 0.5) * 8 - 2, 2.5, 0, 7); x.fill(); }
    else if (s === 1) { x.lineWidth = 2.2; for (var k = 0; k < 9; k++) { var a = k * 2.4 + c[1] * 6, r = cw * 0.24 * ((k * 0.37 + c[2]) % 1); x.beginPath(); x.arc(mx + Math.cos(a) * r, my + Math.sin(a) * r, 3.6, a, a + 3.6); x.stroke(); } }
    else if (s === 2) { x.fillRect(X + cw * 0.18, my - 3, cw * 0.64, 6); for (k = 0; k < 4; k++) x.fillRect(X + cw * 0.22 + k * cw * 0.17, my - 6, 3, 12); }
    else if (s === 3) { [-1, 1].forEach(function (d) { x.lineWidth = 2.6; for (var k = 0; k < 4; k++) { var px = X + cw * 0.24 + k * cw * 0.17; x.beginPath(); x.moveTo(px - 3, my + d * ch * 0.1); x.lineTo(px, my + d * ch * 0.22); x.lineTo(px + 3, my + d * ch * 0.1); x.stroke(); } }); }
    else { [-1, 1].forEach(function (d) { x.beginPath(); x.ellipse(mx, my + d * ch * 0.29, cw * 0.27, ch * 0.1, 0, 0, 7); x.fill(); }); x.lineWidth = 1.2; x.beginPath(); x.moveTo(X + 3, my); x.lineTo(X + cw - 3, my); x.stroke(); } });
}
VFE.world('mitosis', {
  title: 'Mitosis', alt: 'A dividing cell in 3D with four coloured chromosomes, a spindle of fibres and two poles.', vr: { s: 4, p: [0, -5.4, 9] },
  q: 'How does one cell make two cells with exactly the same DNA?', intro: 'You began as one cell. Your body now has about 30 million million cells, and nearly all of them carry the same DNA. You are inside a model cell with four chromosomes, a red and a blue one of each size, from the two parents. Your job is to follow the chromosomes through one division and find out how each new cell gets a full set.', hint: 'Count the chromatids before the division, and the chromosomes in each new cell after it.',
  how: 'Play the division or drag the time line. Tap a number to jump to that stage. Try the plant cell too.',
  hud: function () { var s = stage(); return [['Stage', STG[s]], ['Chromosomes', t < 3 ? '4' : t < 5.5 ? '8 in the cell' : '4 in each cell'], ['DNA (relative)', t < 0.5 ? '2' : t < 1 ? '2 → 4, copied' : t < 5.5 ? '4' : '2 in each cell']]; }, sound: function (C, n) { n('lowpass', 150, 0.7, 0.18, 0.3); },
  build: function (E) {
    var S = E.scene, U = E.UI, r = U.rng(17), i, j; O = {}; t = 0; play = false; plant = false; field = null; cv = null;
    S.background = E.canvas(16, 256, function (x, W, H) { var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0f2f4a'); g.addColorStop(0.6, '#0a1a33'); g.addColorStop(1, '#0c1028'); x.fillStyle = g; x.fillRect(0, 0, W, H); }); S.fog = new T.FogExp2(0x0a1a33, 0.014);
    E.env(0xa9d2f2, 0x3d6288, 0x16183a, [[6, 8, 6, 6, 6, 6], [-9, 3, 5, 3, 9, 4], [0, -9, 4, 6, 3, 2]]); S.add(new T.HemisphereLight(0xcfe6ff, 0x2a2450, 0.5)); E.sun(0xfff1dd, 1.1, [6, 10, 8], 9);
    function pm(o) { return new T.MeshPhysicalMaterial(Object.assign({ roughness: 0.34, clearcoat: 0.55, clearcoatRoughness: 0.3 }, o)); }
    var mem = pm({ color: 0x7fc4ee, transparent: true, opacity: 0.16, roughness: 0.12, side: T.DoubleSide, depthWrite: false }); O.cell = [0, 1].map(function () { return E.mesh(new T.SphereGeometry(4, 64, 44), mem, null, null, false); });
    O.wall = new T.Group(); S.add(O.wall); E.mesh(new T.BoxGeometry(9.6, 6.6, 5.6), pm({ color: 0x8fd36a, transparent: true, opacity: 0.13, side: T.DoubleSide, depthWrite: false }), null, O.wall, false); O.wall.add(new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(9.6, 6.6, 5.6)), new T.LineBasicMaterial({ color: 0xa8e08a }))); E.mesh(new T.BoxGeometry(9.2, 6.2, 5.2), mem, null, O.wall, false);
    O.plate = E.cyl(1, 1, 0.09, pm({ color: 0xc8ee9a, transparent: true, opacity: 0.8 }), [0, 0, 0], null, 48); O.plate.rotation.z = Math.PI / 2; O.plate.castShadow = false; var pg = new T.Group(); S.add(pg); pg.add(O.plate); O.plate.rotation.set(0, 0, 0); pg.rotation.z = Math.PI / 2; pg.scale.set(1.1, 1, 0.95);
    O.env = E.mesh(new T.SphereGeometry(1.95, 48, 32), pm({ color: 0x9a82e8, transparent: true, opacity: 0.3, side: T.DoubleSide, depthWrite: false }), null, null, false); O.nuc = E.mesh(new T.SphereGeometry(0.45, 24, 16), pm({ color: 0x5a3aa0, transparent: true }), [0.55, 0.3, 0.1], null, false);
    function threads(par, rad, m1, m2) { var out = []; for (var k = 0; k < 12; k++) { var P = [], p = new T.Vector3((r() - 0.5) * rad, (r() - 0.5) * rad, (r() - 0.5) * rad); for (var q = 0; q < 9; q++) { p.add(new T.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(rad * 0.75)); if (p.length() > rad * 0.86) p.setLength(rad * 0.8); P.push([p.x, p.y, p.z]); } out.push(E.tube(P, 0.03, k % 2 ? m1 : m2, par, 48)); out[k].castShadow = false; } return out; }
    O.thr = threads(null, 1.95, pm({ color: 0xe8483f, transparent: true }), pm({ color: 0x4a86f0, transparent: true }));
    O.dm = [pm({ color: 0x9a82e8, transparent: true, opacity: 0, side: T.DoubleSide, depthWrite: false }), pm({ color: 0xc86a9a, transparent: true, opacity: 0 }), pm({ color: 0x5a3aa0, transparent: true, opacity: 0 })];
    O.dn = [-1, 1].map(function (s) { var g = new T.Group(); g.position.x = s * 3; S.add(g); E.mesh(new T.SphereGeometry(1.4, 40, 28), O.dm[0], null, g, false); threads(g, 1.4, O.dm[1], O.dm[1]); E.mesh(new T.SphereGeometry(0.3, 20, 14), O.dm[2], [0.3, 0.2, 0], g, false); return g; });
    CH.forEach(function (c) { c.h = [(r() - 0.5) * 1.6, (r() - 0.5) * 1.5, (r() - 0.5) * 1.5, r() * 2.4, r() * 2.4]; c.g = [0, 1].map(function () { var g = new T.Group(); S.add(g); E.mesh(new T.CapsuleGeometry(0.15, c.L, 8, 18), pm({ color: c.c, transparent: true }), null, g); return g; }); });
    O.cen = [0, 1].map(function () { var g = new T.Group(); S.add(g); E.mesh(new T.SphereGeometry(0.16, 18, 12), pm({ color: 0xffd166, emissive: new T.Color(0x553a00) }), null, g, false); for (var k = 0; k < 10; k++) { var d = new T.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize().multiplyScalar(0.5); g.add(new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(), d]), new T.LineBasicMaterial({ color: 0xffe9a8, transparent: true, opacity: 0.7 }))); } return g; });
    var sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(new Float32Array(56 * 3), 3)); O.sp = new T.LineSegments(sg, new T.LineBasicMaterial({ color: 0x9df0b0, transparent: true, opacity: 0 })); O.sp.frustumCulled = false; S.add(O.sp);
    var sp = []; for (i = 0; i < 300; i++) { var R = 12 + r() * 14, a = r() * 6.283; sp.push(E.M(Math.cos(a) * R, (r() - 0.5) * 24, Math.sin(a) * R, 0, 0, 0, 0.03 + r() * 0.05)); } E.many(new T.SphereGeometry(1, 8, 6), new T.MeshBasicMaterial({ color: 0x7fc4ee, transparent: true, opacity: 0.4 }), sp);
    draw(); E.view([2.5, 3.2, 13.5], [0, 0, 0], 3, 26);
    E.upd.push(function (dt) { if (!play) return; t += (dt || 1 / 60) * 0.3; if (t >= 6) { t = 6; play = false; var b = document.getElementById('mtplay'); if (b) b.textContent = 'Play'; } draw(); });
  },
  spots: spots, onspot: function (s, E) { if (!s) return; play = false; var b = document.getElementById('mtplay'); if (b) b.textContent = 'Play'; setT(s.t0); },
  controls: function (b, E, U) {
    U.slider(b, 'Time line', 0, 6, t, 0.02, function (v) { return STG[Math.min(5, Math.floor(v))]; }, function (v) { play = false; q[0].textContent = 'Play'; setT(v); }).get = function () { return t; };
    var q = U.btns(b, [['Play', function (x) { play = !play; if (play && t >= 5.98) t = 0; x.textContent = play ? 'Pause' : 'Play'; }, 1], ['Next stage', function () { play = false; q[0].textContent = 'Play'; setT(Math.min(5.6, Math.floor(t) + 1.6)); }], ['Plant cell', function (x) { plant = !plant; x.textContent = plant ? 'Animal cell' : 'Plant cell'; draw(); }]]); q[0].id = 'mtplay'; q[0].textContent = play ? 'Pause' : 'Play'; q[2].textContent = plant ? 'Animal cell' : 'Plant cell';
    b.appendChild(U.el('p', 'mute', 'A model cell with 4 chromosomes; your body cells have 46. Red and blue show which parent each chromosome came from. Green lines are spindle fibres. Shapes and timings are simplified.'));
  },
  onstep: function (k, E) { if (k === 'test') { if (!field) sample(); } else cv = null; },
  testTitle: 'Count the stages in a root tip', testText: 'A root grows at its tip. Choose a distance behind the root cap and count 200 cells there. The mitotic index is the percentage of cells that are dividing. Count at five distances or more.', model: 'The cells are drawn at random from typical values for an onion root tip, so two counts at one distance differ a little, as on real slides. In the picture, a round nucleus is interphase, threads are prophase, a bar is metaphase, two rows of V shapes are anaphase and two dark groups with a line between them are telophase.',
  test: function (b, E, U) {
    var tab; U.slider(b, 'Distance behind the root cap', 0.5, 4, dist, 0.5, function (v) { return v.toFixed(1) + ' mm'; }, function (v) { dist = v; sample(); });
    cv = U.el('canvas'); cv.width = 800; cv.height = 520; cv.style.cssText = 'width:100%;border-radius:12px;display:block'; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'A field of 200 root cells. Most are in interphase and some are in a stage of mitosis.'); b.appendChild(cv); if (!field) sample(); else paintField();
    U.btns(b, [['Count these 200 cells', function () { var n = [0, 0, 0, 0, 0]; field.c.forEach(function (c) { n[c[0]]++; }); tab.add([field.d.toFixed(1)].concat(n, [((200 - n[0]) / 2).toFixed(1)])); sample(); }, 1], ['New field', function () { sample(); }]]);
    tab = U.table(b, [['Distance', 'mm'], ['Interphase', ''], ['Prophase', ''], ['Metaphase', ''], ['Anaphase', ''], ['Telophase', ''], ['Mitotic index', '%']], { x: 0, y: [6], x0: 0, x1: 4, xl: 'Distance behind the root cap / mm', yl: 'Mitotic index / %', join: 1 });
  },
  exp: ['Explain identical cells', 'Explain how mitosis gives two cells with the same DNA, and what your counts show.', ['In interphase the DNA is copied, so each chromosome becomes two identical sister chromatids.', 'In metaphase every chromosome is attached to both poles by spindle fibres.', 'In anaphase the sister chromatids are pulled apart, so each pole gets one copy of every chromosome.', 'Two nuclei form and the cytoplasm divides. The two cells are genetically identical to each other and to the parent cell.', 'Your counts show that most cells are in interphase, and that division happens mainly in a small region just behind the root cap, the meristem. Further back the cells grow longer and no longer divide.', 'A stage that takes longer is seen in more cells, so the share of cells in a stage shows how long it lasts.']],
  chTitle: 'Challenge: use mitosis', chText: 'Use the model cell and your counts.',
  challenge: function (b, E, U) { U.quiz(b, [
    ['In which stage do the chromosomes line up across the middle of the cell?', ['Prophase', 'Metaphase', 'Anaphase'], 1, 'In metaphase the chromosomes are at the equator, attached to both poles.', 'open point 3.'],
    ['The model cell starts with 4 chromosomes. How many chromosomes are at each pole at the end of anaphase?', ['2', '4', '8'], 1, 'Each of the 4 chromosomes splits into two chromatids, and each pole receives one of each: 4.', 'each pole gets one chromatid from every chromosome.'],
    ['Why do the two new cells have the same DNA?', ['The DNA is copied, and the two copies are pulled to opposite poles', 'The chromosomes are shared out at random', 'Each cell makes new DNA after dividing'], 0, 'Copying in interphase, then separation of sister chromatids in anaphase.', 'what are sister chromatids?'],
    ['In a count of 200 cells, 10 are in metaphase. The whole cell cycle takes 20 hours. About how long does metaphase last?', ['10 minutes', '1 hour', '2 hours'], 1, '10 ÷ 200 = 5% of the cells, and 5% of 20 hours is 1 hour.', 'time in a stage = share of cells in that stage × length of the cycle.'],
    ['A sample of a tumour has a much higher mitotic index than the normal tissue beside it. What does this show?', ['Its cells are larger', 'Its cells are dividing much more often', 'Its cells have stopped dividing'], 1, 'Cancer is uncontrolled cell division, so more cells are caught in mitosis.', 'what does the mitotic index measure?']]); },
  can: ['I can name the stages of mitosis in order and describe each one.', 'I can explain why the two new cells are genetically identical.', 'I can calculate a mitotic index and say what it shows.']
});
})();
