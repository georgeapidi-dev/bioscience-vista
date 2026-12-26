/* EduZella Immersive: volume and surface area of five solids (mathematics). Every value is calculated from the dimensions with π = 3.14159…
   and rounded. The nets are drawn to the same scale as the solids. 1 unit = 1 cm. Author: EduZella. */
(function () {
var T = THREE, O = {}, PI = Math.PI, kind = 0, dim = [3, 2, 4], net = true, k = 1, pair = 0, pours = 0, lvl = 0;
var K = [
  { n: 'Cuboid', d: ['Length', 'Width', 'Height'], f: function (a, b, c) { return { V: a * b * c, S: 2 * (a * b + a * c + b * c), fv: 'V = l × w × h', fs: 'A = 2(lw + lh + wh)', h: c, w: a }; } },
  { n: 'Cylinder', d: ['Radius', null, 'Height'], f: function (r, _, h) { return { V: PI * r * r * h, S: 2 * PI * r * r + 2 * PI * r * h, fv: 'V = πr²h', fs: 'A = 2πr² + 2πrh', h: h, w: 2 * r }; } },
  { n: 'Cone', d: ['Radius', null, 'Height'], f: function (r, _, h) { var l = Math.sqrt(r * r + h * h); return { V: PI * r * r * h / 3, S: PI * r * r + PI * r * l, fv: 'V = ⅓πr²h', fs: 'A = πr² + πrl, with slant height l = ' + l.toFixed(2) + ' cm', h: h, w: 2 * r, l: l }; } },
  { n: 'Sphere', d: ['Radius', null, null], f: function (r) { return { V: 4 / 3 * PI * r * r * r, S: 4 * PI * r * r, fv: 'V = ⁴⁄₃πr³', fs: 'A = 4πr²', h: 2 * r, w: 2 * r }; } },
  { n: 'Square-based pyramid', d: ['Side of the base', null, 'Height'], f: function (a, _, h) { var s = Math.sqrt(h * h + a * a / 4); return { V: a * a * h / 3, S: a * a + 2 * a * s, fv: 'V = ⅓a²h', fs: 'A = a² + 2as, with slant height s = ' + s.toFixed(2) + ' cm', h: h, w: a, l: s }; } }];
var BASE = [[2, 1, 2], [1, 0, 2], [1, 0, 2], [1, 0, 0], [2, 0, 2]], PAIR = [['Cone into a cylinder', 'cone', 'cylinder'], ['Pyramid into a cuboid', 'pyramid', 'cuboid'], ['Sphere into a cylinder', 'sphere', 'cylinder']];
function val() { return K[kind].f(dim[0], dim[1], dim[2]); }
function frac() { return pair === 2 ? 2 / 3 : 1 / 3; }
var TX = [['Cuboid', 'A cuboid has 6 rectangular faces, 12 edges and 8 vertices. Its volume is length × width × height. Its surface area is the total area of the 6 faces, which come in 3 equal pairs.'],
  ['Cylinder', 'A cylinder has two equal circles and one curved surface. Unrolled, the curved surface is a rectangle: its length is the circumference, 2πr, and its width is the height. Volume = area of the circle × height.'],
  ['Cone', 'A cone has a circular base and a curved surface that comes to a point. Its volume is one third of the cylinder with the same base and height. The curved surface area uses the slant height, l, not the height.'],
  ['Sphere', 'Every point on a sphere is the same distance, r, from the centre. It has no edges and no flat net. Its surface area is 4πr²: exactly four circles of the same radius.'],
  ['Pyramid', 'A square-based pyramid has a square base and four triangular faces. Its volume is one third of the cuboid with the same base and height. The area of each triangle uses the slant height, s.'],
  ['The net', 'A net is the surface of the solid opened out flat. Its area is the surface area of the solid. Count the faces and match each one to the solid.'],
  ['Floor grid', 'Each square on the floor is 1 cm by 1 cm. Length is measured in cm, area in cm² (squares) and volume in cm³ (cubes).'],
  ['Height', 'The height is measured straight up from the base, at right angles to it. For a cone or a pyramid this is not the same as the slant height along the sloping side.']];
var spots = TX.map(function (s, i) { return { n: s[0], t: s[1], p: [0, 1, 0], cam: [8, 7, 12], look: [0, 2, 0], sk: i < 5 ? i : null, off: function () { return (O.pm && O.pm.visible) || (i < 5 && kind !== i) || (i === 5 && (!net || kind === 3)) || (i === 7 && kind === 3); } }; });
function place() { var v = val(), nx = v.w / 2 + 1 + (O.nw || 3); [0, 1, 2, 3, 4].forEach(function (i) { spots[i].p[0] = -v.w / 2 * 0.6; spots[i].p[1] = v.h * 0.72; spots[i].p[2] = v.w / 2 * 0.55 + 0.2; }); spots[5].p[0] = nx; spots[5].p[1] = 0.3; spots[5].p[2] = 0; spots[6].p[0] = -4.5; spots[6].p[1] = 0.2; spots[6].p[2] = 4.5; spots[7].p[0] = 0; spots[7].p[1] = v.h + 0.35; spots[7].p[2] = 0; spots.forEach(function (s) { s.cam = [s.p[0] * 0.6 + 6, s.p[1] * 0.5 + 5.5, 11.5]; s.look = [s.p[0] * 0.7, Math.max(1, s.p[1] * 0.6), 0]; }); }
function solidGeo(i, a, b, c) { if (i === 0) return new T.BoxGeometry(a, c, b); if (i === 1) return new T.CylinderGeometry(a, a, c, 56); if (i === 2) return new T.ConeGeometry(a, c, 56); if (i === 3) return new T.SphereGeometry(a, 48, 32); var g = new T.ConeGeometry(a / Math.SQRT2, c, 4); g.rotateY(PI / 4); return g; }
function draw() {
  place(); if (O.sh) O.sh(); if (!O.g) return; var g = O.g, a = dim[0], b = dim[1], c = dim[2], v = val();
  while (g.children.length) { var ch = g.children[0]; g.remove(ch); if (ch.geometry) ch.geometry.dispose(); }
  var m = new T.Mesh(solidGeo(kind, a, b, c), O.sm); m.position.y = v.h / 2; m.castShadow = true; g.add(m); if (kind !== 3) { var ed = new T.LineSegments(new T.EdgesGeometry(m.geometry, 20), O.em); ed.position.y = v.h / 2; g.add(ed); }
  function line(P, mat) { var ln = new T.Line(new T.BufferGeometry().setFromPoints(P.map(function (q) { return new T.Vector3(q[0], q[1], q[2]); })), mat || O.dm); ln.computeLineDistances(); g.add(ln); }
  if (kind === 3) { line([[0, a, 0], [a, a, 0]]); O.lab('r', [a / 2, a + 0.3, 0], g, 0.5); }
  else if (kind) { line([[0, 0.02, 0], [0, v.h, 0]]); O.lab('h', [0.25, v.h / 2, 0], g, 0.5); if (kind === 4) { line([[-a / 2, 0.03, a / 2], [a / 2, 0.03, a / 2]], O.hm); O.lab('a', [0, 0.35, a / 2 + 0.1], g, 0.5); line([[0, v.h, 0], [0, 0.03, a / 2]], O.hm); O.lab('s', [0, v.h / 2, a / 4 + 0.35], g, 0.5); } else { line([[0, 0.03, 0], [a, 0.03, 0]]); O.lab('r', [a / 2, 0.35, 0], g, 0.5); if (kind === 2) { line([[0, v.h, 0], [a, 0.03, 0]], O.hm); O.lab('l', [a / 2 + 0.35, v.h / 2, 0], g, 0.5); } } }
  // the net, flat on the floor beside the solid
  O.nw = 0; if (!net || kind === 3) return; var S = [], sh, i;
  function rect(x, z, w, d) { var s = new T.Shape(); s.moveTo(x - w / 2, z - d / 2); s.lineTo(x + w / 2, z - d / 2); s.lineTo(x + w / 2, z + d / 2); s.lineTo(x - w / 2, z + d / 2); s.closePath(); S.push(s); }
  function circ(x, z, r) { var s = new T.Shape(); s.absarc(x, z, r, 0, 2 * PI, false); S.push(s); }
  function tri(P) { var s = new T.Shape(); s.moveTo(P[0][0], P[0][1]); s.lineTo(P[1][0], P[1][1]); s.lineTo(P[2][0], P[2][1]); s.closePath(); S.push(s); }
  if (kind === 0) { rect(0, 0, a, b); rect(0, b / 2 + c / 2, a, c); rect(0, -(b / 2 + c / 2), a, c); rect(-(a / 2 + c / 2), 0, c, b); rect(a / 2 + c / 2, 0, c, b); rect(0, -(b + c), a, b); O.nw = a / 2 + c; }
  else if (kind === 1) { rect(0, 0, 2 * PI * a, c); circ(0, c / 2 + a, a); circ(0, -(c / 2 + a), a); O.nw = PI * a; }
  else if (kind === 2) { var th = 2 * PI * a / v.l; sh = new T.Shape(); sh.moveTo(0, 0); sh.absarc(0, 0, v.l, -th / 2, th / 2, false); sh.closePath(); S.push(sh); circ(v.l + a, 0, a); O.nw = v.l / 2 + a; }
  else { rect(0, 0, a, a); var s2 = v.l; tri([[-a / 2, a / 2], [a / 2, a / 2], [0, a / 2 + s2]]); tri([[-a / 2, -a / 2], [a / 2, -a / 2], [0, -a / 2 - s2]]); tri([[a / 2, -a / 2], [a / 2, a / 2], [a / 2 + s2, 0]]); tri([[-a / 2, -a / 2], [-a / 2, a / 2], [-a / 2 - s2, 0]]); O.nw = a / 2 + s2; }
  var ox = v.w / 2 + 1 + O.nw - (kind === 2 ? v.l / 2 - a : 0), ng = new T.Group(); ng.position.set(kind === 2 ? v.w / 2 + 1 : ox, 0.02, 0); ng.rotation.x = -PI / 2; g.add(ng); if (kind === 2) O.nw = (v.l + 2 * a) / 2;
  S.forEach(function (s) { var gm = new T.ShapeGeometry(s, 40); ng.add(new T.Mesh(gm, O.nm)); ng.add(new T.LineSegments(new T.EdgesGeometry(gm, 30), O.em)); });
  place();
}
function pick(i) { kind = i; dim = [[3, 2, 4], [1.5, 0, 4], [1.5, 0, 4], [2, 0, 0], [3, 0, 4]][i].slice(); if (O.re) O.re(); draw(); }
function mode(m) { if (!O.g) return; var was = O.pm.visible; O.g.visible = m === 0; O.pm.visible = m === 1; if (m === 1) { pourDraw(); O.E.fly([1.2, 6.2, 14.5], [-0.6, 2.4, 0]); } else if (was && O.E.home) O.E.fly(O.E.home[0], O.E.home[1]); }
function pourDraw() { if (!O.pm) return; var g = O.pm, r = dim[0], h = pair === 2 ? 2 * r : dim[2], a = pair === 1 ? dim[0] : 0;
  while (g.children.length) { var ch = g.children[0]; g.remove(ch); if (ch.geometry) ch.geometry.dispose(); }
  function add(geo, mat, x, y) { var m = new T.Mesh(geo, mat); m.position.set(x, y, 0); g.add(m); if (mat !== O.wm) { var e = new T.LineSegments(new T.EdgesGeometry(geo, 20), O.em); e.position.copy(m.position); g.add(e); } return m; }
  var big = pair === 1 ? new T.BoxGeometry(a, h, a) : new T.CylinderGeometry(r, r, h, 56), sx = (pair === 1 ? a : 2 * r) + 1.2; add(big, O.gm, 1.6, h / 2);
  var sm = pair === 0 ? new T.ConeGeometry(r, h, 56) : pair === 1 ? (function () { var q = new T.ConeGeometry(a / Math.SQRT2, h, 4); q.rotateY(PI / 4); return q; })() : new T.SphereGeometry(r, 40, 28); add(sm, O.sm, 1.6 - sx, pair === 2 ? r : h / 2);
  var wg = pair === 1 ? new T.BoxGeometry(a * 0.985, 1, a * 0.985) : new T.CylinderGeometry(r * 0.985, r * 0.985, 1, 56); wg.translate(0, 0.5, 0); O.water = add(wg, O.wm, 1.6, 0.01); O.water.scale.y = Math.max(0.001, lvl * h); O.ph = h; O.lab(PAIR[pair][2], [1.6, h + 0.5, 0], g, 0.5); O.lab(PAIR[pair][1], [1.6 - sx, h + 0.5, 0], g, 0.5); }
function dims(b, U, on) {
  var box = U.el('div'); box.style.cssText = 'display:grid;gap:14px'; b.appendChild(box);
  O.re = function () { box.innerHTML = ''; K[kind].d.forEach(function (n, i) { if (n) U.slider(box, n, 1, i === 2 ? 8 : 6, dim[i], 0.5, function (v) { return v.toFixed(1) + ' cm'; }, function (v) { dim[i] = v; draw(); if (on) on(); }); }); }; O.re();
}
function reads(b, U) { var rd = U.reads(b, [['v', 'Volume'], ['s', 'Total surface area'], ['fv', 'Volume formula'], ['fs', 'Surface area formula'], ['q', 'Surface area ÷ volume']]); O.sh = function () { var v = val(); rd('v', v.V.toFixed(1) + ' cm³'); rd('s', v.S.toFixed(1) + ' cm²'); rd('fv', v.fv); rd('fs', v.fs); rd('q', (v.S / v.V).toFixed(2) + ' per cm'); }; O.sh(); }
VFE.world('solids', {
  title: 'Volume and surface area', alt: 'A cuboid, cylinder, cone, sphere or pyramid in 3D on a centimetre grid, with its net laid flat beside it.', vr: { s: 5, p: [0, -6, 11] },
  q: 'If you double the size of a solid, does it hold twice as much?', intro: 'A large drink costs a little more than a small one, yet it often holds twice as much. A builder needs to know how much paint covers a tank and how much water fills it. Both are questions about solids: surface area is the amount of skin, and volume is the amount of space inside. Your job is to change the dimensions of five solids and find out how area and volume grow.', hint: 'Area is measured in squares and volume in cubes. What happens to a square, and to a cube, when you double its side?',
  how: 'Choose a solid and change one dimension at a time. Its net is laid flat beside it. Drag to look round. Tap a number to study it.',
  hud: function () { if (O.pm && O.pm.visible) return [['Poured in', String(pours)], ['Depth of water', Math.round(lvl * 100) + '% of the height'], ['Pair', PAIR[pair][0]]]; var v = val(); return [['Solid', K[kind].n], ['Volume', v.V.toFixed(1) + ' cm³'], ['Surface area', v.S.toFixed(1) + ' cm²']]; },
  sound: function (C, n) { n('lowpass', 260, 0.25, 0.08, 0.15); },
  build: function (E) {
    var S = E.scene, cache = {}; O = { E: E }; kind = 0; dim = [3, 2, 4]; net = true; k = 1; pair = 0; pours = 0; lvl = 0;
    S.background = E.canvas(16, 256, function (x, W, H) { var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1a2a56'); g.addColorStop(0.6, '#0e1836'); g.addColorStop(1, '#0a1024'); x.fillStyle = g; x.fillRect(0, 0, W, H); }); S.fog = new T.Fog(0x0e1836, 30, 80);
    E.env(0xcfe0ff, 0x5a76a8, 0x161d32, [[5, 8, 6, 8, 5, 8], [-8, 4, 5, 3, 7, 4], [0, 5, -8, 9, 3, 2]]); S.add(new T.HemisphereLight(0xe2ecff, 0x202a44, 0.65)); E.sun(0xfff4e4, 1.15, [6, 14, 9], 16);
    var fl = E.mesh(new T.PlaneGeometry(40, 28), E.mat(0x18244a, { roughness: 0.9 }), [4, -0.01, 0]); fl.rotation.x = -PI / 2; fl.castShadow = false; var gd = new T.GridHelper(40, 40, 0x7f93cf, 0x2f3f70); gd.position.set(4, 0.001, 0); S.add(gd);
    O.sm = new T.MeshPhysicalMaterial({ color: 0x7c86f8, transparent: true, opacity: 0.62, roughness: 0.25, clearcoat: 0.5, side: T.DoubleSide }); O.nm = new T.MeshBasicMaterial({ color: 0xaab2ff, transparent: true, opacity: 0.5, side: T.DoubleSide, depthWrite: false }); O.em = new T.LineBasicMaterial({ color: 0xe6eaff }); O.dm = new T.LineDashedMaterial({ color: 0xffe27a, dashSize: 0.14, gapSize: 0.1 }); O.hm = new T.LineDashedMaterial({ color: 0xff9a6a, dashSize: 0.14, gapSize: 0.1 });
    O.gm = new T.MeshPhysicalMaterial({ color: 0xd4ecff, transparent: true, opacity: 0.16, roughness: 0.05, side: T.DoubleSide, depthWrite: false }); O.wm = new T.MeshPhysicalMaterial({ color: 0x2f9cf2, transparent: true, opacity: 0.7, roughness: 0.1 });
    O.lab = function (txt, p, par, s) { var tx = cache[txt] || (cache[txt] = E.canvas(256, 96, function (x, W, H) { x.font = (txt.length > 2 ? '700 44px Inter,system-ui,sans-serif' : 'italic 700 64px Georgia,serif'); x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 8; x.strokeStyle = 'rgba(8,14,30,.85)'; x.strokeText(txt, W / 2, H / 2); x.fillStyle = '#ffe9a0'; x.fillText(txt, W / 2, H / 2); })), sp = new T.Sprite(new T.SpriteMaterial({ map: tx, transparent: true, depthTest: false, depthWrite: false })); sp.scale.set(s * 2.67, s, 1); sp.position.set(p[0], p[1], p[2]); sp.renderOrder = 9; par.add(sp); };
    O.g = new T.Group(); S.add(O.g); O.pm = new T.Group(); S.add(O.pm); O.pm.visible = false; draw(); E.view([8.5, 7.5, 13.5], [2.4, 2, 0], 4, 46); E.ctl.maxPolarAngle = PI / 2 - 0.02;
    E.upd.push(function (dt) { if (!O.water || !O.pm.visible) return; var tg = Math.max(0.001, lvl * O.ph); O.water.scale.y += (tg - O.water.scale.y) * Math.min(1, dt * 3); });
  },
  spots: spots, onspot: function (s, E) { if (s && s.sk != null && s.sk !== kind) { pick(s.sk); if (O.kb) O.kb(); } },
  controls: function (b, E, U) {
    mode(0); k = 1; var q = U.btns(b, K.map(function (s, i) { return [s.n, function () { pick(i); lb(); }]; })); function lb() { [].forEach.call(q, function (c, i) { c.setAttribute('aria-pressed', String(i === kind)); }); } lb(); O.kb = lb;
    dims(b, U); var nb = U.btns(b, [['Hide the net', function (x) { net = !net; x.textContent = net ? 'Hide the net' : 'Show the net'; draw(); }]]); nb[0].textContent = net ? 'Hide the net' : 'Show the net'; reads(b, U);
    b.appendChild(U.el('p', 'mute', 'Each square on the floor is 1 cm by 1 cm. The net beside the solid is its surface opened out flat, to the same scale. A sphere has no flat net. Yellow dashed lines: radius and height. Orange dashed lines: slant height.'));
  },
  onstep: function (st, E) { if (st === 'test') { if (E.home) E.fly(E.home[0], E.home[1]); } else mode(0); },
  testTitle: 'Two investigations', testText: 'First enlarge a solid by a scale factor and record how its surface area and its volume grow. Then pour a cone into a cylinder with the same base and height, and find how many it takes to fill it.', model: 'Every value is calculated from the dimensions and rounded. The pouring is a picture of the result: the depth of water is the ratio of the two volumes.',
  test: function (b, E, U) {
    var chips = U.btns(b, [['Enlarge a solid', function () { go(0); }], ['Pour and fill', function () { go(1); }]]), box = U.el('div'), tab; box.style.cssText = 'display:grid;gap:14px'; b.appendChild(box);
    function go(m) { [].forEach.call(chips, function (c, i) { c.setAttribute('aria-pressed', String(i === m)); }); box.innerHTML = ''; mode(m);
      if (m === 0) { var q = U.btns(box, K.map(function (s, i) { return [s.n, function () { kind = i; k = 1; sz(); lb(); }]; })); var lb = function () { [].forEach.call(q, function (c, i) { c.setAttribute('aria-pressed', String(i === kind)); }); }; var sl, sz = function () { dim = BASE[kind].map(function (v) { return v * k; }); draw(); if (sl) { sl.value = k; sl.show(); } }; k = 1; lb();
        sl = U.slider(box, 'Scale factor', 1, 3, k, 0.5, function (v) { return '× ' + v.toFixed(1); }, function (v) { k = v; sz(); }); sz(); reads(box, U);
        U.btns(box, [['Record', function () { var v = val(), v1 = K[kind].f(BASE[kind][0], BASE[kind][1], BASE[kind][2]); tab.add([K[kind].n, k.toFixed(1), v.S.toFixed(1), v.V.toFixed(1), (v.S / v1.S).toFixed(2), (v.V / v1.V).toFixed(2)]); }, 1]]);
        tab = U.table(box, [['Solid', ''], ['Scale factor', ''], ['Surface area', 'cm²'], ['Volume', 'cm³'], ['Area ÷ first area', ''], ['Volume ÷ first volume', '']], { x: 1, y: [4, 5], join: 1, x0: 1, x1: 3, y1: 30, xl: 'Scale factor', yl: 'Times bigger than at scale factor 1' }); }
      else { var pq = U.btns(box, PAIR.map(function (p, i) { return [p[0], function () { pair = i; rs(); pl(); }]; })); var pl = function () { [].forEach.call(pq, function (c, i) { c.setAttribute('aria-pressed', String(i === pair)); }); sld(); }; var sb = U.el('div'); sb.style.cssText = 'display:grid;gap:14px'; box.appendChild(sb);
        var rd, rs = function () { pours = 0; lvl = 0; pourDraw(); if (rd) sh(); }, sh = function () { rd('n', String(pours)); rd('d', lvl >= 0.999 ? (pours * frac() > 1.001 ? 'full: the last one overflowed' : 'exactly full') : (lvl * 100).toFixed(0) + '% of the height'); };
        var sld = function () { sb.innerHTML = ''; if (pair === 1) dim = [Math.min(4, Math.max(1, dim[0])), 0, Math.max(1, dim[2] || 4)]; else dim = [Math.min(3, Math.max(1, dim[0])), 0, Math.max(1, dim[2] || 4)]; U.slider(sb, pair === 1 ? 'Side of the square base' : 'Radius', 1, pair === 1 ? 4 : 3, dim[0], 0.5, function (v) { return v.toFixed(1) + ' cm'; }, function (v) { dim[0] = v; rs(); }); if (pair !== 2) U.slider(sb, 'Height of both', 1, 8, dim[2], 0.5, function (v) { return v.toFixed(1) + ' cm'; }, function (v) { dim[2] = v; rs(); }); else sb.appendChild(U.el('p', 'mute', 'The cylinder is as wide and as tall as the sphere: its height is 2 × the radius.')); rs(); };
        U.btns(box, [['Fill the ' + 'small solid and pour it in', function () { if (lvl >= 0.999) return; pours++; lvl = Math.min(1, pours * frac()); sh(); }, 1], ['Record', function () { tab.add([PAIR[pair][0], (pair === 1 ? 'side ' : 'radius ') + dim[0].toFixed(1) + (pair === 2 ? '' : ', height ' + dim[2].toFixed(1)), pours, (Math.min(1, pours * frac())).toFixed(2)]); }], ['Empty it', function () { rs(); }]]);
        rd = U.reads(box, [['n', 'Number poured in'], ['d', 'Depth of water in the large solid']]); pl();
        tab = U.table(box, [['Pair', ''], ['Dimensions', 'cm'], ['Number poured in', ''], ['Depth ÷ height', '']], null); }
    }
    go(0);
  },
  exp: ['Explain how area and volume grow', 'Explain what your two investigations show.', ['Surface area is measured in square units and volume in cubic units.', 'When every length of a solid is multiplied by a scale factor k, its surface area is multiplied by k² and its volume by k³. This was the same for all five solids.', 'So doubling the size gives 4 times the surface area and 8 times the volume, and a scale factor of 3 gives 9 times and 27 times.', 'A cone holds exactly one third of the cylinder with the same base and height, whatever their size: V = ⅓πr²h. A pyramid holds one third of its cuboid.', 'A sphere fills two thirds of the cylinder that just contains it: ⁴⁄₃πr³ is two thirds of πr² × 2r.']],
  chTitle: 'Challenge: area and volume', chText: 'Use the solids and your results. Take π = 3.14.',
  challenge: function (b, E, U) { U.quiz(b, [
    ['A cylinder has a radius of 3 cm and a height of 5 cm. What is its volume?', ['47.1 cm³', '141.3 cm³', '94.2 cm³'], 1, 'V = πr²h = 3.14 × 3 × 3 × 5 = 141.3 cm³.', 'area of the circle first, then × height.'],
    ['A cone and a cylinder have the same radius and the same height. How many full cones of water fill the cylinder?', ['3', '2', '4'], 0, 'The volume of the cone is one third of the volume of the cylinder.', 'look at your pouring results.'],
    ['Every length of a solid is doubled. What happens to its volume?', ['It becomes 2 times bigger', 'It becomes 4 times bigger', 'It becomes 8 times bigger'], 2, '2 × 2 × 2 = 8. Volume grows with the cube of the scale factor.', 'look at your results for scale factor 2.'],
    ['Every length of a solid is doubled. What happens to its surface area?', ['It becomes 2 times bigger', 'It becomes 4 times bigger', 'It becomes 8 times bigger'], 1, '2 × 2 = 4. Area grows with the square of the scale factor.', 'look at your results for scale factor 2.'],
    ['In the formula πrl for the curved surface of a cone, what is l?', ['The slant height, from the edge of the base to the tip', 'The height, straight up from the base', 'The diameter of the base'], 0, 'The slant height is found with Pythagoras: l² = r² + h².', 'look at the orange dashed line on the cone.']]); },
  can: ['I can calculate the volume and the surface area of a cuboid, cylinder, cone, sphere and pyramid.', 'I can say how area and volume change with a scale factor.', 'I can explain why a cone holds one third of a cylinder.']
});
})();
