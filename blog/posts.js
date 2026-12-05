/* Blog de Luis Fader. Cada entrada: id (va en el enlace: #blog-<id>), fecha (AAAA-MM-DD),
   idioma, título, bajada, imagen opcional y el texto en HTML (párrafos, subtítulos, enlaces).
   La más nueva va primero. Se lee dentro del portal, así la música no se corta. */
window.BLOG = [
  {
    id: "gran-compositor",
    date: "2026-12-05",
    lang: "es",
    title: "Por qué decidí crear mi propio generador de música",
    lead: "Gran Compositor nació de algo muy simple: quería una herramienta que sonara como mis novelas.",
    img: "blog/img/gran-compositor.png",
    tags: ["Gran Compositor", "herramientas"],
    body: `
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
`
  }
];
