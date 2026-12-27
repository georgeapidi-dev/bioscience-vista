/* EduZella Immersive: refraction and lenses. Snell's law with refractive indices 1.33 (water), 1.50 (glass) and 2.42 (diamond), taken as the same for
   every colour. The lens is a thin converging lens: 1/f = 1/u + 1/v. On the bench, one unit of the scene is 10 cm. Author: EduZella. */
(function () {
var T = THREE, O = {}, st = 0, mt = 1, ang = 40, out = 0, F = 15, u = 30, RD = Math.PI / 180, CY = 2.6, AY = 2.2, Hh = 0.6;
var MT = [['Water', 1.33, 0x6fc4ff], ['Glass', 1.5, 0x9fe8d8], ['Diamond', 2.42, 0xd6d8ff]];
function n() { return MT[mt][1]; }
function ref() { var s = Math.sin(ang * RD) * (out ? n() : 1 / n()); return s > 1 ? null : Math.asin(s) / RD; }   // null: total internal reflection
function crit() { return Math.asin(1 / n()) / RD; }
function im() { return u === F ? Infinity : u * F / (u - F); }
function minus(x, d) { return (x < 0 ? '−' : '') + Math.abs(x).toFixed(d); }
function ray(m, a, b, on) { if (!m) return; m.visible = on !== false; if (on === false) return; var d = Math.hypot(b[0] - a[0], b[1] - a[1]); m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0.12); m.scale.set(1, Math.max(d, 0.001), 1); m.rotation.z = Math.atan2(b[1] - a[1], b[0] - a[0]) - Math.PI / 2; }
function pose() {
  if (!O.g0) return; O.g0.visible = !st; O.g1.visible = !!st;
  if (!st) {
    var i = ang * RD, r = ref(), k = 2.75, c = [0, CY], e = out ? 1 : -1; O.blk.material.color.set(MT[mt][2]);
    ray(O.r[0], [e * k * Math.cos(i), CY + k * Math.sin(i)], c); ray(O.r[1], c, r === null ? c : [-e * k * Math.cos(r * RD), CY - k * Math.sin(r * RD)], r !== null); ray(O.r[2], c, [e * k * Math.cos(i), CY - k * Math.sin(i)]); O.r[2].material.opacity = r === null ? 1 : 0.22;
  } else {
    var U1 = -u / 10, f = F / 10, v = im() / 10, x1 = 7, tip = [U1, AY + Hh], L = [0, AY + Hh], c0 = [0, AY], real = u > F, slope1 = -Hh / f, slope2 = Hh / U1, h = -Hh * v / (u / 10), ok = isFinite(v) && Math.abs(v) <= 7.2;
    O.obj.position.x = U1; O.fl.position.x = -f; O.fr.position.x = f; ray(O.q[0], tip, L); ray(O.q[1], L, [x1, AY + Hh + slope1 * x1]); ray(O.q[2], tip, c0); ray(O.q[3], c0, [x1, AY + slope2 * x1]);
    if (Math.abs(slope1 * x1) > 3) { var xs = 3 / Math.abs(slope1); ray(O.q[1], L, [xs, AY + Hh - 3]); } O.img.visible = ok; O.q[4].visible = O.q[5].visible = false;
    if (ok) { O.img.position.x = v; O.img.scale.y = h / Hh; O.img.children.forEach(function (o) { o.material.opacity = real ? 1 : 0.45; }); if (!real) { ray(O.q[4], [v, AY + h], L); ray(O.q[5], [v, AY + h], tip); } }
  }
}
function show() { if (O.s) O.s(); pose(); }
function press(ch, k) { [].forEach.call(ch, function (q, j) { q.setAttribute('aria-pressed', String(j === k)); }); }
function pRef(b, U) {
  press(U.btns(b, MT.map(function (m, i) { return [m[0], function () { mt = i; O.re(); }]; })), mt);
  press(U.btns(b, [['Light going in, from air', function () { out = 0; O.re(); }], ['Light coming out, to air', function () { out = 1; O.re(); }]]), out);
  U.slider(b, 'Angle of incidence, i', 0, 85, ang, 1, function (v) { return v + '°'; }, function (v) { ang = v; show(); });
  var rd = U.reads(b, [['r', 'Angle of refraction, r'], ['n', 'Refractive index, n'], ['c', 'Critical angle'], ['w', 'What the light does']]);
  O.s = function () { var r = ref(); rd('r', r === null ? 'no refracted ray' : r.toFixed(1) + '°'); rd('n', n().toFixed(2)); rd('c', crit().toFixed(1) + '°'); rd('w', !ang ? 'goes straight through: it arrives along the normal' : r === null ? 'total internal reflection: all of it stays inside' : out ? 'speeds up and bends away from the normal' : 'slows down and bends towards the normal'); }; O.s();
}
function pLens(b, U) {
  press(U.btns(b, [10, 15, 20].map(function (x) { return ['f = ' + x + ' cm', function () { F = x; O.re(); }]; })), F / 5 - 2);
  U.slider(b, 'Distance of the object from the lens, u', 5, 60, u, 1, function (v) { return v + ' cm'; }, function (v) { u = v; show(); });
  var rd = U.reads(b, [['v', 'Distance of the image, v'], ['m', 'Magnification'], ['k', 'Kind of image'], ['w', 'Used in']]);
  O.s = function () { var v = im(), real = u > F, m = Math.abs(v / u); if (!isFinite(v)) { rd('v', 'very far away'); rd('m', '–'); rd('k', 'no image: the rays leave parallel'); rd('w', 'a spotlight'); return; } rd('v', Math.abs(v).toFixed(1) + ' cm, ' + (real ? 'on the other side' : 'on the same side as the object')); rd('m', '× ' + m.toFixed(2)); rd('k', real ? 'real, upside down, ' + (m > 1.001 ? 'enlarged' : m < 0.999 ? 'smaller' : 'the same size') : 'virtual, upright, enlarged'); rd('w', !real ? 'a magnifying glass' : m > 1.001 ? 'a projector' : m < 0.999 ? 'a camera and the eye' : 'a copier'); }; O.s();
}
function look(E, k) { st = k; if (E && E.home) E.fly(k ? [0.4, 3.2, 14] : [0.5, 3.1, 7.6], k ? [0.3, 2.3, 0] : [0, 2.5, 0]); show(); }
VFE.world('light', {
  title: 'Light: refraction and lenses', alt: 'A ray of light bending as it enters a half-circle block in front of a protractor, and a lens on an optical bench, in 3D.', vr: { s: 3, p: [0, -1.4, 5.5] },
  q: 'A straw looks broken in a glass of water, and a drop of water makes small print look bigger. What is light doing?', intro: 'Light slows down when it enters water, glass or diamond, and that change of speed can make it change direction. This is refraction. It makes diamonds sparkle, carries phone calls along glass fibres, and lets you read this page, because there is a lens in each of your eyes. Here you will bend a ray, trap light inside a block, and use a lens to make images.', hint: 'One side of a wide beam reaches the glass before the other. What happens to the beam if that side slows down first?',
  how: 'Choose a material and turn the ray. Then move an object in front of a lens. Drag to look round. Tap a number to study it.',
  hud: function () { var r = ref(), v = im(); return st ? [['Object', u + ' cm'], ['Focal length', F + ' cm'], ['Image', isFinite(v) ? Math.abs(v).toFixed(1) + ' cm' : 'far away']] : [['Material', MT[mt][0]], ['i', ang + '°'], ['r', r === null ? 'reflected' : r.toFixed(1) + '°']]; },
  sound: function (C, nz) { nz('lowpass', 180, 0.2, 0.05, 0.1); },
  build: function (E) {
    var S = E.scene; O = {}; st = 0; mt = 1; ang = 40; out = 0; F = 15; u = 30;
    var A = function (p, g, m, x, r) { var o = new T.Mesh(g, m); if (x) o.position.set(x[0], x[1], x[2]); if (r) o.rotation.set(r[0], r[1], r[2]); p.add(o); return o; };
    S.background = E.canvas(16, 256, function (x, W, H) { var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#20183e'); g.addColorStop(0.62, '#120e28'); g.addColorStop(1, '#0a0818'); x.fillStyle = g; x.fillRect(0, 0, W, H); }); S.fog = new T.Fog(0x120e28, 18, 50);
    E.env(0xc9c3f0, 0x5d5790, 0x151226, [[5, 8, 6, 8, 5, 7], [-8, 4, 5, 3, 7, 4], [0, 4, -8, 9, 3, 2]]); S.add(new T.HemisphereLight(0xe6e0ff, 0x262040, 0.5)); E.sun(0xfff3e2, 0.8, [4, 10, 9], 10);
    var dark = E.mat(0x251e44, { metalness: 0.5, roughness: 0.4 }), steel = E.mat(0xb6b9d0, { metalness: 0.85, roughness: 0.3 });
    E.rbox(15.5, 0.3, 4, 0.08, E.mat(0x272046, { roughness: 0.5, metalness: 0.3 }), [0, -0.15, 0.2]);
    var beam = function (p, c, o) { var m = new T.Mesh(new T.CylinderGeometry(0.035, 0.035, 1, 10), new T.MeshBasicMaterial({ color: c, transparent: true, opacity: o === undefined ? 1 : o })); p.add(m); return m; };
    // 1. protractor, half-circle block and the ray
    var g0 = O.g0 = new T.Group(), g1 = O.g1 = new T.Group(); S.add(g0); S.add(g1);
    var pr = E.canvas(1024, 1024, function (x) { x.fillStyle = '#f4f2fb'; x.beginPath(); x.arc(512, 512, 510, 0, 7); x.fill(); x.strokeStyle = '#3b3560'; x.fillStyle = '#3b3560'; x.textAlign = 'center'; x.textBaseline = 'middle'; for (var d = 0; d < 360; d += 2) { var a = d * RD, q = d % 10 ? 488 : 470; x.lineWidth = d % 10 ? 2 : 4; x.beginPath(); x.moveTo(512 + 506 * Math.cos(a), 512 + 506 * Math.sin(a)); x.lineTo(512 + q * Math.cos(a), 512 + q * Math.sin(a)); x.stroke(); if (d % 10 === 0) { var m = d % 180; m = m > 90 ? 180 - m : m; x.font = '600 30px system-ui'; x.fillText(m, 512 + 440 * Math.cos(a), 512 + 440 * Math.sin(a)); } } x.lineWidth = 4; x.setLineDash([16, 12]); x.beginPath(); x.moveTo(110, 512); x.lineTo(914, 512); x.stroke(); });
    A(g0, new T.CircleGeometry(2.25, 72), new T.MeshStandardMaterial({ map: pr, roughness: 0.9 }), [0, CY, -0.12]); A(g0, new T.CylinderGeometry(2.32, 2.32, 0.1, 72), dark, [0, CY, -0.19], [Math.PI / 2, 0, 0]); A(g0, new T.BoxGeometry(0.5, 0.5, 0.5), dark, [0, 0.22, -0.2]); A(g0, new T.BoxGeometry(2.4, 0.1, 1.4), dark, [0, 0.05, 0]);
    O.blk = A(g0, new T.CylinderGeometry(1.45, 1.45, 0.4, 64, 1, false, 0, Math.PI), new T.MeshPhysicalMaterial({ color: 0x9fe8d8, transparent: true, opacity: 0.42, roughness: 0.05, side: T.DoubleSide, depthWrite: false }), [0, CY, 0.1], [Math.PI / 2, 0, 0]);
    O.r = [beam(g0, 0xff3b4e), beam(g0, 0xff3b4e), beam(g0, 0xff3b4e, 0.25)];
    // 2. optical bench, lens, arrow object and image
    A(g1, new T.BoxGeometry(14.4, 0.12, 0.3), steel, [0, 0.35, 0]); for (var i = -7; i <= 7; i++) { A(g1, new T.BoxGeometry(0.02, 0.1, 0.32), dark, [i, 0.42, 0]); if (i % 2 === 0) E.sign(String(Math.abs(i * 10)), 0.42, 0.24, '#f4f2fb', '#251e44', [i, 0.2, 0.17], g1); }
    var pt = [], R = 1.25, d = 0.26; for (i = -14; i <= 14; i++) { var y = i / 14 * R; pt.push(new T.Vector2(d * (1 - (y * y) / (R * R)) + 0.02, y)); }
    var sh = new T.Shape(); pt.forEach(function (p, k) { if (k) sh.lineTo(p.x, p.y); else sh.moveTo(p.x, p.y); }); pt.slice().reverse().forEach(function (p) { sh.lineTo(-p.x, p.y); });
    var prof = []; for (i = 0; i <= 14; i++) { var rr = R * Math.sin(i / 14 * Math.PI / 2); prof.push(new T.Vector2(rr, d * (1 - rr * rr / (R * R)) + 0.02)); } for (i = 14; i >= 0; i--) { rr = R * Math.sin(i / 14 * Math.PI / 2); prof.push(new T.Vector2(rr, -d * (1 - rr * rr / (R * R)) - 0.02)); }
    A(g1, new T.LatheGeometry(prof, 56), new T.MeshPhysicalMaterial({ color: 0xa9e6ff, transparent: true, opacity: 0.45, roughness: 0.04, side: T.DoubleSide, depthWrite: false }), [0, AY, 0], [0, 0, Math.PI / 2]); A(g1, new T.TorusGeometry(R, 0.05, 12, 56), steel, [0, AY, 0], [0, Math.PI / 2, 0]); A(g1, new T.CylinderGeometry(0.06, 0.06, 0.6, 14), steel, [0, 0.66, 0]);
    A(g1, new T.CylinderGeometry(0.012, 0.012, 14.4, 6), new T.MeshBasicMaterial({ color: 0x9a92c8 }), [0, AY, 0], [0, 0, Math.PI / 2]);
    var foc = function () { var q = new T.Group(); A(q, new T.SphereGeometry(0.09, 18, 14), new T.MeshBasicMaterial({ color: 0xffd34d })); E.sign('F', 0.26, 0.26, '#ffd34d', '#251e44', [0, -0.32, 0.05], q); q.position.set(0, AY, 0.1); g1.add(q); return q; }; O.fl = foc(); O.fr = foc();
    var arrow = function (c) { var q = new T.Group(), m = new T.MeshBasicMaterial({ color: c, transparent: true }); A(q, new T.CylinderGeometry(0.055, 0.055, Hh - 0.2, 14), m, [0, (Hh - 0.2) / 2, 0]); A(q, new T.ConeGeometry(0.14, 0.22, 20), m, [0, Hh - 0.11, 0]); q.position.set(0, AY, 0.08); g1.add(q); return q; }; O.obj = arrow(0x57e08a); O.img = arrow(0xff9b4a);
    O.q = [beam(g1, 0xff3b4e), beam(g1, 0xff3b4e), beam(g1, 0x4bb8ff), beam(g1, 0x4bb8ff), beam(g1, 0xff3b4e, 0.35), beam(g1, 0x4bb8ff, 0.35)];
    show(); E.view([0.5, 3.1, 7.6], [0, 2.5, 0], 3, 26); E.ctl.maxPolarAngle = Math.PI / 2 + 0.03;
  },
  spots: [
    { n: 'The normal', p: [-1.2, CY, 0.2], s: 0, t: 'The normal is the line at right angles to the surface, shown dashed. Angles are always measured from the normal, not from the surface. A ray that arrives along the normal does not bend.' },
    { n: 'Refraction', p: [0.1, CY + 0.35, 0.35], s: 0, t: 'Light travels more slowly in glass than in air. A ray that enters glass at an angle bends towards the normal. When it leaves the glass it speeds up and bends away from the normal. Its frequency does not change, but its wavelength does.' },
    { n: 'Refractive index', p: [0.95, CY + 0.95, 0.35], s: 0, t: 'The refractive index tells you how much a material slows light: n = speed in air ÷ speed in the material. It can be found from n = sin i ÷ sin r. In diamond, n is 2.42, so light travels at less than half its speed in air.' },
    { n: 'Total internal reflection', p: [1.3, CY - 0.75, 0.35], s: 0, t: 'When light inside the block meets the surface at more than the critical angle, none of it escapes: all of it is reflected. sin c = 1 ÷ n. Optical fibres carry internet signals and let doctors see inside the body in this way.' },
    { n: 'Focal length', p: [1.5, AY + 0.35, 0.2], s: 1, t: 'Rays parallel to the axis meet at the principal focus, F, after they pass through a converging lens. The distance from the centre of the lens to F is the focal length. A fatter lens bends light more, so its focal length is shorter.' },
    { n: 'Two rays to draw', p: [-1.4, AY + 0.95, 0.2], s: 1, t: 'To find an image, draw two rays from the top of the object. The red one goes in parallel to the axis and then through F. The blue one goes straight through the centre of the lens. The top of the image is where they meet.' },
    { n: 'Real images', p: [3, AY - 0.95, 0.2], s: 1, t: 'When the object is further away than F, the rays really meet, so the image can be caught on a screen. It is upside down. A camera and your eye form real images that are smaller than the object. A projector forms an enlarged one.' },
    { n: 'Virtual images', p: [-0.4, AY + 1.55, 0.2], s: 1, t: 'When the object is closer than F, the rays spread out after the lens and never meet. Your eye traces them back to an enlarged, upright image on the same side as the object. It is virtual: it cannot be caught on a screen. This is a magnifying glass.' }
  ].map(function (s) { s.cam = s.s ? [0.6, 3.0, 9.4] : [0.5, 3.1, 7]; s.look = s.s ? [0.3, 2.3, 0] : [0, 2.5, 0]; s.off = function () { return s.s !== st; }; return s; }),
  onspot: function (s) { if (s && s.s !== undefined && s.s !== st) { st = s.s; if (O.sync) O.sync(); show(); } },
  controls: function (b, E, U) { var ch = U.btns(b, [['Bend a ray', function () { sw(0); }], ['Use a lens', function () { sw(1); }]]), box = U.el('div'), k = st; box.style.cssText = 'display:grid;gap:14px'; b.appendChild(box); function sw(i, still) { k = i; press(ch, i); box.innerHTML = ''; O.s = null; if (still) st = i; else look(E, i); (i ? pLens : pRef)(box, U); show(); } O.re = function () { sw(k, 1); }; O.sync = function () { if (box.isConnected) sw(st, 1); }; sw(k, 1); },
  onstep: function (k, E) { if (k !== 'explore' && k !== 'test' && E.home) E.fly(st ? [0.4, 3.2, 14] : E.home[0], st ? [0.3, 2.3, 0] : E.home[1]); },
  testTitle: 'Two investigations', testText: 'First send light into a block at six or more angles and plot sin r against sin i for each material. Then measure how far from the lens the image forms for at least six positions of the object.', model: 'Refraction follows Snell’s law, with one refractive index for all colours. The lens is thin and perfect, so 1/f = 1/u + 1/v. Angles have a random error of about 0.3° and distances about 1%.',
  test: function (b, E, U) {
    var ch = U.btns(b, [['Find the refractive index', function () { go(0); }], ['Find the image', function () { go(1); }]]), box = U.el('div'), tab, note, m = 0; box.style.cssText = 'display:grid;gap:14px'; b.appendChild(box);
    function go(k, still) { m = k; press(ch, k); box.innerHTML = ''; O.s = null; if (!k) out = 0; if (still) st = k; else look(E, k); (k ? pLens : pRef)(box, U); note = U.el('p', 'mute', '');
      U.btns(box, k ? [['Record the image distance', function () { if (u <= F) { note.textContent = 'There is no real image to measure here. Move the object further away than the focal length.'; return; } note.textContent = ''; var v = im() * (1 + (Math.random() - 0.5) * 0.02); tab.add(['f = ' + F + ' cm', u, v.toFixed(1), (v / u).toFixed(2)]); }, 1]] : [['Record the angles', function () { if (out) { note.textContent = 'For this graph, choose light going in from air.'; return; } note.textContent = ''; var r = ref() + (ang ? (Math.random() - 0.5) * 0.6 : 0); tab.add([MT[mt][0], ang, r.toFixed(1), Math.sin(ang * RD).toFixed(3), Math.sin(r * RD).toFixed(3)]); }, 1]]); box.appendChild(note);
      tab = k ? U.table(box, [['Lens', ''], ['u', 'cm'], ['v', 'cm'], ['Magnification', '']], { x: 1, y: [2], by: 0, x0: 0, x1: 60, y0: 0, y1: 120, xl: 'Object distance u / cm', yl: 'Image distance v / cm' }) : U.table(box, [['Material', ''], ['i', '°'], ['r', '°'], ['sin i', ''], ['sin r', '']], { x: 3, y: [4], by: 0, line: 1, x0: 0, x1: 1, y0: 0, y1: 0.8, xl: 'sin i', yl: 'sin r' });
      if (!k) box.appendChild(U.el('p', 'mute', 'The gradient is sin r ÷ sin i. The refractive index is 1 ÷ gradient.')); show(); }
    O.sync = null; O.re = function () { go(m, 1); }; go(0);
  },
  exp: ['Explain refraction and lenses', 'Explain why light bends when it enters a new material, when it is trapped inside, and how a lens forms an image.', ['Light travels more slowly in water, glass and diamond than in air. If it arrives at an angle, its direction changes: towards the normal when it slows down and away from the normal when it speeds up.', 'sin i ÷ sin r is constant for a material. This is Snell’s law, and the constant is the refractive index: about 1.33 for water, 1.50 for glass and 2.42 for diamond.', 'Light inside the block that meets the surface at more than the critical angle is totally internally reflected. For glass, sin c = 1 ÷ 1.50, so c is about 42°.', 'A converging lens refracts parallel rays so that they meet at the principal focus.', 'An object further away than the focal length gives a real, inverted image. As the object moves closer to F, the image moves further away and gets larger. An object closer than F gives a virtual, upright, enlarged image.']],
  chTitle: 'Challenge: light', chText: 'Use the block, the lens and your graphs.',
  challenge: function (b, E, U) { U.quiz(b, [
    ['Light enters glass (n = 1.50) from air at 30°. What is the angle of refraction?', ['19°', '30°', '49°'], 0, 'sin r = sin 30° ÷ 1.50 = 0.333, so r = 19.5°. The ray bends towards the normal.', 'set glass and 30° and read r.'],
    ['Which change must happen for total internal reflection?', ['Light goes from air into glass', 'Light arrives along the normal', 'Light inside glass meets the surface at more than the critical angle'], 2, 'It happens only when light is in the slower material and the angle is larger than the critical angle.', 'choose light coming out and turn the ray.'],
    ['An object is 30 cm from a lens of focal length 15 cm. Describe the image.', ['Virtual and enlarged', 'Real, upside down and the same size', 'Real, upright and smaller'], 1, 'At twice the focal length, u = v = 30 cm, so the magnification is 1.', 'set f = 15 cm and u = 30 cm.'],
    ['How do you use a converging lens as a magnifying glass?', ['Hold it closer to the object than its focal length', 'Hold it exactly at the focal length', 'Hold it far from the object'], 0, 'The image is then virtual, upright and enlarged.', 'move the object closer than F.'],
    ['Why does a diamond sparkle more than glass cut to the same shape?', ['Diamond is harder', 'Its critical angle is smaller, so more light is totally internally reflected', 'Light travels faster in diamond'], 1, 'For diamond the critical angle is about 24°, so most of the light that enters is reflected inside before it leaves.', 'compare the critical angles.']]); },
  can: ['I can draw and measure angles of incidence and refraction from the normal.', 'I can find a refractive index from a graph.', 'I can explain total internal reflection and give a use.', 'I can find and describe the image formed by a converging lens.']
});
})();
