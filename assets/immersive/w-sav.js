/* EduZella Immersive: agar blocks in acid, for surface area to volume ratio. The acid moves in at the same speed in every block
   (0.5 mm per minute, a model value for illustration); surface areas, volumes and ratios are worked out from the sizes. Author: EduZella. */
(function () {
var T = THREE, O = {}, t = 0, run = false, cut = true, RATE = 0.05, side = 2, tt = 0, tgo = false;
var BL = [['1 cm cube', [1, 1, 1], -5.3], ['2 cm cube', [2, 2, 2], -3.2], ['3 cm cube', [3, 3, 3], -0.1], ['Thin slab', [4, 0.5, 4], 3.9]];
function sa(d) { return 2 * (d[0] * d[1] + d[1] * d[2] + d[0] * d[2]); }
function vol(d) { return d[0] * d[1] * d[2]; }
function pink(d, m) { var k = 2 * RATE * m, a = d[0] - k, b = d[1] - k, c = d[2] - k; return a > 0 && b > 0 && c > 0 ? a * b * c / vol(d) * 100 : 0; }
function clearT(d) { return Math.min(d[0], d[1], d[2]) / 2 / RATE; }
function setB(g, d, m) { var u = g.userData, k = 2 * RATE * m, z = cut ? 0.5 : 1, a = d[0] - k, b = d[1] - k, c = d[2] - k; u.o.scale.set(d[0], d[1], d[2] * z); u.o.position.set(0, d[1] / 2, cut ? -d[2] / 4 : 0); u.i.visible = a > 0.004 && b > 0.004 && c > 0.004; if (u.i.visible) { u.i.scale.set(a, b, c * z); u.i.position.set(0, d[1] / 2, cut ? -c / 4 + 0.004 : 0); } }
function draw() { if (!O.b) return; O.b.forEach(function (g, i) { setB(g, BL[i][1], t); }); setB(O.tc, [side, side, side], tt); }
var spots = [
  ['Dilute acid', [5.9, 3.2, 1.6], 'The tank holds dilute hydrochloric acid. Its particles move at random and spread into the agar. This is diffusion. It needs no energy from the block.'],
  ['Agar with indicator', [-5.3, 1.4, 0.1], 'Each block is agar jelly with a little alkali and phenolphthalein indicator, so it starts pink. Where acid arrives, the alkali is neutralised and the pink colour goes.'],
  ['1 cm cube', [-5.3, 0.7, 0.55], 'Surface area 6 cm². Volume 1 cm³. That is 6 cm² of surface for every cm³. The centre is only 5 mm from the surface, so in this model the acid reaches it in 10 minutes.'],
  ['2 cm cube', [-3.2, 1.2, 0.1], 'Surface area 24 cm². Volume 8 cm³. That is 3 cm² of surface for every cm³. The centre is 10 mm from the surface: 20 minutes.'],
  ['3 cm cube', [-0.1, 3.2, 0.1], 'Surface area 54 cm². Volume 27 cm³. That is only 2 cm² of surface for every cm³. The centre is 15 mm from the surface: 30 minutes.'],
  ['Colourless layer', [1.2, 1.5, 0.1], 'The acid has reached this part. The layer is equally thick in every block, because the acid moves in at the same speed everywhere.'],
  ['Pink core', [-0.1, 1.5, 0.1], 'The acid has not arrived here yet. The centre of a very large cell would wait too long for oxygen and food in the same way. This is one reason why cells are small.'],
  ['Thin slab', [3.9, 0.7, 0.1], 'The same volume as the 2 cm cube (8 cm³), but flat: 40 cm² of surface, which is 5 cm² for every cm³. No part is more than 2.5 mm from the surface. Flatworms, leaves and the air sacs of the lungs use this idea.']
].map(function (s) { return { n: s[0], p: s[1], t: s[2], cam: [s[1][0] * 0.6 + 0.4, s[1][1] + 2.4, 9.5], look: [s[1][0] * 0.8, 1.3, 0], off: function () { return O.tc && O.tc.visible; } }; });
function controls(b, U, E) {
  var s = U.slider(b, 'Time in the acid', 0, 30, t, 0.5, function (v) { return v.toFixed(1) + ' min'; }, function (v) { t = v; run = false; draw(); sh(); }); s.get = function () { return Math.round(t * 2) / 2; };
  var q = U.btns(b, [['Start the clock', function (x) { if (t >= 30) t = 0; run = !run; x.textContent = run ? 'Pause' : 'Start the clock'; }, 1], ['Back to the start', function () { t = 0; run = false; q[0].textContent = 'Start the clock'; draw(); sh(); }], ['Whole blocks', function (x) { cut = !cut; x.textContent = cut ? 'Whole blocks' : 'Cut the blocks in half'; draw(); }]]);
  var rd = U.reads(b, [['d', 'The acid has reached a depth of']].concat(BL.map(function (B, i) { return ['b' + i, B[0] + ': still pink']; })));
  function sh() { rd('d', (RATE * t * 10).toFixed(1) + ' mm'); BL.forEach(function (B, i) { var p = pink(B[1], t); rd('b' + i, p > 0 ? p.toFixed(0) + '%' : 'none, after ' + clearT(B[1]).toFixed(0) + ' min'); }); }
  O.sh = sh; sh();
  b.appendChild(U.el('p', 'mute', 'The blocks are cut in half so that you can see inside. One minute passes every half second. The speed of the acid, 0.5 mm per minute, is a model value.'));
}
VFE.world('sav', {
  title: 'Surface area and volume', alt: 'Three pink agar cubes and a thin slab in a tank of acid, in 3D. The pink colour goes from the outside inwards.', vr: { s: 4.5, p: [0, -5.6, 9.5] },
  q: 'Why does a small cube lose its colour before a large one?', intro: 'Every living cell must take in what it needs through its surface, and that supply must reach all of its volume. Agar cubes with a pink indicator show the problem. Put them in acid: the acid diffuses in from every face and turns the agar colourless. Your job is to find how size and shape decide how soon the centre is reached.', hint: 'The acid moves at the same speed in every block. How far is it from the surface to the centre of each one?',
  how: 'Start the clock and watch the pink cores shrink. Drag to look from above. Tap a number to study it.',
  hud: function () { return O.tc && O.tc.visible ? [['Cube', side + ' cm'], ['Surface : volume', (6 / side).toFixed(1) + ' : 1'], ['Clock', tt.toFixed(1) + ' min']] : [['Clock', t.toFixed(1) + ' min'], ['Acid depth', (RATE * t * 10).toFixed(1) + ' mm'], ['Speed', '0.5 mm/min']]; },
  sound: function (C, n) { n('lowpass', 240, 0.4, 0.1, 0.2); },
  build: function (E) {
    var S = E.scene; O = {}; t = 0; run = false; cut = true; side = 2; tt = 0; tgo = false;
    S.background = E.canvas(16, 256, function (x, W, H) { var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#15324f'); g.addColorStop(0.62, '#0b1c36'); g.addColorStop(1, '#0a1226'); x.fillStyle = g; x.fillRect(0, 0, W, H); }); S.fog = new T.Fog(0x0b1c36, 22, 60);
    E.env(0xbcd8f5, 0x52749e, 0x151d30, [[5, 8, 6, 8, 5, 7], [-8, 4, 5, 3, 7, 4], [0, 4, -8, 9, 3, 2]]); S.add(new T.HemisphereLight(0xdcecff, 0x232d44, 0.55)); E.sun(0xfff3e2, 1.2, [5, 11, 8], 10);
    var glass = function (o) { return new T.MeshPhysicalMaterial({ color: 0xd4ecff, transparent: true, opacity: o, roughness: 0.04, side: T.DoubleSide, depthWrite: false }); };
    E.rbox(17, 0.3, 8.6, 0.08, E.mat(0x202b40, { roughness: 0.5, metalness: 0.3 }), [0, -0.15, 0]); E.mesh(new T.BoxGeometry(17.02, 0.02, 0.02), new T.MeshBasicMaterial({ color: 0x4be3ff }), [0, -0.02, 4.3], null, false);
    E.rbox(13.6, 0.12, 6, 0.04, E.mat(0xf2f5fa, { roughness: 0.7 }), [0, 0.06, 0]);
    var tank = E.mesh(new T.BoxGeometry(13.4, 4.4, 5.8), glass(0.09), [0, 2.32, 0], null, false); tank.add(new T.LineSegments(new T.EdgesGeometry(tank.geometry), new T.LineBasicMaterial({ color: 0x9fc6e8, transparent: true, opacity: 0.6 })));
    E.mesh(new T.BoxGeometry(13.3, 3.7, 5.7), new T.MeshPhysicalMaterial({ color: 0x9fd4ff, transparent: true, opacity: 0.13, roughness: 0.05, depthWrite: false }), [0, 1.97, 0], null, false).renderOrder = 3;
    var out = new T.MeshPhysicalMaterial({ color: 0xf0d9a8, transparent: true, opacity: 0.5, roughness: 0.25, depthWrite: false }), pk = new T.MeshPhysicalMaterial({ color: 0xe82f8c, roughness: 0.35, clearcoat: 0.4 }), ln = new T.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 }), ug = new T.BoxGeometry(1, 1, 1);
    function mk(x) { var g = new T.Group(); g.position.set(x, 0.13, 0); S.add(g); var o = E.mesh(ug, out, null, g, false), i = E.mesh(ug, pk, null, g); o.renderOrder = 2; o.add(new T.LineSegments(new T.EdgesGeometry(ug), ln)); g.userData = { o: o, i: i }; return g; }
    function lab(txt, p, par) { var tx = E.canvas(320, 64, function (x, W, H) { x.font = '700 38px Inter,system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#eaf6ff'; x.fillText(txt, W / 2, H / 2); }), sp = new T.Sprite(new T.SpriteMaterial({ map: tx, transparent: true, depthWrite: false, depthTest: false })); sp.scale.set(3, 0.6, 1); sp.position.set(p[0], p[1], p[2]); sp.renderOrder = 9; (par || S).add(sp); return sp; }
    O.b = BL.map(function (B) { var g = mk(B[2]); lab(B[0], [0, Math.max(1.7, B[1][1] + 0.45), 0], g); return g; });
    O.tc = mk(0); O.tc.visible = false; O.tl = lab('Test cube', [0, 2.45, 0], O.tc);
    draw(); E.view([0.3, 5.3, 13.4], [0, 1.4, 0], 4, 32); E.ctl.maxPolarAngle = Math.PI / 2 - 0.04;
    E.upd.push(function (dt) {
      if (run) { t = Math.min(30, t + dt * 2); if (t >= 30) run = false; draw(); if (O.sh) O.sh(); }
      if (tgo) { var end = side / 2 / RATE; tt = Math.min(end, tt + dt * end / 1.6); if (tt >= end) tgo = false; draw(); }
    });
  },
  spots: spots,
  onstep: function (k, E) { var ts = k === 'test'; O.b.forEach(function (g) { g.visible = !ts; }); O.tc.visible = ts; if (ts) { run = false; E.fly([0.3, 3.6, 9.5], [0, 1.4, 0]); } else if (E.home) E.fly(E.home[0], E.home[1]); },
  controls: function (b, E, U) { controls(b, U, E); },
  testTitle: 'Time cubes of different sizes', testText: 'Choose the side of a cube, put it in the acid and time how long it takes to lose all its colour. Test at least five sizes, from 0.5 cm to 4 cm.', model: 'The times come from a model in which the acid moves in at 0.5 mm per minute, with a random error of about 3%. Real times depend on the acid, the agar and the temperature. Surface area, volume and the ratio are calculated from the side.',
  test: function (b, E, U) {
    var tab; function ch(v) { side = v; tt = 0; tgo = false; draw(); if (O.tl) { O.tl.position.y = side + 0.45; } }
    U.slider(b, 'Side of the cube', 0.5, 4, side, 0.5, function (v) { return v.toFixed(1) + ' cm'; }, ch); ch(side);
    U.btns(b, [['Put it in the acid and time it', function () { var d = [side, side, side], tm = clearT(d) * (0.97 + Math.random() * 0.06); tt = 0; tgo = true; tab.add([side.toFixed(1), sa(d).toFixed(1), vol(d).toFixed(2), (sa(d) / vol(d)).toFixed(1), tm.toFixed(1)]); }, 1]]);
    tab = U.table(b, [['Side', 'cm'], ['Surface area', 'cm²'], ['Volume', 'cm³'], ['Surface : volume', 'cm² per cm³'], ['Time to lose all colour', 'min']], { x: 3, y: [4], x0: 0, x1: 12, xl: 'Surface area for each cm³ of volume / cm²', yl: 'Time to lose all colour / min', join: 1 });
  },
  exp: ['Explain why size matters', 'Explain your results, and say why cells are small.', ['The acid diffuses in at the same speed in every block, so the time depends on the distance from the surface to the centre.', 'As a cube gets bigger its volume grows faster than its surface area. Doubling the side makes the surface area 4 times bigger and the volume 8 times bigger.', 'So a big cube has less surface for each cm³: 6 cm² in the 1 cm cube, 3 cm² in the 2 cm cube and 2 cm² in the 3 cm cube.', 'A higher surface area to volume ratio gave a shorter time. The thin slab was fastest, although it has the same volume as the 2 cm cube.', 'A cell exchanges oxygen, food and waste through its surface. If it grew too large, diffusion could not supply its centre fast enough.', 'Large organisms solve the problem with folded or flat exchange surfaces, such as villi and alveoli, and with a transport system.']],
  chTitle: 'Challenge: size, shape and exchange', chText: 'Use the blocks and your results.',
  challenge: function (b, E, U) { U.quiz(b, [
    ['What is the surface area to volume ratio of a cube with sides of 2 cm?', ['3 : 1', '2 : 1', '6 : 1'], 0, 'Surface area 6 × 2 × 2 = 24 cm². Volume 2 × 2 × 2 = 8 cm³. 24 ÷ 8 = 3.', 'work out 6 × side × side, then side × side × side.'],
    ['The side of a cube is doubled. What happens to its surface area and its volume?', ['Both become 2 times bigger', 'The surface area becomes 4 times bigger and the volume 8 times bigger', 'The surface area becomes 8 times bigger and the volume 4 times bigger'], 1, 'Area depends on side × side, and volume on side × side × side.', 'compare the 1 cm cube with the 2 cm cube.'],
    ['The thin slab and the 2 cm cube have the same volume. Which loses all its colour first, and why?', ['The cube, because it is more compact', 'The slab, because no part of it is far from the surface', 'Both together, because the volume is the same'], 1, 'The slab is only 5 mm thick, so the acid has to travel 2.5 mm at most.', 'start the clock and watch the two blocks.'],
    ['In your results, what happens to the time as the surface area for each cm³ rises?', ['The time falls', 'The time rises', 'The time stays the same'], 0, 'More surface for each cm³ means a shorter distance to the centre.', 'look at your graph.'],
    ['Why does an elephant need lungs and a blood system, when a single-celled organism does not?', ['Its cells are much larger', 'It needs less oxygen for each gram of body', 'It has too little surface for its volume, and its centre is too far from the surface for diffusion alone'], 2, 'A large body has a low surface area to volume ratio. Lungs add a huge surface, and blood carries the gases the long distance.', 'think about the 3 cm cube, then something far larger.']]); },
  can: ['I can calculate the surface area, the volume and their ratio for a cube.', 'I can explain why a small or flat block loses its colour sooner.', 'I can explain why cells are small and why large organisms need exchange surfaces.']
});
})();
