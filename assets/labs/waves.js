/* Ripple tank laboratory: frequency, wavelength and wave speed · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  function speed(depth) { return Math.sqrt(9.81 * depth / 100) * 100; }   // shallow-water waves: v = √(g d), d in m → cm/s
  LABS.waves = {
    id: 'waves', title: 'Ripple tank laboratory: frequency, wavelength and wave speed',
    tags: ['Physics', 'Waves', 'MYP 3–5', 'IGCSE', 'IB DP', 'A Level', 'Kenya CBE'],
    background: '<p>A <b>ripple tank</b> is a shallow tray of water lit from above, so the waves cast bright and dark lines on the paper below. A motor-driven bar (the dipper) makes straight waves at a set <b>frequency</b> f, the number of waves made each second, in hertz (Hz).</p>' +
      '<p>The <b>wavelength</b> λ is the distance from one crest to the next. The <b>wave speed</b> is v = f λ. In a ripple tank the speed is set by the depth of the water: waves travel more slowly in shallow water. So if you raise the frequency, the wavelength gets shorter and the speed stays the same.</p>' +
      '<p>When waves cross into shallower water they slow down and their wavelength shortens, but the frequency does not change. If they cross the boundary at an angle they change direction: <b>refraction</b>.</p>',
    objectives: ['Measure wavelength by measuring across several waves.', 'Show that wave speed stays the same when the frequency changes, using v = fλ.', 'Find how depth changes wave speed.', 'Observe refraction at a boundary between deep and shallow water.'],
    rq: 'How does changing the frequency of the dipper affect the wavelength and speed of water waves?',
    hypPrompt: 'Predict what happens to the wavelength when you double the frequency. Does the speed change?',
    hypothesis: { marks: 2, points: [
      { re: [/shorter|halv|decreas|smaller|closer/], marks: 1, ok: 'Wavelength shortens.', miss: 'Say what happens to the wavelength.' },
      { re: [/speed.*(same|constant|not change|doesn|unchanged)|(same|constant).*speed|depends on (the )?depth/], marks: 1, ok: 'Speed stays the same.', miss: 'Predict whether the speed changes.' }] },
    variables: { iv: 'frequency of the dipper (Hz)', dv: 'wavelength (cm); then wave speed = f × λ', cv: ['the same depth of water', 'the tank level, so the depth is the same everywhere', 'the same ruler and lamp height'] },
    apparatus: ['Ripple tank with lamp, motor-driven straight dipper and power supply', 'Water, about 1 cm deep', 'Ruler, or a ruler on the screen', 'Stroboscope (or a phone camera) to freeze the pattern', 'A glass plate to make a shallow region'],
    safety: ['Keep water away from the lamp and power supply; mop up spills.', 'Do not touch the lamp: it gets hot.'],
    method: ['Set the depth and frequency. Press <b>Freeze</b> to stop the pattern.', 'Measure across 10 wavelengths with the on-screen ruler and divide by 10.', 'Press <b>Record</b>: the speed is worked out as f × λ.', 'Repeat for frequencies from 4 Hz to 20 Hz.', 'Change the depth to see how the speed changes. Then add the shallow glass plate and look at the waves crossing it.'],
    controls: [
      { id: 'f', label: 'Frequency', type: 'range', min: 2, max: 25, step: 1, value: 8, unit: 'Hz' },
      { id: 'd', label: 'Water depth', type: 'range', min: 0.3, max: 2.0, step: 0.1, value: 1.0, unit: 'cm' },
      { id: 'plate', label: 'Shallow glass plate', type: 'select', value: 'no', options: [['no', 'No plate'], ['yes', 'Plate at an angle (depth 0.3 cm above it)']] }
    ],
    columns: [
      { key: 'set', label: 'Depth', num: false, group: true }, { key: 'f', label: 'Frequency', unit: 'Hz', dp: 0 }, { key: 'L10', label: '10 wavelengths', unit: 'cm', dp: 1 },
      { key: 'lam', label: 'Wavelength λ', unit: 'cm', dp: 2 }, { key: 'v', label: 'Speed v = fλ', unit: 'cm/s', dp: 1 }, { key: 'inv', label: '1/f', unit: 's', dp: 3 }
    ],
    graph: { x: 'inv', y: 'lam', group: 'set' },
    hints: ['Measure across many waves, then divide: it is more accurate than measuring one.', 'v = f × λ. Keep units consistent: Hz × cm gives cm/s.', 'λ = v ÷ f, so λ against 1/f is a straight line through the origin, with gradient v.', 'Shallow water: slower waves, shorter wavelength, same frequency.'],
    analyse: [
      { id: 'v', q: 'Use your results at 1.0 cm depth to find the wave speed. Use the gradient of λ against 1/f, or the mean of f × λ.', marks: 3, lines: 3, number: { value: 31.3, tol: 0.08, unit: 'cm/s', dp: 1, hint: 'v = f × λ for each row; average them.' } },
      { id: 'fdep', q: 'What happens to the wavelength and to the speed when the frequency increases? Use your data.', marks: 3, lines: 3, points: [
        { re: [/wavelength.*(decreas|shorter|smaller|falls)|(decreas|shorter).*wavelength/], marks: 1, ok: 'Wavelength decreases.', miss: 'State what happens to the wavelength.' },
        { re: [/speed.*(same|constant|unchanged|does not change|doesn.?t change)|(constant|same).*speed/], marks: 1, ok: 'Speed constant.', miss: 'State what happens to the speed.' },
        { re: [/inverse|1\s*\/\s*f|halv|doubl|proportional/], marks: 1, ok: 'Inverse proportion.', miss: 'Say how they are linked: doubling f halves λ (inverse proportion).' }] },
      { id: 'depth', q: 'How does depth affect the speed? Explain what happens to waves entering the shallow region.', marks: 3, lines: 4, points: [
        { re: [/shallow.*(slow|less|lower)|deeper.*(fast|more|higher)|(slow|lower).*shallow/], marks: 1, ok: 'Slower in shallow water.', miss: 'Say how speed depends on depth.' },
        { re: [/wavelength.*(short|decreas|small)|(short|small).*wavelength/], marks: 1, ok: 'Wavelength shortens.', miss: 'Say what happens to the wavelength over the plate.' },
        { re: [/frequency.*(same|unchanged|constant|does not)|direction|bend|refract/], marks: 1, ok: 'Same frequency; refraction.', miss: 'Frequency stays the same; at an angle the waves change direction (refraction).' }] }
    ],
    evaluate: [
      { id: 'imp', q: 'Give two ways to measure the wavelength more accurately.', marks: 2, lines: 3, points: [
        { re: [/several|many|10|ten|multiple/], marks: 1, ok: 'Measure across many waves.', miss: 'Measure across several wavelengths and divide.' },
        { re: [/strobe|freeze|photo|camera|still|video|repeat|level|ruler on the (screen|paper)/], marks: 1, ok: 'A second improvement.', miss: 'Freeze the pattern with a stroboscope or photo, or repeat and average.' }] },
      { id: 'lim', q: 'Give one simplification in this model.', marks: 1, lines: 2, points: [
        { re: [/shallow.?water|√|square root|surface tension|no (damping|loss|reflect)|amplitude|perfect|ideal|edge/], marks: 1, ok: 'A valid simplification.', miss: 'For example: it uses the shallow-water formula v = √(gd), with no surface tension, damping or reflections.' }] }
    ],
    model: '<ul><li>Speed v = √(g d) (shallow-water waves), with g = 9.81 m/s²: at 1.0 cm depth v ≈ 31 cm/s. λ = v ÷ f.</li><li>Real ripple-tank waves at high frequency are also affected by surface tension (they speed up slightly); this model leaves that out. The on-screen ruler reads to ±1 mm.</li></ul>',
    setup: setup
  };

  function setup(api) {
    var t = 0, frozen = false, raf = 0, last = 0, W = 420, H = 260, PX = 8;   // 8 px per cm
    api.stage.innerHTML = '<canvas width="840" height="520" style="width:100%;height:auto;border-radius:12px;background:#0c4a6e" aria-label="Ripple tank seen from above: bright and dark lines are wave crests and troughs"></canvas>';
    var cv = api.stage.querySelector('canvas'), cx = cv.getContext('2d');
    function lam(dd) { return speed(dd) / api.vals().f; }
    function draw() {
      var v = api.vals(), img = cx.createImageData(W, H), dat = img.data, k0 = 2 * Math.PI / (lam(v.d) * PX), k1 = 2 * Math.PI / (lam(0.3) * PX), w = 2 * Math.PI * v.f;
      for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
        var ph, onPlate = v.plate === 'yes' && x > 210 + (y - 130) * 0.6;
        if (onPlate) { var x0 = 210 + (y - 130) * 0.6; ph = k0 * x0 + k1 * ((x - x0) * 0.94 + (y - 130) * 0.2) - w * t; } else ph = k0 * x - w * t;
        var b = 0.5 + 0.5 * Math.cos(ph) * Math.exp(-x / 900), i = (y * W + x) * 4;
        dat[i] = 20 + 120 * b; dat[i + 1] = 90 + 140 * b; dat[i + 2] = 140 + 110 * b; dat[i + 3] = 255;
      }
      var tmp = document.createElement('canvas'); tmp.width = W; tmp.height = H; tmp.getContext('2d').putImageData(img, 0, 0);
      cx.imageSmoothingEnabled = true; cx.drawImage(tmp, 0, 0, 840, 520);
      cx.fillStyle = '#475569'; cx.fillRect(0, 0, 16, 520);
      cx.fillStyle = '#fef9c3'; cx.fillRect(20, 470, 800, 34); cx.fillStyle = '#713f12'; cx.font = '18px system-ui';
      for (var c = 0; c <= 50; c++) { var X = 20 + c * PX * 2; if (X > 820) break; cx.fillRect(X, 470, 2, c % 5 ? 10 : 20); if (c % 10 === 0) cx.fillText(c + ' cm', X + 4, 500); }
      if (v.plate === 'yes') { cx.strokeStyle = 'rgba(255,255,255,.6)'; cx.setLineDash([8, 6]); cx.beginPath(); cx.moveTo(2 * (210 - 130 * 0.6), 0); cx.lineTo(2 * (210 + 130 * 0.6), 520); cx.stroke(); cx.setLineDash([]); }
      cx.fillStyle = '#fff'; cx.font = 'bold 22px system-ui'; cx.fillText(frozen ? '❚❚ frozen' : '▶ ' + v.f + ' Hz', 640, 36);
    }
    function tick(now) { var dt = Math.min(0.05, (now - last) / 1000) * (window.BV_SIMSPEED || 1) * 0.25; last = now; if (!frozen) t += dt; draw(); raf = requestAnimationFrame(tick); }   // shown at quarter speed, like a stroboscope
    api.actions([
      { id: 'fz', label: '❚❚ Freeze / run', fn: function () { frozen = !frozen; } },
      { id: 'rec', label: '➕ Measure 10 wavelengths and record', main: true, fn: function () { var v = api.vals(), L = lam(v.d), L10 = Math.round((10 * L + (Math.random() - 0.5) * 0.4) * 10) / 10;
        api.record({ set: v.d.toFixed(1) + ' cm deep', f: v.f, L10: L10, lam: +(L10 / 10).toFixed(2), v: +(v.f * L10 / 10).toFixed(1), inv: +(1 / v.f).toFixed(3) });
        api.status('10 wavelengths = ' + L10.toFixed(1) + ' cm on the ruler.'); } }
    ]);
    api.onChange = function () { var v = api.vals(); api.readings([['Frequency', v.f + ' Hz'], ['Depth', v.d.toFixed(1) + ' cm'], ['Period', (1000 / v.f).toFixed(0) + ' ms']]); };
    api.onShow = function () { draw(); };
    api.status('The pattern runs at quarter speed. Freeze it, then measure across 10 wavelengths with the ruler.');
    api.onChange(); last = performance.now(); raf = requestAnimationFrame(tick);
  }
})();
