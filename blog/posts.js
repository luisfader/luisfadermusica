/* Blog de Luis Fader. Cada entrada: id (va en el enlace: #blog-<id>), fecha (AAAA-MM-DD),
   imagen opcional, y título, bajada y texto (HTML) en cada idioma del sitio: es, ru, en, it.
   Se muestra en el idioma elegido arriba; si falta uno, se usa el castellano.
   La más nueva va primero. Se lee dentro del portal, así la música no se corta. */
window.BLOG = [
  {
    id: "gran-compositor",
    date: "2026-12-05",
    img: "blog/img/gran-compositor.png",
    title: {
      es: "Por qué decidí crear mi propio generador de música",
      ru: "Почему я решил создать свой генератор музыки",
      en: "Why I decided to build my own music generator",
      it: "Perché ho deciso di creare il mio generatore di musica"
    },
    lead: {
      es: "Gran Compositor nació de algo muy simple: quería una herramienta que sonara como mis novelas.",
      ru: "Великий Композитор родился из очень простого желания: мне нужен был инструмент, который звучал бы как мои романы.",
      en: "Gran Compositor came from something very simple: I wanted a tool that sounded like my novels.",
      it: "Il Gran Compositor è nato da una cosa molto semplice: volevo uno strumento che suonasse come i miei romanzi."
    },
    body: {
      es: `
<p>Escribo novelas, y cada una tiene su música. Mendoza, Sinea, la fortaleza turquesa, las olas de <i lang="ru">Волны любви</i>: para mí la historia y el sonido van juntos, y por eso este portal existe. Con el tiempo me di cuenta de que, para seguir haciendo bandas sonoras, necesitaba un lugar donde probar ideas rápido, sin perderlas, y en los estilos que de verdad uso.</p>

<p>Así nació <b>Luis Fader Gran Compositor</b> (en ruso, <i lang="ru">Луис Фадер Великий Композитор</i>): un generador de música que funciona en el navegador y arma <b>melodía, acordes, bajo y batería</b>.</p>

<h3>Mis estilos, no los de otro</h3>
<p>Quería algo que hablara mi idioma musical. Por eso tiene 41 estilos, y entre ellos están los que me acompañan: tango y electro tango, cumbia, cuarteto, rock nacional, <b>tonada mendocina</b>, chacarera, música andina, rock ruso, pop turco, fado, celta… Y también estilos que son míos: <i lang="ru">Волны любви</i> y <i lang="ru">Предчувствие</i>, que usan mis propias canciones como variantes.</p>

<h3>Siempre de cero</h3>
<p>Una regla que tuve clara desde el principio: <b>la música se genera de cero y no se copia ninguna canción</b>. Cada estilo tiene varias variantes con el carácter de una corriente distinta, y para nombrarlas inventé artistas que no existen, como Sodá Mono o Los Cuadrados en el rock argentino. Es un juego, pero también una forma de decir que lo que sale de ahí es nuevo.</p>

<h3>De la idea a la canción terminada</h3>
<p>Lo que empezó como un generador fue creciendo hasta cubrir todo el camino:</p>
<ul>
  <li><b>Creá tu propia melodía</b>: dibujo las notas con el lápiz y, con «Adaptar», el programa detecta la tonalidad y le pone acordes, bajo y batería.</li>
  <li><b>Modo Jam</b>: siete pistas de loops que se prenden y se apagan en vivo, partes de la A a la H, y la posibilidad de grabar lo que toco.</li>
  <li><b>Melódico</b>: para terminar una canción dibujando la melodía encima de lo que ya suena.</li>
  <li><b>Estudio de voz</b>: para grabar la voz con el micrófono sobre la música. La voz queda en el navegador y no se sube a ningún lado.</li>
</ul>
<p>Todo se puede bajar en <b>MP3, MIDI o WAV</b>, o pasar al editor MIDI para seguir trabajando nota por nota.</p>

<h3>En dos idiomas</h3>
<p>Mis novelas viven en castellano y en ruso, así que el Gran Compositor también: toda la aplicación está en los dos idiomas.</p>

<h3>Probalo</h3>
<p>Hacer mi propia herramienta me dio algo que no encontraba: libertad para equivocarme rápido y para que cada idea suene, desde el primer minuto, como el mundo de la novela al que pertenece. Si te dan ganas de probarlo, está abierto: <a href="https://luisfader.github.io/Compositor/" target="_blank" rel="noopener">abrir el Gran Compositor</a>. El código está en <a href="https://github.com/luisfader/Compositor" target="_blank" rel="noopener">GitHub</a>.</p>
<p>— Luis</p>
`,
      ru: `
<p>Я пишу романы, и у каждого есть своя музыка. Мендоса, Синея, бирюзовая крепость, <i>Волны любви</i>: для меня история и звук неразделимы, поэтому и существует этот портал. Со временем я понял, что, чтобы продолжать делать саундтреки, мне нужно место, где можно быстро пробовать идеи, не теряя их, и в тех стилях, которые я действительно использую.</p>

<p>Так появился <b>Луис Фадер Великий Композитор</b> (по-испански <i lang="es">Luis Fader Gran Compositor</i>): генератор музыки, который работает прямо в браузере и создаёт <b>мелодию, аккорды, бас и ударные</b>.</p>

<h3>Мои стили, а не чужие</h3>
<p>Мне хотелось, чтобы инструмент говорил на моём музыкальном языке. Поэтому в нём 41 стиль, и среди них те, что всегда со мной: танго и электро-танго, кумбия, куартето, аргентинский рок, <b>тонада из Мендосы</b>, чакарера, андская музыка, русский рок, турецкий поп, фаду, кельтская музыка… А ещё стили, которые принадлежат только мне: <i>Волны любви</i> и <i>Предчувствие</i>, где вариантами служат мои собственные песни.</p>

<h3>Всегда с нуля</h3>
<p>Одно правило было ясно с самого начала: <b>музыка создаётся с нуля, и ни одна песня не копируется</b>. У каждого стиля несколько вариантов, каждый с характером своего направления, и для их названий я придумал несуществующих артистов, например Sodá Mono или Los Cuadrados в аргентинском роке. Это игра, но и способ сказать: всё, что там рождается, — новое.</p>

<h3>От идеи до готовой песни</h3>
<p>То, что начиналось как генератор, постепенно выросло и теперь покрывает весь путь:</p>
<ul>
  <li><b>Своя мелодия</b>: я рисую ноты карандашом, а кнопка «Адаптировать» определяет тональность и добавляет аккорды, бас и ударные.</li>
  <li><b>Режим джема</b>: семь дорожек с лупами, которые включаются и выключаются вживую, части от A до H и возможность записать то, что я играю.</li>
  <li><b>Melódico</b>: чтобы закончить песню, дорисовав мелодию поверх того, что уже звучит.</li>
  <li><b>Студия голоса</b>: чтобы записать голос с микрофона поверх музыки. Голос остаётся в браузере и никуда не загружается.</li>
</ul>
<p>Всё можно скачать в <b>MP3, MIDI или WAV</b> или открыть в MIDI-редакторе, чтобы работать дальше нота за нотой.</p>

<h3>На двух языках</h3>
<p>Мои романы живут на испанском и на русском, поэтому и Великий Композитор тоже: всё приложение доступно на обоих языках.</p>

<h3>Попробуйте</h3>
<p>Собственный инструмент дал мне то, чего я не находил: свободу быстро ошибаться и возможность с первой минуты слышать каждую идею так, как звучит мир романа, которому она принадлежит. Если захочется попробовать — он открыт для всех: <a href="https://luisfader.github.io/Compositor/" target="_blank" rel="noopener">открыть Великого Композитора</a>. Код лежит на <a href="https://github.com/luisfader/Compositor" target="_blank" rel="noopener">GitHub</a>.</p>
<p>— Луис</p>
`,
      en: `
<p>I write novels, and each one has its own music. Mendoza, Sinea, the turquoise fortress, the waves of <i lang="ru">Волны любви</i>: for me story and sound go together, and that's why this portal exists. Over time I realized that, to keep making soundtracks, I needed a place to try ideas quickly, without losing them, and in the styles I actually use.</p>

<p>That's how <b>Luis Fader Gran Compositor</b> was born (in Russian, <i lang="ru">Луис Фадер Великий Композитор</i>): a music generator that runs in the browser and builds <b>melody, chords, bass and drums</b>.</p>

<h3>My styles, not someone else's</h3>
<p>I wanted something that spoke my musical language. That's why it has 41 styles, including the ones that are always with me: tango and electro tango, cumbia, cuarteto, Argentine rock, <b>Mendoza tonada</b>, chacarera, Andean music, Russian rock, Turkish pop, fado, Celtic… And also styles that are mine alone: <i lang="ru">Волны любви</i> and <i lang="ru">Предчувствие</i>, which use my own songs as variants.</p>

<h3>Always from scratch</h3>
<p>One rule was clear from the start: <b>the music is generated from scratch and no song is ever copied</b>. Each style has several variants, each with the character of a different current within it, and to name them I invented artists who don't exist, like Sodá Mono or Los Cuadrados in Argentine rock. It's a game, but it's also a way of saying that whatever comes out of it is new.</p>

<h3>From idea to finished song</h3>
<p>What started as a generator kept growing until it covered the whole path:</p>
<ul>
  <li><b>Create your own melody</b>: I draw the notes with the pencil and, with "Adapt", the program detects the key and adds chords, bass and drums.</li>
  <li><b>Jam mode</b>: seven tracks of loops that switch on and off live, parts A to H, and the option to record what I play.</li>
  <li><b>Melódico</b>: to finish a song by drawing the melody on top of what's already playing.</li>
  <li><b>Voice studio</b>: to record vocals with the microphone over the music. The voice stays in the browser and is never uploaded anywhere.</li>
</ul>
<p>Everything can be downloaded as <b>MP3, MIDI or WAV</b>, or sent to the MIDI editor to keep working note by note.</p>

<h3>In two languages</h3>
<p>My novels live in Spanish and in Russian, so Gran Compositor does too: the whole app is in both languages.</p>

<h3>Try it</h3>
<p>Making my own tool gave me something I couldn't find: the freedom to make mistakes quickly, and to have every idea sound, from the very first minute, like the world of the novel it belongs to. If you feel like trying it, it's open: <a href="https://luisfader.github.io/Compositor/" target="_blank" rel="noopener">open Gran Compositor</a>. The code is on <a href="https://github.com/luisfader/Compositor" target="_blank" rel="noopener">GitHub</a>.</p>
<p>— Luis</p>
`,
      it: `
<p>Scrivo romanzi, e ognuno ha la sua musica. Mendoza, Sinea, la fortezza turchese, le onde di <i lang="ru">Волны любви</i>: per me la storia e il suono vanno insieme, ed è per questo che esiste questo portale. Col tempo mi sono reso conto che, per continuare a fare colonne sonore, mi serviva un posto dove provare idee in fretta, senza perderle, e negli stili che uso davvero.</p>

<p>Così è nato <b>Luis Fader Gran Compositor</b> (in russo, <i lang="ru">Луис Фадер Великий Композитор</i>): un generatore di musica che funziona nel browser e costruisce <b>melodia, accordi, basso e batteria</b>.</p>

<h3>I miei stili, non quelli di un altro</h3>
<p>Volevo qualcosa che parlasse la mia lingua musicale. Per questo ha 41 stili, e tra questi ci sono quelli che mi accompagnano: tango ed electro tango, cumbia, cuarteto, rock argentino, <b>tonada di Mendoza</b>, chacarera, musica andina, rock russo, pop turco, fado, celtico… E anche stili che sono solo miei: <i lang="ru">Волны любви</i> e <i lang="ru">Предчувствие</i>, che usano le mie canzoni come varianti.</p>

<h3>Sempre da zero</h3>
<p>Una regola mi era chiara fin dall'inizio: <b>la musica si genera da zero e non si copia nessuna canzone</b>. Ogni stile ha diverse varianti, ognuna con il carattere di una corrente diversa, e per dar loro un nome ho inventato artisti che non esistono, come Sodá Mono o Los Cuadrados nel rock argentino. È un gioco, ma anche un modo per dire che quello che ne esce è nuovo.</p>

<h3>Dall'idea alla canzone finita</h3>
<p>Quello che era nato come generatore è cresciuto fino a coprire tutto il percorso:</p>
<ul>
  <li><b>Crea la tua melodia</b>: disegno le note con la matita e, con «Adatta», il programma riconosce la tonalità e aggiunge accordi, basso e batteria.</li>
  <li><b>Modalità Jam</b>: sette tracce di loop che si accendono e si spengono dal vivo, parti dalla A alla H e la possibilità di registrare quello che suono.</li>
  <li><b>Melódico</b>: per finire una canzone disegnando la melodia sopra quello che già suona.</li>
  <li><b>Studio voce</b>: per registrare la voce con il microfono sopra la musica. La voce resta nel browser e non viene caricata da nessuna parte.</li>
</ul>
<p>Tutto si può scaricare in <b>MP3, MIDI o WAV</b>, oppure passare all'editor MIDI per continuare a lavorare nota per nota.</p>

<h3>In due lingue</h3>
<p>I miei romanzi vivono in spagnolo e in russo, e così anche il Gran Compositor: tutta l'applicazione è nelle due lingue.</p>

<h3>Provalo</h3>
<p>Costruire il mio strumento mi ha dato qualcosa che non trovavo: la libertà di sbagliare in fretta e di far suonare ogni idea, fin dal primo minuto, come il mondo del romanzo a cui appartiene. Se ti va di provarlo, è aperto a tutti: <a href="https://luisfader.github.io/Compositor/" target="_blank" rel="noopener">apri il Gran Compositor</a>. Il codice è su <a href="https://github.com/luisfader/Compositor" target="_blank" rel="noopener">GitHub</a>.</p>
<p>— Luis</p>
`
    }
  }
];
