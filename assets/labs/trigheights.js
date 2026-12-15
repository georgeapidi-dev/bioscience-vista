/* Trigonometry laboratory: measuring heights with a clinometer · BioScienceVista · by BioScienceVista (29 Nov 2026) */
(function () {
  var LABS = window.LABS = window.LABS || {};
  var OBJ = { flag: ['School flagpole', 9.4], tree: ['Acacia tree', 7.2], tower: ['Water tower', 18.6], block: ['Classroom block', 11.5] };
  var EYE = 1.5;   // eye height (m)
  var R = Math.PI / 180;
  LABS.trigheights = {
    id: 'trigheights', title: 'Trigonometry laboratory: measuring heights with a clinometer',
    tags: ['Mathematics', 'Trigonometry', 'MYP 3–5', 'IGCSE', 'IB DP', 'Kenya CBE'],
    background: '<p>A <b>clinometer</b> measures the <b>angle of elevation</b>: the angle between the horizontal and your line of sight up to the top of an object. If you know your horizontal distance d from the object, the right-angled triangle gives <b>tan θ = opposite ÷ adjacent = h ÷ d</b>, so h = d tan θ.</p>' +
      '<p>Your eye is not on the ground, so the height of the object is <b>H = d tan θ + eye height</b>. Surveyors, builders and foresters use the same idea with more accurate instruments.</p>' +
      '<p>If you cannot reach the base of the object (a river is in the way), measure the angle from two places a known distance apart and use both triangles, or the sine rule.</p>',
    objectives: ['Measure an angle of elevation with a clinometer.', 'Use tan θ = opposite ÷ adjacent to find a height, remembering eye height.', 'Find how the distance you stand at affects the accuracy.', 'Find a height from two angles when the base cannot be reached.'],
    rq: 'How accurately can we find the height of a tall object with a clinometer and trigonometry, and where should we stand?',
    hypPrompt: 'If you walk closer to the flagpole, what happens to the angle of elevation? Where do you think is the best place to stand?',
    hypothesis: { marks: 2, points: [
      { re: [/bigger|larger|increase|steeper|greater/], marks: 1, ok: 'The angle gets bigger.', miss: 'Say what happens to the angle as you get closer.' },
      { re: [/45|not too close|not too far|middle|moderate|similar to the height|same as the height/], marks: 1, ok: 'A sensible place to stand.', miss: 'Suggest where to stand: not too close, not too far (an angle near 45° works well).' }] },
    variables: { iv: 'horizontal distance from the object (m)', dv: 'angle of elevation (°), then the calculated height (m)', cv: ['the same eye height', 'level ground', 'the clinometer held still, read at eye level'] },
    apparatus: ['Clinometer (a protractor, straw and weighted string)', '30 m measuring tape or trundle wheel', 'Calculator in degree mode', 'A partner to read the angle and record'],
    safety: ['Never look at the Sun through the straw.', 'Watch where you walk while looking up; stay away from roads.'],
    method: ['Choose an object. Set your distance from its base.', 'Press <b>Sight the top</b>: the clinometer gives the angle of elevation (to the nearest degree, as a real one would).', 'Press <b>Record</b>. Work out H = d tan θ + 1.5 m and check it against the table.', 'Repeat from at least 5 distances, from very close to very far.', 'Then use the two-angle method: record from two distances 10 m apart and find the height without using the distance to the base.'],
    controls: [
      { id: 'obj', label: 'Object', type: 'select', value: 'flag', options: Object.keys(OBJ).map(function (k) { return [k, OBJ[k][0]]; }) },
      { id: 'd', label: 'Distance from the base', type: 'range', min: 1, max: 60, step: 0.5, value: 10, unit: 'm' }
    ],
    columns: [
      { key: 'obj', label: 'Object', num: false, group: true }, { key: 'd', label: 'Distance d', unit: 'm', dp: 1 }, { key: 'th', label: 'Angle θ', unit: '°', dp: 0 },
      { key: 'H', label: 'Height = d tan θ + 1.5', unit: 'm', dp: 2 }, { key: 'err', label: 'Error from true height', unit: 'm', dp: 2 }
    ],
    graph: { x: 'd', y: 'err', group: 'obj' },
    hints: ['Calculator in degree mode (D or DEG on the screen).', 'Height = d × tan θ, then add the eye height (1.5 m).', 'A 1° reading error matters most when the angle is very small or very large.', 'Two angles: write h = x tan α and h = (x + 10) tan β, then solve for x.'],
    analyse: [
      { id: 'h', q: 'At 12.0 m from the base of a pole, the angle of elevation is 35°. Your eye is 1.5 m above the ground. Find the height of the pole.', marks: 2, lines: 2, number: { value: 9.90, tol: 0.01, unit: 'm', dp: 2, hint: 'H = 12 × tan 35° + 1.5.' } },
      { id: 'best', q: 'Use the error column: from which distances did you get the most accurate heights? Explain why.', marks: 3, lines: 4, points: [
        { re: [/45|middle|not too close|moderate|similar to (the )?height|medium/], marks: 1, ok: 'Middle distances, near 45°.', miss: 'Say which distances gave the smallest errors.' },
        { re: [/close.*(large|big|steep|near 90)|near 90|steep/], marks: 1, ok: 'Too close: steep angle.', miss: 'Explain what goes wrong when you stand very close (angle near 90°, tan changes fast).' },
        { re: [/far.*(small|tiny|shallow)|small angle|1 ?°|one degree|rounding/], marks: 1, ok: 'Too far: a 1° error is large.', miss: 'Explain what goes wrong far away (a small angle, so a 1° rounding error is a big fraction).' }] },
      { id: 'two', q: 'From point A the angle of elevation of a tower top is 40°. From B, 10 m further away in line, it is 30°. Find the height above eye level.', marks: 3, lines: 4, number: { value: 18.5, tol: 0.02, unit: 'm', dp: 1, hint: 'h = x tan 40° = (x + 10) tan 30°. Solve for x first.' } }
    ],
    evaluate: [
      { id: 'imp', q: 'Give two ways to make your measured height more accurate.', marks: 2, lines: 3, points: [
        { re: [/repeat|average|several|mean/], marks: 1, ok: 'Repeat and average.', miss: 'Take several readings and average them.' },
        { re: [/digital|better clinometer|smaller divisions|level ground|tape|trundle|measure eye height|half degree|stand at 45/], marks: 1, ok: 'A second improvement.', miss: 'For example: a more precise clinometer, measure your own eye height, stand where θ is near 45°.' }] },
      { id: 'lim', q: 'Give one assumption made in this method.', marks: 1, lines: 2, points: [
        { re: [/level|flat|horizontal|vertical|upright|straight|right angle|top directly above|same height/], marks: 1, ok: 'A valid assumption.', miss: 'For example: the ground is level and the object is vertical, so the triangle has a right angle.' }] }
    ],
    model: '<ul><li>True heights: flagpole 9.4 m, acacia 7.2 m, water tower 18.6 m, classroom block 11.5 m. Eye height 1.5 m.</li><li>The clinometer reads to the nearest whole degree, plus a small random hand-shake of up to ±1°.</li></ul>',
    setup: setup
  };

  function setup(api) {
    var th = null;
    api.stage.innerHTML = '<svg viewBox="0 0 420 260" style="width:100%;height:auto;background:linear-gradient(#e0f2fe,#f0f9ff 70%,#dcfce7 70%);border-radius:12px" role="img" aria-label="A student sighting the top of an object with a clinometer" id="tg-sv"></svg>';
    var sv = api.stage.querySelector('#tg-sv');
    function draw() {
      var v = api.vals(), o = OBJ[v.obj], sc = Math.min(200 / (o[1] + 1), 330 / (v.d + 4)), gx = 380, gy = 220, sx = gx - v.d * sc, ey = gy - EYE * sc, ty = gy - o[1] * sc, h = '';
      h += '<line x1="0" y1="' + gy + '" x2="420" y2="' + gy + '" stroke="#15803d" stroke-width="2"/>';
      if (v.obj === 'tree') h += '<rect x="' + (gx - 3) + '" y="' + (gy - o[1] * sc * .6) + '" width="6" height="' + (o[1] * sc * .6) + '" fill="#92400e"/><ellipse cx="' + gx + '" cy="' + (ty + o[1] * sc * .2) + '" rx="' + (o[1] * sc * .45) + '" ry="' + (o[1] * sc * .2) + '" fill="#65a30d"/>';
      else if (v.obj === 'flag') h += '<line x1="' + gx + '" y1="' + gy + '" x2="' + gx + '" y2="' + ty + '" stroke="#334155" stroke-width="3"/><path d="M' + gx + ',' + ty + ' l-28,6 l28,6 z" fill="#dc2626"/>';
      else h += '<rect x="' + (gx - o[1] * sc * .35) + '" y="' + ty + '" width="' + (o[1] * sc * .35) + '" height="' + (o[1] * sc) + '" fill="' + (v.obj === 'tower' ? 'url(#vg-metal)' : '#fcd34d') + '" stroke="#334155" filter="url(#vg-shadow)"/>';
      h += '<circle cx="' + sx + '" cy="' + (ey - 6) + '" r="5" fill="#1e293b"/><line x1="' + sx + '" y1="' + (ey - 1) + '" x2="' + sx + '" y2="' + (gy - 8) + '" stroke="#1e293b" stroke-width="3"/><line x1="' + sx + '" y1="' + (gy - 8) + '" x2="' + (sx - 4) + '" y2="' + gy + '" stroke="#1e293b" stroke-width="2"/><line x1="' + sx + '" y1="' + (gy - 8) + '" x2="' + (sx + 4) + '" y2="' + gy + '" stroke="#1e293b" stroke-width="2"/>';
      h += '<line x1="' + sx + '" y1="' + ey + '" x2="' + gx + '" y2="' + ey + '" stroke="#64748b" stroke-dasharray="4 4"/>';
      if (th != null) h += '<line x1="' + sx + '" y1="' + ey + '" x2="' + gx + '" y2="' + ty + '" stroke="#dc2626" stroke-width="1.5"/><path d="M' + (sx + 30) + ',' + ey + ' A30,30 0 0 0 ' + (sx + 30 * Math.cos(Math.atan2(ey - ty, gx - sx))) + ',' + (ey - 30 * Math.sin(Math.atan2(ey - ty, gx - sx))) + '" fill="none" stroke="#dc2626"/><text x="' + (sx + 36) + '" y="' + (ey - 6) + '" font-size="12" fill="#dc2626" font-weight="700">' + th + '°</text>';
      h += '<text x="' + ((sx + gx) / 2 - 18) + '" y="' + (gy + 16) + '" font-size="11">d = ' + v.d + ' m</text><text x="10" y="18" font-size="11" fill="#334155">eye height 1.5 m · ' + o[0] + '</text>';
      sv.innerHTML = h;
    }
    api.actions([
      { id: 'sight', label: '📐 Sight the top', main: true, fn: function () { var v = api.vals(), o = OBJ[v.obj], tru = Math.atan((o[1] - EYE) / v.d) / R; th = Math.max(1, Math.min(89, Math.round(tru + (Math.random() - 0.5) * 1.6))); draw(); api.readings([['Angle of elevation', th + '°'], ['Distance', v.d + ' m']]); api.status('The clinometer reads ' + th + '°. Work out the height, then press Record.'); } },
      { id: 'rec', label: '➕ Record', fn: function () { if (th == null) { api.status('Sight the top first.'); return; } var v = api.vals(), o = OBJ[v.obj], H = v.d * Math.tan(th * R) + EYE; api.record({ obj: o[0], d: v.d, th: th, H: +H.toFixed(2), err: +Math.abs(H - o[1]).toFixed(2) }); th = null; draw(); } }
    ]);
    api.onChange = function () { th = null; draw(); };
    api.onShow = function () { draw(); };
    api.status('Choose an object and a distance, then sight the top.');
    draw();
  }
})();
