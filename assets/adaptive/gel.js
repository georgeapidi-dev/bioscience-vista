/* A subject tool for the Adaptive Lesson Engine: gels and DNA profiles (Biology). Chemistry and Physics lessons register their own tools in the same way:
   EZTools.name = { draw(spec, state) -> html, text(spec) -> words for a screen reader } */
(function () {
  var T = window.EZTools = window.EZTools || {}, E = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var TOP = 34, H = 208, Y = function (v) { return TOP + 16 + v / 100 * (H - 26); };
  T.gel = {
    /* state: {ruler: height, lit: {lane: [heights]}, dim: {lane: [heights]}, tap: lane, picked: [heights], build: lane, heights: []} */
    draw: function (g, s) {
      s = s || {}; var n = g.lanes.length, LW = n > 3 ? 68 : 92, tags = g.tags || {}, tw = Object.keys(tags).length ? 64 : 0, W = 34 + n * LW + tw + 10, two = n > 3 && g.lanes.some(function (L) { return / /.test(L.n); }), h = TOP + H + (two ? 50 : 34), o = '';
      o += '<rect class="gp" x="28" y="' + TOP + '" width="' + (n * LW + 6) + '" height="' + H + '" rx="12"/>';
      o += '<text class="gq neg" x="14" y="' + (TOP + 17) + '" text-anchor="middle">−</text><text class="gq pos" x="14" y="' + (TOP + H - 6) + '" text-anchor="middle">+</text>';
      if (s.ruler != null) o += '<g class="gr"><rect x="28" y="' + (Y(s.ruler) - 9) + '" width="' + (n * LW + 6) + '" height="18" rx="5"/><line x1="28" x2="' + (34 + n * LW) + '" y1="' + Y(s.ruler) + '" y2="' + Y(s.ruler) + '"/></g>';
      g.lanes.forEach(function (L, i) {
        var x = 34 + i * LW, lit = (s.lit || {})[i] || [], dim = (s.dim || {})[i] || [], cross = (g.cross || {})[i] || [], bands = s.build === i ? (s.picked || []) : L.b;
        o += '<rect class="gw" x="' + (x + 14) + '" y="' + (TOP + 5) + '" width="' + (LW - 28) + '" height="6" rx="2"/>';
        if (s.build === i) s.heights.forEach(function (v) { var on = bands.indexOf(v) >= 0; o += '<g class="gb pick' + (on ? ' on' : ' slot') + '" role="button" tabindex="0" aria-pressed="' + on + '" aria-label="' + E(L.n) + ', height ' + (s.heights.indexOf(v) + 1) + '" data-zband="' + v + '"><rect class="hit" x="' + (x + 4) + '" y="' + (Y(v) - 13) + '" width="' + (LW - 8) + '" height="26"/><rect class="bd" x="' + (x + 12) + '" y="' + (Y(v) - 4.5) + '" width="' + (LW - 24) + '" height="9" rx="3"/></g>'; });
        else bands.forEach(function (v, k) {
          var c = lit.indexOf(v) >= 0 ? ' lit' : dim.indexOf(v) >= 0 ? ' dim' : '', tap = s.tap === i, on = tap && (s.picked || []).indexOf(v) >= 0, r = '<rect class="bd" x="' + (x + 12) + '" y="' + (Y(v) - 4.5) + '" width="' + (LW - 24) + '" height="9" rx="3"/>';
          if (c === ' lit') r += '<path class="tk" d="M' + (x + LW / 2 - 6) + ' ' + Y(v) + 'l4 4 8-8"/>'; if (c === ' dim') r += '<path class="tk" d="M' + (x + LW / 2 - 5) + ' ' + Y(v) + 'h10"/>';
          if (cross.indexOf(v) >= 0) r += '<path class="cx" d="M' + (x + 16) + ' ' + (Y(v) - 9) + 'L' + (x + LW - 16) + ' ' + (Y(v) + 9) + '"/>';
          o += tap ? '<g class="gb pick' + (on ? ' on' : '') + '" role="button" tabindex="0" aria-pressed="' + on + '" aria-label="' + E(L.n) + ', band ' + (k + 1) + ' from the top" data-zband="' + v + '"><rect class="hit" x="' + (x + 2) + '" y="' + (Y(v) - 14) + '" width="' + (LW - 4) + '" height="28"/>' + r + (on ? '<path class="tk" d="M' + (x + LW / 2 - 6) + ' ' + Y(v) + 'l4 4 8-8"/>' : '') + '</g>' : '<g class="gb' + c + (cross.indexOf(v) >= 0 ? ' crossed' : '') + '">' + r + '</g>';
        });
        (tags[i] || []).forEach(function (t) { o += '<text class="gt" x="' + (x + LW + 6) + '" y="' + (Y(t[0]) + 5) + '">' + E(t[1]) + '</text>'; });
        o += '<text class="gl" x="' + (x + LW / 2) + '" y="' + (TOP + H + 22) + '" text-anchor="middle">' + (two && / /.test(L.n) ? '<tspan x="' + (x + LW / 2) + '">' + E(L.n.split(' ')[0]) + '</tspan><tspan x="' + (x + LW / 2) + '" dy="17">' + E(L.n.split(' ').slice(1).join(' ')) + '</tspan>' : E(L.n)) + '</text>';
      });
      return '<svg class="ez-gel" viewBox="0 0 ' + W + ' ' + h + '" style="--gw:' + W + '" ' + (s.tap != null || s.build != null ? 'role="group"' : 'role="img"') + ' aria-label="' + E(T.gel.text(g, s)) + '">' + o + '<text class="gw2" x="31" y="' + (TOP - 12) + '">wells</text></svg>';
    },
    text: function (g, s) { var all = s && s.build != null ? s.heights.slice() : [];   // the same numbers as on the buttons
      g.lanes.forEach(function (L) { L.b.forEach(function (v) { if (all.indexOf(v) < 0) all.push(v); }); }); all.sort(function (a, b) { return a - b; });
      return 'A gel. Heights are numbered from the wells down. ' + g.lanes.map(function (L) { return L.n + ': ' + (L.b.length ? 'bands at height ' + L.b.slice().sort(function (a, b) { return a - b; }).map(function (v) { return all.indexOf(v) + 1; }).join(', ') : 'empty'); }).join('. ') + '.'; }
  };
})();
