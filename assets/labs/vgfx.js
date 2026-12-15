/* BioScienceVista lab graphics layer · by BioScienceVista (29 Nov 2026)
   Adds to every virtual lab's experiment stage, without changing the labs themselves:
   zoom (buttons, mouse wheel, pinch), pan when zoomed, full screen, labels on/off, tap-to-explain tooltips with highlighting,
   your own annotation pins, and a shared set of SVG gradients (glass, liquids, metal, flame) and arrowheads labs can use. */
(function () {
  'use strict';
  var DEFS = '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>' +
    '<linearGradient id="vg-glass" x1="0" x2="1"><stop offset="0" stop-color="#e0f2fe" stop-opacity=".75"/><stop offset=".18" stop-color="#ffffff" stop-opacity=".95"/><stop offset=".55" stop-color="#f0f9ff" stop-opacity=".35"/><stop offset="1" stop-color="#bae6fd" stop-opacity=".7"/></linearGradient>' +
    '<linearGradient id="vg-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7dd3fc"/><stop offset="1" stop-color="#0284c7"/></linearGradient>' +
    '<linearGradient id="vg-acid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fecaca"/><stop offset="1" stop-color="#ef4444"/></linearGradient>' +
    '<linearGradient id="vg-alkali" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c4b5fd"/><stop offset="1" stop-color="#6d28d9"/></linearGradient>' +
    '<linearGradient id="vg-metal" x1="0" x2="1"><stop offset="0" stop-color="#64748b"/><stop offset=".45" stop-color="#e2e8f0"/><stop offset="1" stop-color="#475569"/></linearGradient>' +
    '<linearGradient id="vg-copper" x1="0" x2="1"><stop offset="0" stop-color="#9a3412"/><stop offset=".45" stop-color="#fdba74"/><stop offset="1" stop-color="#7c2d12"/></linearGradient>' +
    '<radialGradient id="vg-flame" cx=".5" cy=".75" r=".7"><stop offset="0" stop-color="#e0f2fe"/><stop offset=".35" stop-color="#60a5fa"/><stop offset=".7" stop-color="#f59e0b" stop-opacity=".9"/><stop offset="1" stop-color="#f97316" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="vg-pinkcell" cx=".5" cy=".5" r=".7"><stop offset="0" stop-color="#fdf2f8"/><stop offset=".7" stop-color="#fbcfe8"/><stop offset="1" stop-color="#f9a8d4"/></radialGradient>' +
    '<radialGradient id="vg-seed" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fde68a"/><stop offset=".5" stop-color="#a16207"/><stop offset="1" stop-color="#451a03"/></radialGradient>' +
    '<radialGradient id="vg-cell" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#ecfccb"/><stop offset=".7" stop-color="#bef264"/><stop offset="1" stop-color="#65a30d"/></radialGradient>' +
    '<radialGradient id="vg-ball" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".3" stop-color="currentColor"/><stop offset="1" stop-color="#0f172a" stop-opacity=".55"/></radialGradient>' +
    '<marker id="vg-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker>' +
    '<filter id="vg-shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-opacity=".25"/></filter>' +
    '<filter id="vg-glow"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
    '</defs></svg>';
  function defs() { if (!document.getElementById('vg-defs')) { var d = document.createElement('div'); d.id = 'vg-defs'; d.innerHTML = DEFS; document.body.appendChild(d); } }

  function stage(st) {
    if (!st || st.dataset.vg) return; st.dataset.vg = 1; defs();
    var z = 1, px = 0, py = 0, labels = true, pinMode = false, bar, tip;
    function main() { for (var i = 0; i < st.children.length; i++) { var e = st.children[i]; if (!/vg-(bar|pin|tip)/.test(e.className && e.className.baseVal != null ? e.className.baseVal : e.className)) return e; } return null; }
    function apply() { var m = main(); if (!m) return; m.style.transformOrigin = '0 0'; m.style.transition = 'transform .18s ease-out'; m.style.transform = z === 1 ? '' : 'translate(' + px + 'px,' + py + 'px) scale(' + z + ')'; st.classList.toggle('vg-zoomed', z > 1);
      [].forEach.call(st.querySelectorAll('svg text'), function (t) { t.style.visibility = labels ? '' : 'hidden'; }); }
    function zoom(f, cx, cy) { var r = st.getBoundingClientRect(); cx = cx == null ? r.width / 2 : cx; cy = cy == null ? r.height / 2 : cy; var nz = Math.max(1, Math.min(4, z * f)); px = cx - (cx - px) * nz / z; py = cy - (cy - py) * nz / z; z = nz; if (z === 1) { px = py = 0; } clamp(); apply(); }
    function clamp() { var r = st.getBoundingClientRect(); px = Math.min(0, Math.max(r.width * (1 - z), px)); py = Math.min(0, Math.max(r.height * (1 - z), py)); }
    function btn(t, l, fn, tog) { var b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.title = l; b.setAttribute('aria-label', l); if (tog) b.setAttribute('aria-pressed', 'false'); b.onclick = function (e) { e.stopPropagation(); fn(b); }; return b; }
    function makeBar() {
      bar = document.createElement('div'); bar.className = 'vg-bar';
      bar.appendChild(btn('＋', 'Zoom in', function () { zoom(1.4); })); bar.appendChild(btn('－', 'Zoom out', function () { zoom(1 / 1.4); })); bar.appendChild(btn('⟲', 'Reset view', function () { z = 1; px = py = 0; apply(); }));
      bar.appendChild(btn('🏷', 'Labels on or off', function (b) { labels = !labels; b.setAttribute('aria-pressed', String(!labels)); apply(); }, 1));
      bar.appendChild(btn('📌', 'Add a note: tap the picture where you want it', function (b) { pinMode = !pinMode; b.setAttribute('aria-pressed', String(pinMode)); }, 1));
      if (st.requestFullscreen) bar.appendChild(btn('⛶', 'Full screen', function () { if (document.fullscreenElement) document.exitFullscreen(); else st.requestFullscreen().catch(function () {}); }));
      st.appendChild(bar);
    }
    makeBar(); st.insertBefore(bar, st.firstChild); if (getComputedStyle(st).position === 'static') st.style.position = 'relative';
    new MutationObserver(function () { if (!bar.isConnected || st.firstChild !== bar) st.insertBefore(bar, st.firstChild); if (tip && !tip.isConnected) tip = null; apply(); }).observe(st, { childList: true });

    // wheel and pinch zoom, drag to pan
    st.addEventListener('wheel', function (e) { if (!e.ctrlKey && z === 1) return; e.preventDefault(); var r = st.getBoundingClientRect(); zoom(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX - r.left, e.clientY - r.top); }, { passive: false });
    var pts = {}, last = null, pinch = null;
    st.addEventListener('pointerdown', function (e) { if (e.target.closest('.vg-bar,.vg-pin,button,input,select')) return; pts[e.pointerId] = [e.clientX, e.clientY]; last = [e.clientX, e.clientY]; });
    st.addEventListener('pointermove', function (e) { if (!pts[e.pointerId]) return; pts[e.pointerId] = [e.clientX, e.clientY]; var k = Object.keys(pts);
      if (k.length === 2) { var a = pts[k[0]], b = pts[k[1]], d = Math.hypot(a[0] - b[0], a[1] - b[1]), r = st.getBoundingClientRect(); if (pinch) zoom(d / pinch, (a[0] + b[0]) / 2 - r.left, (a[1] + b[1]) / 2 - r.top); pinch = d; return; }
      if (z > 1 && last) { px += e.clientX - last[0]; py += e.clientY - last[1]; clamp(); var m = main(); if (m) { m.style.transition = 'none'; m.style.transform = 'translate(' + px + 'px,' + py + 'px) scale(' + z + ')'; } } last = [e.clientX, e.clientY]; });
    function up(e) { delete pts[e.pointerId]; if (Object.keys(pts).length < 2) pinch = null; last = null; }
    st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up);

    // tap a labelled part: highlight it and explain; or drop a note pin
    st.addEventListener('click', function (e) {
      if (e.target.closest('.vg-bar,.vg-pin')) return; var r = st.getBoundingClientRect();
      if (pinMode) { var t = prompt('Your note:'); if (t) { var p = document.createElement('div'); p.className = 'vg-pin'; p.textContent = t.slice(0, 120); p.title = 'Tap to remove'; p.style.left = (e.clientX - r.left) + 'px'; p.style.top = (e.clientY - r.top) + 'px'; p.onclick = function () { p.remove(); }; st.appendChild(p); } return; }
      var el = e.target.closest('[data-tip]'), txt = el && el.getAttribute('data-tip');
      if (!txt && e.target.tagName && e.target.tagName.toLowerCase() === 'text') { el = e.target; txt = el.textContent; }
      if (!txt && e.target.closest && e.target.closest('svg') && e.target.tagName.toLowerCase() !== 'svg') { var lab = nearestLabel(e.target, e.clientX, e.clientY); if (lab) { el = e.target; txt = lab; } }
      [].forEach.call(st.querySelectorAll('.vg-hi'), function (h) { h.classList.remove('vg-hi'); });
      if (tip) { tip.remove(); tip = null; }
      if (!txt) return; if (el.classList) el.classList.add('vg-hi');
      tip = document.createElement('div'); tip.className = 'vg-tip'; tip.setAttribute('role', 'status'); tip.textContent = txt; tip.style.left = Math.min(r.width - 250, Math.max(4, e.clientX - r.left + 10)) + 'px'; tip.style.top = Math.max(4, e.clientY - r.top - 40) + 'px'; st.appendChild(tip);
      setTimeout(function () { if (tip) { tip.remove(); tip = null; } if (el.classList) el.classList.remove('vg-hi'); }, 3500);
    });
    function nearestLabel(t, cx, cy) {   // the closest text label to the part that was tapped (within about 70 px)
      var best = null, bd = 70; [].forEach.call(t.ownerSVGElement ? t.ownerSVGElement.querySelectorAll('text') : [], function (x) { var b = x.getBoundingClientRect(), d = Math.hypot(b.left + b.width / 2 - cx, b.top + b.height / 2 - cy); if (d < bd && x.textContent.trim().length > 1) { bd = d; best = x.textContent.trim(); } }); return best;
    }
  }
  /* depth for flat round shapes: circles and ellipses with a plain colour get a soft 3D shading (cells, organelles, particles, planets) */
  var made = {};
  function grad(hex) {
    var id = 'vg-s-' + hex.slice(1); if (made[id]) return id; made[id] = 1; defs();
    var n = hex.length === 4 ? hex.slice(1).split('').map(function (c) { return parseInt(c + c, 16); }) : [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)];
    var lt = 'rgb(' + n.map(function (v) { return Math.round(v + (255 - v) * .55); }).join(',') + ')', dk = 'rgb(' + n.map(function (v) { return Math.round(v * .62); }).join(',') + ')';
    var g = document.createElementNS('http://www.w3.org/2000/svg', 'radialGradient'); g.id = id; g.setAttribute('cx', '.38'); g.setAttribute('cy', '.32'); g.setAttribute('r', '.78');
    g.innerHTML = '<stop offset="0" stop-color="' + lt + '"/><stop offset=".55" stop-color="' + hex + '"/><stop offset="1" stop-color="' + dk + '"/>';
    document.querySelector('#vg-defs defs').appendChild(g); return id;
  }
  function shadeAll(root) {
    [].forEach.call(root.querySelectorAll('svg circle[fill^="#"], svg ellipse[fill^="#"]'), function (e) {
      if (e.closest('defs') || e.hasAttribute('data-flat') || e.closest('.vg-bar')) return;
      var f = e.getAttribute('fill').toLowerCase(); if (!/^#([0-9a-f]{3}|[0-9a-f]{6})$/.test(f)) return;
      var r = +(e.getAttribute('r') || Math.min(+e.getAttribute('rx') || 0, +e.getAttribute('ry') || 0)); if (r < 5) return;
      var h = f.length === 4 ? '#' + f[1] + f[1] + f[2] + f[2] + f[3] + f[3] : f, L = (parseInt(h.slice(1, 3), 16) * .3 + parseInt(h.slice(3, 5), 16) * .59 + parseInt(h.slice(5, 7), 16) * .11) / 255; if (L > .93) return;
      e.setAttribute('fill', 'url(#' + grad(h) + ')');
    });
  }
  function autoShade(st) { new MutationObserver(function () { shadeAll(st); }).observe(st, { childList: true, subtree: true }); shadeAll(st); }
  var _stage = stage; stage = function (st) { _stage(st); try { autoShade(st); } catch (e) {} };
  window.VGfx = { stage: stage, defs: defs, shade: shadeAll };
})();
