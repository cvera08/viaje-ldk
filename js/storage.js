/* Viaje LDK - localStorage under its own prefix (the LDK games share a domain).
   Nothing leaves the device. */
(function (V) {
  'use strict';
  var PREFIX = 'ldk.viaje.';
  var memory = {};
  V.load = function (key, fallback) {
    try {
      var raw = window.localStorage.getItem(PREFIX + key);
      var value = raw === null ? null : JSON.parse(raw);
      /* A damaged value must never keep the game from opening. */
      if (value !== null && typeof value === typeof fallback && Array.isArray(value) === Array.isArray(fallback)) return value;
    } catch (e) { /* private mode or damaged value */ }
    return memory[key] === undefined ? fallback : memory[key];
  };
  V.save = function (key, value) {
    memory[key] = value;
    try { window.localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch (e) { /* keep playing */ }
  };
})(window.VIAJE = window.VIAJE || {});
