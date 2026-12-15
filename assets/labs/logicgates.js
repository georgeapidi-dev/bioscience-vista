/* Logic gates laboratory: truth tables, combinations and a half adder · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  var G = {
    AND: ['AND', function (a, b) { return a & b; }], OR: ['OR', function (a, b) { return a | b; }], NOT: ['NOT (input A only)', function (a) { return 1 - a; }],
    NAND: ['NAND', function (a, b) { return 1 - (a & b); }], NOR: ['NOR', function (a, b) { return 1 - (a | b); }], XOR: ['XOR', function (a, b) { return a ^ b; }],
    HALF: ['Half adder (XOR gives Sum, AND gives Carry)', function (a, b) { return a ^ b; }], MYST: ['Mystery circuit X: (A AND NOT B) OR (NOT A AND B)', function (a, b) { return (a & (1 - b)) | ((1 - a) & b); }],
    ALARM: ['Alarm: (door OPEN AND armed) OR panic button', null]
  };
  LABS.logicgates = {
    id: 'logicgates', title: 'Logic gates laboratory: truth tables and simple circuits',
    tags: ['Computer Science', 'Computer organisation', 'IGCSE', 'IB DP', 'A Level', 'Kenya CBE'],
    background: '<p>Computers work with <b>binary</b>: 1 (on, true) and 0 (off, false). A <b>logic gate</b> takes one or two binary inputs and gives one output. A <b>truth table</b> lists the output for every combination of inputs: 2 inputs give 2² = 4 rows, 3 inputs give 8.</p>' +
      '<ul><li><b>AND</b>: 1 only if A and B are both 1. <b>OR</b>: 1 if A or B (or both) is 1. <b>NOT</b>: flips the input.</li><li><b>NAND</b> = NOT AND, <b>NOR</b> = NOT OR. <b>XOR</b> (exclusive OR): 1 if the inputs are different.</li></ul>' +
      '<p>Gates are combined to make circuits. A <b>half adder</b> adds two bits: XOR gives the sum bit and AND gives the carry bit. Every gate can be built from NAND gates alone, which is why chips are often made from them.</p>',
    objectives: ['Complete truth tables for AND, OR, NOT, NAND, NOR and XOR by testing the inputs.', 'Write a Boolean expression for a circuit.', 'Explain how a half adder adds two bits.', 'Identify an unknown circuit from its truth table.'],
    rq: 'What output does each logic gate and circuit give for every combination of inputs?',
    hypPrompt: 'Predict the output of an AND gate and of an OR gate when A = 1 and B = 0.',
    hypothesis: { marks: 2, points: [
      { re: [/and.{0,30}\b0\b|and.{0,20}(off|false)/], marks: 1, ok: 'AND gives 0.', miss: 'Give the AND output for A = 1, B = 0.' },
      { re: [/or.{0,30}\b1\b|or.{0,20}(on|true)/], marks: 1, ok: 'OR gives 1.', miss: 'Give the OR output for A = 1, B = 0.' }] },
    variables: { iv: 'the inputs A and B (and C for the alarm)', dv: 'the output Q', cv: ['the same gate or circuit while you test all input combinations'] },
    apparatus: ['Logic gate simulator (on screen)', 'Optional: real logic gate boards with switches and an LED'],
    safety: ['No hazards: this is a simulation. With real boards, use the low-voltage supply only.'],
    method: ['Choose a gate. Set the inputs with the switches.', 'Press <b>Record</b> to add the row to the truth table.', 'Test every combination: 00, 01, 10, 11 (and 8 rows for the alarm).', 'Do this for every gate, then the half adder.', 'Test the mystery circuit X and say which single gate it behaves like.'],
    controls: [
      { id: 'g', label: 'Gate or circuit', type: 'select', value: 'AND', options: Object.keys(G).map(function (k) { return [k, G[k][0]]; }) },
      { id: 'A', label: 'Input A (door open, for the alarm)', type: 'select', value: '0', options: [['0', '0 (off)'], ['1', '1 (on)']] },
      { id: 'B', label: 'Input B (armed, for the alarm)', type: 'select', value: '0', options: [['0', '0 (off)'], ['1', '1 (on)']] },
      { id: 'C', label: 'Input C (panic button: alarm only)', type: 'select', value: '0', options: [['0', '0 (off)'], ['1', '1 (on)']] }
    ],
    columns: [
      { key: 'g', label: 'Gate', num: false, group: true }, { key: 'A', label: 'A', unit: '', dp: 0 }, { key: 'B', label: 'B', unit: '', dp: 0 }, { key: 'C', label: 'C', unit: '', dp: 0 },
      { key: 'Q', label: 'Output Q (Sum)', unit: '', dp: 0 }, { key: 'K', label: 'Carry', unit: '', dp: 0 }
    ],
    graph: { x: 'A', y: 'Q', group: 'g' },
    hints: ['Two inputs give 4 rows: 00, 01, 10, 11. Three inputs give 8.', 'XOR is 1 when the inputs are different.', 'NAND is the opposite of AND in every row.', 'Half adder: 1 + 1 = 10 in binary, so Sum = 0 and Carry = 1.'],
    analyse: [
      { id: 'xor', q: 'Write the truth table for XOR and explain how it differs from OR.', marks: 2, lines: 4, points: [
        { re: [/0.{0,6}0.{0,6}0[\s\S]*1.{0,6}1.{0,6}0|both.{0,20}(0|off)|different|not both/], marks: 1, ok: 'XOR: 1 only when different.', miss: 'Give the XOR outputs: 00→0, 01→1, 10→1, 11→0.' },
        { re: [/11|both.{0,30}(1|on)|when both/], marks: 1, ok: 'Differs from OR when both are 1.', miss: 'Say which row is different from OR (A = 1, B = 1).' }] },
      { id: 'half', q: 'Use the half adder to add 1 + 1 in binary. What are the Sum and Carry outputs, and what binary number do they make?', marks: 2, lines: 3, points: [
        { re: [/sum.{0,10}0|0.{0,10}sum/], marks: 1, ok: 'Sum 0.', miss: 'Give the Sum bit.' },
        { re: [/carry.{0,10}1|10\b|two|2/], marks: 1, ok: 'Carry 1: binary 10 = 2.', miss: 'Give the Carry bit and the result, 10 (two).' }] },
      { id: 'myst', q: 'Which single gate does mystery circuit X behave like? Give the evidence.', marks: 2, lines: 3, points: [
        { re: [/xor|exclusive/], marks: 1, ok: 'XOR.', miss: 'Name the gate.' },
        { re: [/same (truth table|outputs?)|every row|all four|matches|identical/], marks: 1, ok: 'Same truth table.', miss: 'Explain: its truth table matches in every row.' }] },
      { id: 'alarm', q: 'Write a Boolean expression for the alarm and say how many rows its truth table has.', marks: 2, lines: 3, points: [
        { re: [/\(?\s*a\s*(and|\.|∧)\s*b\s*\)?\s*(or|\+|∨)\s*c/], marks: 1, ok: 'Q = (A AND B) OR C.', miss: 'Write Q in terms of A, B and C.' },
        { re: [/\b8\b|eight/], marks: 1, ok: '8 rows.', miss: 'Three inputs give 2³ rows.' }] }
    ],
    evaluate: [
      { id: 'nand', q: 'Why are NAND gates called universal gates? Show how to make NOT from one NAND gate.', marks: 2, lines: 3, points: [
        { re: [/any|every|all (other )?gates|universal|build (any|all)/], marks: 1, ok: 'Any gate can be made from NANDs.', miss: 'Explain what universal means here.' },
        { re: [/(join|connect|both inputs|same input|tie).{0,30}(together|a|input)|a nand a/], marks: 1, ok: 'Join both inputs.', miss: 'Connect both inputs of the NAND gate to A: A NAND A = NOT A.' }] },
      { id: 'real', q: 'Give one real use of logic gates in everyday devices.', marks: 1, lines: 2, points: [
        { re: [/alarm|calculator|computer|cpu|processor|adder|traffic|washing|lift|elevator|car|safety|seat ?belt|microwave/], marks: 1, ok: 'A real use.', miss: 'For example: a car that beeps if a seat belt is off AND the engine is on.' }] }
    ],
    model: '<ul><li>The simulator applies exact Boolean logic: AND = A·B, OR = A + B, NOT = Ā, NAND, NOR, XOR = A ⊕ B. Half adder: Sum = A ⊕ B, Carry = A·B. Mystery X = A·B̄ + Ā·B (= XOR).</li><li>Alarm: Q = (A·B) + C. Real gates also have a short propagation delay, left out here.</li></ul>',
    setup: setup
  };

  function setup(api) {
    api.stage.innerHTML = '<svg viewBox="0 0 420 240" style="width:100%;height:auto;background:#0f172a;border-radius:12px" role="img" aria-label="Logic gate with input switches and an output lamp" id="lg-sv"></svg>';
    var sv = api.stage.querySelector('#lg-sv');
    function out() { var v = api.vals(), a = +v.A, b = +v.B, c = +v.C; if (v.g === 'ALARM') return [(a & b) | c, null]; if (v.g === 'HALF') return [a ^ b, a & b]; return [G[v.g][1](a, b), null]; }
    function wire(x1, y1, x2, y2, on) { return '<path d="M' + x1 + ',' + y1 + ' H' + ((x1 + x2) / 2) + ' V' + y2 + ' H' + x2 + '" fill="none" stroke="' + (on ? '#4ade80' : '#475569') + '" stroke-width="4"/>'; }
    function sw(x, y, on, lab) { return '<rect x="' + (x - 26) + '" y="' + (y - 14) + '" width="52" height="28" rx="14" fill="' + (on ? '#16a34a' : '#334155') + '"/><circle cx="' + (x + (on ? 12 : -12)) + '" cy="' + y + '" r="10" fill="#f8fafc"/><text x="' + (x - 44) + '" y="' + (y + 4) + '" font-size="14" fill="#e2e8f0" font-weight="700">' + lab + '</text>'; }
    function lamp(x, y, on, lab) { return '<circle cx="' + x + '" cy="' + y + '" r="20" fill="' + (on ? '#facc15' : '#1e293b') + '" stroke="#94a3b8" stroke-width="2"' + (on ? ' style="filter:drop-shadow(0 0 10px #facc15)"' : '') + '/><text x="' + (x - 6) + '" y="' + (y + 6) + '" font-size="16" font-weight="800" fill="' + (on ? '#0f172a' : '#94a3b8') + '">' + (on ? 1 : 0) + '</text><text x="' + (x + 26) + '" y="' + (y + 5) + '" font-size="12" fill="#e2e8f0">' + lab + '</text>'; }
    function draw() {
      var v = api.vals(), a = +v.A, b = +v.B, c = +v.C, q = out(), h = '', one = v.g === 'NOT', three = v.g === 'ALARM';
      h += sw(70, one ? 120 : 80, a, 'A'); if (!one) h += sw(70, 160, b, 'B'); if (three) h += sw(70, 215, c, 'C');
      h += '<rect x="170" y="70" width="110" height="100" rx="16" fill="#1e293b" stroke="#64748b" stroke-width="2"/><text x="225" y="' + (v.g.length > 4 ? 118 : 126) + '" font-size="' + (v.g.length > 4 ? 15 : 22) + '" font-weight="800" fill="#e2e8f0" text-anchor="middle">' + ({ HALF: 'HALF ADDER', MYST: 'X ?', ALARM: 'ALARM' }[v.g] || v.g) + '</text>';
      h += wire(96, one ? 120 : 80, 170, one ? 120 : 95, a); if (!one) h += wire(96, 160, 170, 145, b); if (three) h += wire(96, 215, 200, 170, c);
      h += wire(280, 105, 340, 100, q[0]) + lamp(352, 100, q[0], v.g === 'HALF' ? 'Sum' : 'Q');
      if (q[1] != null) h += wire(280, 145, 340, 165, q[1]) + lamp(352, 165, q[1], 'Carry');
      sv.innerHTML = h;
      api.readings([['A', a], ['B', one ? '—' : b], ['Output', q[0]]].concat(q[1] != null ? [['Carry', q[1]]] : []));
    }
    api.actions([
      { id: 'rec', label: '➕ Record this row', main: true, fn: function () { var v = api.vals(), q = out(); api.record({ g: v.g === 'HALF' ? 'Half adder' : v.g === 'MYST' ? 'Mystery X' : v.g, A: +v.A, B: v.g === 'NOT' ? null : +v.B, C: v.g === 'ALARM' ? +v.C : null, Q: q[0], K: q[1] }); } },
      { id: 'all', label: '⚡ Test all combinations', fn: function () { var v = api.vals(), n = v.g === 'ALARM' ? 8 : v.g === 'NOT' ? 2 : 4, i = 0;
        (function next() { if (i >= n) { api.status('All ' + n + ' rows recorded.'); return; } var bits = i.toString(2).padStart(n === 8 ? 3 : n === 4 ? 2 : 1, '0');
          api.setControl('A', bits[0]); if (n >= 4) api.setControl('B', bits[1]); if (n === 8) api.setControl('C', bits[2]); draw(); $rec(); i++; setTimeout(next, 350); })(); } }
    ]);
    function $rec() { var v = api.vals(), q = out(); api.record({ g: v.g === 'HALF' ? 'Half adder' : v.g === 'MYST' ? 'Mystery X' : v.g, A: +v.A, B: v.g === 'NOT' ? null : +v.B, C: v.g === 'ALARM' ? +v.C : null, Q: q[0], K: q[1] }); }
    api.onChange = draw; api.onShow = draw;
    api.status('Set the inputs and record each row, or press Test all combinations.');
    draw();
  }
})();
