/* node tests/check.js - content, decks, unlocking, and file wiring. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const box = { window: {} };
vm.createContext(box);
['content', 'songs', 'deck'].forEach(f => vm.runInContext(read(`js/${f}.js`), box));
const V = box.window.VIAJE;
let n = 0;
const ok = (cond, msg) => { assert(cond, msg); n++; };

for (const [name, list] of Object.entries({ RIDDLES: V.RIDDLES, SEEK: V.SEEK, SAYS: V.SAYS, SONGS: V.SONGS, THINGS: V.THINGS })) {
  ok(new Set(list.map(c => c.id)).size === list.length, name + ': repeated id');
  list.forEach(c => ok(c.icon && c.es && (c.en || name === 'SONGS'), `${name} ${c.id}: incomplete`));
}
V.RIDDLES.forEach(r => ok([...r.clues, ...r.cluesEs].length === 6 && [...r.clues, ...r.cluesEs].every(Boolean), r.id + ': needs 3 clues twice'));
V.SONGS.forEach(s => {
  ok(s.clue, s.id + ': no clue');
  if (!s.notes) return ok(s.ask, s.id + ': no question');
  ok(s.notes.split('|').length === 2, s.id + ': needs one |');
  const part = V.parseTune(s), whole = V.parseTune(s, true);
  ok(whole.length > part.length && whole.every(x => x.freq > 150 && x.freq < 1400 && x.dur > 0), s.id + ': odd notes');
  const end = whole[whole.length - 1];
  ok(end.start + end.dur < 25, s.id + ': too long');
});
V.NIGHT_ONLY.forEach(id => ok(V.SEEK.some(c => c.id === id && c.night), id + ': not a night card'));

/* A whole trip: 40 rounds of each game, no repeats in a round, every card seen. */
for (const game of V.ORDER) for (const night of [false, true]) {
  const cards = V.cardsFor(game, night), seen = new Set();
  ok(cards.length > V.ROUND + 1, game + ': too few cards');
  let used = [];
  for (let r = 0; r < 40; r++) {
    const round = [];
    for (let i = 0; i < V.ROUND + 1; i++) {
      const got = V.nextCard(cards, used, round);
      ok(!round.includes(got.card.id), game + ': repeated in a round');
      round.push(got.card.id); seen.add(got.card.id);
      used = (got.restarted ? [] : used).concat(got.card.id);
    }
  }
  ok(seen.size === cards.length, game + ': some cards never come out');
}
ok(V.nextCard(V.SEEK, [], V.SEEK.map(c => c.id)).card, 'skipping every card still gives one');

ok(V.ORDER.map(g => V.isOpen(g, {})).join() === 'true,false,false,false,false', 'only the first is open');
ok(V.ORDER.map(g => V.isOpen(g, { seek: 1, riddle: 2 })).join() === 'true,true,true,false,false', 'one opens the next');
ok(V.ORDER.every(g => V.isOpen(g, {}, true)), 'open all');

const html = read('index.html'), ui = read('js/ui.js');
[...html.matchAll(/(?:src|href)="([^"]+)"/g)].forEach(m => {
  const [file, v] = m[1].split('?v=');
  ok(fs.existsSync(path.join(root, file)), file + ' is missing');
  if (/\.(js|css)$/.test(file)) ok(Number(v) === V.BUILD, file + ': ?v= does not match BUILD');
});
[...ui.matchAll(/\$\('([^']+)'\)/g)].forEach(m => ok(html.includes(`id="${m[1]}"`), m[1] + ': no such id'));
ok(!/ldk\.lumi/.test(read('js/storage.js')) && /'viaje-ldk-'/.test(read('sw.js')), 'own storage and cache names');
ok(!/https?:\/\//.test(html + read('styles.css')), 'nothing may come from another site');
ok(!/Lumi/.test(html + ui + read('js/content.js') + read('js/songs.js')), 'Lumi has her own game: the character here is Coco');
console.log(`OK - ${n} checks`);
