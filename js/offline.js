/* Viaje LDK - keeps a full copy on the phone (see sw.js). */
(function (V) {
  'use strict';
  var sw = 'serviceWorker' in navigator && 'caches' in window ? navigator.serviceWorker : null;

  /** True only when every file this page uses is really saved. */
  function ready(build) {
    if (!sw) return Promise.resolve(false);
    var files = ['index.html'].concat(Array.prototype.map.call(
      document.querySelectorAll('script[src], link[href]'), function (el) { return el.getAttribute('src') || el.getAttribute('href'); }));
    return caches.open('viaje-ldk-' + build).then(function (cache) {
      return Promise.all(files.map(function (f) { return cache.match(f); }));
    }).then(function (hits) { return !!sw.controller && hits.every(Boolean); }).catch(function () { return false; });
  }

  function wait(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }

  function install(build) {
    return sw.register('sw.js?v=' + build, { updateViaCache: 'none' }).then(function (reg) {
      var worker = reg.installing || reg.waiting;
      if (!worker) return true;
      return new Promise(function (ok) {
        function look() { if (worker.state === 'activated') ok(true); if (worker.state === 'redundant') ok(false); }
        worker.addEventListener('statechange', look);
        look();
      });
    }).catch(function () { return false; });
  }

  /** Save this build; ask the worker to repair the copy if the phone erased it. */
  function save() {
    if (!sw) return Promise.resolve(false);
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});
    return ready(V.BUILD).then(function (yes) {
      if (yes) return true;
      return install(V.BUILD).then(function () { return wait(300); }).then(function () { return ready(V.BUILD); }).then(function (ok) {
        if (ok || !sw.controller) return ok;
        return new Promise(function (done) {
          var ch = new MessageChannel();
          ch.port1.onmessage = function () { done(ready(V.BUILD)); };
          sw.controller.postMessage('save', [ch.port2]);
          setTimeout(function () { done(ready(V.BUILD)); }, 15000);
        });
      });
    });
  }

  /** Resolves to a newer build number once it is fully saved, or 0. Fails with no internet. */
  function update() {
    return fetch('index.html?check=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.text() : ''; })
      .then(function (html) {
        var m = html.match(/content\.js\?v=(\d+)/), build = m ? Number(m[1]) : 0;
        if (!sw || build <= V.BUILD) return 0;
        return install(build).then(function (ok) { return ok ? build : 0; });
      });
  }

  V.offline = { save: save, update: update };
})(window.VIAJE = window.VIAJE || {});
