/* BioScienceVista 3D Labs, by George Apidi (5 Dec 2026).
   True 3D laboratories drawn with three.js: turn them, zoom in, change the variables and record results.
   Each lab has its own page, /simulations/3d-<lab>/ (so it follows the level rules of the lessons that link to it);
   Lab3D.mount(element, '<lab>') draws it. /simulations/3d/ lists them. Recorded results are saved to the student's
   lab record (table sim_attempts, sim = '3d-<lab>'), the same place as the other virtual laboratories.
   The older simulations and animations (sim.js, labs/*.js) are separate and are not changed by this file. */
(function () {
'use strict';
var REG = [], BY = {}, uid = 0;
function def(key, o) { o.key = key; REG.push(o); BY[key] = o; }
function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
function fx(x, n) { return (+x).toFixed(n); }
function sf(x, n) { return x === 0 ? '0' : (+x).toPrecision(n).replace(/e\+?(-?\d+)/, ' × 10^$1'); }
var SUBJ = { Biology: '#16a34a', Chemistry: '#ea580c', Physics: '#2563eb', Mathematics: '#4f46e5' };
var CSS = '.l3-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,250px),1fr));gap:14px;margin:10px 0 22px}' +
  '.l3-card{display:grid;gap:6px;align-content:start;text-align:left;font:inherit;color:inherit;background:var(--raised,#fff);border:1px solid var(--line,#dbe3ee);border-top:5px solid var(--k);border-radius:14px;padding:14px 15px;cursor:pointer;box-shadow:0 2px 8px rgba(15,23,42,.06)}' +
  '.l3-card:hover{box-shadow:0 6px 18px rgba(15,23,42,.14);transform:translateY(-1px)}.l3-card b{font-size:1.06rem}.l3-card .lv{font-size:.8rem;color:var(--muted,#526072)}.l3-card .d{font-size:.92rem}.l3-card .go{font-weight:700;color:var(--k)}' +
  '.l3-h{margin:18px 0 0;font-size:1.25rem;display:flex;align-items:center;gap:8px}.l3-h i{width:14px;height:14px;border-radius:4px;background:var(--k);display:inline-block}' +
  '.l3-top{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin:0 0 8px}.l3-top h2{margin:0;font-size:1.4rem;outline:none}.l3-back{font:inherit;font-weight:700;background:none;border:1px solid var(--line,#dbe3ee);border-radius:10px;padding:7px 12px;cursor:pointer;color:inherit}' +
  '.l3-chip{display:inline-block;font-size:.8rem;font-weight:700;border-radius:999px;padding:2px 10px;margin:0 6px 0 0;color:#fff;background:var(--k)}.l3-chip.lv{background:none;color:var(--muted,#526072);border:1px solid var(--line,#dbe3ee)}' +
  '.l3-main{display:grid;grid-template-columns:minmax(0,1fr) 350px;gap:14px;align-items:start}' +
  '.l3-stage{position:relative;height:min(74vh,600px);min-height:400px;border:1px solid var(--line,#dbe3ee);border-radius:16px;overflow:hidden;background:linear-gradient(180deg,#d6e4f5,#f4f8fd)}' +
  '.l3-stage canvas{display:block;width:100%;height:100%;touch-action:none}.l3-hint{position:absolute;left:10px;bottom:8px;font-size:.82rem;color:#334155;background:rgba(255,255,255,.85);border-radius:8px;padding:2px 9px;pointer-events:none}' +
  '.l3-side{background:var(--raised,#fff);border:1px solid var(--line,#dbe3ee);border-radius:16px;padding:14px 15px;display:grid;gap:10px;align-content:start}.l3-side p{margin:0;font-size:.94rem}.l3-side .note{font-size:.82rem;color:var(--muted,#526072)}' +
  '.l3-ctl label{display:flex;justify-content:space-between;gap:8px;font-weight:700;font-size:.92rem}.l3-ctl output{color:#0f766e;font-variant-numeric:tabular-nums;white-space:nowrap}.l3-ctl input[type=range]{width:100%;accent-color:#0f766e}' +
  '.l3-ctl select{width:100%;font:inherit;padding:7px 8px;border-radius:9px;border:1px solid var(--line,#cbd5e1);background:#fff;color:#0f172a}' +
  '.l3-chk{display:flex;gap:8px;align-items:center;font-size:.93rem}.l3-btns{display:flex;flex-wrap:wrap;gap:8px}.l3-btns button{font:inherit;font-weight:700;border-radius:10px;border:1px solid #94a3b8;background:#fff;color:#0f172a;padding:8px 12px;cursor:pointer}' +
  '.l3-btns button.pri{background:#0f766e;border-color:#0f766e;color:#fff}.l3-btns button:disabled{opacity:.45;cursor:default}' +
  '.l3-read{display:grid;grid-template-columns:1fr 1fr;gap:8px}.l3-read div{background:#f1f5f9;border-radius:10px;padding:7px 10px}.l3-read b{display:block;font-size:1.05rem;color:#0f172a;font-variant-numeric:tabular-nums}.l3-read span{font-size:.78rem;color:#526072}.l3-read .w{grid-column:1/-1}' +
  '.l3-tw{overflow-x:auto}.l3-t{width:100%;border-collapse:collapse;font-size:.86rem;font-variant-numeric:tabular-nums}.l3-t th,.l3-t td{padding:4px 5px;border-bottom:1px solid var(--line,#dbe3ee);text-align:right;white-space:nowrap}.l3-t th{white-space:normal;vertical-align:bottom;font-size:.8rem}.l3-t th:first-child,.l3-t td:first-child{text-align:left}' +
  '.l3-leg{display:grid;grid-template-columns:auto 1fr;gap:3px 8px;font-size:.88rem;align-items:center}.l3-leg i{width:14px;height:14px;border-radius:4px;display:inline-block;border:1px solid rgba(15,23,42,.25)}' +
  '.l3-card:focus-visible,.l3-back:focus-visible,.l3-btns button:focus-visible,.l3-ctl input:focus-visible,.l3-ctl select:focus-visible{outline:3px solid #f59e0b;outline-offset:2px}' +
  '.l3-bs{position:absolute;right:8px;top:8px;font:inherit;font-size:.8rem;font-weight:700;border:1px solid #94a3b8;border-radius:999px;background:rgba(255,255,255,.92);color:#1e293b;padding:3px 10px;cursor:pointer}.l3-bs:focus-visible{outline:3px solid #f59e0b;outline-offset:2px}' +
  '@media (max-width:900px){.l3-main{grid-template-columns:1fr}.l3-stage{height:58vh;min-height:340px}}';

/* ---------- the lab context: scene, camera, helpers for shapes and for the control panel ---------- */
// Battery saver (Phase 4, 15 Dec 2026): on by default for phones with little memory or few cores, with Data Saver, or when the reader asks
// for reduced motion; the reader can switch it in the lab. It draws at normal pixel density, without edge smoothing, at about 30 frames a second.
function lowPower() {
  try { var k = localStorage.getItem('bv-3d-low'); if (k === '1') return true; if (k === '0') return false; } catch (e) {}
  var n = navigator, c = n.connection || {};
  return !!(c.saveData || (n.deviceMemory && n.deviceMemory <= 4) || (n.hardwareConcurrency && n.hardwareConcurrency <= 4) || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches));
}
function Ctx(stage, side, low) {
  var T = THREE, L = this;
  L.stage = stage; L.side = side; L.frame = null; L.low = !!low;
  L.r = new T.WebGLRenderer({ antialias: !L.low, alpha: true, powerPreference: L.low ? 'low-power' : 'default' }); L.r.setPixelRatio(L.low ? 1 : Math.min(window.devicePixelRatio || 1, 2));
  L.r.domElement.setAttribute('role', 'img'); stage.insertBefore(L.r.domElement, stage.firstChild);
  L.scene = new T.Scene(); L.cam = new T.PerspectiveCamera(40, 1, 0.1, 500);
  L.hemi = new T.HemisphereLight(0xffffff, 0x8a99ad, 0.95); L.scene.add(L.hemi);
  L.sun = new T.DirectionalLight(0xffffff, 0.85); L.sun.position.set(6, 10, 8); L.scene.add(L.sun);
  L.ctl = new T.OrbitControls(L.cam, L.r.domElement); L.ctl.enableDamping = true; L.ctl.enablePan = false;
  L.root = new T.Group(); L.scene.add(L.root);
}
var P = Ctx.prototype;
P.size = function () { var w = this.stage.clientWidth, h = this.stage.clientHeight; if (!w || !h) return; this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); };
P.view = function (p, t, min, max) { this.cam.position.set(p[0], p[1], p[2]); this.ctl.target.set(t[0], t[1], t[2]); this.ctl.minDistance = min; this.ctl.maxDistance = max; this.ctl.update(); };
P.v = function (x, y, z) { return new THREE.Vector3(x, y, z); };
P.mat = function (hex, o) { var m = new THREE.MeshStandardMaterial({ color: hex, roughness: 0.5 }); if (o) for (var k in o) m[k] = o[k]; if (o && o.opacity < 1) { m.transparent = true; m.depthWrite = false; } return m; };
P.add = function (o, g) { (g || this.root).add(o); return o; };
P.grp = function (g) { var n = new THREE.Group(); (g || this.root).add(n); return n; };
P.sphere = function (r, mat, pos, g) { var m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), mat); if (pos) m.position.copy(pos); return this.add(m, g); };
P.box = function (w, h, d, mat, pos, g) { var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); if (pos) m.position.copy(pos); return this.add(m, g); };
P.cyl = function (rt, rb, h, mat, pos, g, open) { var m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, 32, 1, !!open), mat); if (pos) m.position.copy(pos); return this.add(m, g); };
P.rod = function (a, b, r, mat, g) {
  var d = new THREE.Vector3().subVectors(b, a), m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 12), mat);
  m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()); return this.add(m, g);
};
P.edges = function (mesh, hex, g) { var e = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry), new THREE.LineBasicMaterial({ color: hex })); e.position.copy(mesh.position); e.quaternion.copy(mesh.quaternion); e.scale.copy(mesh.scale); return this.add(e, g || mesh.parent); };
P.line = function (pts, hex, g) { return this.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: hex })), g); };
P.label = function (text, color, scale, pos, g) {
  var c = document.createElement('canvas'), x = c.getContext('2d'), F = '700 64px system-ui, -apple-system, "Segoe UI", sans-serif'; x.font = F;
  var w = Math.max(128, Math.ceil(x.measureText(text).width) + 44); c.width = w; c.height = 128; x = c.getContext('2d');
  x.font = F; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 12; x.lineJoin = 'round'; x.strokeStyle = 'rgba(255,255,255,.95)'; x.strokeText(text, w / 2, 64);
  x.fillStyle = color || '#0f172a'; x.fillText(text, w / 2, 64);
  var s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthTest: false })), k = scale || 0.4;
  s.scale.set(w / 128 * k, k, 1); s.renderOrder = 9; if (pos) s.position.copy(pos); return this.add(s, g);
};
P.wipe = function (g) {
  g.traverse(function (o) { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } });
  while (g.children.length) g.remove(g.children[0]);
};
P.p = function (html, cls) { var e = el('p', cls || '', html); this.side.appendChild(e); return e; };
P.note = function (html) { return this.p(html, 'note'); };
P.slider = function (label, min, max, val, step, fmt, cb) {
  var id = 'l3c' + (++uid), w = el('div', 'l3-ctl'), lab = el('label'), name = el('span', null, label), out = el('output'), i = el('input');
  lab.htmlFor = id; lab.appendChild(name); lab.appendChild(out); i.type = 'range'; i.id = id; i.min = min; i.max = max; i.step = step; i.value = val;
  function show() { out.textContent = fmt ? fmt(+i.value) : i.value; }
  i.addEventListener('input', function () { show(); if (cb) cb(+i.value); }); show();
  i.wrap = w; i.rename = function (t) { name.textContent = t; }; i.show = show;
  w.appendChild(lab); w.appendChild(i); this.side.appendChild(w); return i;
};
P.pick = function (label, opts, cb) {
  var id = 'l3c' + (++uid), w = el('div', 'l3-ctl'), lab = el('label', null, '<span>' + label + '</span>'), s = el('select'); lab.htmlFor = id; s.id = id;
  opts.forEach(function (o) { var e = el('option'); e.value = o[0]; e.textContent = o[1]; s.appendChild(e); });
  s.addEventListener('change', function () { cb(s.value); }); w.appendChild(lab); w.appendChild(s); this.side.appendChild(w); return s;
};
P.check = function (label, on, cb) {
  var w = el('label', 'l3-chk'), i = el('input'); i.type = 'checkbox'; i.checked = !!on; w.appendChild(i); w.appendChild(document.createTextNode(label));
  i.addEventListener('change', function () { if (cb) cb(i.checked); }); this.side.appendChild(w); return i;
};
P.btns = function (defs) {
  var w = el('div', 'l3-btns'), out = [];
  defs.forEach(function (d) { var b = el('button', d[2] ? 'pri' : ''); b.type = 'button'; b.textContent = d[0]; b.setAttribute('data-send', ''); /* visitors may open, turn and adjust every lab; running and recording need an account (protect.py PV_JS) */ b.addEventListener('click', d[1]); w.appendChild(b); out.push(b); });
  this.side.appendChild(w); return out;
};
P.read = function (defs) {   // defs: [key, label, wide?]
  var w = el('div', 'l3-read'), m = {}; w.setAttribute('aria-live', 'polite');
  defs.forEach(function (d) { var c = el('div', d[2] ? 'w' : ''), b = el('b', null, '–'), s = el('span', null, d[1]); c.appendChild(b); c.appendChild(s); w.appendChild(c); m[d[0]] = b; });
  this.side.appendChild(w); return function (k, t) { m[k].textContent = t; };
};
P.table = function (heads, o) {   // every row added is saved to the lab record, unless o.nosave (a table that only displays values)
  var L = this, w = el('div', 'l3-tw'), t = el('table', 'l3-t'), b = el('tbody'), keep = !(o && o.nosave), sv;
  t.innerHTML = '<thead><tr>' + heads.map(function (h) { return '<th scope="col">' + h + '</th>'; }).join('') + '</tr></thead>';
  t.appendChild(b); w.appendChild(t); L.side.appendChild(w);
  if (keep) { sv = L.sv = { id: null, started: null, rows: [], heads: heads, timer: 0, ticked: false, msg: L.note('') }; sv.msg.setAttribute('aria-live', 'polite'); }
  return { n: 0,
    add: function (cells) { var r = el('tr'), row = {}; cells.forEach(function (c, i) { r.appendChild(el('td', null, String(c))); row[heads[i]] = c; }); b.appendChild(r); this.n++; if (keep) { sv.rows.push(row); L.save(); } },
    clear: function () { b.innerHTML = ''; this.n = 0; if (keep) { clearTimeout(sv.timer); if (sv.id) sv.msg.textContent = 'Table cleared. The results you saved before are still in your lab record.'; sv.rows = []; sv.id = null; } } };
};
P.recorder = function (heads, fn, label) { var tab, L = this; L.btns([[label || 'Record this result', function () { tab.add(fn()); }, 1], ['Clear table', function () { tab.clear(); }]]); tab = L.table(heads); return tab; };
P.save = function () {   // one record per table of results; a cleared table starts a new record. Saved 2.5 s after the last row, so a run of rows is one write.
  var L = this, sv = L.sv; if (!sv || !sv.rows.length) return; clearTimeout(sv.timer);
  sv.timer = setTimeout(function () {
    var B = window.BVS, D = B && B.db, local = 'Results are kept on this page only. Sign in to save them to your lab record.';
    if (!D || !D.auth || !L.key) { sv.msg.textContent = local; return; }
    if (!sv.id) { sv.id = window.crypto && crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) { var r = Math.random() * 16 | 0; return (c === 'x' ? r : r & 3 | 8).toString(16); }); sv.started = new Date().toISOString(); }
    D.auth.getSession().then(function (r) {
      var u = r.data && r.data.session && r.data.session.user; if (!u) { sv.msg.textContent = local; return; }
      return D.from('sim_attempts').upsert({ id: sv.id, student_id: u.id, sim: '3d-' + L.key, sim_title: L.title + ' (3D lab)', variables: [], data: sv.rows,
        answers: { Page: location.pathname, _cols: sv.heads.map(function (h) { return [h, h, null]; }) }, scores: {}, score: 0, max_score: 0, hints: 0, trials: sv.rows.length, started_at: sv.started, updated_at: new Date().toISOString() })
        .then(function (x) {
          if (x.error) { sv.msg.textContent = 'Could not reach your account just now. Your results are still on this page.'; return; }
          sv.msg.innerHTML = '✓ Saved to your lab record at ' + new Date().toLocaleTimeString() + '. <a href="/lab-results/">See my lab results</a>';
          if (!sv.ticked) { sv.ticked = true;   /* recording a result ticks off this lab if a teacher set it as work (as vlab.js does) */
            D.rpc('my_todo').then(function (t) { (t.data || []).forEach(function (w) { if (w.state === 'done' || !(w.kind === 'sim' || w.kind === 'link') || String(w.url || '').indexOf('/simulations/3d-' + L.key + '/') < 0) return;
              D.from('assignment_done').insert({ assignment_id: w.id, student_id: u.id }).then(function () {}, function () {}); }); }, function () {}); }
        });
    }).catch(function () { sv.msg.textContent = 'Could not save just now. Your results are still on this page.'; });
  }, 2500);
};
P.legend = function (items) {
  var w = el('div', 'l3-leg'); items.forEach(function (it) { var i = el('i'); i.style.background = it[0]; w.appendChild(i); w.appendChild(el('span', null, it[1])); }); this.side.appendChild(w); return w;
};

/* =========================== BIOLOGY =========================== */
def('dna', { title: 'DNA double helix', subject: 'Biology', level: 'MYP 5 · IGCSE · IB DP · A Level',
  blurb: 'Turn the double helix, find the base pairs and hydrogen bonds, then unzip the strands as helicase does.',
  build: function (L) {
    var SEQ = 'ATGCGTACCGATTAGCCATG', N = SEQ.length, RISE = 0.5, R = 1.5, STEP = Math.PI * 2 / 10, GROOVE = 2.44, y0 = -(N - 1) * RISE / 2;
    var COL = { A: '#22c55e', T: '#fb7185', C: '#3b82f6', G: '#f59e0b' }, PAIR = { A: 'T', T: 'A', C: 'G', G: 'C' };
    var g = L.grp(), labels, spin, show;
    function pt(i, strand, open) {   // right-handed helix, 10 base pairs per turn; the second strand is offset to give a major and a minor groove
      var th = i * STEP + (strand ? GROOVE : 0), p = L.v(R * Math.cos(th), y0 + i * RISE, -R * Math.sin(th));
      if (open > 0) { var mid = i * STEP + GROOVE / 2, s = strand ? 1 : -1; p.x += s * open * -Math.sin(mid); p.z += s * open * -Math.cos(mid); }
      return p;
    }
    function build(unz) {
      L.wipe(g); labels = L.grp(g);
      var bone = L.mat('#64748b', { roughness: 0.35 }), hb = L.mat('#0f172a'), mats = {}; for (var k in COL) mats[k] = L.mat(COL[k]);
      var cut = N - unz, openAt = function (i) { return i <= cut - 0.5 ? 0 : Math.min(1.6, (i - cut + 0.5) * 0.55); };
      [0, 1].forEach(function (st) {
        var pts = []; for (var q = -3; q <= (N - 1) * 6 + 3; q++) pts.push(pt(q / 6, st, openAt(q / 6)));
        L.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), pts.length * 2, 0.13, 10, false), bone), g);
      });
      for (var i = 0; i < N; i++) {
        var o = openAt(i), a = pt(i, 0, o), b = pt(i, 1, o), b1 = SEQ[i], b2 = PAIR[b1], open = o > 0.01;
        var mid = L.v(0, 0, 0).addVectors(a, b).multiplyScalar(0.5), dir = L.v(0, 0, 0).subVectors(b, a).normalize();
        var gap = open ? Math.max(0.2, a.distanceTo(b) * 0.5 - 0.95) : 0.14, e1 = mid.clone().addScaledVector(dir, -gap), e2 = mid.clone().addScaledVector(dir, gap);
        L.rod(a, e1, 0.16, mats[b1], g); L.rod(e2, b, 0.16, mats[b2], g); L.sphere(0.24, bone, a, g); L.sphere(0.24, bone, b, g);
        if (!open) { var n = (b1 === 'G' || b1 === 'C') ? 3 : 2; for (var h = 0; h < n; h++) L.sphere(0.05, hb, mid.clone().setY(mid.y + (h - (n - 1) / 2) * 0.13), g); }
        L.label(b1, '#0f172a', 0.4, a.clone().lerp(e1, 0.55), labels); L.label(b2, '#0f172a', 0.4, b.clone().lerp(e2, 0.55), labels);
      }
      [[pt(-0.9, 0, 0), '5′'], [pt(N - 0.1, 0, openAt(N - 1)), '3′'], [pt(-0.9, 1, 0), '3′'], [pt(N - 0.1, 1, openAt(N - 1)), '5′']].forEach(function (e) { L.label(e[1], '#0f766e', 0.6, e[0], labels); });
      labels.visible = !show || show.checked;
    }
    L.p('Two antiparallel strands wound in a right-handed helix, with 10 base pairs to each turn. Each strand has a sugar-phosphate backbone; the bases pair across the middle.');
    L.legend([[COL.A, 'Adenine (A) pairs with thymine'], [COL.T, 'Thymine (T): 2 hydrogen bonds with A'], [COL.C, 'Cytosine (C) pairs with guanine'], [COL.G, 'Guanine (G): 3 hydrogen bonds with C'], ['#64748b', 'Sugar-phosphate backbone'], ['#0f172a', 'Hydrogen bonds (dark dots)']]);
    L.slider('Unzip the strands', 0, N, 0, 1, function (v) { return v + (v === 1 ? ' pair' : ' pairs'); }, build);
    L.note('In replication, helicase separates the two strands by breaking the hydrogen bonds between the bases.');
    show = L.check('Show labels', true, function (on) { labels.visible = on; }); spin = L.check('Turn slowly', true);
    build(0); L.view([10, 2.5, 17], [0, 0, 0], 6, 36);
    L.frame = function (dt) { if (spin.checked) g.rotation.y += dt * 0.25; };
  } });

def('enzyme', { title: 'Catalase and hydrogen peroxide', subject: 'Biology', level: 'MYP 4–5 · IGCSE · IB DP · A Level',
  blurb: 'Stand a boiling tube in a water bath, change the temperature and pH, and measure the height of oxygen foam.',
  build: function (L) {
    var glass = L.mat('#9cc7e0', { opacity: 0.28, roughness: 0.05, side: THREE.DoubleSide }), TH = 4.2, TR = 0.42, LIQ = 1.1, MM = 0.045;
    L.box(14, 0.3, 8, L.mat('#b9c4d3', { roughness: 0.9 }), L.v(0, -0.15, 0));
    L.box(6, 2.6, 3.6, glass, L.v(0, 1.3, 0)); L.box(5.8, 1.9, 3.4, L.mat('#3b82f6', { opacity: 0.3, roughness: 0.1 }), L.v(0, 1.0, 0));
    var tube = L.grp(); tube.position.set(-0.6, 0.5, 0);
    L.cyl(TR, TR, TH, glass, L.v(0, TH / 2 + TR, 0), tube, true);
    var base = L.add(new THREE.Mesh(new THREE.SphereGeometry(TR, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), glass), tube); base.position.y = TR;
    L.cyl(TR - 0.05, TR - 0.05, LIQ, L.mat('#cfe8f5', { opacity: 0.6, roughness: 0.1 }), L.v(0, TR + LIQ / 2 - 0.1, 0), tube);
    var potato = L.box(0.36, 0.36, 0.36, L.mat('#e3c98a', { roughness: 0.8 }), L.v(0, TR + 0.12, 0), tube); potato.rotation.set(0.3, 0.5, 0.1);
    var foamM = L.mat('#ffffff', { roughness: 1 }), foam = L.cyl(TR - 0.05, TR - 0.05, 1, foamM, null, tube);
    var cap = L.add(new THREE.Mesh(new THREE.SphereGeometry(TR - 0.05, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), foamM), tube); cap.scale.y = 0.35;
    var bub = []; for (var i = 0; i < 14; i++) { var b = L.sphere(0.035 + (i % 4) * 0.01, L.mat('#ffffff', { opacity: 0.85 }), null, tube); b.userData.o = (i * 0.37) % 1; bub.push(b); }
    var y00 = tube.position.y + TR + LIQ - 0.1;
    L.box(0.28, 60 * MM + 0.3, 0.04, L.mat('#fcd34d', { roughness: 0.6 }), L.v(0.15, y00 + 30 * MM, 0));
    for (var m = 0; m <= 60; m += 10) { L.box(0.2, 0.012, 0.05, L.mat('#172033'), L.v(0.15, y00 + m * MM, 0.01)); L.label(String(m), '#92400e', 0.3, L.v(0.72, y00 + m * MM, 0)); }
    L.label('mm', '#92400e', 0.3, L.v(0.72, y00 + 60 * MM + 0.32, 0));
    var th = L.grp(); th.position.set(1.9, 0.35, 0.6); th.rotation.z = -0.12;
    L.cyl(0.07, 0.07, 3.6, glass, L.v(0, 1.9, 0), th); L.sphere(0.12, L.mat('#ef4444'), L.v(0, 0.1, 0), th); var merc = L.cyl(0.035, 0.035, 1, L.mat('#ef4444'), null, th);
    var tg = L.grp();
    [['water bath', 2.2, 0.35, 2.3], ['boiling tube', -2.1, 4.9, 0], ['potato in hydrogen peroxide', -4.3, 1.5, 0], ['thermometer', 3.3, 4.3, 0.6]].forEach(function (n) { L.label(n[0], '#0f172a', 0.52, L.v(n[1], n[2], n[3])); });
    var T = 40, pH = 7, t = 0, h = 0, running = false, done = false, trial = 0;
    function rate() { var fT = T <= 40 ? Math.exp(-Math.pow((T - 40) / 16, 2)) : Math.exp(-Math.pow((T - 40) / 8, 2)); return fT * Math.exp(-Math.pow((pH - 7) / 1.9, 2)); }   // 0 to 1: a model curve, not measured data
    L.p('A piece of potato in hydrogen peroxide. Catalase in the potato breaks the hydrogen peroxide down to water and oxygen, and the oxygen makes foam. Set the conditions, run for 60 seconds and record the height of the foam.');
    var sT = L.slider('Temperature of the water bath', 10, 70, 40, 5, function (v) { return v + ' °C'; }, function (v) { T = v; tlab(); show(); });
    var sP = L.slider('pH of the buffer', 3, 11, 7, 1, null, function (v) { pH = v; });
    var set = L.read([['t', 'time'], ['h', 'height of foam']]);
    var B = L.btns([['Start', function () { if (done) reset(); running = true; lock(true); }, 1], ['Record trial', function () { trial++; tab.add([trial, T, pH, Math.round(h)]); B[1].disabled = true; }], ['Reset', reset]]);
    var tab = L.table(['Trial', '°C', 'pH', 'Foam / mm']);
    L.note('Model data for illustration, not measured results. Change one variable at a time and keep the other the same.');
    function lock(on) { B[0].disabled = on; sT.disabled = sP.disabled = on; }
    function tlab() { L.wipe(tg); L.label(T + ' °C', '#c2410c', 0.5, L.v(3.3, 3.8, 0.6), tg); }
    function show() {
      set('t', Math.round(t) + ' s'); set('h', Math.round(h) + ' mm');
      var hh = Math.max(0.001, h * MM); foam.scale.y = hh; foam.position.y = TR + LIQ - 0.1 + hh / 2; foam.visible = cap.visible = h > 0.2; cap.position.y = TR + LIQ - 0.1 + hh;
      var k = (T - 10) / 60; merc.scale.y = 0.6 + k * 2.6; merc.position.y = 0.1 + merc.scale.y / 2;
    }
    function reset() { t = 0; h = 0; running = false; done = false; lock(false); B[1].disabled = true; show(); }
    B[1].disabled = true; tlab(); show(); L.view([5.5, 5.0, 12.5], [0, 2.3, 0], 6, 28); L.ctl.maxPolarAngle = Math.PI / 2 - 0.05;
    L.frame = function (dt, now) {
      if (running) { t = Math.min(60, t + dt * 6); h = 60 * rate() * (t / 60); if (t >= 60) { running = false; done = true; lock(false); B[1].disabled = false; } show(); }
      var act = running ? rate() : 0;
      bub.forEach(function (b, i) { var p = (now * 0.6 * (0.6 + b.userData.o) + b.userData.o) % 1; b.visible = act > 0.03 && i < 2 + act * 12; b.position.set(Math.sin(i * 2.4) * 0.2, TR + 0.2 + p * (LIQ - 0.4), Math.cos(i * 1.7) * 0.2); });
    };
  } });

def('diffusion', { title: 'Diffusion in a gas', subject: 'Biology', level: 'MYP 1–3 · IGCSE · Cambridge Lower Secondary · Kenya CBE',
  blurb: 'Remove the partition and watch particles spread by random motion until both halves hold about the same number.',
  build: function (L) {
    var BX = 10, BY = 5, BZ = 5, N = 80, Pt = [], open = false, T = 300, time = 0, next = 0;
    var boxm = L.box(BX, BY, BZ, L.mat('#bfdbfe', { opacity: 0.12, side: THREE.DoubleSide }), L.v(0, BY / 2, 0)); L.edges(boxm, 0x64748b);
    L.box(BX + 2, 0.2, BZ + 2, L.mat('#b9c4d3', { roughness: 0.9 }), L.v(0, -0.1, 0));
    var part = L.box(0.08, BY, BZ, L.mat('#f59e0b', { opacity: 0.45 }), L.v(0, BY / 2, 0)), pm = L.mat('#0d9488', { roughness: 0.3 });
    for (var i = 0; i < N; i++) Pt.push({ m: L.sphere(0.15, pm), v: L.v(0, 0, 0) });
    function init() {
      open = false; part.visible = true; time = 0; next = 0; tab.clear(); B[0].disabled = false;
      Pt.forEach(function (p, i) { var r = function (k) { return ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1; };
        p.m.position.set(-BX / 2 + 0.3 + r(1) * (BX / 2 - 0.6), 0.3 + r(2) * (BY - 0.6), -BZ / 2 + 0.3 + r(3) * (BZ - 0.6)); p.v.set(r(4) - 0.5, r(5) - 0.5, r(6) - 0.5).normalize().multiplyScalar(2.2 + r(7) * 1.6); });
      count();
    }
    function count() { var l = 0; Pt.forEach(function (p) { if (p.m.position.x < 0) l++; }); set('l', String(l)); set('r', String(N - l)); set('t', fx(time, 0) + ' s'); return l; }
    L.p('All the gas particles start on the left of a partition. Each particle moves in a straight line until it hits a wall. Remove the partition and record how the numbers change.');
    L.slider('Temperature', 100, 600, 300, 50, function (v) { return v + ' K'; }, function (v) { T = v; });
    var set = L.read([['l', 'left half'], ['r', 'right half'], ['t', 'time since the partition was removed', 1]]);
    var B = L.btns([['Remove the partition', function () { open = true; part.visible = false; B[0].disabled = true; time = 0; next = 0; }, 1], ['Reset', init]]);
    var tab = L.table(['Time / s', 'Left', 'Right']);
    L.note('The table fills in every 2 seconds for 20 seconds. Net movement is from the higher concentration to the lower one, although every particle moves at random. Hotter particles move faster, so diffusion is faster.');
    init(); L.view([9, 8, 14], [0, 2.2, 0], 6, 34);
    L.frame = function (dt) {
      var k = Math.sqrt(T / 300) * Math.min(dt, 0.05);
      Pt.forEach(function (p) { var q = p.m.position, v = p.v; q.addScaledVector(v, k);
        if (q.y < 0.2) { q.y = 0.2; v.y = Math.abs(v.y); } if (q.y > BY - 0.2) { q.y = BY - 0.2; v.y = -Math.abs(v.y); }
        if (q.z < -BZ / 2 + 0.2) { q.z = -BZ / 2 + 0.2; v.z = Math.abs(v.z); } if (q.z > BZ / 2 - 0.2) { q.z = BZ / 2 - 0.2; v.z = -Math.abs(v.z); }
        if (q.x < -BX / 2 + 0.2) { q.x = -BX / 2 + 0.2; v.x = Math.abs(v.x); } if (q.x > BX / 2 - 0.2) { q.x = BX / 2 - 0.2; v.x = -Math.abs(v.x); }
        if (!open && q.x > -0.25) { q.x = -0.25; v.x = -Math.abs(v.x); } });
      if (open) { time += Math.min(dt, 0.05); var l = count(); if (time >= next && next <= 20) { tab.add([next, l, N - l]); next += 2; } }
    };
  } });

def('sav', { title: 'Surface area to volume: agar cubes', subject: 'Biology', level: 'MYP 3–5 · IGCSE · IB DP · A Level',
  blurb: 'Three agar cubes soak in acid. See how far the acid has diffused and why small cubes lose their colour first.',
  build: function (L) {
    var S = [1, 2, 3], X = [-3.2, -0.8, 2.6], RATE = 0.05, g = L.grp(), t = 0, cut;
    L.box(11, 0.2, 6, L.mat('#f8fafc', { roughness: 0.9 }), L.v(0, -0.1, 0));
    var dish = L.box(10, 0.7, 5, L.mat('#bae6fd', { opacity: 0.25, side: THREE.DoubleSide }), L.v(0, 0.35, 0)); L.edges(dish, 0x64748b);
    function draw() {
      L.wipe(g); tab.clear(); var d = RATE * t;
      S.forEach(function (s, i) {
        var half = cut.checked, w = half ? s / 2 : s, zc = half ? -s / 4 : 0;
        var outer = L.box(s, s, w, L.mat('#e2e8f0', { opacity: half ? 0.55 : 0.35 }), L.v(X[i], s / 2, zc), g); L.edges(outer, 0x475569, g);
        var c = s - 2 * d; if (c > 0.001) L.box(c, c, half ? c / 2 : c, L.mat('#ec4899'), L.v(X[i], s / 2, half ? -c / 4 : 0), g);
        L.label(s + ' cm', '#0f172a', 0.42, L.v(X[i], s + 0.35, 0), g);
        var pink = c > 0 ? Math.pow(c / s, 3) * 100 : 0;
        tab.add([s, 6 * s * s, s * s * s, fx(6 / s, 1) + ' : 1', fx(pink, 0) + ' %']);
      });
      set('d', fx(d * 10, 1) + ' mm');
    }
    L.p('Agar cubes with sides of 1, 2 and 3 cm contain a pink indicator. They are placed in dilute acid. As the acid diffuses in, the agar it reaches turns colourless.');
    L.slider('Time in the acid', 0, 10, 0, 0.5, function (v) { return fx(v, 1) + ' min'; }, function (v) { t = v; draw(); });
    cut = L.check('Cut the cubes in half to see inside', true, draw);
    var set = L.read([['d', 'distance the acid has diffused into every cube', 1]]);
    var tab = L.table(['Side / cm', 'Surface area / cm²', 'Volume / cm³', 'SA : V', 'Still pink'], { nosave: true });
    L.recorder(['Time / min', 'Depth / mm', '1 cm cube pink', '2 cm cube pink', '3 cm cube pink'], function () { var d = RATE * t; return [fx(t, 1), fx(d * 10, 1)].concat(S.map(function (q) { var c = q - 2 * d; return fx(c > 0 ? Math.pow(c / q, 3) * 100 : 0, 0) + ' %'; })); });
    L.note('The acid moves in at the same speed in every cube (model value 0.5 mm per minute, for illustration). A small cube has more surface for each cm³ of volume, so diffusion reaches all of it sooner.');
    draw(); L.view([1, 6.5, 11], [0, 1.2, 0], 5, 30); L.ctl.maxPolarAngle = Math.PI / 2 - 0.03;
  } });

/* =========================== CHEMISTRY =========================== */
def('vsepr', { title: 'Shapes of molecules (VSEPR)', subject: 'Chemistry', level: 'MYP 5 · IB DP · A Level',
  blurb: 'Build seven molecules in 3D, from linear carbon dioxide to octahedral sulfur hexafluoride, and read their bond angles.',
  build: function (L) {
    var EL = { H: ['#e5e7eb', 0.3], C: ['#374151', 0.46], N: ['#2563eb', 0.46], O: ['#dc2626', 0.44], F: ['#a3e635', 0.4], Cl: ['#16a34a', 0.52], P: ['#f97316', 0.56], S: ['#eab308', 0.56], B: ['#f9a8d4', 0.46] };
    function cone(a) { var th = Math.asin(Math.sqrt((1 - Math.cos(a * Math.PI / 180)) / 1.5)), o = []; for (var i = 0; i < 3; i++) { var f = i * 2 * Math.PI / 3; o.push([Math.sin(th) * Math.cos(f), -Math.cos(th), Math.sin(th) * Math.sin(f)]); } return o; }
    var hw = 52.25 * Math.PI / 180, lp = 57 * Math.PI / 180, eq = [0, 1, 2].map(function (i) { var f = i * 2 * Math.PI / 3; return [Math.cos(f), 0, Math.sin(f)]; });
    var M = [
      { f: 'CO₂', n: 'carbon dioxide', c: 'C', x: 'O', b: [[1, 0, 0], [-1, 0, 0]], l: [], ord: 2, shape: 'Linear', ang: '180°', dom: '2 (two double bonds)', A: [[null, '180°', [0, 0.75, 0]]] },
      { f: 'BF₃', n: 'boron trifluoride', c: 'B', x: 'F', b: [0, 1, 2].map(function (i) { var f = Math.PI / 2 + i * 2 * Math.PI / 3; return [Math.cos(f), Math.sin(f), 0]; }), l: [], shape: 'Trigonal planar', ang: '120°', dom: '3 bonding', A: [[[0, 1], '120°']] },
      { f: 'CH₄', n: 'methane', c: 'C', x: 'H', b: cone(109.47).concat([[0, 1, 0]]), l: [], shape: 'Tetrahedral', ang: '109.5°', dom: '4 bonding', A: [[[0, 1], '109.5°']] },
      { f: 'NH₃', n: 'ammonia', c: 'N', x: 'H', b: cone(107), l: [[0, 1, 0]], shape: 'Trigonal pyramidal', ang: '107°', dom: '3 bonding, 1 lone pair', A: [[[0, 1], '107°']] },
      { f: 'H₂O', n: 'water', c: 'O', x: 'H', b: [[Math.sin(hw), -Math.cos(hw), 0], [-Math.sin(hw), -Math.cos(hw), 0]], l: [[0, Math.cos(lp), Math.sin(lp)], [0, Math.cos(lp), -Math.sin(lp)]], shape: 'Bent (V-shaped)', ang: '104.5°', dom: '2 bonding, 2 lone pairs', A: [[[0, 1], '104.5°']] },
      { f: 'PCl₅', n: 'phosphorus pentachloride', c: 'P', x: 'Cl', b: [[0, 1, 0], [0, -1, 0]].concat(eq), l: [], shape: 'Trigonal bipyramidal', ang: '90° and 120°', dom: '5 bonding', A: [[[0, 2], '90°'], [[2, 3], '120°']] },
      { f: 'SF₆', n: 'sulfur hexafluoride', c: 'S', x: 'F', b: [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], l: [], shape: 'Octahedral', ang: '90°', dom: '6 bonding', A: [[[0, 2], '90°']] }
    ], g = L.grp(), cur = 2, lone, angs, spin, BL = 1.7;
    function draw() {
      L.wipe(g); var m = M[cur], bond = L.mat('#94a3b8'), ce = EL[m.c], xe = EL[m.x], O = L.v(0, 0, 0);
      L.sphere(ce[1], L.mat(ce[0]), O, g); L.label(m.c, m.c === 'C' ? '#ffffff' : '#0f172a', 0.36, O, g);
      m.b.forEach(function (d) {
        var e = L.v(d[0], d[1], d[2]).multiplyScalar(BL);
        if (m.ord === 2) { var off = L.v(0, 0.09, 0); L.rod(O.clone().add(off), e.clone().add(off), 0.05, bond, g); L.rod(O.clone().sub(off), e.clone().sub(off), 0.05, bond, g); }
        else L.rod(O, e, 0.07, bond, g);
        L.sphere(xe[1], L.mat(xe[0]), e, g); L.label(m.x, '#0f172a', 0.32, e, g);
      });
      if (lone.checked) m.l.forEach(function (d) {
        var dir = L.v(d[0], d[1], d[2]), s = L.sphere(0.42, L.mat('#a78bfa', { opacity: 0.45 }), dir.clone().multiplyScalar(0.72), g);
        s.scale.set(0.8, 1.35, 0.8); s.quaternion.setFromUnitVectors(L.v(0, 1, 0), dir);
        var side = L.v(0, 0, 0).crossVectors(dir, L.v(1, 0, 0)).normalize().multiplyScalar(0.11);
        L.sphere(0.06, L.mat('#4c1d95'), dir.clone().multiplyScalar(0.85).add(side), g); L.sphere(0.06, L.mat('#4c1d95'), dir.clone().multiplyScalar(0.85).sub(side), g);
      });
      if (angs.checked) m.A.forEach(function (a) {
        var p = a[2] ? L.v(a[2][0], a[2][1], a[2][2]) : L.v(0, 0, 0).add(L.v.apply(L, m.b[a[0][0]])).add(L.v.apply(L, m.b[a[0][1]])).normalize().multiplyScalar(0.95);
        L.label(a[1], '#b45309', 0.36, p, g);
      });
      set('n', m.f + ', ' + m.n); set('s', m.shape); set('a', m.ang); set('d', m.dom);
    }
    L.p('Electron domains around the central atom repel each other and move as far apart as possible. Lone pairs repel more strongly than bonding pairs, so they squeeze the bond angles.');
    L.pick('Molecule', M.map(function (m, i) { return [i, m.f + '  ' + m.n]; }), function (v) { cur = +v; draw(); }).value = 2;
    var set = L.read([['n', 'molecule', 1], ['s', 'shape'], ['a', 'bond angle'], ['d', 'electron domains on the central atom', 1]]);
    lone = L.check('Show lone pairs', true, draw); angs = L.check('Show bond angles', true, draw); spin = L.check('Turn slowly', true);
    L.recorder(['Molecule', 'Shape', 'Bond angle', 'Electron domains'], function () { var m = M[cur]; return [m.f, m.shape, m.ang, m.dom]; }, 'Record this molecule');
    L.note('Lone pairs are drawn as purple lobes to show where the non-bonding electrons are; the lobes are a model, not a measured shape.');
    draw(); L.view([3.5, 2.2, 6.5], [0, 0, 0], 3, 16);
    L.frame = function (dt) { if (spin.checked) g.rotation.y += dt * 0.35; };
  } });

def('lattice', { title: 'Giant structures: salt, diamond and graphite', subject: 'Chemistry', level: 'MYP 4–5 · IGCSE · IB DP · A Level',
  blurb: 'Walk around an ionic lattice and two giant covalent structures, and count the neighbours of each particle.',
  build: function (L) {
    var g = L.grp(), spin;
    function bonds(pts, len, r, mat) { for (var i = 0; i < pts.length; i++) for (var j = i + 1; j < pts.length; j++) if (Math.abs(pts[i].distanceTo(pts[j]) - len) < 0.05) L.rod(pts[i], pts[j], r, mat, g); }
    var K = {
      nacl: function () {
        var d = 1.7, pts = [], cl = L.mat('#22c55e'), na = L.mat('#8b5cf6');
        for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) for (var k = 0; k < 3; k++) { var p = L.v((i - 1) * d, (j - 1) * d, (k - 1) * d); pts.push(p); if ((i + j + k) % 2 === 0) L.sphere(0.52, cl, p, g); else L.sphere(0.34, na, p, g); }
        bonds(pts, d, 0.035, L.mat('#94a3b8')); leg([['#22c55e', 'Chloride ion, Cl⁻'], ['#8b5cf6', 'Sodium ion, Na⁺']]);
        return ['Sodium chloride, NaCl', 'Giant ionic lattice', 'Each ion has 6 nearest neighbours of the opposite charge', 'Strong electrostatic attraction in every direction: high melting point; conducts only when molten or dissolved, when the ions can move', [5, 4, 8]];
      },
      diamond: function () {
        var a = 4.2, F = [], c = L.mat('#374151'), pts = [], i;
        for (i = 0; i < 8; i++) F.push([i & 1, (i >> 1) & 1, (i >> 2) & 1]);
        F = F.concat([[0.5, 0.5, 0], [0.5, 0.5, 1], [0.5, 0, 0.5], [0.5, 1, 0.5], [0, 0.5, 0.5], [1, 0.5, 0.5], [0.25, 0.25, 0.25], [0.75, 0.75, 0.25], [0.75, 0.25, 0.75], [0.25, 0.75, 0.75]]);
        F.forEach(function (f) { var p = L.v((f[0] - 0.5) * a, (f[1] - 0.5) * a, (f[2] - 0.5) * a); pts.push(p); L.sphere(0.3, c, p, g); });
        bonds(pts, a * Math.sqrt(3) / 4, 0.07, L.mat('#94a3b8')); var cube = L.box(a, a, a, L.mat('#ffffff', { opacity: 0.02 }), null, g); L.edges(cube, 0xcbd5e1, g); leg([['#374151', 'Carbon atom']]);
        return ['Diamond', 'Giant covalent structure', 'Each carbon atom is bonded to 4 others in a tetrahedral arrangement (see the four atoms inside the cube)', 'Strong covalent bonds in three dimensions: very hard, very high melting point; no delocalised electrons, so it does not conduct electricity', [6, 4, 8.5]];
      },
      graphite: function () {
        var b = 1.42, gap = 3.35, c = L.mat('#374151'), s3 = Math.sqrt(3), all = [];
        for (var ly = 0; ly < 3; ly++) { var pts = [], sh = ly % 2 ? b : 0;
          for (var i = 0; i < 4; i++) for (var j = 0; j < 3; j++) [0, 1].forEach(function (bb) { var x = (i + j / 2) * s3 * b - 4.9, z = j * 1.5 * b + bb * b + sh - 3.2; var p = L.v(x, (ly - 1) * gap, z); pts.push(p); L.sphere(0.3, c, p, g); });
          bonds(pts, b, 0.07, L.mat('#94a3b8')); all.push(pts); }
        leg([['#374151', 'Carbon atom']]);
        return ['Graphite', 'Giant covalent structure in layers', 'Each carbon atom is bonded to 3 others in flat hexagonal layers', 'One electron from each atom is delocalised, so graphite conducts electricity; only weak forces act between the layers, so they slide over each other', [11, 6, 15]];
      }
    }, lg;
    function leg(items) { if (lg) lg.remove(); lg = L.legend(items); L.side.insertBefore(lg, nt); }
    function draw(k) { L.wipe(g); g.rotation.y = 0; var r = K[k](); set('n', r[0]); set('t', r[1]); set('c', r[2]); set('p', r[3]); L.view(r[4], [0, 0, 0], 4, 34); }
    L.p('Giant structures have no separate molecules: the pattern of particles repeats in every direction. Choose a structure, turn it and count the neighbours of one particle.');
    L.pick('Structure', [['nacl', 'Sodium chloride (ionic)'], ['diamond', 'Diamond (covalent)'], ['graphite', 'Graphite (covalent, layers)']], draw);
    var set = L.read([['n', 'structure', 1], ['t', 'type', 1], ['c', 'neighbours', 1], ['p', 'how the structure explains the properties', 1]]);
    spin = L.check('Turn slowly', true); var nt = L.note('Ball-and-stick models: the sticks in the sodium chloride lattice show the arrangement of the ions, not covalent bonds. Particles are drawn smaller than their real relative size so that you can see inside.');
    draw('nacl'); L.frame = function (dt) { if (spin.checked) g.rotation.y += dt * 0.25; };
  } });

def('gas', { title: 'Gas laws: particles in a cylinder', subject: 'Chemistry', level: 'MYP 4–5 · IGCSE · IB DP · A Level',
  blurb: 'Move the piston, heat the gas or add more of it. The pressure follows pV = nRT; record results for each gas law.',
  build: function (L) {
    var W = 6, V = 25, T = 300, n = 1, Pt = [], pm = L.mat('#ea580c', { roughness: 0.3 }), R = 8.31;
    var wall = L.box(W, 5.4, W, L.mat('#bfdbfe', { opacity: 0.12, side: THREE.DoubleSide }), L.v(0, 2.7, 0)); L.edges(wall, 0x64748b);
    L.box(W + 2, 0.2, W + 2, L.mat('#b9c4d3', { roughness: 0.9 }), L.v(0, -0.1, 0));
    var piston = L.grp(); L.box(W - 0.1, 0.25, W - 0.1, L.mat('#64748b'), L.v(0, 0.125, 0), piston); L.cyl(0.18, 0.18, 3, L.mat('#475569'), L.v(0, 1.7, 0), piston);
    for (var i = 0; i < 80; i++) { var r = function (k) { return ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1; };
      Pt.push({ m: L.sphere(0.13, pm, L.v((r(1) - 0.5) * (W - 0.6), 0.3 + r(2) * 1.8, (r(3) - 0.5) * (W - 0.6))), v: L.v(r(4) - 0.5, r(5) - 0.5, r(6) - 0.5).normalize().multiplyScalar(3 + r(7) * 2) }); }
    function h() { return V / 10; }
    function show() { piston.position.y = h(); var np = Math.round(40 * n); Pt.forEach(function (p, i) { p.m.visible = i < np; if (p.m.position.y > h() - 0.2) p.m.position.y = h() - 0.2; });
      set('p', sf(n * R * T / V, 3) + ' kPa'); set('pv', sf(n * R * T / 1000, 3) + ' kJ'); }
    L.p('A fixed amount of an ideal gas is trapped under a piston. Change one variable at a time and record the pressure to test Boyle’s law, the pressure law and the effect of the amount of gas.');
    L.slider('Volume', 10, 50, 25, 5, function (v) { return v + ' dm³'; }, function (v) { V = v; show(); });
    L.slider('Temperature', 200, 600, 300, 50, function (v) { return v + ' K'; }, function (v) { T = v; show(); });
    L.slider('Amount of gas', 0.5, 2, 1, 0.5, function (v) { return fx(v, 1) + ' mol'; }, function (v) { n = v; show(); });
    var set = L.read([['p', 'pressure'], ['pv', 'p × V']]);
    L.btns([['Record', function () { tab.add([V, T, fx(n, 1), sf(n * R * T / V, 3)]); }, 1], ['Clear table', function () { tab.clear(); }]]);
    var tab = L.table(['V / dm³', 'T / K', 'n / mol', 'p / kPa']);
    L.note('The pressure is calculated from pV = nRT with R = 8.31 J K⁻¹ mol⁻¹. The moving particles are a picture of the model: there are far more particles in a real gas, and they are far smaller.');
    show(); L.view([9, 7, 13], [0, 2.6, 0], 6, 34);
    L.frame = function (dt) {
      var k = Math.sqrt(T / 300) * Math.min(dt, 0.05), top = h() - 0.15, e = W / 2 - 0.15;
      Pt.forEach(function (p) { if (!p.m.visible) return; var q = p.m.position, v = p.v; q.addScaledVector(v, k);
        if (q.y < 0.15) { q.y = 0.15; v.y = Math.abs(v.y); } if (q.y > top) { q.y = top; v.y = -Math.abs(v.y); }
        if (q.x < -e) { q.x = -e; v.x = Math.abs(v.x); } if (q.x > e) { q.x = e; v.x = -Math.abs(v.x); }
        if (q.z < -e) { q.z = -e; v.z = Math.abs(v.z); } if (q.z > e) { q.z = e; v.z = -Math.abs(v.z); } });
    };
  } });

def('titration', { title: 'Acid-base titration', subject: 'Chemistry', level: 'MYP 5 · IGCSE · IB DP · A Level',
  blurb: 'Run sodium hydroxide from a burette into hydrochloric acid until the indicator just turns pink, then find the acid concentration.',
  build: function (L) {
    var glass = L.mat('#6fa8c9', { opacity: 0.38, roughness: 0.05, side: THREE.DoubleSide }), steel = L.mat('#64748b', { roughness: 0.4 }), CB = 0.1, VA = 25, ca, v = 0, run = 0, drop = 0, BH = 4.4, BY = 2.9;
    L.box(12, 0.2, 7, L.mat('#b9c4d3', { roughness: 0.9 }), L.v(0, -0.1, 0)); L.box(3.2, 0.2, 2.2, L.mat('#334155'), L.v(-0.6, 0.1, 0)); L.cyl(0.07, 0.07, 8, steel, L.v(-1.8, 4.2, 0));
    L.rod(L.v(-1.8, 6.3, 0), L.v(0, 6.3, 0), 0.05, steel); L.box(1.6, 0.04, 1.6, L.mat('#ffffff'), L.v(0, 0.22, 0));
    L.cyl(0.13, 0.13, BH, glass, L.v(0, BY + BH / 2, 0), null, true); L.cyl(0.03, 0.03, 0.6, glass, L.v(0, BY - 0.3, 0)); L.box(0.42, 0.08, 0.08, L.mat('#1d4ed8'), L.v(0, BY - 0.08, 0));
    var liq = L.cyl(0.11, 0.11, 1, L.mat('#bae6fd', { opacity: 0.75 })), dropm = L.sphere(0.05, L.mat('#bae6fd')); dropm.visible = false;
    for (var s = 0; s <= 50; s += 10) L.label(String(s), '#0f172a', 0.3, L.v(0.5, BY + BH - s / 50 * BH, 0));
    L.label('cm³', '#0f172a', 0.26, L.v(0.62, BY + BH + 0.3, 0));
    L.cyl(0.26, 0.95, 1.5, glass, L.v(0, 0.99, 0), null, true); L.cyl(0.26, 0.26, 0.6, glass, L.v(0, 2.04, 0), null, true);
    var fm = L.mat('#e0f2fe', { opacity: 0.7 }), fl = L.cyl(0.5, 0.9, 0.5, fm);
    [['burette: 0.100 mol dm⁻³ NaOH', 3.0, 6.9, 0], ['flask: 25.0 cm³ HCl + phenolphthalein', 3.6, 1.2, 0], ['white tile', 1.7, 0.3, 1.2]].forEach(function (n) { L.label(n[0], '#0f172a', 0.42, L.v(n[1], n[2], n[3])); });
    function excess() { return CB * v - ca * VA; }   // millimoles of OH⁻ minus H⁺
    function pH() { var x = excess(), vt = VA + v; if (Math.abs(x) < 1e-9) return 7; return x < 0 ? -Math.log(-x / vt) / Math.LN10 : 14 + Math.log(x / vt) / Math.LN10; }
    function show() {
      var lh = Math.max(0.001, BH * (50 - v) / 50); liq.scale.y = lh; liq.position.y = BY + lh / 2;
      var hl = 0.3 + 0.012 * (VA + v), rt = 0.9 - hl * (0.69 / 1.5); fl.geometry.dispose(); fl.geometry = new THREE.CylinderGeometry(rt, 0.9, hl, 32); fl.position.y = 0.26 + hl / 2;
      var x = excess(), pink = x > 1e-9, deep = Math.min(1, x / 0.05); fm.color.set(pink ? (deep < 0.25 ? '#fbcfe8' : deep < 0.6 ? '#f472b6' : '#db2777') : '#e0f2fe');
      set('v', fx(v, 2) + ' cm³'); set('c', pink ? (deep < 0.25 ? 'pale pink' : 'pink') : 'colourless'); set('ph', meter.checked ? fx(pH(), 2) : 'meter off');
    }
    function add(dv) { if (v + dv > 50.0001) return; v = Math.round((v + dv) * 100) / 100; drop = 0.35; show(); }
    function fresh(newAcid) { if (newAcid) { ca = 0.08 + Math.floor(Math.random() * 11) * 0.0037; tab.clear(); run = 0; ans.textContent = ''; } v = 0; show(); }
    L.p('Find the concentration of the hydrochloric acid. Add sodium hydroxide from the burette until one drop turns the solution in the flask permanently pale pink: that is the end point.');
    var B1 = L.btns([['Add 1.00 cm³', function () { add(1); }, 1], ['Add 0.10 cm³', function () { add(0.1); }], ['Add 1 drop (0.05 cm³)', function () { add(0.05); }]]);
    var set = L.read([['v', 'burette reading'], ['c', 'colour in the flask'], ['ph', 'pH of the mixture', 1]]);
    var meter = L.check('Use a pH meter as well', false, show);
    L.btns([['Record titre', function () { var x = excess(); run++; tab.add([run, fx(v, 2), x <= 1e-9 ? 'colourless: not there yet' : x <= 0.0101 ? 'pale pink: good end point' : 'pink: overshot']); }], ['Refill and repeat', function () { fresh(false); }], ['New acid', function () { fresh(true); }]]);
    var tab = L.table(['Run', 'Titre / cm³', 'Result']);
    L.note('HCl + NaOH → NaCl + H₂O, so n(HCl) = n(NaOH). Concentration of HCl = 0.100 × mean titre ÷ 25.0. Do a rough run first, then go drop by drop near the end point and repeat until two titres agree within 0.10 cm³.');
    L.btns([['Show the concentration of this acid', function () { ans.textContent = 'This acid is ' + fx(ca, 4) + ' mol dm⁻³ HCl, so the end point is at ' + fx(ca * VA / CB, 2) + ' cm³.'; }]]);
    var ans = L.p('', 'note'); ans.setAttribute('aria-live', 'polite');
    fresh(true); L.view([3.8, 4.8, 13], [0.9, 3.7, 0], 4, 30); L.ctl.maxPolarAngle = Math.PI / 2 - 0.03;
    L.frame = function (dt) { if (drop > 0) { drop -= dt; dropm.visible = true; dropm.position.set(0, 2.6 - (0.35 - drop) / 0.35 * 1.9, 0); } else dropm.visible = false; };
  } });

/* =========================== PHYSICS =========================== */
def('pendulum', { title: 'Simple pendulum', subject: 'Physics', level: 'MYP 3–5 · IGCSE · IB DP · A Level · Kenya CBE',
  blurb: 'Time ten swings for different lengths and on different planets, and test how the period depends on length and gravity.',
  build: function (L) {
    var SC = 2.6, PY = 5.2, Lm = 1, g = 9.81, a0 = 10, th = 0, om = 0, t = 0, n = 0, timing = false, fast, steel = L.mat('#64748b', { roughness: 0.4 });
    L.box(9, 0.2, 5, L.mat('#b9c4d3', { roughness: 0.9 }), L.v(0, -0.1, 0)); L.box(2.4, 0.2, 1.6, L.mat('#334155'), L.v(-1.6, 0.1, 0)); L.cyl(0.07, 0.07, PY, steel, L.v(-1.6, PY / 2 + 0.2, 0));
    L.rod(L.v(-1.6, PY, 0), L.v(0.3, PY, 0), 0.05, steel);
    var bob = L.sphere(0.2, L.mat('#dc2626', { roughness: 0.3 })), geo = new THREE.BufferGeometry().setFromPoints([L.v(0, PY, 0), L.v(0, 0, 0)]), str = L.add(new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0x0f172a })));
    function place() { var x = Math.sin(th) * Lm * SC, y = PY - Math.cos(th) * Lm * SC; bob.position.set(x, y, 0); geo.attributes.position.setXYZ(1, x, y, 0); geo.attributes.position.needsUpdate = true; }
    function rest() { timing = false; th = a0 * Math.PI / 180; om = 0; t = 0; n = 0; place(); set('t', '0.00 s'); set('n', '0'); B[0].disabled = false; }
    L.p('The bob is pulled to one side and released. One complete swing is there and back again. Time ten swings and divide by ten to find the period.');
    L.slider('Length of the string', 0.2, 1.5, 1, 0.1, function (v) { return fx(v, 2) + ' m'; }, function (v) { Lm = v; rest(); });
    L.slider('Angle of release', 5, 20, 10, 5, function (v) { return v + '°'; }, function (v) { a0 = v; rest(); });
    L.pick('Gravitational field strength', [[9.81, 'Earth: 9.81 N kg⁻¹'], [1.62, 'Moon: 1.62 N kg⁻¹'], [3.71, 'Mars: 3.71 N kg⁻¹'], [24.8, 'Jupiter: 24.8 N kg⁻¹']], function (v) { g = +v; rest(); });
    var set = L.read([['t', 'stopwatch'], ['n', 'complete swings']]);
    var B = L.btns([['Release and time 10 swings', function () { rest(); timing = true; B[0].disabled = true; }, 1], ['Clear table', function () { tab.clear(); }]]);
    fast = L.check('Run 4 times faster (the stopwatch still shows real time)', false);
    var tab = L.table(['L / m', 'g / N kg⁻¹', 'Angle', '10 swings / s', 'Period T / s']);
    L.note('The motion is calculated from the forces on the bob, with no air resistance. Compare your periods with T = 2π√(L ÷ g), which is accurate for small angles.');
    rest(); L.view([2.5, 4, 11], [0, 3, 0], 4, 30);
    L.frame = function (dt) {
      if (!timing) return; var left = Math.min(dt, 0.05) * (fast.checked ? 4 : 1), h = 0.0005;
      while (left > 0 && timing) { var o0 = om; om += -(g / Lm) * Math.sin(th) * h; th += om * h; t += h; left -= h;
        if (o0 > 0 && om <= 0) { n++; if (n === 10) { timing = false; var tt = t - h * (-om) / (o0 - om); tab.add([fx(Lm, 2), g, a0 + '°', fx(tt, 2), fx(tt / 10, 3)]); B[0].disabled = false; } } }
      place(); set('t', fx(t, 2) + ' s'); set('n', String(n));
    };
  } });

def('projectile', { title: 'Projectile motion', subject: 'Physics', level: 'MYP 4–5 · IGCSE · IB DP · A Level',
  blurb: 'Launch a ball at any speed and angle, follow its path in 3D and measure the range, the greatest height and the time of flight.',
  build: function (L) {
    var S = 0.2, X0 = -9.5, g = 9.81, u = 20, an = 45, h0 = 0, flying = false, t = 0, tf = 0, path = L.grp(), gm = L.mat('#5fbf7a', { roughness: 1 });
    L.box(22, 0.2, 8, gm, L.v(0.5, -0.1, 0));
    for (var d = 0; d <= 100; d += 10) { L.box(0.04, 0.02, 8, L.mat('#166534'), L.v(X0 + d * S, 0.01, 0)); L.label(d + ' m', '#14532d', 0.55, L.v(X0 + d * S, 0.35, 4.4)); }
    var tower = L.box(0.5, 1, 0.5, L.mat('#64748b'), L.v(X0, 0.5, 0)), ball = L.sphere(0.16, L.mat('#dc2626', { roughness: 0.3 })), barrel = L.cyl(0.07, 0.07, 0.9, L.mat('#1e293b'));
    function pos(tt) { var a = an * Math.PI / 180; return L.v(X0 + u * Math.cos(a) * tt * S, (h0 + u * Math.sin(a) * tt - 0.5 * g * tt * tt) * S, 0); }
    function calc() { var a = an * Math.PI / 180, vy = u * Math.sin(a); tf = (vy + Math.sqrt(vy * vy + 2 * g * h0)) / g; return { tf: tf, R: u * Math.cos(a) * tf, H: h0 + vy * vy / (2 * g) }; }
    function setup() {
      flying = false; t = 0; var a = an * Math.PI / 180; tower.scale.y = Math.max(0.02, h0 * S); tower.position.y = h0 * S / 2; ball.position.copy(pos(0));
      barrel.position.set(X0 + Math.cos(a) * 0.45, h0 * S + Math.sin(a) * 0.45, 0); barrel.rotation.z = a - Math.PI / 2;
      L.wipe(path); var c = calc(), pts = []; for (var i = 0; i <= 60; i++) pts.push(pos(c.tf * i / 60)); L.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineDashedMaterial({ color: 0x64748b, dashSize: 0.2, gapSize: 0.14 })), path).computeLineDistances();
      set('t', '–'); set('r', '–'); set('h', '–'); B[0].disabled = false;
    }
    L.p('A ball is launched over level ground. Air resistance is ignored, so the only force on the ball is its weight: the horizontal velocity stays constant while the vertical velocity changes at 9.81 m s⁻².');
    L.slider('Launch speed', 5, 30, 20, 1, function (v) { return v + ' m s⁻¹'; }, function (v) { u = v; setup(); });
    L.slider('Launch angle', 10, 80, 45, 5, function (v) { return v + '°'; }, function (v) { an = v; setup(); });
    L.slider('Launch height', 0, 10, 0, 1, function (v) { return v + ' m'; }, function (v) { h0 = v; setup(); });
    var set = L.read([['t', 'time of flight'], ['r', 'range'], ['h', 'greatest height above the ground', 1]]);
    var B = L.btns([['Launch', function () { setup(); flying = true; B[0].disabled = true; }, 1], ['Clear table', function () { tab.clear(); }]]);
    var tab = L.table(['u / m s⁻¹', 'Angle', 'h / m', 't / s', 'Range / m', 'Max height / m']);
    L.note('The dashed line is the predicted path. Try pairs of angles that add up to 90° from ground level, and find the angle that gives the greatest range.');
    setup(); L.view([1, 5.5, 23], [1, 2.6, 0], 6, 50); L.ctl.maxPolarAngle = Math.PI / 2 - 0.02;
    L.frame = function (dt) {
      if (!flying) return; t += Math.min(dt, 0.05);
      if (t >= tf) { t = tf; flying = false; var c = calc(); set('t', fx(c.tf, 2) + ' s'); set('r', fx(c.R, 1) + ' m'); set('h', fx(c.H, 1) + ' m'); tab.add([u, an + '°', h0, fx(c.tf, 2), fx(c.R, 1), fx(c.H, 1)]); B[0].disabled = false; }
      ball.position.copy(pos(t));
    };
  } });

def('seasons', { title: 'Earth, Sun and the seasons', subject: 'Physics', level: 'MYP 1–3 · IGCSE · Cambridge Lower Secondary · Kenya CBE',
  blurb: 'Move the Earth around its orbit and see how the tilt of its axis changes the seasons, the height of the noon Sun and the length of the day.',
  build: function (L) {
    var R = 7, EPS = 23.44 * Math.PI / 180, KEY = [79, 172, 266, 355, 444], day = 172, lat = -1.29, axis = L.v(Math.sin(EPS), Math.cos(EPS), 0), spinA = 0, spin;
    L.hemi.intensity = 0.28; L.sun.intensity = 0; L.add(new THREE.PointLight(0xffffff, 1.7, 0));
    L.sphere(1.2, new THREE.MeshBasicMaterial({ color: 0xfbbf24 }), L.v(0, 0, 0)); L.label('Sun', '#92400e', 0.5, L.v(0, 1.75, 0));
    var ring = []; for (var i = 0; i <= 120; i++) ring.push(L.v(R * Math.cos(i / 120 * 2 * Math.PI), 0, R * Math.sin(i / 120 * 2 * Math.PI))); L.line(ring, 0x64748b);
    function phase(d) { if (d < 79) d += 365; for (var i = 0; i < 4; i++) if (d <= KEY[i + 1]) return (i - 1 + (d - KEY[i]) / (KEY[i + 1] - KEY[i])) * Math.PI / 2; return 1.5 * Math.PI; }   // angle moved since the June solstice
    function ang(d) { return Math.PI + phase(d); }
    function at(d, r) { var a = ang(d); return L.v((r || R) * Math.cos(a), 0, -(r || R) * Math.sin(a)); }
    [[79, 'March equinox'], [172, 'June solstice'], [266, 'September equinox'], [355, 'December solstice']].forEach(function (m) { L.label(m[1], '#334155', 0.5, at(m[0], R + 1.5).setY(-0.9)); });
    var earth = L.grp(); earth.quaternion.setFromUnitVectors(L.v(0, 1, 0), axis); var sp = L.grp(earth);
    L.sphere(1, L.mat('#3b82f6', { roughness: 0.8 }), null, sp); L.cyl(0.03, 0.03, 3.1, L.mat('#0f172a'), null, sp);
    var eqr = L.add(new THREE.Mesh(new THREE.TorusGeometry(1.005, 0.015, 8, 48), L.mat('#ffffff')), sp); eqr.rotation.x = Math.PI / 2;
    L.label('N', '#0f172a', 0.42, L.v(0, 1.8, 0), sp); var mark = L.sphere(0.09, new THREE.MeshBasicMaterial({ color: 0xdc2626 }), null, sp);
    var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], ML = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    function date(d) { var m = 0; while (d > ML[m]) { d -= ML[m]; m++; } return d + ' ' + MON[m]; }
    function season(d, north) { var s = d >= 79 && d < 172 ? 0 : d >= 172 && d < 266 ? 1 : d >= 266 && d < 355 ? 2 : 3; if (!north) s = (s + 2) % 4; return ['Spring', 'Summer', 'Autumn', 'Winter'][s]; }
    function show() {
      earth.position.copy(at(day)); var f = lat * Math.PI / 180; mark.position.set(1.03 * Math.cos(f), 1.03 * Math.sin(f), 0);
      var dec = Math.asin(Math.sin(EPS) * Math.cos(phase(day))), el0 = 90 - Math.abs(lat - dec * 180 / Math.PI), x = -Math.tan(f) * Math.tan(dec);
      var hrs = x <= -1 ? 24 : x >= 1 ? 0 : 2 * Math.acos(x) * 180 / Math.PI / 15;
      set('d', date(day)); set('n', season(day, true)); set('s', season(day, false)); set('e', el0 < 0 ? 'Sun below the horizon' : fx(el0, 1) + '°'); set('h', fx(hrs, 1) + ' hours');
      set('dec', fx(Math.abs(dec * 180 / Math.PI), 1) + '° ' + (dec >= 0 ? 'N' : 'S'));
    }
    L.p('The Earth’s axis is tilted 23.4° and keeps pointing the same way in space as the Earth orbits the Sun. The hemisphere tilted towards the Sun has summer: the Sun is higher in the sky and the days are longer.');
    L.slider('Date', 1, 365, 172, 1, date, function (v) { day = v; show(); });
    L.pick('Place (red dot)', [[-1.29, 'Nairobi, 1.3° S'], [0, 'On the equator, 0°'], [30.04, 'Cairo, 30.0° N'], [51.51, 'London, 51.5° N'], [-33.87, 'Sydney, 33.9° S'], [69.65, 'Tromsø, 69.6° N']], function (v) { lat = +v; show(); });
    var set = L.read([['d', 'date', 1], ['n', 'northern hemisphere'], ['s', 'southern hemisphere'], ['e', 'height of the Sun at noon'], ['h', 'length of the day'], ['dec', 'latitude where the noon Sun is overhead', 1]]);
    spin = L.check('Spin the Earth (day and night)', false);
    L.recorder(['Date', 'Latitude', 'Noon Sun height', 'Day length / h'], function () { var f = lat * Math.PI / 180, dec = Math.asin(Math.sin(EPS) * Math.cos(phase(day))), x = -Math.tan(f) * Math.tan(dec), e0 = 90 - Math.abs(lat - dec * 180 / Math.PI);
      return [date(day), fx(Math.abs(lat), 1) + '° ' + (lat >= 0 ? 'N' : 'S'), e0 < 0 ? 'below horizon' : fx(e0, 1) + '°', fx(x <= -1 ? 24 : x >= 1 ? 0 : 2 * Math.acos(x) * 180 / Math.PI / 15, 1)]; });
    L.note('Not to scale: the real Sun is 109 times wider than the Earth and about 11 700 Earth-widths away. The seasons are caused by the tilt, not by the distance from the Sun. Noon height and day length are calculated from the tilt, ignoring the bending of light by the atmosphere. The orbit is drawn as a circle with the equinoxes and solstices a quarter of a turn apart (20 March, 21 June, 23 September, 21 December); dates between them are spaced evenly, so values can be slightly out.');
    show(); L.view([2, 12, 22], [0, -0.5, 0], 5, 48);
    L.frame = function (dt) {
      var q = earth.quaternion.clone().invert(), l = earth.position.clone().multiplyScalar(-1).normalize().applyQuaternion(q), noon = Math.atan2(-l.z, l.x);
      if (spin.checked) spinA += dt * 1.2; else spinA = 0; sp.rotation.y = noon + spinA;
    };
  } });

def('waves', { title: 'Ripple tank: two-source interference', subject: 'Physics', level: 'MYP 5 · IGCSE · IB DP · A Level',
  blurb: 'Two dippers make circular waves that overlap. Find the lines of calm water and the lines of big waves, and link them to path difference.',
  build: function (L) {
    var W = 14, SEG = 84, lam = 2, sep = 4, two, run = true, px = 2, PZ = 5, time = 0;
    var geo = new THREE.PlaneGeometry(W, W, SEG, SEG); geo.rotateX(-Math.PI / 2);
    var pos = geo.attributes.position, col = new Float32Array(pos.count * 3); geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    L.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45, side: THREE.DoubleSide })));
    var s1 = L.cyl(0.08, 0.08, 1.4, L.mat('#0f172a')), s2 = L.cyl(0.08, 0.08, 1.4, L.mat('#0f172a')), probe = L.sphere(0.16, new THREE.MeshBasicMaterial({ color: 0xdc2626 }));
    var l1 = L.label('S₁', '#0f172a', 0.4), l2 = L.label('S₂', '#0f172a', 0.4), lp = L.label('P', '#b91c1c', 0.4);
    function show() {
      s1.position.set(-sep / 2, 0.7, -3); s2.position.set(sep / 2, 0.7, -3); s2.visible = l2.visible = two.checked; l1.position.set(-sep / 2, 1.7, -3); l2.position.set(sep / 2, 1.7, -3);
      probe.position.set(px, 0.5, PZ); lp.position.set(px, 1.0, PZ);
      var r1 = Math.hypot(px + sep / 2, PZ + 3), r2 = Math.hypot(px - sep / 2, PZ + 3), dl = Math.abs(r1 - r2) / lam, fr = dl - Math.floor(dl);
      set('pd', two.checked ? fx(Math.abs(r1 - r2), 2) + ' cm = ' + fx(dl, 2) + ' λ' : 'one source only');
      set('k', !two.checked ? 'no interference' : (fr < 0.12 || fr > 0.88) ? 'constructive: big waves' : Math.abs(fr - 0.5) < 0.12 ? 'destructive: almost calm' : 'in between');
    }
    L.p('Two dippers, S₁ and S₂, vibrate in step. Where crest meets crest the waves add (constructive interference); where crest meets trough they cancel (destructive interference).');
    L.slider('Wavelength, λ', 1, 3, 2, 0.25, function (v) { return fx(v, 2) + ' cm'; }, function (v) { lam = v; show(); });
    L.slider('Distance between the sources', 1, 8, 4, 0.5, function (v) { return fx(v, 1) + ' cm'; }, function (v) { sep = v; show(); });
    L.slider('Move the point P', -6, 6, 2, 0.25, function (v) { return fx(v, 2) + ' cm'; }, function (v) { px = v; show(); });
    var set = L.read([['pd', 'path difference at P: |S₁P − S₂P|', 1], ['k', 'at P', 1]]);
    two = L.check('Second source on', true, show); L.check('Freeze the waves', false, function (on) { run = !on; });
    L.recorder(['λ / cm', 'Source gap / cm', 'P / cm', 'Path difference / λ', 'At P'], function () { var r1 = Math.hypot(px + sep / 2, PZ + 3), r2 = Math.hypot(px - sep / 2, PZ + 3), dl = Math.abs(r1 - r2) / lam, fr = dl - Math.floor(dl);
      return [fx(lam, 2), fx(sep, 1), fx(px, 2), two.checked ? fx(dl, 2) : 'one source', !two.checked ? 'no interference' : (fr < 0.12 || fr > 0.88) ? 'constructive' : Math.abs(fr - 0.5) < 0.12 ? 'destructive' : 'in between']; });
    L.note('Constructive interference: path difference = nλ. Destructive interference: path difference = (n + ½)λ. Heights are exaggerated so that the pattern is easy to see; the model ignores reflections from the edges of the tank.');
    show(); L.view([0, 13, 17], [0, 0, 0.5], 5, 44); L.ctl.maxPolarAngle = Math.PI / 2 - 0.05;
    L.frame = function (dt) {
      if (run) time += Math.min(dt, 0.05); var k = 2 * Math.PI / lam, w = 5, on2 = two.checked;
      for (var i = 0; i < pos.count; i++) {
        var x = pos.getX(i), z = pos.getZ(i), r1 = Math.hypot(x + sep / 2, z + 3), r2 = Math.hypot(x - sep / 2, z + 3);
        var y = Math.cos(k * r1 - w * time) / Math.sqrt(1 + r1) + (on2 ? Math.cos(k * r2 - w * time) / Math.sqrt(1 + r2) : 0);
        pos.setY(i, y * 0.32); var c = Math.max(-1, Math.min(1, y * 0.9));
        col[i * 3] = 0.2 + 0.35 * (c + 1) / 2 + (c > 0 ? 0.4 * c : 0); col[i * 3 + 1] = 0.45 + 0.25 * (c + 1) / 2 + (c > 0 ? 0.25 * c : 0); col[i * 3 + 2] = 0.75 + 0.2 * (c + 1) / 2;
      }
      pos.needsUpdate = true; geo.attributes.color.needsUpdate = true; geo.computeVertexNormals();
    };
  } });

/* =========================== MATHEMATICS =========================== */
def('solids', { title: 'Volume and surface area of solids', subject: 'Mathematics', level: 'MYP 2–5 · IGCSE · Cambridge Lower Secondary · Kenya CBE',
  blurb: 'Stretch a cuboid, cylinder, cone, sphere or pyramid and watch its volume and surface area change with each dimension.',
  build: function (L) {
    var g = L.grp(), kind = 'cuboid', A, B, C, PI = Math.PI;
    var K = {
      cuboid: { n: ['Length', 'Width', 'Height'], f: function (a, b, c) { return { geo: new THREE.BoxGeometry(a, c, b), h: c, V: a * b * c, S: 2 * (a * b + a * c + b * c), fv: 'V = l × w × h', fs: 'A = 2(lw + lh + wh)' }; } },
      cylinder: { n: ['Radius', null, 'Height'], f: function (r, _, h) { return { geo: new THREE.CylinderGeometry(r, r, h, 48), h: h, V: PI * r * r * h, S: 2 * PI * r * r + 2 * PI * r * h, fv: 'V = πr²h', fs: 'A = 2πr² + 2πrh' }; } },
      cone: { n: ['Radius', null, 'Height'], f: function (r, _, h) { var l = Math.sqrt(r * r + h * h); return { geo: new THREE.ConeGeometry(r, h, 48), h: h, V: PI * r * r * h / 3, S: PI * r * r + PI * r * l, fv: 'V = ⅓πr²h', fs: 'A = πr² + πrl, slant height l = ' + fx(l, 2) + ' cm' }; } },
      sphere: { n: ['Radius', null, null], f: function (r) { return { geo: new THREE.SphereGeometry(r, 40, 24), h: 2 * r, V: 4 / 3 * PI * r * r * r, S: 4 * PI * r * r, fv: 'V = ⁴⁄₃πr³', fs: 'A = 4πr²' }; } },
      pyramid: { n: ['Side of the square base', null, 'Height'], f: function (a, _, h) { var s = Math.sqrt(h * h + a * a / 4), geo = new THREE.ConeGeometry(a / Math.SQRT2, h, 4); geo.rotateY(PI / 4); return { geo: geo, h: h, V: a * a * h / 3, S: a * a + 2 * a * s, fv: 'V = ⅓a²h', fs: 'A = a² + 2as, slant height s = ' + fx(s, 2) + ' cm' }; } }
    };
    function draw() {
      L.wipe(g); var k = K[kind], a = +A.value, b = +B.value, c = +C.value, r = k.f(a, b, c), m = new THREE.Mesh(r.geo, L.mat('#818cf8', { opacity: 0.55, side: THREE.DoubleSide })); m.position.y = r.h / 2; g.add(m);
      if (kind !== 'sphere') L.edges(m, 0x312e81, g);
      [A, B, C].forEach(function (s, i) { s.wrap.hidden = !k.n[i]; if (k.n[i]) s.rename(k.n[i]); });
      set('v', fx(r.V, 1) + ' cm³'); set('s', fx(r.S, 1) + ' cm²'); set('fv', r.fv); set('fs', r.fs); set('q', fx(r.S / r.V, 2) + ' cm⁻¹');
    }
    L.box(16, 0.1, 16, L.mat('#e2e8f0', { roughness: 1 }), L.v(0, -0.06, 0)); L.add(new THREE.GridHelper(16, 16, 0x94a3b8, 0xcbd5e1));
    L.p('Each square on the floor is 1 cm by 1 cm. Choose a solid and change one dimension at a time. What happens to the volume when you double the radius? And the surface area?');
    L.pick('Solid', [['cuboid', 'Cuboid'], ['cylinder', 'Cylinder'], ['cone', 'Cone'], ['sphere', 'Sphere'], ['pyramid', 'Square-based pyramid']], function (v) { kind = v; draw(); });
    var cm = function (v) { return fx(v, 1) + ' cm'; };
    A = L.slider('Length', 1, 6, 3, 0.5, cm, draw); B = L.slider('Width', 1, 6, 2, 0.5, cm, draw); C = L.slider('Height', 1, 8, 4, 0.5, cm, draw);
    var set = L.read([['v', 'volume'], ['s', 'total surface area'], ['fv', 'volume formula', 1], ['fs', 'surface area formula', 1], ['q', 'surface area ÷ volume', 1]]);
    L.recorder(['Solid', 'Dimensions / cm', 'Volume / cm³', 'Surface area / cm²'], function () { var k = K[kind], v = [+A.value, +B.value, +C.value], r = k.f(v[0], v[1], v[2]); r.geo.dispose();
      return [kind, k.n.map(function (n, i) { return n ? n.toLowerCase() + ' ' + fx(v[i], 1) : null; }).filter(Boolean).join(', '), fx(r.V, 1), fx(r.S, 1)]; });
    L.note('Values are rounded to 1 decimal place and use π = 3.14159…');
    draw(); L.view([9, 8, 13], [0, 2.5, 0], 5, 40); L.ctl.maxPolarAngle = Math.PI / 2 - 0.02;
  } });

def('vectors', { title: 'Vectors in three dimensions', subject: 'Mathematics', level: 'IB DP Mathematics · A Level',
  blurb: 'Set the components of two vectors and see their sum, the angle between them, and the direction of the vector product.',
  build: function (L) {
    var g = L.grp(), S = [], sum, cross;
    function M(x, y, z) { return L.v(x, z, -y); }   // maths axes (z up) drawn in the scene's axes (y up); the mapping keeps the axes right-handed
    function arrow(to, hex, name) {
      var len = to.length(); if (len < 1e-6) return; var m = L.mat(hex), hd = Math.min(0.5, len * 0.35), dir = to.clone().normalize();
      L.rod(L.v(0, 0, 0), dir.clone().multiplyScalar(len - hd), 0.05, m, g);
      var c = new THREE.Mesh(new THREE.ConeGeometry(0.15, hd, 16), m); c.position.copy(dir).multiplyScalar(len - hd / 2); c.quaternion.setFromUnitVectors(L.v(0, 1, 0), dir); g.add(c);
      L.label(name, '#' + ('00000' + hex.toString(16)).slice(-6), 0.5, to.clone().multiplyScalar(1 + 0.45 / len), g);
    }
    L.add(new THREE.GridHelper(12, 12, 0x94a3b8, 0xdbe3ee));
    [[M(6.5, 0, 0), 'x'], [M(0, 6.5, 0), 'y'], [M(0, 0, 5.5), 'z']].forEach(function (a) { L.line([L.v(0, 0, 0), a[0]], 0x475569); L.label(a[1], '#334155', 0.5, a[0].clone().multiplyScalar(1.07)); });
    function draw() {
      L.wipe(g); var a = S.slice(0, 3).map(function (s) { return +s.value; }), b = S.slice(3).map(function (s) { return +s.value; });
      var A = M(a[0], a[1], a[2]), B = M(b[0], b[1], b[2]), dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2], la = Math.hypot(a[0], a[1], a[2]), lb = Math.hypot(b[0], b[1], b[2]);
      var cx = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], lc = Math.hypot(cx[0], cx[1], cx[2]);
      arrow(A, 0x2563eb, 'a'); arrow(B, 0xea580c, 'b');
      if (sum.checked) { var Sm = A.clone().add(B); arrow(Sm, 0x16a34a, 'a + b'); L.line([A, Sm], 0x94a3b8, g); L.line([B, Sm], 0x94a3b8, g); }
      if (cross.checked && lc > 1e-6) arrow(M(cx[0], cx[1], cx[2]).normalize().multiplyScalar(3), 0x7c3aed, 'a × b');
      var br = function (v) { return '(' + v.join(', ') + ')'; };
      set('a', br(a) + ',  |a| = ' + fx(la, 2)); set('b', br(b) + ',  |b| = ' + fx(lb, 2)); set('s', br([a[0] + b[0], a[1] + b[1], a[2] + b[2]])); set('d', String(dot));
      set('t', la && lb ? fx(Math.acos(Math.max(-1, Math.min(1, dot / (la * lb)))) * 180 / Math.PI, 1) + '°' : 'not defined for the zero vector'); set('c', br(cx) + ',  |a × b| = ' + fx(lc, 2));
    }
    L.p('Vectors a and b start at the origin. Each square of the grid is 1 unit, and the grid is the x–y plane.');
    ['a₁ (x)', 'a₂ (y)', 'a₃ (z)', 'b₁ (x)', 'b₂ (y)', 'b₃ (z)'].forEach(function (n, i) { S.push(L.slider(n, -4, 4, [3, 1, 2, -1, 3, 1][i], 1, null, draw)); });
    sum = L.check('Show a + b', true, draw); cross = L.check('Show the direction of a × b', true, draw);
    var set = L.read([['a', 'vector a', 1], ['b', 'vector b', 1], ['s', 'a + b', 1], ['d', 'scalar product a · b'], ['t', 'angle between a and b'], ['c', 'vector product a × b', 1]]);
    L.recorder(['a', 'b', 'a · b', 'Angle', 'a × b'], function () { var a = S.slice(0, 3).map(function (q) { return +q.value; }), b = S.slice(3).map(function (q) { return +q.value; }), d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2], la = Math.hypot(a[0], a[1], a[2]), lb = Math.hypot(b[0], b[1], b[2]);
      return ['(' + a.join(', ') + ')', '(' + b.join(', ') + ')', d, la && lb ? fx(Math.acos(Math.max(-1, Math.min(1, d / (la * lb)))) * 180 / Math.PI, 1) + '°' : 'not defined', '(' + [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]].join(', ') + ')']; });
    L.note('a × b is perpendicular to both a and b, and |a × b| is the area of the parallelogram with sides a and b. Its arrow shows the direction only: it is always drawn 3 units long.');
    draw(); L.view([9, 7, 11], [0, 1.2, 0], 5, 40);
  } });

def('heartzoom', { title: 'Scale journey: from the heart to the molecules of contraction', subject: 'Biology', level: 'MYP 4–5 · IGCSE · IB DP · A Level',
  blurb: 'Zoom in one step at a time from the whole heart to the wall of the ventricle, cardiac muscle cells, a sarcomere and the actin and myosin molecules that make it contract.',
  build: function (L) {
    // Phase 4 (15 Dec 2026): a scale journey. Five levels; moving between them grows the old level and fades it out while the next one grows in.
    // Real sizes are typical values from biology textbooks; the models are drawn to show structure, not to scale with each other.
    var LV = [
      { name: 'Organ: the heart', size: 'about 12 cm long (about the size of a fist)', bar: '2 cm', text: 'The heart is an organ made of several tissues. Its thick-walled left ventricle pumps blood into the aorta. Watch it beat.' },
      { name: 'Tissue: the ventricle wall', size: 'the left ventricle wall is about 1 to 1.5 cm thick', bar: '2 mm', text: 'Three layers: a thin outer epicardium, a thick middle layer of cardiac muscle (myocardium) and a thin inner endocardium. The muscle fibres change direction through the wall, so the ventricle squeezes and twists.' },
      { name: 'Cells: cardiac muscle cells', size: 'each cell is about 100 µm long and 15 µm wide', bar: '20 µm', text: 'Cardiac muscle cells are branched, usually have one central nucleus, and are striped (striated). Intercalated discs join neighbouring cells, with gap junctions that let the electrical signal pass quickly from cell to cell.' },
      { name: 'Inside a cell: a sarcomere', size: 'a sarcomere is about 2 µm long at rest', bar: '0.5 µm', text: 'Each myofibril is a chain of sarcomeres, from one Z line to the next. Thin actin filaments are fixed to the Z lines; thick myosin filaments sit in the middle. Mitochondria lie between the myofibrils: they make up about a third of the volume of a cardiac muscle cell, because contraction needs a constant supply of ATP.' },
      { name: 'Molecules: actin and myosin', size: 'an actin filament is about 7 nm wide; a myosin filament about 15 nm', bar: '10 nm', text: 'Calcium ions bind to troponin, which moves tropomyosin and exposes the binding sites on actin. A myosin head carrying ADP and Pi binds to actin, forming a cross-bridge. Releasing Pi triggers the power stroke: the head pivots and pulls the actin filament towards the M line (the centre of the sarcomere), and ADP is released. ATP then binds to the head, which detaches from actin. The ATP is hydrolysed to ADP and Pi, and this energy re-cocks the head, ready to bind again further along the actin. Each head cycles on its own, so some heads are always attached.' }
    ];
    var FOC = [L.v(2.1, -0.6, 0.7), L.v(0, 0, 1.5), L.v(0.45, 0.6, 0), L.v(0, 0.1, 0), L.v(0, 0, 0)];   // where each level zooms in to
    var G = [], cur = 0, t = 0, tr = null, beat = 0, sx = 1, heartG, sarc = {}, mol = {};
    function group(i) { var g = L.grp(); g.visible = i === 0; G.push(g); return g; }
    // ---- level 1: the heart (simplified shape) ----
    (function () {
      var g = heartG = group(0), red = L.mat('#b91c1c'), dark = L.mat('#7f1d1d'), blue = L.mat('#1d4ed8'), fat = L.mat('#991b1b', { roughness: 0.5 });
      var lv = L.sphere(1, red, L.v(0.5, -0.4, 0), g); lv.scale.set(1.5, 2.2, 1.4); lv.rotation.z = 0.35;
      var rv = L.sphere(1, L.mat('#dc2626'), L.v(-0.9, -0.1, 0.35), g); rv.scale.set(1.3, 1.7, 1.1); rv.rotation.z = 0.25;
      L.sphere(0.95, dark, L.v(0.9, 1.6, -0.3), g).scale.set(1, 0.8, 0.9);
      L.sphere(0.95, L.mat('#1e3a8a'), L.v(-1.2, 1.6, 0), g).scale.set(1, 0.8, 0.9);
      var ao = L.cyl(0.45, 0.45, 2.2, red, L.v(0.1, 2.6, 0), g); var arch = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.42, 16, 32, Math.PI), red); arch.position.set(1, 3.7, 0); g.add(arch);
      L.cyl(0.4, 0.4, 1.8, blue, L.v(-0.5, 2.6, 0.6), g).rotation.z = 0.4;
      L.cyl(0.38, 0.38, 2, blue, L.v(-1.6, 2.6, -0.1), g);
      for (var i = 0; i < 5; i++) L.rod(L.v(-0.2 + i * 0.25, 1.1 - i * 0.6, 1.1), L.v(0.1 + i * 0.25, 0.4 - i * 0.6, 1.25 - i * 0.05), 0.07, fat, g);
      L.label('aorta', '#7f1d1d', 0.55, L.v(2.4, 4.3, 0), g); L.label('pulmonary artery', '#1e3a8a', 0.55, L.v(-1.2, 3.9, 1.2), g);
      L.label('left ventricle', '#7f1d1d', 0.55, L.v(2.4, -1.4, 0.6), g); L.label('right ventricle', '#b91c1c', 0.55, L.v(-2.7, -1, 0.8), g);
      L.label('coronary artery', '#854d0e', 0.45, L.v(0.4, -1.9, 1.7), g);
      L.label('zoom box: a piece of the wall', '#0f766e', 0.45, L.v(2.9, -0.2, 1.2), g);
      L.edges(L.box(0.6, 0.6, 0.6, L.mat('#14b8a6', { opacity: 0.25 }), L.v(2.1, -0.6, 0.7), g), 0x0f766e, g);
    })();
    // ---- level 2: a block of the ventricle wall ----
    (function () {
      var g = group(1), epi = L.mat('#fde68a'), endo = L.mat('#fecaca'), myo = L.mat('#dc2626', { roughness: 0.6 }), fib = L.mat('#7f1d1d');
      L.box(4, 0.35, 3, epi, L.v(0, 1.75, 0), g); L.box(4, 3, 3, myo, L.v(0, 0, 0), g).material.opacity = 1; L.box(4, 0.3, 3, endo, L.v(0, -1.65, 0), g);
      for (var k = 0; k < 7; k++) { var y = 1.3 - k * 0.42, a = (k / 6 - 0.5) * 2.1; for (var j = -2; j <= 2; j++) { var c = L.v(j * 0.7, y, 1.52), d = L.v(Math.cos(a) * 0.32, 0, Math.sin(a) * 0.32); L.rod(c.clone().sub(d), c.clone().add(d), 0.06, fib, g); } }
      L.label('epicardium (outer layer)', '#854d0e', 0.45, L.v(-2.6, 2.4, 1.6), g); L.label('myocardium: cardiac muscle', '#7f1d1d', 0.5, L.v(3.4, 0.4, 1.6), g); L.label('endocardium (inner layer, lines the chamber)', '#9f1239', 0.45, L.v(-1.4, -2.3, 1.6), g);
      L.label('fibres turn through the wall', '#334155', 0.4, L.v(2.6, -1.1, 2), g);
    })();
    // ---- level 3: branched cardiac muscle cells ----
    (function () {
      var g = group(2), cell = L.mat('#f87171', { opacity: 0.7 }), disc = L.mat('#1e293b'), nuc = L.mat('#7c3aed'), str = L.mat('#991b1b');
      function c3(x, y, len, rot) { var m = L.box(len, 0.7, 0.7, cell, L.v(x, y, 0), g); m.rotation.z = rot || 0; for (var s = -len / 2 + 0.12; s < len / 2; s += 0.18) { var b = L.box(0.04, 0.72, 0.72, str, L.v(s, 0, 0)); m.add(b); } var n = L.sphere(0.2, nuc, L.v(0, 0, 0)); n.scale.set(1.6, 0.8, 0.8); m.add(n); return m; }
      c3(-2.2, 0.6, 2.4); c3(0.45, 0.6, 2.4); c3(3.1, 0.6, 2.4); c3(-1, -0.8, 2.4); c3(1.8, -0.8, 2.4); c3(-0.85, -0.1, 1.2, 1.1); c3(2.1, -0.1, 1.2, -1.1);
      [-0.92, 1.75, 0.37].forEach(function (x, i) { L.box(0.1, 0.78, 0.78, disc, L.v(x, i < 2 ? 0.6 : -0.8, 0), g); });
      L.label('intercalated disc', '#0f172a', 0.45, L.v(-1.6, 1.6, 0.5), g); L.label('nucleus (one, central)', '#5b21b6', 0.45, L.v(1.6, 1.6, 0.6), g);
      L.label('branching cell', '#991b1b', 0.45, L.v(-2.3, -0.2, 0.8), g); L.label('striations', '#991b1b', 0.45, L.v(3.6, -0.1, 0.6), g);
    })();
    // ---- level 4: one sarcomere with mitochondria ----
    (function () {
      var g = group(3), z = L.mat('#1e293b'), act = L.mat('#f59e0b'), myo = L.mat('#b91c1c'), mito = L.mat('#16a34a', { opacity: 0.85 });
      sarc.z1 = L.box(0.12, 2.4, 0.4, z, L.v(-2.6, 0, 0), g); sarc.z2 = L.box(0.12, 2.4, 0.4, z, L.v(2.6, 0, 0), g); sarc.thin = [];
      for (var r = 0; r < 5; r++) { var y = -1 + r * 0.5; sarc.thin.push([L.cyl(0.04, 0.04, 2, act, L.v(-1.6, y + 0.12, 0), g), L.cyl(0.04, 0.04, 2, act, L.v(1.6, y + 0.12, 0), g)]); }
      sarc.thin.forEach(function (p) { p[0].rotation.z = p[1].rotation.z = Math.PI / 2; });
      for (var m = 0; m < 4; m++) { var t2 = L.cyl(0.08, 0.08, 3, myo, L.v(0, -0.88 + m * 0.5 + 0.13, 0), g); t2.rotation.z = Math.PI / 2; }
      var mt = L.sphere(0.5, mito, L.v(0, 1.85, 0), g); mt.scale.set(3, 0.6, 0.8); 
      L.label('Z line', '#0f172a', 0.45, L.v(-2.6, 1.6, 0.4), g); L.label('Z line', '#0f172a', 0.45, L.v(2.6, 1.6, 0.4), g);
      L.label('actin (thin filament)', '#b45309', 0.42, L.v(-1.7, -1.5, 0.6), g); L.label('myosin (thick filament)', '#991b1b', 0.42, L.v(1.5, -1.5, 0.6), g);
      L.label('mitochondrion', '#166534', 0.45, L.v(0, 2.5, 0.4), g);
      L.line([L.v(-2.6, -2.05, 0), L.v(2.6, -2.05, 0)], 0x0f766e, g); sarc.len = L.label('one sarcomere: Z line to Z line', '#0f766e', 0.4, L.v(0, -2.4, 0.3), g);
    })();
    // ---- level 5: actin and myosin molecules, the cross-bridge cycle (corrected 15 Dec 2026: heads now bind to actin) ----
    // The M line is to the left. Each head: binds (with ADP + Pi) → power stroke (Pi, then ADP released; actin pulled left) →
    // ATP binds, head detaches → ATP hydrolysed to ADP + Pi, head re-cocks → binds again. Heads are out of step with each other.
    (function () {
      var g = group(4), a1 = L.mat('#f59e0b'), a2 = L.mat('#fbbf24'), my = L.mat('#b91c1c'), myd = L.mat('#991b1b');
      mol.AY = 1.0; mol.MY = -0.8;   // actin axis and the top of the myosin filament
      mol.actin = L.grp(g);
      for (var i = 0; i < 40; i++) { var th = i * Math.PI * 2 / 13; L.sphere(0.2, i % 2 ? a1 : a2, L.v(-5 + i * 0.25, mol.AY + 0.11 * Math.cos(th), 0.11 * Math.sin(th)), mol.actin); }
      var tp = []; for (var q = 0; q <= 80; q++) { var x = -5 + q * 0.125; tp.push(L.v(x, mol.AY + 0.2 * Math.cos(q * 0.24), 0.22 + 0.06 * Math.sin(q * 0.24))); }
      mol.tropo = L.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(tp), 160, 0.045, 6, false), L.mat('#0f766e')), mol.actin);
      L.cyl(0.2, 0.2, 7, my, L.v(0, -1.0, 0), g).rotation.z = Math.PI / 2;
      var adp = L.mat('#f97316'), pi = L.mat('#facc15'), atp = L.mat('#22c55e');
      mol.heads = []; for (var h = 0; h < 5; h++) {
        var hg = L.grp(g); hg.position.set(-2.4 + h * 1.2, mol.MY, 0);
        var arm = L.grp(hg); L.rod(L.v(0, 0, 0), L.v(0, 1.05, 0), 0.07, myd, arm); var hd = L.sphere(0.22, my, L.v(0, 1.28, 0), arm); hd.scale.set(1.25, 1, 0.9);
        hg.userData = { arm: arm, atp: L.sphere(0.1, atp, L.v(0.12, 1.25, 0.24), arm), adp: L.sphere(0.09, adp, L.v(0.12, 1.25, 0.24), arm), pi: L.sphere(0.065, pi, L.v(-0.1, 1.3, 0.24), arm) };
        mol.heads.push(hg);
      }
      mol.arrow = new THREE.ArrowHelper(L.v(-1, 0, 0), L.v(-3.2, 2.15, 0), 1.5, 0x0f766e, 0.3, 0.2); g.add(mol.arrow);
      L.label('actin (thin filament)', '#b45309', 0.42, L.v(2.6, 1.85, 0.2), g); L.label('myosin (thick filament)', '#991b1b', 0.42, L.v(2.8, -1.65, 0.2), g);
      L.label('tropomyosin', '#0f766e', 0.36, L.v(-4.2, 1.6, 0.5), g); L.label('myosin head', '#991b1b', 0.38, L.v(-3.6, 0.1, 0.6), g);
      L.label('actin pulled towards the M line', '#0f766e', 0.38, L.v(-2.6, 2.6, 0), g);
      L.label('ATP', '#15803d', 0.34, L.v(3.7, 0.6, 0.6), g); L.label('ADP + Pi', '#c2410c', 0.34, L.v(3.7, 0.2, 0.6), g);
    })();
    // ---- controls ----
    L.p('Zoom in step by step. Each step is roughly 10 to 100 times smaller than the one before. Drag to turn the model at any level.');
    var set = L.read([['lv', 'level', 1], ['sz', 'real size', 1], ['bar', 'scale bar (on this level)'], ['sl', 'sarcomere length now']]);
    var info = el('p', 'small'); L.side.appendChild(info);
    var hr = L.slider('Heart rate', 50, 160, 70, 5, function (v) { return v + ' beats per minute'; });
    var xcap = el('p', 'small'); xcap.setAttribute('aria-live', 'polite'); xcap.style.fontWeight = '700'; L.side.appendChild(xcap);
    var caOn = L.check('Calcium ions present (the muscle is stimulated)', true), atpOn = L.check('ATP available', true);
    function show(i, anim) {
      i = Math.max(0, Math.min(4, i)); if (i === cur && !anim && show.done) return; show.done = true;
      var from = cur; cur = i; G.forEach(function (g, k) { g.visible = k === i || (anim && k === from); g.scale.setScalar(1); g.position.set(0, 0, 0); });
      tr = anim && from !== i ? { from: from, to: i, t: 0, dir: i > from ? 1 : -1 } : null;
      set('lv', (i + 1) + ' of 5 · ' + LV[i].name); set('sz', LV[i].size); set('bar', LV[i].bar); info.textContent = LV[i].text;
      lvS.value = i + 1; lvS.show();
    }
    var lvS = L.slider('Zoom level', 1, 5, 1, 1, function (v) { return LV[v - 1].name; }, function (v) { show(v - 1, true); });
    L.btns([['🔍 Zoom in', function () { show(cur + 1, true); }, 1], ['Zoom out', function () { show(cur - 1, true); }], ['▶ Play the whole journey', function () { show(0, false); var k = 0; (function nx() { if (k++ < 4) { show(cur + 1, true); setTimeout(nx, 4200); } })(); }]]);
    var spin = L.check('Turn slowly', true);
    L.recorder(['Level', 'Structure', 'Real size'], function () { return [cur + 1, LV[cur].name, LV[cur].size]; }, 'Record this level');
    L.note('Sizes are typical values; real hearts and cells vary. The models show structure: they are not drawn to scale with each other, and the numbers of filaments and cells are simplified.');
    show(0, false); L.view([0, 1.5, 11], [0, 0.6, 0], 5, 26);
    L.frame = function (dt) {
      t += dt; var bpm = +hr.value, ph = (t * bpm / 60) % 1, sq = ph < 0.35 ? Math.sin(ph / 0.35 * Math.PI) : 0;   // systole lasts about a third of the cycle
      heartG.scale.setScalar(G[0].visible && !tr ? 1 - 0.07 * sq : heartG.scale.x);
      var sl = 2.2 - 0.4 * sq; set('sl', fx(sl, 1) + ' µm' + (sq > 0.05 ? ' (contracting)' : ' (relaxed)'));
      if (sarc.z1) { var dz = (2.2 - sl) / 2.2 * 2.6; sarc.z1.position.x = -2.6 + dz; sarc.z2.position.x = 2.6 - dz; sarc.thin.forEach(function (p) { p[0].position.x = -1.6 + dz; p[1].position.x = 1.6 - dz; }); }
      if (mol.heads && G[4].visible) {
        // the cross-bridge cycle; c is where each head is in its own cycle
        var R = 0.35, A = 0.45, LN = 1.48, reach = function (a) { return (mol.AY - 0.31 - mol.MY) / Math.cos(a) / LN; }, moving = 0, step0 = '';
        mol.heads.forEach(function (hg, k) {
          var u = hg.userData, c = (t * R + k * 0.2) % 1, a, att, sy, sh = { atp: false, adp: false, pi: false }, txt;
          if (!caOn.checked) { a = -A; att = false; txt = 'No calcium ions: tropomyosin covers the binding sites on actin, so the myosin heads cannot bind. The muscle stays relaxed.'; sh.adp = sh.pi = true; }
          else if (!atpOn.checked) { a = A; att = true; txt = 'No ATP: after the power stroke the heads cannot detach, so they stay bound to actin (rigor, as in rigor mortis).'; }
          else if (c < 0.08) { a = -A; att = true; sy = 0.8 + (reach(a) - 0.8) * (c / 0.08); sh.adp = sh.pi = true; txt = '1. The head (carrying ADP + Pi) binds to actin: a cross-bridge forms.'; }
          else if (c < 0.38) { var f = (c - 0.08) / 0.3; a = -A + 2 * A * f; att = true; sh.adp = f < 0.85; txt = '2. Pi is released and the power stroke happens: the head pivots and pulls the actin towards the M line. ADP is released.'; moving++; }
          else if (c < 0.48) { a = A; att = false; sy = reach(a) - (reach(a) - 0.8) * ((c - 0.38) / 0.1); sh.atp = true; txt = '3. ATP binds to the head, and the head detaches from actin.'; }
          else if (c < 0.78) { var f2 = (c - 0.48) / 0.3; a = A - 2 * A * f2; att = false; sh.adp = sh.pi = f2 > 0.25; sh.atp = f2 <= 0.25; txt = '4. ATP is hydrolysed to ADP + Pi, and the energy re-cocks the head.'; }
          else { a = -A; att = false; sh.adp = sh.pi = true; txt = '5. The cocked head is ready to bind again, further along the actin.'; }
          u.arm.rotation.z = a; u.arm.scale.y = sy != null ? sy : att ? reach(a) : 0.8;
          u.atp.visible = sh.atp; u.adp.visible = sh.adp; u.pi.visible = sh.pi;
          if (k === 2) step0 = 'The middle head now: ' + txt;
        });
        if (caOn.checked && atpOn.checked) mol.actin.position.x = -((t * 1.4) % 3.25);
        mol.arrow.visible = caOn.checked && atpOn.checked;
        mol.tropo.position.set(0, caOn.checked ? 0.1 : 0, caOn.checked ? 0.12 : 0);   // with Ca²⁺ the tropomyosin is moved off the binding sites
        if (cur === 4) xcap.textContent = step0; else xcap.textContent = '';
      }
      if (cur !== 4 && xcap.textContent) xcap.textContent = '';
      if (tr) {
        tr.t += dt / 1.2; var e = Math.min(1, tr.t), s = e * e * (3 - 2 * e);
        // zooming in: the old level grows about the place being zoomed into and disappears part-way; zooming out is the reverse
        var fo = G[tr.from], to = G[tr.to], so = tr.dir > 0 ? 1 + s * 7 : 1 - s * 0.88, st = tr.dir > 0 ? 0.12 + 0.88 * s : 8 - 7 * s, f = FOC[Math.min(tr.from, tr.to)];
        fo.scale.setScalar(so); to.scale.setScalar(st);
        if (tr.dir > 0) fo.position.copy(f).multiplyScalar(-(so - 1)); else to.position.copy(f).multiplyScalar(-(st - 1));
        fo.visible = tr.dir > 0 ? e < 0.55 : true; to.visible = tr.dir > 0 ? true : e > 0.45;
        if (e >= 1) { fo.visible = false; fo.scale.setScalar(1); fo.position.set(0, 0, 0); to.scale.setScalar(1); to.position.set(0, 0, 0); tr = null; }
      }
      if (spin.checked && !tr) G[cur].rotation.y = Math.sin(t * 0.3) * 0.5;
    };
  } });

def('leafzoom', { title: 'Scale journey: from the leaf to the chloroplast', subject: 'Biology', level: 'MYP 4–5 · IGCSE · IB DP · A Level',
  blurb: 'Zoom in one step at a time from a whole leaf to its tissues, a palisade mesophyll cell, a chloroplast and the thylakoid membrane where light energy is captured.',
  build: function (L) {
    // Phase 4 (15 Dec 2026): the second scale journey, built like the heart journey. Sizes are typical textbook values.
    var LV = [
      { name: 'Organ: the leaf', size: 'a typical leaf blade is several centimetres long', bar: '2 cm', text: 'The leaf is the main organ of photosynthesis. Its broad, thin blade gives a large surface area to absorb light, and veins bring water and carry sugars away.' },
      { name: 'Tissues: a section through the leaf', size: 'a leaf is usually less than half a millimetre thick', bar: '0.1 mm', text: 'Under the waxy cuticle and upper epidermis is the palisade mesophyll, packed with chloroplasts where most light is absorbed. The spongy mesophyll has air spaces for gas exchange. Stomata in the lower epidermis, opened and closed by guard cells, let carbon dioxide in and oxygen and water vapour out. Veins contain xylem and phloem.' },
      { name: 'Cell: a palisade mesophyll cell', size: 'palisade cells are tall, thin cells, very roughly 50 to 100 µm long', bar: '20 µm', text: 'A plant cell with a cellulose cell wall, a large permanent vacuole and many chloroplasts. The chloroplasts lie in the thin layer of cytoplasm round the vacuole, close to the light.' },
      { name: 'Organelle: a chloroplast', size: 'a chloroplast is typically about 5 µm long', bar: '1 µm', text: 'Two membranes (the envelope) surround the stroma. Inside are stacks of thylakoids called grana, joined by lamellae. The light-dependent reactions happen on the thylakoid membranes; the Calvin cycle happens in the stroma. Starch grains store the sugar made.' },
      { name: 'Molecules: the thylakoid membrane', size: 'a thylakoid membrane is about 7 to 8 nm thick', bar: '10 nm', text: 'Chlorophyll in photosystems absorbs light. Photosystem II splits water, releasing oxygen and hydrogen ions (H⁺). H⁺ builds up inside the thylakoid and flows back out through ATP synthase, which makes ATP. NADPH is made at photosystem I. ATP and NADPH are then used in the Calvin cycle.' }
    ];
    var FOC = [L.v(1.2, 0.3, 0.1), L.v(-0.6, 0.6, 1.2), L.v(0, 0.6, 0.45), L.v(-0.6, 0, 0.3), L.v(0, 0, 0)];
    var G = [], cur = 0, t = 0, tr = null, mol = {};
    function group(i) { var g = L.grp(); g.visible = i === 0; G.push(g); return g; }
    // ---- level 1: a leaf ----
    (function () {
      var g = group(0), leaf = L.mat('#22c55e', { side: THREE.DoubleSide }), vein = L.mat('#bbf7d0'), stalk = L.mat('#15803d');
      var sh = new THREE.Shape(); sh.moveTo(-3.6, 0); sh.bezierCurveTo(-2, 2.3, 2, 2.1, 3.6, 0); sh.bezierCurveTo(2, -2.1, -2, -2.3, -3.6, 0);
      var m = new THREE.Mesh(new THREE.ShapeGeometry(sh, 32), leaf); m.rotation.x = -0.35; g.add(m);
      var vg = L.grp(g); vg.rotation.x = -0.35;
      L.rod(L.v(-3.6, 0, 0.02), L.v(3.5, 0, 0.02), 0.05, vein, vg);
      for (var i = -2; i <= 2; i++) { if (!i) continue; L.rod(L.v(i * 1.1, 0, 0.02), L.v(i * 1.1 + 0.9, 1.25, 0.02), 0.025, vein, vg); L.rod(L.v(i * 1.1, 0, 0.02), L.v(i * 1.1 + 0.9, -1.25, 0.02), 0.025, vein, vg); }
      L.rod(L.v(-3.6, 0, 0), L.v(-5.2, -0.4, 0), 0.09, stalk, vg);
      L.edges(L.box(0.5, 0.5, 0.3, L.mat('#14b8a6', { opacity: 0.25 }), L.v(1.2, 0.3, 0.1), g), 0x0f766e, g);
      L.label('leaf blade', '#166534', 0.55, L.v(-1.4, 1.9, 0.4), g); L.label('midrib (main vein)', '#14532d', 0.5, L.v(0.6, -1.6, 0.8), g); L.label('leaf stalk (petiole)', '#14532d', 0.45, L.v(-4.6, -1, 0.3), g);
      L.label('zoom box: a section through the leaf', '#0f766e', 0.45, L.v(2.6, 1.4, 0.6), g);
    })();
    // ---- level 2: a section through the leaf ----
    (function () {
      var g = group(1), cut = L.mat('#e0f2fe', { opacity: 0.5 }), epi = L.mat('#d9f99d'), pal = L.mat('#4ade80'), spo = L.mat('#86efac'), chl = L.mat('#15803d'), guard = L.mat('#65a30d'), xyl = L.mat('#a16207'), phl = L.mat('#fde68a');
      L.box(5.2, 0.12, 1.6, cut, L.v(0, 1.62, 0), g);   // cuticle
      for (var i = 0; i < 13; i++) L.box(0.38, 0.3, 1.5, epi, L.v(-2.4 + i * 0.4, 1.4, 0), g);
      for (var j = 0; j < 12; j++) { L.box(0.36, 1.1, 1.4, pal, L.v(-2.2 + j * 0.4, 0.65, 0), g); for (var c = 0; c < 4; c++) L.sphere(0.06, chl, L.v(-2.33 + j * 0.4, 0.3 + c * 0.25, 0.71), g); }
      for (var k = 0; k < 14; k++) { var x = -2.4 + (k % 7) * 0.8 + (k > 6 ? 0.4 : 0), y = k > 6 ? -0.75 : -0.25; L.sphere(0.24, spo, L.v(x, y, 0), g).scale.set(1, 0.8, 2.6); }
      for (var e = 0; e < 13; e++) if (e !== 6) L.box(0.38, 0.25, 1.5, epi, L.v(-2.4 + e * 0.4, -1.2, 0), g);
      L.sphere(0.14, guard, L.v(-0.07, -1.2, 0), g).scale.set(0.8, 1, 4.5); L.sphere(0.14, guard, L.v(0.47, -1.2, 0), g).scale.set(0.8, 1, 4.5);
      var vb = L.grp(g); vb.position.set(1.8, -0.5, 0); for (var v = 0; v < 4; v++) L.cyl(0.08, 0.08, 1.6, xyl, L.v(-0.2 + (v % 2) * 0.18, 0.1 + Math.floor(v / 2) * 0.18, 0), vb).rotation.x = Math.PI / 2; for (var w = 0; w < 3; w++) L.cyl(0.07, 0.07, 1.6, phl, L.v(-0.12 + w * 0.15, -0.25, 0), vb).rotation.x = Math.PI / 2;
      L.label('waxy cuticle', '#0369a1', 0.42, L.v(-3.4, 2.1, 0.6), g); L.label('upper epidermis', '#3f6212', 0.42, L.v(3.5, 1.5, 0.6), g);
      L.label('palisade mesophyll', '#166534', 0.45, L.v(-3.5, 0.7, 0.9), g); L.label('spongy mesophyll (air spaces)', '#15803d', 0.42, L.v(-3.5, -0.5, 0.9), g);
      L.label('stoma between two guard cells', '#3f6212', 0.42, L.v(0.2, -1.9, 1), g); L.label('vein: xylem and phloem', '#92400e', 0.42, L.v(3.2, -0.3, 0.8), g);
    })();
    // ---- level 3: a palisade mesophyll cell ----
    (function () {
      var g = group(2), wall = L.mat('#84cc16', { opacity: 0.35 }), vac = L.mat('#bae6fd', { opacity: 0.6 }), chl = L.mat('#15803d'), nuc = L.mat('#7c3aed');
      L.edges(L.box(1.6, 4.4, 1.4, wall, L.v(0, 0, 0), g), 0x3f6212, g);
      L.box(1.15, 3.8, 0.95, vac, L.v(0, 0, 0), g);
      for (var i = 0; i < 18; i++) { var side = i % 2 ? 1 : -1, y = -1.9 + Math.floor(i / 2) * 0.46; var c = L.sphere(0.16, chl, L.v(side * 0.66, y, 0.15 * Math.sin(i)), g); c.scale.set(0.6, 1.4, 1); }
      for (var j = 0; j < 4; j++) { var c2 = L.sphere(0.16, chl, L.v(-0.3 + j * 0.2, 0.6 + j * 0.5, 0.58), g); c2.scale.set(1.4, 0.6, 0.6); }
      L.sphere(0.28, nuc, L.v(0.45, -1.6, 0.4), g);
      L.label('cellulose cell wall', '#3f6212', 0.42, L.v(-1.8, 2.3, 0.6), g); L.label('large vacuole', '#0369a1', 0.42, L.v(-1.8, -0.2, 0.8), g);
      L.label('chloroplasts', '#166534', 0.45, L.v(1.8, 1.2, 0.6), g); L.label('nucleus', '#5b21b6', 0.42, L.v(1.6, -1.9, 0.6), g);
    })();
    // ---- level 4: a chloroplast ----
    (function () {
      var g = group(3), env = L.mat('#4ade80', { opacity: 0.28 }), str = L.mat('#dcfce7', { opacity: 0.35 }), thy = L.mat('#15803d'), lam = L.mat('#166534'), sta = L.mat('#f8fafc'), rib = L.mat('#b45309');
      var o = L.sphere(1, env, L.v(0, 0, 0), g); o.scale.set(3.4, 1.6, 1.3); var i2 = L.sphere(1, str, L.v(0, 0, 0), g); i2.scale.set(3.2, 1.45, 1.15);
      var gx = [-2, -0.8, 0.6, 1.8], gh = [5, 6, 4, 5];
      gx.forEach(function (x, k) { for (var d = 0; d < gh[k]; d++) L.cyl(0.32, 0.32, 0.08, thy, L.v(x, -0.35 + d * 0.13, 0), g); });
      for (var k = 0; k < 3; k++) L.rod(L.v(gx[k] + 0.3, -0.2 + k * 0.15, 0), L.v(gx[k + 1] - 0.3, -0.05 + k * 0.15, 0), 0.025, lam, g);
      L.sphere(0.32, sta, L.v(-0.1, 0.75, 0.2), g).scale.set(1.5, 0.7, 0.8); for (var r = 0; r < 10; r++) L.sphere(0.035, rib, L.v(-2.2 + r * 0.45, -0.95 + (r % 3) * 0.1, 0.4), g);
      L.label('envelope: two membranes', '#166534', 0.42, L.v(-2.6, 1.8, 0.6), g); L.label('granum (stack of thylakoids)', '#14532d', 0.42, L.v(-1.8, -1.6, 1), g);
      L.label('stroma', '#15803d', 0.42, L.v(2.8, 0.9, 0.6), g); L.label('lamella', '#166534', 0.4, L.v(0.1, 0.25, 1.2), g); L.label('starch grain', '#475569', 0.42, L.v(0.2, 1.3, 0.8), g);
    })();
    // ---- level 5: the thylakoid membrane ----
    (function () {
      var g = group(4), mem = L.mat('#fde68a', { opacity: 0.85 }), ps = L.mat('#15803d'), ps1 = L.mat('#166534'), syn = L.mat('#7c3aed'), hp = L.mat('#ef4444'), ox = L.mat('#38bdf8'), atp = L.mat('#22c55e');
      L.box(7, 0.8, 2.4, mem, L.v(0, 0, 0), g);
      L.box(1.1, 1.5, 1.1, ps, L.v(-2.4, 0, 0), g); L.box(1, 1.4, 1, ps1, L.v(0, 0, 0), g);
      var a = L.cyl(0.45, 0.45, 1.6, syn, L.v(2.4, 0, 0), g), hd = L.sphere(0.6, syn, L.v(2.4, 1.25, 0), g);
      mol.rotor = L.grp(g); mol.rotor.position.set(2.4, 1.25, 0); for (var q = 0; q < 3; q++) L.box(0.18, 0.18, 0.7, L.mat('#a78bfa'), L.v(0, 0, 0), mol.rotor).rotation.y = q * Math.PI / 3;
      mol.ph = []; for (var p = 0; p < 6; p++) { var ar = L.grp(g); L.rod(L.v(0, 0.8, 0), L.v(0, 0, 0), 0.04, L.mat('#facc15'), ar); ar.userData.k = p; mol.ph.push(ar); }
      mol.H = []; for (var h = 0; h < 10; h++) mol.H.push(L.sphere(0.1, hp, L.v(0, -1, 0), g));
      mol.O = []; for (var o2 = 0; o2 < 3; o2++) mol.O.push(L.sphere(0.13, ox, L.v(-2.4, -1, 0), g));
      mol.A = []; for (var at = 0; at < 3; at++) mol.A.push(L.sphere(0.13, atp, L.v(2.4, 1.8, 0), g));
      L.label('photosystem II', '#14532d', 0.42, L.v(-2.4, 2.1, 0.6), g); L.label('photosystem I', '#14532d', 0.42, L.v(0, 2.1, 0.6), g); L.label('ATP synthase', '#5b21b6', 0.42, L.v(3.6, 2.1, 0.6), g);
      L.label('light', '#a16207', 0.42, L.v(-3.6, 2.6, 0), g); L.label('stroma (outside)', '#334155', 0.4, L.v(-3.9, 1.1, 1.2), g); L.label('thylakoid space (inside): H⁺ builds up', '#b91c1c', 0.4, L.v(-1, -1.9, 1.2), g);
      L.label('H₂O → O₂', '#0369a1', 0.4, L.v(-3.4, -1.1, 0.9), g); L.label('ADP → ATP', '#15803d', 0.4, L.v(3.5, 1.2, 0.9), g);
    })();
    // ---- controls ----
    L.p('Zoom in step by step. Each step is roughly 10 to 100 times smaller than the one before. Drag to turn the model at any level.');
    var set = L.read([['lv', 'level', 1], ['sz', 'real size', 1], ['bar', 'scale bar (on this level)'], ['rt', 'light-dependent reactions now']]);
    var info = el('p', 'small'); L.side.appendChild(info);
    var li = L.slider('Light intensity', 0, 100, 60, 10, function (v) { return v + ' % of full sunlight'; });
    function show(i, anim) {
      i = Math.max(0, Math.min(4, i)); if (i === cur && !anim && show.done) return; show.done = true;
      var from = cur; cur = i; G.forEach(function (g, k) { g.visible = k === i || (anim && k === from); g.scale.setScalar(1); g.position.set(0, 0, 0); });
      tr = anim && from !== i ? { from: from, to: i, t: 0, dir: i > from ? 1 : -1 } : null;
      set('lv', (i + 1) + ' of 5 · ' + LV[i].name); set('sz', LV[i].size); set('bar', LV[i].bar); info.textContent = LV[i].text; lvS.value = i + 1; lvS.show();
    }
    var lvS = L.slider('Zoom level', 1, 5, 1, 1, function (v) { return LV[v - 1].name; }, function (v) { show(v - 1, true); });
    L.btns([['🔍 Zoom in', function () { show(cur + 1, true); }, 1], ['Zoom out', function () { show(cur - 1, true); }], ['▶ Play the whole journey', function () { show(0, false); var k = 0; (function nx() { if (k++ < 4) { show(cur + 1, true); setTimeout(nx, 4200); } })(); }]]);
    var spin = L.check('Turn slowly', true);
    L.recorder(['Level', 'Structure', 'Real size'], function () { return [cur + 1, LV[cur].name, LV[cur].size]; }, 'Record this level');
    L.note('Sizes are typical values; real leaves and cells vary. The models show structure: they are not drawn to scale with each other, and the numbers of cells, chloroplasts and thylakoids are simplified. The membrane level shows the order of events, not real speeds.');
    show(0, false); L.view([0, 2, 11], [0, 0.2, 0], 5, 26);
    L.frame = function (dt) {
      t += dt; var I = +li.value / 100, sp = 0.15 + 1.2 * I;
      set('rt', I ? (I < 0.3 ? 'slow (little light)' : I < 0.7 ? 'moderate' : 'fast') + ' · photons arriving ' + (I ? 'continuously' : '') : 'stopped: no light, so no water is split and no ATP is made');
      if (mol.ph) {
        mol.ph.forEach(function (ar) { var k = ar.userData.k, ph = (t * sp * 1.6 + k / 6) % 1, x = k % 2 ? 0 : -2.4; ar.visible = I > 0; ar.position.set(x - 1.2 + ph * 1.2, 3 - ph * 2.2, 0.2); ar.rotation.z = 0.5; });
        mol.H.forEach(function (h, k) { var ph = (t * sp * 0.7 + k / 10) % 1; h.visible = I > 0; if (ph < 0.75) h.position.set(-2.4 + ph / 0.75 * 4.2, -0.62, -0.6 + (k % 3) * 0.6); else h.position.set(2.4, -0.62 + (ph - 0.75) / 0.25 * 1.4, 0.05); });
        mol.O.forEach(function (o, k) { var ph = (t * sp * 0.5 + k / 3) % 1; o.visible = I > 0; o.position.set(-2.4 - 0.4 + k * 0.4, -0.7 - ph * 1.1, 0.7); });
        mol.A.forEach(function (a, k) { var ph = (t * sp * 0.5 + k / 3) % 1; a.visible = I > 0; a.position.set(2.4 + 0.5 + ph * 1.2, 1.4 + ph * 0.6, (k - 1) * 0.4); });
        mol.rotor.rotation.y += dt * 6 * I;
      }
      if (tr) {
        tr.t += dt / 1.2; var e = Math.min(1, tr.t), s = e * e * (3 - 2 * e);
        var fo = G[tr.from], to = G[tr.to], so = tr.dir > 0 ? 1 + s * 7 : 1 - s * 0.88, st = tr.dir > 0 ? 0.12 + 0.88 * s : 8 - 7 * s, f = FOC[Math.min(tr.from, tr.to)];
        fo.scale.setScalar(so); to.scale.setScalar(st);
        if (tr.dir > 0) fo.position.copy(f).multiplyScalar(-(so - 1)); else to.position.copy(f).multiplyScalar(-(st - 1));
        fo.visible = tr.dir > 0 ? e < 0.55 : true; to.visible = tr.dir > 0 ? true : e > 0.45;
        if (e >= 1) { fo.visible = false; fo.scale.setScalar(1); fo.position.set(0, 0, 0); to.scale.setScalar(1); to.position.set(0, 0, 0); tr = null; }
      }
      if (spin.checked && !tr) G[cur].rotation.y = Math.sin(t * 0.3) * 0.5;
    };
  } });

def('eye', { title: 'The human eye: focusing, the pupil reflex and correcting sight', subject: 'Biology', level: 'MYP 4–5 · IGCSE · IB DP · A Level',
  blurb: 'Turn a model of the eye, look at near and far objects to see the lens change shape, change the light to see the pupil respond, and correct short and long sight with lenses.',
  build: function (L) {
    // Phase 4 (15 Dec 2026). A "reduced eye" model: one lens 17 mm in front of the retina in a normal eye; the relaxed eye has a power
    // of 1/0.017 m = 58.8 D and can add up to 4 D by accommodation (near point 25 cm). Short sight: the eyeball is longer (17.7 mm);
    // long sight: shorter (16.3 mm). Image distance v = 1/(P − 1/u). 1 scene unit = 6 mm. Values are typical teaching values.
    var U = 0.6, LX = 1.0, FRONT = 1.9;   // cm per unit; lens and cornea positions
    var EYE = { normal: ['Normal eye', 1.70], short: ['Short sight (myopia): eyeball too long', 1.77], long: ['Long sight (hyperopia): eyeball too short', 1.63] };
    var CORR = { none: ['No glasses', 0], concave: ['Diverging (concave) lens, −2.5 D', -2.5], convex: ['Converging (convex) lens, +2.5 D', 2.5] };
    var DIST = [[0.25, '25 cm (reading)'], [0.5, '50 cm'], [1, '1 m'], [6, '6 m (far away)']];
    var g = L.grp(), rays = L.grp(), st = { d: 6, eye: 'normal', corr: 'none', light: 50 };
    var scl = L.mat('#f8fafc', { opacity: 0.32 }), cho = L.mat('#7c2d12', { opacity: 0.25 }), ret = L.mat('#fb7185', { opacity: 0.3, side: THREE.DoubleSide });
    var ball = L.sphere(1, scl, L.v(0, 0, 0), g), inner = L.sphere(1, ret, L.v(0, 0, 0), g);
    var cornea = L.sphere(0.95, L.mat('#bae6fd', { opacity: 0.45 }), L.v(1.35, 0, 0), g); cornea.scale.set(0.6, 1, 1);
    var iris = new THREE.Mesh(new THREE.RingGeometry(0.4, 1.15, 40), L.mat('#2563eb', { side: THREE.DoubleSide })); iris.rotation.y = Math.PI / 2; iris.position.x = LX + 0.32; g.add(iris);
    var lens = L.sphere(0.9, L.mat('#fef3c7', { opacity: 0.85 }), L.v(LX, 0, 0), g);
    var cil = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.13, 10, 40), L.mat('#b45309')); cil.rotation.y = Math.PI / 2; cil.position.x = LX; g.add(cil);
    var lig = []; for (var i = 0; i < 12; i++) { var a = i / 12 * Math.PI * 2; lig.push(L.line([L.v(LX, 0.9 * Math.cos(a), 0.9 * Math.sin(a)), L.v(LX, 1.25 * Math.cos(a), 1.25 * Math.sin(a))], 0x92400e, g)); }
    var nerve = L.cyl(0.25, 0.3, 1.6, L.mat('#fde047'), L.v(0, -0.4, 0), g); nerve.rotation.z = Math.PI / 2;
    var fovea = L.sphere(0.09, L.mat('#be123c'), L.v(0, 0, 0), g), spot = L.sphere(0.12, L.mat('#facc15'), L.v(0, 0, 0), g);
    var glasses = L.grp(g);
    var lab = L.grp(g);
    function layout(xb) {
      var c = (xb + FRONT) / 2, rx = (FRONT - xb) / 2;
      ball.position.set(c, 0, 0); ball.scale.set(rx, 1.9, 1.9); inner.position.set(c, 0, 0); inner.scale.set(rx * 0.96, 1.82, 1.82);
      fovea.position.set(xb + 0.06, 0, 0); spot.position.set(xb + 0.12, -0.4, 0); nerve.position.set(xb - 0.7, -0.4, 0);
      L.wipe(lab);
      L.label('cornea', '#0369a1', 0.42, L.v(2.9, 1.0, 0.6), lab); L.label('iris', '#1d4ed8', 0.42, L.v(2.0, 2.15, 0.6), lab); L.label('lens', '#a16207', 0.42, L.v(0.3, -1.15, 1.2), lab);
      L.label('ciliary muscle', '#b45309', 0.4, L.v(0.4, 2.55, 1), lab); L.label('suspensory ligaments', '#92400e', 0.38, L.v(1.9, -2.3, 0.6), lab);
      L.label('retina', '#be123c', 0.42, L.v(c - 0.6, 2.3, 0), lab); L.label('fovea', '#be123c', 0.38, L.v(xb - 0.35, 0.5, 0.5), lab);
      L.label('blind spot', '#a16207', 0.38, L.v(xb - 0.2, -1.3, 0.6), lab); L.label('optic nerve', '#a16207', 0.4, L.v(xb - 1.9, -0.1, 0.3), lab);
      L.label('sclera', '#475569', 0.4, L.v(c, -2.25, 0.4), lab);
    }
    var set = L.read([['p', 'lens power used'], ['acc', 'accommodation (of 4 D)'], ['v', 'image forms at'], ['ret', 'retina at'], ['f', 'image on the retina', 1], ['pu', 'pupil diameter'], ['mus', 'what the eye is doing', 1]]);
    function update() {
      var r = EYE[st.eye][1], xb = LX - r / U, Pmin = 100 / 1.70, Pc = CORR[st.corr][1], u = st.d;
      layout(xb);
      // the eye accommodates as much as it needs (and can) to focus the object on the retina
      var need = 100 / r + 1 / u - Pc, P = Math.max(Pmin, Math.min(Pmin + 4, need)), acc = P - Pmin;
      var den = P + Pc - 1 / u, v = den > 0 ? 100 / den : Infinity;   // cm
      lens.scale.set(0.3 + 0.08 * acc, 1, 1); cil.scale.setScalar(1 - 0.05 * acc);
      // pupil: 2 mm in bright light to 8 mm in dim light
      var pd = 8 - 6 * st.light / 100, pr = pd / 10 / U * 0.9; iris.geometry.dispose(); iris.geometry = new THREE.RingGeometry(Math.max(0.17, pr), 1.15, 40);
      // rays from the object through the pupil
      L.wipe(rays); L.wipe(glasses);
      if (Pc) { var gl = L.sphere(0.9, L.mat(Pc > 0 ? '#a5f3fc' : '#c7d2fe', { opacity: 0.5 }), L.v(3.3, 0, 0), glasses); gl.scale.set(Pc > 0 ? 0.18 : 0.12, 1.4, 1.4); L.label(Pc > 0 ? 'converging lens' : 'diverging lens', '#3730a3', 0.38, L.v(3.3, 1.8, 0.4), glasses); }
      var ox = LX + Math.min(u * 100, 600) / U * 0.04 + 2.2, far = u >= 6, xi = isFinite(v) ? xb + (r - v) / U * 6 : -Infinity, blur = 0, n = 5;   // the focusing error is drawn 6 times larger so that it can be seen
      L.sphere(0.12, L.mat('#f59e0b'), L.v(far ? 6.5 : ox, 0, 0), rays); L.label(far ? 'distant object' : 'object ' + DIST.filter(function (q) { return q[0] === u; })[0][1], '#b45309', 0.38, L.v(far ? 6 : ox, 0.6, 0), rays);
      for (var k = 0; k < n; k++) {
        var h = (k / (n - 1) - 0.5) * 2 * Math.max(0.17, pr) * 0.9, src = far ? L.v(6.5, h, 0) : L.v(ox, 0, 0), at = L.v(LX, h, 0), end;
        if (isFinite(xi) && xi > xb - 3) { var tt = (xb - LX) / (xi - LX); end = L.v(xb, h + (0 - h) * tt, 0); blur = Math.max(blur, Math.abs(end.y)); if (xi > xb) L.line([at, L.v(xi, 0, 0)], 0xf59e0b, rays); }
        else { end = L.v(xb, h * 0.9, 0); blur = Math.max(blur, Math.abs(h)); }
        L.line([src, at], 0xf59e0b, rays); L.line([at, end], 0xf59e0b, rays);
      }
      if (isFinite(xi) && Math.abs(xi - xb) > 0.05 && xi > xb - 3) { L.sphere(0.07, L.mat('#dc2626'), L.v(xi, 0, 0), rays); L.label(xi > xb ? 'focus' : 'focus (behind the retina)', '#dc2626', 0.34, L.v(xi, xi > xb ? 0.45 : -0.45, 0.3), rays); }
      rays.traverse(function (o) { if (o.isLine) { o.material.depthTest = false; o.renderOrder = 5; } });   // rays stay visible through the eye
      var sharp = isFinite(v) && Math.abs(v - r) < 0.02, ok = Math.abs(need - P) < 0.05;   // within 0.2 mm of the retina
      set('p', fx(P + Pc, 1) + ' D' + (Pc ? ' (eye ' + fx(P, 1) + ' + glasses ' + (Pc > 0 ? '+' : '') + fx(Pc, 1) + ')' : ''));
      set('acc', fx(acc, 1) + ' D'); set('v', isFinite(v) ? fx(v * 10, 1) + ' mm behind the lens' : 'nowhere (rays spread out)'); set('ret', fx(r * 10, 1) + ' mm behind the lens');
      set('f', sharp ? 'sharp: the rays meet on the retina' : (v < r ? 'blurred: the rays meet in front of the retina' : 'blurred: the rays would meet behind the retina') + (ok ? '' : ' (the lens cannot change enough)'));
      set('pu', fx(pd, 1) + ' mm' + (st.light > 60 ? ': bright light, circular muscles of the iris contract' : st.light < 40 ? ': dim light, radial muscles of the iris contract' : ''));
      set('mus', acc > 1 ? 'Near object: the ciliary muscle contracts, the suspensory ligaments slacken, and the lens becomes fatter and more powerful.' : 'Distant object: the ciliary muscle relaxes, the suspensory ligaments are pulled tight, and the lens is thin.');
      L.eyeNow = { u: u, eye: st.eye, corr: st.corr, P: P + Pc, v: v, sharp: sharp, pd: pd };
    }
    L.p('A model of the eye, cut open so you can see inside. Light from the object (orange rays) is refracted by the cornea and the lens and should meet on the retina.');
    L.pick('Look at an object', DIST.map(function (d) { return [String(d[0]), d[1]]; }), function (v) { st.d = +v; update(); }).value = '6';
    L.slider('Light level', 0, 100, 50, 10, function (v) { return v + ' %'; }, function (v) { st.light = v; update(); });
    L.pick('The eye', Object.keys(EYE).map(function (k) { return [k, EYE[k][0]]; }), function (v) { st.eye = v; update(); });
    L.pick('Glasses', Object.keys(CORR).map(function (k) { return [k, CORR[k][0]]; }), function (v) { st.corr = v; update(); });
    L.recorder(['Object', 'Eye', 'Glasses', 'Power / D', 'Image', 'Pupil / mm'], function () { var c = L.eyeNow; return [DIST.filter(function (q) { return q[0] === c.u; })[0][1], EYE[c.eye][0].split(':')[0], CORR[c.corr][0], fx(c.P, 1), c.sharp ? 'sharp' : 'blurred', fx(c.pd, 1)]; });
    L.note('A simplified "reduced eye": in a real eye the cornea does most of the refraction and the lens does the fine focusing. Distances and powers are typical teaching values. Where the image is blurred, the distance between the focus and the retina is drawn 6 times larger so that you can see it.');
    update(); L.view([1.6, 1.2, 12], [1.5, 0, 0], 5, 30);
  } });

def('nephron', { title: 'The kidney nephron: filtration, reabsorption and ADH', subject: 'Biology', level: 'IGCSE · IB DP · A Level',
  blurb: 'Follow the filtrate through a nephron, see what is filtered and what is reabsorbed in each part, and change ADH and blood glucose to see how the urine changes.',
  build: function (L) {
    // Phase 4 (15 Dec 2026). Typical teaching values: glomerular filtration rate about 125 cm³/min; about 65 % of the filtrate water is
    // reabsorbed in the proximal convoluted tubule; urine flow from about 0.5 cm³/min (much ADH) to about 12 cm³/min (no ADH), with a
    // concentration from about 1200 down to about 50 mOsm/kg; the renal threshold for glucose is about 10 mmol/dm³.
    var g = L.grp(), parts = L.grp(), tub = L.mat('#fbbf24', { opacity: 0.38 }), cap = L.mat('#ef4444');
    // cortex and medulla, the medulla saltier deeper down
    [[2.5, 3.2, '#fef9c3', 'cortex (about 300 mOsm/kg)'], [-0.3, 1.6, '#fde68a', 'outer medulla (about 600)'], [-1.9, 1.6, '#fcd34d', 'deeper (about 900)'], [-3.5, 1.6, '#fbbf24', 'tip of the medulla (about 1200 mOsm/kg)']].forEach(function (z, k) {
      var m = L.box(9, z[1], 0.05, L.mat(z[2], { opacity: 0.35 }), L.v(0.5, z[0], -1.2), g); L.label(z[3], '#92400e', 0.34, L.v(-3.4, k ? z[0] + 0.45 : 1.3, -1), g);
    });
    function curve(pts) { return new THREE.CatmullRomCurve3(pts.map(function (p) { return L.v(p[0], p[1], p[2] || 0); })); }
    var S = [
      { key: 'pct', name: 'proximal convoluted tubule', c: curve([[-1.6, 3.2], [-1.1, 3.6, 0.3], [-0.7, 3.0, -0.3], [-0.3, 3.6, 0.3], [0, 3.0], [0, 2.4]]) },
      { key: 'desc', name: 'descending limb of the loop of Henle', c: curve([[0, 2.4], [0, 0.5], [0, -2], [0.05, -3.9], [0.3, -4.2]]) },
      { key: 'asc', name: 'ascending limb of the loop of Henle', c: curve([[0.3, -4.2], [0.6, -3.9], [0.65, -2], [0.65, 0.5], [0.65, 2.2]]) },
      { key: 'dct', name: 'distal convoluted tubule', c: curve([[0.65, 2.2], [1.1, 2.9, 0.3], [1.5, 2.4, -0.3], [1.9, 3.0, 0.3], [2.4, 3.0]]) },
      { key: 'cd', name: 'collecting duct', c: curve([[2.4, 3.0], [2.7, 3.0], [2.8, 2], [2.8, -1], [2.8, -4.4]]) }
    ];
    S.forEach(function (s) { L.add(new THREE.Mesh(new THREE.TubeGeometry(s.c, 64, s.key === 'cd' ? 0.24 : 0.17, 12, false), tub), g); s.len = s.c.getLength(); });
    // Bowman's capsule and the glomerulus
    var bc = new THREE.Mesh(new THREE.SphereGeometry(0.75, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.72), L.mat('#fbbf24', { opacity: 0.45, side: THREE.DoubleSide })); bc.position.set(-2.2, 3.2, 0); bc.rotation.z = Math.PI / 2; g.add(bc);
    var glom = new THREE.Mesh(new THREE.TorusKnotGeometry(0.33, 0.07, 80, 8, 3, 5), cap); glom.position.set(-2.2, 3.2, 0); g.add(glom);
    L.rod(L.v(-3.6, 3.6, 0), L.v(-2.45, 3.35, 0), 0.09, cap, g); L.rod(L.v(-2.45, 3.05, 0), L.v(-3.6, 2.7, 0), 0.07, cap, g);
    for (var pr = 0; pr < 6; pr++) L.sphere(0.06, L.mat('#7f1d1d'), L.v(-2.2 + 0.2 * Math.cos(pr), 3.2 + 0.2 * Math.sin(pr * 2), 0.3), g);
    L.label("Bowman's capsule", '#92400e', 0.4, L.v(-2.6, 4.4, 0.4), g); L.label('glomerulus', '#b91c1c', 0.4, L.v(-1.9, 2.2, 0.4), g);
    L.label('afferent arteriole (wider)', '#b91c1c', 0.32, L.v(-4.6, 3.95, 0), g); L.label('efferent arteriole (narrower)', '#b91c1c', 0.32, L.v(-4.6, 2.45, 0), g);
    L.label('proximal convoluted tubule', '#a16207', 0.38, L.v(0, 4.85, 0.4), g); L.label('loop of Henle', '#a16207', 0.4, L.v(-1.2, -4.6, 0.4), g);
    L.label('distal convoluted tubule', '#a16207', 0.38, L.v(2.4, 4.2, 0.4), g); L.label('collecting duct', '#a16207', 0.4, L.v(3.9, -1.5, 0.4), g); L.label('urine to the ureter', '#a16207', 0.36, L.v(2.8, -4.85, 0.4), g);
    var KIND = { w: ['#3b82f6', 'water'], s: ['#a855f7', 'salt (Na⁺, Cl⁻)'], gl: ['#22c55e', 'glucose'], u: ['#eab308', 'urea'] };
    var P = [], st = { adh: 50, bg: 5, look: 'glom' }, out = { w: 0, s: 0, gl: 0, u: 0 }, made = 0, spawnT = 0, gone = [];
    function geo(k) { return new THREE.Mesh(new THREE.SphereGeometry(k === 'w' ? 0.06 : 0.075, 8, 6), L.mat(KIND[k][0])); }
    function urine() { var a = st.adh / 100, vol = 12 * Math.pow(0.5 / 12, a); return { vol: vol, osm: Math.min(1200, 600 / vol) }; }
    // chance that a particle of each kind is reabsorbed as it leaves each part (a teaching model: only the pattern matters)
    function pr2(sec, k) {
      var U = urine(), keep = U.vol / 125 / 0.15;
      if (sec === 'pct') return k === 'gl' ? Math.min(1, 10 / st.bg) : k === 'u' ? 0.5 : 0.65;
      if (sec === 'desc') return k === 'w' ? 0.43 : 0;
      if (sec === 'asc') return k === 's' ? 0.7 : 0;
      if (sec === 'dct') return k === 'w' ? 0.25 : k === 's' ? 0.5 : 0;
      if (sec === 'cd') return k === 'w' ? Math.max(0, 1 - keep) : k === 's' ? 0.5 : 0;
      return 0;
    }
    var info = el('p', 'small'); 
    var TXT = {
      glom: "Ultrafiltration. Blood pressure in the glomerulus is high because the efferent arteriole is narrower than the afferent one. Water and small molecules (glucose, amino acids, salts, urea) are forced through the capillary wall and the basement membrane into Bowman's capsule. Blood cells and large proteins are too big and stay in the blood. About 125 cm³ of filtrate is made each minute.",
      pct: 'Selective reabsorption. All the glucose and amino acids (unless blood glucose is very high), and most of the water and salts, go back into the blood. The cells have microvilli for a large surface area and many mitochondria for active transport.',
      desc: 'The descending limb is permeable to water. Water leaves by osmosis into the salty medulla, so the filtrate becomes more concentrated as it goes down.',
      asc: 'The ascending limb is impermeable to water. It actively pumps out sodium and chloride ions, which keeps the medulla salty, so the filtrate becomes more dilute as it rises.',
      dct: 'More salts are reabsorbed, and the pH of the blood is adjusted.',
      cd: 'ADH makes the collecting duct more permeable to water (more aquaporins). Water leaves by osmosis into the salty medulla. More ADH means less, more concentrated urine.'
    };
    var set = L.read([['gfr', 'filtrate made'], ['uv', 'urine flow'], ['uo', 'urine concentration'], ['ug', 'glucose in the urine'], ['cnt', 'in the urine so far (model particles)', 1]]);
    L.p('A model of one nephron. The filtrate flows from the glomerulus to the collecting duct. Each dot is a sample of the filtrate; dots that are reabsorbed leave the tubule and go back into the blood.');
    L.legend([[KIND.w[0], 'water'], [KIND.s[0], 'salt (sodium and chloride ions)'], [KIND.gl[0], 'glucose'], [KIND.u[0], 'urea'], ['#7f1d1d', 'blood proteins (not filtered)']]);
    L.slider('ADH in the blood', 0, 100, 50, 10, function (v) { return v === 0 ? 'none (much water drunk)' : v >= 90 ? 'high (dehydrated)' : v + ' %'; }, function (v) { st.adh = v; show(); });
    L.slider('Blood glucose', 4, 20, 5, 1, function (v) { return v + ' mmol/dm³' + (v > 10 ? ' (above the renal threshold)' : ''); }, function (v) { st.bg = v; show(); });
    L.pick('Explain this part', [['glom', "Glomerulus and Bowman's capsule"], ['pct', 'Proximal convoluted tubule'], ['desc', 'Descending limb'], ['asc', 'Ascending limb'], ['dct', 'Distal convoluted tubule'], ['cd', 'Collecting duct and ADH']], function (v) { st.look = v; show(); });
    L.side.appendChild(info);
    var hi = L.sphere(0.32, L.mat('#14b8a6', { opacity: 0.25 }), L.v(0, 0, 0), g);
    function show() {
      var U = urine(); info.textContent = TXT[st.look];
      var c = st.look === 'glom' ? L.v(-2.2, 3.2, 0) : S.filter(function (s) { return s.key === st.look; })[0].c.getPointAt(0.5); hi.position.copy(c); hi.scale.setScalar(st.look === 'glom' ? 3 : 2.2);
      set('gfr', 'about 125 cm³/min'); set('uv', fx(U.vol, 1) + ' cm³/min'); set('uo', 'about ' + Math.round(U.osm / 10) * 10 + ' mOsm/kg');
      set('ug', st.bg > 10 ? 'yes: more glucose is filtered than the carriers can reabsorb' : 'none: all of it is reabsorbed');
      L.nNow = { U: U };
    }
    L.recorder(['ADH', 'Blood glucose', 'Urine / cm³ per min', 'Concentration', 'Glucose in urine'], function () { var U = urine(); return [st.adh + ' %', st.bg + ' mmol/dm³', fx(U.vol, 1), Math.round(U.osm / 10) * 10 + ' mOsm/kg', st.bg > 10 ? 'yes' : 'no']; });
    L.note('Values are typical teaching values for an adult. The dots show the pattern of filtration and reabsorption, not real numbers of molecules, and the nephron is not drawn to scale (a real loop of Henle is much longer and thinner).');
    L.btns([['Empty the urine count', function () { out = { w: 0, s: 0, gl: 0, u: 0 }; }]]);
    show(); L.view([0, 0, 17], [0, 0, 0], 6, 30);
    L.frame = function (dt) {
      spawnT += dt; if (spawnT > 0.12 && P.length < 160) { spawnT = 0; var r = Math.random(), k = r < 0.55 ? 'w' : r < 0.75 ? 's' : r < 0.88 ? 'gl' : 'u', m = geo(k); parts.add(m); P.push({ k: k, sec: -1, d: 0, m: m }); }
      for (var i = P.length - 1; i >= 0; i--) {
        var p = P[i];
        if (p.sec < 0) { p.d += dt * 0.9; p.m.position.set(-2.2 + 0.6 * p.d, 3.2 + 0.25 * Math.sin(p.d * 6), 0); if (p.d >= 1) { p.sec = 0; p.d = 0; } continue; }
        var s = S[p.sec]; p.d += dt * 2.4; var f = Math.min(1, p.d / s.len), q = s.c.getPointAt(f); p.m.position.copy(q).add(L.v(0, 0, (p.k === 'w' ? 0.05 : -0.05)));
        if (f >= 1) {
          if (Math.random() < pr2(s.key, p.k)) { gone.push({ m: p.m, v: L.v(p.sec % 2 ? 1 : -1, 0, 0.6), t: 0 }); P.splice(i, 1); continue; }
          p.sec++; p.d = 0; if (p.sec >= S.length) { out[p.k]++; parts.remove(p.m); P.splice(i, 1); }
        }
      }
      for (var j = gone.length - 1; j >= 0; j--) { var o = gone[j]; o.t += dt; o.m.position.addScaledVector(o.v, dt * 1.2); o.m.scale.setScalar(Math.max(0.01, 1 - o.t)); if (o.t > 1) { parts.remove(o.m); gone.splice(j, 1); } }
      set('cnt', 'water ' + out.w + ' · salt ' + out.s + ' · glucose ' + out.gl + ' · urea ' + out.u);
    };
  } });

def('mitosis', { title: 'Mitosis in 3D: chromosomes, the spindle and cell division', subject: 'Biology', level: 'MYP 4–5 · IGCSE · IB DP · A Level',
  blurb: 'Play mitosis in an animal or a plant cell, stop at any stage, and turn the cell to see the chromosomes condense, line up, separate and form two identical nuclei.',
  build: function (L) {
    // Phase 4 (15 Dec 2026). A model cell with 4 chromosomes (2n = 4: two pairs of homologous chromosomes, one of each pair
    // from each parent, shown red and blue). Time line T: 0–1 interphase, 1–2 prophase, 2–3 metaphase, 3–4 anaphase, 4–5 telophase, 5–6 cytokinesis.
    var V = function (x, y, z) { return L.v(x, y, z); }, lerp = function (a, b, f) { return a + (b - a) * Math.max(0, Math.min(1, f)); };
    var g = L.grp(), T = 0, play = false, plant = false;
    var STG = [
      ['Interphase', 'The cell grows and copies its DNA (S phase). The chromosomes are long, thin threads (chromatin) inside the nucleus, so they cannot be seen one by one. In an animal cell the centrosome is also copied.'],
      ['Prophase', 'The chromosomes condense (coil up), becoming shorter and thicker. Each one is two sister chromatids joined at a centromere. The nucleolus disappears, the spindle forms and, at the end of prophase, the nuclear envelope breaks down.'],
      ['Metaphase', 'Spindle fibres attach to the centromeres, and the chromosomes line up across the equator (the middle) of the cell.'],
      ['Anaphase', 'The centromeres divide and the spindle fibres shorten, pulling the sister chromatids apart to opposite poles. Each chromatid is now a chromosome.'],
      ['Telophase', 'The chromosomes reach the poles and uncoil. A nuclear envelope forms round each set, and the nucleoli reappear.'],
      ['Cytokinesis', '']
    ];
    var CYTO = { animal: 'The cytoplasm divides: in an animal cell a cleavage furrow pinches the cell in two. The result is two genetically identical daughter cells, each with 4 chromosomes, the same as the parent cell.', plant: 'The cytoplasm divides: in a plant cell a cell plate forms across the middle and becomes the new cell wall. The result is two genetically identical daughter cells, each with 4 chromosomes, the same as the parent cell.' };
    // the cell
    var mem = L.sphere(2.9, L.mat('#bae6fd', { opacity: 0.18 }), V(0, 0, 0), g), memL = L.sphere(2.2, L.mat('#bae6fd', { opacity: 0.18 }), V(0, 0, 0), g), memR = L.sphere(2.2, L.mat('#bae6fd', { opacity: 0.18 }), V(0, 0, 0), g);
    var wall = L.box(7, 4.6, 4.6, L.mat('#86efac', { opacity: 0.12 }), V(0, 0, 0), g), wallE = L.edges(wall, 0x15803d, g), plate = L.box(0.12, 4.4, 4.4, L.mat('#16a34a', { opacity: 0.7 }), V(0, 0, 0), g);
    var nuc = L.sphere(1.6, L.mat('#c4b5fd', { opacity: 0.25 }), V(0, 0, 0), g), nl = L.sphere(0.35, L.mat('#7c3aed'), V(0.5, 0.4, 0.2), g);
    var dn = [L.sphere(1.05, L.mat('#c4b5fd', { opacity: 0.25 }), V(-2.1, 0, 0), g), L.sphere(1.05, L.mat('#c4b5fd', { opacity: 0.25 }), V(2.1, 0, 0), g)];
    var dnl = [L.sphere(0.22, L.mat('#7c3aed'), V(-2.1, 0.3, 0), g), L.sphere(0.22, L.mat('#7c3aed'), V(2.1, 0.3, 0), g)];
    var cs = [L.grp(g), L.grp(g)]; cs.forEach(function (c) { L.cyl(0.07, 0.07, 0.3, L.mat('#f97316'), V(0, 0, 0), c); var b = L.cyl(0.07, 0.07, 0.3, L.mat('#f97316'), V(0.12, 0, 0), c); b.rotation.x = Math.PI / 2; });
    // chromatin threads for interphase
    var chr = L.grp(g); for (var q = 0; q < 6; q++) { var pts = []; for (var k = 0; k < 40; k++) { var a = k * 0.5 + q; pts.push(V(1.1 * Math.sin(a * 0.7 + q) * Math.cos(a * 0.3), 1.1 * Math.cos(a * 0.5 + q * 2) * 0.9, 1.0 * Math.sin(a * 0.4 + q))); } L.line(pts, q % 2 ? 0xdc2626 : 0x2563eb, chr); }
    // chromosomes: two sister chromatids each
    var CH = [[1.3, '#dc2626', [-0.5, 0.5, 0.3], 0.6], [1.3, '#2563eb', [0.4, -0.3, -0.3], -0.9], [0.75, '#dc2626', [0.3, 0.6, 0.45], 1.6], [0.75, '#2563eb', [-0.4, -0.5, -0.2], 0.2]];
    var MY = [-1.75, 1.75, -0.45, 0.45];   // places on the equator: the long chromosomes outside, the short ones in the middle
    function chromatid(len, col) { var c = L.grp(g), m = L.mat(col); L.cyl(0.1, 0.1, len, m, V(0, 0, 0), c); L.sphere(0.1, m, V(0, len / 2, 0), c); L.sphere(0.1, m, V(0, -len / 2, 0), c); return c; }
    var C = CH.map(function (d) { return { d: d, a: chromatid(d[0], d[1]), b: chromatid(d[0], d[1]), cen: L.sphere(0.13, L.mat('#0f172a'), V(0, 0, 0), g) }; });
    // spindle fibres: one to each chromatid, and a few from pole to pole
    var lm = new THREE.LineBasicMaterial({ color: 0x64748b }), fib = [];
    function line() { var ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0, 0, 0], 3)); var l = new THREE.Line(ge, lm); g.add(l); return l; }
    function setL(l, p, q2) { var a = l.geometry.attributes.position; a.setXYZ(0, p.x, p.y, p.z); a.setXYZ(1, q2.x, q2.y, q2.z); a.needsUpdate = true; l.geometry.computeBoundingSphere(); }
    for (var f = 0; f < 14; f++) fib.push(line());
    var lab = L.grp(g);
    var set = L.read([['st', 'stage', 1], ['n', 'chromosomes in each cell'], ['cd', 'chromatids in each chromosome'], ['dna', 'DNA in each nucleus (relative)']]);
    var info = el('p', 'small'); L.side.appendChild(info);
    var tS = L.slider('Time line', 0, 6, 0, 0.05, function (v) { return STG[Math.min(5, Math.floor(v))][0]; }, function (v) { T = v; play = false; pb.textContent = '▶ Play'; draw(); });
    var bw = L.btns([['▶ Play', function () { play = !play; pb.textContent = play ? '⏸ Pause' : '▶ Play'; if (play && T >= 5.99) T = 0; }, 1], ['Next stage', function () { T = Math.min(5.5, Math.floor(T) + 1.5); tS.value = T; tS.show(); draw(); }]]);
    var pb = bw && bw[0] ? bw[0] : L.side.querySelector('.l3-btns button');
    L.pick('Cell', [['animal', 'Animal cell'], ['plant', 'Plant cell']], function (v) { plant = v === 'plant'; draw(); });
    var spd = L.slider('Speed', 1, 5, 2, 1, function (v) { return ['very slow', 'slow', 'medium', 'fast', 'very fast'][v - 1]; });
    var showL = L.check('Show labels', true, function () { draw(); });
    L.recorder(['Stage', 'Chromosomes per cell', 'Chromatids per chromosome', 'What you see'], function () { var s = Math.min(5, Math.floor(T)); return [STG[s][0], s >= 5 ? '4 in each of 2 cells' : s >= 3 ? '8 (4 at each pole)' : '4', s >= 3 ? '1' : s === 0 ? '2 (after S phase)' : '2', s === 0 ? 'chromatin, not separate chromosomes' : s === 2 ? 'lined up at the equator' : s === 3 ? 'chromatids moving to the poles' : s === 1 ? 'chromosomes condensing' : s === 4 ? 'two nuclei forming' : 'two cells']; }, 'Record this stage');
    L.note('A model cell with 4 chromosomes (2n = 4); human body cells have 46. Red and blue show the chromosome of each pair from each parent. Plant cells have no centrioles, but still form a spindle. Shapes and timings are simplified.');
    function draw() {
      var s = Math.min(5, Math.floor(T)), pole = 2.6;
      set('st', STG[s][0] + (s === 2 && T < 2.5 ? ' (chromosomes moving to the equator)' : ''));
      info.textContent = s === 5 ? CYTO[plant ? 'plant' : 'animal'] : STG[s][1];
      set('n', s >= 5 ? '4 (in each of the two new cells)' : s >= 3 ? '8 while the chromatids separate (4 going to each pole)' : '4');
      set('cd', s === 0 ? '2 after DNA replication (not visible yet)' : s >= 3 ? '1' : '2');
      set('dna', s >= 4 ? '2 units in each new nucleus' : s >= 1 ? '4 units (copied in interphase)' : '2 units before S phase, then 4 after');
      // cell outline
      mem.visible = !plant && T < 5; memL.visible = memR.visible = !plant && T >= 5; wall.visible = wallE.visible = plant; plate.visible = plant && T >= 5;
      var el2 = 1 + 0.22 * Math.max(0, Math.min(1, (T - 3) / 2)); mem.scale.set(el2, 1 / Math.sqrt(el2), 1 / Math.sqrt(el2));
      if (T >= 5) { var cf = Math.min(1, (T - 5) / 0.9), sep = lerp(1.1, 2.1, cf); memL.position.x = -sep; memR.position.x = sep; memL.scale.setScalar(lerp(1.25, 1, cf)); memR.scale.setScalar(lerp(1.25, 1, cf)); plate.scale.set(1, Math.max(0.02, cf), Math.max(0.02, cf)); }
      // nucleus and nucleolus
      nuc.visible = T < 1.75; nuc.scale.setScalar(T < 1.6 ? 1 : 1 - (T - 1.6) * 4); nl.visible = T < 1.35; chr.visible = T < 1.15; chr.scale.setScalar(1 - Math.max(0, T - 0.9) * 2);
      dn.forEach(function (d, i) { d.visible = T >= 4.3; d.scale.setScalar(Math.min(1, (T - 4.3) / 0.6)); dnl[i].visible = T >= 4.7; });
      // centrosomes (animal cells) move to the poles in prophase
      var pf = Math.min(1, Math.max(0, T - 0.95)); cs[0].position.set(lerp(-0.3, -pole, pf), lerp(1.9, 0, pf), 0); cs[1].position.set(lerp(0.3, pole, pf), lerp(1.9, 0, pf), 0);
      cs.forEach(function (c) { c.visible = !plant && T > 0.1 && T < 5.6; });
      var PL = V(-pole, 0, 0), PR = V(pole, 0, 0), fi = 0, spin = T > 1.6 && T < 4.4;
      C.forEach(function (c, i) {
        var d = c.d, vis = T >= 1.05, sc = lerp(0.35, 1, (T - 1.05) / 0.7) * (T > 4 ? lerp(1, 0.45, (T - 4) / 0.8) : 1);
        var p0 = V(d[2][0], d[2][1], d[2][2]), p1 = V(0, MY[i], 0), cen = p0.clone().lerp(p1, Math.max(0, Math.min(1, (T - 1.8) / 0.7)));
        var rot = lerp(d[3], 0, (T - 1.8) / 0.7), sepx = 0.11, ax, bx, ay = cen.y, by = cen.y;
        if (T < 3) { ax = cen.x - sepx; bx = cen.x + sepx; }
        else { var af = Math.min(1, (T - 3) / 0.85); ax = lerp(-sepx, -pole + 0.5, af); bx = lerp(sepx, pole - 0.5, af); ay = by = lerp(cen.y, cen.y * 0.45, af); }
        c.a.visible = c.b.visible = vis; c.cen.visible = vis && T < 3.05;
        c.a.scale.setScalar(sc); c.b.scale.setScalar(sc);
        c.a.position.set(ax, ay, cen.z); c.b.position.set(bx, by, cen.z); c.cen.position.set(cen.x, cen.y, cen.z);
        var tilt = T >= 3 ? 0.25 : 0; c.a.rotation.set(0, 0, rot + tilt); c.b.rotation.set(0, 0, rot - tilt);   // arms trail behind the centromere as the chromatids are pulled
        setL(fib[fi], PL, c.a.position); fib[fi].visible = spin && vis; fi++; setL(fib[fi], PR, c.b.position); fib[fi].visible = spin && vis; fi++;
      });
      for (var r = 0; r < 6; r++) { var y = (r - 2.5) * 0.35; setL(fib[fi + r], PL, V(r % 2 ? 0.4 : -0.4, y, (r % 3 - 1) * 0.5)); fib[fi + r].visible = spin; if (r > 2) setL(fib[fi + r], PR, V(r % 2 ? 0.4 : -0.4, y, (r % 3 - 1) * 0.5)); }
      // labels for the stage
      var key = s + (plant ? 'p' : 'a') + showL.checked; if (key === draw.key) return; draw.key = key;   // labels change only with the stage
      L.wipe(lab); if (!showL.checked) return;
      var LB = [];
      if (s === 0) LB = [['nucleus', '#6d28d9', V(0, 1.95, 0.8)], ['chromatin (DNA)', '#334155', V(-1.4, -1.9, 0.8)], ['nucleolus', '#6d28d9', V(1.3, 1.1, 1)]];
      if (s === 1) LB = [['chromosome: two sister chromatids', '#b91c1c', V(-1.4, 1.6, 1.4)], ['centromere', '#0f172a', V(1.5, -1.4, 1)], ['nuclear envelope breaking down', '#6d28d9', V(0, -2.2, 0.8)]];
      if (s === 2) LB = [['equator', '#0f766e', V(1.1, 2.7, 0.5)], ['spindle fibre', '#475569', V(-1.6, 1.3, 0.4)], ['pole', '#c2410c', V(-2.8, -0.6, 0.4)], ['pole', '#c2410c', V(2.8, -0.6, 0.4)]];
      if (s === 3) LB = [['sister chromatids pulled to opposite poles', '#b91c1c', V(0, 2.2, 0.6)]];
      if (s === 4) LB = [['new nuclear envelope', '#6d28d9', V(-2.1, 1.5, 0.6)], ['chromosomes uncoiling', '#b91c1c', V(2.1, -1.5, 0.8)]];
      if (s === 5) LB = [[plant ? 'cell plate (new cell wall)' : 'cleavage furrow', '#15803d', V(0, 2.5, 0.5)], ['two identical daughter cells', '#0f766e', V(0, -2.7, 0.5)]];
      LB.forEach(function (b) { L.label(b[0], b[1], 0.4, b[2], lab); });
    }
    draw(); L.view([0, 1.5, 11], [0, 0, 0], 5, 26);
    var last = -1;
    L.frame = function (dt) {
      if (play) { T += dt * [0.06, 0.12, 0.2, 0.35, 0.6][+spd.value - 1]; if (T >= 6) { T = 6; play = false; pb.textContent = '▶ Play'; } tS.value = T; tS.show(); }
      if (play || last !== T) { draw(); last = T; }
    };
  } });

def('protein', { title: 'Protein structure: from a chain of amino acids to a working protein', subject: 'Biology', level: 'MYP 5 · IGCSE · IB DP · A Level',
  blurb: 'Build a protein level by level (primary, secondary, tertiary and quaternary structure), see the bonds that hold each level, then heat it or change the pH to see it denature.',
  build: function (L) {
    // Phase 4 (15 Dec 2026). A model polypeptide of 32 amino acids with one alpha helix and one beta pleated sheet. The quaternary level
    // shows four polypeptides with haem groups, as in haemoglobin. The shape is a simplified model, not a real protein structure.
    var N = 32, g = L.grp(), V = function (x, y, z) { return L.v(x, y, z); };
    var lev = 0, temp = 37, ph = 7, from = null, to = null, tf = 1;
    function hel(i, cx, cz, vertical) { var a = i * 100 * Math.PI / 180, r = 0.55, t = i * 0.27; return vertical ? V(cx + r * Math.cos(a), -1.5 + t, cz + r * Math.sin(a)) : V(-4 + t, r * Math.cos(a), r * Math.sin(a)); }
    var PRI = [], SEC = [], TER = [];
    for (var i = 0; i < N; i++) PRI.push(V(-5.9 + i * 0.38, i % 2 ? 0.12 : -0.12, 0));
    for (i = 0; i < 12; i++) { SEC.push(hel(i, 0, 0, false)); TER.push(hel(i, -0.75, 0, true)); }
    [[-0.6, 0.4, 0], [-0.2, 0.8, 0], [0.1, 0.9, 0]].forEach(function (p) { SEC.push(V(p[0], p[1], p[2])); });
    [[-0.4, 1.75, 0], [0, 1.95, -0.2], [0.4, 1.8, -0.4]].forEach(function (p) { TER.push(V(p[0], p[1], p[2])); });
    for (var k = 0; k < 7; k++) { SEC.push(V(0.4 + k * 0.42, 0.9 + (k % 2 ? 0.1 : -0.1), 0)); TER.push(V(0.55 + (k % 2 ? 0.1 : -0.1), 1.5 - k * 0.45, -0.45)); }
    SEC.push(V(3.3, 0.6, 0)); SEC.push(V(3.3, 0.2, 0)); TER.push(V(0.6, -1.65, -0.2)); TER.push(V(0.6, -1.65, 0.25));
    for (k = 0; k < 7; k++) { SEC.push(V(3.0 - k * 0.42, 0 + (k % 2 ? 0.1 : -0.1), 0)); TER.push(V(0.55 + (k % 2 ? -0.1 : 0.1), -1.4 + k * 0.45, 0.45)); }
    SEC.push(V(-0.1, -0.3, 0)); TER.push(V(0.1, 1.85, 0.75));
    // random coil for a denatured protein (a fixed random walk so that it looks the same each time)
    var COIL = [], sd = 7; function rnd() { sd = (sd * 16807) % 2147483647; return sd / 2147483647 - 0.5; }
    var cp = V(0, 0, 0); for (i = 0; i < N; i++) { COIL.push(cp.clone()); cp = cp.clone().add(V(0.22 + rnd() * 0.2, rnd() * 1.1, rnd() * 1.1)); }
    var cc = V(0, 0, 0); COIL.forEach(function (c) { cc.add(c); }); cc.multiplyScalar(1 / N); COIL.forEach(function (c) { c.sub(cc); });   // centred
    // kinds of amino acid, chosen from where each one sits in the folded protein: R groups facing inside are hydrophobic
    var ctr = V(-0.1, 0, 0), KIND = [];
    for (i = 0; i < N; i++) {
      var p = TER[i], hyd = false;
      if (i < 12) hyd = Math.cos(i * 100 * Math.PI / 180) > 0.3; else if (i >= 15 && i <= 21 || i >= 24 && i <= 30) hyd = (i % 2 === (i <= 21 ? 1 : 0));
      KIND.push(hyd ? 'h' : 'p');
    }
    function closest(A, B) { var best = [A[0], B[0], 1e9]; A.forEach(function (a) { B.forEach(function (b) { var d = TER[a].distanceTo(TER[b]); if (d < best[2] && KIND[a] === 'p' && KIND[b] === 'p') best = [a, b, d]; }); }); return best; }
    var R = function (a, b) { var o = []; for (var q = a; q <= b; q++) o.push(q); return o; };
    var ion = closest(R(0, 11), R(24, 30)); KIND[ion[0]] = '+'; KIND[ion[1]] = '-';
    var ss = closest(R(0, 11), R(15, 21)); KIND[ss[0]] = 'c'; KIND[ss[1]] = 'c';
    var COL = { h: '#f97316', p: '#38bdf8', '+': '#7c3aed', '-': '#dc2626', c: '#facc15' };
    var beads = [], bb = new THREE.LineBasicMaterial({ color: 0x475569 }), bbg = new THREE.BufferGeometry(); bbg.setAttribute('position', new THREE.Float32BufferAttribute(new Array(N * 3).fill(0), 3)); g.add(new THREE.Line(bbg, bb));
    for (i = 0; i < N; i++) beads.push(L.sphere(0.17, L.mat(COL[KIND[i]]), PRI[i], g));
    // bonds: hydrogen bonds (helix i to i + 4; between the two strands), the ionic bond and the disulfide bridge
    var HB = []; for (i = 0; i < 8; i++) HB.push([i, i + 4]); for (k = 0; k < 7; k++) HB.push([15 + k, 30 - k]);
    var hbM = new THREE.LineDashedMaterial({ color: 0x0ea5e9, dashSize: 0.06, gapSize: 0.05 }), bonds = [];
    function seg(mat) { var ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0, 0, 0], 3)); var l = new THREE.Line(ge, mat); g.add(l); return l; }
    HB.forEach(function (h) { bonds.push({ a: h[0], b: h[1], k: 'h', l: seg(hbM) }); });
    bonds.push({ a: ion[0], b: ion[1], k: 'i', l: seg(new THREE.LineBasicMaterial({ color: 0x7c3aed })) }); bonds.push({ a: ss[0], b: ss[1], k: 's', l: seg(new THREE.LineBasicMaterial({ color: 0xca8a04 })) });
    var site = L.sphere(0.5, L.mat('#22c55e', { opacity: 0.3 }), V(0.9, 0.3, 1.1), g);
    // quaternary: four polypeptides (two of each kind) with a haem group each, as in haemoglobin
    var Q = L.grp(g), QS = [];
    [[V(-1.05, 1.05, -0.6), '#f9a8d4'], [V(1.05, 1.05, 0.6), '#f9a8d4'], [V(-1.05, -1.05, 0.6), '#93c5fd'], [V(1.05, -1.05, -0.6), '#93c5fd']].forEach(function (q, n) {
      var sub = L.grp(Q), m = L.mat(q[1]); sub.position.copy(q[0]); sub.rotation.set(0, n * Math.PI / 2, n % 2 ? Math.PI : 0); sub.scale.setScalar(0.6); sub.userData.home = q[0].clone();
      TER.forEach(function (p) { L.sphere(0.2, m, p, sub); }); var hm = L.cyl(0.35, 0.35, 0.08, L.mat('#b91c1c'), V(0.9, 0.3, 1.1), sub); hm.rotation.x = Math.PI / 2; QS.push(sub);
    });
    var lab = L.grp(g);
    var LEV = [
      ['Primary structure', 'The sequence of amino acids, joined by peptide bonds (made by condensation). The sequence is coded by a gene, and it decides how the chain will fold.'],
      ['Secondary structure', 'Parts of the chain fold into an alpha helix or a beta pleated sheet, held by hydrogen bonds between the C=O and N–H groups of the backbone (dashed blue lines).'],
      ['Tertiary structure', 'The whole chain folds into a precise 3D shape, held by bonds between R groups: hydrophobic interactions (orange R groups turn to the inside), hydrogen bonds, ionic bonds (purple) and disulfide bridges between two cysteines (yellow). In an enzyme this shape makes the active site.'],
      ['Quaternary structure', 'Two or more polypeptides join to make one protein. Haemoglobin has four polypeptides (two of each kind, pink and blue), each with a haem group (red) that carries oxygen.']
    ];
    var set = L.read([['lv', 'level', 1], ['b', 'bonds holding this level', 1], ['sh', 'shape'], ['as', 'function']]);
    var info = el('p', 'small'); L.side.appendChild(info);
    L.legend([[COL.h, 'hydrophobic R group'], [COL.p, 'hydrophilic (polar) R group'], [COL['+'], 'positively charged R group'], [COL['-'], 'negatively charged R group'], [COL.c, 'cysteine (can form a disulfide bridge)']]);
    var CAM = [[[0, 1, 15], 6], [[0, 1.5, 11], 5], [[0, 1, 8], 4], [[0, 1.5, 10], 4]];
    var lvS = L.slider('Level of structure', 1, 4, 1, 1, function (v) { return LEV[v - 1][0]; }, function (v) { lev = v - 1; L.view(CAM[lev][0], [0, 0, 0], CAM[lev][1], 30); go(); });
    L.slider('Temperature', 20, 90, 37, 1, function (v) { return v + ' °C'; }, function (v) { temp = v; go(); });
    L.slider('pH', 1, 13, 7, 0.5, function (v) { return fx(v, 1); }, function (v) { ph = v; go(); });
    var showB = L.check('Show the bonds', true, function () { go(); });
    L.recorder(['Level', 'Temperature / °C', 'pH', 'Shape'], function () { return [LEV[lev][0], temp, fx(ph, 1), den() > 0.6 ? 'denatured' : den() > 0.15 ? 'partly unfolded' : 'normal']; });
    L.note('A simplified model: real proteins have hundreds of amino acids. In the model, heating above about 55 °C, or a pH far from 7, breaks the bonds that hold the shape. The temperature and pH at which real proteins denature differ from protein to protein.');
    function den() { var a = Math.max(0, Math.min(1, (temp - 55) / 20)), b = Math.max(0, Math.min(1, (Math.abs(ph - 7) - 2.5) / 3)) * 0.7; return Math.max(a, b); }
    function target() {
      var d = lev === 0 ? 0 : den(), base = lev === 0 ? PRI : lev === 1 ? SEC : TER;
      return base.map(function (p, i) { return p.clone().lerp(COIL[i], d); });
    }
    function go() {
      from = beads.map(function (b) { return b.position.clone(); }); to = target(); tf = 0;
      var d = den(), q = lev === 3;
      Q.visible = q; beads.forEach(function (b) { b.visible = !q; }); g.children[0].visible = !q;
      set('lv', (lev + 1) + ' of 4 · ' + LEV[lev][0]);
      set('b', ['peptide bonds between amino acids', 'hydrogen bonds in the backbone', 'hydrophobic interactions, hydrogen, ionic and disulfide bonds between R groups', 'the same bonds, between the polypeptides'][lev]);
      set('sh', lev === 0 ? 'a chain (no fixed shape yet)' : d > 0.6 ? 'denatured: the chain has unfolded' : d > 0.15 ? 'partly unfolded' : 'normal folded shape');
      set('as', lev < 2 ? 'not yet a working protein' : d > 0.15 ? 'lost: the shape (and an enzyme active site) has changed' : lev === 2 ? 'works: e.g. an enzyme with its active site (green)' : 'works: e.g. haemoglobin carries four oxygen molecules');
      info.textContent = LEV[lev][1] + (d > 0.15 && lev > 0 ? ' Heat or extreme pH breaks the hydrogen bonds, ionic bonds and hydrophobic interactions, so the protein loses its shape: it is denatured. The peptide bonds (primary structure) are not broken.' : '');
      QS.forEach(function (s) { s.position.copy(s.userData.home).multiplyScalar(1 + d * 0.9); });
      L.wipe(lab); var LB = [];
      if (lev === 0) LB = [['amino acid', '#0369a1', V(-5.5, 0.7, 0.3)], ['peptide bond', '#475569', V(-3.2, -0.7, 0.3)], ['N-terminus (start)', '#334155', V(-5.9, -0.7, 0)], ['C-terminus (end)', '#334155', V(5.9, -0.7, 0)]];
      if (lev === 1 && d < 0.3) LB = [['alpha helix', '#0f766e', V(-2.4, 1.1, 0.4)], ['beta pleated sheet', '#0f766e', V(1.8, 1.6, 0.4)], ['hydrogen bonds', '#0284c7', V(1.8, -0.9, 0.5)]];
      if (lev === 2 && d < 0.3) LB = [['active site', '#15803d', V(1.6, 0.7, 1.5)], ['ionic bond', '#7c3aed', TER[ion[0]].clone().lerp(TER[ion[1]], 0.5).add(V(-0.4, 0.4, 0.8))], ['disulfide bridge', '#a16207', TER[ss[0]].clone().lerp(TER[ss[1]], 0.5).add(V(0, 0.5, -0.9))], ['hydrophobic R groups inside', '#c2410c', V(-2.4, -1.9, 0.4)]];
      if (lev === 3) LB = [['haem group', '#b91c1c', V(2.3, 2.3, 1.2)], ['four polypeptides', '#334155', V(0, -2.8, 0.5)]];
      if (lev > 0 && d >= 0.3) LB = [['denatured: unfolded chain', '#b91c1c', V(0, 2.4, 0)]];
      LB.forEach(function (b2) { L.label(b2[0], b2[1], 0.4, b2[2], lab); });
    }
    go(); tf = 1; beads.forEach(function (b, n) { b.position.copy(to[n]); });
    L.view(CAM[0][0], [0, 0, 0], CAM[0][1], 30);
    var spinT = 0;
    L.frame = function (dt) {
      if (tf < 1) { tf = Math.min(1, tf + dt / 1.2); var e = tf * tf * (3 - 2 * tf); beads.forEach(function (b, n) { b.position.copy(from[n]).lerp(to[n], e); }); }
      var pa = bbg.attributes.position; beads.forEach(function (b, n) { pa.setXYZ(n, b.position.x, b.position.y, b.position.z); }); pa.needsUpdate = true; bbg.computeBoundingSphere();
      var d = den(), on = showB.checked && lev > 0 && lev < 3;
      bonds.forEach(function (b) { var ok = on && (b.k === 'h' ? d < 0.3 : lev === 2 && (b.k === 's' ? true : d < 0.3)); var a = b.l.geometry.attributes.position, p = beads[b.a].position, q = beads[b.b].position; a.setXYZ(0, p.x, p.y, p.z); a.setXYZ(1, q.x, q.y, q.z); a.needsUpdate = true; b.l.computeLineDistances && b.l.computeLineDistances(); b.l.visible = ok && (b.k !== 'h' || lev === 1 || lev === 2); });
      site.visible = lev === 2 && d < 0.15;
      spinT += dt; if (lev === 3) Q.rotation.y += dt * 0.3; else Q.rotation.y = 0;
    };
  } });

def('efield', { title: 'Electric fields in 3D: point charges and parallel plates', subject: 'Physics', level: 'IGCSE · IB DP · A Level',
  blurb: 'Place point charges or a pair of charged plates, turn the 3D field lines, and move a small test charge to measure the field strength and the potential at any point.',
  build: function (L) {
    // Phase 4 (15 Dec 2026). Coulomb's law E = kQ/r² with k = 8.99 × 10⁹ N m² C⁻² and V = kQ/r for point charges (in a vacuum);
    // E = V/d between parallel plates (edge effects ignored). 1 scene unit = 1 cm.
    var K = 8.99e9, V = function (x, y, z) { return L.v(x, y, z); }, g = L.grp(), lines = L.grp(g), probe = L.grp(g), lab = L.grp(g);
    var st = { mode: 'dipole', q1: 4, q2: -4, sep: 4, pv: 1000, px: 0, py: 1.5 };
    var MODES = { single: 'One point charge', like: 'Two like charges', dipole: 'Two opposite charges', plates: 'Parallel plates' };
    function charges() {
      if (st.mode === 'single') return [{ p: V(0, 0, 0), q: st.q1 }];
      if (st.mode === 'like') return [{ p: V(-st.sep / 2, 0, 0), q: st.q1 }, { p: V(st.sep / 2, 0, 0), q: st.q1 }];
      if (st.mode === 'dipole') return [{ p: V(-st.sep / 2, 0, 0), q: Math.abs(st.q1) }, { p: V(st.sep / 2, 0, 0), q: -Math.abs(st.q1) }];
      return [];
    }
    function field(p, C) {   // N/C at point p (positions in cm), charges in nC
      var E = V(0, 0, 0);
      if (st.mode === 'plates') { var d = st.sep / 100; if (Math.abs(p.x) < st.sep / 2 && Math.abs(p.y) < 3 && Math.abs(p.z) < 3) E.x = st.pv / d; return E; }
      C.forEach(function (c) { var r = p.clone().sub(c.p), d2 = r.lengthSq() / 1e4; if (d2 < 1e-8) return; E.addScaledVector(r.normalize(), K * c.q * 1e-9 / d2); });
      return E;
    }
    function pot(p, C) { if (st.mode === 'plates') { var x = Math.max(-st.sep / 2, Math.min(st.sep / 2, p.x)); return st.pv * (1 - (x + st.sep / 2) / st.sep); } var v = 0; C.forEach(function (c) { var r = p.distanceTo(c.p) / 100; v += K * c.q * 1e-9 / Math.max(r, 1e-4); }); return v; }
    var mPos = L.mat('#dc2626'), mNeg = L.mat('#2563eb');
    function draw() {
      L.wipe(lines); L.wipe(lab); var C = charges();
      if (st.mode === 'plates') {
        var h = st.sep / 2; L.box(0.2, 6, 6, L.mat('#dc2626', { opacity: 0.8 }), V(-h - 0.1, 0, 0), lines); L.box(0.2, 6, 6, L.mat('#2563eb', { opacity: 0.8 }), V(h + 0.1, 0, 0), lines);
        L.label('+ plate (' + st.pv + ' V)', '#b91c1c', 0.42, V(-h - 0.3, 3.6, 0), lab); L.label('− plate (0 V)', '#1d4ed8', 0.42, V(h + 0.3, 3.6, 0), lab);
        for (var y = -2.4; y <= 2.41; y += 1.2) for (var z = -2.4; z <= 2.41; z += 1.2) { L.line([V(-h, y, z), V(h, y, z)], 0xf59e0b, lines); var a = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.25, 8), L.mat('#f59e0b')); a.position.set(0, y, z); a.rotation.z = -Math.PI / 2; lines.add(a); }
        L.label('uniform field: parallel, equally spaced lines', '#b45309', 0.38, V(0, -3.6, 0), lab);
      } else {
        C.forEach(function (c) { L.sphere(0.25 + 0.04 * Math.abs(c.q), c.q > 0 ? mPos : mNeg, c.p, lines); L.label((c.q > 0 ? '+' : '−') + Math.abs(c.q) + ' nC', c.q > 0 ? '#b91c1c' : '#1d4ed8', 0.42, c.p.clone().add(V(0, 0.9, 0)), lab); });
        // field lines: start round each positive charge (or each negative charge when there is no positive one) and follow E
        var src = C.filter(function (c) { return c.q > 0; }), back = !src.length; if (back) src = C;
        var dirs = []; for (var i = 0; i < 14; i++) { var th = Math.acos(1 - 2 * (i + 0.5) / 14), ph = i * 2.39996; dirs.push(V(Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), Math.cos(th))); }
        for (var j = 0; j < 8; j++) { var an = j / 8 * Math.PI * 2; dirs.push(V(Math.cos(an), Math.sin(an), 0)); }   // and a ring in the plane of the charges
        src.forEach(function (c) {
          var n = Math.round(dirs.length * Math.min(1, Math.abs(c.q) / 4 + 0.25));
          dirs.slice(0, n).concat(dirs.slice(14)).forEach(function (d) {
            var p = c.p.clone().addScaledVector(d, 0.3), pts = [p.clone()];
            for (var s = 0; s < 500; s++) { var E = field(p, C); if (E.lengthSq() === 0) break; p.addScaledVector(E.normalize(), back ? -0.06 : 0.06); pts.push(p.clone()); if (p.length() > 9 || C.some(function (o) { return o !== c && p.distanceTo(o.p) < 0.25; })) break; }
            L.line(pts, 0xf59e0b, lines);
          });
        });
      }
      lines.traverse(function (o) { if (o.isLine) { o.material.transparent = true; o.material.opacity = 0.8; } });
      measure();
    }
    var set = L.read([['e', 'field strength at the test charge'], ['dir', 'direction of the field'], ['v', 'potential at the test charge'], ['f', 'force on a +1 nC test charge'], ['rule', 'how it is worked out', 1]]);
    function measure() {
      L.wipe(probe); var C = charges(), p = V(st.px, st.py, 0), E = field(p, C), m = E.length(), vv = pot(p, C);
      L.sphere(0.13, L.mat('#16a34a'), p, probe); L.label('test charge', '#15803d', 0.36, p.clone().add(V(0, -0.5, 0)), probe);
      if (m > 0) { var len = Math.min(2.2, 0.4 + Math.log10(1 + m / 1e3) * 0.5), dir = E.clone().normalize(); probe.add(new THREE.ArrowHelper(dir, p, len, 0x15803d, 0.3, 0.18)); }
      var sci = function (x) { if (!x) return '0'; var e = Math.floor(Math.log10(Math.abs(x))); return (x / Math.pow(10, e)).toFixed(2) + ' × 10' + String(e).replace(/[-\d]/g, function (c) { return '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-0123456789'.indexOf(c)]; }); };
      set('e', m ? sci(m) + ' N/C' : st.mode === 'plates' ? '0 N/C (outside the plates; edge effects ignored)' : '0 N/C (the fields cancel here)'); set('v', sci(vv) + ' V');
      set('dir', m ? (Math.abs(E.x) > Math.abs(E.y) ? (E.x > 0 ? 'mostly to the right' : 'mostly to the left') : (E.y > 0 ? 'mostly upwards' : 'mostly downwards')) + ' (arrow)' : '—');
      set('f', m ? sci(m * 1e-9) + ' N (F = qE)' : '0 N');
      set('rule', st.mode === 'plates' ? 'Between the plates E = V ÷ d = ' + st.pv + ' V ÷ ' + fx(st.sep / 100, 2) + ' m. The field is the same everywhere between the plates.' : 'E = kQ ÷ r² from each charge, added as vectors; V = kQ ÷ r, added as numbers. k = 8.99 × 10⁹ N m² C⁻².');
      L.efNow = { m: m, v: vv };
    }
    L.p('Field lines show the direction of the force on a small positive test charge. Where the lines are closer together the field is stronger. 1 grid square = 1 cm.');
    L.add(new THREE.GridHelper(16, 16, 0x94a3b8, 0xdbe3ee), g).rotation.x = Math.PI / 2;
    L.pick('Arrangement', Object.keys(MODES).map(function (k) { return [k, MODES[k]]; }), function (v) { st.mode = v; qS.rename(v === 'plates' ? 'Potential difference across the plates' : 'Charge'); draw(); }).value = 'dipole';
    var qS = L.slider('Charge', -8, 8, 4, 1, function (v) { return st.mode === 'plates' ? st.pv + ' V' : (v > 0 ? '+' : '') + v + ' nC'; }, function (v) { if (st.mode === 'plates') { st.pv = Math.max(100, Math.abs(v) * 250); } else st.q1 = v || 1; draw(); });
    L.slider('Separation', 2, 8, 4, 0.5, function (v) { return v + ' cm'; }, function (v) { st.sep = v; draw(); });
    L.slider('Test charge: across (x)', -7, 7, 0, 0.25, function (v) { return v + ' cm'; }, function (v) { st.px = v; measure(); });
    L.slider('Test charge: up (y)', -5, 5, 1.5, 0.25, function (v) { return v + ' cm'; }, function (v) { st.py = v; measure(); });
    L.recorder(['Arrangement', 'x / cm', 'y / cm', 'E / N C⁻¹', 'V / V'], function () { return [MODES[st.mode], st.px, st.py, L.efNow.m.toPrecision(3), L.efNow.v.toPrecision(3)]; });
    L.note('Charges are in a vacuum. Field lines are drawn from a few starting points, so their number shows the pattern, not an exact value. For the plates, the field outside and near the edges is ignored.');
    draw(); L.view([4, 5, 14], [0, 0, 0], 5, 40);
  } });

/* ---------- the page: one lab (its heading, level chips and description are in the page itself) ---------- */
function questionsFor(host, key) {
  var V = '?v=' + (window.BV_VER || '5'), need = [['LAB3DQ', '/assets/labs/lab3d-q.js'], ['BVQT', '/assets/qtypes.js'], ['BVSIMQ', '/assets/simq.js']];
  (function next(i) {
    if (i === need.length) { var qs = window.LAB3DQ && window.LAB3DQ[key]; if (qs && qs.length && window.BVSIMQ) BVSIMQ.mount(host, { sim: '3d-' + key, title: (BY[key] || {}).title, questions: qs }); return; }
    if (window[need[i][0]]) return next(i + 1);
    var x = document.createElement('script'); x.src = need[i][1] + V; x.onload = function () { next(i + 1); }; x.onerror = function () {}; document.head.appendChild(x);
  })(0);
}
function mount(root, key) {
  if (!window.THREE || !THREE.OrbitControls) { var tries = (mount.t = (mount.t || 0) + 1); if (tries < 100) return void setTimeout(function () { mount(root, key); }, 100); root.innerHTML = '<p>The 3D lab could not load. Check your connection and reload the page.</p>'; return; }
  var lab = BY[key]; if (!lab) { root.innerHTML = '<p>This 3D lab was not found. <a href="/simulations/3d/">See all 3D labs</a></p>'; return; }
  var st = el('style'); st.textContent = CSS; document.head.appendChild(st); root.innerHTML = '';
  var main = el('div', 'l3-main'), stage = el('div', 'l3-stage'), side = el('div', 'l3-side'), cur = null, last = 0;
  stage.appendChild(el('span', 'l3-hint', 'Drag to turn · scroll or pinch to zoom')); main.appendChild(stage); main.appendChild(side); root.appendChild(main);
  /* Questions on this lab (16 Dec 2026): site_assets/simq.js draws them from labs/lab3d-q.js; a lab with no questions there shows nothing */
  var qh = el('div', 'l3-q'); root.appendChild(qh); questionsFor(qh, key);
  var low = lowPower(), bs = el('button', 'l3-bs'); bs.type = 'button'; bs.setAttribute('aria-pressed', String(low));
  bs.textContent = low ? '🔋 Battery saver: on' : '🔋 Battery saver: off'; bs.title = 'Smoother on slow phones and uses less battery. Changing it reloads the lab.';
  bs.onclick = function () { try { localStorage.setItem('bv-3d-low', low ? '0' : '1'); } catch (e) {} location.reload(); };
  stage.appendChild(bs);
  try { cur = new Ctx(stage, side, low); cur.key = key; cur.title = lab.title; cur.r.domElement.setAttribute('aria-label', lab.title + ': 3D model. ' + lab.blurb); lab.build(cur); }
  catch (e) { side.innerHTML = '<p>This lab could not start on this device (3D graphics are not available). Try another browser or device.</p>'; if (window.console) console.error(e); return; }
  cur.size(); last = performance.now(); window.addEventListener('resize', function () { cur.size(); });
  // draw only while the 3D view is on screen; with the battery saver on, about 30 frames a second
  var seen = true, gap = low ? 1000 / 31 : 0;
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { seen = es[0].isIntersecting; }).observe(stage);
  (function loop(now) {
    requestAnimationFrame(loop);
    if (!seen || now - last < gap) return;
    var dt = Math.min(0.1, (now - last) / 1000 || 0); last = now; if (cur.frame) cur.frame(dt, now / 1000); cur.ctl.update(); cur.r.render(cur.scene, cur.cam);
  })(last);
  mount.cur = function () { return cur; };
}
window.Lab3D = { mount: mount, labs: REG };
})();
