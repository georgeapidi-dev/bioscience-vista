/* EduZella Immersive: two-source interference in a ripple tank. The water surface is the sum of two circular waves that start in step;
   heights are exaggerated, reflections from the edges are left out, and a recorded amplitude has a random error of about 2%. 1 unit = 1 cm. Author: EduZella. */
(function () {
var T = THREE, O = {}, W = 14, lam = 2, sep = 4, px = 2, PZ = 5, SZ = -3, two = true, run = true, lines = false, tm = 0;
function rr(x, z) { return [Math.hypot(x + sep / 2, z - SZ), Math.hypot(x - sep / 2, z - SZ)]; }
function pd(x, z) { var r = rr(x, z); return Math.abs(r[0] - r[1]); }
function amp(x, z) { var r = rr(x, z), a = 1 / Math.sqrt(1 + r[0]), b = 1 / Math.sqrt(1 + r[1]); if (!two) return 1; return Math.sqrt(a * a + b * b + 2 * a * b * Math.cos(2 * Math.PI * (r[0] - r[1]) / lam)) / ((a + b) / 2); }
function kind(x) { if (!two) return 'no interference: one source'; var d = pd(x, PZ) / lam, f = d - Math.floor(d); return f < 0.12 || f > 0.88 ? 'constructive: big waves' : Math.abs(f - 0.5) < 0.12 ? 'destructive: almost calm' : 'in between'; }
function nodeX(z) { var lo = 0, hi = 6.8, t = lam / 2; if (pd(hi, z) < t) return null; for (var i = 0; i < 40; i++) { var m = (lo + hi) / 2; if (pd(m, z) < t) lo = m; else hi = m; } return (lo + hi) / 2; }
var spots = [
  ['Dipper S₁', 'A small ball that moves up and down on the water and sends out circular waves. Both dippers hang from the same bar.'],
  ['Dipper S₂', 'The second dipper moves exactly in step with the first, so the two sets of waves have the same frequency and a constant phase difference. Such sources are called coherent.'],
  ['Circular waves', 'Each crest spreads out as a circle. The distance from one crest to the next is the wavelength, λ. The waves get lower as they spread, because the same energy is shared over a longer crest.'],
  ['A line of calm water', 'Along this line a crest from one dipper always meets a trough from the other, so they cancel: destructive interference. The path difference is half a wavelength (or 1½, 2½ …).'],
  ['The centre line', 'Every point on this line is the same distance from both dippers, so the path difference is zero. Crest meets crest and trough meets trough: constructive interference, and the waves are about twice as high.'],
  ['Cork at P', 'The cork shows how much the water moves at P. Slide it across the tank: it bobs up and down a lot on a line of big waves, and hardly moves on a line of calm water.'],
  ['Vibrating bar', 'A motor shakes the bar at a steady frequency. A higher frequency gives a shorter wavelength, because the wave speed in water of this depth stays the same: speed = frequency × wavelength.'],
  ['Sloping edge', 'A real ripple tank has sloping, padded edges that absorb the waves. Without them, reflections would spoil the pattern. This model leaves reflections out.']
].map(function (s, i) { return { n: s[0], t: s[1], p: [[-2, 0.9, SZ], [2, 0.9, SZ], [-4.6, 0.45, -5], [3, 0.45, 1], [0, 0.45, 1.5], [2, 0.75, PZ], [0, 1.75, SZ - 0.3], [6.7, 0.5, 3]][i], cam: [0, 9, 13], look: [0, 0, 0.5] }; });
function place() { var nx = nodeX(1); [[-sep / 2, 0.9, SZ], [sep / 2, 0.9, SZ], null, [nx == null ? 3 : nx, 0.45, 1], null, [px, 0.75, PZ]].forEach(function (p, i) { if (p) { spots[i].p[0] = p[0]; spots[i].p[1] = p[1]; spots[i].p[2] = p[2]; } }); spots.forEach(function (s) { s.cam = [s.p[0] * 0.6, 7.5, s.p[2] + 9.5]; s.look = [s.p[0] * 0.8, 0, s.p[2] * 0.7]; }); }
function redraw() {
  place(); if (!O.d1) { if (O.sh) O.sh(); return; }
  O.d1.position.x = -sep / 2; O.d2.position.x = sep / 2; O.d2.visible = two; O.ln.visible = lines && two;
  while (O.ln.children.length) { var c = O.ln.children[0]; O.ln.remove(c); c.geometry.dispose(); }
  if (lines && two) for (var n = 0; n < 12; n++) [0, 0.5].forEach(function (h) { var d = (n + h) * lam, a = d / 2, cc = sep / 2; if (a >= cc || (n === 0 && h === 0)) { if (n === 0 && h === 0) add([[0, 0.34, SZ], [0, 0.34, 7]], 0xfff07a); return; } var b = Math.sqrt(cc * cc - a * a); [-1, 1].forEach(function (sg) { var P = []; for (var t = 0; t <= 3.2; t += 0.08) { var x = sg * a * Math.cosh(t), z = SZ + b * Math.sinh(t); if (Math.abs(x) > 7 || z > 7) break; P.push([x, 0.34, z]); } if (P.length > 1) add(P, h ? 0x1b2a55 : 0xfff07a); }); });
  function add(P, col) { O.ln.add(new T.Line(new T.BufferGeometry().setFromPoints(P.map(function (q) { return new T.Vector3(q[0], q[1], q[2]); })), col === 0x1b2a55 ? O.lm2 : O.lm1)); }
  if (O.sh) O.sh();
}
function controls(b, U) {
  U.slider(b, 'Wavelength, λ', 1, 3, lam, 0.25, function (v) { return v.toFixed(2) + ' cm'; }, function (v) { lam = v; redraw(); });
  U.slider(b, 'Distance between the dippers', 1, 8, sep, 0.5, function (v) { return v.toFixed(1) + ' cm'; }, function (v) { sep = v; redraw(); });
  var s = U.slider(b, 'Move the cork, P', -6, 6, px, 0.25, function (v) { return v.toFixed(2) + ' cm'; }, function (v) { px = v; redraw(); }); s.get = function () { return px; };
  var q = U.btns(b, [['Second dipper: on', function () { two = !two; lb(); redraw(); }], ['Freeze the waves', function () { run = !run; lb(); }], ['Show the lines', function () { lines = !lines; lb(); redraw(); }]]);
  function lb() { q[0].textContent = two ? 'Second dipper: on' : 'Second dipper: off'; q[1].textContent = run ? 'Freeze the waves' : 'Let the waves move'; q[2].textContent = lines ? 'Hide the lines' : 'Show the lines'; } lb();
  var rd = U.reads(b, [['d', 'Path difference at P: S₁P − S₂P'], ['a', 'Amplitude at P'], ['k', 'At P']]);
  O.sh = function () { var d = pd(px, PZ); rd('d', two ? d.toFixed(2) + ' cm = ' + (d / lam).toFixed(2) + ' λ' : 'one source only'); rd('a', amp(px, PZ).toFixed(2) + ' × one dipper alone'); rd('k', kind(px)); }; O.sh();
}
VFE.world('waves', {
  title: 'Ripple tank: interference', alt: 'A ripple tank in 3D with two dippers. Their circular waves overlap and make lines of big waves and lines of calm water.', vr: { s: 5, p: [0, -6, 11] },
  q: 'How can two waves add up to nothing?', intro: 'Drop two stones into a pond and their ripples pass through each other. Where they overlap, something odd happens: in some places the water moves twice as much, and in others it hardly moves at all. The same thing happens with sound, light and radio waves. Your job is to find where the calm lines are and what decides their position.', hint: 'Compare the distance from each dipper to the point. What happens if one wave has travelled half a wavelength further than the other?',
  how: 'Change the wavelength and the gap between the dippers. Slide the cork across the tank. Drag to look from above. Tap a number to study it.',
  hud: function () { return [['Wavelength', lam.toFixed(2) + ' cm'], ['Path difference', two ? (pd(px, PZ) / lam).toFixed(2) + ' λ' : 'one source'], ['Amplitude at P', amp(px, PZ).toFixed(2) + ' ×']]; },
  sound: function (C, n) { n('lowpass', 320, 0.4, 0.1, 0.2); n('bandpass', 1200, 0.03, 0.4, 0.02); },
  build: function (E) {
    var S = E.scene, SEG = E.low ? 64 : 100; O = {}; lam = 2; sep = 4; px = 2; two = true; run = true; lines = false;
    S.background = E.canvas(16, 256, function (x, w, H) { var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#15324f'); g.addColorStop(0.62, '#0b1c36'); g.addColorStop(1, '#0a1226'); x.fillStyle = g; x.fillRect(0, 0, w, H); }); S.fog = new T.Fog(0x0b1c36, 28, 70);
    E.env(0xbcd8f5, 0x52749e, 0x151d30, [[5, 8, 6, 8, 5, 7], [-8, 4, 5, 3, 7, 4], [0, 4, -8, 9, 3, 2]]); S.add(new T.HemisphereLight(0xdcecff, 0x232d44, 0.6)); E.sun(0xfff3e2, 1.1, [4, 14, 6], 12);
    var dark = E.mat(0x18243c, { metalness: 0.6, roughness: 0.32 }), steel = E.mat(0xcdd6e0, { metalness: 0.95, roughness: 0.22 }), fr = E.mat(0x2a3650, { metalness: 0.5, roughness: 0.4 });
    E.rbox(22, 0.3, 20, 0.08, E.mat(0x202b40, { roughness: 0.5, metalness: 0.3 }), [0, -3.15, 1]); [[-7.3, -7.3], [7.3, -7.3], [-7.3, 7.3], [7.3, 7.3]].forEach(function (q) { E.cyl(0.16, 0.16, 3, steel, [q[0], -1.5, q[1]], null, 12); });
    [[0, -7.3, 15, 0.5], [0, 7.3, 15, 0.5], [-7.3, 0, 0.5, 15], [7.3, 0, 0.5, 15]].forEach(function (q) { E.rbox(q[2], 0.9, q[3], 0.08, fr, [q[0], 0.05, q[1]]); }); E.box(14.4, 0.1, 14.4, E.mat(0xdfe9f5, { roughness: 0.3 }), [0, -0.35, 0]);
    var geo = new T.PlaneGeometry(W, W, SEG, SEG); geo.rotateX(-Math.PI / 2); var pos = geo.attributes.position, col = new Float32Array(pos.count * 3); geo.setAttribute('color', new T.BufferAttribute(col, 3));
    E.mesh(geo, new T.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.22, clearcoat: 0.5, clearcoatRoughness: 0.2, envMapIntensity: 0.45, side: T.DoubleSide }), null, null, false);
    // bar, motor and dippers
    E.rbox(9.4, 0.22, 0.3, 0.05, dark, [0, 1.55, SZ]); E.rbox(1.2, 0.8, 0.9, 0.06, E.mat(0x2f6fe8, { roughness: 0.4, metalness: 0.3 }), [0, 1.95, SZ - 0.5]); [-4.6, 4.6].forEach(function (x) { E.cyl(0.06, 0.06, 2.9, steel, [x, 0.9, SZ - 4.2], null, 10).rotation.x = 0; E.tube([[x, 2.3, SZ - 4.2], [x, 2.2, SZ - 2], [x, 1.6, SZ]], 0.05, steel, null, 12); });
    function dip() { var g = new T.Group(); g.position.set(0, 0, SZ); S.add(g); E.cyl(0.04, 0.04, 1.25, steel, [0, 0.85, 0], g, 8); E.mesh(new T.SphereGeometry(0.2, 20, 14), E.mat(0xe5392f, { roughness: 0.3 }), [0, 0.2, 0], g); return g; } O.d1 = dip(); O.d2 = dip();
    O.cork = E.mesh(new T.SphereGeometry(0.26, 24, 16), new T.MeshPhysicalMaterial({ color: 0xffb02e, roughness: 0.5, clearcoat: 0.3 }), [px, 0.3, PZ]); var rl = E.mesh(new T.PlaneGeometry(12.6, 0.05), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5 }), [0, 0.36, PZ], null, false); rl.rotation.x = -Math.PI / 2;
    O.ln = new T.Group(); S.add(O.ln); O.lm1 = new T.LineBasicMaterial({ color: 0x0c8a3c }); O.lm2 = new T.LineBasicMaterial({ color: 0xff5a5a });
    redraw(); E.view([0, 11.5, 15.5], [0, 0, 0.6], 5, 44); E.ctl.maxPolarAngle = Math.PI / 2 - 0.06;
    var fc = 0;
    E.upd.push(function (dt) {
      if (run) tm += Math.min(dt, 0.05); var k = 2 * Math.PI / lam, w = 5, h1 = sep / 2, n = pos.count;
      for (var i = 0; i < n; i++) { var x = pos.getX(i), z = pos.getZ(i), r1 = Math.hypot(x + h1, z - SZ), r2 = Math.hypot(x - h1, z - SZ), y = Math.cos(k * r1 - w * tm) / Math.sqrt(1 + r1) + (two ? Math.cos(k * r2 - w * tm) / Math.sqrt(1 + r2) : 0); pos.setY(i, y * 0.3); var c = Math.max(-1, Math.min(1, y * 1.1)), u = (c + 1) / 2; col[i * 3] = 0.02 + 0.1 * u + (c > 0 ? 0.5 * c * c : 0); col[i * 3 + 1] = 0.1 + 0.3 * u + (c > 0 ? 0.36 * c * c : 0); col[i * 3 + 2] = 0.28 + 0.42 * u + (c > 0 ? 0.16 * c : 0); }
      pos.needsUpdate = true; geo.attributes.color.needsUpdate = true; if (!E.low && (fc++ % 2 === 0)) geo.computeVertexNormals();
      var bob = Math.cos(w * tm); O.d1.position.y = 0.05 * bob; O.d2.position.y = 0.05 * bob; var r = rr(px, PZ); O.cork.position.set(px, 0.2 + 0.3 * (Math.cos(k * r[0] - w * tm) / Math.sqrt(1 + r[0]) + (two ? Math.cos(k * r[1] - w * tm) / Math.sqrt(1 + r[1]) : 0)) * 1.6, PZ);
    });
  },
  spots: spots,
  controls: function (b, E, U) { controls(b, U); b.appendChild(U.el('p', 'mute', 'Light blue and white: crests. Dark blue: troughs. With the lines shown, green marks the lines of big waves and red marks the lines of calm water. The cork moves along the white line, 8 cm from the dippers. Heights are exaggerated.')); },
  onstep: function (k, E) { if (k === 'test' && E.home) E.fly(E.home[0], E.home[1]); },
  testTitle: 'Map the pattern along a line', testText: 'Slide the cork across the tank and record the amplitude at P, or scan the whole line at once. Find the points of greatest and least amplitude and read their path differences. Then change the wavelength or the gap between the dippers and scan again.', model: 'The amplitude is worked out from the two waves in the model, with a random error of about 2%, and is given as a multiple of the amplitude from one dipper alone. A real tank also has reflections and friction.',
  test: function (b, E, U) {
    var tab; controls(b, U); function row(x) { var d = pd(x, PZ) / lam; return ['λ ' + lam.toFixed(2) + ' cm, gap ' + sep.toFixed(1) + ' cm' + (two ? '' : ', one dipper'), x.toFixed(2), two ? d.toFixed(2) : '–', (amp(x, PZ) * (0.98 + Math.random() * 0.04)).toFixed(2)]; }
    U.btns(b, [['Record this point', function () { tab.add(row(px)); }, 1], ['Scan the line, every 0.5 cm', function () { for (var x = -6; x <= 6.01; x += 0.5) tab.add(row(x)); }]]);
    tab = U.table(b, [['Waves', ''], ['Position of P', 'cm'], ['Path difference', 'λ'], ['Amplitude at P', '× one dipper']], { x: 1, y: [3], by: 0, join: 1, x0: -6, x1: 6, xl: 'Position of P / cm', yl: 'Amplitude at P' });
  },
  exp: ['Explain the pattern', 'Explain why there are lines of big waves and lines of calm water, and what changes their spacing.', ['When two waves meet, their displacements add. This is the principle of superposition.', 'The dippers move in step. Where the path difference is a whole number of wavelengths (0, λ, 2λ …), crest meets crest: constructive interference and a large amplitude.', 'Where the path difference is a whole number plus a half (½λ, 1½λ …), crest meets trough: destructive interference, and the water is almost calm.', 'The pattern stays in place because the sources are coherent: they keep a constant phase difference.', 'A longer wavelength, or dippers that are closer together, moves the lines further apart. A shorter wavelength, or dippers further apart, moves them closer together.']],
  chTitle: 'Challenge: predict the pattern', chText: 'Use the tank and your results.',
  challenge: function (b, E, U) { U.quiz(b, [
    ['At a point where the path difference is 1.5 wavelengths, what do you see?', ['Very big waves', 'Almost calm water', 'Waves of normal size'], 1, 'A crest from one dipper always arrives with a trough from the other, so they cancel.', 'slide the cork until the path difference reads 1.50 λ.'],
    ['A point is the same distance from both dippers. The interference there is…', ['constructive, because the path difference is zero', 'destructive, because the waves meet head on', 'absent'], 0, 'The waves arrive in step, so the amplitude is about twice that from one dipper.', 'put the cork at 0 cm.'],
    ['You make the wavelength longer. What happens to the lines of calm water?', ['They move closer together', 'They do not change', 'They move further apart'], 2, 'You must move further across the tank to change the path difference by one wavelength.', 'show the lines and move the wavelength slider.'],
    ['You move the two dippers further apart. The lines of calm water…', ['move closer together, and there are more of them', 'move further apart', 'do not change'], 0, 'The path difference now changes more quickly as you move across the tank.', 'show the lines and move the gap slider.'],
    ['Why are both dippers fixed to the same vibrating bar?', ['To make the waves bigger', 'So that the two sources are coherent, and the pattern stays in place', 'To make the waves travel faster'], 1, 'Sources with the same frequency and a constant phase difference give a steady pattern.', 'open point 2.']]); },
  can: ['I can explain constructive and destructive interference from the path difference.', 'I can predict how the pattern changes with wavelength and source spacing.', 'I can explain why the sources must be coherent.']
});
})();
