/* Electricity laboratory: static electricity, charging by friction · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  // material: [name, position in the triboelectric series (higher = gives up electrons more easily, becomes +)]
  var ROD = { glass: ['Glass rod', 3], acetate: ['Acetate strip', 2], polythene: ['Polythene rod', -3], perspex: ['Perspex rod', 1], ebonite: ['Ebonite rod', -2] };
  var CLOTH = { wool: ['Wool', 2.5], silk: ['Silk', 1.5], fur: ['Fur', 4], cotton: ['Cotton', 0.5] };
  LABS.static = {
    id: 'static', title: 'Electricity laboratory: static electricity and charging by friction',
    tags: ['Physics', 'Electricity', 'MYP 1–5', 'IGCSE', 'IB DP', 'Kenya CBE'],
    background: '<p>When two insulators are rubbed together, <b>electrons</b> (negative) are transferred from one to the other. The material that <b>gains</b> electrons becomes <b>negatively</b> charged; the one that <b>loses</b> electrons becomes <b>positively</b> charged by the same amount. Positive charges (protons) do not move.</p>' +
      '<p><b>Like charges repel; unlike charges attract.</b> A charged rod also attracts small uncharged objects (paper, a stream of water) by <b>induction</b>. A <b>gold-leaf electroscope</b> shows charge: the leaf rises because the leaf and stem have the same charge and repel.</p>' +
      '<p>Static is used in photocopiers, paint sprayers and electrostatic precipitators, and is dangerous when refuelling aircraft or near flammable gases (sparks).</p>',
    objectives: ['Charge rods by friction and find the sign of their charge.', 'Show that like charges repel and unlike charges attract.', 'Explain charging in terms of electron transfer.', 'Use an electroscope to detect charge.'],
    rq: 'What charge does each rod gain when rubbed with different cloths, and how do charged objects interact?',
    hypPrompt: 'A polythene rod is rubbed with wool and becomes negative. What charge does the wool get, and why?',
    hypothesis: { marks: 2, points: [{ re: [/positive|\+/], marks: 1, ok: 'Wool positive.', miss: 'The wool becomes positive.' }, { re: [/electron.{0,40}(move|transfer|lose|lost|gain|from)/], marks: 1, ok: 'Electron transfer.', miss: 'Electrons moved from the wool to the polythene.' }] },
    variables: { iv: 'rod and cloth materials', dv: 'sign and size of the charge (electroscope deflection), attraction or repulsion', cv: ['rub 10 times', 'dry conditions', 'the same electroscope'] },
    apparatus: ['Polythene, acetate, glass, Perspex and ebonite rods', 'Wool, silk, fur and cotton cloths', 'Suspended rod on a pivot (stirrup)', 'Gold-leaf electroscope', 'Small pieces of paper'],
    safety: ['Very low risk. Keep away from flammable vapours.'],
    method: ['Choose a rod and a cloth and press <b>Rub 10 times</b>.', 'Press <b>Test with electroscope</b> and record the leaf deflection.', 'Bring the rod near a suspended charged polythene rod: does it attract or repel? Record.', 'Repeat for all combinations and work out the sign of each charge.'],
    controls: [
      { id: 'rod', label: 'Rod', type: 'select', value: 'polythene', options: Object.keys(ROD).map(function (k) { return [k, ROD[k][0]]; }) },
      { id: 'cloth', label: 'Cloth', type: 'select', value: 'wool', options: Object.keys(CLOTH).map(function (k) { return [k, CLOTH[k][0]]; }) }
    ],
    columns: [{ key: 'rod', label: 'Rod', num: false, group: true }, { key: 'cloth', label: 'Cloth', num: false }, { key: 'def', label: 'Leaf deflection', unit: '°', dp: 0 }, { key: 'test', label: 'Near a negative polythene rod', num: false }, { key: 'sign', label: 'Charge on rod', num: false }],
    graph: { x: 'def', y: 'def', group: 'rod' },
    hints: ['If it repels the negative polythene rod, it is negative.', 'The further apart two materials are in the triboelectric series, the bigger the charge.', 'The rod and cloth always get equal and opposite charges.'],
    analyse: [
      { id: 'sign', q: 'State the charge on the glass rod after rubbing with silk, and give your evidence.', marks: 2, lines: 3, points: [{ re: [/positive|\+/], marks: 1, ok: 'Positive.', miss: 'Glass becomes positive.' }, { re: [/attract/], marks: 1, ok: 'Attracted the negative rod.', miss: 'Evidence: it attracted the negative polythene rod.' }] },
      { id: 'why', q: 'Explain, in terms of electrons, why the glass rod and the silk end up with opposite charges.', marks: 3, lines: 4, points: [{ re: [/electron/], marks: 1, ok: 'Electrons.', miss: 'Mention electrons.' }, { re: [/glass.{0,40}(lose|lost|gives)|from (the )?glass/], marks: 1, ok: 'Glass loses electrons.', miss: 'Glass loses electrons (becomes +).' }, { re: [/silk.{0,40}(gain|receive)|to (the )?silk/], marks: 1, ok: 'Silk gains them.', miss: 'Silk gains those electrons (becomes −).' }] }
    ],
    evaluate: [{ id: 'ev', q: 'Static experiments often fail on humid days. Explain why.', marks: 2, lines: 3, points: [{ re: [/water|moist|humid/], marks: 1, ok: 'Water on surfaces.', miss: 'A thin layer of water forms on surfaces.' }, { re: [/conduct|leak|discharge|charge (escapes|flows)/], marks: 1, ok: 'Charge leaks away.', miss: 'The water conducts, so the charge leaks away.' }] }],
    model: '<ul><li>A simplified triboelectric series (fur, glass, wool, acetate, silk, Perspex, cotton, ebonite, polythene, from tends-to-lose to tends-to-gain electrons). Charge ∝ the difference in position; electroscope deflection up to 60°. Real results depend on humidity and surface cleanliness.</li></ul>',
    setup: setup
  };
  function setup(api) {
    var q = 0, tested = null;
    api.stage.innerHTML = '<svg viewBox="0 0 420 260" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="A charged rod, an electroscope and a suspended rod" id="st-sv"></svg>';
    var sv = api.stage.querySelector('#st-sv');
    function draw() {
      var v = api.vals(), h = '<rect x="30" y="110" width="150" height="16" rx="8" fill="' + ({ glass: '#e0f2fe', acetate: '#fef9c3', polythene: '#e5e7eb', perspex: '#dbeafe', ebonite: '#1f2937' })[v.rod] + '" stroke="#334155" filter="url(#vg-shadow)"/><rect x="36" y="113" width="138" height="4" rx="2" fill="#fff" opacity=".55"/><text x="105" y="145" font-size="11" text-anchor="middle">' + ROD[v.rod][0] + ' (rubbed with ' + CLOTH[v.cloth][0].toLowerCase() + ')</text>';
      var n = Math.min(8, Math.round(Math.abs(q) * 1.5)); for (var i = 0; i < n; i++) h += '<text x="' + (40 + i * 17) + '" y="106" font-size="14" font-weight="700" fill="' + (q < 0 ? '#2563eb' : '#dc2626') + '">' + (q < 0 ? '−' : '+') + '</text>';
      var def = Math.min(60, Math.abs(q) * 9) * (tested === 'e' ? 1 : 0);
      h += '<rect x="240" y="150" width="80" height="90" rx="4" fill="url(#vg-glass)" stroke="#64748b" stroke-width="2" filter="url(#vg-shadow)"/><line x1="280" y1="110" x2="280" y2="200" stroke="#475569" stroke-width="3"/><circle cx="280" cy="105" r="9" fill="url(#vg-metal)"/><line x1="280" y1="170" x2="' + (280 + 26 * Math.sin(def * Math.PI / 180)) + '" y2="' + (170 + 26 * Math.cos(def * Math.PI / 180)) + '" stroke="#ca8a04" stroke-width="3"/><text x="280" y="255" font-size="10" text-anchor="middle">electroscope ' + Math.round(def) + '°</text>';
      h += '<line x1="370" y1="10" x2="370" y2="40" stroke="#334155"/><rect x="330" y="40" width="80" height="10" rx="5" fill="#e5e7eb" stroke="#334155"/><text x="370" y="66" font-size="10" text-anchor="middle">− polythene (hanging)</text>';
      if (tested === 's') h += '<text x="370" y="86" font-size="12" font-weight="700" text-anchor="middle" fill="' + (q < 0 ? '#b91c1c' : '#15803d') + '">' + (q < 0 ? '← repels' : q > 0 ? '→ attracts' : 'no effect') + '</text>';
      sv.innerHTML = h;
    }
    api.actions([
      { id: 'rub', label: '🧶 Rub 10 times', main: true, fn: function () { var v = api.vals(); q = (ROD[v.rod][1] - CLOTH[v.cloth][1]) * (1 + (Math.random() - 0.5) * 0.15); tested = null; draw(); api.status('Rubbed. Now test the rod.'); } },
      { id: 'e', label: '🔍 Test with electroscope', fn: function () { tested = 'e'; draw(); } },
      { id: 's', label: '↔ Bring near the hanging negative rod', fn: function () { tested = 's'; draw(); } },
      { id: 'rec', label: '➕ Record', fn: function () { var v = api.vals(); api.record({ rod: ROD[v.rod][0], cloth: CLOTH[v.cloth][0], def: Math.round(Math.min(60, Math.abs(q) * 9)), test: q < -0.2 ? 'repels' : q > 0.2 ? 'attracts' : 'no effect', sign: q < -0.2 ? 'negative' : q > 0.2 ? 'positive' : 'about zero' }); } }
    ]);
    api.onChange = function () { q = 0; tested = null; draw(); }; api.onShow = draw; api.status('Choose a rod and cloth and rub.'); draw();
  }
})();
