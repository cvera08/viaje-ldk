/* Viaje LDK - the songs, as notes. All melodies are traditional or in the
   public domain, and the phone plays them itself: no audio files.
   "C5" is one beat, "C5*2" two beats, "Bb5" a flat. "|" ends the first part:
   she hears that first, and Help plays the whole thing.

   Songs without notes have a known author, so their music and words are not
   copied here: Coco describes the song, she guesses it, and she sings it. */
(function (V) {
  'use strict';
  V.SONGS = [
    { id: 'twinkle', icon: '⭐', en: 'Twinkle, Twinkle, Little Star', es: 'Estrellita, ¿dónde estás?', clue: 'Brilla en el cielo, de noche.', bpm: 120,
      notes: 'C5 C5 G5 G5 A5 A5 G5*2 | F5 F5 E5 E5 D5 D5 C5*2' },
    { id: 'martinillo', icon: '🔔', en: 'Are You Sleeping?', es: 'Martinillo', clue: 'Alguien se quedó dormido y suenan las campanas.', bpm: 140,
      notes: 'C5 D5 E5 C5 C5 D5 E5 C5 | E5 F5 G5*2 E5 F5 G5*2 G5*.5 A5*.5 G5*.5 F5*.5 E5 C5 G5*.5 A5*.5 G5*.5 F5*.5 E5 C5 C5 G4 C5*2 C5 G4 C5*2' },
    { id: 'birthday', icon: '🎂', en: 'Happy Birthday', es: 'El Payaso Plin Plin, ¡o el Feliz Cumpleaños! Tienen la misma música', clue: 'Puede ser de un payaso, ¡o de una torta con velitas!', bpm: 120,
      notes: 'G4*.75 G4*.25 A4 G4 C5 B4*2 | G4*.75 G4*.25 A4 G4 D5 C5*2 G4*.75 G4*.25 G5 E5 C5 B4 A4*2 F5*.75 F5*.25 E5 C5 D5 C5*2' },
    { id: 'jingle', icon: '🛷', en: 'Jingle Bells', es: 'Navidad, Navidad', clue: 'Es de Navidad y suenan cascabeles.', bpm: 170,
      notes: 'E5 E5 E5*2 E5 E5 E5*2 E5 G5 C5*1.5 D5*.5 E5*4 | F5 F5 F5*1.5 F5*.5 F5 E5 E5 E5*.5 E5*.5 E5 D5 D5 E5 D5*2 G5*2' },
    { id: 'macdonald', icon: '🚜', en: 'Old MacDonald Had a Farm', es: 'El viejo MacDonald tenía una granja', clue: 'Hay muchos animales. ¡Ía, ía, oh!', bpm: 150,
      notes: 'C5 C5 C5 G4 A4 A4 G4*2 | E5 E5 D5 D5 C5*3 G4 C5 C5 C5 G4 A4 A4 G4*2 E5 E5 D5 D5 C5*3' },
    { id: 'spider', icon: '🕷️', en: 'The Itsy Bitsy Spider', es: 'La araña pequeñita', clue: 'Tiene ocho patas. Sube, sube, ¡y viene la lluvia!', bpm: 280,
      notes: 'G4 C5*2 C5 C5*2 D5 E5*3 E5*2 E5 D5*2 C5 D5*2 E5 C5*5 | E5*3 E5*2 F5 G5*5 G5 F5*2 E5 F5*2 G5 E5*6' },
    { id: 'cucaracha', icon: '🪳', en: 'La Cucaracha', es: 'La cucaracha', clue: 'Es un bichito que ya no puede caminar.', bpm: 130,
      notes: 'C5*.5 C5*.5 C5*.5 F5*1.5 A5 C5*.5 C5*.5 C5*.5 F5*1.5 A5*1.5 | F5 F5*.5 E5*.5 E5*.5 D5*.5 D5*.5 C5*2 C5*.5 C5*.5 C5*.5 E5*1.5 G5 C5*.5 C5*.5 C5*.5 E5*1.5 G5*1.5 C6 D6*.5 C6*.5 Bb5*.5 A5*.5 G5*.5 F5*2' },
    { id: 'silent', icon: '🌙', en: 'Silent Night', es: 'Noche de paz', clue: 'Es de Navidad, y es muy tranquila.', bpm: 110,
      notes: 'G5*1.5 A5*.5 G5 E5*3 G5*1.5 A5*.5 G5 E5*3 | D6*2 D6 B5*3 C6*2 C6 G5*3' },
    { id: 'wish', icon: '🎄', en: 'We Wish You a Merry Christmas', es: 'Te deseamos feliz Navidad', clue: 'Es un saludo para diciembre, y también para el año nuevo.', bpm: 150,
      notes: 'G4 C5 C5*.5 D5*.5 C5*.5 B4*.5 A4 A4 A4 D5 D5*.5 E5*.5 D5*.5 C5*.5 B4 G4 | G4 E5 E5*.5 F5*.5 E5*.5 D5*.5 C5 A4 G4*.5 G4*.5 A4 D5 B4 C5*2' },
    { id: 'wheels', icon: '🚌', en: 'The Wheels on the Bus', es: 'Las ruedas del autobús', clue: '¡Giran y giran por toda la ciudad!', bpm: 150,
      notes: 'C5 F5 F5*.5 F5*.5 F5 A5 C6 A5 F5*2 | G5 E5 C5*2 C6 A5 F5*2 C5 F5 F5*.5 F5*.5 F5 A5 C6 A5 F5*2 G5*2 C5*1.5 C5*.5 F5*3' },
    { id: 'lola', icon: '🐄', es: 'La Vaca Lola', ask: 'Es una canción de una vaca con nombre de nena.', clue: 'Su nombre empieza con Lo.' },
    { id: 'pollitos', icon: '🐥', es: 'Los pollitos dicen', ask: 'Es de unos bebés amarillos que tienen hambre y frío.', clue: 'Su mamá es la gallina.' },
    { id: 'arroz', icon: '🍚', es: 'Arroz con leche', ask: 'Tiene el nombre de un postre blanco.', clue: 'Se come con cuchara y lleva canela.' },
    { id: 'pepe', icon: '🐸', es: 'El Sapo Pepe', ask: 'Es de un animal verde que salta y salta.', clue: 'Se llama igual que muchos José.' },
    { id: 'turuleca', icon: '🐔', es: 'La Gallina Turuleca', ask: 'Es de un ave un poco loca que pone muchos huevos.', clue: 'Es una gallina muy flaca.' },
    { id: 'elefantes', icon: '🐘', es: 'Un elefante se balanceaba', ask: 'Son animales muy grandes en un lugar muy finito.', clue: 'Primero hay uno, después dos, después tres, ¡sobre una telaraña!' },
    { id: 'manuelita', icon: '🐢', es: 'Manuelita la tortuga', ask: 'Es de un animal muy lento que se va de viaje.', clue: 'Vivía en Pehuajó y se fue a París.' },
    { id: 'pinpon', icon: '🧸', es: 'Pin Pon', ask: 'Es de un muñeco muy prolijo.', clue: 'Se lava la cara y se peina. Su nombre suena como un juego con paletas.' },
    { id: 'barquito', icon: '⛵', es: 'Había una vez un barquito', ask: 'Es de algo chiquitito que no podía navegar.', clue: 'Va por el agua.' },
    { id: 'boton', icon: '🔘', es: 'Debajo de un botón', ask: 'Es de un ratón que estaba escondido.', clue: 'Estaba abajo de algo que tiene tu camisa.' },
    { id: 'shark', icon: '🦈', es: 'Baby Shark', ask: 'Es de una familia que vive en el mar.', clue: 'Tienen muchos dientes: el bebé, la mamá, el papá, la abuela y el abuelo.' },
    { id: 'farolera', icon: '🏮', es: 'La farolera', ask: 'Es de una nena que se tropezó en la calle.', clue: 'Su trabajo era prender las luces.' },
    { id: 'lobo', icon: '🐺', es: 'Juguemos en el bosque', ask: 'Es de un juego con un animal que se está vistiendo.', clue: 'Hay que preguntarle si está, ¡y después correr!' },
    { id: 'reno', icon: '🦌', es: 'Rodolfo el reno', ask: 'Es de Navidad, y de un animal con algo rojo en la cara.', clue: 'Ayuda a Papá Noel a ver en la noche.' }
  ];

  var SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

  /** 'C5*2 | ...' -> [{ freq, start, dur }] in seconds. */
  V.parseTune = function (song, whole) {
    var text = whole ? song.notes.replace('|', ' ') : song.notes.split('|')[0];
    var beat = 60 / song.bpm, at = 0;
    return text.trim().split(/\s+/).map(function (tok) {
      var m = tok.match(/^([A-G])(b?)(\d)(?:\*(\d*\.?\d+))?$/);
      if (!m) throw new Error('Bad note "' + tok + '" in ' + song.id);
      var midi = 12 * (Number(m[3]) + 1) + SEMI[m[1]] - (m[2] ? 1 : 0);
      var dur = Number(m[4] || 1) * beat;
      var note = { freq: 440 * Math.pow(2, (midi - 69) / 12), start: at, dur: dur };
      at += dur;
      return note;
    });
  };
})(window.VIAJE = window.VIAJE || {});
