/* Nuclear radiation laboratory: penetration, absorption and the inverse square law · BioScienceVista · by BioScienceVista (29 Nov 2026)
   15 Dec 2026 (George: match the Edexcel International A Level Physics core practical 15): a "lead sheets, choose the thickness" absorber
   for the absorption of gamma radiation by lead: I = I₀ e^(−μx), μ = 0.066 mm⁻¹ for cobalt-60 gamma (half-thickness about 10.5 mm). */
(function () {
  var LABS = window.LABS = window.LABS || {};
  // per source: counts per minute at 5 cm with no absorber (above background), and mass-thickness half-values
  var SRC = { am: ['Americium-241 (alpha)', 'α', 900], sr: ['Strontium-90 (beta)', 'β', 1200], co: ['Cobalt-60 (gamma)', 'γ', 300] };
  var ABS = { none: ['No absorber', 0], paper: ['Paper (0.1 mm)', 1], al1: ['Aluminium 1 mm', 2], al5: ['Aluminium 5 mm', 3], pb10: ['Lead 10 mm', 4], pb50: ['Lead 50 mm', 5], pbx: ['Lead sheets: choose the thickness', 6] };
  var MU = 0.066;   // mm⁻¹, linear attenuation coefficient of lead for cobalt-60 gamma (about 1.25 MeV)
  function trans(s, a, x) {   // fraction transmitted; x = lead thickness in mm for the variable lead absorber
    if (a === 6) return s === 'co' ? Math.exp(-MU * x) : x > 0 ? 0 : 1;
    var t = { am: [1, 0, 0, 0, 0, 0], sr: [1, 1, 0.45, 0.01, 0, 0], co: [1, 1, 0.99, 0.95, 0.55, 0.05] }; return t[s][a];
  }
  LABS.penetration = {
    id: 'penetration', title: 'Nuclear radiation laboratory: alpha, beta and gamma',
    tags: ['Physics', 'Nuclear physics', 'MYP 4–5', 'IGCSE', 'IB DP', 'A Level', 'Kenya CBE'],
    background: '<p>Unstable nuclei emit radiation. <b>Alpha (α)</b> particles are helium nuclei: strongly ionising but stopped by a sheet of paper or a few cm of air. <b>Beta (β⁻)</b> particles are fast electrons: moderately ionising, stopped by a few mm of aluminium. <b>Gamma (γ)</b> rays are electromagnetic waves: weakly ionising, reduced but not completely stopped by thick lead or concrete.</p>' +
      '<p>A Geiger–Müller tube and counter measure the <b>count rate</b>. There is always <b>background radiation</b> (rocks, cosmic rays, food), which must be measured and subtracted.</p>' +
      '<p>Gamma rays spread out from a point source, so their intensity falls with the <b>inverse square law</b>: double the distance and the count rate falls to a quarter.</p>' +
      '<p><b>Absorption of gamma radiation by lead.</b> Each millimetre of lead removes the same fraction of the gamma rays, so the corrected count rate falls <b>exponentially</b> with thickness x: C = C₀ e<sup>−μx</sup>, where μ is the <b>linear attenuation coefficient</b>. Taking logs, ln C = ln C₀ − μx, so a graph of ln (corrected count rate) against thickness is a straight line with gradient −μ. The <b>half-thickness</b> x½ = ln 2 ÷ μ is the thickness of lead that halves the count rate.</p>',
    objectives: ['Measure and subtract background radiation.', 'Identify alpha, beta and gamma from what absorbs them.', 'Test the inverse square law for gamma radiation.', 'Relate penetration to ionisation and to uses and safety.', 'Investigate the absorption of gamma radiation by lead: find the attenuation coefficient μ and the half-thickness.'],
    rq: 'How can we identify the type of radiation from a source using absorbers, and how does count rate change with distance?',
    hypPrompt: 'Predict which absorber stops each type of radiation.',
    hypothesis: { marks: 3, points: [
      { re: [/alpha.{0,40}paper|paper.{0,40}alpha/], marks: 1, ok: 'Alpha: paper.', miss: 'Alpha is stopped by paper.' },
      { re: [/beta.{0,40}alumin|alumin.{0,40}beta/], marks: 1, ok: 'Beta: aluminium.', miss: 'Beta is stopped by a few mm of aluminium.' },
      { re: [/gamma.{0,40}(lead|concrete)|lead.{0,40}gamma/], marks: 1, ok: 'Gamma: reduced by lead.', miss: 'Gamma is reduced by thick lead.' }] },
    variables: { iv: 'absorber material and thickness; distance from source', dv: 'count rate (counts per minute)', cv: ['the same source', 'counting time 1 minute', 'subtract the same background count'] },
    apparatus: ['Sealed sources: Am-241, Sr-90, Co-60 (teacher only)', 'Geiger–Müller tube and counter', 'Absorbers: paper, aluminium sheets, lead blocks', 'Metre rule and holder', 'Tongs'],
    safety: ['Sources are handled by the teacher with tongs, never pointed at anyone, and returned to their lead box straight away.', 'Keep as far away as possible and work quickly (time, distance, shielding).'],
    method: ['With no source, press <b>Count for 1 minute</b> to measure background. Record.', 'Choose a source at 5 cm and count with each absorber.', 'Subtract background to get the corrected count rate.', 'With the gamma source and no absorber, count at 5, 10, 15, 20 cm and test the inverse square law.', '<b>Absorption of gamma by lead:</b> choose Cobalt-60 and <b>Lead sheets: choose the thickness</b>. Keep the distance at 5 cm. Count for 1 minute at 0, 2, 4 … 30 mm of lead, three times each, and subtract background.', 'Plot ln (corrected count rate) against lead thickness: the gradient is −μ. Calculate the half-thickness ln 2 ÷ μ.'],
    controls: [
      { id: 'src', label: 'Source', type: 'select', value: 'none', options: [['none', 'No source (background)']].concat(Object.keys(SRC).map(function (k) { return [k, SRC[k][0]]; })) },
      { id: 'abs', label: 'Absorber', type: 'select', value: 'none', options: Object.keys(ABS).map(function (k) { return [k, ABS[k][0]]; }) },
      { id: 'd', label: 'Distance from source', type: 'range', min: 5, max: 30, step: 5, value: 5, unit: 'cm' },
      { id: 'x', label: 'Lead thickness (lead sheets only)', type: 'range', min: 0, max: 30, step: 2, value: 0, unit: 'mm' }
    ],
    columns: [{ key: 'src', label: 'Source', num: false, group: true }, { key: 'abs', label: 'Absorber', num: false }, { key: 'd', label: 'Distance', unit: 'cm', dp: 0 }, { key: 'x', label: 'Lead thickness', unit: 'mm', dp: 0 }, { key: 'n', label: 'Count', unit: 'per min', dp: 0 }, { key: 'c', label: 'Corrected count', unit: 'per min', dp: 0 }, { key: 'lnc', label: 'ln (corrected count)', dp: 2 }],
    graph: { x: 'd', y: 'c', group: 'src' },
    hints: ['Corrected count = count − background (about 20 per minute).', 'If paper stops it: alpha. If 5 mm aluminium stops it: beta. If only thick lead reduces it: gamma.', 'Inverse square: count × distance² should be roughly constant for gamma.', 'Alpha cannot travel more than a few cm in air, so it is not detected at 10 cm or more.', 'Gamma and lead: in 4 Results choose Lead thickness on the x-axis and ln (corrected count) on the y-axis. Gradient = −μ; half-thickness = 0.693 ÷ μ.'],
    analyse: [
      { id: 'id', q: 'Use your results to identify the radiation from each source, giving the evidence.', marks: 3, lines: 5, points: [
        { re: [/americium.{0,60}alpha|alpha.{0,60}(paper|americium)/], marks: 1, ok: 'Am-241: alpha.', miss: 'Americium: stopped by paper, so alpha.' },
        { re: [/strontium.{0,60}beta|beta.{0,60}(alumin|strontium)/], marks: 1, ok: 'Sr-90: beta.', miss: 'Strontium: passes paper, stopped by 5 mm aluminium, so beta.' },
        { re: [/cobalt.{0,60}gamma|gamma.{0,60}(lead|cobalt)/], marks: 1, ok: 'Co-60: gamma.', miss: 'Cobalt: only reduced by lead, so gamma.' }] },
      { id: 'mu', q: 'Use the gradient of your graph of ln (corrected count rate) against lead thickness to find the linear attenuation coefficient μ of lead, in mm⁻¹.', marks: 3, lines: 3, number: { value: 0.066, tol: 0.15, unit: 'mm⁻¹', dp: 3, hint: 'Gradient = −μ. Draw the best straight line and use a large triangle.' } },
      { id: 'half', q: 'Calculate the half-thickness of lead for these gamma rays (x½ = ln 2 ÷ μ).', marks: 2, lines: 2, number: { value: 10.5, tol: 0.15, unit: 'mm', dp: 1, hint: 'x½ = 0.693 ÷ μ.' } },
      { id: 'isq', q: 'For gamma at 10 cm the corrected count is 75 per minute. Predict the corrected count at 20 cm.', marks: 2, lines: 2, number: { value: 18.75, tol: 0.08, unit: 'counts per min', dp: 0, hint: 'Double the distance: one quarter of the count rate.' } }
    ],
    evaluate: [{ id: 'ev', q: 'Why should each count be repeated and averaged, and why measure background more than once?', marks: 2, lines: 3, points: [
      { re: [/random/], marks: 1, ok: 'Decay is random.', miss: 'Radioactive decay is random, so counts vary.' },
      { re: [/average|mean|reliab|more accurate/], marks: 1, ok: 'Average for reliability.', miss: 'Averaging repeated counts gives a more reliable value.' }] }],
    model: '<ul><li>Background 20 counts per minute (Poisson). Counts at 5 cm: Am-241 900, Sr-90 1200, Co-60 300 per minute above background (typical school sources and GM tube).</li><li>Alpha: range in air about 4 cm (so nothing beyond 5 cm), stopped by paper. Beta: 45 % through 1 mm Al, 1 % through 5 mm Al. Gamma: 55 % through 10 mm lead, 5 % through 50 mm lead; inverse square with distance.</li><li>Lead sheets of chosen thickness: cobalt-60 gamma transmitted fraction e<sup>−0.066x</sup> (x in mm; half-thickness about 10.5 mm); alpha and beta are stopped by any lead.</li></ul>',
    setup: setup
  };
  function setup(api) {
    var last = null, clicks = [];
    api.stage.innerHTML = '<svg viewBox="0 0 420 220" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="A radioactive source, an absorber and a Geiger-Müller tube" id="pn-sv"></svg>';
    var sv = api.stage.querySelector('#pn-sv');
    function pois(l) { if (l > 60) return Math.max(0, Math.round(l + Math.sqrt(l) * gauss())); var L = Math.exp(-l), k = 0, p = 1; do { k++; p *= Math.random(); } while (p > L); return k - 1; }
    function gauss() { var u = 0; while (!u) u = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); }
    function rate() { var v = api.vals(); if (v.src === 'none') return 20; var s = SRC[v.src], a = ABS[v.abs][1], r = s[2] * trans(v.src, a, v.x) * Math.pow(5 / v.d, 2); if (v.src === 'am' && v.d > 4) r = 0; if (v.src === 'sr') r *= Math.exp(-(v.d - 5) / 60); return 20 + r; }
    function draw() {
      var v = api.vals(), x = 60 + v.d * 9, h = '<rect x="14" y="93" width="42" height="44" rx="6" fill="url(#vg-metal)" filter="url(#vg-shadow)"/>' + (v.src === 'none' ? '' : '<g filter="url(#vg-shadow)"><circle cx="35" cy="115" r="14" fill="#facc15" stroke="#a16207"/><path d="M35 115 L28.7 104.1 A12.6 12.6 0 0 1 41.3 104.1 Z" fill="#0f172a"/><path d="M35 115 L47.6 115.0 A12.6 12.6 0 0 1 41.3 125.9 Z" fill="#0f172a"/><path d="M35 115 L28.7 125.9 A12.6 12.6 0 0 1 22.4 115.0 Z" fill="#0f172a"/><circle cx="35" cy="115" r="3.1" fill="#facc15" stroke="#0f172a" stroke-width="1.5"/></g>') + '<text x="35" y="150" font-size="10" text-anchor="middle">' + (v.src === 'none' ? 'no source' : SRC[v.src][1]) + '</text>';
      if (v.abs !== 'none' && !(v.abs === 'pbx' && !v.x)) { var a = ABS[v.abs][1], col = a === 1 ? '#fef9c3' : a <= 3 ? '#cbd5e1' : '#475569', w = a === 1 ? 2 : a === 2 ? 3 : a === 3 ? 8 : a === 4 ? 12 : a === 6 ? Math.max(2, v.x) : 30; h += '<rect x="' + (55 + (x - 55) / 2 - w / 2) + '" y="70" width="' + w + '" height="90" fill="' + col + '" stroke="#334155"/>'; }
      h += '<rect x="' + x + '" y="105" width="110" height="20" rx="10" fill="url(#vg-metal)" stroke="#334155" filter="url(#vg-shadow)"/><circle cx="' + (x + 4) + '" cy="115" r="7" fill="#0f172a" opacity=".8"/><text x="' + (x + 55) + '" y="145" font-size="10" text-anchor="middle">GM tube at ' + v.d + ' cm</text>';
      h += '<rect x="300" y="20" width="110" height="50" rx="6" fill="#0f172a"/><text x="355" y="52" fill="#86efac" font-size="18" text-anchor="middle" font-family="monospace">' + (last ? last.n : '—') + '</text><text x="355" y="84" font-size="10" text-anchor="middle">counts in 1 min</text>';
      sv.innerHTML = h;
    }
    api.actions([
      { id: 'c', label: '⏱ Count for 1 minute', main: true, fn: function () { var n = pois(rate()); last = { n: n }; draw(); api.readings([['Count', n + ' per min'], ['Background (typical)', '20 per min'], ['Corrected', Math.max(0, n - 20) + ' per min']]); api.status('Counted for one minute.'); } },
      { id: 'rec', label: '➕ Record', fn: function () { if (!last) { api.status('Count first.'); return; } var v = api.vals(); var c = Math.max(0, last.n - 20); api.record({ src: v.src === 'none' ? 'background' : SRC[v.src][0], abs: v.abs === 'pbx' ? 'Lead ' + v.x + ' mm' : ABS[v.abs][0], d: v.d, x: v.abs === 'pbx' ? v.x : (v.abs === 'pb10' ? 10 : v.abs === 'pb50' ? 50 : 0), n: last.n, c: c, lnc: c > 0 ? +Math.log(c).toFixed(2) : null }); } }
    ]);
    api.onChange = function () { last = null; draw(); }; api.onShow = draw; api.status('Measure background first: no source, then Count.'); draw();
  }
})();
