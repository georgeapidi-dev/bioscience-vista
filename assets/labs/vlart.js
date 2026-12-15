/* BioScienceVista lab art kit · by BioScienceVista (29 Nov 2026)
   Shaded, labelled SVG laboratory equipment and particle views that labs build their stages from.
   Every function returns an SVG string (uses the gradients in vgfx.js; falls back to flat colours). Diagrams drawn for BSV Science. */
(function () {
  'use strict';
  var R = function (v) { return Math.round(v * 10) / 10; };
  var A = {};
  A.defs = function () {   // local gradients so a stage also looks right on its own
    return '<defs>' +
      '<linearGradient id="va-glass" x1="0" x2="1"><stop offset="0" stop-color="#cbd5e1" stop-opacity=".55"/><stop offset=".12" stop-color="#fff" stop-opacity=".9"/><stop offset=".22" stop-color="#f1f5f9" stop-opacity=".25"/><stop offset=".85" stop-color="#e2e8f0" stop-opacity=".25"/><stop offset="1" stop-color="#94a3b8" stop-opacity=".6"/></linearGradient>' +
      '<linearGradient id="va-liq" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".18"/><stop offset=".3" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>' +
      '<linearGradient id="va-metal" x1="0" x2="1"><stop offset="0" stop-color="#475569"/><stop offset=".4" stop-color="#e2e8f0"/><stop offset=".6" stop-color="#cbd5e1"/><stop offset="1" stop-color="#334155"/></linearGradient>' +
      '<linearGradient id="va-bench" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8a29e"/><stop offset="1" stop-color="#57534e"/></linearGradient>' +
      '<radialGradient id="va-flameo" cx=".5" cy=".8" r=".8"><stop offset="0" stop-color="#fde68a" stop-opacity=".2"/><stop offset=".5" stop-color="#60a5fa" stop-opacity=".55"/><stop offset="1" stop-color="#1d4ed8" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="va-flamei" cx=".5" cy=".85" r=".7"><stop offset="0" stop-color="#e0f2fe"/><stop offset=".6" stop-color="#38bdf8"/><stop offset="1" stop-color="#1e40af" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="va-ball" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>' +
      '<marker id="va-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#334155"/></marker>' +
      '<filter id="va-sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-color="#0f172a" flood-opacity=".22"/></filter></defs>';
  };
  A.bench = function (y, w) { return '<rect x="0" y="' + y + '" width="' + w + '" height="14" fill="url(#va-bench)"/><rect x="0" y="' + y + '" width="' + w + '" height="2" fill="#d6d3d1"/>'; };
  /* beaker: x,y top-left of the glass, w,h; o.fill liquid colour, o.level 0–1, o.inside extra SVG drawn in the liquid, o.ml show graduations */
  A.beaker = function (x, y, w, h, o) {
    o = o || {}; var lv = Math.max(0, Math.min(1, o.level == null ? .7 : o.level)), ly = y + h - lv * (h - 8), s = '<g filter="url(#va-sh)">';
    if (lv > 0) s += '<path d="M' + (x + 3) + ' ' + ly + ' Q' + (x + w / 2) + ' ' + (ly + 4) + ' ' + (x + w - 3) + ' ' + ly + ' L' + (x + w - 3) + ' ' + (y + h - 6) + ' Q' + (x + w - 3) + ' ' + (y + h - 2) + ' ' + (x + w - 8) + ' ' + (y + h - 2) + ' L' + (x + 8) + ' ' + (y + h - 2) + ' Q' + (x + 3) + ' ' + (y + h - 2) + ' ' + (x + 3) + ' ' + (y + h - 6) + 'Z" fill="' + (o.fill || '#7dd3fc') + '" opacity="' + (o.op || .85) + '"/>' +
      '<rect x="' + (x + 3) + '" y="' + ly + '" width="' + (w - 6) + '" height="' + (y + h - 2 - ly) + '" fill="url(#va-liq)"/><path d="M' + (x + 3) + ' ' + ly + ' Q' + (x + w / 2) + ' ' + (ly + 4) + ' ' + (x + w - 3) + ' ' + ly + '" stroke="#fff" stroke-opacity=".7" stroke-width="1.5" fill="none"/>';
    s += (o.inside || '');
    s += '<path d="M' + (x - 4) + ' ' + y + ' Q' + x + ' ' + y + ' ' + x + ' ' + (y + 4) + ' L' + x + ' ' + (y + h - 8) + ' Q' + x + ' ' + (y + h) + ' ' + (x + 8) + ' ' + (y + h) + ' L' + (x + w - 8) + ' ' + (y + h) + ' Q' + (x + w) + ' ' + (y + h) + ' ' + (x + w) + ' ' + (y + h - 8) + ' L' + (x + w) + ' ' + (y + 4) + ' Q' + (x + w) + ' ' + y + ' ' + (x + w + 4) + ' ' + y + '" fill="url(#va-glass)" stroke="#64748b" stroke-width="2" stroke-linejoin="round"/>';
    s += '<rect x="' + (x + 6) + '" y="' + (y + 8) + '" width="4" height="' + (h - 24) + '" rx="2" fill="#fff" opacity=".7"/>';
    if (o.ml) for (var i = 1; i <= 4; i++) { var gy = y + h - i * (h - 10) / 5; s += '<line x1="' + (x + w - 16) + '" y1="' + R(gy) + '" x2="' + (x + w - 4) + '" y2="' + R(gy) + '" stroke="#475569" stroke-width="1"/><text x="' + (x + w - 18) + '" y="' + R(gy + 3) + '" font-size="7" text-anchor="end" fill="#475569">' + (o.ml * i / 5) + '</text>'; }
    return s + '</g>';
  };
  A.testTube = function (x, y, w, h, o) {
    o = o || {}; var lv = o.level == null ? .5 : o.level, ly = y + h - lv * h, s = '<g filter="url(#va-sh)">';
    if (lv > 0) s += '<path d="M' + (x + 2) + ' ' + ly + ' L' + (x + 2) + ' ' + (y + h - w / 2) + ' A' + (w / 2 - 2) + ' ' + (w / 2 - 2) + ' 0 0 0 ' + (x + w - 2) + ' ' + (y + h - w / 2) + ' L' + (x + w - 2) + ' ' + ly + 'Z" fill="' + (o.fill || '#7dd3fc') + '" opacity=".88"/>';
    s += (o.inside || '') + '<path d="M' + x + ' ' + y + ' L' + x + ' ' + (y + h - w / 2) + ' A' + (w / 2) + ' ' + (w / 2) + ' 0 0 0 ' + (x + w) + ' ' + (y + h - w / 2) + ' L' + (x + w) + ' ' + y + '" fill="url(#va-glass)" stroke="#64748b" stroke-width="1.8"/><rect x="' + (x - 2) + '" y="' + (y - 3) + '" width="' + (w + 4) + '" height="4" rx="2" fill="#cbd5e1" stroke="#64748b"/>';
    return s + '</g>';
  };
  /* Bunsen burner centred at cx, standing on the bench at y; on = flame; t = time for the flicker; air = 0..1 (yellow→blue) */
  A.burner = function (cx, y, on, t, air, th) {
    th = th || 58; air = air == null ? 1 : air; var s = '<g filter="url(#va-sh)"><ellipse cx="' + cx + '" cy="' + (y - 3) + '" rx="26" ry="6" fill="url(#va-metal)"/><rect x="' + (cx - 8) + '" y="' + (y - th - 4) + '" width="16" height="' + th + '" rx="2" fill="url(#va-metal)" stroke="#334155" stroke-width="1"/><rect x="' + (cx - 10) + '" y="' + (y - 26) + '" width="20" height="8" rx="2" fill="#64748b"/><circle cx="' + (cx + 4) + '" cy="' + (y - 22) + '" r="2.5" fill="#0f172a"/><path d="M' + (cx + 26) + ' ' + (y - 6) + ' h22" stroke="#f97316" stroke-width="4" stroke-linecap="round"/></g>';
    if (on) { var f = Math.sin(t * 17) * 2 + Math.sin(t * 29) * 1.5, hh = 42 + f, yel = 1 - air;
      s += '<path d="M' + (cx - 9) + ' ' + (y - th - 4) + ' Q' + (cx - 14) + ' ' + (y - th - 4 - hh * .6) + ' ' + (cx + f * .4) + ' ' + (y - th - 4 - hh) + ' Q' + (cx + 14) + ' ' + (y - th - 4 - hh * .6) + ' ' + (cx + 9) + ' ' + (y - th - 4) + 'Z" fill="' + (yel > .5 ? '#fb923c' : 'url(#va-flameo)') + '" opacity="' + (yel > .5 ? .85 : 1) + '"/>' +
        (yel <= .5 ? '<path d="M' + (cx - 5) + ' ' + (y - th - 4) + ' Q' + (cx - 6) + ' ' + (y - th - 4 - hh * .35) + ' ' + cx + ' ' + (y - th - 4 - hh * .5) + ' Q' + (cx + 6) + ' ' + (y - th - 4 - hh * .35) + ' ' + (cx + 5) + ' ' + (y - th - 4) + 'Z" fill="url(#va-flamei)"/>' : ''); }
    return s;
  };
  A.tripod = function (cx, y, top) { return '<g stroke="#334155" stroke-width="3" stroke-linecap="round"><line x1="' + (cx - 34) + '" y1="' + y + '" x2="' + (cx - 28) + '" y2="' + top + '"/><line x1="' + (cx + 34) + '" y1="' + y + '" x2="' + (cx + 28) + '" y2="' + top + '"/></g><rect x="' + (cx - 40) + '" y="' + (top - 3) + '" width="80" height="4" rx="1" fill="#475569"/><path d="M' + (cx - 38) + ' ' + (top - 3) + ' h76" stroke="#d6d3d1" stroke-dasharray="2 3" stroke-width="2"/>'; };
  /* thermometer: bulb at (x, yb), tube length h; T and range; shows scale every `step` */
  A.thermometer = function (x, yb, h, T, lo, hi, step) {
    var f = Math.max(0, Math.min(1, (T - lo) / (hi - lo))), top = yb - 10 - h, s = '<g filter="url(#va-sh)"><rect x="' + (x - 5) + '" y="' + top + '" width="10" height="' + (h + 6) + '" rx="5" fill="url(#va-glass)" stroke="#64748b" stroke-width="1.5"/>' +
      '<rect x="' + (x - 2) + '" y="' + R(yb - 10 - f * h) + '" width="4" height="' + R(f * h + 6) + '" fill="#dc2626"/><circle cx="' + x + '" cy="' + yb + '" r="8" fill="#dc2626" stroke="#7f1d1d" stroke-width="1"/><circle cx="' + (x - 2.5) + '" cy="' + (yb - 2.5) + '" r="2.5" fill="#fecaca"/></g>';
    step = step || 20; for (var v = Math.ceil(lo / step) * step; v <= hi; v += step) { var yy = R(yb - 10 - (v - lo) / (hi - lo) * h); s += '<line x1="' + (x + 5) + '" y1="' + yy + '" x2="' + (x + 9) + '" y2="' + yy + '" stroke="#334155"/><text x="' + (x + 11) + '" y="' + (yy + 3) + '" font-size="7.5" fill="#334155">' + v + '</text>'; }
    return s;
  };
  /* a label with a leader line from (x1,y1) to the text at (x2,y2) */
  A.label = function (x1, y1, x2, y2, t, col) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#475569" stroke-width="1"/><circle cx="' + x1 + '" cy="' + y1 + '" r="2" fill="#475569"/><text x="' + (x2 + (x2 >= x1 ? 3 : -3)) + '" y="' + (y2 + 3) + '" font-size="10" font-weight="600" text-anchor="' + (x2 >= x1 ? 'start' : 'end') + '" fill="' + (col || '#0f172a') + '">' + t + '</text>'; };
  /* a shaded particle (sphere) */
  A.ball = function (x, y, r, col) { return '<circle cx="' + R(x) + '" cy="' + R(y) + '" r="' + r + '" fill="' + col + '"/><circle cx="' + R(x) + '" cy="' + R(y) + '" r="' + r + '" fill="url(#va-ball)"/>'; };
  /* particle view of a substance in a round window: mode solid | liquid | gas | mixed (frac = fraction melted); energy 0..1 sets vibration and speed */
  var P = null;
  A.particles = function (cx, cy, rad, mode, energy, t, frac, col) {
    if (!P) { P = []; for (var i = 0; i < 36; i++) P.push({ gx: i % 6, gy: Math.floor(i / 6), px: Math.random(), py: Math.random(), vx: Math.random() * 2 - 1, vy: Math.random() * 2 - 1, ph: Math.random() * 6 }); }
    var s = '<clipPath id="va-pc"><circle cx="' + cx + '" cy="' + cy + '" r="' + rad + '"/></clipPath><circle cx="' + cx + '" cy="' + cy + '" r="' + (rad + 3) + '" fill="#fff" stroke="#334155" stroke-width="2.5" filter="url(#va-sh)"/><g clip-path="url(#va-pc)">', r = rad / 9, e = .3 + energy;
    P.forEach(function (p, i) {
      var solid = mode === 'solid' || (mode === 'mixed' && i / 36 >= frac), x, y;
      if (solid) { x = cx - rad * .62 + p.gx * rad * .25 + Math.sin(t * 25 + p.ph) * e * 1.6; y = cy - rad * .55 + p.gy * rad * .24 + Math.cos(t * 23 + p.ph) * e * 1.6; }
      else if (mode === 'gas' || (mode === 'boil' && i % 3 === 0)) { p.px = (p.px + p.vx * .012 * e * 3 + 1) % 1; p.py = (p.py + p.vy * .012 * e * 3 + 1) % 1; x = cx - rad + p.px * 2 * rad; y = cy - rad + p.py * 2 * rad; }
      else { p.px += p.vx * .003 * e; p.py += p.vy * .003 * e; if (p.px < 0 || p.px > 1) p.vx *= -1; if (p.py < 0 || p.py > 1) p.vy *= -1; p.px = Math.max(0, Math.min(1, p.px)); p.py = Math.max(0, Math.min(1, p.py));
        x = cx - rad * .8 + p.px * rad * 1.6; y = cy - rad * .05 + p.py * rad * .85; }
      s += A.ball(x, y, r, col || '#3b82f6');
    });
    return s + '</g>';
  };
  /* a small graph panel inside an SVG: o {x,y,w,h,xr,yr,xl,yl,pts,col,xt,yt, marks:[[y,label]]} */
  A.graph = function (o) {
    var X = function (v) { return o.x + (v - o.xr[0]) / (o.xr[1] - o.xr[0]) * o.w; }, Y = function (v) { return o.y + o.h - (v - o.yr[0]) / (o.yr[1] - o.yr[0]) * o.h; };
    var s = '<rect x="' + (o.x - 30) + '" y="' + (o.y - 14) + '" width="' + (o.w + 42) + '" height="' + (o.h + 44) + '" rx="10" fill="#fff" stroke="#e2e8f0" filter="url(#va-sh)"/>';
    for (var v = o.yr[0]; v <= o.yr[1] + 1e-9; v += o.yt) s += '<line x1="' + o.x + '" y1="' + R(Y(v)) + '" x2="' + (o.x + o.w) + '" y2="' + R(Y(v)) + '" stroke="#f1f5f9"/><text x="' + (o.x - 4) + '" y="' + R(Y(v) + 3) + '" font-size="8" text-anchor="end" fill="#475569">' + v + '</text>';
    for (v = o.xr[0]; v <= o.xr[1] + 1e-9; v += o.xt) s += '<line x1="' + R(X(v)) + '" y1="' + o.y + '" x2="' + R(X(v)) + '" y2="' + (o.y + o.h) + '" stroke="#f1f5f9"/><text x="' + R(X(v)) + '" y="' + (o.y + o.h + 11) + '" font-size="8" text-anchor="middle" fill="#475569">' + v + '</text>';
    (o.marks || []).forEach(function (m) { s += '<line x1="' + o.x + '" y1="' + R(Y(m[0])) + '" x2="' + (o.x + o.w) + '" y2="' + R(Y(m[0])) + '" stroke="#a78bfa" stroke-dasharray="4 3"/><text x="' + (o.x + o.w - 2) + '" y="' + R(Y(m[0]) - 3) + '" font-size="8" text-anchor="end" fill="#6d28d9">' + m[1] + '</text>'; });
    s += '<path d="M' + o.x + ' ' + o.y + ' V' + (o.y + o.h) + ' H' + (o.x + o.w) + '" stroke="#334155" stroke-width="1.5" fill="none"/><text x="' + (o.x + o.w / 2) + '" y="' + (o.y + o.h + 24) + '" font-size="9" text-anchor="middle" fill="#334155" font-weight="600">' + o.xl + '</text><text transform="translate(' + (o.x - 22) + ' ' + (o.y + o.h / 2) + ') rotate(-90)" font-size="9" text-anchor="middle" fill="#334155" font-weight="600">' + o.yl + '</text>';
    if (o.pts && o.pts.length > 1) { s += '<polyline points="' + o.pts.map(function (p) { return R(X(p[0])) + ',' + R(Y(p[1])); }).join(' ') + '" fill="none" stroke="' + (o.col || '#dc2626') + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>'; var l = o.pts[o.pts.length - 1]; s += '<circle cx="' + R(X(l[0])) + '" cy="' + R(Y(l[1])) + '" r="4" fill="' + (o.col || '#dc2626') + '" stroke="#fff" stroke-width="1.5"/>'; }
    return s;
  };
  window.VLArt = A;
})();
