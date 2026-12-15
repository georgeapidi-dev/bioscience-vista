/* Light laboratory: the electromagnetic spectrum · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  var C = 3e8, H = 6.63e-34;
  // region: [name, min λ, max λ (m), uses, dangers, colour]
  var REG = [['Gamma rays', 1e-14, 1e-11, 'sterilising equipment, killing cancer cells, tracers', 'ionising: cell damage, mutations, cancer', '#7c3aed'],
    ['X-rays', 1e-11, 1e-8, 'medical images of bones, airport scanners', 'ionising: cell damage, mutations, cancer', '#6366f1'],
    ['Ultraviolet', 1e-8, 4e-7, 'detecting forged notes, sterilising water, sun tanning', 'sunburn, eye damage, skin cancer', '#8b5cf6'],
    ['Visible light', 4e-7, 7e-7, 'seeing, photography, optical fibres', 'very bright light damages the retina', '#22c55e'],
    ['Infrared', 7e-7, 1e-3, 'remote controls, thermal imaging, cooking, optical fibres', 'skin burns', '#ef4444'],
    ['Microwaves', 1e-3, 0.3, 'mobile phones, satellite communication, cooking', 'heating of body tissue at high power', '#f97316'],
    ['Radio waves', 0.3, 1e4, 'radio and TV broadcasting, communication', 'very little at normal levels', '#a16207']];
  LABS.emspectrum = {
    id: 'emspectrum', title: 'Light laboratory: the electromagnetic spectrum',
    tags: ['Physics', 'Light and waves', 'MYP 1–5', 'IGCSE', 'IB DP', 'A Level', 'Kenya CBE'],
    background: '<p>Visible light is one small part of the <b>electromagnetic (EM) spectrum</b>. All EM waves are transverse, can travel through a vacuum and travel at the same speed in a vacuum, <b>c = 3.0 × 10⁸ m/s</b>.</p>' +
      '<p>From longest wavelength (lowest frequency) to shortest: <b>radio, microwaves, infrared, visible, ultraviolet, X-rays, gamma rays</b>. The wave equation gives c = f λ, so frequency f = c ÷ λ. The energy of each photon is E = h f (h = 6.63 × 10⁻³⁴ J s), so shorter wavelengths carry more energy per photon, which is why UV, X-rays and gamma are <b>ionising</b> and harmful.</p>' +
      '<p>Different materials absorb, transmit or reflect different parts of the spectrum: glass transmits visible light but absorbs most UV; X-rays pass through soft tissue but are absorbed by bone.</p>',
    objectives: ['Place the seven regions of the EM spectrum in order of wavelength and frequency.', 'Calculate frequency from wavelength using c = f λ, and photon energy using E = h f.', 'Test which materials transmit each region.', 'Relate each region\'s properties to its uses and dangers.'],
    rq: 'How do frequency and energy change across the electromagnetic spectrum, and which materials do different waves pass through?',
    hypPrompt: 'Predict whether frequency increases or decreases as wavelength gets shorter, and which region is most dangerous. Explain.',
    hypothesis: { marks: 2, points: [
      { re: [/frequency.{0,30}increas|higher frequency/], marks: 1, ok: 'Frequency increases.', miss: 'Shorter wavelength means higher frequency.' },
      { re: [/gamma|x.?ray/], marks: 1, ok: 'Gamma/X-rays most dangerous.', miss: 'Gamma rays (highest energy, ionising) are most dangerous.' }] },
    variables: { iv: 'wavelength (region of the spectrum); material in the beam', dv: 'frequency, photon energy, and the percentage transmitted', cv: ['the same source intensity', 'the same thickness of material', 'speed c in a vacuum'] },
    apparatus: ['A tunable EM source and detector (simulation)', 'Samples: glass 5 mm, skin and soft tissue 3 cm, bone 1 cm, aluminium 1 mm, lead 5 mm, water 10 cm'],
    safety: ['Never look directly at UV lamps or lasers. Real X-ray and gamma sources are used only by trained staff.'],
    method: ['Move the wavelength slider and read the region, frequency and photon energy. Record one value in each region.', 'Choose a material and record the percentage transmitted at several wavelengths.', 'Plot frequency against wavelength (log scales).', 'Use your table to explain one use and one danger of each region.'],
    controls: [
      { id: 'lg', label: 'Wavelength (log₁₀ of λ in metres)', type: 'range', min: -13, max: 3, step: 0.25, value: -6.5, unit: '' },
      { id: 'mat', label: 'Material in the beam', type: 'select', value: 'none', options: [['none', 'Nothing (air)'], ['glass', 'Glass 5 mm'], ['tissue', 'Soft tissue 3 cm'], ['bone', 'Bone 1 cm'], ['al', 'Aluminium 1 mm'], ['pb', 'Lead 5 mm'], ['water', 'Water 10 cm']] }
    ],
    columns: [{ key: 'reg', label: 'Region', num: false, group: true }, { key: 'lamt', label: 'Wavelength', unit: 'm', num: false }, { key: 'lg', label: 'log₁₀ λ', dp: 2 }, { key: 'ft', label: 'Frequency', unit: 'Hz', num: false }, { key: 'Et', label: 'Photon energy', unit: 'J', num: false }, { key: 'mat', label: 'Material', num: false }, { key: 'tr', label: 'Transmitted', unit: '%', dp: 0 }],
    graph: { x: 'lg', y: 'tr', group: 'reg' },
    hints: ['f = c ÷ λ = 3.0 × 10⁸ ÷ λ.', 'E = h f = 6.63 × 10⁻³⁴ × f.', 'The order (long to short λ): radio, micro, IR, visible, UV, X, gamma ("Raging Martians Invaded Venus Using X-ray Guns").', 'X-rays: through tissue, stopped by bone and lead.'],
    analyse: [
      { id: 'f', q: 'Calculate the frequency of green light of wavelength 5.0 × 10⁻⁷ m.', marks: 2, lines: 2, number: { value: 6e14, tol: 0.02, unit: 'Hz', dp: 0, hint: 'f = 3.0 × 10⁸ ÷ 5.0 × 10⁻⁷.' } },
      { id: 'x', q: 'Use your transmission results to explain why X-rays are used to image broken bones.', marks: 3, lines: 4, points: [
        { re: [/tissue|skin|flesh|muscle/], marks: 1, ok: 'Pass through soft tissue.', miss: 'X-rays pass through soft tissue.' },
        { re: [/bone.{0,40}(absorb|stop|block)|absorb.{0,30}bone/], marks: 1, ok: 'Absorbed by bone.', miss: 'Bone absorbs them.' },
        { re: [/shadow|image|film|detector|contrast/], marks: 1, ok: 'Shadow on the detector.', miss: 'So bone shows as a shadow on the detector.' }] },
      { id: 'uv', q: 'Why is UV more harmful to skin than visible light? Use the idea of photon energy.', marks: 2, lines: 3, points: [
        { re: [/higher (frequency|energy)|more energy|shorter wavelength/], marks: 1, ok: 'Higher photon energy.', miss: 'UV photons have higher frequency and so more energy.' },
        { re: [/ionis|damage (dna|cells)|mutation|cancer/], marks: 1, ok: 'Damages DNA.', miss: 'Enough to damage DNA in skin cells (can cause cancer).' }] }
    ],
    evaluate: [{ id: 'ev', q: 'Microwave ovens and mobile phones both use microwaves. Why are phones much less of a heating risk?', marks: 2, lines: 3, points: [
      { re: [/power|intensity|watts?|less energy per second/], marks: 1, ok: 'Much lower power.', miss: 'Phones transmit at much lower power.' },
      { re: [/wavelength|frequency|water|absorb/], marks: 1, ok: 'Oven tuned to heat water.', miss: 'Ovens concentrate energy at a frequency absorbed strongly by water in food.' }] }],
    model: '<ul><li>Region boundaries are approximate (regions overlap in reality). Transmission values are simplified teaching values for the stated thicknesses, e.g. X-rays: soft tissue 70 %, bone 10 %, lead 0 %; glass blocks most UV; water absorbs infrared and microwaves.</li></ul>',
    setup: setup
  };
  function region(l) { for (var i = 0; i < REG.length; i++) if (l < REG[i][2]) return i; return REG.length - 1; }
  function trans(i, mat) {   // % transmitted, by region index
    var T = { none: [100, 100, 100, 100, 100, 100, 100], glass: [95, 90, 10, 92, 60, 95, 100], tissue: [90, 70, 0, 5, 2, 30, 90], bone: [80, 10, 0, 0, 0, 20, 90], al: [95, 85, 0, 0, 0, 0, 5], pb: [40, 0, 0, 0, 0, 0, 0], water: [95, 90, 30, 90, 0, 0, 40] };
    return T[mat][i];
  }
  function setup(api) {
    api.stage.innerHTML = '<svg viewBox="0 0 420 240" style="width:100%;height:auto;background:#0b1220;border-radius:12px" role="img" aria-label="The electromagnetic spectrum with a wave of the chosen wavelength" id="em-sv"></svg>';
    var sv = api.stage.querySelector('#em-sv'), ph = 0, raf = 0;
    function cur() { var v = api.vals(), l = Math.pow(10, v.lg), i = region(l), f = C / l; return { l: l, i: i, f: f, E: H * f, tr: trans(i, v.mat), mat: v.mat }; }
    function draw() {
      var s = cur(), h = '', x = function (lg) { return 20 + (3 - lg) / 16 * 380; };
      REG.forEach(function (r, i) { var a = x(Math.log10(r[2])), b = x(Math.log10(r[1])); h += '<rect x="' + a + '" y="20" width="' + (b - a) + '" height="34" fill="' + r[4] + '" opacity="' + (i === s.i ? 1 : .7) + '" stroke="#0b1220"/>'; });
      ['Radio', 'Micro', 'IR', 'Vis', 'UV', 'X', 'γ'].forEach(function (n, i) { var r = REG[6 - i]; h += '<text x="' + ((x(Math.log10(r[2])) + x(Math.log10(r[1]))) / 2) + '" y="42" font-size="10" fill="#fff" text-anchor="middle">' + n + '</text>'; });
      h += '<polygon points="' + x(api.vals().lg) + ',58 ' + (x(api.vals().lg) - 6) + ',70 ' + (x(api.vals().lg) + 6) + ',70" fill="#fff"/><text x="20" y="14" font-size="10" fill="#94a3b8">long wavelength, low frequency</text><text x="400" y="14" font-size="10" fill="#94a3b8" text-anchor="end">short wavelength, high frequency</text>';
      var wl = 18 + (api.vals().lg + 13) / 16 * 120, amp = 28, pts = [];
      for (var xx = 20; xx <= 210; xx += 2) pts.push(xx + ',' + (150 + amp * Math.sin((xx - ph) * 2 * Math.PI / wl)).toFixed(1));
      h += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + REG[s.i][5] + '" stroke-width="3"/>';
      if (s.mat !== 'none') h += '<rect x="212" y="105" width="16" height="90" fill="#94a3b8"/>';
      var a2 = amp * Math.sqrt(s.tr / 100), pts2 = []; for (var x2 = 230; x2 <= 330; x2 += 2) pts2.push(x2 + ',' + (150 + a2 * Math.sin((x2 - ph) * 2 * Math.PI / wl)).toFixed(1));
      h += '<polyline points="' + pts2.join(' ') + '" fill="none" stroke="' + REG[s.i][5] + '" stroke-width="3" opacity=".9"/><rect x="335" y="125" width="60" height="50" rx="6" fill="#1e293b" stroke="#64748b"/><text x="365" y="155" font-size="13" fill="#86efac" text-anchor="middle">' + s.tr + ' %</text><text x="365" y="190" font-size="10" fill="#cbd5e1" text-anchor="middle">detector</text>';
      h += '<text x="20" y="225" font-size="11" fill="#e5e7eb">' + REG[s.i][0] + ' uses: ' + REG[s.i][3] + '</text>';
      sv.innerHTML = h;
      api.readings([['Region', REG[s.i][0]], ['Wavelength', s.l.toExponential(2) + ' m'], ['Frequency', s.f.toExponential(2) + ' Hz'], ['Photon energy', s.E.toExponential(2) + ' J'], ['Transmitted', s.tr + ' %'], ['Danger', REG[s.i][4]]]);
    }
    function tick() { ph += 1.5; draw(); raf = requestAnimationFrame(tick); }
    api.actions([{ id: 'rec', label: '➕ Record', main: true, fn: function () { var s = cur(), names = { none: 'air', glass: 'glass 5 mm', tissue: 'soft tissue 3 cm', bone: 'bone 1 cm', al: 'aluminium 1 mm', pb: 'lead 5 mm', water: 'water 10 cm' }; api.record({ reg: REG[s.i][0], lamt: s.l.toExponential(2), lg: +api.vals().lg, ft: s.f.toExponential(2), Et: s.E.toExponential(2), mat: names[s.mat], tr: s.tr }); } }]);
    api.onShow = draw; api.status('Move the wavelength slider across the spectrum.'); raf = requestAnimationFrame(tick);
  }
})();
