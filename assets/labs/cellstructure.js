/* Cell structure laboratory: organelles, cell types and real size · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  // organelle: [name, function, in animal, in plant, in bacterium]
  var ORG = {
    nucleus: ['Nucleus', 'contains DNA (chromosomes) that controls the cell', 1, 1, 0], membrane: ['Cell membrane', 'controls what enters and leaves the cell', 1, 1, 1],
    cyto: ['Cytoplasm', 'jelly where most chemical reactions happen', 1, 1, 1], mito: ['Mitochondrion', 'site of aerobic respiration, releasing energy (ATP)', 1, 1, 0],
    ribo: ['Ribosomes', 'make proteins', 1, 1, 1], wall: ['Cell wall', 'cellulose (plants) or peptidoglycan (bacteria); supports the cell and stops it bursting', 0, 1, 1],
    chloro: ['Chloroplast', 'absorbs light for photosynthesis (contains chlorophyll)', 0, 1, 0], vac: ['Permanent vacuole', 'filled with cell sap; keeps the cell turgid', 0, 1, 0],
    plasmid: ['Plasmid', 'small ring of extra DNA in bacteria', 0, 0, 1], dna: ['Circular chromosome (nucleoid)', 'bacterial DNA, free in the cytoplasm', 0, 0, 1], flag: ['Flagellum', 'whip-like tail for movement', 0, 0, 1]
  };
  // cell: [name, real length μm, type key]
  var CELLS = { cheek: ['Human cheek cell', 60, 'animal'], leaf: ['Leaf palisade cell', 80, 'plant'], ecoli: ['E. coli bacterium', 2, 'bacterium'], rbc: ['Red blood cell', 7.5, 'animal (no nucleus)'], root: ['Root hair cell', 250, 'plant (no chloroplasts)'] };
  LABS.cellstructure = {
    id: 'cellstructure', title: 'Cell structure laboratory: organelles, cell types and real size',
    tags: ['Biology', 'Cells', 'MYP 1–5', 'IGCSE', 'IB DP', 'A Level', 'Kenya CBE'],
    background: '<p>All living things are made of cells. <b>Eukaryotic</b> cells (animals, plants, fungi) have a nucleus and membrane-bound organelles such as mitochondria. <b>Prokaryotic</b> cells (bacteria) are much smaller, have no nucleus (their DNA is a circular chromosome, often with plasmids) and no mitochondria or chloroplasts.</p>' +
      '<p>Plant cells also have a <b>cellulose cell wall</b>, a <b>permanent vacuole</b> and (in green parts) <b>chloroplasts</b>. <b>Specialised cells</b> are adapted to their function: red blood cells have no nucleus (more room for haemoglobin); root hair cells have a long extension and no chloroplasts.</p>' +
      '<p>Real size is found from an image: <b>actual size = image size ÷ magnification</b>. Remember 1 mm = 1000 μm.</p>',
    objectives: ['Identify organelles and state their functions.', 'Compare animal, plant and bacterial cells.', 'Explain how specialised cells are adapted.', 'Calculate the actual size of a cell from an image and its magnification.'],
    rq: 'How do the structures in animal, plant and bacterial cells differ, and how big are cells really?',
    hypPrompt: 'Predict three structures found in a leaf cell but not in a cheek cell, and say which cell type you expect to be smallest.',
    hypothesis: { marks: 2, points: [
      { re: [/wall/], marks: 0.5, ok: 'Cell wall.', miss: 'Include the cell wall.' }, { re: [/chloroplast/], marks: 0.5, ok: 'Chloroplasts.', miss: 'Include chloroplasts.' },
      { re: [/vacuole/], marks: 0.5, ok: 'Vacuole.', miss: 'Include the permanent vacuole.' }, { re: [/bacteri|prokaryot|e\.? ?coli/], marks: 0.5, ok: 'Bacteria smallest.', miss: 'Bacteria are the smallest.' }] },
    variables: { iv: 'the cell', dv: 'structures present; image size (mm) and actual size (μm)', cv: ['measure the longest length', 'use the stated magnification'] },
    apparatus: ['Labelled micrograph-style diagrams (this simulation)', 'Ruler (mm)', 'In the lab: light microscope, methylene blue (cheek cells), iodine (onion cells)'],
    safety: ['Cheek cells: use a clean cotton bud once only and put it in disinfectant.', 'Stains can mark skin: wear gloves.'],
    method: ['Choose a cell. Click each structure you can see to identify it.', 'Press <b>Measure</b> to read the image length with a ruler and the magnification.', 'Calculate the actual size and press <b>Record</b>.', 'Complete a table showing which structures each cell has.'],
    controls: [{ id: 'cell', label: 'Cell', type: 'select', value: 'cheek', options: Object.keys(CELLS).map(function (k) { return [k, CELLS[k][0]]; }) }],
    columns: [{ key: 'cell', label: 'Cell', num: false }, { key: 'type', label: 'Type', num: false, group: true }, { key: 'img', label: 'Image length', unit: 'mm', dp: 0 }, { key: 'mag', label: 'Magnification', dp: 0 }, { key: 'real', label: 'Actual length', unit: 'μm', dp: 1 }, { key: 'has', label: 'Structures seen', num: false }],
    graph: { x: 'mag', y: 'real' },
    hints: ['Actual size = image size ÷ magnification. Convert mm to μm by × 1000.', 'Bacteria: no nucleus, no mitochondria, no chloroplasts; may have plasmids and a flagellum.', 'Mitochondria and ribosomes are too small to see clearly with a light microscope.'],
    analyse: [
      { id: 'size', q: 'An image of a palisade cell is 64 mm long at × 800 magnification. Calculate its actual length in μm.', marks: 2, lines: 2, number: { value: 80, tol: 0.01, unit: 'μm', dp: 0, hint: '64 mm = 64 000 μm; 64 000 ÷ 800.' } },
      { id: 'cmp', q: 'Give three differences between a bacterial cell and a plant cell.', marks: 3, lines: 4, points: [
        { re: [/nucleus/], marks: 1, ok: 'No nucleus in bacteria.', miss: 'Bacteria have no nucleus.' },
        { re: [/mitochondri|chloroplast|membrane.?bound/], marks: 1, ok: 'No mitochondria or chloroplasts.', miss: 'Bacteria have no mitochondria or chloroplasts.' },
        { re: [/plasmid|circular|smaller|size|flagell|peptidoglycan/], marks: 1, ok: 'Plasmids, size or wall material.', miss: 'Bacteria have plasmids, are much smaller, or have a non-cellulose wall.' }] },
      { id: 'adapt', q: 'Explain how a red blood cell and a root hair cell are each adapted to their function.', marks: 2, lines: 4, points: [
        { re: [/no nucleus.{0,40}(haemoglobin|oxygen)|haemoglobin|biconcave/], marks: 1, ok: 'Red blood cell.', miss: 'RBC: no nucleus and a biconcave shape, more haemoglobin, larger surface area.' },
        { re: [/surface area|long|extension|hair/], marks: 1, ok: 'Root hair cell.', miss: 'Root hair: long extension increases surface area for water and mineral uptake.' }] }
    ],
    evaluate: [{ id: 'ev', q: 'Why can you not see ribosomes in a cheek cell with a school light microscope?', marks: 2, lines: 3, points: [
      { re: [/too small|tiny|25 ?nm|nanometre/], marks: 1, ok: 'Too small.', miss: 'Ribosomes are about 25 nm across, far too small.' },
      { re: [/resolution|resolv|electron microscope/], marks: 1, ok: 'Resolution.', miss: 'A light microscope cannot resolve objects smaller than about 0.2 μm; an electron microscope is needed.' }] }],
    model: '<ul><li>Typical sizes: cheek cell 60 μm, palisade cell 80 μm, E. coli 2 μm, red blood cell 7.5 μm, root hair cell (with hair) 250 μm. Images drawn with a chosen magnification so the image is 40–90 mm long.</li></ul>',
    setup: setup
  };
  function setup(api) {
    var found = {}, meas = null;
    api.stage.innerHTML = '<svg viewBox="0 0 420 280" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="A cell diagram with clickable organelles" id="cs-sv"></svg>';
    var sv = api.stage.querySelector('#cs-sv');
    function parts(k) {
      var t = CELLS[k][2], p = [];
      if (t.indexOf('bacterium') === 0) return [['wall', '<rect x="90" y="110" width="240" height="80" rx="40" fill="#fde68a" stroke="#a16207" stroke-width="6"/>'], ['membrane', '<rect x="98" y="118" width="224" height="64" rx="32" fill="none" stroke="#92400e" stroke-width="2"/>'], ['cyto', '<rect x="140" y="170" width="20" height="8" fill="none"/>'], ['dna', '<path d="M170 140 q20 -20 40 0 q20 20 40 0 q-10 25 -40 10 q-30 15 -40 -10" fill="none" stroke="#1d4ed8" stroke-width="4"/>'], ['plasmid', '<circle cx="280" cy="160" r="9" fill="none" stroke="#7c3aed" stroke-width="3"/>'], ['ribo', '<g fill="#475569"><circle cx="130" cy="140" r="3"/><circle cx="140" cy="160" r="3"/><circle cx="295" cy="135" r="3"/></g>'], ['flag', '<path d="M330 150 q20 -20 40 0 t40 0" fill="none" stroke="#a16207" stroke-width="4"/>']];
      var plant = t.indexOf('plant') === 0, rbc = k === 'rbc', root = k === 'root';
      if (plant) p.push(['wall', root ? '<path d="M60 90 L230 90 L230 120 L400 120 L400 150 L230 150 L230 200 L60 200 Z" fill="#dcfce7" stroke="#15803d" stroke-width="7"/>' : '<rect x="110" y="40" width="200" height="220" fill="#dcfce7" stroke="#15803d" stroke-width="8"/>']);
      if (rbc) p.push(['membrane', '<ellipse cx="210" cy="150" rx="110" ry="90" fill="#fca5a5" stroke="#b91c1c" stroke-width="3"/><ellipse cx="210" cy="150" rx="50" ry="40" fill="#fecaca"/>']);
      else p.push(['membrane', plant ? (root ? '<path d="M66 96 L236 96 L236 126 L394 126 L394 144 L236 144 L236 194 L66 194 Z" fill="none" stroke="#166534" stroke-width="2"/>' : '<rect x="118" y="48" width="184" height="204" fill="none" stroke="#166534" stroke-width="2"/>') : '<path d="M90 150 q10 -90 120 -100 q120 0 130 100 q-10 90 -130 100 q-110 0 -120 -100" fill="#fce7f3" stroke="#9d174d" stroke-width="3"/>']);
      if (plant) p.push(['vac', root ? '<rect x="80" y="110" width="130" height="70" rx="20" fill="#bfdbfe"/>' : '<rect x="140" y="80" width="140" height="130" rx="30" fill="#bfdbfe"/>']);
      if (!rbc) p.push(['nucleus', '<circle cx="' + (plant ? (root ? 200 : 160) : 200) + '" cy="' + (plant ? (root ? 165 : 230) : 140) + '" r="' + (plant ? 14 : 28) + '" fill="#a78bfa" stroke="#5b21b6" stroke-width="2"/>']);
      if (k === 'leaf') p.push(['chloro', '<g fill="#22c55e" stroke="#166534">' + [[130, 65], [290, 70], [128, 140], [292, 150], [130, 200], [290, 225], [210, 62]].map(function (q) { return '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="9" ry="5"/>'; }).join('') + '</g>']);
      if (!rbc) p.push(['mito', '<g fill="#fb923c" stroke="#9a3412">' + (plant ? '<ellipse cx="' + (root ? 100 : 280) + '" cy="' + (root ? 190 : 235) + '" rx="8" ry="4"/>' : '<ellipse cx="140" cy="190" rx="12" ry="6"/><ellipse cx="270" cy="200" rx="12" ry="6"/>') + '</g>']);
      if (!rbc) p.push(['ribo', '<g fill="#475569">' + (plant ? '<circle cx="' + (root ? 90 : 135) + '" cy="' + (root ? 102 : 110) + '" r="2"/><circle cx="' + (root ? 222 : 288) + '" cy="' + (root ? 186 : 120) + '" r="2"/>' : '<circle cx="120" cy="120" r="2.5"/><circle cx="300" cy="130" r="2.5"/><circle cx="250" cy="220" r="2.5"/>') + '</g>']);
      p.push(['cyto', '']);
      return p;
    }
    function draw() {
      var k = api.vals().cell, h = '';
      parts(k).forEach(function (q) { h += '<g data-o="' + q[0] + '" style="cursor:pointer">' + q[1] + '</g>'; });
      h += '<text x="10" y="20" font-size="13" font-weight="700">' + CELLS[k][0] + ' (' + CELLS[k][2] + ')</text>';
      Object.keys(found).forEach(function (o, i) { h += '<text x="10" y="' + (40 + i * 15) + '" font-size="11" fill="#15803d">✓ ' + ORG[o][0] + '</text>'; });
      if (meas) h += '<line x1="20" y1="268" x2="400" y2="268" stroke="#111827" stroke-width="2"/><text x="210" y="262" font-size="11" text-anchor="middle">image length ' + meas.img + ' mm · magnification × ' + meas.mag + '</text>';
      sv.innerHTML = h;
      sv.querySelectorAll('[data-o]').forEach(function (g) { g.onclick = function (e) { e.stopPropagation(); var o = g.dataset.o; found[o] = 1; draw(); api.status(ORG[o][0] + ': ' + ORG[o][1] + '.'); }; });
      api.readings([['Structures identified', Object.keys(found).length + ' / ' + parts(k).length]]);
    }
    api.actions([
      { id: 'm', label: '📏 Measure', main: true, fn: function () { var c = CELLS[api.vals().cell], target = 40 + Math.random() * 50, mags = [40, 100, 400, 800, 1000, 1500, 2000, 4000, 10000, 20000, 40000], mag = mags.reduce(function (b, m) { return Math.abs(c[1] * m / 1000 - target) < Math.abs(c[1] * b / 1000 - target) ? m : b; }, 40); meas = { mag: mag, img: Math.round(c[1] * mag / 1000) }; draw(); api.status('Image ' + meas.img + ' mm long at × ' + mag + '. Actual size = image ÷ magnification.'); } },
      { id: 'rec', label: '➕ Record', fn: function () { if (!meas) { api.status('Measure first.'); return; } var k = api.vals().cell; api.record({ cell: CELLS[k][0], type: CELLS[k][2].split(' (')[0], img: meas.img, mag: meas.mag, real: +(meas.img * 1000 / meas.mag).toFixed(1), has: Object.keys(found).map(function (o) { return ORG[o][0]; }).join(', ') || '—' }); } }
    ]);
    api.onChange = function () { found = {}; meas = null; draw(); }; api.onShow = draw; api.status('Click each structure in the cell to identify it.'); draw();
  }
})();
