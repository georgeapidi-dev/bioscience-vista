/* Cell division laboratory: mitotic index in an onion root tip · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  // fraction of time in each stage of a 20-hour onion root-tip cycle (teaching values): interphase, prophase, metaphase, anaphase, telophase
  var ST = [['Interphase', 0.86], ['Prophase', 0.08], ['Metaphase', 0.025], ['Anaphase', 0.015], ['Telophase', 0.02]];
  LABS.mitosis = {
    id: 'mitosis', title: 'Cell division laboratory: counting cells in mitosis (mitotic index)',
    tags: ['Biology', 'Cell division', 'MYP 4–5', 'IGCSE', 'IB DP', 'A Level', 'Kenya CBE'],
    background: '<p>In the <b>cell cycle</b>, a cell spends most of its time in <b>interphase</b> (growing, copying its DNA). In <b>mitosis</b> the copied chromosomes are separated into two identical nuclei: <b>prophase</b> (chromosomes condense), <b>metaphase</b> (they line up at the equator), <b>anaphase</b> (chromatids pulled to the poles) and <b>telophase</b> (two nuclei form), followed by cytokinesis.</p>' +
      '<p>Root tips grow fast, so they contain many dividing cells. A squashed, stained root tip shows cells at every stage. The <b>mitotic index</b> = number of cells in mitosis ÷ total number of cells. Because a random sample catches each stage in proportion to its length, <b>time in a stage ≈ (fraction of cells in that stage) × cell-cycle time</b>.</p>' +
      '<p>Rapid, uncontrolled division (a high mitotic index) is a feature of tumours.</p>',
    objectives: ['Identify interphase and the four stages of mitosis.', 'Count cells in a field of view and calculate the mitotic index.', 'Estimate how long each stage lasts.', 'Compare the tip of the root with cells further back, and the effect of temperature.'],
    rq: 'What proportion of cells in a root tip are dividing, and how long does each stage of mitosis last?',
    hypPrompt: 'Predict whether you will see more cells in interphase or in metaphase. Explain.',
    hypothesis: { marks: 2, points: [
      { re: [/interphase/], marks: 1, ok: 'Mostly interphase.', miss: 'Say which you will see most (interphase).' },
      { re: [/longest|most time|longer|short|quick/], marks: 1, ok: 'Interphase lasts longest.', miss: 'Explain: cells spend most of the cycle in interphase.' }] },
    variables: { iv: 'position in the root (tip or 5 mm back); temperature of growth', dv: 'numbers of cells in each stage; mitotic index', cv: ['the same staining and squash method', 'the same magnification (×400)', 'count every cell in the field of view'] },
    apparatus: ['Garlic or onion root tips grown in water', 'Hydrochloric acid (1 mol/dm³, 60 °C) to soften', 'Toluidine blue or acetic orcein stain', 'Microscope slides, coverslips, mounted needle', 'Light microscope (×400)'],
    safety: ['Hydrochloric acid is an irritant: goggles, warm in a water bath, never with a flame.', 'Stains can mark skin and clothes: wear gloves.'],
    method: ['Choose the region and temperature, then press <b>New field of view</b>.', 'Click each cell to choose its stage, or press <b>Count automatically</b> to check your counts.', 'Record the number in each stage for the field of view.', 'Count three fields of view and calculate the mitotic index.', 'Estimate the time in each stage, assuming a 20-hour cell cycle.'],
    controls: [
      { id: 'reg', label: 'Region', type: 'select', value: 'tip', options: [['tip', 'Root tip (0–2 mm)'], ['back', '5 mm behind the tip']] },
      { id: 'T', label: 'Growth temperature', type: 'select', value: '20', options: [['10', '10 °C'], ['20', '20 °C'], ['30', '30 °C']] }
    ],
    columns: [{ key: 'cond', label: 'Region and temperature', num: false, group: true }, { key: 'field', label: 'Field', dp: 0 }, { key: 'inter', label: 'Interphase', dp: 0 }, { key: 'pro', label: 'Prophase', dp: 0 }, { key: 'meta', label: 'Metaphase', dp: 0 }, { key: 'ana', label: 'Anaphase', dp: 0 }, { key: 'telo', label: 'Telophase', dp: 0 }, { key: 'mi', label: 'Mitotic index', dp: 3 }],
    graph: { x: 'field', y: 'mi', group: 'cond' },
    hints: ['Mitotic index = (prophase + metaphase + anaphase + telophase) ÷ total cells.', 'Time in a stage = (cells in that stage ÷ total cells) × 20 hours.', 'Metaphase: chromosomes in a line across the middle. Anaphase: two V-shaped groups moving apart.', 'Further from the tip, cells are elongating, not dividing.'],
    analyse: [
      { id: 'mi', q: 'Using all your root-tip fields at 20 °C, calculate the mitotic index.', marks: 2, lines: 2, number: { value: function (c) { var r = c.trials.filter(function (t) { return t.cond === 'tip, 20 °C'; }); if (!r.length) return 0.14; var d = 0, n = 0; r.forEach(function (t) { d += t.pro + t.meta + t.ana + t.telo; n += t.inter + t.pro + t.meta + t.ana + t.telo; }); return d / n; }, tol: 0.08, unit: '', dp: 3, hint: 'Add all the dividing cells and divide by all the cells.' } },
      { id: 'time', q: 'Estimate how long metaphase lasts in a 20-hour cell cycle. Show your method.', marks: 2, lines: 3, points: [
        { re: [/\d/], marks: 1, ok: 'A value calculated.', miss: 'Use your counts: (metaphase cells ÷ total) × 20 h.' },
        { re: [/0\.[3-7]\d? ?h|[2-4]\d ?min/], marks: 1, ok: 'About 0.5 h (30 min).', miss: 'It should come to about 0.5 h (30 minutes).' }] },
      { id: 'back', q: 'Compare the mitotic index at the tip and 5 mm back. Explain.', marks: 2, lines: 3, points: [
        { re: [/tip.{0,40}(higher|more|greater)|back.{0,40}(lower|fewer|less)/], marks: 1, ok: 'Higher at the tip.', miss: 'The tip has a higher mitotic index.' },
        { re: [/meristem|growth|elongat|differentiat|dividing region/], marks: 1, ok: 'Meristem at the tip.', miss: 'The tip is the meristem (dividing zone); further back cells elongate and differentiate.' }] }
    ],
    evaluate: [{ id: 'ev', q: 'Give two reasons why your estimate of the time in each stage may be inaccurate.', marks: 2, lines: 3, points: [
      { re: [/small sample|few cells|more fields|one field/], marks: 1, ok: 'Small sample.', miss: 'Too few cells counted.' },
      { re: [/hard to identify|boundary|late prophase|early anaphase|overlap|ambig|between stages/], marks: 1, ok: 'Stages hard to tell apart.', miss: 'Some cells are between stages and are hard to classify.' }] }],
    model: '<ul><li>Teaching values for onion root-tip meristem at 20 °C with a 20-hour cycle: interphase 86 %, prophase 8 %, metaphase 2.5 %, anaphase 1.5 %, telophase 2 %. At 10 °C the fraction dividing is about 60 % of that at 20 °C; at 30 °C about 130 %. 5 mm back, only about 10 % of the tip value.</li><li>Each field contains 40–60 cells, sampled at random.</li></ul>',
    setup: setup
  };
  function setup(api) {
    var cells = [], fieldN = 0, auto = false;
    api.stage.innerHTML = '<svg viewBox="0 0 420 300" style="width:100%;height:auto;background:#fdf2f8;border-radius:12px" role="img" aria-label="A microscope field of view of root-tip cells at different stages" id="mt-sv"></svg>';
    var sv = api.stage.querySelector('#mt-sv'), COL = ['#64748b', '#2563eb', '#16a34a', '#dc2626', '#9333ea'];
    function probs() { var v = api.vals(), f = (v.reg === 'tip' ? 1 : 0.1) * ({ 10: 0.6, 20: 1, 30: 1.3 })[v.T], div = 0.14 * f, p = ST.map(function (s, i) { return i ? s[1] / 0.14 * div : 1 - div; }); return p; }
    function field() { var p = probs(), n = 40 + Math.floor(Math.random() * 21); cells = []; for (var i = 0; i < n; i++) { var r = Math.random(), a = 0, k = 0; for (; k < 5; k++) { a += p[k]; if (r < a) break; } cells.push({ s: Math.min(k, 4), g: -1 }); } fieldN++; auto = false; draw(); }
    function cellSvg(c, x, y, w, hgt) {
      var h = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hgt + '" rx="4" fill="url(#vg-pinkcell)" stroke="#9d174d" stroke-width="1.2"/>', cx = x + w / 2, cy = y + hgt / 2;
      if (c.s === 0) h += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (hgt / 4) + '" fill="#be185d" opacity=".6"/><circle cx="' + cx + '" cy="' + cy + '" r="2" fill="#831843"/>';
      if (c.s === 1) for (var i = 0; i < 5; i++) h += '<path d="M' + (cx - 6 + i * 3) + ' ' + (cy - 6) + ' q 3 6 0 12" stroke="#831843" stroke-width="2" fill="none"/>';
      if (c.s === 2) h += '<line x1="' + cx + '" y1="' + (y + 4) + '" x2="' + cx + '" y2="' + (y + hgt - 4) + '" stroke="#831843" stroke-width="4"/>';
      if (c.s === 3) h += '<path d="M' + (cx - 10) + ' ' + (cy - 7) + ' l -4 7 l 4 7 M' + (cx + 10) + ' ' + (cy - 7) + ' l 4 7 l -4 7" stroke="#831843" stroke-width="2.5" fill="none"/>';
      if (c.s === 4) h += '<circle cx="' + (x + w / 4) + '" cy="' + cy + '" r="5" fill="#be185d"/><circle cx="' + (x + 3 * w / 4) + '" cy="' + cy + '" r="5" fill="#be185d"/><line x1="' + cx + '" y1="' + y + '" x2="' + cx + '" y2="' + (y + hgt) + '" stroke="#9d174d" stroke-dasharray="2 2"/>';
      if (c.g >= 0 || auto) h += '<rect x="' + (x + 1) + '" y="' + (y + 1) + '" width="' + (w - 2) + '" height="' + (hgt - 2) + '" fill="none" stroke="' + COL[auto ? c.s : c.g] + '" stroke-width="3"/>';
      if (c.g >= 0 && c.g !== c.s && auto) h += '<text x="' + (x + 3) + '" y="' + (y + 11) + '" font-size="10" fill="#dc2626">✗</text>';
      return h;
    }
    function counts(key) { var k = [0, 0, 0, 0, 0]; cells.forEach(function (c) { var s = key === 'g' ? c.g : c.s; if (s >= 0) k[s]++; }); return k; }
    function draw() {
      var cols = 10, w = 40, hgt = 34, h = '<circle cx="210" cy="150" r="148" fill="none" stroke="#111827" stroke-width="6"/>';
      cells.forEach(function (c, i) { h += '<g data-i="' + i + '" style="cursor:pointer">' + cellSvg(c, 10 + (i % cols) * w, 30 + Math.floor(i / cols) * hgt, w, hgt) + '</g>'; });
      sv.innerHTML = h;
      sv.querySelectorAll('[data-i]').forEach(function (g) { g.onclick = function () { var c = cells[+g.dataset.i]; c.g = (c.g + 1) % 5; draw(); }; });
      var k = counts('g'), tot = cells.length, done = cells.filter(function (c) { return c.g >= 0; }).length;
      api.readings([['Field', fieldN], ['Cells', tot], ['Classified', done + ' / ' + tot]].concat(ST.map(function (s, i) { return [s[0] + ' (yours)', k[i]]; })));
    }
    api.actions([
      { id: 'f', label: '🔬 New field of view', main: true, fn: function () { field(); api.status('Click a cell to cycle its stage: grey interphase, blue prophase, green metaphase, red anaphase, purple telophase.'); } },
      { id: 'a', label: '✔ Count automatically (check)', fn: function () { if (!cells.length) return; auto = true; var wrong = cells.filter(function (c) { return c.g >= 0 && c.g !== c.s; }).length; draw(); api.status('Correct stages shown. ' + (wrong ? wrong + ' of your labels were wrong (✗).' : 'Your labels all match.')); } },
      { id: 'rec', label: '➕ Record this field', fn: function () { if (!cells.length) { api.status('Open a field of view first.'); return; } var k = counts('s'), v = api.vals(); api.record({ cond: (v.reg === 'tip' ? 'tip' : '5 mm back') + ', ' + v.T + ' °C', field: fieldN, inter: k[0], pro: k[1], meta: k[2], ana: k[3], telo: k[4], mi: +((k[1] + k[2] + k[3] + k[4]) / cells.length).toFixed(3) }); } }
    ]);
    api.onChange = function () { cells = []; fieldN = 0; draw(); }; api.onShow = draw; api.status('Open a field of view.'); draw();
  }
})();
