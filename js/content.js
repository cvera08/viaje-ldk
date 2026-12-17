/* Viaje LDK - riddles and things to look for. Edit this file to add more.
   English words come from her first-grade bank in english-ldk. */
(function (V) {
  'use strict';
  V.BUILD = 1;
  V.ROUND = 5;

  /* In this order: finishing one round of a game opens the next. */
  V.ORDER = ['seek', 'riddle', 'says', 'song', 'bag'];
  V.GAMES = {
    seek:   { icon: '🚗', name: 'I can see…',  sub: 'Look out the window!' },
    riddle: { icon: '🕵️', name: 'Who am I?',   sub: 'Listen and think!' },
    says:   { icon: '🙃', name: 'Coco says',   sub: 'Listen, then move!' },
    song:   { icon: '🎵', name: 'Radio Coco',  sub: '¿Qué canción es?' },
    bag:    { icon: '🧳', name: 'My suitcase', sub: 'Remember it all!' }
  };

  /* One little thing for the suitcase after every round, always in this order. */
  V.SOUVENIRS = ['🧢', '🕶️', '🧸', '📷', '🍎', '🪁', '🐚', '🌻', '📒', '🎈', '🧦', '🍪',
                 '🌵', '🦋', '🎨', '🍓', '⛺', '🪀', '🌈', '🐢', '🎀', '🧭', '💎', '👑'];

  function r(id, icon, en, es, c1, c2, c3, e1, e2, e3) {
    return { id: id, icon: icon, en: en, es: es, clues: [c1, c2, c3], cluesEs: [e1, e2, e3] };
  }

  V.RIDDLES = [
    r('rabbit', '🐰', 'A rabbit!', '¡Un conejo!', 'I am a pet.', 'I can hop.', 'I have long ears.', 'Soy una mascota.', 'Puedo saltar.', 'Tengo orejas largas.'),
    r('cat', '🐱', 'A cat!', '¡Un gato!', 'I am a pet.', 'I like milk and fish.', 'I say meow!', 'Soy una mascota.', 'Me gustan la leche y el pescado.', '¡Digo miau!'),
    r('dog', '🐶', 'A dog!', '¡Un perro!', 'I am a pet.', 'I can run. I like the ball!', 'I say woof!', 'Soy una mascota.', 'Puedo correr. ¡Me gusta la pelota!', '¡Digo guau!'),
    r('parrot', '🦜', 'A parrot!', '¡Un loro!', 'I am a pet.', 'I am green, red and yellow.', 'I can fly, and I can talk!', 'Soy una mascota.', 'Soy verde, rojo y amarillo.', '¡Puedo volar, y puedo hablar!'),
    r('fish', '🐟', 'A fish!', '¡Un pez!', 'I have no legs.', 'I have two eyes and a mouth.', 'My house is the water.', 'No tengo patas.', 'Tengo dos ojos y una boca.', 'Mi casa es el agua.'),
    r('spider', '🕷️', 'A spider!', '¡Una araña!', 'I am little.', 'I can walk on the wall.', 'I have eight legs!', 'Soy chiquita.', 'Puedo caminar por la pared.', '¡Tengo ocho patas!'),
    r('mouse', '🐭', 'A mouse!', '¡Un ratón!', 'I am little and gray.', 'The cat is not my friend!', 'I like cheese.', 'Soy chiquito y gris.', '¡El gato no es mi amigo!', 'Me gusta el queso.'),
    r('snake', '🐍', 'A snake!', '¡Una serpiente!', 'I am long.', 'I have no arms and no legs.', 'I say sssss!', 'Soy larga.', 'No tengo brazos ni piernas.', '¡Digo sssss!'),
    r('banana', '🍌', 'A banana!', '¡Una banana!', 'I am a fruit.', 'I am long.', 'I am yellow. Monkeys like me!', 'Soy una fruta.', 'Soy larga.', 'Soy amarilla. ¡A los monos les gusto!'),
    r('strawberry', '🍓', 'A strawberry!', '¡Una frutilla!', 'I am a fruit.', 'I am little and red.', 'I am yummy on a pink cake!', 'Soy una fruta.', 'Soy chiquita y roja.', '¡Soy rica en una torta rosada!'),
    r('orange', '🍊', 'An orange!', '¡Una naranja!', 'I am a fruit.', 'You can make juice with me.', 'I am a color too!', 'Soy una fruta.', 'Conmigo podés hacer jugo.', '¡También soy un color!'),
    r('apple', '🍎', 'An apple!', '¡Una manzana!', 'I am a fruit.', 'I can be red or green.', 'Snow White ate me!', 'Soy una fruta.', 'Puedo ser roja o verde.', '¡Blancanieves me comió!'),
    r('cake', '🎂', 'A cake!', '¡Una torta!', 'You can eat me.', 'I am sweet.', 'I am at your birthday party!', 'Me podés comer.', 'Soy dulce.', '¡Estoy en tu cumpleaños!'),
    r('soup', '🍲', 'Soup!', '¡Sopa!', 'You can eat me.', 'I am hot.', 'You need a spoon.', 'Me podés comer.', 'Estoy caliente.', 'Necesitás una cuchara.'),
    r('milk', '🥛', 'Milk!', '¡Leche!', 'You can drink me.', 'I am white.', 'I come from a cow.', 'Me podés tomar.', 'Soy blanca.', 'Vengo de la vaca.'),
    r('water', '💧', 'Water!', '¡Agua!', 'You can drink me.', 'I have no color.', 'Fish live in me.', 'Me podés tomar.', 'No tengo color.', 'Los peces viven en mí.'),
    r('train', '🚂', 'A train!', '¡Un tren!', 'I am very long.', 'Many people can ride in me.', 'I say choo choo!', 'Soy muy largo.', 'Mucha gente puede viajar en mí.', '¡Digo chu chu!'),
    r('plane', '✈️', 'A plane!', '¡Un avión!', 'I am big.', 'I have two wings, but I am not a bird.', 'People fly in me.', 'Soy grande.', 'Tengo dos alas, pero no soy un pájaro.', 'La gente vuela en mí.'),
    r('car', '🚗', 'A car!', '¡Un auto!', 'I have four wheels.', 'I have windows.', 'You are in me now!', 'Tengo cuatro ruedas.', 'Tengo ventanas.', '¡Ahora estás adentro mío!'),
    r('scooter', '🛴', 'A scooter!', '¡Un monopatín!', 'I am a toy.', 'I have two wheels.', 'One foot on me, one foot on the floor.', 'Soy un juguete.', 'Tengo dos ruedas.', 'Un pie arriba mío y otro en el piso.'),
    r('pencil', '✏️', 'A pencil!', '¡Un lápiz!', 'I am in your pencil case.', 'You can write with me.', 'The sharpener is my friend.', 'Estoy en tu cartuchera.', 'Podés escribir conmigo.', 'El sacapuntas es mi amigo.'),
    r('book', '📖', 'A book!', '¡Un libro!', 'I am at school and at home.', 'I have words and pictures.', 'You can read me.', 'Estoy en la escuela y en casa.', 'Tengo palabras y dibujos.', 'Me podés leer.'),
    r('backpack', '🎒', 'A backpack!', '¡Una mochila!', 'You take me to school.', 'Your books are in me.', 'I go on your back.', 'Me llevás a la escuela.', 'Tus libros están adentro mío.', 'Voy en tu espalda.'),
    r('teddy', '🧸', 'A teddy bear!', '¡Un oso de peluche!', 'I am a toy.', 'I am soft.', 'You can hug me in bed.', 'Soy un juguete.', 'Soy suave.', 'Me podés abrazar en la cama.'),
    r('bed', '🛏️', 'A bed!', '¡Una cama!', 'I am in your house.', 'I have a pillow.', 'You sleep on me.', 'Estoy en tu casa.', 'Tengo una almohada.', 'Dormís arriba mío.'),
    r('clock', '⏰', 'A clock!', '¡Un reloj!', 'I have numbers.', 'I have hands, but no arms.', 'I say tick tock.', 'Tengo números.', 'Tengo manecillas, pero no brazos.', 'Digo tic tac.'),
    r('mirror', '🪞', 'A mirror!', '¡Un espejo!', 'I am on the wall.', 'You can see your face in me.', 'You smile, and I smile too!', 'Estoy en la pared.', 'Podés ver tu cara en mí.', '¡Sonreís, y yo también!'),
    r('nose', '👃', 'Your nose!', '¡Tu nariz!', 'I am on your face.', 'You have one of me.', 'You smell flowers with me.', 'Estoy en tu cara.', 'Tenés una sola.', 'Conmigo olés las flores.'),
    r('hand', '✋', 'Your hand!', '¡Tu mano!', 'You have two of me.', 'I can say hello.', 'I have five fingers.', 'Tenés dos.', 'Puedo saludar.', 'Tengo cinco dedos.'),
    r('sun', '☀️', 'The sun!', '¡El sol!', 'I am in the sky.', 'I am yellow.', 'I am very hot!', 'Estoy en el cielo.', 'Soy amarillo.', '¡Soy muy caliente!'),
    r('winter', '⛄', 'Winter!', '¡El invierno!', 'I am a season.', 'You need a hat and a scarf.', 'I am very cold!', 'Soy una estación.', 'Necesitás gorro y bufanda.', '¡Soy muy frío!'),
    r('grandma', '👵', 'Your grandma!', '¡Tu abuela!', 'I am in your family.', 'I love you very much.', "I am your mom's mom, or your dad's mom.", 'Soy de tu familia.', 'Te quiero mucho.', 'Soy la mamá de tu mamá, o de tu papá.'),
    r('n6', '6️⃣', 'Number six!', '¡El número seis!', 'I am a number.', 'I am bigger than five.', 'Three and three is me!', 'Soy un número.', 'Soy más grande que el cinco.', '¡Tres más tres soy yo!'),
    r('n10', '🔟', 'Number ten!', '¡El número diez!', 'I am a number.', 'Count all your fingers.', 'Five and five is me!', 'Soy un número.', 'Contá todos tus dedos.', '¡Cinco más cinco soy yo!'),
    r('n4', '4️⃣', 'Number four!', '¡El número cuatro!', 'I am a number.', "I am the legs of a dog.", 'Two and two is me!', 'Soy un número.', 'Soy las patas de un perro.', '¡Dos más dos soy yo!'),
    r('n8', '8️⃣', 'Number eight!', '¡El número ocho!', 'I am a number.', 'I am the legs of a spider.', 'Four and four is me!', 'Soy un número.', 'Soy las patas de una araña.', '¡Cuatro más cuatro soy yo!'),
    r('n7', '7️⃣', 'Number seven!', '¡El número siete!', 'I am a number.', 'I am the days in one week.', 'I come after six.', 'Soy un número.', 'Soy los días de una semana.', 'Vengo después del seis.'),
    r('n3', '3️⃣', 'Number three!', '¡El número tres!', 'I am a number.', 'I am the little pigs in the story.', 'I come after two.', 'Soy un número.', 'Soy los chanchitos del cuento.', 'Vengo después del dos.')
  ];

  /* night: 1 = also works in the dark (Night mode only uses these). */
  function s(id, icon, en, es, night) { return { id: id, icon: icon, en: en, es: es, night: !!night }; }

  V.SEEK = [
    s('redcar', '🚗', 'Find a red car!', '¡Buscá un auto rojo!'),
    s('bluecar', '🚙', 'Find a blue car!', '¡Buscá un auto azul!'),
    s('blackcar', '⚫', 'Find a black car!', '¡Buscá un auto negro!'),
    s('whitecars', '3️⃣', 'Count three white cars!', '¡Contá tres autos blancos!'),
    s('graycars', '5️⃣', 'Count five gray cars!', '¡Contá cinco autos grises!'),
    s('truck', '🚚', 'Find a big truck!', '¡Buscá un camión grande!', 1),
    s('trucks', '2️⃣', 'Count two trucks!', '¡Contá dos camiones!', 1),
    s('bus', '🚌', 'Find a bus!', '¡Buscá un ómnibus!', 1),
    s('moto', '🏍️', 'Find a motorcycle!', '¡Buscá una moto!', 1),
    s('bike', '🚲', 'Find a bike!', '¡Buscá una bicicleta!'),
    s('cow', '🐄', 'Find a cow!', '¡Buscá una vaca!'),
    s('cows', '🔟', 'Count ten cows!', '¡Contá diez vacas!'),
    s('horse', '🐴', 'Find a horse!', '¡Buscá un caballo!'),
    s('sheep', '🐑', 'Find a sheep!', '¡Buscá una oveja!'),
    s('dog', '🐶', 'Find a dog!', '¡Buscá un perro!'),
    s('bird', '🐦', 'Find a bird!', '¡Buscá un pájaro!'),
    s('birds', '4️⃣', 'Count four birds!', '¡Contá cuatro pájaros!'),
    s('tree', '🌳', 'Find a very big tree!', '¡Buscá un árbol muy grande!'),
    s('trees', '🌲', 'Count ten trees!', '¡Contá diez árboles!'),
    s('flowers', '🌼', 'Find flowers!', '¡Buscá flores!'),
    s('water', '🏞️', 'Find water! A river or a lake.', '¡Buscá agua! Un río o un lago.'),
    s('bridge', '🌉', 'Find a bridge!', '¡Buscá un puente!', 1),
    s('house', '🏠', 'Find a little house!', '¡Buscá una casa chiquita!'),
    s('reddoor', '🚪', 'Find a house with a red roof!', '¡Buscá una casa con techo rojo!'),
    s('flag', '🚩', 'Find a flag!', '¡Buscá una bandera!'),
    s('gas', '⛽', 'Find a gas station!', '¡Buscá una estación de servicio!', 1),
    s('lightred', '🚦', 'Find a red light!', '¡Buscá una luz roja!', 1),
    s('lightgreen', '🟢', 'Find a green light!', '¡Buscá una luz verde!', 1),
    s('moon', '🌙', 'Find the moon!', '¡Buscá la luna!', 1),
    s('star', '⭐', 'Find a star in the sky!', '¡Buscá una estrella en el cielo!', 1),
    s('lights', '🏘️', 'Find a house with lights!', '¡Buscá una casa con luces!', 1),
    s('xmas', '🎄', 'Find Christmas lights!', '¡Buscá luces de Navidad!', 1),
    s('cloud', '☁️', 'Find a cloud that looks like an animal!', '¡Buscá una nube que parezca un animal!'),
    s('yellow', '💛', 'Find something yellow!', '¡Buscá algo amarillo!'),
    s('orange', '🧡', 'Find something orange!', '¡Buscá algo naranja!'),
    s('pink', '💗', 'Find something pink!', '¡Buscá algo rosado!'),
    s('blue', '💙', 'Find something blue, but not the sky!', '¡Buscá algo azul, pero no el cielo!'),
    s('sign', '🔢', 'Find a number five!', '¡Buscá un número cinco!'),
    s('letter', '🅰️', 'Find a letter A!', '¡Buscá una letra A!'),
    s('person', '🧍', 'Find a person walking!', '¡Buscá una persona caminando!')
  ];
  /* The moon and stars are for the night only. */
  V.NIGHT_ONLY = ['moon', 'star', 'lights', 'xmas'];

  /* Coco says: everything can be done sitting down, with the seat belt on. */
  function d(id, icon, en, es) { return { id: id, icon: icon, en: en, es: es }; }
  V.SAYS = [
    d('nose', '👃', 'Touch your nose!', '¡Tocate la nariz!'),
    d('head', '🙆', 'Touch your head!', '¡Tocate la cabeza!'),
    d('ears', '👂', 'Touch your ears!', '¡Tocate las orejas!'),
    d('mouth', '👄', 'Touch your mouth!', '¡Tocate la boca!'),
    d('hair', '💇', 'Touch your hair!', '¡Tocate el pelo!'),
    d('knee', '🦵', 'Touch your knee!', '¡Tocate la rodilla!'),
    d('arm', '💪', 'Touch your arm!', '¡Tocate el brazo!'),
    d('eyes', '😌', 'Close your eyes!', '¡Cerrá los ojos!'),
    d('mouthopen', '😮', 'Open your mouth!', '¡Abrí la boca!'),
    d('clap3', '👏', 'Clap three times!', '¡Aplaudí tres veces!'),
    d('clap5', '👏', 'Clap five times!', '¡Aplaudí cinco veces!'),
    d('hands', '🙌', 'Hands up!', '¡Manos arriba!'),
    d('wave', '👋', 'Say hello with your hand!', '¡Saludá con la mano!'),
    d('happy', '😊', 'Show me a happy face!', '¡Poné cara feliz!'),
    d('sad', '😢', 'Show me a sad face!', '¡Poné cara triste!'),
    d('scared', '😨', 'Show me a scared face!', '¡Poné cara de susto!'),
    d('two', '✌️', 'Show me two fingers!', '¡Mostrame dos dedos!'),
    d('sum4', '🖐️', 'Show me two plus two fingers!', '¡Mostrame dos más dos dedos!'),
    d('sum7', '🖐️', 'Show me five plus two fingers!', '¡Mostrame cinco más dos dedos!'),
    d('sum9', '🖐️', 'Show me ten minus one fingers!', '¡Mostrame diez menos uno, con los dedos!'),
    d('cat', '🐱', 'Be a cat! Meow!', '¡Sé un gato! ¡Miau!'),
    d('mouse', '🐭', 'Be a little mouse!', '¡Sé un ratoncito!'),
    d('fish', '🐟', 'Be a fish! Show me your mouth!', '¡Sé un pez! ¡Mostrame la boca!'),
    d('parrot', '🦜', 'Be a parrot! Move your wings!', '¡Sé un loro! ¡Mové las alas!'),
    d('hug', '🤗', 'Give yourself a big hug!', '¡Date un abrazo grande!'),
    d('kiss', '😘', 'Blow a kiss!', '¡Tirá un beso!'),
    d('foot', '🦶', 'Move your foot!', '¡Mové el pie!'),
    d('sleep', '😴', 'Sleep! Shhh…', '¡A dormir! Shhh…')
  ];

  /* My suitcase: Coco packs one more thing every turn. */
  V.THINGS = [
    d('apple', '🍎', 'an apple', 'una manzana'), d('ball', '⚽', 'a ball', 'una pelota'),
    d('doll', '🪆', 'a doll', 'una muñeca'), d('teddy', '🧸', 'a teddy bear', 'un oso de peluche'),
    d('book', '📖', 'a book', 'un libro'), d('pencil', '✏️', 'a pencil', 'un lápiz'),
    d('crayon', '🖍️', 'a crayon', 'un crayón'), d('ruler', '📏', 'a ruler', 'una regla'),
    d('robot', '🤖', 'a robot', 'un robot'), d('train', '🚂', 'a train', 'un tren'),
    d('plane', '✈️', 'a plane', 'un avión'), d('car', '🚗', 'a car', 'un auto'),
    d('scooter', '🛴', 'a scooter', 'un monopatín'), d('banana', '🍌', 'a banana', 'una banana'),
    d('orange', '🍊', 'an orange', 'una naranja'), d('pear', '🍐', 'a pear', 'una pera'),
    d('cake', '🎂', 'a cake', 'una torta'), d('cheese', '🧀', 'cheese', 'queso'),
    d('juice', '🧃', 'juice', 'jugo'), d('clock', '⏰', 'a clock', 'un reloj'),
    d('chair', '🪑', 'a chair', 'una silla'), d('cat', '🐱', 'a cat', 'un gato'),
    d('rabbit', '🐰', 'a rabbit', 'un conejo'), d('fish', '🐟', 'a fish', 'un pez')
  ];
})(window.VIAJE = window.VIAJE || {});
