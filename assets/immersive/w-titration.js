/* EduZella Immersive: an acid-base titration. The pH is calculated from the amounts of acid and alkali (ethanoic acid with Ka = 1.74 × 10⁻⁵ mol dm⁻³ at 25 °C),
   and the indicator colour follows the pH. The concentration of each acid sample is chosen at random when the page opens. Author: EduZella. */
(function () {
var T = THREE, O = {}, CB = 0.1, VA = 25, KA = 1.74e-5, acid = 0, ind = 0, v = 0, runs = 0, meter = false, CA = [0.1, 0.1], BH = 4.4, BY = 2.9, sw = 0, drop = 0, flash = 0;
var AC = [['Hydrochloric acid', 'HCl', 'a strong acid'], ['Ethanoic acid', 'CH₃COOH', 'a weak acid']], IN = ['Phenolphthalein', 'Methyl orange'];
function ve() { return CA[acid] * VA / CB; }
function pH() { var vt = VA + v, a = CA[acid] * VA / vt, b = CB * v / vt, lo = -14, hi = 0; for (var i = 0; i < 60; i++) { var m = (lo + hi) / 2, H = Math.pow(10, m), f = H + b - 1e-14 / H - (acid ? a * KA / (KA + H) : a); if (f > 0) hi = m; else lo = m; } return -(lo + hi) / 2; }
function mix(a, b, t) { return new T.Color(a).lerp(new T.Color(b), Math.max(0, Math.min(1, t))); }
function colour() { var p = pH(); if (ind === 0) return p < 8.2 ? [new T.Color(0xcfe6fb), 0.62, 'colourless'] : [mix(0xfbd3e6, 0xd61f78, (p - 8.2) / 3), 0.78, p < 10.35 ? 'pale pink' : p < 11 ? 'pink' : 'deep pink']; return [p < 3.1 ? new T.Color(0xe5392f) : p < 4.4 ? mix(0xe5392f, 0xf6c23a, (p - 3.1) / 1.3) : new T.Color(0xf6c23a), 0.8, p < 3.1 ? 'red' : p < 4.4 ? 'orange' : 'yellow']; }
function changed() { return ind === 0 ? pH() >= 8.2 : pH() >= 4.4; }
function show() {
  if (!O.liq) { if (O.sh) O.sh(); return; } var lh = Math.max(0.001, BH * (50 - v) / 50); O.liq.scale.y = lh; O.liq.position.y = BY + lh / 2;
  var hl = 0.3 + 0.012 * (VA + v), rt = 0.9 - hl * (0.69 / 1.5); O.fl.geometry.dispose(); O.fl.geometry = new T.CylinderGeometry(rt, 0.9, hl, 40); O.fl.position.y = 0.3 + hl / 2; O.top = 0.3 + hl;
  var c = colour(); O.fm.color.copy(c[0]); O.fm.opacity = c[1]; O.probe.visible = meter;
  var x = O.scr.image.getContext('2d'); x.fillStyle = '#0b1a14'; x.fillRect(0, 0, 256, 128); x.fillStyle = '#7dffb0'; x.font = '700 30px system-ui'; x.fillText('pH', 16, 40); x.font = '700 76px system-ui'; x.textAlign = 'right'; x.fillText(meter ? pH().toFixed(2) : '--.--', 240, 104); x.textAlign = 'left'; O.scr.needsUpdate = true;
  if (O.sh) O.sh();
}
function add(dv) { if (v + dv > 50.0001) return false; v = Math.round((v + dv) * 100) / 100; drop = 0.45; sw = 0.9; O.big = dv >= 0.5; if (ind === 0 && !changed() && ve() - v < 2.5) flash = 0.7; show(); return true; }
function fresh() { v = 0; flash = 0; show(); }
var spots = [
  ['Burette', [0.4, 5.6, 0.25], 'The burette holds sodium hydroxide solution of known concentration, 0.100 mol dm⁻³. Its scale starts at 0.00 at the top, so the reading is the volume that has run out. Rinse it with a little of the alkali before you fill it.'],
  ['Meniscus', [0.36, 7.2, 0.2], 'The surface of the solution is curved. Read the bottom of the curve, with your eye level with it. Record to two decimal places, ending in 0 or 5.'],
  ['Tap and tip', [0.4, 2.75, 0.25], 'The tap controls the flow. Near the end point, add one drop at a time. Before the first reading, make sure the tip is full of solution with no air bubble.'],
  ['Conical flask', [1.05, 1.25, 0.5], 'The sloping sides let you swirl the mixture without spilling. The flask holds exactly 25.0 cm³ of the acid. It may be wet with distilled water: that does not change the amount of acid in it.'],
  ['Indicator', [0, 0.55, 1.0], 'A few drops of indicator show when the acid has just been used up. Phenolphthalein is colourless in acid and pink in alkali; the end point is the first pale pink that stays. Methyl orange goes from red to yellow.'],
  ['White tile', [-0.95, 0.24, 1.0], 'A white tile under the flask makes a small colour change easy to see.'],
  ['Pipette', [2.6, 0.42, 1.7], 'A volumetric pipette delivers exactly 25.0 cm³. Rinse it with the acid first, fill it with a pipette filler, and let it drain without blowing out the last drop.'],
  ['pH meter', [3.05, 1.55, -0.2], 'A pH meter follows the pH during the titration. On a graph of pH against volume, the equivalence point is the middle of the steep part.']
].map(function (s) { return { n: s[0], p: s[1], t: s[2], cam: [s[1][0] + 1.6, s[1][1] + 0.9, s[1][2] + 5.4], look: [s[1][0] * 0.7, s[1][1] - 0.3, 0] }; });
function bench(b, U, part) {
  var A = U.btns(b, AC.map(function (a, i) { return [a[0], function () { acid = i; fresh(); lb(); }]; })), I = U.btns(b, IN.map(function (a, i) { return [a, function () { ind = i; show(); lb(); }]; }));
  function lb() { [].forEach.call(A, function (c, i) { c.setAttribute('aria-pressed', String(i === acid)); }); [].forEach.call(I, function (c, i) { c.setAttribute('aria-pressed', String(i === ind)); }); } lb();
  if (part !== 2) U.btns(b, [['Add 1.00 cm³', function () { add(1); }, 1], ['Add 0.10 cm³', function () { add(0.1); }], ['Add 1 drop', function () { add(0.05); }]]);
  var rd = U.reads(b, [['v', 'Burette reading'], ['c', 'Colour in the flask'], ['p', 'pH meter']]);
  O.sh = function () { rd('v', v.toFixed(2) + ' cm³'); rd('c', colour()[2]); rd('p', meter ? pH().toFixed(2) : 'not in use'); }; O.sh();
}
VFE.world('titration', {
  title: 'Titration', alt: 'A burette on a stand above a conical flask on a white tile, with a pipette and a pH meter, in 3D.', vr: { s: 3.4, p: [0.6, -1.7, 5.2] },
  q: 'How can one drop tell you the concentration of an acid?', intro: 'A bottle of acid has lost its label. You know it is hydrochloric acid, but not how concentrated it is. A titration finds out: you add an alkali of known concentration, a little at a time, until the acid is exactly used up. An indicator shows that moment by changing colour. Your job is to find the end point to the nearest drop and then calculate the concentration.', hint: 'At the end point, the moles of alkali added equal the moles of acid in the flask.',
  how: 'Add sodium hydroxide from the burette and watch the colour in the flask. Drag to look round the bench. Tap a number to study it.',
  hud: function () { return [['Burette', v.toFixed(2) + ' cm³'], ['Colour', colour()[2]], ['pH', meter ? pH().toFixed(2) : 'meter off']]; },
  sound: function (C, n) { n('lowpass', 220, 0.3, 0.08, 0.16); },
  build: function (E) {
    var S = E.scene, i; O = {}; acid = 0; ind = 0; v = 0; runs = 0; meter = false; CA = [0.08 + Math.floor(Math.random() * 11) * 0.0037, 0.085 + Math.floor(Math.random() * 11) * 0.0029];
    S.background = E.canvas(16, 256, function (x, W, H) { var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#15324f'); g.addColorStop(0.62, '#0b1c36'); g.addColorStop(1, '#0a1226'); x.fillStyle = g; x.fillRect(0, 0, W, H); }); S.fog = new T.Fog(0x0b1c36, 18, 50);
    E.env(0xbcd8f5, 0x52749e, 0x151d30, [[5, 8, 6, 8, 5, 7], [-8, 4, 5, 3, 7, 4], [0, 4, -8, 9, 3, 2]]); S.add(new T.HemisphereLight(0xdcecff, 0x232d44, 0.55)); E.sun(0xfff3e2, 1.2, [5, 11, 8], 9);
    var dark = E.mat(0x18243c, { metalness: 0.6, roughness: 0.32 }), steel = E.mat(0xcdd6e0, { metalness: 0.95, roughness: 0.22 }), glass = function (o) { return new T.MeshPhysicalMaterial({ color: 0xd4ecff, transparent: true, opacity: o, roughness: 0.04, side: T.DoubleSide, depthWrite: false }); };
    E.rbox(11, 0.3, 5.6, 0.08, E.mat(0x202b40, { roughness: 0.5, metalness: 0.3 }), [0.8, -0.15, 0.3]); E.mesh(new T.BoxGeometry(11.02, 0.02, 0.02), new T.MeshBasicMaterial({ color: 0x4be3ff }), [0.8, -0.02, 3.1], null, false);
    // stand, clamp, white tile
    E.rbox(3.4, 0.2, 2.4, 0.05, dark, [-0.7, 0.1, 0]); E.cyl(0.07, 0.07, 8.2, steel, [-1.9, 4.2, -0.6], null, 16); E.rbox(0.3, 0.3, 0.3, 0.04, dark, [-1.9, 5.6, -0.6]); E.tube([[-1.9, 5.6, -0.6], [-1, 5.6, -0.3], [-0.2, 5.6, 0]], 0.05, steel, null, 16); E.rbox(0.5, 0.22, 0.4, 0.04, dark, [0, 5.6, 0]);
    E.rbox(1.9, 0.06, 1.9, 0.02, E.mat(0xffffff, { roughness: 0.35 }), [0, 0.23, 0]);
    // burette: tube, scale, solution, tap, tip
    E.mesh(new T.CylinderGeometry(0.13, 0.13, BH + 0.5, 28, 1, true), glass(0.3), [0, BY + BH / 2 + 0.25, 0], null, false).renderOrder = 4; E.cyl(0.035, 0.03, 0.62, glass(0.5), [0, BY - 0.36, 0], null, 12).castShadow = false; E.rbox(0.46, 0.09, 0.09, 0.02, E.mat(0x2f6fe8, { roughness: 0.4 }), [0, BY - 0.08, 0]); E.cyl(0.07, 0.07, 0.16, glass(0.5), [0, BY - 0.08, 0], null, 12).castShadow = false;
    var lg = new T.CylinderGeometry(0.11, 0.11, 1, 20); O.liq = E.mesh(lg, new T.MeshPhysicalMaterial({ color: 0x8cc8ff, transparent: true, opacity: 0.9, roughness: 0.05 }), [0, BY, 0], null, false);
    var sc = E.canvas(128, 1024, function (x, W, H) { x.fillStyle = 'rgba(246,249,255,.92)'; x.fillRect(0, 0, W, H); x.fillStyle = '#10203c'; x.font = '700 38px system-ui'; for (var k = 0; k <= 50; k++) { var y = 8 + k / 50 * (H - 16); x.fillRect(0, y - (k % 5 ? 1.5 : 3), k % 10 === 0 ? 50 : k % 5 === 0 ? 36 : 20, k % 5 ? 3 : 6); if (k % 10 === 0) x.fillText(k, 58, y + (k === 0 ? 28 : k === 50 ? -2 : 13)); } });
    E.mesh(new T.PlaneGeometry(0.34, BH), new T.MeshStandardMaterial({ map: sc, roughness: 0.6, side: T.DoubleSide }), [0.34, BY + BH / 2, 0.02], null, false);
    // conical flask and its solution
    O.fg = new T.Group(); S.add(O.fg); E.lathe([[0.02, 0.26], [0.92, 0.26], [0.96, 0.32], [0.3, 1.76], [0.27, 1.86], [0.27, 2.3], [0.31, 2.36]], glass(0.3), null, O.fg, 48).castShadow = false; var fr = E.mesh(new T.TorusGeometry(0.31, 0.025, 8, 32), glass(0.6), [0, 2.36, 0], O.fg, false); fr.rotation.x = Math.PI / 2; var fb = E.mesh(new T.TorusGeometry(0.95, 0.02, 8, 48), glass(0.5), [0, 0.29, 0], O.fg, false); fb.rotation.x = Math.PI / 2; O.fm = new T.MeshPhysicalMaterial({ color: 0xe4f3ff, transparent: true, opacity: 0.5, roughness: 0.05, depthWrite: false }); O.fl = E.mesh(new T.CylinderGeometry(0.7, 0.9, 0.6, 40), O.fm, [0, 0.6, 0], O.fg, false); O.fl.renderOrder = 2;
    O.dp = E.mesh(new T.SphereGeometry(0.045, 12, 8), new T.MeshPhysicalMaterial({ color: 0xbfe4ff, transparent: true, opacity: 0.85, roughness: 0.05 }), [0, 2.5, 0], null, false); O.dp.visible = false;
    // pH meter and probe
    O.probe = new T.Group(); S.add(O.probe); E.cyl(0.05, 0.05, 2.5, E.mat(0x2a3246, { roughness: 0.4 }), [0.16, 1.75, 0.02], O.probe, 12).rotation.z = -0.07; E.tube([[0.25, 3.0, 0.02], [1.2, 3.6, 0], [2.4, 2.6, -0.2], [3.0, 1.6, -0.3]], 0.025, E.mat(0x2a3246, { roughness: 0.5 }), O.probe, 30);
    O.box = new T.Group(); S.add(O.box); E.rbox(1.5, 1.1, 0.8, 0.06, dark, [3.05, 0.55, -0.35], O.box); O.scr = E.canvas(256, 128, function () {}); E.mesh(new T.PlaneGeometry(1.15, 0.58), new T.MeshBasicMaterial({ map: O.scr }), [3.05, 0.68, 0.06], O.box, false);
    // pipette, acid bottle, wash bottle
    var pp = new T.Group(); pp.position.set(2.6, 0.12, 1.7); pp.rotation.z = Math.PI / 2; pp.rotation.y = 0.25; S.add(pp); E.cyl(0.04, 0.04, 3.4, glass(0.45), [0, 0, 0], pp, 12).castShadow = false; var bulb = E.mesh(new T.SphereGeometry(0.16, 20, 14), glass(0.4), [0, 0.2, 0], pp, false); bulb.scale.set(1, 2.6, 1);
    E.cyl(0.42, 0.42, 1.2, new T.MeshPhysicalMaterial({ color: 0x8a5a2a, transparent: true, opacity: 0.7, roughness: 0.15 }), [-3.4, 0.6, 0.6], null, 28); E.cyl(0.18, 0.18, 0.3, dark, [-3.4, 1.35, 0.6], null, 16); E.sign('ACID|? mol dm⁻³', 0.7, 0.42, '#f6f9ff', '#10203c', [-3.4, 0.62, 1.03]);
    E.cyl(0.36, 0.36, 1.1, new T.MeshPhysicalMaterial({ color: 0xeaf6ff, transparent: true, opacity: 0.45, roughness: 0.2 }), [4.6, 0.55, 1.2], null, 24); E.cyl(0.14, 0.14, 0.22, E.mat(0xe2362e, { roughness: 0.4 }), [4.6, 1.2, 1.2], null, 16); E.tube([[4.6, 1.3, 1.2], [4.6, 1.6, 1.2], [4.3, 1.75, 1.2], [4.0, 1.6, 1.2]], 0.02, E.mat(0xe2362e, { roughness: 0.4 }), null, 16);
    show(); E.view([3.6, 4.4, 10.5], [0.3, 3, 0], 3, 26); E.ctl.maxPolarAngle = Math.PI / 2 + 0.03;
    E.upd.push(function (dt, t) {
      if (sw > 0) { sw -= dt; var a = (0.9 - sw) * 16, k = Math.max(0, sw) * 0.07; O.fg.position.set(Math.cos(a) * k, 0, Math.sin(a) * k); } else O.fg.position.set(0, 0, 0);
      if (drop > 0) { drop -= dt; O.dp.visible = true; var f = 1 - Math.max(0, drop) / 0.45, y0 = BY - 0.7, y1 = O.top || 0.9; O.dp.position.y = y0 + (y1 - y0) * f * f; O.dp.scale.set(1, O.big ? 5 : 1.3, 1); } else O.dp.visible = false;
      if (flash > 0) { flash -= dt; var c = colour(); O.fm.color.copy(c[0]).lerp(new T.Color(0xf48cc0), Math.max(0, flash) / 0.7 * 0.75); O.fm.opacity = c[1] + 0.2 * Math.max(0, flash); if (flash <= 0) { O.fm.color.copy(c[0]); O.fm.opacity = c[1]; } }
    });
  },
  spots: spots,
  onstep: function (k, E) { if (k !== 'test' && meter) { meter = false; show(); } if (k === 'test' && E.home) E.fly(E.home[0], E.home[1]); },
  controls: function (b, E, U) {
    bench(b, U, 0); U.btns(b, [['Refill the burette and take new acid', function () { fresh(); }], ['Use the pH meter', function (x) { meter = !meter; x.textContent = meter ? 'Take the pH meter out' : 'Use the pH meter'; show(); }]]);
    b.appendChild(U.el('p', 'mute', 'The burette holds 0.100 mol dm⁻³ sodium hydroxide. The flask holds 25.0 cm³ of the acid and a few drops of indicator. Just before the end point, a pink colour appears where the drop lands and goes when the flask is swirled.'));
  },
  testTitle: 'Find the concentration of the acid', testText: 'First find the end point: do a rough run, then accurate runs, and stop at the first drop that changes the colour. Repeat until two titres agree within 0.10 cm³. Then use the pH meter to draw a titration curve.', model: 'The concentration of the acid is chosen at random when the page opens. The pH is calculated from the amounts of acid and alkali, and the colour follows the pH. A real titration also has reading errors of about 0.05 cm³.',
  test: function (b, E, U) {
    var box = U.el('div'), chips = U.btns(b, [['Find the end point', function () { go(0); }], ['Draw the pH curve', function () { go(1); }]]), tab; box.style.cssText = 'display:grid;gap:14px'; b.appendChild(box);
    function go(k) { [].forEach.call(chips, function (c, i) { c.setAttribute('aria-pressed', String(i === k)); }); box.innerHTML = ''; meter = k === 1; fresh();
      if (k === 0) { bench(box, U, 0);
        U.btns(box, [['Record the titre', function () { if (!v) return; tab.add([tab.rows.length + 1, AC[acid][1], IN[ind], v.toFixed(2), colour()[2]]); }, 1], ['Refill for the next run', function () { fresh(); }]]);
        tab = U.table(box, [['Run', ''], ['Acid', ''], ['Indicator', ''], ['Titre', 'cm³'], ['Colour at the end', '']], null);
        var w = U.el('div', 'ctl'), lbx = U.el('label', null, 'My value for the concentration of the acid, in mol dm⁻³'), inp = U.el('input'), out = U.el('p', 'mute', ''); inp.type = 'number'; inp.step = '0.0001'; inp.min = '0'; inp.id = 'tconc'; lbx.htmlFor = 'tconc'; inp.style.cssText = 'width:9em;padding:8px;border-radius:8px;border:1px solid #5b6b8a;background:#0e1a33;color:#fff;font:inherit'; out.setAttribute('aria-live', 'polite'); w.appendChild(lbx); w.appendChild(inp); box.appendChild(w);
        U.btns(box, [['Check my value', function () { var x = +inp.value, c = CA[acid]; out.textContent = !x ? 'Type your value first. Concentration of acid = 0.100 × mean titre ÷ 25.0.' : Math.abs(x - c) / c < 0.01 ? 'Correct, to within 1%. This sample is ' + c.toFixed(4) + ' mol dm⁻³.' : 'Not yet. Use the mean of two titres that agree within 0.10 cm³, taken at the first pale pink' + (acid ? ' with phenolphthalein' : '') + '. Then concentration = 0.100 × mean titre ÷ 25.0.'; }]]); box.appendChild(out);
      } else { bench(box, U, 2);
        U.btns(box, [['Add 2.00 cm³ and record', function () { if (add(2)) rec(); }, 1], ['Add 0.50 cm³ and record', function () { if (add(0.5)) rec(); }], ['Add 0.10 cm³ and record', function () { if (add(0.1)) rec(); }]]);
        function rec() { tab.add([AC[acid][1], v.toFixed(2), pH().toFixed(2)]); }
        U.btns(box, [['Start again with new acid', function () { fresh(); }]]);
        tab = U.table(box, [['Acid', ''], ['Volume of alkali added', 'cm³'], ['pH', '']], { x: 1, y: [2], by: 0, join: 1, x0: 0, x1: 50, y1: 14, xl: 'Volume of sodium hydroxide added / cm³', yl: 'pH' }); }
    }
    go(0);
  },
  exp: ['Explain how a titration works', 'Explain how you found the concentration, and what the pH curve shows.', ['The acid and the alkali react in a fixed ratio: HCl + NaOH → NaCl + H₂O, so one mole of acid reacts with one mole of alkali.', 'At the end point the indicator changes colour, which shows that the acid has just been used up. Moles of NaOH added = 0.100 × titre ÷ 1000.', 'These equal the moles of acid in the 25.0 cm³ sample, so the concentration of the acid = 0.100 × mean titre ÷ 25.0.', 'A rough run finds the approximate end point. Accurate runs go drop by drop near it, and are repeated until two titres agree within 0.10 cm³. Only those are averaged.', 'The pH curve rises slowly, then jumps steeply at the equivalence point, because one drop changes the mixture from a tiny excess of acid to a tiny excess of alkali.', 'For a weak acid and a strong alkali the equivalence point is above pH 7, so phenolphthalein is the right indicator. Methyl orange would change far too early.']],
  chTitle: 'Challenge: titration skills', chText: 'Use the bench and your results.',
  challenge: function (b, E, U) { U.quiz(b, [
    ['25.0 cm³ of hydrochloric acid needs 20.0 cm³ of 0.100 mol dm⁻³ sodium hydroxide to reach the end point. What is the concentration of the acid?', ['0.125 mol dm⁻³', '0.0800 mol dm⁻³', '0.0500 mol dm⁻³'], 1, 'Moles of NaOH = 0.100 × 20.0 ÷ 1000 = 0.00200. The same moles of HCl are in 25.0 cm³: 0.00200 ÷ 0.0250 = 0.0800 mol dm⁻³.', '0.100 × titre ÷ 25.0.'],
    ['Why do you do a rough titration first?', ['To find about where the end point is, so that you can go drop by drop near it next time', 'To clean the burette', 'To use up the spare alkali'], 0, 'The rough titre is not used in the mean.', 'think about how you would avoid going past the end point.'],
    ['A student records titres of 22.60, 22.10 and 22.15 cm³. Which should be used for the mean?', ['All three', '22.10 and 22.15 only', '22.60 only'], 1, 'Only titres that agree within 0.10 cm³ are used. The first is a rough run.', 'which two are concordant?'],
    ['For ethanoic acid (weak) with sodium hydroxide (strong), which indicator gives the right end point?', ['Methyl orange, because it changes colour in acid', 'Either one: any indicator suits any titration', 'Phenolphthalein, because the pH at the equivalence point is above 7'], 2, 'Phenolphthalein changes between pH 8 and 10, inside the steep part of this curve. Methyl orange changes near pH 4, long before the acid is used up.', 'draw the pH curve for ethanoic acid and look at where it is steep.'],
    ['The conical flask is still wet with distilled water when the acid is pipetted in. What is the effect on the titre?', ['No effect: the amount of acid in the flask is unchanged', 'The titre is higher', 'The titre is lower'], 0, 'Water changes the concentration in the flask, but not the moles of acid, and the titre depends on the moles.', 'open point 4.']]); },
  can: ['I can carry out a titration and stop at the end point to the nearest drop.', 'I can calculate a concentration from a mean titre.', 'I can read a pH curve and choose a suitable indicator.']
});
})();
