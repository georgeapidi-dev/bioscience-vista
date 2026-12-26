/* EduZella Immersive: the gas laws. The pressure is calculated from pV = nRT (R = 8.31 J K⁻¹ mol⁻¹), and a recorded reading has a random error of about 1.5%.
   The moving particles are a picture of the model: each dot stands for a very large number of real particles, and real particles are far smaller. Author: EduZella. */
(function () {
var T = THREE, O = {}, V = 25, Tk = 300, n = 1, free = false, R = 8.31, PF = 100, RC = 2.2;
function vol() { return free ? Math.max(10, Math.min(50, n * R * Tk / PF)) : V; }
function pr() { return free ? PF : n * R * Tk / V; }
function hh() { return vol() / 10; }
function cel(k) { return k - 273; }
function nz(v) { return v * (0.985 + Math.random() * 0.03); }
var spots = [
  ['Gas particles', [0.5, 1.1, 1.5], 'The particles of a gas are far apart. They move fast in straight lines until they hit something. Each dot here stands for a very large number of real particles, and real particles are far smaller than the gaps between them.'],
  ['Collisions with the wall', [2.25, 1.7, 0.4], 'Each time a particle hits a wall, it pushes on the wall. Gas pressure is the total force of all these collisions on each square metre.'],
  ['Piston', [0, 6.35, 0], 'The piston slides up and down to change the volume. In the test of Charles’s law it is left free to move, so the pressure inside stays the same as the pressure outside.'],
  ['Pressure gauge', [3.75, 3.7, 0.5], 'The gauge shows the pressure of the gas in kilopascals. 100 kPa is about the pressure of the air around you.'],
  ['Heater', [1.5, -0.2, 2.1], 'Heating gives the particles more kinetic energy, so they move faster. The temperature of a gas is a measure of the average kinetic energy of its particles.'],
  ['Thermometer', [-3.3, 3.4, 0.8], 'Gas laws use the kelvin scale. To change °C to K, add 273. At 0 K, which is −273 °C, the particles of an ideal gas would have no kinetic energy. This is absolute zero.'],
  ['Gas inlet', [-2.7, 0.75, 1.5], 'The valve lets more gas in. With twice the amount of gas in the same space there are twice as many collisions each second.'],
  ['An ideal gas', [-0.9, 2.3, 1.2], 'The model treats the gas as ideal: the particles have no volume of their own and do not attract each other. Real gases behave almost like this at low pressure and high temperature.']
].map(function (s) { return { n: s[0], p: s[1], t: s[2], cam: [s[1][0] * 0.7 + 2.6, s[1][1] * 0.6 + 2.6, 8.6], look: [s[1][0] * 0.6, Math.max(1.6, s[1][1] * 0.8), 0] }; });
function sliders(b, U, which) {
  var o = {};
  if (which.indexOf('V') >= 0) { o.V = U.slider(b, 'Volume', 10, 50, V, 5, function (v) { return v + ' dm³'; }, function (v) { V = v; sh(); }); o.V.get = function () { return Math.round(vol() / 5) * 5; }; }
  if (which.indexOf('T') >= 0) U.slider(b, 'Temperature', 200, 600, Tk, 50, function (v) { return cel(v) + ' °C (' + v + ' K)'; }, function (v) { Tk = v; sh(); });
  if (which.indexOf('n') >= 0) U.slider(b, 'Amount of gas', 0.5, 2, n, 0.5, function (v) { return v.toFixed(1) + ' mol'; }, function (v) { n = v; sh(); });
  var rd = U.reads(b, [['p', 'Pressure'], ['v', 'Volume'], ['t', 'Temperature']]);
  function sh() { rd('p', pr().toFixed(0) + ' kPa'); rd('v', vol().toFixed(1) + ' dm³'); rd('t', cel(Tk) + ' °C = ' + Tk + ' K'); } O.sh = sh; sh(); return o;
}
VFE.world('gas', {
  title: 'Gas laws', alt: 'A glass cylinder with a piston, a heater, a pressure gauge and a thermometer, in 3D. Gas particles move inside.', vr: { s: 4.5, p: [0, -5.4, 9.5] },
  q: 'What happens to the pressure of a gas when you squeeze it or heat it, and why?', intro: 'A bicycle pump gets harder to push. A sealed can may burst in a fire. A balloon shrinks in a freezer. One simple picture explains all three: a gas is a crowd of tiny particles that move fast and hit the walls of their container. Your job is to change the volume, the temperature and the amount of gas, one at a time, and find the rules.', hint: 'Think about how often the particles hit the walls, and how hard.',
  how: 'Move the sliders and watch the particles, the piston and the gauge. Drag to look round. Tap a number to study it.',
  hud: function () { return [['Pressure', pr().toFixed(0) + ' kPa'], ['Volume', vol().toFixed(1) + ' dm³'], ['Temperature', Tk + ' K']]; },
  sound: function (C, f) { f('bandpass', 700, 0.06, 0.4, 0.04); f('lowpass', 180, 0.3, 0.1, 0.2); },
  build: function (E) {
    var S = E.scene, r = E.UI.rng(19), i; O = {}; V = 25; Tk = 300; n = 1; free = false;
    S.background = E.canvas(16, 256, function (x, W, H) { var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#15324f'); g.addColorStop(0.62, '#0b1c36'); g.addColorStop(1, '#0a1226'); x.fillStyle = g; x.fillRect(0, 0, W, H); }); S.fog = new T.Fog(0x0b1c36, 20, 55);
    E.env(0xbcd8f5, 0x52749e, 0x151d30, [[5, 8, 6, 8, 5, 7], [-8, 4, 5, 3, 7, 4], [0, 4, -8, 9, 3, 2]]); S.add(new T.HemisphereLight(0xdcecff, 0x232d44, 0.55)); E.sun(0xfff3e2, 1.2, [5, 11, 8], 9);
    var dark = E.mat(0x18243c, { metalness: 0.6, roughness: 0.32 }), steel = E.mat(0xcdd6e0, { metalness: 0.95, roughness: 0.22 }), glass = function (o) { return new T.MeshPhysicalMaterial({ color: 0xd4ecff, transparent: true, opacity: o, roughness: 0.04, side: T.DoubleSide, depthWrite: false }); };
    E.rbox(12, 0.3, 7, 0.08, E.mat(0x202b40, { roughness: 0.5, metalness: 0.3 }), [0.3, -0.75, 0]); E.mesh(new T.BoxGeometry(12.02, 0.02, 0.02), new T.MeshBasicMaterial({ color: 0x4be3ff }), [0.3, -0.62, 3.5], null, false);
    // heater, cylinder, piston
    E.cyl(2.6, 2.7, 0.5, dark, [0, -0.35, 0], null, 48); O.coil = new T.MeshStandardMaterial({ color: 0x3a2a2a, emissive: 0xff4a1a, emissiveIntensity: 0, roughness: 0.6 }); for (i = 0; i < 3; i++) { var c = E.mesh(new T.TorusGeometry(0.6 + i * 0.6, 0.06, 8, 48), O.coil, [0, -0.08, 0], null, false); c.rotation.x = Math.PI / 2; }
    E.cyl(RC + 0.06, RC + 0.06, 0.08, steel, [0, 0, 0], null, 48); E.mesh(new T.CylinderGeometry(RC + 0.05, RC + 0.05, 5.7, 64, 1, true), glass(0.16), [0, 2.85, 0], null, false).renderOrder = 4; var rim = E.mesh(new T.TorusGeometry(RC + 0.05, 0.05, 8, 64), steel, [0, 5.7, 0], null, false); rim.rotation.x = Math.PI / 2;
    O.pis = new T.Group(); S.add(O.pis); E.cyl(RC - 0.02, RC - 0.02, 0.22, E.mat(0x6f7d92, { metalness: 0.8, roughness: 0.3 }), [0, 0.11, 0], O.pis, 48); E.cyl(0.14, 0.14, 3.2, steel, [0, 1.8, 0], O.pis, 16); E.rbox(1.5, 0.22, 0.5, 0.06, dark, [0, 3.45, 0], O.pis);
    O.wt = new T.Group(); O.pis.add(O.wt); E.cyl(0.9, 0.9, 0.3, E.mat(0xb08a3c, { metalness: 0.8, roughness: 0.35 }), [0, 0.37, 0], O.wt, 32); E.cyl(0.7, 0.7, 0.26, E.mat(0xb08a3c, { metalness: 0.8, roughness: 0.35 }), [0, 0.65, 0], O.wt, 32); O.wt.visible = false;
    // pressure gauge
    E.tube([[RC, 1.2, 0.3], [3.2, 1.2, 0.4], [3.75, 1.6, 0.5], [3.75, 2.5, 0.5]], 0.06, steel, null, 24); E.cyl(0.95, 0.95, 0.22, dark, [3.75, 3.4, 0.4], null, 40).rotation.x = Math.PI / 2;
    var dial = E.canvas(512, 512, function (x, W) { x.fillStyle = '#f6f9ff'; x.beginPath(); x.arc(256, 256, 250, 0, 7); x.fill(); x.fillStyle = '#10203c'; x.strokeStyle = '#10203c'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 40px system-ui'; for (var k = 0; k <= 20; k++) { var a = (-225 + 270 * k / 20) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); x.lineWidth = k % 2 ? 4 : 8; x.beginPath(); x.moveTo(256 + c * 236, 256 + s * 236); x.lineTo(256 + c * (k % 2 ? 214 : 200), 256 + s * (k % 2 ? 214 : 200)); x.stroke(); if (k % 4 === 0) x.fillText(k * 50, 256 + c * 160, 256 + s * 160); } x.font = '700 44px system-ui'; x.fillText('kPa', 256, 380); });
    E.mesh(new T.CircleGeometry(0.86, 48), new T.MeshBasicMaterial({ map: dial }), [3.75, 3.4, 0.52], null, false); O.nd = new T.Group(); O.nd.position.set(3.75, 3.4, 0.54); S.add(O.nd); E.mesh(new T.BoxGeometry(0.62, 0.035, 0.01), new T.MeshBasicMaterial({ color: 0xd8262c }), [0.25, 0, 0], O.nd, false); E.mesh(new T.CircleGeometry(0.07, 16), new T.MeshBasicMaterial({ color: 0x10203c }), [0, 0, 0.006], O.nd, false);
    // thermometer
    E.rbox(0.8, 0.14, 0.8, 0.03, dark, [-3.3, -0.53, 0.6]); E.mesh(new T.CylinderGeometry(0.1, 0.1, 4.6, 20, 1, true), glass(0.3), [-3.3, 1.9, 0.6], null, false); E.mesh(new T.SphereGeometry(0.17, 20, 14), E.mat(0xe2362e, { roughness: 0.3 }), [-3.3, -0.36, 0.6]); var tg = new T.CylinderGeometry(0.06, 0.06, 1, 12); tg.translate(0, 0.5, 0); O.th = E.mesh(tg, E.mat(0xe2362e, { roughness: 0.3, emissive: 0x701010, emissiveIntensity: 0.5 }), [-3.3, -0.3, 0.6], null, false);
    var sc = E.canvas(128, 1024, function (x, W, H) { x.fillStyle = 'rgba(246,249,255,.95)'; x.fillRect(0, 0, W, H); x.fillStyle = '#10203c'; x.font = '700 34px system-ui'; for (var k = 150; k <= 650; k += 50) { var y = H - 12 - (k - 150) / 500 * (H - 24); x.fillRect(0, y - 3, k % 100 ? 26 : 44, 6); if (k % 100 === 0) x.fillText(k + ' K', 48, y + 12); } }); E.mesh(new T.PlaneGeometry(0.5, 4.2), new T.MeshStandardMaterial({ map: sc, roughness: 0.6, side: T.DoubleSide }), [-2.9, 1.9, 0.62], null, false);
    // gas bottle and inlet valve
    E.cyl(0.42, 0.42, 1.9, E.mat(0x2f8a5a, { metalness: 0.5, roughness: 0.4 }), [-3.6, 0.35, 2.1], null, 28); E.mesh(new T.SphereGeometry(0.42, 24, 12, 0, 6.283, 0, Math.PI / 2), E.mat(0x2f8a5a, { metalness: 0.5, roughness: 0.4 }), [-3.6, 1.3, 2.1]); E.cyl(0.1, 0.1, 0.3, steel, [-3.6, 1.8, 2.1], null, 12); E.tube([[-3.6, 1.95, 2.1], [-3.3, 2.1, 1.9], [-2.9, 1.2, 1.6], [-2.6, 0.6, 1.2], [-2.0, 0.5, 0.9]], 0.04, steel, null, 30); E.rbox(0.3, 0.2, 0.2, 0.04, E.mat(0x2f6fe8, { roughness: 0.4 }), [-2.7, 0.75, 1.42]);
    // particles
    var N = 240; O.N = N; O.pm = new T.InstancedMesh(new T.SphereGeometry(0.085, E.low ? 8 : 12, E.low ? 6 : 8), new T.MeshPhysicalMaterial({ color: 0xff8a3a, roughness: 0.3, clearcoat: 0.6, emissive: 0x5a1c00, emissiveIntensity: 0.4 }), N); O.pm.frustumCulled = false; S.add(O.pm); O.q = [];
    for (i = 0; i < N; i++) { var a = r() * 6.283, rr = Math.sqrt(r()) * (RC - 0.2), th = Math.acos(2 * r() - 1), ph = r() * 6.283, sp = 0.55 + Math.sqrt(-2 * Math.log(1 - r() * 0.98)) * 0.42; O.q.push([Math.cos(a) * rr, 0.2 + r() * 2, Math.sin(a) * rr, Math.sin(th) * Math.cos(ph) * sp, Math.cos(th) * sp, Math.sin(th) * Math.sin(ph) * sp]); }
    E.view([4.6, 4.6, 11.5], [0.2, 2.5, 0], 4, 30); E.ctl.maxPolarAngle = Math.PI / 2 + 0.05;
    var m4 = new T.Matrix4(), v = new T.Vector3(), I = new T.Quaternion(), s1 = new T.Vector3(1, 1, 1), s0 = new T.Vector3(0.0001, 0.0001, 0.0001), ph0 = 2.5;
    E.upd.push(function (dt) {
      var h = hh(); ph0 += (h - ph0) * Math.min(1, dt * 5); O.pis.position.y = ph0; O.wt.visible = free;
      O.nd.rotation.z = -(-225 + 270 * Math.min(1000, pr()) / 1000) * Math.PI / 180; O.th.scale.y = 0.15 + (Tk - 150) / 500 * 4.1; O.coil.emissiveIntensity = Math.max(0, (Tk - 250) / 350) * 2.2;
      var k = 3.4 * Math.sqrt(Tk / 300) * Math.min(dt, 0.05), top = ph0 - 0.1, lim = RC - 0.1, np = Math.round(120 * n);
      for (var i = 0; i < O.N; i++) { var q = O.q[i]; if (i >= np) { O.pm.setMatrixAt(i, m4.compose(v.set(0, -5, 0), I, s0)); continue; }
        q[0] += q[3] * k; q[1] += q[4] * k; q[2] += q[5] * k; if (q[1] < 0.12) { q[1] = 0.12; q[4] = Math.abs(q[4]); } if (q[1] > top) { q[1] = top; q[4] = -Math.abs(q[4]); }
        var d = Math.hypot(q[0], q[2]); if (d > lim) { var nx = q[0] / d, nzz = q[2] / d, dot = q[3] * nx + q[5] * nzz; if (dot > 0) { q[3] -= 2 * dot * nx; q[5] -= 2 * dot * nzz; } q[0] = nx * lim; q[2] = nzz * lim; }
        O.pm.setMatrixAt(i, m4.compose(v.set(q[0], q[1], q[2]), I, s1)); }
      O.pm.instanceMatrix.needsUpdate = true;
    });
  },
  spots: spots,
  onstep: function (k, E) { if (k !== 'test' && free) { free = false; if (O.sh) O.sh(); } if (k === 'test' && E.home) E.fly(E.home[0], E.home[1]); },
  controls: function (b, E, U) { free = false; sliders(b, U, 'VTn'); b.appendChild(U.el('p', 'mute', 'The pressure is calculated from pV = nRT. One mole of gas is drawn as 120 dots. Their speed follows the square root of the temperature in kelvin.')); },
  testTitle: 'Test three gas laws', testText: 'In each test, change one variable only and take at least five readings. Boyle’s law: change the volume. The pressure law: change the temperature at a fixed volume. Charles’s law: let the piston move, so the pressure stays the same, and change the temperature.', model: 'Readings are calculated from pV = nRT with a random error of about 1.5%. They are not measurements. A real gas follows these laws closely only at low pressure and well above its boiling point.',
  test: function (b, E, U) {
    var box = U.el('div'), chips = U.btns(b, [['Boyle’s law', function () { go(0); }], ['Pressure law', function () { go(1); }], ['Charles’s law', function () { go(2); }]]), tab; box.style.cssText = 'display:grid;gap:14px'; b.appendChild(box);
    function go(k) { [].forEach.call(chips, function (c, i) { c.setAttribute('aria-pressed', String(i === k)); }); box.innerHTML = ''; free = k === 2; n = 1; if (k === 0) Tk = 300; if (k === 1) V = 25;
      box.appendChild(U.el('p', 'mute', k === 0 ? 'Fixed: 1.0 mol of gas. Keep the temperature the same while you change the volume. You can repeat the test at another temperature.' : k === 1 ? 'Fixed: 1.0 mol of gas. Keep the volume the same while you change the temperature. You can repeat the test at another volume.' : 'Fixed: 1.0 mol of gas. The piston is free to move, with weights on it, so the pressure stays at 100 kPa.'));
      sliders(box, U, k === 0 ? 'VT' : k === 1 ? 'TV' : 'T');
      U.btns(box, [['Record', function () { var p = nz(pr()); if (k === 0) tab.add([Tk + ' K', V, (1 / V).toFixed(3), p.toFixed(0)]); else if (k === 1) tab.add([V + ' dm³', cel(Tk), Tk, p.toFixed(0)]); else tab.add(['100 kPa', cel(Tk), Tk, nz(vol()).toFixed(1)]); }, 1]]);
      tab = k === 0 ? U.table(box, [['Temperature', ''], ['Volume', 'dm³'], ['1 ÷ volume', 'per dm³'], ['Pressure', 'kPa']], { x: 2, y: [3], by: 0, line: 1, x0: 0, x1: 0.1, xl: '1 ÷ volume / per dm³', yl: 'Pressure / kPa' })
        : k === 1 ? U.table(box, [['Volume', ''], ['Temperature', '°C'], ['Temperature', 'K'], ['Pressure', 'kPa']], { x: 1, y: [3], by: 0, line: 1, x0: -300, x1: 350, xl: 'Temperature / °C', yl: 'Pressure / kPa' })
        : U.table(box, [['Pressure', ''], ['Temperature', '°C'], ['Temperature', 'K'], ['Volume', 'dm³']], { x: 1, y: [3], by: 0, line: 1, x0: -300, x1: 350, xl: 'Temperature / °C', yl: 'Volume / dm³' }); }
    go(0);
  },
  exp: ['Explain the gas laws with particles', 'Explain your three sets of results by describing what the particles do.', ['Pressure is caused by particles hitting the walls. More collisions each second, or harder collisions, give a higher pressure.', 'Boyle’s law: at a fixed temperature, a smaller volume means the particles hit the walls more often. Pressure is proportional to 1 ÷ volume, so the graph is a straight line through the origin and p × V stays the same.', 'Pressure law: at a fixed volume, hotter particles move faster, so they hit the walls more often and harder. The line of pressure against temperature reaches zero at about −273 °C, which is absolute zero, 0 K.', 'Charles’s law: if the piston is free, the hotter gas pushes it out until the pressure inside is again equal to the pressure outside. Volume is proportional to the temperature in kelvin.', 'Together these give pV = nRT. Doubling the amount of gas doubles the number of collisions, so it doubles the pressure.']],
  chTitle: 'Challenge: predict what the gas will do', chText: 'Use the model and your results.',
  challenge: function (b, E, U) { U.quiz(b, [
    ['At a fixed temperature, the volume of a gas is halved. What happens to the pressure?', ['It halves', 'It doubles', 'It stays the same'], 1, 'The same particles hit a smaller wall area twice as often. p × V stays the same.', 'compare your readings at 50 dm³ and 25 dm³.'],
    ['Why does the pressure rise when a gas is heated in a fixed volume?', ['The particles move faster, so they hit the walls more often and harder', 'The particles get bigger', 'More particles are made'], 0, 'Temperature is a measure of the average kinetic energy of the particles.', 'watch the particles as you raise the temperature.'],
    ['On your pressure law graph, at what temperature does the line reach zero pressure?', ['0 °C', 'About −100 °C', 'About −273 °C'], 2, 'This is absolute zero, 0 K. The particles of an ideal gas would have no kinetic energy.', 'follow your line down to the temperature axis.'],
    ['A cylinder holds 1.0 mol of gas at 300 K in a volume of 25 dm³. Use pV = nRT with R = 8.31 to find the pressure.', ['About 10 kPa', 'About 100 kPa', 'About 1000 kPa'], 1, 'p = nRT ÷ V = 1.0 × 8.31 × 300 ÷ 25 = 99.7 kPa (with V in dm³, p is in kPa).', 'set these values on the sliders and read the gauge.'],
    ['A gas at constant pressure is heated from 300 K to 600 K. What happens to its volume?', ['It doubles', 'It halves', 'It rises by 300 dm³'], 0, 'Volume is proportional to the temperature in kelvin.', 'look at your Charles’s law results at 27 °C and 327 °C.']]); },
  can: ['I can describe how pressure changes with volume, temperature and the amount of gas.', 'I can explain each gas law by describing what the particles do.', 'I can use a graph to find absolute zero, and use pV = nRT.']
});
})();
