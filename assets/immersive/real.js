/* EduZella Immersive: real films, 360-degree pictures and photographs in place of the drawn model (George, 26 Dec 2026). Author: EduZella.
   Data: window.VFE_REAL (data/immersive_real.py). Question and Explore open on the real thing; Test and Challenge need the model, because students measure there.
   The files come from Wikimedia Commons and carry their credit. If one does not load, the model is shown and nothing else changes. */
(function () {
'use strict';
var R = window.VFE_REAL; if (!R || !(R.pano.length + R.films.length)) return;
var T = window.THREE, B = 'https://upload.wikimedia.org/wikipedia/commons/', $ = function (q) { return document.querySelector(q); }, CALM = matchMedia('(prefers-reduced-motion:reduce)').matches;
R.pano.forEach(function (x) { x.pano = 1; }); var L = R.pano.filter(function (x) { return !x.v; }).concat(R.films, R.pano.filter(function (x) { return x.v; })), box, vid, pic, cap, tabs, play, btn, on = false, at = 0, P = null, bad = {}, small = Math.min(screen.width, screen.height) < 700 || (navigator.connection || {}).saveData;
function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
function name(f) { return f.split('/').pop(); }
function thumb(f, w) { var n = name(f), d = decodeURIComponent(n), e = d.split('.').pop(), v = /^(webm|ogv)$/i.test(e); return B + 'thumb/' + f + '/' + w + 'px-' + (d.length > 160 ? 'thumbnail.' + e : n) + (v ? '.jpg' : ''); }
function trans(f, r) { return B + 'transcoded/' + f + '/' + name(f) + '.' + r; }
function sources(x) { var hi = small ? ['480p.vp9.webm', '1080p.vp9.webm'] : ['1080p.vp9.webm', '480p.vp9.webm']; return hi.concat(['240p.vp9.webm', '360p.mpeg4.mov']).filter(function (r) { return !/webm/.test(r) || vid.canPlayType('video/webm; codecs="vp9"'); }).map(function (r) { return trans(x.f, r); }); }
/* try each size in turn; a film that is not there in one size is there in another */
function load(x, ok, no) { var S = sources(x), i = 0; vid.onerror = function () { if (++i < S.length) vid.src = S[i]; else no(); }; vid.onloadeddata = function () { vid.onloadeddata = null; if (x.a) vid.currentTime = x.a; ok(); }; vid.src = S[0]; vid.load(); }
function go() { var p = vid.play(); if (p) p.catch(function () { mark(); }); }
function mark() { play.textContent = vid.paused ? 'Play' : 'Pause'; }

function build() {
  box = el('div'); box.id = 'real'; box.hidden = true; vid = el('video'); vid.muted = true; vid.playsInline = true; vid.setAttribute('playsinline', ''); vid.crossOrigin = 'anonymous'; vid.preload = 'auto';
  pic = el('img'); pic.alt = ''; pic.hidden = true; cap = el('div', 'gl rcap'); tabs = el('div', 'rtabs'); tabs.setAttribute('role', 'group'); tabs.setAttribute('aria-label', 'Real films and pictures');
  L.forEach(function (x, i) { var b = el('button', 'btn'); b.type = 'button'; b.textContent = x.n; b.onclick = function () { $('#card').hidden = true; show(i); }; tabs.appendChild(b); });
  play = el('button', 'btn'); play.type = 'button'; play.textContent = 'Pause'; play.onclick = function () { if (vid.paused) go(); else vid.pause(); }; tabs.insertBefore(play, tabs.firstChild);
  vid.onplay = vid.onpause = mark; vid.ontimeupdate = function () { var x = L[at]; if (x && x.z && vid.currentTime >= x.z) vid.currentTime = x.a; }; vid.onended = function () { vid.currentTime = L[at].a || 0; go(); };
  [vid, pic, cap, tabs].forEach(function (e) { box.appendChild(e); }); var s = $('#stage'); s.insertBefore(box, $('#top'));
  btn = el('button', 'btn'); btn.type = 'button'; btn.id = 'bReal'; btn.onclick = function () { set(!on, true); }; $('#bar').insertBefore(btn, $('#bar').firstChild);
}
function set(v, by) {
  if (on === v && !by) return; on = v; box.hidden = !v; document.body.classList.toggle('im-real', v); btn.textContent = v ? 'Show the 3D model' : 'Show the real thing'; if (VFE.cur && VFE.cur.E) VFE.cur.E.hold = v;
  if (v) show(at); else { vid.pause(); if (P) P.stop(); }
}
function text(c, by) { cap.innerHTML = ''; var a = el('b'); a.textContent = c; var b = el('span'); b.textContent = by; cap.appendChild(a); cap.appendChild(b); }
function fail(i) { bad[i] = 1; if (tabs.children[i + 1]) tabs.children[i + 1].hidden = true; for (var j = 0; j < L.length; j++) if (!bad[j]) { if (on) show(j); return; } set(false); btn.hidden = true; }
function show(i) {
  at = i; var x = L[i]; if (P) P.stop(); pic.hidden = true; vid.pause(); vid.hidden = !!x.pano || !x.v; [].forEach.call(tabs.children, function (b, j) { if (b !== play) b.setAttribute('aria-pressed', String(j === i + 1)); }); play.hidden = !x.v; text(x.c, 'Film or picture: ' + x.by); box.setAttribute('aria-label', x.c);
  if (x.pano) { P = P || pano(); if (!P) { fail(i); return; } P.start(x, function () { fail(i); }); return; }
  if (!x.v) { pic.hidden = false; pic.alt = x.c; pic.onerror = function () { if (at === i && on) fail(i); }; pic.src = thumb(x.f, small ? 960 : 1280); return; }   // a still photograph among the films
  vid.poster = thumb(x.f, 960); load(x, function () { if (at === i && on && !CALM) go(); else mark(); }, function () { if (at === i) fail(i); });
}
/* a point opened while the real view is on: its photograph fills the stage */
function photo(i) {
  var p = R.photos[i], c = $('#card'); if (!p) { if (on) set(false); return; }
  if (on) { vid.pause(); if (P) P.stop(); vid.hidden = true; play.hidden = true; pic.hidden = false; pic.src = thumb(p.f, small ? 960 : 1280); pic.onerror = function () { pic.onerror = null; pic.hidden = true; set(false); }; var s = VFE.cur.w.spots[i]; pic.alt = 'Photograph: ' + s.n; text(s.n, 'Photograph: ' + p.by); [].forEach.call(tabs.children, function (b) { b.setAttribute('aria-pressed', 'false'); }); return; }
  var f = el('figure', 'rfig'), m = el('img'), k = el('figcaption'); m.src = thumb(p.f, 500); m.alt = 'Photograph: ' + VFE.cur.w.spots[i].n; m.onerror = function () { f.remove(); }; k.textContent = p.by; f.appendChild(m); f.appendChild(k); c.insertBefore(f, c.children[1] || null);
}
/* look round a 360-degree picture or film: drag, pinch or wheel, arrow keys */
function pano() {
  var r; try { r = new T.WebGLRenderer({ antialias: false }); } catch (e) { return null; } var c = r.domElement, sc = new T.Scene(), cam = new T.PerspectiveCamera(75, 1, 0.1, 100), m = new T.MeshBasicMaterial({ side: T.BackSide }), g = new T.SphereGeometry(20, 64, 40), yaw = 0, pit = 0, run = false, tx = null, pts = {}, gap = 0, idle = 0;
  g.scale(-1, 1, 1); m.side = T.FrontSide; sc.add(new T.Mesh(g, m)); r.outputEncoding = T.sRGBEncoding; r.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.25 : 1.75)); c.tabIndex = 0; c.className = 'rpano'; c.setAttribute('aria-label', '360-degree view. Drag or use the arrow keys to look round.'); box.insertBefore(c, cap);
  function size() { var s = $('#stage'), w = s.clientWidth, h = s.clientHeight; if (!w) return; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  new ResizeObserver(size).observe($('#stage'));
  c.onpointerdown = function (e) { pts[e.pointerId] = [e.clientX, e.clientY]; c.setPointerCapture(e.pointerId); idle = 1; };
  c.onpointermove = function (e) { var p = pts[e.pointerId], k = Object.keys(pts); if (!p) return; if (k.length === 1) { yaw += (e.clientX - p[0]) * 0.0022 * cam.fov / 60; pit += (e.clientY - p[1]) * 0.0022 * cam.fov / 60; } pts[e.pointerId] = [e.clientX, e.clientY]; if (k.length === 2) { var a = pts[k[0]], b = pts[k[1]], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (gap) zoom(gap / d); gap = d; } };
  c.onpointerup = c.onpointercancel = function (e) { delete pts[e.pointerId]; gap = 0; }; function zoom(f) { cam.fov = Math.max(30, Math.min(95, cam.fov * f)); cam.updateProjectionMatrix(); }
  c.addEventListener('wheel', function (e) { e.preventDefault(); zoom(e.deltaY > 0 ? 1.08 : 0.92); }, { passive: false }); c.onkeydown = function (e) { var k = e.key; if (!/Arrow/.test(k)) return; e.preventDefault(); idle = 1; yaw += k === 'ArrowLeft' ? 0.12 : k === 'ArrowRight' ? -0.12 : 0; pit += k === 'ArrowUp' ? 0.1 : k === 'ArrowDown' ? -0.1 : 0; };
  function draw() { if (!run) return; requestAnimationFrame(draw); if (document.hidden || box.hidden) return; if (!idle && !CALM) yaw -= 0.0006; pit = Math.max(-1.45, Math.min(1.45, pit)); cam.rotation.set(pit, yaw, 0, 'YXZ'); r.render(sc, cam); }
  return { stop: function () { run = false; c.hidden = true; }, start: function (x, no) {
    c.hidden = false; size(); var key = x.f; if (tx && tx.key === key) { run = true; draw(); if (x.v) go(); return; } if (tx) { tx.dispose(); tx = null; } m.map = null; m.color.set(0x05101c); m.needsUpdate = true; run = true; draw(); idle = x.y != null ? 1 : 0; yaw = x.y || 0; pit = 0;
    function put(t) { t.encoding = T.sRGBEncoding; t.key = key; tx = t; m.color.set(0xffffff); m.map = t; m.needsUpdate = true; }
    if (x.v) load(x, function () { var t = new T.VideoTexture(vid); t.generateMipmaps = false; t.minFilter = T.LinearFilter; put(t); if (!CALM) go(); else mark(); }, no);
    else { var ld = new T.TextureLoader(); ld.setCrossOrigin('anonymous'); ld.load(thumb(x.f, small ? 1920 : 3840), function (t) { if (at < L.length && L[at].f === key) put(t); }, undefined, no); }
  } };
}
VFE.onstep = function (k) { if (!box) build(); if (k === 'question' || k === 'explore') set(!R.model || !!VFE.cur.flat, true);   // R.model: the model itself is measured from the real thing (DNA), so it opens first
  else if (k === 'test' || k === 'challenge') set(false); };
VFE.onspot = function (i) { if (box) photo(i); };
/* the controls in the panel act on the model, so using one brings the model back; walking and VR use the model too */
document.addEventListener('click', function (e) { if (!on || !e.target.closest) return; if (e.target.closest('#bWalk, #bVR') || e.target.closest('#pbody .btn:not(.say)') && !e.target.closest('.nx, .plist, .hand')) set(false); else if (e.target.closest('#card .btn.sq') && !pic.hidden) show(at); }, true);
document.addEventListener('input', function (e) { if (on && e.target.matches && e.target.matches('#pbody input[type=range]')) set(false); }, true);
})();
