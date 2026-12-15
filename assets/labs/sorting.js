/* Sorting and searching laboratory: comparing algorithms by counting steps · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  function bubble(a, ev) { var n = a.length, sw = true; for (var p = 0; p < n - 1 && sw; p++) { sw = false; for (var i = 0; i < n - 1 - p; i++) { ev('c', i, i + 1); if (a[i] > a[i + 1]) { var t = a[i]; a[i] = a[i + 1]; a[i + 1] = t; sw = true; ev('s', i, i + 1); } } } }
  function insertion(a, ev) { for (var i = 1; i < a.length; i++) { var j = i; while (j > 0) { ev('c', j - 1, j); if (a[j - 1] > a[j]) { var t = a[j]; a[j] = a[j - 1]; a[j - 1] = t; ev('s', j - 1, j); j--; } else break; } } }
  function selection(a, ev) { for (var i = 0; i < a.length - 1; i++) { var m = i; for (var j = i + 1; j < a.length; j++) { ev('c', m, j); if (a[j] < a[m]) m = j; } if (m !== i) { var t = a[i]; a[i] = a[m]; a[m] = t; ev('s', i, m); } } }
  function merge(a, ev) { (function ms(lo, hi) { if (hi - lo < 2) return; var mid = (lo + hi) >> 1; ms(lo, mid); ms(mid, hi); var L = a.slice(lo, mid), R = a.slice(mid, hi), i = 0, j = 0, k = lo;
    while (i < L.length && j < R.length) { ev('c', lo + i, mid + j); a[k++] = L[i] <= R[j] ? L[i++] : R[j++]; ev('w', k - 1); } while (i < L.length) { a[k++] = L[i++]; ev('w', k - 1); } while (j < R.length) { a[k++] = R[j++]; ev('w', k - 1); } })(0, a.length); }
  function linear(a, ev, x) { for (var i = 0; i < a.length; i++) { ev('c', i, i); if (a[i] === x) return i; } return -1; }
  function binary(a, ev, x) { var lo = 0, hi = a.length - 1; while (lo <= hi) { var m = (lo + hi) >> 1; ev('c', m, m); if (a[m] === x) return m; if (a[m] < x) lo = m + 1; else hi = m - 1; } return -1; }
  var ALG = { bubble: ['Bubble sort', bubble], insertion: ['Insertion sort', insertion], selection: ['Selection sort', selection], merge: ['Merge sort', merge], linear: ['Linear search (worst case: last item)', linear, 1], binary: ['Binary search (sorted list, worst case)', binary, 1] };
  LABS.sorting = {
    id: 'sorting', title: 'Algorithms laboratory: sorting and searching, step by step',
    tags: ['Computer Science', 'Algorithms', 'IGCSE', 'IB DP', 'A Level', 'Kenya CBE'],
    background: '<p>An <b>algorithm</b> is a precise set of steps to solve a problem. Different algorithms can solve the same problem with very different amounts of work. We measure that by counting the basic steps, such as <b>comparisons</b> of two items.</p>' +
      '<ul><li><b>Bubble sort</b> compares neighbours and swaps them, pass after pass. <b>Insertion sort</b> builds a sorted part one item at a time. <b>Selection sort</b> finds the smallest item and puts it next.</li>' +
      '<li><b>Merge sort</b> splits the list in half again and again, then merges the sorted halves (divide and conquer).</li><li><b>Linear search</b> checks items one by one. <b>Binary search</b> needs a sorted list and halves the part to search each time.</li></ul>' +
      '<p><b>Big O notation</b> describes how the work grows with n, the number of items: O(n) grows in step with n, O(n²) four times as much when n doubles, O(n log n) and O(log n) much more slowly.</p>',
    objectives: ['Watch each algorithm step by step and describe how it works.', 'Count comparisons for different list sizes n.', 'Plot comparisons against n and match each algorithm to its Big O.', 'Explain why the starting order of the list matters for some algorithms.'],
    rq: 'How does the number of comparisons grow with the size of the list for different sorting and searching algorithms?',
    hypPrompt: 'Predict: if a list doubles in length, what happens to the number of comparisons for bubble sort? For binary search?',
    hypothesis: { marks: 2, points: [
      { re: [/bubble.{0,60}(four|4|quadruple|square|n²|n\^2)|(four|4) times/], marks: 1, ok: 'Bubble: about 4 times.', miss: 'Predict how the comparisons for bubble sort change.' },
      { re: [/binary.{0,60}(one more|1 more|only (a little|slightly)|log|just one)/], marks: 1, ok: 'Binary: one more step.', miss: 'Predict how binary search changes: doubling the list adds only one step.' }] },
    variables: { iv: 'the number of items n, and the algorithm', dv: 'the number of comparisons (and swaps)', cv: ['the same type of starting list (random, already sorted or reversed)', 'the same way of counting a step'] },
    apparatus: ['Algorithm visualiser (on screen)', 'Optional: a set of numbered cards to sort by hand'],
    safety: ['No hazards: this is a simulation.'],
    method: ['Choose an algorithm and n = 8. Press <b>Watch it step by step</b> and describe what it does.', 'Press <b>Run and count</b>, then <b>Record</b>.', 'Repeat for n = 8, 16, 32, 64 and 128.', 'Do the same for each algorithm. Plot comparisons against n.', 'Try a list that is already sorted and one that is reversed.'],
    controls: [
      { id: 'alg', label: 'Algorithm', type: 'select', value: 'bubble', options: Object.keys(ALG).map(function (k) { return [k, ALG[k][0]]; }) },
      { id: 'n', label: 'Number of items n', type: 'select', value: '16', options: [['8', '8'], ['16', '16'], ['32', '32'], ['64', '64'], ['128', '128'], ['256', '256']] },
      { id: 'ord', label: 'Starting order', type: 'select', value: 'rand', options: [['rand', 'Random'], ['sorted', 'Already sorted'], ['rev', 'Reversed']] }
    ],
    columns: [
      { key: 'alg', label: 'Algorithm', num: false, group: true }, { key: 'ord', label: 'Start', num: false }, { key: 'n', label: 'n', unit: '', dp: 0 },
      { key: 'cmp', label: 'Comparisons', unit: '', dp: 0 }, { key: 'sw', label: 'Swaps or writes', unit: '', dp: 0 }
    ],
    graph: { x: 'n', y: 'cmp', group: 'alg' },
    hints: ['n² for n = 64 is 4096; n log₂ n is 64 × 6 = 384; log₂ 64 = 6.', 'If doubling n multiplies the comparisons by about 4, the algorithm is O(n²).', 'Binary search only works on a sorted list.', 'Insertion sort is very fast on a list that is already sorted.'],
    analyse: [
      { id: 'big', q: 'Use your table and graph to match bubble sort, merge sort, linear search and binary search to O(n²), O(n log n), O(n) and O(log n). Give evidence.', marks: 4, lines: 5, points: [
        { re: [/bubble.{0,40}n\s*(²|\^2|squared)/], marks: 1, ok: 'Bubble: O(n²).', miss: 'Bubble sort?' }, { re: [/merge.{0,40}n\s*log/], marks: 1, ok: 'Merge: O(n log n).', miss: 'Merge sort?' },
        { re: [/linear.{0,40}o\s*\(\s*n\s*\)|linear.{0,30}\bn\b(?!\s*log)/], marks: 1, ok: 'Linear: O(n).', miss: 'Linear search?' }, { re: [/binary.{0,40}log/], marks: 1, ok: 'Binary: O(log n).', miss: 'Binary search?' }] },
      { id: 'b64', q: 'How many comparisons does binary search need, in the worst case, for a sorted list of 1024 items?', marks: 1, lines: 1, number: { value: 11, tol: 0.1, unit: '', dp: 0, hint: 'log₂ 1024 = 10; the worst case needs about one more.' } },
      { id: 'sorted', q: 'What happens to insertion sort and bubble sort when the list is already sorted? Explain.', marks: 2, lines: 3, points: [
        { re: [/fewer|much less|n ?- ?1|very fast|quick|one pass|linear|o\(n\)/], marks: 1, ok: 'Far fewer comparisons.', miss: 'Describe the number of comparisons.' },
        { re: [/no swaps|nothing to swap|already in order|stops? (early|after)|each item (is )?compared once/], marks: 1, ok: 'No swaps, so they stop early.', miss: 'Explain why: nothing is out of order, so each item is checked once.' }] }
    ],
    evaluate: [
      { id: 'choose', q: 'A school database has 50 000 student records. Which sort and which search would you choose, and why?', marks: 3, lines: 4, points: [
        { re: [/merge/], marks: 1, ok: 'Merge sort.', miss: 'Choose a sort for a large list.' },
        { re: [/binary/], marks: 1, ok: 'Binary search.', miss: 'Choose a search.' },
        { re: [/fewer (comparisons|steps)|faster|grows (slowly|less)|n log|log n|large/], marks: 1, ok: 'Justified by growth.', miss: 'Justify with how the comparisons grow for large n.' }] },
      { id: 'lim', q: 'Counting comparisons is a simplification. Give one other thing that affects how fast a real program runs.', marks: 1, lines: 2, points: [
        { re: [/memory|swap|writes|hardware|processor|cpu|language|cache|recursion|space/], marks: 1, ok: 'A valid factor.', miss: 'For example: memory used, the number of swaps or writes, the hardware and the language.' }] }
    ],
    model: '<ul><li>The algorithms run exactly as written in pseudocode: bubble sort stops early when a pass makes no swaps; merge sort counts a comparison each time two items are compared while merging.</li><li>Searches look for the last item (the worst case for linear search) or a value not in the list (the worst case for binary search).</li></ul>',
    setup: setup
  };

  function setup(api) {
    var raf = 0, arr = [], hi = [-1, -1], done = [];
    api.stage.innerHTML = '<svg viewBox="0 0 420 240" style="width:100%;height:auto;background:#f8fafc;border-radius:12px" role="img" aria-label="Bars being sorted by the chosen algorithm" id="so-sv"></svg>';
    var sv = api.stage.querySelector('#so-sv');
    function list(n, ord) { var a = []; for (var i = 1; i <= n; i++) a.push(i); if (ord === 'rev') a.reverse(); else if (ord === 'rand') for (var j = n - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)), t = a[j]; a[j] = a[r]; a[r] = t; } return a; }
    function draw(cmp, sw) {
      var n = arr.length, w = 400 / n, h = '';
      arr.forEach(function (v, i) { var bh = v / n * 190; h += '<rect x="' + (10 + i * w + (w > 4 ? 1 : 0)) + '" y="' + (205 - bh) + '" width="' + Math.max(1, w - (w > 4 ? 2 : 0)) + '" height="' + bh + '" fill="' + (hi.indexOf(i) >= 0 ? '#dc2626' : '#2563eb') + '" rx="' + (w > 6 ? 2 : 0) + '"/>'; });
      h += '<text x="10" y="228" font-size="12" font-weight="700">' + ALG[api.vals().alg][0] + ' · comparisons: ' + (cmp || 0) + ' · swaps/writes: ' + (sw || 0) + '</text>';
      sv.innerHTML = h;
    }
    function run(watch) {
      cancelAnimationFrame(raf); clearTimeout(raf); var v = api.vals(), alg = ALG[v.alg], n = +v.n, cmp = 0, sw = 0, ev = [];
      if (watch && n > 32) { n = Math.min(n, 32); api.status('Watching uses at most 32 items so you can follow it.'); }
      var a = list(n, alg[2] ? 'sorted' : v.ord); arr = a.slice();
      var res = alg[1](a, function (k, i, j) { if (k === 'c') cmp++; else sw++; if (watch) ev.push([k, i, j, k === 'w' ? a[i] : null, a.slice()]); }, alg[2] ? (v.alg === 'linear' ? n : n + 1) : undefined);
      if (!watch) { arr = a; hi = [-1, -1]; draw(cmp, sw); last = { cmp: cmp, sw: sw, n: n }; api.readings([['n', n], ['Comparisons', cmp], ['Swaps or writes', sw]]); api.status('Done: ' + cmp + ' comparisons. Press Record.'); return; }
      var k = 0, c2 = 0, s2 = 0, speed = Math.max(1, Math.round(ev.length / 300));
      (function step() { for (var q = 0; q < speed && k < ev.length; q++, k++) { var e = ev[k]; if (e[0] === 'c') c2++; else s2++; arr = e[4]; hi = [e[1], e[2] == null ? e[1] : e[2]]; }
        draw(c2, s2); if (k < ev.length) raf = setTimeout(function () { requestAnimationFrame(step); }, 60 / (window.BV_SIMSPEED || 1)); else { hi = [-1, -1]; draw(c2, s2); last = { cmp: c2, sw: s2, n: n }; api.status('Finished. Red bars were being compared or moved.'); } })();
    }
    var last = null;
    api.actions([
      { id: 'watch', label: '👀 Watch it step by step', fn: function () { run(true); } },
      { id: 'go', label: '⚡ Run and count', main: true, fn: function () { run(false); } },
      { id: 'rec', label: '➕ Record', fn: function () { if (!last) { api.status('Run it first.'); return; } var v = api.vals(); api.record({ alg: ALG[v.alg][0].split(' (')[0], ord: ALG[v.alg][2] ? 'sorted' : { rand: 'random', sorted: 'sorted', rev: 'reversed' }[v.ord], n: last.n, cmp: last.cmp, sw: last.sw }); last = null; } }
    ]);
    api.onChange = function () { last = null; arr = list(Math.min(+api.vals().n, 64), api.vals().ord); hi = [-1, -1]; draw(0, 0); };
    api.onShow = function () { draw(0, 0); };
    api.status('Watch an algorithm on a small list, then run and count for larger lists.');
    api.onChange();
  }
})();
