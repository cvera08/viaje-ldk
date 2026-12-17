/* Viaje LDK - voice and music, with no audio files.
   Voice: the phone's own voices, English and Spanish. Music: WebAudio.
   The iOS wake-up logic comes from lumi-ldk. */
(function (V) {
  'use strict';
  var synth = window.speechSynthesis || null;
  var voices = { en: null, es: null };
  var run = 0;            // anything started by an older run is ignored
  var timers = [];
  var keep = [];          // iOS forgets utterances nobody holds on to
  var ctx = null, bus = null, wasAway = false, unlocked = false;

  /* Plays even with the side switch on silent, where iOS allows it. */
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* older iOS */ }

  function best(all, langs, names) {
    var i, hit;
    all = all.filter(function (v) { return v.localService !== false; });
    for (i = 0; i < names.length; i++) {
      hit = all.filter(function (v) { return v.name.indexOf(names[i]) === 0 && langs.indexOf(v.lang.replace('_', '-').slice(0, 2)) >= 0; })[0];
      if (hit) return hit;
    }
    return all.filter(function (v) { return langs.indexOf(v.lang.slice(0, 2)) >= 0; })[0] || null;
  }
  function pickVoices() {
    var all = synth.getVoices() || [];
    voices.en = best(all, ['en'], ['Samantha', 'Ava', 'Allison']);
    voices.es = best(all, ['es'], ['Paulina', 'Diego', 'Isabela', 'Mónica', 'Monica']);
  }
  if (synth) {
    pickVoices();
    if (synth.addEventListener) synth.addEventListener('voiceschanged', pickVoices);
    else synth.onvoiceschanged = pickVoices;
  }

  function context() {
    if (ctx && ctx.state !== 'closed') return ctx;
    var C = window.AudioContext || window.webkitAudioContext;
    try { ctx = C ? new C() : null; } catch (e) { ctx = null; }
    return ctx;
  }
  function wake() {
    var ac = context();
    if (!ac || ac.state === 'running') return Promise.resolve();
    try { return Promise.resolve(ac.resume()).catch(function () {}); } catch (e) { return Promise.resolve(); }
  }

  function stop() {
    run++;
    timers.forEach(clearTimeout);
    timers = [];
    keep = [];
    if (synth && (synth.speaking || synth.pending)) synth.cancel();
    if (bus) { try { bus.disconnect(); } catch (e) { /* already gone */ } bus = null; }
  }

  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') { wasAway = true; stop(); }
  });

  function later(fn, ms) {
    var mine = run;
    timers.push(setTimeout(function () { if (mine === run) fn(); }, ms));
  }

  function schedule(notes, gain) {
    var ac = ctx;
    if (!ac) return;
    if (!bus) {
      bus = ac.createGain();
      bus.connect(ac.destination);
    }
    notes.forEach(function (n) {
      var t = ac.currentTime + 0.05 + n.start;
      var len = Math.max(0.12, n.dur * 0.92);
      [[1, 'triangle', gain], [2, 'sine', gain * 0.3]].forEach(function (p) {
        var osc = ac.createOscillator(), amp = ac.createGain();
        osc.type = p[1];
        osc.frequency.value = n.freq * p[0];
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(p[2], t + 0.02);
        amp.gain.exponentialRampToValueAtTime(p[2] * 0.45, t + len * 0.6);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + len);
        osc.connect(amp); amp.connect(bus);
        osc.start(t); osc.stop(t + len + 0.03);
      });
    });
  }

  V.audio = {
    speechOK: !!synth,
    stop: stop,
    later: later,

    /** Every tap goes through here: iOS only lets sound start from a real tap. */
    unlock: function () {
      if (wasAway) {
        wasAway = false;
        if (ctx) { try { Promise.resolve(ctx.close()).catch(function () {}); } catch (e) { /* closed */ } }
        ctx = null; bus = null;
      }
      wake();
      if (!unlocked && synth) {
        unlocked = true;
        var u = new SpeechSynthesisUtterance('');
        u.volume = 0;
        synth.speak(u);
      }
    },

    /** say(['en', 'Hello'], ['es', 'Hola']) */
    say: function () {
      if (!synth) return;
      Array.prototype.slice.call(arguments).forEach(function (part) {
        var u = new SpeechSynthesisUtterance(part[1]);
        var v = voices[part[0]];
        u.lang = v ? v.lang : (part[0] === 'es' ? 'es-MX' : 'en-US');
        if (v) u.voice = v;
        u.rate = part[0] === 'es' ? 0.95 : 0.8;
        u.pitch = 1.1;
        keep.push(u);
        synth.speak(u);
      });
    },

    /** Plays notes; calls done when they finish. */
    tune: function (notes, done) {
      var mine = run;
      var last = notes[notes.length - 1];
      wake().then(function () {
        if (mine !== run) return;
        if (ctx && ctx.state === 'running') schedule(notes, 0.5);
        if (done) later(done, (last.start + last.dur) * 1000 + 350);
      });
    },

    chime: function () {
      V.audio.tune([523, 659, 784].map(function (f, i) { return { freq: f, start: i * 0.12, dur: i === 2 ? 0.4 : 0.14 }; }));
    }
  };
})(window.VIAJE = window.VIAJE || {});
