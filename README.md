# Viaje LDK 🚗🐥

Five little games for a long car trip, for a six-year-old who gets car sick:
**Coco**, a yellow bird, talks; she looks out of the window and answers out
loud. Works with **no internet at all**.

**Play it here: https://cvera08.github.io/viaje-ldk/**

| Game | What happens |
| --- | --- |
| 🚗 I can see… | look for things outside: "Find a red car!" |
| 🕵️ Who am I? | riddles, one clue at a time, with a few number ones |
| 🙃 Coco says | Simon says, sitting down with the seat belt on |
| 🎵 Radio Coco | guess the song (in Spanish), then sing it |
| 🧳 My suitcase | a memory list that grows |

- **Ears first.** One big button; nothing on the screen moves by itself.
- **Never stuck.** Nothing checks her answer. "I got it" and "Almost" both move
  on, and one finished round opens the next game.
- **Night mode** darkens the screen and only asks for things seen in the dark.
- **On the device only.** Progress is in `localStorage` (`ldk.viaje.`). No
  account, no server, no tracking.
- **Songs.** Melodies that play are traditional or public domain. Songs with a
  known author are only described, never copied.

## Offline

`sw.js` saves a complete build or nothing. On iPhone the home-screen app has its
own storage, so open it **from its icon**, with Wi-Fi, until the home screen
says *✈️ Listo para usar sin internet*. With internet it looks for a newer build
each time it opens; progress is never touched.

## Work on it

Vanilla JS, no build step. Content is in `js/content.js` and `js/songs.js`.

```bash
node tests/check.js
python3 -m http.server 8000
```

To release: raise `BUILD` in `js/content.js` and every `?v=` in `index.html` to
the same number, run the tests, push.

MIT. Made with 💜 by LDK.
