/* Viaje LDK - the only file that touches the page.
   Every game is the same loop: Coco speaks, she answers out loud, one big
   button. Nothing checks her answer, and no button can leave her stuck. */
(function (V) {
  'use strict';
  var A = V.audio;
  var $ = function (id) { return document.getElementById(id); };
  var S = { screen: 'home', game: null, n: 0, card: null, help: 0, seen: [], list: [], trick: false, busy: false, newer: 0 };
  var rounds = V.load('rounds', {});
  var openAll = V.load('openAll', false);
  var night = V.load('night', false);

  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }
  function total() { return V.ORDER.reduce(function (sum, g) { return sum + (rounds[g] || 0); }, 0); }

  /* ---------------- screens ---------------- */

  function show(name) {
    S.screen = name;
    ['home', 'play', 'done'].forEach(function (s) { $('screen-' + s).classList.toggle('hidden', s !== name); });
    $('btnBack').classList.toggle('hidden', name === 'home');
    $('brand').textContent = name === 'home' ? '🚗 Viaje LDK' : V.GAMES[S.game].icon + ' ' + V.GAMES[S.game].name;
    document.body.dataset.game = name === 'home' ? '' : S.game;
    window.scrollTo(0, 0);
  }

  function home() {
    A.stop();
    if (S.newer) { window.location.reload(); return; }
    $('games').innerHTML = '';
    V.ORDER.forEach(function (id, i) {
      var g = V.GAMES[id], open = V.isOpen(id, rounds, openAll), times = rounds[id] || 0;
      var b = document.createElement('button');
      b.className = 'game-card g-' + id + (open ? '' : ' locked');
      b.innerHTML = '<span class="gc-icon">' + (open ? g.icon : '🔒') + '</span><span class="gc-text"><b>' + (i + 1) + '. ' + g.name +
        '</b><small>' + (open ? g.sub : 'Finish number ' + i + ' first') + '</small></span><span class="gc-done">' + (times ? '⭐ ' + times : '') + '</span>';
      b.addEventListener('click', function () {
        if (open) { start(id); return; }
        A.stop();
        A.say(['en', 'Finish number ' + i + ' first!']);
      });
      $('games').appendChild(b);
    });
    var t = total();
    $('souvenirs').textContent = t ? '🧳 ' + V.SOUVENIRS.slice(0, t).join(' ') : '';
    show('home');
  }

  /* ---------------- a round ---------------- */

  function start(game) {
    S.game = game; S.n = 0; S.seen = []; S.list = [];
    show('play');
    if (game === 'bag') S.list.push(draw());
    next();
  }

  function draw() {
    var key = 'used.' + S.game, used = V.load(key, []);
    var got = V.nextCard(V.cardsFor(S.game, night), used, S.seen);
    S.seen.push(got.card.id);
    V.save(key, (got.restarted ? [] : used).concat(got.card.id));
    return got.card;
  }

  function next() {
    S.card = draw(); S.help = 0; S.busy = false;
    if (S.game === 'bag') S.list.push(S.card);
    S.trick = S.game === 'says' && Math.random() < 0.35;
    dots();
    ask();
  }

  function dots() {
    var html = '';
    for (var i = 0; i < V.ROUND; i++) html += '<i class="' + (i < S.n ? 'on' : '') + '"></i>';
    $('dots').innerHTML = html;
  }

  function stage(icon, text, es) {
    $('stageIcon').textContent = icon; $('stageText').textContent = text; $('stageEs').textContent = es || '';
    $('stageIcon').classList.toggle('many', S.game === 'bag' && icon.length > 4);
  }

  /* New buttons land where the old ones were: ignore the second half of a
     double tap, or it would skip the answer. */
  var settling = null;
  function settle() {
    clearTimeout(settling);
    settling = setTimeout(function () { settling = null; }, 450);
  }

  function buttons(list) {
    settle();
    $('buttons').innerHTML = '';
    list.forEach(function (b) {
      var el = document.createElement('button');
      el.className = b[0]; el.textContent = b[1];
      el.addEventListener('click', function () { if (!S.busy && !settling) b[2](); });
      $('buttons').appendChild(el);
    });
  }

  function names(lang) {
    var all = S.list.map(function (c) { return c[lang]; }), last = all.pop();
    return all.join(', ') + (lang === 'es' ? ' y ' : ' and ') + last;
  }
  function pictures() { return S.list.map(function (c) { return c.icon; }).join(''); }

  /** Coco's question. Also what 🔊 repeats. */
  function ask() {
    var c = S.card;
    A.stop();
    var main, again = ['btn-side', '🔊 Again', ask], help = ['btn-side', '💡 Help', giveHelp];
    if (S.game === 'seek') {
      stage(c.icon, c.en, S.help ? c.es : '');
      A.say(['en', c.en]);
      main = [['btn-main', '👀 I see it!', function () { judge(true); }], again, help,
        ['btn-side wide', '⏭️ Another one', function () { next(); }]];
    } else if (S.game === 'riddle') {
      stage('❓', c.clues[0], '');
      A.say(['en', 'Who am I? ' + c.clues[0]]);
      S.help = 0;
      main = [['btn-main', '🎁 Show me!', reveal], again, help];
    } else if (S.game === 'song') {
      S.help = 0;
      if (c.notes) {
        stage('🎵', '¿Qué canción es?', '');
        A.tune(V.parseTune(c), function () { A.say(['es', '¿Qué canción es?']); });
      } else {
        stage('🎤', c.ask, '');
        A.say(['es', c.ask + ' ¿Qué canción es?']);
      }
      main = [['btn-main', '🎁 ¿Cuál era?', reveal], again, help];
    } else if (S.game === 'says') {
      stage(S.trick ? '🤔' : c.icon, (S.trick ? '' : 'Coco says: ') + c.en, S.help ? c.es : '');
      A.say(['en', (S.trick ? '' : 'Coco says: ') + c.en]);
      main = [['btn-main', '👍 I did it!', function () { if (S.trick) tricked(); else judge(true); }], again, help,
        ['btn-side wide', '🤫 You didn\'t say “Coco says”!', function () { if (S.trick) judge(true); else didSay(); }]];
    } else {
      var first = S.list.length === 2;
      var line = first ? 'In my suitcase I have ' + names('en') + '.' : 'And now… ' + c.en + '!';
      stage('🧳', line, '');
      A.say(['en', line], ['en', first ? 'Now you say it!' : 'Say them all!']);
      main = [['btn-main', '🧳 Open the suitcase!', reveal], again, help];
    }
    buttons(main);
  }

  function giveHelp() {
    var c = S.card;
    A.stop();
    S.help++;
    if (S.game === 'seek' || S.game === 'says') {
      $('stageEs').textContent = c.es;
      A.say(['es', (S.game === 'says' && !S.trick ? 'Coco dice: ' : '') + c.es]);
    } else if (S.game === 'riddle') {
      /* One tap: this clue in Spanish. Next tap: a new clue. */
      var i = Math.min(Math.floor(S.help / 2), 2), spanish = S.help % 2 === 1 || S.help > 5;
      $('stageText').textContent = c.clues[i];
      $('stageEs').textContent = spanish ? c.cluesEs[i] : '';
      if (S.help > 5) A.say(['es', c.cluesEs.join(' ')]);
      else A.say(spanish ? ['es', c.cluesEs[i]] : ['en', c.clues[i]]);
    } else if (S.game === 'song') {
      $('stageEs').textContent = c.clue;
      if (c.notes && S.help % 2 === 0) A.tune(V.parseTune(c, true));
      else A.say(['es', c.clue]);
    } else {
      stage(pictures(), 'Look! Now say them all.', '');
      A.say(['es', names('es')]);
    }
  }

  function reveal() {
    var c = S.card;
    A.stop();
    if (S.game === 'bag') {
      stage(pictures(), S.list.length + ' things!', '');
      A.say(['en', names('en') + '!']);
    } else if (S.game === 'song') {
      stage(c.icon, c.es, '¡Ahora cantala!');
      A.say(['es', '¡' + c.es + '! ¡Ahora cantala!']);
    } else {
      stage(c.icon, c.en, c.es);
      A.say(['en', c.en], ['es', c.es]);
    }
    buttons([['btn-main', '😀 I got it!', function () { judge(true); }], ['btn-side wide', '🤏 Almost!', function () { judge(false); }],
      ['btn-side wide', '🔊 Again', reveal]]);
  }

  function tricked() {
    A.stop();
    stage('🙈', 'Ha ha! I didn\'t say “Coco says”!', '¡No dije “Coco dice”!');
    A.say(['en', 'Ha ha! I didn\'t say: Coco says!']);
    buttons([['btn-main', '😂 Next one!', function () { judge(false); }]]);
  }

  function didSay() {
    A.stop();
    stage(S.card.icon, 'I did! Coco says: ' + S.card.en, S.card.es);
    A.say(['en', 'I did! Coco says: ' + S.card.en]);
    buttons([['btn-main', '👍 I did it!', function () { judge(true); }], ['btn-side wide', '🔊 Again', didSay]]);
  }

  /** Both answers move on. */
  function judge(ok) {
    if (S.busy) return;
    S.busy = true;
    A.stop();
    S.n++;
    dots();
    if (ok) A.chime();
    else A.say(['en', 'Good try!']);
    A.later(S.n >= V.ROUND ? finish : next, 1100);
  }

  function finish() {
    var i = V.ORDER.indexOf(S.game), after = V.ORDER[i + 1];
    var fresh = after && !V.isOpen(after, rounds, openAll);
    rounds[S.game] = (rounds[S.game] || 0) + 1;
    V.save('rounds', rounds);
    var gift = V.SOUVENIRS[total() - 1];
    S.busy = false;
    show('done');
    settle();
    $('doneIcon').textContent = gift || '⭐';
    $('doneText').textContent = gift ? 'Well done! This is for your suitcase.' : 'Well done!';
    $('doneNew').textContent = fresh ? '🔓 New game: ' + V.GAMES[after].name : '';
    A.say(['en', 'Well done!' + (gift ? ' This is for your suitcase.' : '')]);
    if (fresh) A.say(['en', 'You have a new game!']);
    A.say(['en', 'Now rest, and look outside.']);
  }

  /* ---------------- settings and start ---------------- */

  function paintNight() {
    document.body.classList.toggle('night', night);
    $('btnNight').textContent = night ? '☀️' : '🌙';
  }

  function saveOffline() {
    V.offline.save().then(function (ok) {
      $('offlineStatus').textContent = ok ? '✈️ Listo para usar sin internet' : '⚠️ Todavía no está guardado: abrilo con Wi-Fi';
      $('offlineStatus').classList.toggle('ok', ok);
      return V.offline.update();
    }).then(function (build) {
      if (!build) return;
      S.newer = build;
      if (S.screen === 'home') window.location.reload();
    }).catch(function () { /* no internet: that is the whole point */ });
  }

  document.addEventListener('click', A.unlock, true);
  $('heroCoco').innerHTML = V.cocoSVG;
  $('heroCoco').addEventListener('click', function () {
    var line = pick(["Hi! I'm Coco!", 'Are we there yet?', 'I like this trip!', 'Look outside! What can you see?']);
    A.stop();
    $('heroBubble').textContent = line;
    A.say(['en', line]);
  });
  $('btnBack').addEventListener('click', home);
  $('btnRest').addEventListener('click', function () { if (!settling) home(); });
  $('btnMore').addEventListener('click', function () { if (!settling) start(S.game); });
  $('btnNight').addEventListener('click', function () { night = !night; V.save('night', night); paintNight(); });
  $('btnVoice').addEventListener('click', function () { A.stop(); A.chime(); A.later(function () { A.say(['en', "Hi! I'm Coco!"], ['es', '¡Hola! ¡Buen viaje!']); }, 900); });
  $('btnUnlock').addEventListener('click', function () { openAll = true; V.save('openAll', true); home(); });
  $('buildNo').textContent = V.BUILD;
  /* Locked or left in the middle of "next": carry on when she comes back. */
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState !== 'visible') return;
    if (S.busy) { S.busy = false; if (S.n >= V.ROUND) finish(); else next(); A.stop(); }
    saveOffline();
  });

  paintNight();
  home();
  saveOffline();
})(window.VIAJE = window.VIAJE || {});
