/* Virtual Field Explorer (EduZella, 26 Dec 2026). Author: EduZella.
   One engine; each world is defined in its own w-*.js file with VFE.world(id, {...}).
   A world has: a 3D scene, numbered points to explore, a measuring tool with a results table and graph,
   and the six steps (question, explore, test, explain, challenge, reflect). */
(function () {
'use strict';
var T = THREE, W = {}, ORDER = [], cur = null;
if (T.ColorManagement) T.ColorManagement.legacyMode = false;
var $ = function (s, r) { return (r || document).querySelector(s); };
function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
var PRE = 'vl-im-';   // the vl- start matters: labset.js keeps each account's lab work apart on shared computers
var store = { get: function (k, d) { try { var v = JSON.parse(localStorage.getItem(PRE + k)); return v == null ? d : v; } catch (e) { return d; } }, set: function (k, v) { try { localStorage.setItem(PRE + k, JSON.stringify(v)); } catch (e) {} if (window.VFE && VFE.changed && cur && k === cur.id) VFE.changed(cur); } };
function lowPower() {
  try { var k = localStorage.getItem('bv-3d-low'); if (k === '1') return true; if (k === '0') return false; } catch (e) {}
  var n = navigator, c = n.connection || {}; if (/OculusBrowser|Quest|Pico/i.test(n.userAgent)) return true;
  if (/^(reef|shore|forest|vent|desert)$/.test((window.VFE_PAGE || {}).id) && Math.min(screen.width, screen.height) < 700) return true;   // the outdoor places draw millions of triangles: a phone gets the lighter version
  return !!(c.saveData || (n.deviceMemory && n.deviceMemory <= 4) || (n.hardwareConcurrency && n.hardwareConcurrency <= 4));
}
var CALM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- maths helpers: repeatable random numbers and smooth noise ---- */
function rng(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function h3(x, y, z) { var n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 2147483647) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; }
function noise(x, y, z) {
  z = z || 0; var X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), a = x - X, b = y - Y, c = z - Z;
  a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); c = c * c * (3 - 2 * c);
  function l(p, q, t) { return p + (q - p) * t; }
  return l(l(l(h3(X, Y, Z), h3(X + 1, Y, Z), a), l(h3(X, Y + 1, Z), h3(X + 1, Y + 1, Z), a), b), l(l(h3(X, Y, Z + 1), h3(X + 1, Y, Z + 1), a), l(h3(X, Y + 1, Z + 1), h3(X + 1, Y + 1, Z + 1), a), b), c);
}
function fbm(x, y, z, o) { var s = 0, a = 0.5, f = 1; for (var i = 0; i < (o || 4); i++) { s += a * noise(x * f, y * f, (z || 0) * f + i * 7.3); a *= 0.5; f *= 2.03; } return s; }
function step(a, b, x) { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); }

/* ---- the scene ---- */
function Env(stage) {
  var L = this; L.stage = stage; L.low = lowPower(); L.upd = []; L.pick = []; L.t = 0; L.dead = false;
  L.r = new T.WebGLRenderer({ antialias: !L.low, powerPreference: L.low ? 'low-power' : 'high-performance', preserveDrawingBuffer: !!window.VFE_TEST });
  L.r.setPixelRatio(L.low ? Math.min(1.25, window.devicePixelRatio || 1) : Math.min(window.devicePixelRatio || 1, 2));
  L.r.outputEncoding = T.sRGBEncoding; L.r.toneMapping = T.ACESFilmicToneMapping; L.r.toneMappingExposure = 1.05;
  L.r.shadowMap.enabled = !L.low; L.r.shadowMap.type = T.PCFSoftShadowMap;
  var c = L.r.domElement; c.tabIndex = 0; c.setAttribute('role', 'img'); stage.insertBefore(c, stage.firstChild);
  L.scene = new T.Scene(); L.cam = new T.PerspectiveCamera(50, 1, 0.05, 400);
  L.rig = new T.Group(); L.scene.add(L.rig); L.rig.add(L.cam); L.r.xr.enabled = true; L.grabs = [];
  L.ctl = new T.OrbitControls(L.cam, c); L.ctl.enableDamping = true; L.ctl.dampingFactor = 0.08; L.ctl.enablePan = false;
  L.ray = new T.Raycaster(); L.walk = false; L.yaw = 0; L.pitch = 0; L.keys = {}; L.joy = [0, 0];
}
var P = Env.prototype;
function hudEnd() { var u = $('#hud'), s = $('#stage'); return u.offsetHeight ? u.getBoundingClientRect().bottom - s.getBoundingClientRect().top + 4 : 0; }   // where the numbers box ends, in pixels from the top of the picture
P.size = function () { var w = this.stage.clientWidth, h = this.stage.clientHeight; if (!w || !h) return; this.hb = hudEnd(); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.fov = w / h < 0.95 ? 62 : 48; this.ch = $('#card').hidden; if (w < 700 && !this.ch && !this.xr) this.cam.setViewOffset(w, h, 0, h * 0.21, w, h); else if (w < 900 && w / h < 1.5 && !this.xr) { var t = this.hb, bb = $('#bar'), b = bb && bb.offsetHeight ? bb.offsetHeight + 14 : 62, av = Math.max(h * 0.5, h - t - b), z = Math.min(1.5, Math.max(1, h * 0.97 / av)), cy = t + (h - t - b) / 2; this.cam.setViewOffset(w, h, w * (1 - z) / 2, h / 2 - cy * z, w * z, h * z); } else this.cam.clearViewOffset();   /* phone and tablet: the model sits between the numbers box and the buttons */ this.cam.updateProjectionMatrix(); };
P.view = function (p, t, a, b) { this.cam.position.set(p[0], p[1], p[2]); this.ctl.target.set(t[0], t[1], t[2]); this.ctl.minDistance = a; this.ctl.maxDistance = b; this.home = [p, t]; this.ctl.update(); };
P.mat = function (hex, o) { var m = new T.MeshStandardMaterial({ color: hex, roughness: 0.65 }); if (o) for (var k in o) { if (k === 'emissive') m.emissive.set(o[k]); else m[k] = o[k]; } if (o && o.opacity < 1) m.transparent = true; return m; };
P.mesh = function (g, m, p, par, sh) { var o = new T.Mesh(g, m); if (p) o.position.set(p[0], p[1], p[2]); if (sh !== false) { o.castShadow = o.receiveShadow = true; } (par || this.scene).add(o); return o; };
P.box = function (w, h, d, m, p, par) { return this.mesh(new T.BoxGeometry(w, h, d), m, p, par); };
P.cyl = function (a, b, h, m, p, par, n) { return this.mesh(new T.CylinderGeometry(a, b, h, n || 28), m, p, par); };
P.rbox = function (w, h, d, r, m, p, par) {   // a box with rounded edges
  var s = new T.Shape(), x = w / 2 - r, y = h / 2 - r; s.absarc(x, y, r, 0, Math.PI / 2); s.absarc(-x, y, r, Math.PI / 2, Math.PI); s.absarc(-x, -y, r, Math.PI, Math.PI * 1.5); s.absarc(x, -y, r, Math.PI * 1.5, Math.PI * 2);
  var b = Math.min(r * 0.6, 0.02), g = new T.ExtrudeGeometry(s, { depth: d - 2 * b, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelOffset: -b, bevelSegments: 2, curveSegments: 5 }); g.translate(0, 0, -d / 2 + b); return this.mesh(g, m, p, par);
};
P.lathe = function (pts, m, p, par, n) { return this.mesh(new T.LatheGeometry(pts.map(function (q) { return new T.Vector2(q[0], q[1]); }), n || 32), m, p, par); };
P.tube = function (pts, r, m, par, seg) { return this.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(function (q) { return new T.Vector3(q[0], q[1], q[2]); })), seg || 24, r, 8), m, null, par); };
P.canvas = function (w, h, draw, rep) { var c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 4; if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; };
P.sign = function (text, w, h, bg, fg, p, par, ry) { var t = this.canvas(512, Math.round(512 * h / w), function (x, a, b) { x.fillStyle = bg; x.fillRect(0, 0, a, b); x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle'; var L = text.split('|'), s = Math.min(b / (L.length + 0.6), 900 / Math.max.apply(0, L.map(function (q) { return q.length; }))); x.font = '700 ' + s * 0.86 + 'px Inter,system-ui,sans-serif'; L.forEach(function (q, i) { x.fillText(q, a / 2, b / 2 + (i - (L.length - 1) / 2) * s, a * 0.94); }); }); var m = this.mesh(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({ map: t, roughness: 0.7 }), p, par, false); m.rotation.y = ry || 0; return m; };
P.sky = function (top, mid, low) {
  var m = new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: { a: { value: new T.Color(top) }, b: { value: new T.Color(mid) }, c: { value: new T.Color(low) } }, vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p;uniform vec3 a,b,c;void main(){float h=normalize(p).y;vec3 k=mix(b,a,smoothstep(0.,.6,h));k=mix(c,k,smoothstep(-.12,.1,h));gl_FragColor=vec4(k,1.);\n#include <encodings_fragment>\n}' });
  var s = new T.Mesh(new T.SphereGeometry(180, 32, 20), m); this.scene.add(s); return s;
};
P.sun = function (hex, i, p, span) { var s = new T.DirectionalLight(hex, i); s.position.set(p[0], p[1], p[2]); s.castShadow = true; s.shadow.mapSize.set(2048, 2048); var c = s.shadow.camera; c.left = c.bottom = -span; c.right = c.top = span; c.far = 80; s.shadow.bias = -0.0006; s.shadow.normalBias = 0.03; this.scene.add(s); return s; };
// join shapes into one: [[geometry, Matrix4, colour], ...]
P.join = function (list) {
  var n = 0, L = list.map(function (q) { var g = q[0].index ? q[0].toNonIndexed() : q[0].clone(); if (q[1]) g.applyMatrix4(q[1]); n += g.attributes.position.count; return [g, new T.Color(q[2] == null ? 0xffffff : q[2])]; });
  var p = new Float32Array(n * 3), m = new Float32Array(n * 3), c = new Float32Array(n * 3), o = 0;
  L.forEach(function (q) { var a = q[0].attributes; p.set(a.position.array, o * 3); m.set(a.normal.array, o * 3); for (var i = 0; i < a.position.count; i++) { c[(o + i) * 3] = q[1].r; c[(o + i) * 3 + 1] = q[1].g; c[(o + i) * 3 + 2] = q[1].b; } o += a.position.count; q[0].dispose(); });
  var g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('normal', new T.BufferAttribute(m, 3)); g.setAttribute('color', new T.BufferAttribute(c, 3)); return g;
};
P.M = function (x, y, z, rx, ry, rz, sx, sy, sz) { return new T.Matrix4().compose(new T.Vector3(x || 0, y || 0, z || 0), new T.Quaternion().setFromEuler(new T.Euler(rx || 0, ry || 0, rz || 0)), new T.Vector3(sx == null ? 1 : sx, sy == null ? (sx == null ? 1 : sx) : sy, sz == null ? (sx == null ? 1 : sx) : sz)); };
P.many = function (g, m, mats, tint, shadow) { var o = new T.InstancedMesh(g, m, Math.max(1, mats.length)), c = new T.Color(); mats.forEach(function (q, i) { o.setMatrixAt(i, q); if (tint) o.setColorAt(i, c.set(tint(i))); }); o.count = mats.length; o.castShadow = !!shadow; o.receiveShadow = true; o.frustumCulled = false; this.scene.add(o); return o; };
// light reflected from the surroundings: colours for above, the horizon and below, and optional bright panels [x,y,z,w,h,strength]
P.env = function (top, mid, low, panels, k) {
  var s = new T.Scene(), g = new T.SphereGeometry(20, 24, 16), a = g.attributes.position, c = [], A = new T.Color(top), B = new T.Color(mid), C = new T.Color(low), q = new T.Color(); for (var i = 0; i < a.count; i++) { var y = a.getY(i) / 20; q.copy(B).lerp(y > 0 ? A : C, Math.min(1, Math.abs(y) * 1.6)); c.push(q.r, q.g, q.b); }
  g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); s.add(new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide })));
  (panels || []).forEach(function (p) { var m = new T.Mesh(new T.PlaneGeometry(p[3], p[4]), new T.MeshBasicMaterial({ side: T.DoubleSide })); m.material.color.setScalar(p[5]); m.position.set(p[0], p[1], p[2]); m.lookAt(0, 0, 0); s.add(m); });
  var pm = new T.PMREMGenerator(this.r), tm = this.r.toneMapping; this.r.toneMapping = T.NoToneMapping; this.scene.environment = pm.fromScene(s, 0.03).texture; this.r.toneMapping = tm; pm.dispose(); this.scene.traverse(function () {}); this.envK = k || 1;
};
/* the sound of the place, made in the browser (no recordings): filtered noise and low tones */
var AU = null;
function sound(on) { if (AU) { try { AU.close(); } catch (e) {} AU = null; } var b = $('#bSound'); b.setAttribute('aria-pressed', !!on); b.textContent = on ? 'Sound on' : 'Sound off'; if (!on || !cur || !cur.w.sound) return; var C = window.AudioContext || window.webkitAudioContext; if (!C) return; AU = new C(); var o = AU.createGain(); o.gain.value = 0.5; o.connect(AU.destination); var n = AU.createBuffer(1, AU.sampleRate * 4, AU.sampleRate), d = n.getChannelData(0), l = 0; for (var i = 0; i < d.length; i++) { l = l * 0.97 + (Math.random() * 2 - 1) * 0.03; d[i] = l * 6; }
  cur.w.sound(AU, function (type, f, g, lfo, depth) { var s = AU.createBufferSource(), q = AU.createBiquadFilter(), v = AU.createGain(); s.buffer = n; s.loop = true; q.type = type; q.frequency.value = f; v.gain.value = g; s.connect(q); q.connect(v); v.connect(o); s.start(0, Math.random() * 3); if (lfo) { var L = AU.createOscillator(), m = AU.createGain(); L.frequency.value = lfo; m.gain.value = depth; L.connect(m); m.connect(v.gain); L.start(); } return v; }, o); }
P.fly = function (p, t, ms) {
  if (this.xr) { this.xrGo(p, t); return; }
  if (this.walk) this.setWalk(false);
  this.anim = { a: this.cam.position.clone(), b: new T.Vector3(p[0], p[1], p[2]), c: this.ctl.target.clone(), d: new T.Vector3(t[0], t[1], t[2]), k: 0, ms: CALM || window.VFE_TEST ? 1 : ms || 1100 };
};
P.setWalk = function (on) {
  if (on === this.walk) return; this.walk = on; this.anim = null;
  if (on) { var q = this.w.start; this.cam.position.set(q[0], this.w.ground(q[0], q[1]) + 1.6, q[1]); this.yaw = q[2]; this.pitch = -0.12; this.ctl.enabled = false; }
  else { this.ctl.enabled = true; this.view(this.home[0], this.home[1], this.ctl.minDistance, this.ctl.maxDistance); }
  this.stage.classList.toggle('walking', on); var b = $('#bWalk'); if (b) { b.setAttribute('aria-pressed', on); b.textContent = on ? 'Stop walking' : 'Walk around'; }
};
P.frame = function (dt) {
  var L = this; L.t += dt; if (L.xr) { L.xrFrame(dt); for (var j = 0; j < L.upd.length; j++) L.upd[j](dt, L.t); L.r.render(L.scene, L.cam); return; }
  if (L.anim) { var q = L.anim; q.k = Math.min(1, q.k + dt * 1000 / q.ms); var e = q.k < 0.5 ? 4 * q.k * q.k * q.k : 1 - Math.pow(-2 * q.k + 2, 3) / 2; L.cam.position.lerpVectors(q.a, q.b, e); L.ctl.target.lerpVectors(q.c, q.d, e); if (q.k >= 1) L.anim = null; }
  if (L.walk) {
    var K = L.keys, f = (K.w || K.arrowup ? 1 : 0) - (K.s || K.arrowdown ? 1 : 0) - L.joy[1], s = (K.d || K.arrowright ? 1 : 0) - (K.a || K.arrowleft ? 1 : 0) + L.joy[0], v = 2.6 * dt, x = L.cam.position.x + (-Math.sin(L.yaw) * f + Math.cos(L.yaw) * s) * v, z = L.cam.position.z + (-Math.cos(L.yaw) * f - Math.sin(L.yaw) * s) * v, b = L.w.bounds;
    x = Math.min(b[1], Math.max(b[0], x)); z = Math.min(b[3], Math.max(b[2], z)); if (L.w.blocked && L.w.blocked(x, z)) { if (!L.w.blocked(L.cam.position.x, z)) x = L.cam.position.x; else if (!L.w.blocked(x, L.cam.position.z)) z = L.cam.position.z; else { x = L.cam.position.x; z = L.cam.position.z; } }
    var y = L.w.ground(x, z) + 1.6; L.cam.position.set(x, L.cam.position.y + (y - L.cam.position.y) * Math.min(1, dt * 9), z);
    L.cam.rotation.order = 'YXZ'; L.cam.rotation.set(L.pitch, L.yaw, 0);
  } else L.ctl.update();
  if (L.ch !== $('#card').hidden) L.size();
  for (var i = 0; i < L.upd.length; i++) L.upd[i](CALM ? 0 : dt, L.t);
  L.r.render(L.scene, L.cam); L.pins();
  L.ht = (L.ht || 0) - dt; if (L.ht <= 0 && L.w.hud) { L.ht = 0.25; document.querySelectorAll('#pbody input[type=range]').forEach(function (i) { if (i.get && document.activeElement !== i) { var g = i.get(); if (Math.abs(g - i.value) >= i.step / 2) { i.value = g; i.show(); } } }); var hb = $('#hud'), hv = L.w.hud(L); if (hb.children.length !== hv.length) hb.innerHTML = hv.map(function () { return '<div><span></span><b></b></div>'; }).join(''); hv.forEach(function (q, i) { hb.children[i].firstChild.textContent = q[0]; hb.children[i].lastChild.textContent = q[1]; }); if (L.stage.clientWidth < 900 && Math.abs(hudEnd() - (L.hb || 0)) > 6 && L.ch) L.size(); }
};
P.pins = function () {
  var L = this, w = L.stage.clientWidth, h = L.stage.clientHeight, v = new T.Vector3(); if (!L.pin) return;
  L.pin.forEach(function (q) { v.set(q.s.p[0], q.s.p[1], q.s.p[2]); if (q.s.off && q.s.off(L)) { q.b.style.display = 'none'; return; } var d = v.distanceTo(L.cam.position); v.project(L.cam); var ok = v.z < 1 && Math.abs(v.x) < 1.02 && Math.abs(v.y) < 1.02 && d < (q.s.far || 200); q.b.style.display = ok ? '' : 'none'; if (ok) q.b.style.transform = 'translate(' + ((v.x + 1) / 2 * w).toFixed(1) + 'px,' + ((1 - v.y) / 2 * h).toFixed(1) + 'px)'; });
};
P.hit = function (ev) { var r = this.r.domElement.getBoundingClientRect(), a = new T.Vector2((ev.clientX - r.left) / r.width * 2 - 1, 1 - (ev.clientY - r.top) / r.height * 2); this.ray.setFromCamera(a, this.cam); return this.ray.intersectObjects(this.pick, true).filter(function (q) { var o = q.object; while (o) { if (!o.visible) return false; o = o.parent; } return true; })[0]; };
P.eye = function () { return this.cam.getWorldPosition(new T.Vector3()); };
P.kill = function () { this.dead = true; this.r.setAnimationLoop(null); if (this.xr) this.xr.end(); this.scene.traverse(function (o) { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(function (m) { if (m.map) m.map.dispose(); m.dispose(); }); }); this.r.dispose(); if (this.r.forceContextLoss) this.r.forceContextLoss(); this.r.domElement.remove(); };

/* ---- speech ---- */
function say(text, btn) {
  if (!window.speechSynthesis) return; var on = btn && btn.getAttribute('aria-pressed') === 'true'; speechSynthesis.cancel(); document.querySelectorAll('.say[aria-pressed=true]').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); b.textContent = 'Listen'; }); if (on) return;
  var u = new SpeechSynthesisUtterance(text.replace(/<[^>]+>/g, ' ').replace(/−/g, 'minus ')); u.lang = 'en-GB'; u.rate = 0.95; if (btn) { btn.setAttribute('aria-pressed', 'true'); btn.textContent = 'Stop'; u.onend = u.onerror = function () { btn.setAttribute('aria-pressed', 'false'); btn.textContent = 'Listen'; }; } speechSynthesis.speak(u);
}
function sayBtn(text) { var b = el('button', 'btn say', 'Listen'); b.type = 'button'; b.setAttribute('aria-pressed', 'false'); if (!window.speechSynthesis) b.hidden = true; b.onclick = function () { say(typeof text === 'function' ? text() : text, b); }; return b; }

/* ---- panel parts used by the worlds ---- */
var uid = 0, UI = {
  el: el,
  slider: function (box, label, min, max, val, st, fmt, cb, done) { var id = 'v' + (++uid), w = el('div', 'ctl'), i = el('input'), o = el('output'); w.appendChild(el('label', null, label)).htmlFor = id; w.appendChild(o); i.type = 'range'; i.id = id; i.min = min; i.max = max; i.step = st; i.value = val; function f(e) { o.textContent = fmt(+i.value); if (e && cb) cb(+i.value); } i.oninput = f; if (done) i.onchange = function () { done(+i.value); }; f(); w.appendChild(i); box.appendChild(w); i.show = f; return i; },
  btns: function (box, defs) { var w = el('div', 'row'); defs.forEach(function (d) { var b = el('button', 'btn' + (d[2] ? ' pri' : ''), d[0]); b.type = 'button'; b.onclick = function () { d[1](b); }; w.appendChild(b); }); box.appendChild(w); return w.children; },
  reads: function (box, defs) { var w = el('dl', 'reads'), m = {}; defs.forEach(function (d) { var c = el('div'); c.appendChild(el('dt', null, d[1])); m[d[0]] = c.appendChild(el('dd', null, '–')); w.appendChild(c); }); box.appendChild(w); return function (k, v) { m[k].textContent = v; }; },
  // results table with a graph; cols: [name, unit]; plot: {x: column, y: [columns], xl, yl, line: function(x) or null}
  table: function (box, cols, plot) {
    var T0 = cur.st.tabs || (cur.st.tabs = {}), tk = cols.map(function (c) { return c[0]; }).join('|'), rec = T0[tk] || (T0[tk] = { cols: cols, plot: plot ? [plot.x, plot.y[0]] : null, rows: [] }), rows = rec.rows, w = el('div', 'scroll'), t = el('table'), b = el('tbody'), fig = el('div', 'chart'), tools;
    t.innerHTML = '<thead><tr>' + cols.map(function (c) { return '<th scope="col">' + c[0] + (c[1] ? '<small>' + c[1] + '</small>' : '') + '</th>'; }).join('') + '</tr></thead>'; t.appendChild(b); w.appendChild(t); box.appendChild(w); box.appendChild(fig);
    function draw() {
      b.innerHTML = rows.length ? rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') : '<tr><td colspan="' + cols.length + '" class="mute">No results yet. Take your first reading.</td></tr>';
      tools[0].disabled = tools[1].disabled = !rows.length; if (!plot || rows.length < 2) { fig.innerHTML = ''; return; }
      var W = 340, H = 210, l = 46, bt = 40, GR = plot.by == null ? null : rows.map(function (r) { return r[plot.by]; }).filter(function (v, i, a) { return a.indexOf(v) === i; }), nK = GR ? GR.length : plot.y.length, one = GR && plot.line ? 1 : 0, tp = 12 + 16 * (one ? nK : Math.ceil(nK / 2)) * (nK > 1 || GR ? 1 : 0), H2 = (H += one ? 16 * (nK - Math.ceil(nK / 2)) : 0), C = ['#0f5fc2', '#c2410c', '#047857', '#86198f', '#a16207', '#334155'], xs = rows.map(function (r) { return +r[plot.x]; }), ys = []; plot.y.forEach(function (k) { rows.forEach(function (r) { ys.push(+r[k]); }); });
      var x0 = plot.x0 != null ? plot.x0 : Math.min.apply(0, xs), x1 = plot.x1 != null ? plot.x1 : Math.max.apply(0, xs), y1 = Math.max.apply(0, ys.concat(plot.ymin || 0.001)); if (x1 === x0) x1 = x0 + 1; var p = Math.pow(10, Math.floor(Math.log10(y1))), n = y1 / p; y1 = plot.y1 || (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p;
      var y0 = plot.y0 || 0, X = function (v) { return l + (v - x0) / (x1 - x0) * (W - l - 12); }, Y = function (v) { return H - bt - (v - y0) / (y1 - y0) * (H - bt - tp); }, s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Graph of your results">';
      for (var i = 0; i <= 4; i++) { var yv = y0 + (y1 - y0) * i / 4, xv = x0 + (x1 - x0) * i / 4; s += '<path d="M' + l + ' ' + Y(yv) + 'H' + (W - 12) + '" stroke="#d5dee9"/><text x="' + (l - 6) + '" y="' + (Y(yv) + 4) + '" text-anchor="end">' + +yv.toPrecision(3) + '</text><text x="' + X(xv) + '" y="' + (H - bt + 15) + '" text-anchor="middle">' + +xv.toPrecision(3) + '</text>'; }
      s += '<text x="' + (l + W - 12) / 2 + '" y="' + (H - 6) + '" text-anchor="middle" class="ax">' + plot.xl + '</text><text transform="translate(11 ' + (H - bt + tp) / 2 + ') rotate(-90)" text-anchor="middle" class="ax">' + plot.yl + '</text>';
      // plot.by: one colour for each value of that column, each with its own best straight line when plot.line is set
      if (GR) GR.forEach(function (g, j) { var q = rows.filter(function (r) { return r[plot.by] === g; }), k = plot.y[0], c = C[j % C.length], m = q.length, sx = 0, sy = 0, xx = 0, xy = 0; if (plot.join) s += '<polyline fill="none" stroke="' + c + '" stroke-width="2" points="' + q.slice().sort(function (a, b) { return a[plot.x] - b[plot.x]; }).map(function (r) { return X(+r[plot.x]) + ',' + Y(+r[k]); }).join(' ') + '"/>'; q.forEach(function (r) { var a = +r[plot.x], b = +r[k]; sx += a; sy += b; xx += a * a; xy += a * b; s += '<circle cx="' + X(a) + '" cy="' + Y(b) + '" r="3.6" fill="' + c + '"/>'; }); var d = m * xx - sx * sx, gr = ''; if (plot.line && m > 1 && d > 1e-9) { var u = (m * xy - sx * sy) / d, w = (sy - u * sx) / m, e = u > 0 ? Math.min(x1, (y1 - w) / u) : x1, st = Math.max(x0, u > 0 ? -w / u : x0); s += '<path d="M' + X(st) + ' ' + Y(u * st + w) + 'L' + X(e) + ' ' + Y(u * e + w) + '" stroke="' + c + '" stroke-width="1.8"/>'; gr = ': gradient ' + u.toPrecision(3); } var cx = l + (one ? 0 : (j % 2) * 145), cy = 12 + 16 * (one ? j : Math.floor(j / 2)); s += '<circle cx="' + (cx + 4) + '" cy="' + (cy - 4) + '" r="4" fill="' + c + '"/><text x="' + (cx + 13) + '" y="' + cy + '">' + g + gr + '</text>'; });
      else plot.y.forEach(function (k, j) { var q = rows.filter(function (r) { return r[k] !== '' && isFinite(r[k]); }).sort(function (a, c) { return a[plot.x] - c[plot.x]; }); if (plot.join) s += '<polyline fill="none" stroke="' + C[j] + '" stroke-width="2" points="' + q.map(function (r) { return X(+r[plot.x]) + ',' + Y(+r[k]); }).join(' ') + '"/>'; q.forEach(function (r) { s += '<circle cx="' + X(+r[plot.x]) + '" cy="' + Y(+r[k]) + '" r="3.6" fill="' + C[j] + '"/>'; }); if (plot.y.length > 1) { var cx = l + (one ? 0 : (j % 2) * 145), cy = 12 + 16 * (one ? j : Math.floor(j / 2)); s += '<circle cx="' + (cx + 4) + '" cy="' + (cy - 4) + '" r="4" fill="' + C[j] + '"/><text x="' + (cx + 13) + '" y="' + cy + '">' + cols[k][0] + '</text>'; } });
      if (plot.fit) { var f = plot.fit(rows); if (f) s += '<path d="M' + X(x0) + ' ' + Y(Math.max(y0, f(x0))) + 'L' + X(x1) + ' ' + Y(Math.min(y1, f(x1))) + '" stroke="#c2410c" stroke-width="1.8"/>'; }
      fig.innerHTML = s + '</svg>';
    }
    tools = UI.btns(box, [['Copy the table', function (q) { var tx = [cols.map(function (c) { return c[0] + (c[1] ? ' (' + c[1] + ')' : ''); }).join('\t')].concat(rows.map(function (r) { return r.join('\t'); })).join('\n'); (navigator.clipboard ? navigator.clipboard.writeText(tx) : Promise.reject()).then(function () { q.textContent = 'Copied'; }, function () { q.textContent = 'Copy is blocked here'; }); setTimeout(function () { q.textContent = 'Copy the table'; }, 1800); }], ['Clear', function () { rows.length = 0; draw(); store.set(cur.id, cur.st); }]]);
    draw(); return { rows: rows, add: function (r) { rows.push(r); draw(); store.set(cur.id, cur.st); done('test', rows.length >= 3); }, draw: draw };
  },
  quiz: function (box, qs) {   // [question, [options], index of answer, why]
    var right = 0; if (cur) cur.st.qn = qs.length; qs.forEach(function (q, n) { var f = el('fieldset', 'q'), out = el('p', 'fb'), tried = 0; f.appendChild(el('legend', null, (n + 1) + '. ' + q[0])); out.setAttribute('aria-live', 'polite'); q[1].forEach(function (o, i) { var b = el('button', 'opt', o); b.type = 'button'; b.onclick = function () { if (f.dataset.ok) return; tried++; var Z = cur.st.quiz || (cur.st.quiz = {}); if (!Z[n]) { Z[n] = { q: q[0], a: o, ok: i === q[2], r: q[1][q[2]] }; cur.st.qn = qs.length; store.set(cur.id, cur.st); } if (i === q[2]) { f.dataset.ok = 1; b.classList.add('ok'); right++; out.innerHTML = '<b>Correct.</b> ' + q[3]; if (right === qs.length) done('challenge', true); } else { b.classList.add('no'); b.disabled = true; out.innerHTML = tried > 1 ? '<b>Not that one.</b> Hint: ' + (q[4] || 'go back to the numbered points and read them again.') : '<b>Not that one.</b> Try again.'; } }; f.appendChild(b); }); f.appendChild(out); if (VFE.teacher) f.appendChild(el('p', 'fb', '<b>Teacher view. Answer:</b> ' + q[1][q[2]] + '. ' + q[3])); box.appendChild(f); });
  },
  order: function (box, items, why) {   // items in the correct order (first = oldest)
    if (cur) cur.st.qn = 1; var L = items.map(function (t, i) { return [t, i]; }), r = rng(5); L.sort(function () { return r() - 0.5; }); var ol = el('ol', 'ord'), out = el('p', 'fb'); out.setAttribute('aria-live', 'polite');
    function draw(foc) { ol.innerHTML = ''; L.forEach(function (q, i) { var li = el('li', null, '<span>' + q[0] + '</span>'); [[-1, 'Move up', '↑'], [1, 'Move down', '↓']].forEach(function (d) { var b = el('button', 'btn sq', d[2]); b.type = 'button'; b.setAttribute('aria-label', d[1] + ': ' + q[0]); b.disabled = !L[i + d[0]]; b.onclick = function () { var x = L[i]; L[i] = L[i + d[0]]; L[i + d[0]] = x; out.textContent = ''; draw([i + d[0], d[0]]); }; li.appendChild(b); }); ol.appendChild(li); }); if (foc) { var c = ol.children[foc[0]].querySelectorAll('button')[foc[1] < 0 ? 0 : 1]; if (!c.disabled) c.focus(); } }
    draw(); box.appendChild(ol); UI.btns(box, [['Check my order', function () { var bad = L.filter(function (q, i) { return q[1] !== i; }).length, Z = cur.st.quiz || (cur.st.quiz = {}); if (!Z[0]) { Z[0] = { q: 'Put the events in order, oldest first', a: L.map(function (q) { return q[0]; }).join(' → '), ok: !bad, r: items.join(' → ') }; cur.st.qn = 1; store.set(cur.id, cur.st); } [].forEach.call(ol.children, function (li, i) { li.className = L[i][1] === i ? 'ok' : 'no'; }); if (!bad) { out.innerHTML = '<b>Correct.</b> ' + why; done('challenge', true); } else out.innerHTML = '<b>' + (L.length - bad) + ' of ' + L.length + ' are in the right place.</b> Rule to use: a feature that cuts across another is younger than it.'; }, 1]]); box.appendChild(out); if (VFE.teacher) box.appendChild(el('div', 'model', '<p><b>Teacher view. Correct order:</b></p><ol><li>' + items.join('</li><li>') + '</li></ol>'));
  },
  done: function (s, ok) { done(s, ok); }, hazards: function (n, L) { if (!cur) return; var Z = cur.st.quiz || (cur.st.quiz = {}); if (!Z[0]) { Z[0] = { q: 'Safety inspection: find the six hazards without help', a: L.join(', ') || 'none found without help', ok: n === 6, r: 'all six', m: 6, got: n }; cur.st.qn = 1; store.set(cur.id, cur.st); } }, finish: function (n, marks) { if (cur) { if (!cur.st.exam || n >= cur.st.exam.n) cur.st.exam = { n: n, marks: marks }; cur.st.best = Math.max(cur.st.best || 0, n); store.set(cur.id, cur.st); } }, noise: noise, fbm: fbm, rng: rng, step: step
};

/* ---- opening a world ---- */
var STEPS = [['question', 'Question'], ['explore', 'Explore'], ['test', 'Test'], ['explain', 'Explain'], ['challenge', 'Challenge'], ['reflect', 'Reflect']];
function done(s, ok) { if (!cur || !ok) return; cur.st.done[s] = 1; store.set(cur.id, cur.st); marks(); }
function marks() { document.querySelectorAll('#steps button').forEach(function (b) { b.classList.toggle('done', !!cur.st.done[b.dataset.s]); }); }
function openSpot(i, quiet) {
  var s = cur.w.spots[i], c = $('#card'); cur.st.found[i] = 1; store.set(cur.id, cur.st); if (cur.w.spots.every(function (x, j) { return cur.st.found[j]; })) done('explore', true);
  if (cur.E.pin) cur.E.pin.forEach(function (q, j) { q.b.classList.toggle('on', j === i); q.b.classList.toggle('seen', !!cur.st.found[j]); });
  c.innerHTML = ''; var h = el('h3', null, s.n); c.appendChild(h); c.appendChild(el('p', null, s.t)); var r = el('div', 'row'); r.appendChild(sayBtn(s.n + '. ' + s.t)); var nx = el('button', 'btn', 'Next point'), x = el('button', 'btn sq', '×'); x.setAttribute('aria-label', 'Close'); nx.onclick = function () { openSpot((i + 1) % cur.w.spots.length); }; x.onclick = function () { c.hidden = true; if (cur.w.onspot) cur.w.onspot(null, cur.E); cur.E.pin.forEach(function (q) { q.b.classList.remove('on'); }); }; r.appendChild(nx); r.appendChild(x); c.appendChild(r); c.hidden = false;
  if (s.cam) cur.E.fly(s.cam, s.look || s.p); if (cur.w.onspot) cur.w.onspot(s, cur.E); if (cur.step === 'explore') count(); if (VFE.onspot) VFE.onspot(i);
}
function info(title, text) { var c = $('#card'); c.innerHTML = ''; c.appendChild(el('h3', null, title)); c.appendChild(el('p', null, text)); var r = el('div', 'row'); r.appendChild(sayBtn(title + '. ' + text)); var x = el('button', 'btn sq', '×'); x.setAttribute('aria-label', 'Close'); x.onclick = function () { c.hidden = true; }; r.appendChild(x); c.appendChild(r); c.hidden = false; }
UI.info = info; UI.spot = function (i) { openSpot(i); };
function count() { var n = Object.keys(cur.st.found).length, e = $('#cnt'); if (e) e.textContent = n + ' of ' + cur.w.spots.length + ' points opened'; document.querySelectorAll('#plist button').forEach(function (b, i) { b.classList.toggle('seen', !!cur.st.found[i]); }); }
// without 3D drawing, any part that needs the scene explains itself and the rest still works
function part(f, b) { if (!cur.flat) { f(); return; } try { f(); } catch (e) { b.appendChild(el('p', 'mute', 'This part needs 3D drawing, which this browser has switched off. The reading, explanation and questions still work.')); } }
function showStep(k) {
  cur.step = k; var w = cur.w, b = $('#pbody'); if (window.speechSynthesis) speechSynthesis.cancel(); b.innerHTML = ''; b.scrollTop = 0;
  document.querySelectorAll('#steps button').forEach(function (q) { var on = q.dataset.s === k; q.setAttribute('aria-current', on ? 'step' : 'false'); if (on && q.scrollIntoView) { var p = q.parentNode; p.scrollLeft = q.offsetLeft - 16; } });
  if (k !== 'explore') $('#card').hidden = true;   // an open point would cover the scene in the next step
  if (w.onstep && !cur.flat) w.onstep(k, cur.E);
  if (k === 'question') {
    b.appendChild(el('h2', null, w.q)); b.appendChild(el('p', null, w.intro)); b.appendChild(sayBtn(w.q + ' ' + w.intro)); var l = el('label', 'lab', 'Answer the question now, before you explore. A prediction is enough.'), a = el('textarea'); a.id = 'pred'; l.htmlFor = 'pred'; a.rows = 3; a.value = cur.st.pred || ''; a.oninput = function () { cur.st.pred = a.value; store.set(cur.id, cur.st); done('question', a.value.trim().length > 7); }; b.appendChild(l); b.appendChild(a); b.appendChild(el('details', null, '<summary>Hint</summary><p>' + w.hint + '</p>'));
  } else if (k === 'explore') {
    b.appendChild(el('h2', null, 'Explore this place')); b.appendChild(el('p', null, w.how)); var c = el('p', 'cnt'); c.id = 'cnt'; b.appendChild(c); if (w.controls) part(function () { w.controls(b, cur.E, UI); }, b);
    var o = el('ol', 'plist'); o.id = 'plist'; w.spots.forEach(function (s, i) { var li = el('li'), q = el('button', null, s.n); q.type = 'button'; q.onclick = function () { openSpot(i); if (innerWidth < 900) scrollTo({ top: 0, behavior: CALM ? 'auto' : 'smooth' }); }; li.appendChild(q); o.appendChild(li); }); b.appendChild(o); count();
  } else if (k === 'test') { b.appendChild(el('h2', null, w.testTitle)); b.appendChild(el('p', null, w.testText)); part(function () { w.test(b, cur.E, UI); }, b); b.appendChild(el('p', 'mute', w.model)); }
  else if (k === 'explain') {
    b.appendChild(el('h2', null, w.exp[0])); var a2 = el('textarea'), m = el('div', 'model'); a2.rows = 6; a2.id = 'exp'; a2.setAttribute('aria-label', 'Your explanation'); a2.value = cur.st.exp || ''; b.appendChild(el('p', null, w.exp[1])); b.appendChild(a2); a2.oninput = function () { cur.st.exp = a2.value; store.set(cur.id, cur.st); }; m.hidden = !VFE.teacher; m.innerHTML = '<h3>Model answer</h3><ul>' + w.exp[2].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; var ms = el('p', 'fb'); UI.btns(b, [['Show the model answer', function () { if (a2.value.trim().split(/\s+/).length < 8) { ms.textContent = 'Write at least one full sentence first, then compare it with the model answer.'; return; } ms.textContent = ''; m.hidden = false; done('explain', true); }, 1]]); b.appendChild(ms); b.appendChild(m);
  } else if (k === 'challenge') { b.appendChild(el('h2', null, w.chTitle)); b.appendChild(el('p', null, w.chText)); part(function () { w.challenge(b, cur.E, UI); }, b); }
  else {
    b.appendChild(el('h2', null, 'What can you do now?')); var R = cur.st.can || (cur.st.can = {}); w.can.forEach(function (x, i) { var l = el('label', 'chk'), c = el('input'); c.type = 'checkbox'; c.id = 'can' + i; c.checked = !!R[i]; c.onchange = function () { R[i] = c.checked; store.set(cur.id, cur.st); done('reflect', w.can.some(function (_, j) { return R[j]; })); }; l.appendChild(c); l.appendChild(document.createTextNode(x)); b.appendChild(l); }); var l2 = el('label', 'lab', 'One thing I will improve'), a3 = el('textarea'); a3.id = 'imp'; l2.htmlFor = 'imp'; a3.rows = 2; a3.value = cur.st.imp || ''; a3.oninput = function () { cur.st.imp = a3.value; store.set(cur.id, cur.st); }; b.appendChild(l2); b.appendChild(a3); if (VFE.handin) VFE.handin(b);
  }
  var i = STEPS.findIndex(function (s) { return s[0] === k; }); if (STEPS[i + 1]) { var nx = UI.btns(b, [['Next: ' + STEPS[i + 1][1], function () { showStep(STEPS[i + 1][0]); if (innerWidth < 900) { var y = $('#panel').offsetTop - $('#stage').offsetHeight; if (scrollY > y) scrollTo(0, Math.max(0, y)); } else $('#panel').scrollTop = 0; }]]); nx[0].parentNode.classList.add('nx'); }
  if (w.learn && window.LabLearn) LabLearn.vfe(k);   // the shared learning layer (labs/learn.js)
  if (VFE.onstep) VFE.onstep(k);
}
function open(id) {
  var w = W[id]; if (!w) return home(); close(); document.body.classList.add('in'); if ($('#home')) $('#home').hidden = true; $('#field').hidden = false; $('#wname').textContent = w.title;  scrollTo(0, 0);
  var E, s = $('#stage'), ld = $('#load'); ld.hidden = false; ld.textContent = 'Opening ' + w.title.toLowerCase() + '…'; $('#card').hidden = true;
  var st = store.get(id, null) || {}; st.done = st.done || {}; st.found = st.found || {}; cur = { id: id, w: w, st: st, E: null };
  $('#bWalk').hidden = !w.ground; $('#steps').hidden = !!w.custom;
  setTimeout(function () {
    if (!cur || cur.id !== id) return;
    try { E = new Env(s); } catch (e) { ld.innerHTML = '3D drawing is switched off in this browser. You can still read every point in the list below.'; cur.E = { pin: [], fly: function () {} }; cur.flat = 1; ui(); return; }
    cur.E = E; E.w = w; E.r.domElement.setAttribute('aria-label', w.alt); E.size(); var ready = function () { if (E.dead) return; ld.hidden = true; pins(); ui(); loop(); };
    E.UI = UI; var p = w.build(E, function (m) { ld.textContent = m; }); if (p && p.then) p.then(ready, function () { ld.textContent = 'The 3D model did not load. Check your connection and open this place again.'; }); else ready();
    var c = E.r.domElement, dn = null;
    c.addEventListener('pointerdown', function (e) { dn = [e.clientX, e.clientY, e.clientX, e.clientY]; E.anim = null; if (E.walk) c.setPointerCapture(e.pointerId); });
    c.addEventListener('pointermove', function (e) { if (dn && E.walk) { E.yaw += (e.clientX - dn[2]) * 0.005; E.pitch = Math.max(-1.3, Math.min(1.2, E.pitch + (e.clientY - dn[3]) * 0.004)); dn[2] = e.clientX; dn[3] = e.clientY; } });
    c.addEventListener('pointerup', function (e) { if (dn && Math.hypot(e.clientX - dn[0], e.clientY - dn[1]) < 6 && w.tap) { var h = E.hit(e); if (h) w.tap(h, E, UI); } dn = null; });
    c.addEventListener('keydown', function (e) { var k = e.key.toLowerCase(); if (E.walk) { E.keys[k] = 1; if (/arrow/.test(k)) e.preventDefault(); } else if (/arrow/.test(k)) { e.preventDefault(); var o = E.cam.position.clone().sub(E.ctl.target), q = new T.Spherical().setFromVector3(o); q.theta += k === 'arrowleft' ? -0.12 : k === 'arrowright' ? 0.12 : 0; q.phi = Math.max(0.1, Math.min(E.ctl.maxPolarAngle, q.phi + (k === 'arrowup' ? -0.1 : k === 'arrowdown' ? 0.1 : 0))); E.cam.position.copy(E.ctl.target).add(o.setFromSpherical(q)); } else if (k === '+' || k === '=' || k === '-') { E.cam.position.sub(E.ctl.target).multiplyScalar(k === '-' ? 1.12 : 0.9).add(E.ctl.target); } });
    c.addEventListener('keyup', function (e) { delete E.keys[e.key.toLowerCase()]; }); c.addEventListener('blur', function () { E.keys = {}; });
    E.ro = new ResizeObserver(function () { E.size(); }); E.ro.observe(s);
  }, 40);
  function pins() { var box = $('#pins'); box.innerHTML = ''; E.pin = w.spots.map(function (s, i) { var b = el('button', cur.st.found[i] ? 'seen' : '', '<i>' + (i + 1) + '</i>'); b.type = 'button'; b.setAttribute('aria-label', s.n); b.title = s.n; b.onclick = function () { openSpot(i); }; box.appendChild(b); return { b: b, s: s }; }); }
  function ui() { if (w.custom) { cur.step = 'custom'; $('#pbody').innerHTML = ''; w.custom($('#pbody'), cur.E, UI); return; } marks(); showStep('question'); }
  function loop() { var last = performance.now(), acc = 0, vis = true; E.io = new IntersectionObserver(function (q) { vis = q[0].isIntersecting; }); E.io.observe(s); if (window.VFE_TEST) { E.frame(0.016); return; } E.r.setAnimationLoop(function (t) { if (E.dead) return; var dt = Math.min(0.06, (t - last) / 1000 || 0); last = t; if (E.xr) { E.frame(dt); return; } if (!vis || document.hidden || E.hold) return; if (E.low) { acc += dt; if (acc < 0.03) return; dt = acc; acc = 0; } E.frame(dt); }); }
}
function close() { if (window.speechSynthesis) speechSynthesis.cancel(); if (cur && cur.E && cur.E.kill) { if (cur.E.ro) cur.E.ro.disconnect(); if (cur.E.io) cur.E.io.disconnect(); cur.E.kill(); } if (AU) sound(false); $('#hud').innerHTML = ''; $('#pins').innerHTML = ''; $('#stage').classList.remove('walking'); $('#bWalk').textContent = 'Walk around'; $('#bWalk').setAttribute('aria-pressed', 'false'); cur = null; }
function home() { close(); document.body.classList.remove('in'); $('#field').hidden = true; $('#home').hidden = false; document.title = 'EduZella Immersive'; cards(); }
function cards() { document.querySelectorAll('#places a').forEach(function (a) { var st = store.get(a.hash.slice(1), {}), n = Object.keys(st.done || {}).length; a.querySelector('.pr').textContent = st.best != null ? 'Best: ' + st.best + ' of 20' : n ? (n === 6 ? 'Finished' : n + ' of 6 steps done') : 'Open'; }); }
var ONE = '';
function one(id) { ONE = id; open(id); }
function route() { if (ONE) return; var h = location.hash.slice(1); if (W[h]) { if (!cur || cur.id !== h) open(h); } else home(); }
window.VFE = { Env: Env, T: T, openSpot: function (i) { openSpot(i); }, world: function (id, o) { W[id] = o; ORDER.push(id); }, rerender: function () { if (!cur || !cur.E) return; if (cur.w.custom) { $('#pbody').innerHTML = ''; cur.w.custom($('#pbody'), cur.E, UI); } else showStep(cur.step || 'question'); }, start: function (id0) {
  $('#steps').innerHTML = STEPS.map(function (s) { return '<button type="button" data-s="' + s[0] + '">' + s[1] + '</button>'; }).join(''); $('#steps').onclick = function (e) { var b = e.target.closest('button'); if (b && cur && cur.E) showStep(b.dataset.s); };
  $('#bWalk').onclick = function () { cur.E.setWalk(!cur.E.walk); cur.E.r.domElement.focus(); }; $('#bHome').onclick = function () { if (cur.E.walk) cur.E.setWalk(false); cur.E.fly(cur.E.home[0], cur.E.home[1]); if (cur.w.onspot) cur.w.onspot(null, cur.E); };
  $('#bPins').onclick = function () { var h = $('#pins').classList.toggle('off'); this.textContent = h ? 'Show numbers' : 'Hide numbers'; }; if (!id0) $('#bBack').onclick = function (e) { e.preventDefault(); location.hash = 'places'; };
  $('#bSound').onclick = function () { sound(this.getAttribute('aria-pressed') !== 'true'); }; $('#bFull').onclick = function () { var f = $('#field'); if (document.fullscreenElement) document.exitFullscreen(); else if (f.requestFullscreen) f.requestFullscreen().catch(function () {}); };
  var j = $('#joy'), k = j.firstElementChild, id = null; function mv(e) { var r = j.getBoundingClientRect(), x = (e.clientX - r.left - r.width / 2) / (r.width / 2), y = (e.clientY - r.top - r.height / 2) / (r.height / 2), m = Math.hypot(x, y); if (m > 1) { x /= m; y /= m; } cur.E.joy = [x, y]; k.style.transform = 'translate(' + x * 30 + 'px,' + y * 30 + 'px)'; } j.onpointerdown = function (e) { id = e.pointerId; j.setPointerCapture(id); mv(e); }; j.onpointermove = function (e) { if (e.pointerId === id) mv(e); }; j.onpointerup = j.onpointercancel = function () { id = null; cur.E.joy = [0, 0]; k.style.transform = ''; };
  if (id0) { one(id0); return; } addEventListener('hashchange', route); route(); }, get cur() { return cur; }, step: function (k) { showStep(k); }, spot: openSpot, UI: UI };
})();
