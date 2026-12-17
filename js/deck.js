/* Viaje LDK - picks the next card. No DOM, so the tests can play it. */
(function (V) {
  'use strict';
  V.cardsFor = function (game, night) {
    if (game === 'song') return V.SONGS;
    if (game === 'riddle') return V.RIDDLES;
    if (game === 'says') return V.SAYS;
    if (game === 'bag') return V.THINGS;
    return V.SEEK.filter(function (c) { return night ? c.night : V.NIGHT_ONLY.indexOf(c.id) < 0; });
  };

  /**
   * A card she has not had yet; when all were used, start over (but never
   * with one from `avoid`, the cards of this round).
   */
  V.nextCard = function (cards, used, avoid, random) {
    function without(list) { return cards.filter(function (c) { return list.indexOf(c.id) < 0; }); }
    var pool = without(used.concat(avoid)), restarted = false;
    if (!pool.length) { pool = without(avoid); restarted = true; }
    if (!pool.length) pool = cards;
    return { card: pool[Math.floor((random || Math.random)() * pool.length)], restarted: restarted };
  };

  /** Open when it is the first, or the one before it was finished once. */
  V.isOpen = function (game, rounds, all) {
    var i = V.ORDER.indexOf(game);
    return !!all || i === 0 || (rounds[V.ORDER[i - 1]] || 0) > 0;
  };
})(window.VIAJE = window.VIAJE || {});
