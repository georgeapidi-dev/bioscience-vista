(function () {
  var app = document.getElementById('app'), box = function (h) { if (app) app.innerHTML = '<section class="panel">' + h + '</section>'; };
  function clear() {
    try { Object.keys(localStorage).forEach(function (k) { if (/^sb-.*-auth-token/.test(k) || /^bv-check-(back|role|opening)$/.test(k)) localStorage.removeItem(k); }); } catch (e) {}
    try { ['bv-viewas', 'bv-visitor', 'bv-me-v1', 'bv-topics-v3', 'bv-choice-ok'].forEach(function (k) { sessionStorage.removeItem(k); }); } catch (e) {}
  }
  function done() {
    var S = window.BVS; if (S && S.meReset) S.meReset(); clear();
    box('<h2>✅ You are signed out</h2><p><a class="btn" href="/login/">Sign in again</a> <a class="btn ghost" href="/">Home</a></p>'); setTimeout(function () { location.href = '/'; }, 1500);
  }
  (function boot(n) {
    var S = window.BVS;
    if (!S || !S.db) { if (n < 25) setTimeout(function () { boot(n + 1); }, 200); else done(); return; }
    box('<h2>Signing you out…</h2>'); S.db.auth.signOut().then(done, done);
  })(0);
})();
