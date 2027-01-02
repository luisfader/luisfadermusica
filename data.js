/* Generado a partir de los sitios de cada banda sonora (noviembre de 2026).
   Las pistas se reproducen desde el sitio de cada novela: acá no hay MP3.
   Cada disco tiene «mood»: una letra por pista (A amor, L lluvia, F lucha, M misterio, E esperanza)
   que decide en qué mezcla va.
   «voice»: S si la pista tiene voz (canción), i si es instrumental.
   «sagas» (al final): agrupa varias novelas en una saga para la vista «Por saga». Una novela con
   varios discos que no esté en ninguna saga sale sola como grupo; las de un solo disco van juntas al final.
   «released» (AAAA-MM-DD): fecha de salida del disco; durante 21 días el portal lo anuncia
   arriba como «Nuevo álbum». Todo disco nuevo debería llevarla.
   «nonew»: 1 en un disco lo saca de los nuevos (anuncio y marca «Nuevo») antes de los 21 días.
   «up» (fecha y hora, ISO): cuándo se subió la pista; la sección «Últimos» muestra las dos más
   recientes (junto con las publicaciones del canal). Cada pista nueva debería llevarla.
   «nolast»: 1 en una pista la deja fuera de «Últimos» aunque sea nueva.
   «letras» y «blurb» (opcionales, en un disco): carpeta de letras/ y descripción propias, si no son las de la novela.
   «indep» (en un mundo): 1 si es un álbum independiente, que no pertenece a ninguna novela.
   «ly»: la pista tiene letra en letras/<novela>/<archivo>.txt; «lyt»: traducciones disponibles. */
window.PORTAL={
 "worlds": [
  {
   "id": "misterio",
   "repo": "misteriofader",
   "title": "El misterio de los Fader",
   "lang": "es",
   "author": "Luis Fader",
   "accent": "#d0607e",
   "place": {
    "es": "Moscú y Mendoza",
    "ru": "Москва и Мендоса",
    "en": "Moscow and Mendoza",
    "it": "Mosca e Mendoza"
   },
   "blurb": {
    "es": "Luis por fin lleva a Natalia de Moscú a Mendoza, y esa misma noche ella sale coronada reina de la Vendimia. Un maletín con hidromiel viaja por las acequias, un zorro lo abre y las uvas empiezan a brillar.",
    "ru": "Луис наконец везёт Наталью из Москвы в Мендосу, и в тот же вечер её коронуют королевой Вендимии. Чемоданчик с медовухой плывёт по арыкам, лис открывает его, и виноград начинает светиться.",
    "en": "Luis finally takes Natalia from Moscow to Mendoza, where that same night she is crowned queen of the Vendimia, the grape harvest festival. A briefcase of mead drifts down the irrigation channels, a fox opens it and the grapes begin to glow.",
    "it": "Luis porta finalmente Natalia da Mosca a Mendoza, e quella stessa notte lei viene incoronata regina della Vendimia, la festa della vendemmia. Una valigetta di idromele scivola lungo i canali d'irrigazione, una volpe la apre e l'uva comincia a brillare."
   },
   "kind": {
    "es": "Música instrumental, en el orden en que suena en la novela, y cinco canciones cuyanas",
    "ru": "Инструментальная музыка в том порядке, в каком она звучит в романе, и пять песен из Куйо",
    "en": "Instrumental music, in the order it plays in the novel, plus five songs from Cuyo",
    "it": "Musica strumentale, nell'ordine in cui risuona nel romanzo, e cinque canzoni di Cuyo"
   },
   "discs": [
    {
     "name": {
      "es": "El misterio de los Fader",
      "ru": "El misterio de los Fader",
      "en": "El misterio de los Fader",
      "it": "El misterio de los Fader"
     },
     "cover": "img/mundos/misteriofader.jpg",
     "tracks": [
      {
       "t": "Otoño mendocino",
       "src": "https://luisfader.github.io/misteriofader/audio/01-otono-mendocino.mp3",
       "d": "3:13",
       "s": "Lo que se extraña desde lejos"
      },
      {
       "t": "Día de invierno",
       "src": "https://luisfader.github.io/misteriofader/audio/02-dia-de-invierno.mp3",
       "d": "4:40",
       "o": "Зимний день",
       "s": "La pista de patinaje en Jóvrino"
      },
      {
       "t": "Amor",
       "src": "https://luisfader.github.io/misteriofader/audio/03-amor.mp3",
       "d": "3:07",
       "s": "La llamada a papá"
      },
      {
       "t": "Los Andes",
       "src": "https://luisfader.github.io/misteriofader/audio/04-los-andes.mp3",
       "d": "3:41",
       "o": "Анды",
       "s": "El vuelo y la llegada a El Plumerillo"
      },
      {
       "t": "Las Zemlianikas",
       "src": "https://luisfader.github.io/misteriofader/audio/05-las-zemlianikas.mp3",
       "d": "2:12",
       "s": "Una rusa, reina de la Vendimia"
      },
      {
       "t": "Caen las hojas",
       "src": "https://luisfader.github.io/misteriofader/audio/06-caen-las-hojas.mp3",
       "d": "3:45",
       "s": "El maletín por las acequias de Godoy Cruz"
      },
      {
       "t": "Susurros vespertinos",
       "src": "https://luisfader.github.io/misteriofader/audio/07-susurros-vespertinos.mp3",
       "d": "2:53",
       "s": "Atardecer en la finca de Sergio"
      },
      {
       "t": "Paz",
       "src": "https://luisfader.github.io/misteriofader/audio/08-paz.mp3",
       "d": "4:04",
       "s": "El sueño de Karl con la Comuna de París"
      },
      {
       "t": "Buen despertar",
       "src": "https://luisfader.github.io/misteriofader/audio/09-buen-despertar.mp3",
       "d": "3:28",
       "s": "El alba sobre la cordillera"
      },
      {
       "t": "Nuestra mañana",
       "src": "https://luisfader.github.io/misteriofader/audio/10-nuestra-manana.mp3",
       "d": "3:49",
       "s": "Entre las hileras de vides"
      },
      {
       "t": "Amor y arte",
       "src": "https://luisfader.github.io/misteriofader/audio/11-amor-y-arte.mp3",
       "d": "3:31",
       "s": "Lienzos y pinceles en el patio"
      },
      {
       "t": "Noche sin calma",
       "src": "https://luisfader.github.io/misteriofader/audio/12-noche-sin-calma.mp3",
       "d": "2:54",
       "o": "Неспокойной ночи",
       "s": "La pesadilla de Karl"
      },
      {
       "t": "Soy feliz con vos",
       "src": "https://luisfader.github.io/misteriofader/audio/13-soy-feliz-con-vos.mp3",
       "d": "1:59",
       "s": "La noche de la Vía Blanca"
      },
      {
       "t": "Susurros de mujer",
       "src": "https://luisfader.github.io/misteriofader/audio/14-susurros-de-mujer.mp3",
       "d": "2:15",
       "s": "Un café frente a la Plaza Independencia"
      },
      {
       "t": "Aquella vez",
       "src": "https://luisfader.github.io/misteriofader/audio/15-aquella-vez.mp3",
       "d": "2:30",
       "s": "El abrazo en el hotel"
      },
      {
       "t": "Instantes de eternidad",
       "src": "https://luisfader.github.io/misteriofader/audio/16-instantes-de-eternidad.mp3",
       "d": "4:27",
       "s": "Luis hereda la inmortalidad"
      },
      {
       "t": "En la cumbre de tu amor",
       "src": "https://luisfader.github.io/misteriofader/audio/17-en-la-cumbre-de-tu-amor.mp3",
       "d": "2:53",
       "s": "Natalia renuncia a la corona"
      },
      {
       "t": "Al día siguiente",
       "src": "https://luisfader.github.io/misteriofader/audio/18-al-dia-siguiente.mp3",
       "d": "3:22",
       "o": "На следующий день",
       "s": "Malbec y empanadas en la finca"
      },
      {
       "t": "Ay, Mendoza",
       "src": "audio/misterio/19-ay-mendoza.mp3",
       "d": "4:06",
       "s": "Tonada cuyana: la tierra de los Fader, cantada",
       "ly": 1,
       "up": "2026-12-17T04:40:00Z"
      },
      {
       "t": "La sangre tiene un río",
       "src": "audio/misterio/20-la-sangre-tiene-un-rio.mp3",
       "d": "4:30",
       "s": "Tonada cuyana: la novela entera, en una canción",
       "ly": 1,
       "up": "2026-12-17T04:40:00Z"
      },
      {
       "t": "Zorrito, zorrito",
       "src": "audio/misterio/21-zorito-zorito.mp3",
       "d": "2:47",
       "s": "El zorro que abrió el maletín y encendió las uvas",
       "ly": 1,
       "up": "2026-12-17T05:35:00Z"
      },
      {
       "t": "Las dos reinas",
       "src": "audio/misterio/22-las-dos-reinas.mp3",
       "d": "2:20",
       "s": "La rusa y la rosa con espinas, en la Vendimia",
       "ly": 1,
       "up": "2026-12-17T05:35:00Z"
      },
      {
       "t": "Corazón de hojalata",
       "src": "audio/misterio/23-corazon-de-hojalata.mp3",
       "d": "3:28",
       "s": "La huida en el auto viejo, y Karl al final del camino",
       "ly": 1,
       "up": "2026-12-17T05:35:00Z"
      }
     ],
     "pending": 0,
     "mood": "LLAEELEMEEAFAAAMAEEMEAF",
     "voice": "iiiiiiiiiiiiiiiiiiSSSSS"
    }
   ],
   "tr": {
    "ru": "Тайна семьи Фадер",
    "en": "The Fader Mystery",
    "it": "Il mistero dei Fader"
   }
  },
  {
   "id": "corazonada",
   "repo": "corazonada",
   "title": "La Corazonada",
   "lang": "es",
   "author": "Luis Fader",
   "accent": "#46c4b8",
   "place": {
    "es": "La fortaleza turquesa",
    "ru": "Бирюзовая крепость",
    "en": "The turquoise fortress",
    "it": "La fortezza turchese"
   },
   "blurb": {
    "es": "En la fortaleza turquesa, Natalia tocaba el violín. Un día Oxana le mostró un poema y Natalia descubrió que también sabía cantar. Además, los discos de las dos bandas que suenan en la novela.",
    "ru": "В бирюзовой крепости Наталья играла на скрипке. Однажды Оксана показала ей стихотворение, и Наталья поняла, что умеет и петь. А ещё здесь альбомы двух групп, которые звучат в романе.",
    "en": "In the turquoise fortress, Natalia played the violin. One day Oxana showed her a poem, and Natalia discovered she could sing too. Plus the albums of the two bands heard in the novel.",
    "it": "Nella fortezza turchese, Natalia suonava il violino. Un giorno Oxana le mostrò una poesia e Natalia scoprì di saper anche cantare. In più, gli album delle due band che si ascoltano nel romanzo."
   },
   "kind": {
    "es": "Canciones de Natalia y dos bandas de la novela",
    "ru": "Песни Натальи и две группы из романа",
    "en": "Natalia's songs and two bands from the novel",
    "it": "Le canzoni di Natalia e due band del romanzo"
   },
   "discs": [
    {
     "name": {
      "es": "Las canciones de Natalia",
      "ru": "Песни Натальи",
      "en": "Natalia's songs",
      "it": "Le canzoni di Natalia"
     },
     "cover": "img/mundos/corazonada.jpg",
     "note": {
      "es": "Voz de Natalia, versos de Oxana",
      "ru": "Поёт Наталья, стихи Оксаны",
      "en": "Sung by Natalia, words by Oxana",
      "it": "Voce di Natalia, versi di Oxana"
     },
     "tracks": [
      {
       "t": "Mañana siempre es mejor",
       "src": "https://luisfader.github.io/corazonada/audio/01-manana-siempre-es-mejor.mp3",
       "d": "4:37",
       "s": "El «Sueño Turquesa» y el concierto en la plaza",
       "v": "Natalia",
       "ly": 1
      },
      {
       "t": "La puerta abierta",
       "src": "https://luisfader.github.io/corazonada/audio/02-la-puerta-abierta.mp3",
       "d": "3:28",
       "s": "Desde la muralla, al atardecer",
       "v": "Natalia",
       "ly": 1
      },
      {
       "t": "Bajo un cielo turquesa",
       "src": "https://luisfader.github.io/corazonada/audio/03-bajo-un-cielo-turquesa.mp3",
       "d": "3:53",
       "s": "La despedida de Vika, junto al obelisco",
       "v": "Natalia",
       "ly": 1
      }
     ],
     "pending": 0,
     "mood": "ELL",
     "voice": "SSS"
    },
    {
     "name": {
      "es": "Proyecto R: Nuestra Utopía",
      "ru": "Proyecto R: Nuestra Utopía",
      "en": "Proyecto R: Nuestra Utopía",
      "it": "Proyecto R: Nuestra Utopía"
     },
     "cover": "img/mundos/proyector.jpg",
     "note": {
      "es": "Rap y nu metal argentino",
      "ru": "Аргентинский рэп и ню-метал",
      "en": "Argentine rap and nu metal",
      "it": "Rap e nu metal argentino"
     },
     "tracks": [
      {
       "t": "La lucha de a dos",
       "src": "https://luisfader.github.io/corazonada/proyecto-r/audio/01-la-lucha-de-a-dos.mp3",
       "d": "3:18",
       "s": "Dos para la esperanza",
       "ly": 1,
       "lyt": [
        "ru",
        "en"
       ]
      },
      {
       "t": "Nuestro San Jorge",
       "src": "https://luisfader.github.io/corazonada/proyecto-r/audio/02-nuestro-san-jorge.mp3",
       "d": "3:00",
       "s": "El caballero de hierro contra la serpiente imperial",
       "ly": 1,
       "lyt": [
        "ru",
        "en"
       ]
      },
      {
       "t": "Mi corazonada",
       "src": "https://luisfader.github.io/corazonada/proyecto-r/audio/03-mi-corazonada.mp3",
       "d": "3:43",
       "s": "Del búnker al fogón",
       "ly": 1,
       "lyt": [
        "ru",
        "en"
       ]
      },
      {
       "t": "Mi corazonada (versión melódica)",
       "src": "https://luisfader.github.io/corazonada/proyecto-r/audio/04-mi-corazonada-version-melodica.mp3",
       "d": "4:00",
       "s": "La misma búsqueda, cantada",
       "ly": 1,
       "lyt": [
        "ru",
        "en"
       ]
      },
      {
       "t": "Rutas",
       "src": "https://luisfader.github.io/corazonada/proyecto-r/audio/05-rutas.mp3",
       "d": "3:22",
       "s": "Los clanes y la fortaleza se dan la mano",
       "ly": 1,
       "lyt": [
        "ru",
        "en"
       ]
      },
      {
       "t": "Reyes bajo tierra",
       "src": "https://luisfader.github.io/corazonada/proyecto-r/audio/06-reyes-bajo-tierra.mp3",
       "d": "3:49",
       "s": "El palacio debajo de la arena",
       "ly": 1,
       "lyt": [
        "ru",
        "en"
       ]
      },
      {
       "t": "Humanidad",
       "src": "https://luisfader.github.io/corazonada/proyecto-r/audio/07-humanidad.mp3",
       "d": "4:20",
       "s": "Otra vez en la misma trampa",
       "ly": 1,
       "lyt": [
        "ru",
        "en"
       ]
      },
      {
       "t": "Al mejor postor",
       "src": "https://luisfader.github.io/corazonada/proyecto-r/audio/08-al-mejor-postor.mp3",
       "d": "3:26",
       "s": "Para los que se venden",
       "ly": 1,
       "lyt": [
        "ru",
        "en"
       ]
      },
      {
       "t": "Mañana siempre es mejor (versión rap)",
       "src": "https://luisfader.github.io/corazonada/proyecto-r/audio/09-manana-siempre-es-mejor-version-rap.mp3",
       "d": "3:23",
       "s": "Para vos, mi amor",
       "ly": 1,
       "lyt": [
        "ru",
        "en"
       ]
      },
      {
       "t": "Imperfección",
       "src": "https://luisfader.github.io/corazonada/proyecto-r/audio/10-imperfeccion.mp3",
       "d": "3:55",
       "s": "Lo que no se puede arreglar"
      },
      {
       "t": "Los que sí sueñan",
       "src": "audio/corazonada/11-los-que-si-suenan.mp3",
       "d": "4:02",
       "s": "Una semilla en la ceniza",
       "ly": 1
      },
      {
       "t": "Pasiones turquesas",
       "src": "audio/corazonada/12-pasiones-turquesas.mp3",
       "d": "3:36"
      }
     ],
     "pending": 0,
     "mood": "AFFEEFFFALEA",
     "voice": "SSSSSSSSSSSi"
    },
    {
     "name": {
      "es": "Antitango: Milonga del fin del mundo",
      "ru": "Antitango: Milonga del fin del mundo",
      "en": "Antitango: Milonga del fin del mundo",
      "it": "Antitango: Milonga del fin del mundo"
     },
     "cover": "img/mundos/antitango.jpg",
     "note": {
      "es": "Tango y rap de antes de la Gran Catástrofe, el grupo favorito de Natalia",
      "ru": "Танго и рэп из времён до Великой катастрофы, любимая группа Натальи",
      "en": "Tango and rap from before the Great Catastrophe, Natalia's favourite band",
      "it": "Tango e rap di prima della Grande Catastrofe, il gruppo preferito di Natalia"
     },
     "tracks": [
      {
       "t": "Tu amor es de mentira",
       "src": "https://luisfader.github.io/corazonada/antitango/audio/10-tu-amor-es-de-mentira.mp3",
       "d": "3:06",
       "s": "Un amor que no era"
      },
      {
       "t": "Náufrago de tu amor",
       "src": "https://luisfader.github.io/corazonada/antitango/audio/11-naufrago-de-tu-amor.mp3",
       "d": "2:58",
       "s": "A la deriva"
      },
      {
       "t": "Dos minutos de destino",
       "src": "https://luisfader.github.io/corazonada/antitango/audio/12-dos-minutos-de-destino.mp3",
       "d": "2:51",
       "s": "Breve eternidad de olvido",
       "ly": 1
      },
      {
       "t": "Mujer intrigadora",
       "src": "https://luisfader.github.io/corazonada/antitango/audio/13-mujer-intrigadora.mp3",
       "d": "4:04",
       "s": "El insomnio tiene nombre de mujer",
       "ly": 1
      },
      {
       "t": "Aquella vez",
       "src": "https://luisfader.github.io/corazonada/antitango/audio/14-aquella-vez.mp3",
       "d": "3:27",
       "s": "El primer amor",
       "ly": 1
      },
      {
       "t": "El tango de la confusión",
       "src": "https://luisfader.github.io/corazonada/antitango/audio/15-el-tango-de-la-confusion.mp3",
       "d": "2:46",
       "s": "Donde el «nunca más» suena a «tal vez»",
       "ly": 1
      }
     ],
     "pending": 9,
     "mood": "LLMMAM",
     "voice": "SSSSSS"
    }
   ],
   "tr": {
    "ru": "Предчувствие",
    "en": "The Foreboding",
    "it": "Il presentimento"
   }
  },
  {
   "id": "horizonte",
   "repo": "horizonte",
   "title": "Сияющий горизонт",
   "lang": "ru",
   "author": "Роберт Фадер",
   "accent": "#ee9a5c",
   "place": {
    "es": "Un búnker después de la catástrofe",
    "ru": "Бункер после катастрофы",
    "en": "A bunker after the catastrophe",
    "it": "Un bunker dopo la catastrofe"
   },
   "blurb": {
    "es": "Después de la catástrofe nuclear, el mundo se quedó callado. Oxana vive en un búnker y canta para unas paredes de hormigón cubiertas con las partituras de su marido.",
    "ru": "После ядерной катастрофы мир замолчал. Оксана живёт в бункере и поёт для бетонных стен, покрытых нотами мужа.",
    "en": "After the nuclear catastrophe, the world fell silent. Oxana lives in a bunker and sings to concrete walls covered in her husband's sheet music.",
    "it": "Dopo la catastrofe nucleare, il mondo è rimasto in silenzio. Oxana vive in un bunker e canta per pareti di cemento coperte dagli spartiti di suo marito."
   },
   "kind": {
    "es": "Las canciones de Oxana, de la novela musical",
    "ru": "Песни Оксаны из романа-мюзикла",
    "en": "Oxana's songs from the musical novel",
    "it": "Le canzoni di Oxana, dal romanzo musicale"
   },
   "discs": [
    {
     "name": {
      "es": "Сияющий горизонт",
      "ru": "Сияющий горизонт",
      "en": "Сияющий горизонт",
      "it": "Сияющий горизонт"
     },
     "cover": "img/mundos/horizonte.jpg",
     "tracks": [
      {
       "t": "Душа в бункере",
       "src": "https://luisfader.github.io/horizonte/audio/01-dusha-v-bunkere.mp3",
       "d": "3:09",
       "s": "Бункер",
       "v": "Оксана",
       "ly": 1
      },
      {
       "t": "Прощай, плохая зима",
       "src": "https://luisfader.github.io/horizonte/audio/06-proshchaj-plohaya-zima.mp3",
       "d": "2:26",
       "s": "Выход из бункера",
       "v": "Оксана",
       "ly": 1
      },
      {
       "t": "Дождь любви",
       "src": "https://luisfader.github.io/horizonte/audio/02-dozhd-lyubvi.mp3",
       "d": "2:38",
       "s": "Помост среди руин · фонтаны Некрологии",
       "v": "Оксана",
       "ly": 1
      },
      {
       "t": "Грязные грёзы",
       "src": "https://luisfader.github.io/horizonte/audio/13-gryaznye-gryozy.mp3",
       "d": "3:44",
       "s": "Конкурс на помосте среди руин",
       "v": "Марта",
       "ly": 1
      },
      {
       "t": "Ядерный взрыв",
       "src": "https://luisfader.github.io/horizonte/audio/08-tvoya-zadnica.mp3",
       "d": "2:11",
       "s": "Конкурс на помосте среди руин",
       "v": "Таракан",
       "ly": 1
      },
      {
       "t": "Где кончается пустыня",
       "src": "https://luisfader.github.io/horizonte/audio/18-gde-konchaetsya-pustynya.mp3",
       "d": "3:32",
       "s": "В «Москвиче», по дороге в Некрологию",
       "v": "Оксана",
       "ly": 1
      },
      {
       "t": "Завтра будет лучше",
       "src": "https://luisfader.github.io/horizonte/audio/15-zavtra-budet-luchshe.mp3",
       "d": "3:48",
       "s": "Дорога через пустыню",
       "v": "Оксана",
       "ly": 1
      },
      {
       "t": "Пока что про себя",
       "src": "https://luisfader.github.io/horizonte/audio/11-poka-chto-pro-sebya.mp3",
       "d": "3:05",
       "s": "Тихая комната",
       "v": "Оксана (молча)",
       "ly": 1
      },
      {
       "t": "Положим ключи",
       "src": "https://luisfader.github.io/horizonte/audio/16-polozhim-klyuchi.mp3",
       "d": "3:58",
       "s": "Барак охладителей",
       "v": "Тёма и охладители",
       "ly": 1
      },
      {
       "t": "Предчувствие",
       "src": "https://luisfader.github.io/horizonte/audio/12-predchuvstvie.mp3",
       "d": "2:32",
       "s": "Ночь у колоннады · костёр Проекта R",
       "v": "Наталья (виолончель)"
      },
      {
       "t": "Она не дышит",
       "src": "https://luisfader.github.io/horizonte/audio/19-ona-ne-dyshit.mp3",
       "d": "3:47",
       "s": "Площадь фонтанов, второй день",
       "v": "Оксана",
       "ly": 1
      },
      {
       "t": "О чём мы мечтаем",
       "src": "https://luisfader.github.io/horizonte/audio/17-o-chyom-my-mechtaem.mp3",
       "d": "3:48",
       "s": "У фонтана, вторая ночь",
       "v": "Оксана",
       "ly": 1
      },
      {
       "t": "Завтра будет дождь",
       "src": "https://luisfader.github.io/horizonte/audio/03-zavtra-budet-dozhd.mp3",
       "d": "4:12",
       "s": "Финал конкурса «Сияющий горизонт»",
       "v": "Алексей и Наталья",
       "ly": 1
      },
      {
       "t": "Завтра будет дождь (Оксана и Наталья)",
       "src": "https://luisfader.github.io/horizonte/audio/14-zavtra-budet-dozhd-oksana.mp3",
       "d": "3:33",
       "s": "Песня для Миши — авторская версия",
       "v": "Оксана и Наталья",
       "ly": 1
      },
      {
       "t": "Мир твой",
       "src": "https://luisfader.github.io/horizonte/audio/05-mir-tvoj.mp3",
       "d": "2:59",
       "s": "Дорога сквозь пепел",
       "v": "Оксана",
       "ly": 1
      },
      {
       "t": "Шёлковый рассвет",
       "src": "https://luisfader.github.io/horizonte/audio/09-shyolkovyj-rassvet.mp3",
       "d": "3:18",
       "s": "Осада в высохшем русле",
       "v": "Оксана и Наталья",
       "ly": 1
      },
      {
       "t": "За краем тьмы",
       "src": "https://luisfader.github.io/horizonte/audio/04-za-kraem-tmy.mp3",
       "d": "3:13",
       "s": "Костёр в пустыне",
       "v": "Оксана и Проект R",
       "ly": 1
      },
      {
       "t": "Акварельные облака",
       "src": "https://luisfader.github.io/horizonte/audio/07-akvarelnye-oblaka.mp3",
       "d": "2:57",
       "s": "Дорога на северо-запад",
       "v": "Оксана",
       "ly": 1
      },
      {
       "t": "Сияющий горизонт",
       "src": "https://luisfader.github.io/horizonte/audio/10-siyayushchij-gorizont.mp3",
       "d": "3:18",
       "s": "У ворот бирюзовой крепости",
       "v": "Оксана",
       "ly": 1
      }
     ],
     "pending": 0,
     "mood": "MEAFFEELFMLALLEFFEE",
     "voice": "SSSSSSSSSiSSSSSSSSS"
    }
   ],
   "tr": {
    "es": "El horizonte brillante",
    "en": "The Shining Horizon",
    "it": "L'orizzonte splendente"
   }
  },
  {
   "id": "volny",
   "repo": "volny",
   "title": "Волны любви",
   "lang": "ru",
   "author": "Роберт Фадер",
   "accent": "#c99ae0",
   "place": {
    "es": "Sinea y Verdegrado",
    "ru": "Синея и Вердеград",
    "en": "Sinea and Verdegrad",
    "it": "Sinea e Verdegrado"
   },
   "blurb": {
    "es": "Siete novelas y su música. En «Волны любви», todo empieza con un encuentro en un café de Sinea, y de un simple dibujo sale un zorro que vuelve el mundo un poco mágico. En «Крепость в полумраке», Luis viaja por primera vez a casa de Natalia, en la vieja Verdegrado, donde una fortaleza antigua despierta entre sombras. En «Город без улыбок», Natalia vuelve a Sinea y encuentra un pueblo donde está prohibido sonreír. En «Нарисованный мир», el zorro se va de vacaciones al mundo de los dibujos, y Natalia tiene que cruzar una puerta dibujada con tiza para salvar una ciudad donde los que están solos se vuelven de piedra. En «В четыре руки», durante el carnaval de Madrid, a las tres de la mañana un piano empieza a sonar a cuatro manos, y al lado de Natalia está sentado Luis, vivo, mientras ella lleve puesta la máscara. En «Паутина разочарования», una noche de luna llena aparecen frente a Sinea cuatro portaaviones sin luces ni banderas, y aunque ya son las ocho de la mañana, sobre la ciudad sigue siendo de noche. Pronto aparecerá otra novela, «Встреча с самой собой»; su música ya suena acá.",
    "ru": "Семь романов и их музыка. В «Волнах любви» всё начинается со встречи в маленьком кафе Синеи, а из простого рисунка появляется лис, и мир становится чуть волшебнее. В «Крепости в полумраке» Луис впервые едет к Наталье домой, в старинный Вердеград, где в тенях просыпается древняя крепость. В «Городе без улыбок» Наталья возвращается в Синею и находит город, в котором запрещено улыбаться. В «Нарисованном мире» лис уходит в отпуск в мир рисунков, а Наталье приходится пройти через дверь, нарисованную мелом, чтобы спасти город, где одинокие люди превращаются в камень. В «В четыре руки», в карнавальную ночь в Мадриде, в три часа рояль начинает звучать в четыре руки, и рядом с Натальей сидит Луис — живой, пока на ней маска. В «Паутине разочарования» в лунную ночь у Синеи появляются четыре авианосца без огней и флагов — и даже в восемь утра над городом всё ещё ночь. Скоро выйдет ещё один роман, «Встреча с самой собой», а его музыка уже звучит здесь.",
    "en": "Seven novels and their music. In «Волны любви» it all begins with a meeting in a small café in Sinea, and a fox steps out of a simple drawing and makes the world a little magical. In «Крепость в полумраке» Luis travels to Natalia's home for the first time, in old Verdegrad, where an ancient fortress wakes among the shadows. In «Город без улыбок» Natalia returns to Sinea and finds a town where smiling is forbidden. In «Нарисованный мир» the fox goes on holiday into the world of drawings, and Natalia must step through a door drawn in chalk to save a town where lonely people turn to stone. In «В четыре руки», on a carnival night in Madrid, at three in the morning a piano starts playing four-handed, and Luis is sitting beside Natalia, alive, for as long as she wears the mask. In «Паутина разочарования», on a full-moon night four aircraft carriers with no lights or flags appear off Sinea, and even at eight in the morning it is still night over the town. Another novel, «Встреча с самой собой», is coming soon; its music is already here.",
    "it": "Sette romanzi e la loro musica. In «Волны любви» tutto comincia con un incontro in un piccolo caffè di Sinea, e da un semplice disegno esce una volpe che rende il mondo un po' magico. In «Крепость в полумраке» Luis va per la prima volta a casa di Natalia, nella vecchia Verdegrado, dove un'antica fortezza si risveglia tra le ombre. In «Город без улыбок» Natalia torna a Sinea e trova una città dove è vietato sorridere. In «Нарисованный мир» la volpe va in vacanza nel mondo dei disegni, e Natalia deve attraversare una porta disegnata col gesso per salvare una città dove chi è solo diventa di pietra. In «В четыре руки», in una notte di carnevale a Madrid, alle tre un pianoforte comincia a suonare a quattro mani, e accanto a Natalia siede Luis, vivo, finché lei porta la maschera. In «Паутина разочарования», in una notte di luna piena compaiono davanti a Sinea quattro portaerei senza luci né bandiere, e anche alle otto del mattino sulla città è ancora notte. Presto uscirà un altro romanzo, «Встреча с самой собой»; la sua musica è già qui."
   },
   "kind": {
    "es": "Música y canciones de las siete novelas",
    "ru": "Музыка и песни всех семи романов",
    "en": "Music and songs from all seven novels",
    "it": "Musica e canzoni dei sette romanzi"
   },
   "discs": [
    {
     "name": {
      "es": "Волны любви",
      "ru": "Волны любви",
      "en": "Волны любви",
      "it": "Волны любви"
     },
     "cover": "img/mundos/volny-lyubvi.jpg",
     "tracks": [
      {
       "t": "Глубина любви",
       "src": "https://luisfader.github.io/volny/audio/15-glubina-lyubvi.mp3",
       "d": "3:05",
       "s": "Неподвижный поцелуй"
      },
      {
       "t": "Дождь",
       "src": "https://luisfader.github.io/volny/audio/13-dozhd.mp3",
       "d": "2:56",
       "s": "Дождь разлада"
      },
      {
       "t": "Волны любви",
       "src": "https://luisfader.github.io/volny/audio/05-volny-lyubvi.mp3",
       "d": "2:34",
       "s": "Тишина, в которой рождается свет"
      },
      {
       "t": "Судьба",
       "src": "https://luisfader.github.io/volny/audio/06-sudba.mp3",
       "d": "3:03",
       "s": "Башня любви",
       "ly": 1
      },
      {
       "t": "Misterio en tus lágrimas",
       "src": "audio/volny-lyubvi/misterio-en-tus-lagrimas.mp3",
       "d": "3:09"
      },
      {
       "t": "Noche profunda",
       "src": "audio/volny-lyubvi/noche-profunda.mp3",
       "d": "4:25"
      },
      {
       "t": "Abrazos de cristal",
       "src": "audio/volny-lyubvi/abrazos-de-cristal.mp3",
       "d": "2:50"
      },
      {
       "t": "Шарф вместо шпаги",
       "src": "audio/volny-lyubvi/sharf-vmesto-shpagi.mp3",
       "d": "2:58",
       "ly": 1,
       "up": "2026-12-23T20:30:00Z"
      },
      {
       "t": "Ложки не звенят",
       "src": "audio/volny-lyubvi/lozhki-ne-zvenyat.mp3",
       "d": "3:06",
       "ly": 1,
       "up": "2026-12-23T20:34:17Z"
      }
     ],
     "pending": 0,
     "mood": "ALAMMLAAA",
     "voice": "iiiSiiiSS"
    },
    {
     "name": {
      "es": "Крепость в полумраке",
      "ru": "Крепость в полумраке",
      "en": "Крепость в полумраке",
      "it": "Крепость в полумраке"
     },
     "cover": "img/mundos/volny.jpg",
     "tracks": [
      {
       "t": "Вердеград",
       "src": "https://luisfader.github.io/volny/audio/01-verdegrad.mp3",
       "d": "3:38",
       "s": "Дорога в Вердеград"
      },
      {
       "t": "Зелёная тайна",
       "src": "https://luisfader.github.io/volny/audio/02-zelyonaya-tajna.mp3",
       "d": "2:26",
       "s": "Легенда о старой крепости"
      },
      {
       "t": "Крепость в полумраке",
       "src": "https://luisfader.github.io/volny/audio/03-krepost-v-polumrake.mp3",
       "d": "2:57",
       "s": "Просьба Натальи"
      },
      {
       "t": "Таинственный полумрак",
       "src": "https://luisfader.github.io/volny/audio/04-tainstvennyj-polumrak.mp3",
       "d": "2:58",
       "s": "Город под тенями"
      },
      {
       "t": "Волны любви",
       "src": "https://luisfader.github.io/volny/audio/19-volny-lyubvi-pesnya.mp3",
       "d": "3:35",
       "s": "Волны над площадью",
       "ly": 1
      },
      {
       "t": "Прикосновение истины",
       "src": "https://luisfader.github.io/volny/audio/07-prikosnovenie-istiny.mp3",
       "d": "3:07",
       "s": "Музыка, которая открывает дорогу слову"
      },
      {
       "t": "Танцуй со мной под луной",
       "src": "https://luisfader.github.io/volny/audio/08-tancuj-so-mnoj.mp3",
       "d": "4:19",
       "s": "Танец в гостиной",
       "ly": 1
      },
      {
       "t": "Гимн Вердеграда",
       "src": "https://luisfader.github.io/volny/audio/09-gimn-verdegrada.mp3",
       "d": "3:08",
       "s": "Город поднимается"
      },
      {
       "t": "Слышишь меня?",
       "src": "https://luisfader.github.io/volny/audio/10-slyshish-menya.mp3",
       "d": "4:42",
       "s": "Мелодия, которая нашла дорогу",
       "ly": 1
      },
      {
       "t": "Помнишь?",
       "src": "https://luisfader.github.io/volny/audio/11-pomnish.mp3",
       "d": "3:30",
       "s": "Маленькие островки",
       "ly": 1
      },
      {
       "t": "Тетрадь",
       "src": "https://luisfader.github.io/volny/audio/18-tetrad.mp3",
       "d": "4:03",
       "s": "Тетрадь на полу",
       "ly": 1
      },
      {
       "t": "Моя Вселенная",
       "src": "https://luisfader.github.io/volny/audio/12-moya-vselennaya.mp3",
       "d": "2:20",
       "s": "Прощание над тетрадью",
       "ly": 1
      },
      {
       "t": "Это не прощание",
       "src": "https://luisfader.github.io/volny/audio/20-eto-ne-proshchanie.mp3",
       "d": "4:18",
       "s": "Прощание над тетрадью",
       "ly": 1
      },
      {
       "t": "Тайный дождь",
       "src": "https://luisfader.github.io/volny/audio/14-tajnyj-dozhd.mp3",
       "d": "2:43",
       "s": "Песня из окна под дождём",
       "ly": 1
      },
      {
       "t": "Волны остались",
       "src": "https://luisfader.github.io/volny/audio/16-volny-ostalis.mp3",
       "d": "4:33",
       "s": "Утро. Финал",
       "ly": 1
      },
      {
       "t": "Двое из электрички",
       "src": "audio/volny-krepost-v-polumrake/21-dvoe-iz-elektrichki.mp3",
       "d": "3:35",
       "ly": 1,
       "up": "2026-12-23T20:34:18Z"
      }
     ],
     "pending": 0,
     "mood": "EMMMAMAFMLLLLLEL",
     "voice": "iiiiSiSiSSSSSSSS"
    },
    {
     "name": {
      "es": "Город без улыбок",
      "ru": "Город без улыбок",
      "en": "Город без улыбок",
      "it": "Город без улыбок"
     },
     "cover": "img/mundos/volny-gorod-bez-ulybok.jpg",
     "tracks": [
      {
       "t": "Однажды мы поедем к морю",
       "src": "audio/volny-gorod-bez-ulybok/09-odnazhdy-my-poedem-k-moryu.mp3",
       "d": "3:25",
       "ly": 1
      },
      {
       "t": "Город без улыбок",
       "src": "audio/volny-gorod-bez-ulybok/03-gorod-bez-ulybok.mp3",
       "d": "2:31",
       "ly": 1
      },
      {
       "t": "Улыбнись",
       "src": "https://luisfader.github.io/podcasts/novels/volny-lyubvi-gorod-bez-ulybok/music/02-ulybnis.mp3",
       "d": "4:18",
       "ly": 1
      },
      {
       "t": "Три ноты",
       "src": "https://luisfader.github.io/podcasts/novels/volny-lyubvi-gorod-bez-ulybok/music/01-tri-noty.mp3",
       "d": "3:47",
       "ly": 1
      },
      {
       "t": "Русалка в обелиске",
       "src": "audio/volny-gorod-bez-ulybok/04-rusalka-v-obeliske.mp3",
       "d": "3:29",
       "ly": 1
      },
      {
       "t": "Улыбаюсь без страха",
       "src": "audio/volny-gorod-bez-ulybok/06-ulybayus-bez-strakha.mp3",
       "d": "2:47",
       "ly": 1
      },
      {
       "t": "Я твоя",
       "src": "audio/volny-gorod-bez-ulybok/08-ya-tvoya.mp3",
       "d": "4:17",
       "ly": 1
      },
      {
       "t": "Подарок",
       "src": "audio/volny-gorod-bez-ulybok/07-podarok.mp3",
       "d": "2:45"
      },
      {
       "t": "Доброе утро, Синея",
       "src": "audio/volny-gorod-bez-ulybok/05-dobroe-utro-sineya.mp3",
       "d": "3:21",
       "ly": 1
      },
      {
       "t": "Звон без колоколов",
       "src": "audio/volny-gorod-bez-ulybok/10-zvon-bez-kolokolov.mp3",
       "d": "3:28",
       "ly": 1
      },
      {
       "t": "Золотая нить",
       "src": "audio/volny-gorod-bez-ulybok/11-zolotaya-nit.mp3",
       "d": "3:49",
       "ly": 1
      },
      {
       "t": "Столько любви",
       "src": "https://luisfader.github.io/volny/audio/17-stolko-lyubvi.mp3",
       "d": "3:58",
       "ly": 1
      },
      {
       "t": "Немного — это много",
       "src": "audio/volny-gorod-bez-ulybok/12-nemnogo-eto-mnogo.mp3",
       "d": "2:41",
       "ly": 1,
       "up": "2026-12-23T20:31:00Z"
      },
      {
       "t": "Два шарика лаванды",
       "src": "audio/volny-gorod-bez-ulybok/13-dva-sharika-lavandy.mp3",
       "d": "2:17",
       "ly": 1,
       "up": "2026-12-23T20:34:19Z"
      },
      {
       "t": "Мост на последней странице",
       "src": "audio/volny-gorod-bez-ulybok/14-most-na-poslednej-stranitse.mp3",
       "d": "3:20",
       "ly": 1,
       "up": "2026-12-23T20:34:20Z"
      }
     ],
     "pending": 0,
     "mood": "LEELMELAEEAAEEL",
     "voice": "SSSSSSSiSSSSSSS"
    },
    {
     "name": {
      "es": "Нарисованный мир",
      "ru": "Нарисованный мир",
      "en": "Нарисованный мир",
      "it": "Нарисованный мир"
     },
     "cover": "img/mundos/volny-narisovannyj-mir.jpg",
     "tracks": [
      {
       "t": "Нарисованный мир",
       "src": "audio/volny-narisovannyj-mir/01-narisovannyj-mir.mp3",
       "d": "3:46",
       "ly": 1
      },
      {
       "t": "Одиночество — гость",
       "src": "audio/volny-narisovannyj-mir/02-odinochestvo-gost.mp3",
       "d": "4:14",
       "ly": 1
      },
      {
       "t": "Нарисованные миражи",
       "src": "audio/volny-narisovannyj-mir/03-narisovannye-mirazhi.mp3",
       "d": "3:37",
       "ly": 1
      },
      {
       "t": "Миражи",
       "src": "audio/volny-narisovannyj-mir/04-mirazhi.mp3",
       "d": "2:58"
      },
      {
       "t": "Каменный сон",
       "src": "audio/volny-narisovannyj-mir/05-kamennyj-son.mp3",
       "d": "4:27",
       "ly": 1
      },
      {
       "t": "Дорисуй",
       "src": "audio/volny-narisovannyj-mir/06-dorisuj.mp3",
       "d": "2:55",
       "ly": 1
      },
      {
       "t": "Скажите ей",
       "src": "audio/volny-narisovannyj-mir/07-skazhite-ej.mp3",
       "d": "4:11",
       "ly": 1
      },
      {
       "t": "Беги",
       "src": "audio/volny-narisovannyj-mir/08-begi.mp3",
       "up": "2026-12-03T05:08:30Z",
       "d": "3:23",
       "ly": 1
      },
      {
       "t": "Бури сердца",
       "src": "audio/volny-narisovannyj-mir/09-buri-serdca.mp3",
       "up": "2026-12-04T05:27:28Z",
       "d": "2:49"
      },
      {
       "t": "Чашка с незабудками",
       "src": "audio/volny-narisovannyj-mir/10-chashka-s-nezabudkami.mp3",
       "d": "2:57",
       "ly": 1,
       "up": "2026-12-23T20:32:00Z"
      },
      {
       "t": "Имя для звезды",
       "src": "audio/volny-narisovannyj-mir/11-imya-dlya-zvezdy.mp3",
       "d": "2:42",
       "ly": 1,
       "up": "2026-12-23T20:33:00Z"
      },
      {
       "t": "Рисунок под дождём",
       "src": "audio/volny-narisovannyj-mir/12-risunok-pod-dozhdyom.mp3",
       "d": "3:24",
       "ly": 1,
       "up": "2026-12-23T20:34:21Z"
      }
     ],
     "pending": 0,
     "mood": "ELAMLELFFLLL",
     "voice": "SSSiSSSSiSSS"
    },
    {
     "name": {
      "es": "В четыре руки",
      "ru": "В четыре руки",
      "en": "В четыре руки",
      "it": "В четыре руки"
     },
     "cover": "img/mundos/volny-v-chetyre-ruki.jpg",
     "tracks": [
      {
       "t": "В четыре руки",
       "src": "audio/volny-v-chetyre-ruki/01-v-chetyre-ruki.mp3",
       "d": "3:33",
       "ly": 1
      },
      {
       "t": "Одно сердце",
       "src": "audio/volny-v-chetyre-ruki/02-odno-serdce.mp3",
       "d": "3:19",
       "ly": 1
      },
      {
       "t": "Маска сладкого обмана",
       "src": "audio/volny-v-chetyre-ruki/03-maska-sladkogo-obmana.mp3",
       "d": "3:07",
       "ly": 1
      },
      {
       "t": "Весна после вьюги",
       "src": "audio/volny-v-chetyre-ruki/04-vesna-posle-vyugi.mp3",
       "d": "3:12",
       "ly": 1
      },
      {
       "t": "Семь огней",
       "src": "audio/volny-v-chetyre-ruki/05-sem-ognej.mp3",
       "d": "3:11",
       "ly": 1
      },
      {
       "t": "В четыре руки (фортепиано)",
       "src": "audio/volny-v-chetyre-ruki/06-v-chetyre-ruki-fortepiano.mp3",
       "d": "2:41"
      },
      {
       "t": "Боль и любовь во мне",
       "src": "audio/volny-v-chetyre-ruki/07-bol-i-lyubov-vo-mne.mp3",
       "d": "3:24",
       "ly": 1
      },
      {
       "t": "Боль и любовь во мне (фортепиано)",
       "src": "audio/volny-v-chetyre-ruki/08-bol-i-lyubov-vo-mne-fortepiano.mp3",
       "d": "2:43"
      },
      {
       "t": "Наши мгновения",
       "src": "audio/volny-v-chetyre-ruki/09-nashi-mgnoveniya-final.mp3",
       "d": "2:45",
       "ly": 1
      },
      {
       "t": "Тайна твоих нот",
       "src": "audio/volny-v-chetyre-ruki/10-tajna-tvoih-not.mp3",
       "d": "3:44",
       "ly": 1
      },
      {
       "t": "Одна строка",
       "src": "audio/volny-v-chetyre-ruki/11-odna-stroka.mp3",
       "d": "4:22",
       "ly": 1
      },
      {
       "t": "Перламутровая пуговица",
       "src": "audio/volny-v-chetyre-ruki/12-perlamutrovaya-pugovitsa.mp3",
       "d": "2:50",
       "ly": 1,
       "up": "2026-12-23T20:34:00Z"
      },
      {
       "t": "Я сказала «никто»",
       "src": "audio/volny-v-chetyre-ruki/13-ya-skazala-nikto.mp3",
       "d": "3:04",
       "ly": 1,
       "up": "2026-12-23T20:34:22Z"
      }
     ],
     "pending": 0,
     "mood": "AAMEMALLAMAAA",
     "voice": "SSSSSiSiSSSSS"
    },
    {
     "name": {
      "es": "Паутина разочарования",
      "ru": "Паутина разочарования",
      "en": "Паутина разочарования",
      "it": "Паутина разочарования"
     },
     "cover": "img/mundos/volny-pautina-razocharovaniya.jpg",
     "tracks": [
      {
       "t": "Паутина разочарования",
       "src": "audio/volny-pautina-razocharovaniya/01-pautina-razocharovaniya.mp3",
       "d": "4:19",
       "ly": 1,
       "up": "2026-12-05T20:33:58Z"
      },
      {
       "t": "Зов",
       "src": "audio/volny-pautina-razocharovaniya/02-zov.mp3",
       "d": "2:34",
       "nolast": 1
      },
      {
       "t": "Я стану утром",
       "src": "audio/volny-pautina-razocharovaniya/03-ya-stanu-utrom.mp3",
       "d": "3:47",
       "up": "2026-12-06T18:45:00Z"
      },
      {
       "t": "Львы на холмах",
       "src": "audio/volny-pautina-razocharovaniya/04-lvy-na-holmah.mp3",
       "d": "2:33",
       "ly": 1,
       "up": "2026-12-11T04:55:00Z"
      },
      {
       "t": "За что я люблю тебя",
       "src": "audio/volny-pautina-razocharovaniya/05-za-chto-ya-lyublyu-tebya.mp3",
       "d": "3:00",
       "ly": 1,
       "up": "2026-12-11T04:55:00Z"
      },
      {
       "t": "В тебе целая вселенная",
       "src": "audio/volny-pautina-razocharovaniya/06-v-tebe-celaya-vselennaya.mp3",
       "d": "3:28",
       "up": "2026-12-18T13:30:00Z"
      },
      {
       "t": "Ты — моя волна",
       "src": "audio/volny-pautina-razocharovaniya/07-ty-moya-volna.mp3",
       "d": "2:42",
       "up": "2026-12-18T14:30:00Z"
      },
      {
       "t": "Волны над Синеей",
       "src": "audio/volny-pautina-razocharovaniya/08-volny-nad-sineej.mp3",
       "d": "3:26",
       "ly": 1,
       "up": "2026-12-19T19:20:00Z"
      },
      {
       "t": "Четвёртая нить",
       "src": "audio/volny-pautina-razocharovaniya/09-chetvyortaya-nit.mp3",
       "d": "2:26",
       "ly": 1,
       "up": "2026-12-23T20:35:00Z"
      }
     ],
     "pending": 0,
     "mood": "MMEFAAFMF",
     "voice": "SiSSSSSSS",
     "released": "2026-12-05"
    },
    {
     "name": {
      "es": "Встреча с самой собой",
      "ru": "Встреча с самой собой",
      "en": "Встреча с самой собой",
      "it": "Встреча с самой собой"
     },
     "cover": "img/mundos/volny-vstrecha.jpg",
     "tracks": [
      {
       "t": "Шесть двадцать",
       "src": "audio/volny-novye-pesni/shest-dvadtsat.mp3",
       "d": "3:30",
       "ly": 1,
       "up": "2026-12-23T20:37:28Z"
      },
      {
       "t": "Расстроенный рояль",
       "src": "audio/volny-novye-pesni/rasstroennyj-royal.mp3",
       "d": "3:12",
       "ly": 1,
       "up": "2026-12-23T20:37:28Z"
      },
      {
       "t": "Витрина без меня",
       "src": "audio/volny-novye-pesni/vitrina-bez-menya.mp3",
       "d": "2:50",
       "ly": 1,
       "up": "2026-12-23T20:37:28Z"
      },
      {
       "t": "Стена, которая поёт",
       "src": "audio/volny-novye-pesni/stena-kotoraya-poyot.mp3",
       "d": "3:22",
       "ly": 1,
       "up": "2026-12-23T20:37:28Z"
      },
      {
       "t": "Тишина на двоих",
       "src": "audio/volny-pautina-razocharovaniya/10-tishina-na-dvoih.mp3",
       "d": "3:17",
       "ly": 1,
       "up": "2026-12-23T20:36:00Z"
      },
      {
       "t": "Третий этаж",
       "src": "audio/volny-pautina-razocharovaniya/11-tretij-etazh.mp3",
       "d": "3:05",
       "ly": 1,
       "up": "2026-12-23T20:37:00Z"
      },
      {
       "t": "Ваниль и железо",
       "src": "audio/volny-labirint-zabveniya/01-vanil-i-zhelezo.mp3",
       "d": "3:08",
       "ly": 1,
       "up": "2026-12-23T20:34:23Z"
      },
      {
       "t": "Меня",
       "src": "audio/volny-novye-pesni/menya.mp3",
       "d": "2:59",
       "ly": 1,
       "up": "2026-12-24T22:58:41Z"
      },
      {
       "t": "Буквы на стекле",
       "src": "audio/volny-novye-pesni/bukvy-na-stekle.mp3",
       "d": "3:16",
       "ly": 1,
       "up": "2026-12-24T23:23:22Z"
      }
     ],
     "pending": 0,
     "mood": "MEFEAEMEE",
     "voice": "SSSSSSSSS",
     "released": "2026-12-23"
    }
   ],
   "tr": {
    "es": "Olas de amor · la saga",
    "ru": "Цикл романов",
    "en": "Waves of Love · the saga",
    "it": "Onde d'amore · la saga"
   }
  },
  {
   "id": "predchuvstvie",
   "repo": "predchuvstvie",
   "title": "Предчувствие",
   "lang": "ru",
   "author": "Роберт Фадер",
   "accent": "#d9893b",
   "place": {
    "es": "Las Tierras Baldías",
    "ru": "Пустоши",
    "en": "The Wastelands",
    "it": "Le Terre Desolate"
   },
   "blurb": {
    "es": "Después de la catástrofe, Robert recorre las ruinas en una moto vieja y levanta «Nuestra Utopía», una fortaleza donde los sobrevivientes intentan vivir sin miedo ni codicia. Temporada tras temporada, la fortaleza resiste a los salvajes, a las intrigas de Necrología, a los ejércitos de acero de las potencias que sobrevivieron a la Guerra y a los tanques que salen del mar, mientras Robert, la violonchelista Natalia, Luis y Oxana se aman, se traicionan y vuelven a encontrarse.",
    "ru": "После глобальной катастрофы Роберт едет на старом мотоцикле по руинам и строит «Нашу Утопию» — крепость, где выжившие пытаются жить без страха и жадности. Сезон за сезоном крепость выстаивает против дикарей, интриг Некрологии, стальных армий держав, уцелевших в Войне, и танков, выходящих из моря, а Роберт, виолончелистка Наталья, Луис и Оксана любят, предают и снова находят друг друга.",
    "en": "After the global catastrophe, Robert rides an old motorbike through the ruins and builds «Our Utopia», a fortress where the survivors try to live without fear or greed. Season after season, the fortress holds out against the savages, the schemes of Necrology, the steel armies of the powers that survived the War and the tanks that rise from the sea, while Robert, the cellist Natalia, Luis and Oksana love, betray and find each other again.",
    "it": "Dopo la catastrofe, Robert attraversa le rovine su una vecchia moto e costruisce «La nostra Utopia», una fortezza dove i sopravvissuti cercano di vivere senza paura né avidità. Stagione dopo stagione, la fortezza resiste ai selvaggi, agli intrighi di Necrologia, agli eserciti d'acciaio delle potenze sopravvissute alla Guerra e ai carri armati che escono dal mare, mentre Robert, la violoncellista Natalia, Luis e Oksana si amano, si tradiscono e tornano a ritrovarsi."
   },
   "kind": {
    "es": "Música instrumental y canciones de todas las temporadas de la novela",
    "ru": "Инструментальная музыка и песни всех сезонов романа",
    "en": "Instrumental music and songs from every season of the novel",
    "it": "Musica strumentale e canzoni di tutte le stagioni del romanzo"
   },
   "discs": [
    {
     "name": {
      "es": "Предчувствие",
      "ru": "Предчувствие",
      "en": "Предчувствие",
      "it": "Предчувствие"
     },
     "cover": "img/mundos/predchuvstvie.jpg",
     "tracks": [
      {
       "t": "Ты — моя крепость",
       "src": "audio/predchuvstvie/ty-moya-krepost.mp3",
       "d": "3:34",
       "s": "Песня Оксаны",
       "ly": 1,
       "lyt": [
        "es",
        "en"
       ]
      },
      {
       "t": "В пустыне",
       "src": "https://luisfader.github.io/predchuvstvie/audio/01-v-pustyne.mp3",
       "d": "3:07",
       "s": "Изгнанная Наталья одна в пустыне"
      },
      {
       "t": "Простые смертные",
       "src": "https://luisfader.github.io/predchuvstvie/audio/02-prostye-smertnye.mp3",
       "d": "2:17",
       "s": "Стальные ангелы и бумажные перемирия"
      },
      {
       "t": "Мы вернёмся",
       "src": "https://luisfader.github.io/predchuvstvie/audio/03-my-vernyomsya.mp3",
       "d": "4:02",
       "s": "Возвращение"
      },
      {
       "t": "Обещание любви (Вечерняя магия)",
       "src": "https://luisfader.github.io/predchuvstvie/audio/04-obeshchanie-lyubvi.mp3",
       "d": "2:30",
       "s": "Бункер забытых писем"
      },
      {
       "t": "Облака на горизонте",
       "src": "https://luisfader.github.io/predchuvstvie/audio/05-oblaka-na-gorizonte.mp3",
       "d": "3:05",
       "s": "Ультиматум с небес"
      },
      {
       "t": "Справедливые",
       "src": "https://luisfader.github.io/predchuvstvie/audio/06-spravedlivye.mp3",
       "d": "3:24",
       "s": "Союз и Сила"
      },
      {
       "t": "Романтический хаос (Оксана)",
       "src": "https://luisfader.github.io/predchuvstvie/audio/07b-romanticheskij-haos-oksana.mp3",
       "d": "3:20",
       "s": "Игры власти и крови",
       "v": "Оксана",
       "ly": 1
      },
      {
       "t": "Романтический хаос",
       "src": "https://luisfader.github.io/predchuvstvie/audio/07-romanticheskij-haos.mp3",
       "d": "3:14",
       "s": "Падший ангел"
      },
      {
       "t": "Divino encanto",
       "src": "https://luisfader.github.io/predchuvstvie/audio/08-divino-encanto.mp3",
       "d": "3:33",
       "s": "Лучи страсти"
      },
      {
       "t": "Almas rebeldes",
       "src": "https://luisfader.github.io/predchuvstvie/audio/09-almas-rebeldes.mp3",
       "d": "4:17",
       "s": "Мощные удары"
      },
      {
       "t": "Motivación 38",
       "src": "https://luisfader.github.io/predchuvstvie/audio/10-motivacion-38.mp3",
       "d": "2:57",
       "s": "Голос скрипки и рёв стали"
      },
      {
       "t": "Empezar de nuevo",
       "src": "https://luisfader.github.io/predchuvstvie/audio/11-empezar-de-nuevo.mp3",
       "d": "3:54",
       "s": "Последний Совет"
      },
      {
       "t": "Страсти",
       "src": "audio/predchuvstvie/strasti.mp3",
       "d": "2:53"
      },
      {
       "t": "Страсти (Versión de combate)",
       "src": "audio/predchuvstvie/strasti-version-de-combate.mp3",
       "d": "2:18"
      },
      {
       "t": "Объятия душ",
       "src": "audio/predchuvstvie/obyatiya-dush.mp3",
       "up": "2026-12-15T07:20:00Z",
       "d": "4:51"
      },
      {
       "t": "Tu regreso",
       "src": "audio/predchuvstvie/tu-regreso.mp3",
       "up": "2026-12-20T12:00:00Z",
       "d": "3:20",
       "s": "Предчувствие 2.3"
      },
      {
       "t": "Ausente y presente",
       "src": "audio/predchuvstvie/ausente-y-presente.mp3",
       "up": "2026-12-20T12:00:00Z",
       "d": "3:55",
       "s": "Предчувствие 2.3"
      }
     ],
     "pending": 0,
     "mood": "AMMEAMFAAAFFEAFALL",
     "voice": "SiiiiiiSiiiiiiiiii"
    }
   ],
   "tr": {
    "es": "Presentimiento · todas las temporadas",
    "ru": "Все сезоны",
    "en": "Foreboding · every season",
    "it": "Presentimento · tutte le stagioni"
   }
  },
  {
   "id": "onde",
   "repo": "ondedamore",
   "title": "Onde d'amore",
   "lang": "it",
   "author": "Roberto Fader",
   "accent": "#72b9f2",
   "place": {
    "es": "Sinea",
    "ru": "Синея",
    "en": "Sinea",
    "it": "Sinea"
   },
   "blurb": {
    "es": "En Sinea todo empieza en un café chiquito: una mirada, un dibujo, una mano sobre la mesa, y el tiempo que se detiene. Es la misma historia de amor que «Волны любви», contada en italiano.",
    "ru": "В Синее всё начинается в маленьком кафе: взгляд, рисунок, рука на столе, и время останавливается. Это та же история любви, что и «Волны любви», только по-итальянски.",
    "en": "In Sinea it all begins in a tiny café: a glance, a drawing, a hand on the table, and time stands still. It is the same love story as «Волны любви», told in Italian.",
    "it": "A Sinea tutto comincia in un piccolo caffè: uno sguardo, un disegno, una mano sul tavolo, e il tempo che si ferma. È la stessa storia d'amore di «Волны любви», raccontata in italiano."
   },
   "kind": {
    "es": "La banda sonora en italiano, con escenas y letras",
    "ru": "Саундтрек на итальянском, со сценами и текстами песен",
    "en": "The Italian soundtrack, with scenes and lyrics",
    "it": "La colonna sonora in italiano, con scene e testi"
   },
   "discs": [
    {
     "name": {
      "es": "Onde d'amore",
      "ru": "Onde d'amore",
      "en": "Onde d'amore",
      "it": "Onde d'amore"
     },
     "cover": "img/mundos/ondedamore.jpg",
     "tracks": [
      {
       "t": "Ciao, amore",
       "src": "https://luisfader.github.io/ondedamore/audio/01-ciao-amore.mp3",
       "d": "4:15",
       "s": "Il caffè del centro"
      },
      {
       "t": "Cade la pioggia",
       "src": "https://luisfader.github.io/ondedamore/audio/02-cade-la-pioggia.mp3",
       "d": "3:28",
       "s": "La pioggia nera su Sinea"
      },
      {
       "t": "Il tocco della verità",
       "src": "https://luisfader.github.io/ondedamore/audio/03-il-tocco-della-verita.mp3",
       "d": "3:07",
       "s": "Sotto la Torre Esperanza"
      },
      {
       "t": "Verdegrado",
       "src": "https://luisfader.github.io/ondedamore/audio/04-verdegrado.mp3",
       "d": "3:38",
       "s": "L'autobus tra i boschi"
      },
      {
       "t": "Il destino",
       "src": "https://luisfader.github.io/ondedamore/audio/05-il-destino.mp3",
       "d": "3:17",
       "s": "Il pianoforte della nonna"
      },
      {
       "t": "Onde d'amore (tema)",
       "src": "https://luisfader.github.io/ondedamore/audio/06-onde-d-amore-tema.mp3",
       "d": "2:34",
       "s": "La melodia della notte"
      },
      {
       "t": "Il segreto verde",
       "src": "https://luisfader.github.io/ondedamore/audio/07-il-segreto-verde.mp3",
       "d": "2:26",
       "s": "I vecchi bastioni del parco"
      },
      {
       "t": "La vita è bella con te",
       "src": "https://luisfader.github.io/ondedamore/audio/08-la-vita-e-bella-con-te.mp3",
       "d": "3:53",
       "s": "Gli gnocchi in cucina"
      },
      {
       "t": "La fortezza nella penombra",
       "src": "https://luisfader.github.io/ondedamore/audio/09-la-fortezza-nella-penombra.mp3",
       "d": "2:57",
       "s": "Il pianoforte dopo cena"
      },
      {
       "t": "Penombra misteriosa",
       "src": "https://luisfader.github.io/ondedamore/audio/10-penombra-misteriosa.mp3",
       "d": "2:58",
       "s": "Il tetto sulla città dei fantasmi"
      },
      {
       "t": "Inno di Verdegrado",
       "src": "https://luisfader.github.io/ondedamore/audio/11-inno-di-verdegrado.mp3",
       "d": "3:08",
       "s": "Il pianoforte nel muro"
      },
      {
       "t": "Balla con me sotto la Luna",
       "src": "https://luisfader.github.io/ondedamore/audio/12-balla-con-me-sotto-la-luna.mp3",
       "d": "3:31",
       "s": "Il ballo in soggiorno",
       "ly": 1
      },
      {
       "t": "Controcorrente",
       "src": "https://luisfader.github.io/ondedamore/audio/13-controcorrente.mp3",
       "d": "2:48",
       "s": "L'autobus contro la fila dei fuggitivi",
       "ly": 1
      },
      {
       "t": "Mi senti?",
       "src": "https://luisfader.github.io/ondedamore/audio/14-mi-senti.mp3",
       "d": "4:37",
       "s": "L'autobus verso la fortezza nera",
       "ly": 1
      },
      {
       "t": "Ti ricordi?",
       "src": "https://luisfader.github.io/ondedamore/audio/15-ti-ricordi.mp3",
       "d": "3:26",
       "s": "Il quartiere vecchio si risveglia",
       "ly": 1
      },
      {
       "t": "Due parole potenti",
       "src": "https://luisfader.github.io/ondedamore/audio/16-due-parole-potenti.mp3",
       "d": "2:31",
       "s": "La tastiera giocattolo"
      },
      {
       "t": "Il quaderno",
       "src": "https://luisfader.github.io/ondedamore/audio/17-il-quaderno.mp3",
       "d": "4:22",
       "s": "Il quaderno sul pavimento",
       "ly": 1
      },
      {
       "t": "La pioggia",
       "src": "https://luisfader.github.io/ondedamore/audio/18-la-pioggia.mp3",
       "d": "2:56",
       "s": "La piazza vuota"
      },
      {
       "t": "Pioggia segreta",
       "src": "https://luisfader.github.io/ondedamore/audio/19-pioggia-segreta.mp3",
       "d": "2:32",
       "s": "La pioggia sulla piazza vuota",
       "ly": 1
      },
      {
       "t": "La profondità dell'amore",
       "src": "https://luisfader.github.io/ondedamore/audio/20-la-profondita-dell-amore.mp3",
       "d": "3:05",
       "s": "Il ponte di Sinea"
      }
     ],
     "pending": 0,
     "mood": "ALMEMEMAMMEAFFLELLLA",
     "voice": "SSiiSiiSiiiSSSSSSiSi"
    }
   ],
   "tr": {
    "es": "Ondas de amor",
    "ru": "Волны любви",
    "en": "Waves of Love"
   }
  },
  {
   "id": "ondas",
   "repo": "ondasdeamor",
   "title": "Ondas de amor",
   "lang": "es",
   "author": "Roberto Fader",
   "accent": "#f07ad0",
   "place": {
    "es": "Sinea, bajo la tormenta",
    "ru": "Синея, под грозой",
    "en": "Sinea, in the storm",
    "it": "Sinea, sotto il temporale"
   },
   "tr": {
    "ru": "Волны любви",
    "en": "Waves of Love",
    "it": "Onde d'amore"
   },
   "blurb": {
    "es": "En un café chiquito de Sinea, Natalia recibe un regalo de él: el dibujo de un zorro. Y del papel sale un zorro que habla con tonada mendocina. De ahí a la hora salvaje, a las parras de Mendoza y a una noche de tormenta. Las canciones de Natalia, esta vez en castellano.",
    "ru": "В маленьком кафе Синеи Наталья получает от него подарок — рисунок лиса. И с бумаги выходит лис, который говорит с мендосским акцентом. Дальше — дикий час, виноградники Мендосы и грозовая ночь. Песни Натальи, на этот раз на испанском.",
    "en": "In a tiny café in Sinea, Natalia gets a gift from him: a drawing of a fox. And out of the paper steps a fox who talks with a Mendoza accent. From there to the wild hour, the vineyards of Mendoza and a stormy night. Natalia's songs, this time in Spanish.",
    "it": "In un piccolo caffè di Sinea, Natalia riceve un regalo da lui: il disegno di una volpe. E dal foglio esce una volpe che parla con l'accento di Mendoza. Da lì all'ora selvaggia, alle vigne di Mendoza e a una notte di temporale. Le canzoni di Natalia, questa volta in spagnolo."
   },
   "kind": {
    "es": "Las canciones de Natalia en castellano",
    "ru": "Песни Натальи на испанском",
    "en": "Natalia's songs in Spanish",
    "it": "Le canzoni di Natalia in spagnolo"
   },
   "discs": [
    {
     "name": {
      "es": "Ondas de amor",
      "ru": "Ondas de amor",
      "en": "Ondas de amor",
      "it": "Ondas de amor"
     },
     "cover": "img/mundos/ondasdeamor.jpg",
     "tracks": [
      {
       "t": "Amor por las acequias",
       "src": "audio/ondasdeamor/amor-por-las-acequias.mp3",
       "d": "4:02",
       "s": "La primera noche en Mendoza, con los pies en la acequia",
       "ly": 1
      },
      {
       "t": "Olvidar",
       "src": "audio/ondasdeamor/olvidar.mp3",
       "d": "3:51",
       "s": "La despedida en la galería de la finca",
       "ly": 1
      },
      {
       "t": "En medio de la tormenta",
       "src": "audio/ondasdeamor/en-medio-de-la-tormenta.mp3",
       "d": "3:27",
       "s": "Sin colectivo, caminando bajo el chaparrón",
       "ly": 1
      },
      {
       "t": "Lluvia secreta",
       "src": "audio/ondasdeamor/lluvia-secreta.mp3",
       "d": "4:22",
       "s": "Sola en la plaza, frente a la torre",
       "ly": 1
      },
      {
       "t": "Te conozco de antes",
       "src": "audio/ondasdeamor/te-conozco-de-antes.mp3",
       "d": "3:12",
       "s": "La foto de Mendoza en el café de la esquina"
      },
      {
       "t": "Lo que no pudo ser",
       "src": "audio/ondasdeamor/lo-que-no-pudo-ser.mp3",
       "d": "3:55"
      },
      {
       "t": "Снова осень",
       "src": "audio/ondasdeamor/snova-osen.mp3",
       "d": "3:11"
      },
      {
       "t": "Caricias",
       "src": "audio/ondasdeamor/caricias.mp3",
       "d": "3:39"
      }
     ],
     "pending": 0,
     "mood": "ALALALLA",
     "voice": "SSSSSSSi"
    }
   ]
  },
  {
   "id": "momento",
   "repo": "momentomusicale",
   "title": "La città triste",
   "lang": "it",
   "author": "Roberto Fader",
   "accent": "#f2c14e",
   "place": {
    "es": "Sinea, sin sonrisas",
    "ru": "Синея без улыбок",
    "en": "Sinea without smiles",
    "it": "Sinea, senza sorrisi"
   },
   "blurb": {
    "es": "En Sinea, el nuevo presidente prohíbe sonreír. Franco y Chiara deciden devolverle la alegría a la gente. Cuando empieza una canción, la ciudad gris vuelve a tener color.",
    "ru": "В Синее новый президент запрещает улыбаться. Франко и Кьяра решают вернуть людям радость. Когда звучит песня, серый город снова обретает цвет.",
    "en": "In Sinea, the new president bans smiling. Franco and Chiara decide to give people their joy back. When a song starts, the grey city gets its colour back.",
    "it": "A Sinea, il nuovo presidente vieta di sorridere. Franco e Chiara decidono di restituire la gioia alla gente. Quando comincia una canzone, la città grigia ritrova i suoi colori."
   },
   "kind": {
    "es": "Momento musicale: canciones en italiano",
    "ru": "Momento musicale: песни на итальянском",
    "en": "Momento musicale: songs in Italian",
    "it": "Momento musicale: canzoni in italiano"
   },
   "discs": [
    {
     "name": {
      "es": "Momento musicale",
      "ru": "Momento musicale",
      "en": "Momento musicale",
      "it": "Momento musicale"
     },
     "cover": "img/mundos/momentomusicale.jpg",
     "tracks": [
      {
       "t": "Tre fermate dopo",
       "src": "https://luisfader.github.io/momentomusicale/audio/01-tre-fermate-dopo.mp3",
       "d": "3:18",
       "s": "La metro di Sinea",
       "v": "Franco",
       "ly": 1
      },
      {
       "t": "L’amore è sorridere",
       "src": "https://luisfader.github.io/momentomusicale/audio/02-l-amore-e-sorridere.mp3",
       "d": "2:56",
       "s": "La riunione segreta",
       "v": "Chiara",
       "ly": 1
      },
      {
       "t": "Sorrido senza paura",
       "src": "https://luisfader.github.io/momentomusicale/audio/03-sorrido-senza-paura.mp3",
       "d": "2:45",
       "s": "La festa segreta",
       "v": "Chiara",
       "ly": 1
      },
      {
       "t": "Corsa nella notte",
       "src": "https://luisfader.github.io/momentomusicale/audio/04-corsa-nella-notte.mp3",
       "d": "2:50",
       "s": "Fuga per le strade",
       "v": "La città triste",
       "ly": 1
      },
      {
       "t": "Corsa nella notte (II)",
       "src": "https://luisfader.github.io/momentomusicale/audio/05-corsa-nella-notte-ii.mp3",
       "d": "3:01",
       "s": "Fuga per le strade · seconda versione",
       "v": "La città triste",
       "ly": 1
      },
      {
       "t": "Se si spegne, canta!",
       "src": "https://luisfader.github.io/momentomusicale/audio/06-se-si-spegne-canta.mp3",
       "d": "2:42",
       "s": "La vecchia Fiat di papà",
       "v": "Chiara",
       "ly": 1
      },
      {
       "t": "Inno di Sinea",
       "src": "https://luisfader.github.io/momentomusicale/audio/07-inno-di-sinea.mp3",
       "d": "2:56",
       "s": "Piazza Grande",
       "v": "La città triste",
       "ly": 1
      },
      {
       "t": "Ragazza della metro",
       "src": "audio/momentomusicale/08-ragazza-della-metro.mp3",
       "up": "2026-12-31T08:15:00Z",
       "d": "3:24",
       "s": "Il primo incontro",
       "v": "Franco",
       "ly": 1
      },
      {
       "t": "Risatomat",
       "src": "audio/momentomusicale/09-risatomat.mp3",
       "up": "2026-12-31T09:01:00Z",
       "d": "3:26",
       "s": "Il progetto «Risatomat»",
       "v": "Chiara",
       "ly": 1
      }
     ],
     "pending": 0,
     "mood": "EAEFFEFAE",
     "voice": "SSSSSSSSS"
    }
   ],
   "tr": {
    "es": "La ciudad triste",
    "ru": "Грустный город",
    "en": "The Sad City"
   }
  },
  {
   "id": "maschera",
   "repo": "mascheradivenezia",
   "title": "Maschera di Venezia - Венецианская маска",
   "lang": "it",
   "author": "Roberto Fader",
   "accent": "#7f9cf5",
   "place": {
    "es": "Venecia en Carnaval",
    "ru": "Венеция во время карнавала",
    "en": "Venice at Carnival",
    "it": "Venezia a Carnevale"
   },
   "blurb": {
    "es": "En pleno Carnaval, Roberto llega a Venecia con una teoría: la ciudad no nació sobre el agua, quedó sumergida. Entre la multitud ve a una chica de azul noche que desaparece frente a un portón antiguo. Se llama Natalia, y su góndola se mueve sin gondolero.",
    "ru": "В разгар карнавала Роберто приезжает в Венецию со своей теорией: город не родился на воде, а ушёл под воду. В толпе он видит девушку в тёмно-синем платье, которая исчезает у старинных ворот. Её зовут Наталья, и её гондола плывёт без гондольера.",
    "en": "In the middle of Carnival, Roberto arrives in Venice with a theory: the city wasn't born on the water, it sank. In the crowd he sees a girl in midnight blue who vanishes in front of an ancient door. Her name is Natalia, and her gondola moves without a gondolier.",
    "it": "In pieno Carnevale, Roberto arriva a Venezia con una teoria: la città non è nata sull'acqua, è stata sommersa. Tra la folla vede una ragazza in blu notte che svanisce davanti a un portone antico. Si chiama Natalia, e la sua gondola si muove senza gondoliere."
   },
   "kind": {
    "es": "Canciones de la novela en cuatro discos, en italiano y en castellano",
    "ru": "Песни к роману на четырёх альбомах, на итальянском и испанском",
    "en": "Songs from the novel on four albums, in Italian and Spanish",
    "it": "Canzoni del romanzo in quattro album, in italiano e in spagnolo"
   },
   "tr": {
    "es": "La máscara de Venecia",
    "en": "The Mask of Venice"
   },
   "discs": [
    {
     "name": {
      "es": "Maschera di Venezia - Венецианская маска I",
      "ru": "Maschera di Venezia - Венецианская маска I",
      "en": "Maschera di Venezia - Венецианская маска I",
      "it": "Maschera di Venezia - Венецианская маска I"
     },
     "cover": "img/mundos/maschera-di-venezia-1.jpg",
     "tracks": [
      {
       "t": "Maschera di Venezia",
       "src": "https://luisfader.github.io/mascheradivenezia/audio/01-maschera-di-venezia.mp3",
       "d": "3:28",
       "s": "Una fuga nelle calli",
       "ly": 1
      },
      {
       "t": "La donna nelle ombre",
       "src": "https://luisfader.github.io/mascheradivenezia/audio/02-la-donna-nelle-ombre.mp3",
       "d": "3:16",
       "s": "L'abito blu notte tra la folla"
      },
      {
       "t": "Tra le Acque e il Silenzio",
       "src": "https://luisfader.github.io/mascheradivenezia/audio/03-tra-le-acque-e-il-silenzio.mp3",
       "d": "3:23",
       "s": "La gondola sul Canal Grande",
       "ly": 1
      },
      {
       "t": "Balla con me",
       "src": "https://luisfader.github.io/mascheradivenezia/audio/04-balla-con-me.mp3",
       "d": "4:09",
       "s": "Un ballo fino a mezzanotte"
      },
      {
       "t": "Notte di insonnia",
       "src": "https://luisfader.github.io/mascheradivenezia/audio/05-notte-di-insonnia.mp3",
       "d": "2:26",
       "s": "Simboli sullo schermo, uno sparo nel cortile"
      },
      {
       "t": "Baci fantasma",
       "src": "https://luisfader.github.io/mascheradivenezia/audio/06-baci-fantasma.mp3",
       "d": "3:35",
       "s": "Il bacio sotto il Volo dell'Angelo",
       "ly": 1
      },
      {
       "t": "Amore lunare",
       "src": "https://luisfader.github.io/mascheradivenezia/audio/07-amore-lunare.mp3",
       "d": "2:42",
       "s": "La casa sotto il canale",
       "ly": 1
      },
      {
       "t": "Cuore puro",
       "src": "https://luisfader.github.io/mascheradivenezia/audio/08-cuore-puro.mp3",
       "d": "2:37",
       "s": "La prova sotto San Marco"
      },
      {
       "t": "Il mate farsa",
       "src": "https://luisfader.github.io/mascheradivenezia/audio/09-il-mate-farsa.mp3",
       "d": "2:48",
       "s": "Edizione straordinaria in tv"
      },
      {
       "t": "Duecento anni",
       "src": "https://luisfader.github.io/mascheradivenezia/audio/10-duecento-anni.mp3",
       "d": "4:03",
       "s": "Il segreto di Natalia"
      },
      {
       "t": "Amare a duecento anni",
       "src": "https://luisfader.github.io/mascheradivenezia/audio/11-amare-a-duecento-anni.mp3",
       "d": "3:39",
       "s": "Il risveglio e la fuga"
      },
      {
       "t": "Sono il passato",
       "src": "https://luisfader.github.io/mascheradivenezia/audio/12-sono-il-passato.mp3",
       "d": "3:10",
       "s": "Cena e confessioni"
      },
      {
       "t": "Chi sono io",
       "src": "https://luisfader.github.io/mascheradivenezia/audio/13-chi-sono-io.mp3",
       "d": "3:27",
       "s": "La Maschera si spegne"
      },
      {
       "t": "Manoscritto d'acqua",
       "src": "https://luisfader.github.io/mascheradivenezia/audio/14-manoscritto-d-acqua.mp3",
       "d": "2:50",
       "s": "Le acque diventano cristallo"
      },
      {
       "t": "Maschera di Venezia",
       "src": "https://luisfader.github.io/mascheradivenezia/audio/15-maschera-di-venezia-alessio.mp3",
       "d": "2:33",
       "s": "L'alba della libertà",
       "o": "versione di Alessio"
      },
      {
       "t": "I tuoi occhi",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/i-tuoi-occhi.mp3",
       "d": "3:12"
      },
      {
       "t": "Sale e gelsomino",
       "src": "audio/mascheradivenezia/17-sale-e-gelsomino.mp3",
       "up": "2026-12-24T19:45:00Z",
       "d": "2:56",
       "ly": 1
      },
      {
       "t": "Moretta",
       "src": "audio/mascheradivenezia/18-moretta.mp3",
       "up": "2026-12-24T19:45:00Z",
       "d": "2:30",
       "ly": 1
      }
     ],
     "pending": 0,
     "mood": "MMLAMAAEFAALLEFEAM",
     "voice": "SSSSSSSSSSSSSSSSSS"
    },
    {
     "name": {
      "es": "Maschera di Venezia - Венецианская маска II",
      "ru": "Maschera di Venezia - Венецианская маска II",
      "en": "Maschera di Venezia - Венецианская маска II",
      "it": "Maschera di Venezia - Венецианская маска II"
     },
     "cover": "img/mundos/maschera-di-venezia-2.jpg",
     "letras": "maska",
     "blurb": {
      "es": "Venecia esconde su secreto más oscuro en sus propias aguas: una ciudad perdida y una máscara de poder sin límites. Mientras una verdad incómoda amenaza con salir a la superficie, fuerzas oscuras conspiran para enterrarla para siempre. Un arqueólogo, una mujer de intenciones misteriosas y un grupo de amigos imprevisibles quedan atrapados en una cacería peligrosa que enseguida se convierte en una lucha por sobrevivir.",
      "ru": "Венеция скрывает свою самую тёмную тайну в собственных водах: затерянный город и маску с безграничной силой. Пока неудобная истина грозит всплыть на поверхность, тёмные силы плетут заговор, чтобы навсегда похоронить её. Археолог, женщина с загадочными намерениями и группа непредсказуемых друзей оказываются втянутыми в опасную охоту, которая быстро превращается в борьбу за выживание.",
      "en": "Venice hides its darkest secret in its own waters: a lost city and a mask of limitless power. As an inconvenient truth threatens to surface, dark forces plot to bury it forever. An archaeologist, a woman with mysterious intentions and a group of unpredictable friends are drawn into a dangerous hunt that quickly becomes a fight for survival.",
      "it": "Venezia nasconde il suo segreto più oscuro nelle proprie acque: una città perduta e una maschera dal potere sconfinato. Mentre una verità scomoda minaccia di riaffiorare, forze oscure tramano per seppellirla per sempre. Un archeologo, una donna dalle intenzioni misteriose e un gruppo di amici imprevedibili finiscono in una caccia pericolosa che si trasforma presto in una lotta per la sopravvivenza."
     },
     "tracks": [
      {
       "t": "Maschera di Venezia",
       "src": "audio/venecianskaya-maska/01-maschera-di-venezia.mp3",
       "d": "3:43",
       "ly": 1
      },
      {
       "t": "Gondola senza gondoliere",
       "src": "audio/venecianskaya-maska/02-gondola-senza-gondoliere.mp3",
       "d": "3:56",
       "ly": 1
      },
      {
       "t": "Matevirus",
       "src": "audio/venecianskaya-maska/03-matevirus.mp3",
       "d": "3:51",
       "ly": 1
      },
      {
       "t": "Notte di mistero",
       "src": "audio/venecianskaya-maska/04-notte-di-mistero.mp3",
       "d": "4:50"
      },
      {
       "t": "Maschera di Venezia (II)",
       "src": "audio/venecianskaya-maska/05-maschera-di-venezia-2.mp3",
       "d": "3:28"
      },
      {
       "t": "Amore lunare",
       "src": "audio/venecianskaya-maska/06-amore-lunare.mp3",
       "d": "2:43"
      },
      {
       "t": "Le donne di fuoco",
       "src": "audio/venecianskaya-maska/07-le-donne-di-fuoco.mp3",
       "d": "3:33"
      },
      {
       "t": "Balla con me",
       "src": "audio/venecianskaya-maska/08-balla-con-me.mp3",
       "d": "4:10"
      },
      {
       "t": "Duecento inverni e un'estate",
       "src": "audio/venecianskaya-maska/15-duecento-inverni-e-unestate.mp3",
       "up": "2026-12-03T21:54:55Z",
       "d": "4:24",
       "ly": 1
      },
      {
       "t": "Duecento inverni",
       "src": "audio/venecianskaya-maska/17-duecento-inverni.mp3",
       "up": "2026-12-08T13:07:38Z",
       "d": "2:36",
       "ly": 1
      },
      {
       "t": "Il canto delle sirene",
       "src": "audio/venecianskaya-maska/09-il-canto-delle-sirene.mp3",
       "d": "3:56",
       "ly": 1
      },
      {
       "t": "Ti ricordi?",
       "src": "audio/venecianskaya-maska/10-ti-ricordi.mp3",
       "d": "3:43",
       "ly": 1
      },
      {
       "t": "Non stanotte",
       "src": "audio/venecianskaya-maska/11-non-stanotte.mp3",
       "d": "4:09",
       "ly": 1
      },
      {
       "t": "Più veloce del vento",
       "src": "audio/venecianskaya-maska/12-piu-veloce-del-vento.mp3",
       "d": "3:11",
       "ly": 1
      },
      {
       "t": "Io, il sindaco",
       "src": "audio/venecianskaya-maska/13-io-il-sindaco.mp3",
       "d": "2:50",
       "ly": 1
      },
      {
       "t": "Nessuno ci ha visto",
       "src": "audio/venecianskaya-maska/14-nessuno-ci-ha-visto.mp3",
       "up": "2026-12-03T21:46:07Z",
       "d": "4:32",
       "ly": 1
      },
      {
       "t": "Il mistero più grande",
       "src": "audio/venecianskaya-maska/15-il-mistero-piu-grande.mp3",
       "up": "2026-12-07T03:03:12Z",
       "d": "4:20",
       "ly": 1
      },
      {
       "t": "Il mistero più grande (lei)",
       "src": "audio/venecianskaya-maska/16-il-mistero-piu-grande-lei.mp3",
       "up": "2026-12-07T03:33:59Z",
       "d": "4:20",
       "ly": 1
      },
      {
       "t": "Tu sai amare",
       "src": "audio/venecianskaya-maska/18-tu-sai-amare.mp3",
       "up": "2026-12-22T22:20:00Z",
       "d": "2:58",
       "ly": 1
      }
     ],
     "pending": 0,
     "mood": "MAFMMAFAAAMAMFEMAAA",
     "voice": "SSSSSSSSSSSSSSSSSSS"
    },
    {
     "name": {
      "es": "Maschera di Venezia - Венецианская маска III",
      "ru": "Maschera di Venezia - Венецианская маска III",
      "en": "Maschera di Venezia - Венецианская маска III",
      "it": "Maschera di Venezia - Венецианская маска III"
     },
     "cover": "img/mundos/maschera-di-venezia-3.jpg",
     "tracks": [
      {
       "t": "Indovina il mio nome",
       "src": "audio/mascheradivenezia/19-indovina-il-mio-nome.mp3",
       "up": "2026-12-24T19:45:00Z",
       "d": "2:32",
       "ly": 1
      },
      {
       "t": "Due metà",
       "src": "audio/mascheradivenezia/20-due-meta.mp3",
       "up": "2026-12-24T20:35:00Z",
       "d": "3:03",
       "ly": 1
      },
      {
       "t": "Maschera nera",
       "src": "audio/mascheradivenezia/21-maschera-nera.mp3",
       "up": "2026-12-24T20:50:00Z",
       "d": "3:24",
       "ly": 1
      },
      {
       "t": "Dell'amore parliamo dopo",
       "src": "audio/mascheradivenezia/22-dell-amore-parliamo-dopo.mp3",
       "up": "2026-12-24T21:00:00Z",
       "d": "2:46",
       "ly": 1
      },
      {
       "t": "Lume blu",
       "src": "audio/mascheradivenezia/23-lume-blu.mp3",
       "up": "2026-12-24T21:14:00Z",
       "d": "3:10",
       "ly": 1
      },
      {
       "t": "Tango in laguna",
       "src": "audio/mascheradivenezia/24-tango-in-laguna.mp3",
       "up": "2026-12-25T21:29:00Z",
       "d": "3:42",
       "ly": 1
      },
      {
       "t": "Se mi senti",
       "src": "audio/mascheradivenezia/25-se-mi-senti.mp3",
       "up": "2026-12-25T21:51:00Z",
       "d": "3:25",
       "ly": 1
      },
      {
       "t": "Benvenuto a casa mia",
       "src": "audio/mascheradivenezia/26-benvenuto-a-casa-mia.mp3",
       "up": "2026-12-26T03:43:00Z",
       "d": "3:06",
       "ly": 1
      },
      {
       "t": "Più dell'oro",
       "src": "audio/mascheradivenezia/27-piu-dell-oro.mp3",
       "up": "2026-12-27T03:15:00Z",
       "d": "2:58",
       "ly": 1
      },
      {
       "t": "Mongolfiera",
       "src": "audio/mascheradivenezia/28-mongolfiera.mp3",
       "up": "2026-12-27T03:15:00Z",
       "d": "3:29",
       "ly": 1
      },
      {
       "t": "Stretta a te",
       "src": "audio/mascheradivenezia/29-stretta-a-te.mp3",
       "up": "2026-12-27T03:15:00Z",
       "d": "2:56",
       "ly": 1
      },
      {
       "t": "Il volo della principessa",
       "src": "audio/mascheradivenezia/30-il-volo-della-principessa.mp3",
       "up": "2026-12-27T03:15:00Z",
       "d": "2:59",
       "ly": 1
      },
      {
       "t": "Asso di coppe",
       "src": "audio/mascheradivenezia/31-asso-di-coppe.mp3",
       "up": "2026-12-27T15:58:39Z",
       "d": "3:12",
       "ly": 1
      },
      {
       "t": "Straniero",
       "src": "audio/mascheradivenezia/32-straniero.mp3",
       "up": "2026-12-27T20:55:58Z",
       "d": "3:18",
       "ly": 1
      },
      {
       "t": "Perché mi hai baciato?",
       "src": "audio/mascheradivenezia/33-perche-mi-hai-baciato.mp3",
       "up": "2026-12-27T21:01:16Z",
       "d": "2:40",
       "ly": 1
      },
      {
       "t": "Carezza di luce",
       "src": "audio/mascheradivenezia/34-carezza-di-luce.mp3",
       "up": "2026-12-27T21:09:38Z",
       "d": "3:07",
       "ly": 1
      },
      {
       "t": "Sotto la cupola di vetro",
       "src": "audio/mascheradivenezia/35-sotto-la-cupola-di-vetro.mp3",
       "up": "2026-12-27T21:14:59Z",
       "d": "3:36",
       "ly": 1
      },
      {
       "t": "Credo in te",
       "src": "audio/mascheradivenezia/36-credo-in-te.mp3",
       "up": "2026-12-28T03:52:26Z",
       "d": "3:58",
       "ly": 1
      },
      {
       "t": "Sottomarino",
       "src": "audio/mascheradivenezia/37-sottomarino.mp3",
       "up": "2026-12-28T05:13:04Z",
       "d": "3:18",
       "ly": 1
      },
      {
       "t": "Guardavo te",
       "src": "audio/mascheradivenezia/38-guardavo-te.mp3",
       "up": "2026-12-28T05:14:04Z",
       "d": "3:37",
       "ly": 1
      },
      {
       "t": "Cicatrice",
       "src": "audio/mascheradivenezia/39-cicatrice.mp3",
       "up": "2026-12-28T15:23:58Z",
       "d": "3:26",
       "ly": 1
      },
      {
       "t": "Dieci minuti",
       "src": "audio/mascheradivenezia/40-dieci-minuti.mp3",
       "up": "2026-12-28T15:23:58Z",
       "d": "3:09",
       "ly": 1
      },
      {
       "t": "Polvere d'oro",
       "src": "audio/mascheradivenezia/41-polvere-d-oro.mp3",
       "up": "2026-12-28T15:23:58Z",
       "d": "3:14",
       "ly": 1
      },
      {
       "t": "Dita di ghiaccio",
       "src": "audio/mascheradivenezia/42-dita-di-ghiaccio.mp3",
       "up": "2026-12-28T15:40:22Z",
       "d": "3:12",
       "ly": 1
      },
      {
       "t": "Promettilo",
       "src": "audio/mascheradivenezia/43-promettilo.mp3",
       "up": "2026-12-28T23:27:18Z",
       "d": "3:23",
       "ly": 1
      },
      {
       "t": "Per la prima volta",
       "src": "audio/mascheradivenezia/44-per-la-prima-volta.mp3",
       "up": "2026-12-28T23:33:06Z",
       "d": "3:27",
       "ly": 1
      }
     ],
     "pending": 0,
     "mood": "AAMAAALAAAAFAAAAAAAAAAAAAA",
     "voice": "SSSSSSSSSSSSSSSSSSSSSSSSSS"
    },
    {
     "name": {
      "es": "Maschera di Venezia - Венецианская маска IV",
      "ru": "Maschera di Venezia - Венецианская маска IV",
      "en": "Maschera di Venezia - Венецианская маска IV",
      "it": "Maschera di Venezia - Венецианская маска IV"
     },
     "cover": "img/mundos/maschera-di-venezia-4.jpg",
     "tracks": [
      {
       "t": "Richiamo argentino",
       "src": "audio/mascheradivenezia/45-richiamo-argentino.mp3",
       "up": "2026-12-31T06:43:14Z",
       "d": "2:30",
       "ly": 1
      },
      {
       "t": "A febbraio torneremo",
       "src": "audio/mascheradivenezia/46-a-febbraio-torneremo.mp3",
       "up": "2026-12-31T06:43:14Z",
       "d": "3:24",
       "ly": 1
      },
      {
       "t": "Seda azul noche",
       "src": "audio/mascheradivenezia/47-seda-azul-noche.mp3",
       "up": "2026-12-31T17:01:57Z",
       "d": "4:04",
       "ly": 1
      },
      {
       "t": "Il labirinto dei tuoi baci",
       "src": "https://robertfader4-pixel.github.io/radiomaschera/audio/canzoni/il-labirinto-dei-tuoi-baci.mp3",
       "up": "2027-01-02T17:40:27Z",
       "d": "3:40",
       "ly": 1
      },
      {
       "t": "Alba sulla Serenissima",
       "src": "https://robertfader4-pixel.github.io/radiomaschera/audio/canzoni/alba-sulla-serenissima.mp3",
       "up": "2027-01-02T17:40:27Z",
       "d": "3:38",
       "ly": 1
      },
      {
       "t": "Cupola di vetro",
       "src": "https://robertfader4-pixel.github.io/radiomaschera/audio/canzoni/cupola-di-vetro.mp3",
       "up": "2027-01-02T18:12:05Z",
       "d": "3:38",
       "ly": 1
      }
     ],
     "pending": 0,
     "mood": "FAAAEA",
     "voice": "SSSSSS"
    }
   ],
   "oldIds": [
    "maska"
   ]
  },
  {
   "id": "future",
   "repo": "amanfromthefuture",
   "title": "A Man from the Future",
   "lang": "en",
   "author": "Luis Fader",
   "accent": "#c77dff",
   "place": {
    "es": "Moscú, del año 3024 al 2024",
    "ru": "Москва, из 3024 года в 2024-й",
    "en": "Moscow, from 3024 to 2024",
    "it": "Mosca, dal 3024 al 2024"
   },
   "blurb": {
    "es": "Alex vive en la Moscú del año 3024, en un mundo sin mujeres, y sueña con encontrar el amor. Una máquina del tiempo lo trae a la Moscú de 2024, donde hasta un café es una aventura. Con una frase de película vieja en el bolsillo, aprende por las malas que un «no» es un «no»… y que alguien lo espera a la una.",
    "ru": "Алекс живёт в Москве 3024 года, в мире без женщин, и мечтает найти любовь. Машина времени переносит его в Москву 2024 года, где даже чашка кофе — приключение. С фразой из старого фильма в кармане он на собственном опыте узнаёт, что «нет» значит «нет»… и что кто-то ждёт его в час дня.",
    "en": "Alex lives in Moscow in the year 3024, in a world without women, and dreams of finding love. A time machine takes him to Moscow in 2024, where even a cup of coffee is an adventure. Armed with a line from an old film, he learns the hard way that “no” means “no”… and that somebody is waiting for him at one o'clock.",
    "it": "Alex vive nella Mosca dell'anno 3024, in un mondo senza donne, e sogna di trovare l'amore. Una macchina del tempo lo porta nella Mosca del 2024, dove anche un caffè è un'avventura. Con una battuta da vecchio film in tasca, impara a sue spese che un «no» è un «no»… e che qualcuno lo aspetta all'una."
   },
   "kind": {
    "es": "Canciones en inglés de la serie",
    "ru": "Песни на английском из серии",
    "en": "Songs from the series",
    "it": "Canzoni in inglese della serie"
   },
   "discs": [
    {
     "name": {
      "es": "A Man from the Future",
      "ru": "A Man from the Future",
      "en": "A Man from the Future",
      "it": "A Man from the Future"
     },
     "cover": "img/mundos/amanfromthefuture.jpg",
     "tracks": [
      {
       "t": "Come with me to the future, baby!",
       "src": "audio/amanfromthefuture/come-with-me-to-the-future-baby.mp3",
       "d": "3:27",
       "s": "His first morning in Moscow, 2024",
       "ly": 1,
       "lyt": [
        "ru",
        "es"
       ]
      },
      {
       "t": "Are You Available?",
       "src": "audio/amanfromthefuture/are-you-available.mp3",
       "d": "3:33",
       "s": "Three thousand men in silver suits",
       "ly": 1,
       "lyt": [
        "ru",
        "es"
       ]
      }
     ],
     "pending": 0,
     "mood": "AE",
     "voice": "SS"
    }
   ],
   "tr": {
    "es": "Un hombre del futuro",
    "ru": "Человек из будущего",
    "it": "Un uomo dal futuro"
   }
  },
  {
   "id": "silenzio",
   "repo": "tiamoinsilenzio",
   "title": "Ti amo in silenzio",
   "lang": "it",
   "author": "Roberto Fader",
   "accent": "#e0483e",
   "place": {
    "es": "Sinea, verano de 1997",
    "ru": "Синея, лето 1997 года",
    "en": "Sinea, summer 1997",
    "it": "Sinea, estate 1997"
   },
   "blurb": {
    "es": "Fabrizio, dibujante de historietas de casi cincuenta años, vive en una casa llena de retratos de la misma mujer. Todo empezó en el verano de 1997, en Sinea, cuando vio a Lucia entrar a la plaza en una moto roja: para que ella lo notara aprendió a andar en moto, a hacer el café perfecto y a arreglar motores. Pero una mañana, bajo el faro, tres autos oscuros se la llevaron, y lo que ella le dijo desde la ventanilla tardó veintinueve años en llegar.",
    "ru": "Фабрицио, художник комиксов, которому почти пятьдесят, живёт в доме, полном портретов одной и той же женщины. Всё началось летом 1997 года в Синее, когда он увидел, как Лючия въезжает на площадь на красном мотоцикле: чтобы она его заметила, он научился ездить на мотоцикле, варить идеальный кофе и чинить моторы. Но однажды утром под маяком её увезли три тёмные машины, и то, что она сказала ему через окно, шло к нему двадцать девять лет.",
    "en": "Fabrizio, a comic-book artist of almost fifty, lives in a house full of portraits of the same woman. It all began in the summer of 1997, in Sinea, when he saw Lucia ride into the square on a red motorbike: to be noticed, he learned to ride, to make the perfect coffee and to fix engines. But one morning, under the lighthouse, three dark cars took her away, and what she told him through the car window took twenty-nine years to reach him.",
    "it": "Fabrizio, disegnatore di fumetti di quasi cinquant'anni, vive in una casa piena di ritratti della stessa donna. Tutto cominciò nell'estate del 1997, a Sinea, quando vide Lucia entrare in piazza su una moto rossa: per farsi notare imparò ad andare in moto, a fare il caffè perfetto, a riparare motori. Ma una mattina, sotto il faro, tre macchine scure la portarono via, e quello che lei gli disse dal finestrino impiegò ventinove anni ad arrivare."
   },
   "kind": {
    "es": "Canciones en italiano",
    "ru": "Песни на итальянском",
    "en": "Songs in Italian",
    "it": "Canzoni in italiano"
   },
   "discs": [
    {
     "name": {
      "es": "Ti amo in silenzio",
      "ru": "Ti amo in silenzio",
      "en": "Ti amo in silenzio",
      "it": "Ti amo in silenzio"
     },
     "cover": "img/mundos/tiamoinsilenzio.jpg",
     "tracks": [
      {
       "t": "Ti amo in silenzio",
       "src": "audio/tiamoinsilenzio/ti-amo-in-silenzio.mp3",
       "d": "3:14",
       "s": "Il tema del romanzo",
       "ly": 1,
       "lyt": [
        "ru",
        "es"
       ]
      },
      {
       "t": "Dal finestrino",
       "src": "audio/tiamoinsilenzio/dal-finestrino.mp3",
       "d": "4:18",
       "s": "Tre macchine scure all'alba, sotto il faro",
       "ly": 1,
       "lyt": [
        "ru",
        "es"
       ]
      },
      {
       "t": "L'amore rimbomba nel tempo",
       "src": "audio/tiamoinsilenzio/lamore-rimbomba-nel-tempo.mp3",
       "d": "4:03",
       "s": "Ventinove inverni dopo",
       "ly": 1,
       "lyt": [
        "ru",
        "es"
       ]
      }
     ],
     "pending": 0,
     "mood": "ALE",
     "voice": "SSS"
    }
   ],
   "tr": {
    "es": "Te amo en silencio",
    "ru": "Люблю тебя молча",
    "en": "I Love You in Silence"
   }
  },
  {
   "id": "zvezdy",
   "repo": "zvezdnyj",
   "title": "Звёздный роман",
   "lang": "ru",
   "author": "Роберт Фадер",
   "accent": "#9fe8ff",
   "place": {
    "es": "Una aldea y la Atlántida",
    "ru": "Деревня и Атлантида",
    "en": "A village and Atlantis",
    "it": "Un villaggio e Atlantide"
   },
   "tr": {
    "es": "Amor estelar",
    "en": "Star Romance",
    "it": "Amore stellare"
   },
   "blurb": {
    "es": "Laura llega a una aldea tranquila para esconderse un tiempo de su pasado, pero una estrella que cae lo cambia todo. Del bosque sale Luciano, un desconocido ligado a la Atlántida desaparecida, y con él, una fuerza antigua que Laura despierta.",
    "ru": "Лаура приезжает в тихую деревню, чтобы ненадолго спрятаться от прошлого, но одна упавшая звезда меняет всё. Из леса приходит Лусиано — прекрасный незнакомец, связанный с исчезнувшей Атлантидой и древней силой, которую пробуждает сама Лаура.",
    "en": "Laura comes to a quiet village to hide from her past for a while, but one falling star changes everything. Out of the forest steps Luciano, a stranger bound to vanished Atlantis and to an ancient power that Laura herself awakens.",
    "it": "Laura arriva in un villaggio tranquillo per nascondersi per un po’ dal suo passato, ma una stella cadente cambia tutto. Dal bosco esce Luciano, uno sconosciuto legato all’Atlantide scomparsa e a una forza antica che proprio Laura risveglia."
   },
   "kind": {
    "es": "Música de la primera parte",
    "ru": "Музыка первой части",
    "en": "Music from the first part",
    "it": "Musica della prima parte"
   },
   "discs": [
    {
     "name": {
      "es": "Звёздный роман",
      "ru": "Звёздный роман",
      "en": "Звёздный роман",
      "it": "Звёздный роман"
     },
     "cover": "img/mundos/zvezdnyj.jpg",
     "tracks": [
      {
       "t": "Хрустальные сны",
       "src": "audio/zvezdnyj/khrustalnye-sny.mp3",
       "d": "3:49"
      },
      {
       "t": "Звёздные чувства",
       "src": "audio/zvezdnyj/zvyozdnye-chuvstva.mp3",
       "d": "3:32"
      },
      {
       "t": "Звёздная любовь",
       "src": "audio/zvezdnyj/zvyozdnaya-lyubov.mp3",
       "d": "2:24"
      }
     ],
     "pending": 0,
     "mood": "MAA",
     "voice": "iii"
    }
   ]
  },
  {
   "id": "severnaya",
   "repo": "severnaya-lyubov",
   "title": "Северная любовь",
   "lang": "ru",
   "author": "Роберт Фадер",
   "accent": "#7ccfa8",
   "place": {
    "es": "Una ciudad y una isla del norte",
    "ru": "Город и северный остров",
    "en": "A city and a northern island",
    "it": "Una città e un'isola del nord"
   },
   "tr": {
    "es": "Amor del norte",
    "en": "Northern Love",
    "it": "Amore del nord"
   },
   "blurb": {
    "es": "Una noche, Román, violinista, oye en sueños una melodía fría, hermosa y triste que vuelve una y otra vez y lo llama hacia el norte. Lejos de él vive Sofía, cuya vida está unida a esa misma música. Cuando sus caminos se crucen, descubrirán que una melodía puede unir dos corazones más allá del tiempo y la distancia, pero que cada melodía tiene su sombra. En «Плач с севера», dos años después, Román y Sofía viven en su palacio de hielo, hasta que una nueva melodía, simple y triste, los despierta a los dos de noche, y la aurora boreal empieza a moverse a su ritmo.",
    "ru": "Однажды ночью скрипач Роман слышит во сне мелодию — холодную, прекрасную и печальную. Она возвращается снова и снова и зовёт его на север. Далеко от него живёт София, чья жизнь тоже связана с этой музыкой. Когда их пути пересекутся, они узнают, что мелодия может соединить сердца сильнее времени и расстояния. Но у каждой мелодии есть тень. В «Плаче с севера», два года спустя, Роман и София живут в своём ледяном дворце, пока однажды ночью их обоих не будит новая мелодия — простая и печальная, — а северное сияние не начинает двигаться в её ритме.",
    "en": "One night Roman, a violinist, hears a melody in his dreams, cold, beautiful and sad, that keeps returning and calling him north. Far away lives Sofia, whose life is bound to the same music. When their paths cross, they will learn that a melody can join two hearts beyond time and distance, but that every melody casts a shadow. In «Плач с севера», two years later, Roman and Sofia live in their ice palace, until a new melody, simple and sad, wakes them both one night and the northern lights begin to move to its rhythm.",
    "it": "Una notte Roman, violinista, sente in sogno una melodia fredda, bellissima e triste che torna di continuo e lo chiama verso nord. Lontano da lui vive Sofia, la cui vita è legata alla stessa musica. Quando le loro strade si incroceranno, scopriranno che una melodia può unire due cuori oltre il tempo e la distanza, ma che ogni melodia ha la sua ombra. In «Плач с севера», due anni dopo, Roman e Sofia vivono nel loro palazzo di ghiaccio, finché una nuova melodia, semplice e triste, li sveglia entrambi di notte e l'aurora boreale comincia a muoversi al suo ritmo."
   },
   "kind": {
    "es": "Música instrumental de las dos novelas",
    "ru": "Инструментальная музыка к обоим романам",
    "en": "Instrumental music from both novels",
    "it": "Musica strumentale dei due romanzi"
   },
   "discs": [
    {
     "name": {
      "es": "Северная любовь",
      "ru": "Северная любовь",
      "en": "Северная любовь",
      "it": "Северная любовь"
     },
     "cover": "img/mundos/severnaya-lyubov.jpg",
     "tracks": [
      {
       "t": "Северная любовь",
       "src": "https://luisfader.github.io/podcasts/novels/severnaya-lyubov/music/01.mp3",
       "d": "3:16"
      },
      {
       "t": "La mujer que espera",
       "src": "https://luisfader.github.io/podcasts/novels/severnaya-lyubov/music/02.mp3",
       "d": "4:20"
      },
      {
       "t": "Ледяной путь",
       "src": "https://luisfader.github.io/podcasts/novels/severnaya-lyubov/music/03.mp3",
       "d": "3:12"
      },
      {
       "t": "Северный остров",
       "src": "https://luisfader.github.io/podcasts/novels/severnaya-lyubov/music/04.mp3",
       "d": "2:34"
      },
      {
       "t": "Статуя плачет",
       "src": "https://luisfader.github.io/podcasts/novels/severnaya-lyubov/music/05.mp3",
       "d": "2:29"
      },
      {
       "t": "Под луной",
       "src": "https://luisfader.github.io/podcasts/novels/severnaya-lyubov/music/06.mp3",
       "d": "3:20"
      },
      {
       "t": "Ледяные объятия",
       "src": "https://luisfader.github.io/podcasts/novels/severnaya-lyubov/music/07.mp3",
       "d": "2:15"
      },
      {
       "t": "Мелодия-призрак",
       "src": "https://luisfader.github.io/podcasts/novels/severnaya-lyubov/music/08.mp3",
       "d": "3:29"
      },
      {
       "t": "Твой Зов",
       "src": "https://luisfader.github.io/podcasts/novels/severnaya-lyubov/music/09.mp3",
       "d": "3:01"
      },
      {
       "t": "Уголок в твоём сердце",
       "src": "audio/severnaya-lyubov/ugolok-v-tvoyom-serdce.mp3",
       "d": "4:19"
      }
     ],
     "pending": 0,
     "mood": "ALFMLAMMAA",
     "voice": "iiiiiiiiii"
    },
    {
     "name": {
      "es": "Плач с севера",
      "ru": "Плач с севера",
      "en": "Плач с севера",
      "it": "Плач с севера"
     },
     "cover": "img/mundos/severnaya-lyubov-2.jpg",
     "tracks": [
      {
       "t": "Плач с севера",
       "src": "https://luisfader.github.io/podcasts/novels/severnaya-lyubov-2/music/01.mp3",
       "d": "3:02"
      },
      {
       "t": "Мелодия той ночи",
       "src": "https://luisfader.github.io/podcasts/novels/severnaya-lyubov-2/music/melodiya-nebesnaya.mp3",
       "d": "0:28"
      },
      {
       "t": "Плач с севера (для фортепиано)",
       "src": "https://luisfader.github.io/podcasts/novels/severnaya-lyubov-2/music/02-dlya-fortepiano.mp3",
       "d": "2:56"
      },
      {
       "t": "Фатерпедия",
       "src": "https://luisfader.github.io/podcasts/novels/severnaya-lyubov-2/music/03-faterpediya.mp3",
       "d": "0:39"
      },
      {
       "t": "Дорога единорогов",
       "src": "https://luisfader.github.io/podcasts/novels/severnaya-lyubov-2/music/04-doroga-edinorogov.mp3",
       "d": "0:31"
      },
      {
       "t": "Невидимая волна",
       "src": "https://luisfader.github.io/podcasts/novels/severnaya-lyubov-2/music/05-nevidimaya-volna.mp3",
       "d": "0:18"
      },
      {
       "t": "Колыбельная Софии",
       "src": "https://luisfader.github.io/podcasts/novels/severnaya-lyubov-2/music/06-kolybelnaya.mp3",
       "d": "0:46"
      },
      {
       "t": "Хранительница мелодии",
       "src": "https://luisfader.github.io/podcasts/novels/severnaya-lyubov-2/music/07-hranitelnitsa.mp3",
       "d": "0:54"
      },
      {
       "t": "Скрипка и щит",
       "src": "https://luisfader.github.io/podcasts/novels/severnaya-lyubov-2/music/08-skripka-i-shchit.mp3",
       "d": "0:38"
      },
      {
       "t": "Света",
       "src": "https://luisfader.github.io/podcasts/novels/severnaya-lyubov-2/music/09-sveta.mp3",
       "d": "0:49"
      },
      {
       "t": "Северное сияние",
       "src": "https://luisfader.github.io/podcasts/novels/severnaya-lyubov-2/music/10-severnoe-siyanie.mp3",
       "d": "1:15"
      }
     ],
     "pending": 0,
     "mood": "LMLMEFAMFLE",
     "voice": "iiiiiiiiiii"
    }
   ]
  },
  {
   "id": "rezonans",
   "repo": "rezonans-lyubvi",
   "title": "Резонанс любви",
   "lang": "ru",
   "author": "Роберт Фадер",
   "accent": "#e88fb0",
   "place": {
    "es": "San Petersburgo",
    "ru": "Санкт-Петербург",
    "en": "Saint Petersburg",
    "it": "San Pietroburgo"
   },
   "tr": {
    "es": "Resonancia de amor",
    "en": "Love Resonance",
    "it": "Risonanza d'amore"
   },
   "blurb": {
    "es": "Una magia extraña cubre San Petersburgo: los monumentos cobran vida, las esfinges pasean por la avenida Nevski y los atlantes cobran peaje para llegar a la plaza del Palacio. Un grupo de agentes de asuntos celestiales llega para eliminar la anomalía, pero un encuentro casual con una moscovita de vacaciones lo cambia todo, y la resonancia entre los dos puede salvar la ciudad.",
    "ru": "Странная магия окутывает Санкт-Петербург: памятники оживают, сфинксы гуляют по Невскому, а атланты берут плату за проход к Дворцовой площади. В город прибывают агенты по небесным делам, чтобы устранить аномалию, но случайная встреча с москвичкой, приехавшей отдохнуть на несколько дней, переворачивает всё. И странный резонанс между двумя людьми может спасти Петербург.",
    "en": "A strange magic settles over Saint Petersburg: monuments come alive, sphinxes stroll down Nevsky Prospect and the Atlantes charge a toll to reach Palace Square. A team of agents for celestial affairs arrives to remove the anomaly, but a chance meeting with a Muscovite on a short holiday turns everything upside down, and the resonance between the two of them may save the city.",
    "it": "Una strana magia avvolge San Pietroburgo: i monumenti prendono vita, le sfingi passeggiano sulla Prospettiva Nevskij e gli atlanti fanno pagare il pedaggio per arrivare alla piazza del Palazzo. Un gruppo di agenti per gli affari celesti arriva per eliminare l'anomalia, ma un incontro casuale con una moscovita in vacanza per pochi giorni cambia tutto, e la risonanza tra i due può salvare la città."
   },
   "kind": {
    "es": "Música de la novela",
    "ru": "Музыка к роману",
    "en": "Music from the novel",
    "it": "Musica del romanzo"
   },
   "discs": [
    {
     "name": {
      "es": "Резонанс любви",
      "ru": "Резонанс любви",
      "en": "Резонанс любви",
      "it": "Резонанс любви"
     },
     "cover": "img/mundos/rezonans-lyubvi.jpg",
     "tracks": [
      {
       "t": "Резонанс любви",
       "src": "audio/rezonans/rezonans-lyubvi.mp3",
       "d": "2:57"
      },
      {
       "t": "Я по тебе скучаю",
       "src": "audio/rezonans/ya-po-tebe-skuchayu.mp3",
       "d": "3:52"
      },
      {
       "t": "Эхо двух сердец",
       "src": "audio/rezonans/ekho-dvukh-serdec.mp3",
       "d": "2:52",
       "up": "2026-12-18T18:30:00Z"
      }
     ],
     "pending": 0,
     "mood": "ALA",
     "voice": "iSS"
    }
   ]
  },
  {
   "id": "retrato",
   "repo": "la-chica-del-retrato",
   "title": "La chica del retrato",
   "lang": "es",
   "author": "Luis Fader",
   "accent": "#4ee07a",
   "place": {
    "es": "Sinea, llena de pantallas",
    "ru": "Синея, полная экранов",
    "en": "Sinea, full of screens",
    "it": "Sinea, piena di schermi"
   },
   "tr": {
    "ru": "Девушка с портрета",
    "en": "The Girl in the Portrait",
    "it": "La ragazza del ritratto"
   },
   "blurb": {
    "es": "Tatiana tiene veinticinco años, trabaja en una tienda de deportes en Sinea y sube sus fotos a las redes. Una mañana la policía golpea su puerta: alguien atacó la página de un banco y dejó en la pantalla un retrato de ella. Los ataques se multiplican, la ciudad se queda a oscuras y una voz misteriosa dice estar enamorada de «la chica del retrato». Con la agente Laura Rivera, Tatiana tendrá que descubrir quién se esconde detrás, aunque la verdad esté más cerca de lo que imagina.",
    "ru": "Татьяне двадцать пять, она работает в спортивном магазине в Синее и выкладывает свои фотографии в соцсети. Однажды утром к ней приходит полиция: кто-то взломал сайт банка и оставил на экране её портрет. Атаки следуют одна за другой, город погружается во тьму, а таинственный голос признаётся в любви «девушке с портрета». Вместе с агентом Лаурой Риверой Татьяне предстоит узнать, кто за этим стоит, даже если правда окажется ближе, чем она думает.",
    "en": "Tatiana is twenty-five, works at a sports shop in Sinea and posts her photos online. One morning the police knock on her door: someone has hacked a bank's website and left a portrait of her on the screen. The attacks multiply, the city goes dark and a mysterious voice claims to be in love with «the girl in the portrait». With Agent Laura Rivera, Tatiana must find out who is hiding behind it all, even if the truth is closer than she imagines.",
    "it": "Tatiana ha venticinque anni, lavora in un negozio di articoli sportivi a Sinea e pubblica le sue foto sui social. Una mattina la polizia bussa alla sua porta: qualcuno ha attaccato il sito di una banca e ha lasciato sullo schermo un suo ritratto. Gli attacchi si moltiplicano, la città resta al buio e una voce misteriosa dice di essere innamorata della «ragazza del ritratto». Con l'agente Laura Rivera, Tatiana dovrà scoprire chi si nasconde dietro, anche se la verità è più vicina di quanto immagini."
   },
   "kind": {
    "es": "Canciones de la novela",
    "ru": "Песни из романа",
    "en": "Songs from the novel",
    "it": "Canzoni del romanzo"
   },
   "discs": [
    {
     "name": {
      "es": "La chica del retrato",
      "ru": "La chica del retrato",
      "en": "La chica del retrato",
      "it": "La chica del retrato"
     },
     "cover": "img/mundos/la-chica-del-retrato.jpg",
     "tracks": [
      {
       "t": "Canción del retrato",
       "src": "https://luisfader.github.io/podcasts/novels/la-chica-del-retrato/cancion-del-retrato.mp3",
       "d": "4:34"
      },
      {
       "t": "El espejo",
       "src": "https://luisfader.github.io/podcasts/novels/la-chica-del-retrato/el-espejo.mp3",
       "d": "3:38",
       "ly": 1
      }
     ],
     "pending": 0,
     "mood": "MM",
     "voice": "SS"
    }
   ]
  },
  {
   "id": "drakon",
   "repo": "serdce-drakona",
   "title": "Сердце дракона",
   "lang": "ru",
   "author": "Роберт Фадер",
   "accent": "#9d86ff",
   "place": {
    "es": "Castillos voladores sobre un mar de nubes lilas",
    "ru": "Летающие замки над сиреневым морем облаков",
    "en": "Flying castles above a sea of lilac clouds",
    "it": "Castelli volanti sopra un mare di nuvole lilla"
   },
   "tr": {
    "es": "Corazón de dragón",
    "en": "Dragon's Heart",
    "it": "Cuore di drago"
   },
   "blurb": {
    "es": "Sobre un mar de nubes lilas flotan castillos voladores. En uno vive la guardiana Nata con su dragoncito: chiquito, espinoso, con las escamas salpicadas de estrellas, loco por el tarjún y siempre listo para ir a lo de los vecinos a buscar sal. Pero Rob, cazador de dragones del mercado negro, lo tiene en la mira: cuando ve que el dragoncito, en peligro, se convierte en un dragón enorme, se pone una peluca rubia y decide conquistar el corazón de su dueña. Lo que no sabe es qué corazón va a terminar conquistado.",
    "ru": "Над сиреневым морем облаков плывут летающие замки. В одном из них живёт хранительница Ната со своим дракончиком — маленьким, колючим, с чешуёй, усыпанной звёздами. Он обожает тархун и всегда готов слетать к соседям за солью. Но за ним уже следит Роб — ловец драконов с чёрного рынка. Похитить малыша силой не вышло: в минуту опасности дракончик превращается в огромного грозного дракона. Тогда охотник надевает светлый парик и решает завоевать сердце его хозяйки. И чьё сердце окажется завоёванным, ещё большой вопрос.",
    "en": "Flying castles drift above a sea of lilac clouds. In one of them lives the guardian Nata with her little dragon: tiny, spiky, his scales sprinkled with stars, mad about tarragon soda and always ready to fly next door for salt. But Rob, a dragon hunter from the black market, has his eye on him. When the little dragon turns into a huge, fearsome beast at the first sign of danger, the hunter puts on a blond wig and sets out to win his owner's heart instead. Whose heart ends up won is another question.",
    "it": "Sopra un mare di nuvole lilla fluttuano castelli volanti. In uno vive la custode Nata con il suo draghetto: piccolo, spinoso, con le squame cosparse di stelle, matto per la bibita al dragoncello e sempre pronto a volare dai vicini a prendere il sale. Ma Rob, cacciatore di draghi del mercato nero, lo tiene d'occhio. Quando il draghetto, in pericolo, si trasforma in un drago enorme e terribile, il cacciatore indossa una parrucca bionda e decide di conquistare il cuore della sua padrona. Di chi sarà il cuore conquistato, però, è tutto da vedere."
   },
   "kind": {
    "es": "Música instrumental de la novela",
    "ru": "Инструментальная музыка к роману",
    "en": "Instrumental music from the novel",
    "it": "Musica strumentale del romanzo"
   },
   "discs": [
    {
     "name": {
      "es": "Corazón de dragón",
      "ru": "Сердце дракона",
      "en": "Dragon's Heart",
      "it": "Cuore di drago"
     },
     "cover": "img/mundos/serdce-drakona.jpg",
     "tracks": [
      {
       "t": "Сердце дракона",
       "src": "https://luisfader.github.io/podcasts/novels/serdce-drakona/music/01-serdce-drakona.mp3",
       "d": "2:54"
      },
      {
       "t": "Лети",
       "src": "https://luisfader.github.io/podcasts/novels/serdce-drakona/music/02-leti.mp3",
       "d": "2:39"
      },
      {
       "t": "Огненный поцелуй",
       "src": "https://luisfader.github.io/podcasts/novels/serdce-drakona/music/03-ognennyj-poceluj.mp3",
       "d": "2:07"
      },
      {
       "t": "Любовь дракона",
       "src": "https://luisfader.github.io/podcasts/novels/serdce-drakona/music/04-lyubov-drakona.mp3",
       "d": "3:41"
      },
      {
       "t": "Исцелённое сердце",
       "src": "https://luisfader.github.io/podcasts/novels/serdce-drakona/music/05-iscelennoe-serdce.mp3",
       "d": "3:19"
      }
     ],
     "pending": 0,
     "mood": "MEAAE",
     "voice": "iiiii"
    }
   ]
  },
  {
   "id": "golos",
   "repo": "golos",
   "title": "Голос",
   "lang": "ru",
   "author": "Роберт Фадер",
   "accent": "#4fb3e0",
   "place": {
    "es": "Sinea, aislada del mundo en una sola noche",
    "ru": "Синея, за одну ночь отрезанная от мира",
    "en": "Sinea, cut off from the world in a single night",
    "it": "Sinea, isolata dal mondo in una sola notte"
   },
   "tr": {
    "es": "La voz",
    "en": "The Voice",
    "it": "La voce"
   },
   "blurb": {
    "es": "En una sola noche, Sinea queda aislada del mundo: las autoridades huyen y de las viejas leyendas salen sombras, léshie y espíritus deformados que se alimentan del miedo. Sasha, cansada de su vida gris, oye una voz que la llama hacia el mar; su amiga Oxana, que no cree en nada de eso, termina arrastrada a la huida, y el estudiante Dima recibe un mensaje extraño en el teléfono. Delfines, una grieta antigua bajo la ciudad y una canción capaz de vencer a la oscuridad.",
    "ru": "Город Синея за одну ночь оказывается отрезанным от мира: власти бегут, а из старых легенд выходят тени — лешие и искажённые духи, питающиеся страхом. Саша, уставшая от серой жизни, слышит голос, который зовёт её к морю; её подруга Оксана, не верящая в мистику, оказывается втянута в бегство, а студент Дима получает странное сообщение. Дельфины, древний разлом под городом и песня, способная победить тьму.",
    "en": "In a single night Sinea is cut off from the world: the authorities flee, and out of old legends come shadows, leshies and twisted spirits that feed on fear. Sasha, tired of her grey life, hears a voice calling her to the sea; her friend Oxana, who believes in none of it, is dragged into the escape, and the student Dima gets a strange message on his phone. Dolphins, an ancient rift beneath the city and a song that can defeat the darkness.",
    "it": "In una sola notte Sinea resta isolata dal mondo: le autorità fuggono e dalle vecchie leggende escono ombre, leshie e spiriti deformati che si nutrono di paura. Sasha, stanca della sua vita grigia, sente una voce che la chiama verso il mare; la sua amica Oxana, che non crede a niente di tutto questo, viene trascinata nella fuga, e lo studente Dima riceve uno strano messaggio sul telefono. Delfini, un'antica frattura sotto la città e una canzone capace di vincere il buio."
   },
   "kind": {
    "es": "Música de la novela",
    "ru": "Музыка к роману",
    "en": "Music from the novel",
    "it": "Musica del romanzo"
   },
   "discs": [
    {
     "name": {
      "es": "Голос",
      "ru": "Голос",
      "en": "Голос",
      "it": "Голос"
     },
     "cover": "img/mundos/golos.jpg",
     "tracks": [
      {
       "t": "La ciudad acechada",
       "src": "https://luisfader.github.io/litmir/novels/golos/music/01-la-ciudad-acechada.mp3",
       "d": "3:28",
       "s": "Те, кто пришли без шума"
      },
      {
       "t": "Там, где поёт вода",
       "src": "https://luisfader.github.io/litmir/novels/golos/music/02-tam-gde-poyot-voda.mp3",
       "d": "3:58",
       "s": "Песнь освобождения",
       "v": "Саша",
       "ly": 1
      }
     ],
     "pending": 0,
     "mood": "ME",
     "voice": "iS"
    }
   ]
  },
  {
   "id": "dikij",
   "repo": "dikij-chas",
   "title": "Дикий час",
   "lang": "sr",
   "author": "Роберт Фадер",
   "accent": "#e0582e",
   "place": {
    "es": "Belgrado",
    "ru": "Белград",
    "en": "Belgrade",
    "it": "Belgrado"
   },
   "tr": {
    "es": "La hora salvaje",
    "en": "The Wild Hour",
    "it": "L'ora selvaggia"
   },
   "blurb": {
    "es": "Belgrado es una ciudad con secretos: bajo sus calles y sus murallas antiguas se esconden fuerzas de las que nadie quiere hablar. Luis, pintor y viajero solitario, llega a Serbia para dibujar ciudades y aprender el idioma. Un encuentro casual con Natasha, una mujer de carácter y con un pasado difícil, lo mete en un juego peligroso de leyendas antiguas, conspiradores e intrigas de espías. Y a veces es la ciudad la que te elige a vos.",
    "ru": "Белград — город с тайной: под его улицами и древними стенами скрываются силы, о которых предпочитают молчать. Луис, одинокий художник и путешественник, приезжает в Сербию, чтобы рисовать города и учить язык. Случайная встреча с Наташей — местной женщиной с характером и непростым прошлым — втягивает его в опасную игру, где переплетаются древние легенды, заговорщики и шпионские интриги. Иногда город выбирает тебя.",
    "en": "Belgrade is a city with a secret: beneath its streets and ancient walls lie forces no one likes to talk about. Luis, a lonely painter and traveller, comes to Serbia to draw cities and learn the language. A chance meeting with Natasha, a local woman with a strong character and a difficult past, pulls him into a dangerous game of ancient legends, conspirators and spy intrigue. Sometimes the city chooses you.",
    "it": "Belgrado è una città con un segreto: sotto le sue strade e le sue antiche mura si nascondono forze di cui nessuno vuole parlare. Luis, pittore e viaggiatore solitario, arriva in Serbia per disegnare città e imparare la lingua. Un incontro casuale con Natasha, una donna del posto con un carattere forte e un passato difficile, lo trascina in un gioco pericoloso di antiche leggende, cospiratori e intrighi di spie. A volte è la città a scegliere te."
   },
   "kind": {
    "es": "Música de la novela",
    "ru": "Музыка к роману",
    "en": "Music from the novel",
    "it": "Musica del romanzo"
   },
   "discs": [
    {
     "name": {
      "es": "Дикий час",
      "ru": "Дикий час",
      "en": "Дикий час",
      "it": "Дикий час"
     },
     "cover": "img/mundos/dikij-chas.jpg",
     "tracks": [
      {
       "t": "Моја тајна",
       "src": "audio/dikij-chas/01-moja-tajna.mp3",
       "d": "2:40",
       "ly": 1
      },
      {
       "t": "Љубав и бол",
       "src": "audio/dikij-chas/02-ljubav-i-bol.mp3",
       "d": "2:42",
       "ly": 1
      },
      {
       "t": "Дивљи час",
       "src": "audio/dikij-chas/03-divlji-chas.mp3",
       "d": "2:28",
       "ly": 1
      },
      {
       "t": "Хладноћа на планини",
       "src": "audio/dikij-chas/04-hladnoca-na-planini.mp3",
       "up": "2026-12-04T04:05:46Z",
       "d": "3:22",
       "ly": 1
      },
      {
       "t": "Ти си мој ветар",
       "src": "audio/dikij-chas/05-ti-si-moj-vetar.mp3",
       "up": "2026-12-04T04:05:46Z",
       "d": "2:26",
       "ly": 1
      },
      {
       "t": "Kad me pogledaš",
       "src": "audio/dikij-chas/06-kad-me-pogledas.mp3",
       "up": "2026-12-04T04:05:46Z",
       "d": "3:16",
       "ly": 1
      },
      {
       "t": "Кралица",
       "src": "audio/dikij-chas/07-kralica.mp3",
       "up": "2026-12-04T04:05:46Z",
       "d": "2:42",
       "ly": 1
      },
      {
       "t": "Судбина моја",
       "src": "audio/dikij-chas/08-sudbina-moja.mp3",
       "up": "2026-12-04T04:05:46Z",
       "d": "3:24",
       "ly": 1
      }
     ],
     "pending": 0,
     "mood": "ALAAAAFM",
     "voice": "SSSSSSSS"
    }
   ]
  },
  {
   "id": "duhi",
   "repo": "dikij-chas-duhi-gor",
   "title": "Дикий час: Духи гор",
   "lang": "ru",
   "author": "Роберт Фадер",
   "accent": "#e8a83e",
   "place": {
    "es": "Mendoza y la cordillera de los Andes",
    "ru": "Мендоса и Анды",
    "en": "Mendoza and the Andes",
    "it": "Mendoza e le Ande"
   },
   "tr": {
    "es": "La hora salvaje: Los espíritus de las montañas",
    "en": "The Wild Hour: Spirits of the Mountains",
    "it": "L'ora selvaggia: Gli spiriti delle montagne"
   },
   "blurb": {
    "es": "Mendoza siempre fue tierra de sol y de buen vino. Pero ahora ahí se habla un idioma extraño, ruso mezclado con castellano, los viñedos antiguos guardan rituales nuevos y las tradiciones locales se entrelazan con la cultura rusa como si siempre hubiera sido así. Luis y Natasha llegan a Mendoza sin sospechar que la realidad ya se agrietó. Algo despierta en las montañas, en lo profundo de los Andes se prepara un acontecimiento esperado demasiado tiempo, y cuando los espíritus de las montañas hablen, nadie va a poder hacerse el que no escucha.",
    "ru": "Мендоса — земля солнца и хорошего вина. Так было всегда. Но теперь здесь говорят на странном языке — русском, вперемешку с испанским. Старинные виноградники хранят новые ритуалы, а местные традиции переплетаются с русской культурой, словно так было испокон веков. Луис и Наташа приезжают в Мендосу, не подозревая, что реальность уже дала трещину. В горах что-то пробуждается, в глубине Анд зреет событие, которого ждали слишком долго. И когда духи гор заговорят, никто не сможет сделать вид, что не слышит.",
    "en": "Mendoza has always been a land of sun and good wine. But now people there speak a strange language, Russian mixed with Spanish; the old vineyards keep new rituals, and local traditions are woven together with Russian culture as if it had always been so. Luis and Natasha arrive in Mendoza without suspecting that reality has already cracked. Something is waking in the mountains, deep in the Andes an event long awaited is coming, and when the spirits of the mountains speak, no one will be able to pretend not to hear.",
    "it": "Mendoza è sempre stata terra di sole e di buon vino. Ma ora vi si parla una lingua strana, il russo mescolato allo spagnolo; i vecchi vigneti custodiscono nuovi rituali e le tradizioni locali si intrecciano con la cultura russa come se fosse sempre stato così. Luis e Natasha arrivano a Mendoza senza sospettare che la realtà si è già incrinata. Qualcosa si risveglia tra le montagne, nel cuore delle Ande matura un evento atteso troppo a lungo, e quando gli spiriti delle montagne parleranno nessuno potrà fingere di non sentire."
   },
   "kind": {
    "es": "Música de la novela",
    "ru": "Музыка к роману",
    "en": "Music from the novel",
    "it": "Musica del romanzo"
   },
   "discs": [
    {
     "name": {
      "es": "Дикий час: Духи гор",
      "ru": "Дикий час: Духи гор",
      "en": "Дикий час: Духи гор",
      "it": "Дикий час: Духи гор"
     },
     "cover": "img/mundos/dikij-chas-duhi-gor.jpg",
     "tracks": [
      {
       "t": "Духи гор",
       "src": "audio/dikij-chas-duhi-gor/01-duhi-gor.mp3",
       "up": "2026-12-12T18:45:00Z",
       "d": "3:24"
      },
      {
       "t": "Розовое небо",
       "src": "audio/dikij-chas-duhi-gor/02-rozovoe-nebo.mp3",
       "up": "2026-12-12T18:45:00Z",
       "d": "2:17"
      },
      {
       "t": "Виноградники",
       "src": "audio/dikij-chas-duhi-gor/03-vinogradniki.mp3",
       "up": "2026-12-12T18:45:00Z",
       "d": "2:11"
      },
      {
       "t": "Acequias",
       "src": "audio/dikij-chas-duhi-gor/04-acequias.mp3",
       "up": "2026-12-12T18:45:00Z",
       "d": "2:45"
      },
      {
       "t": "В горах",
       "src": "audio/dikij-chas-duhi-gor/05-v-gorah.mp3",
       "up": "2026-12-12T18:45:00Z",
       "d": "2:42"
      },
      {
       "t": "Красивое пробуждение",
       "src": "audio/dikij-chas-duhi-gor/06-krasivoe-probuzhdenie.mp3",
       "up": "2026-12-12T18:45:00Z",
       "d": "3:08"
      },
      {
       "t": "Играм и ја",
       "src": "audio/dikij-chas-duhi-gor/14-igram-i-ja.mp3",
       "up": "2026-12-22T22:13:16Z",
       "d": "5:03",
       "ly": 1,
       "lyt": [
        "es"
       ]
      },
      {
       "t": "Кралица",
       "src": "audio/dikij-chas-duhi-gor/07-kralica.mp3",
       "up": "2026-12-12T18:45:00Z",
       "d": "2:54"
      },
      {
       "t": "La reina",
       "src": "audio/dikij-chas-duhi-gor/08-la-reina.mp3",
       "up": "2026-12-12T18:45:00Z",
       "d": "3:15"
      },
      {
       "t": "Ветар и љубав",
       "src": "audio/dikij-chas-duhi-gor/09-vetar-i-ljubav.mp3",
       "up": "2026-12-12T18:45:00Z",
       "d": "3:22"
      },
      {
       "t": "Шта је љубав",
       "src": "audio/dikij-chas-duhi-gor/10-shta-je-ljubav.mp3",
       "up": "2026-12-12T18:45:00Z",
       "d": "2:52",
       "v": "Наташа"
      },
      {
       "t": "Duelo de amor",
       "src": "audio/dikij-chas-duhi-gor/11-duelo-de-amor.mp3",
       "up": "2026-12-12T18:45:00Z",
       "d": "3:37"
      },
      {
       "t": "La cumbia de combate",
       "src": "audio/dikij-chas-duhi-gor/12-la-cumbia-de-combate.mp3",
       "up": "2026-12-12T18:45:00Z",
       "d": "3:05"
      },
      {
       "t": "Furia en Los Andes",
       "src": "audio/dikij-chas-duhi-gor/13-furia-en-los-andes.mp3",
       "up": "2026-12-12T18:45:00Z",
       "d": "2:45"
      },
      {
       "t": "Играм и ја (II)",
       "src": "audio/dikij-chas-duhi-gor/15-igram-i-ja-ii.mp3",
       "up": "2026-12-22T22:13:16Z",
       "d": "4:47",
       "ly": 1,
       "lyt": [
        "es"
       ]
      }
     ],
     "pending": 0,
     "mood": "---------------",
     "voice": "SSSSSSSSSSSSSSS"
    }
   ]
  },
  {
   "id": "piramidy",
   "repo": "dikij-chas-tajna-piramid",
   "title": "Дикий час: Тайна пирамид",
   "lang": "ru",
   "author": "Роберт Фадер",
   "accent": "#f0913c",
   "place": {
    "es": "Belgrado y las pirámides de Visoko",
    "ru": "Белград и пирамиды Високо",
    "en": "Belgrade and the pyramids of Visoko",
    "it": "Belgrado e le piramidi di Visoko"
   },
   "tr": {
    "es": "La hora salvaje: El secreto de las pirámides",
    "en": "The Wild Hour: The Secret of the Pyramids",
    "it": "L'ora selvaggia: Il segreto delle piramidi"
   },
   "blurb": {
    "es": "En un balcón de Belgrado, frente al Danubio, Luis y Natasha por fin se dan una tarde de calma. Pero en un despacho sin nombre ya hay una carpeta con el nombre de ella, y en las montañas de Bosnia empiezan a despertar las antiguas pirámides de Visoko. Su energía no obedece a la ciencia ni a las armas: solo responde a un sentimiento tan fuerte que pueda unir corazones, almas y la realidad misma.",
    "ru": "На балконе в Белграде, над Дунаем, Луис и Наташа наконец позволяют себе спокойный вечер. Но в кабинете без вывески уже лежит папка с её именем, а в горах Боснии начинают пробуждаться древние пирамиды Високо. Их энергия не подчиняется науке и не слушается оружия — она откликается только на чувства, настолько сильные, что способны соединить сердца, души и саму реальность.",
    "en": "On a balcony in Belgrade, above the Danube, Luis and Natasha finally allow themselves a quiet evening. But in an office with no sign on the door a file with her name is already waiting, and in the mountains of Bosnia the ancient pyramids of Visoko begin to awaken. Their energy obeys neither science nor weapons: it answers only to feelings strong enough to join hearts, souls and reality itself.",
    "it": "Su un balcone di Belgrado, sopra il Danubio, Luis e Natasha si concedono finalmente una sera tranquilla. Ma in un ufficio senza insegna c'è già una cartella con il nome di lei, e sulle montagne della Bosnia le antiche piramidi di Visoko cominciano a risvegliarsi. La loro energia non obbedisce né alla scienza né alle armi: risponde solo a sentimenti così forti da unire cuori, anime e la realtà stessa."
   },
   "kind": {
    "es": "Música de la novela",
    "ru": "Музыка к роману",
    "en": "Music from the novel",
    "it": "Musica del romanzo"
   },
   "discs": [
    {
     "name": {
      "es": "Дикий час: Тайна пирамид",
      "ru": "Дикий час: Тайна пирамид",
      "en": "Дикий час: Тайна пирамид",
      "it": "Дикий час: Тайна пирамид"
     },
     "cover": "img/mundos/dikij-chas-tajna-piramid.jpg",
     "tracks": [
      {
       "t": "Эпический поцелуй",
       "src": "audio/dikij-chas-tajna-piramid/01-epicheskij-poceluj.mp3",
       "d": "3:33"
      },
      {
       "t": "Огненная игра",
       "src": "audio/dikij-chas-tajna-piramid/02-ognennaya-igra.mp3",
       "d": "2:31"
      },
      {
       "t": "Кралица",
       "src": "audio/dikij-chas-tajna-piramid/03-kralica.mp3",
       "d": "2:42"
      },
      {
       "t": "Пробуждение любви",
       "src": "audio/dikij-chas-tajna-piramid/04-probuzhdenie-lyubvi.mp3",
       "d": "3:53"
      }
     ],
     "pending": 0,
     "mood": "AFAA",
     "voice": "SSSS"
    }
   ]
  },
  {
   "id": "tangotriste",
   "repo": "la-hora-salvaje-tango",
   "title": "La hora salvaje: El tango más triste",
   "lang": "es",
   "author": "Luis Fader",
   "accent": "#ea6f7c",
   "place": {
    "es": "Belgrado y Buenos Aires",
    "ru": "Белград и Буэнос-Айрес",
    "en": "Belgrade and Buenos Aires",
    "it": "Belgrado e Buenos Aires"
   },
   "tr": {
    "ru": "Дикий час: Самое грустное танго",
    "en": "The Wild Hour: The Saddest Tango",
    "it": "L'ora selvaggia: Il tango più triste"
   },
   "blurb": {
    "es": "Una noche de septiembre en Belgrado, Luis y Nátasha reciben una llamada desde Buenos Aires: Sergio, el padre de Luis, no puede dejar de llorar. Y no es el único: hace dos semanas que los hombres de toda la Argentina lloran por cualquier cosa, mientras las mujeres se ríen. Alguien lo hizo a propósito. Para descubrir quién, la pareja vuela a Buenos Aires, donde los esperan un cetro misterioso, monstruos de leyenda, estatuas que se mueven… y el tango más triste, que Luis nunca se animó a bailar con Nátasha.",
    "ru": "Сентябрьским вечером в Белграде Луису и Наташе звонят из Буэнос-Айреса: Серхио, отец Луиса, не может перестать плакать. И не он один: уже две недели мужчины по всей Аргентине плачут из-за любой мелочи, а женщины смеются. Кто-то сделал это нарочно. Чтобы узнать кто, пара летит в Буэнос-Айрес, где их ждут таинственный скипетр, чудовища из легенд, ожившие статуи… и самое грустное танго, которое Луис так и не решился станцевать с Наташей.",
    "en": "One September night in Belgrade, Luis and Natasha get a call from Buenos Aires: Sergio, Luis's father, cannot stop crying. And he is not the only one: for two weeks men all over Argentina have been weeping over anything at all, while the women laugh. Someone did it on purpose. To find out who, the couple fly to Buenos Aires, where a mysterious sceptre, monsters of legend and statues that move await them… and the saddest tango, the one Luis never dared to dance with Natasha.",
    "it": "Una notte di settembre a Belgrado, Luis e Natasha ricevono una telefonata da Buenos Aires: Sergio, il padre di Luis, non riesce a smettere di piangere. E non è il solo: da due settimane gli uomini di tutta l'Argentina piangono per qualsiasi cosa, mentre le donne ridono. Qualcuno l'ha fatto apposta. Per scoprire chi, la coppia vola a Buenos Aires, dove li aspettano uno scettro misterioso, mostri leggendari, statue che si muovono… e il tango più triste, che Luis non ha mai avuto il coraggio di ballare con Natasha."
   },
   "kind": {
    "es": "Música de la novela",
    "ru": "Музыка к роману",
    "en": "Music from the novel",
    "it": "Musica del romanzo"
   },
   "discs": [
    {
     "name": {
      "es": "La hora salvaje: El tango más triste",
      "ru": "La hora salvaje: El tango más triste",
      "en": "La hora salvaje: El tango más triste",
      "it": "La hora salvaje: El tango más triste"
     },
     "released": "2026-12-31",
     "nonew": 1,
     "cover": "img/mundos/la-hora-salvaje-tango.jpg",
     "tracks": [
      {
       "t": "Nunca me sacaste a bailar",
       "src": "audio/la-hora-salvaje-tango/01-nunca-me-sacaste-a-bailar.mp3",
       "up": "2026-12-31T12:50:32Z",
       "d": "4:03",
       "ly": 1
      }
     ],
     "pending": 0,
     "mood": "L",
     "voice": "S"
    }
   ]
  },
  {
   "id": "lepestki",
   "repo": "zhenshchina-iz-lepestkov",
   "title": "Женщина из лепестков",
   "lang": "ru",
   "author": "Роберт Фадер",
   "accent": "#e2566f",
   "place": {
    "es": "Una ciudad de adoquines y la Biblioteca del Amor",
    "ru": "Город старинных улиц и Библиотека Любви",
    "en": "A town of cobbled streets and the Library of Love",
    "it": "Una città di ciottoli e la Biblioteca dell'Amore"
   },
   "tr": {
    "es": "La mujer de pétalos",
    "en": "The Woman of Petals",
    "it": "La donna di petali"
   },
   "blurb": {
    "es": "Una tarde dorada, un desconocido de ojos gris azulados detiene a Rosa en plena calle, le da una rosa roja y le dice: «Sos muy linda». Minutos después la flor se deshace en sus manos y una lluvia de pétalos luminosos despierta en ella, a los cuarenta y ocho años, un poder que no conocía. Pero detrás del milagro llegan las Brujas de la Discordia, que cada cien años se alimentan del brillo ajeno. Junto a Alex, Rosa busca la respuesta en la Biblioteca del Amor.",
    "ru": "Однажды золотистым вечером незнакомец с серо-голубыми глазами останавливает Розу посреди улицы, протягивает ей алую розу и говорит: «Ты очень красивая». Через несколько минут цветок рассыпается в её руках, и дождь светящихся лепестков пробуждает в сорокавосьмилетней женщине неведомую силу. Но вслед за чудом приходят Ведьмы Раздора, которые раз в сто лет питаются чужим сиянием. Вместе с Алексом Роза ищет ответ в Библиотеке Любви.",
    "en": "One golden evening a stranger with grey-blue eyes stops Rosa in the middle of the street, hands her a red rose and says: “You are very beautiful.” Minutes later the flower crumbles in her hands, and a rain of glowing petals awakens in this forty-eight-year-old woman a power she never knew she had. But after the miracle come the Witches of Discord, who every hundred years feed on other people's radiance. With Alex, Rosa looks for the answer in the Library of Love.",
    "it": "Una sera dorata uno sconosciuto dagli occhi grigio-azzurri ferma Rosa in mezzo alla strada, le porge una rosa rossa e le dice: «Sei bellissima». Pochi minuti dopo il fiore si sfalda tra le sue mani e una pioggia di petali luminosi risveglia in lei, a quarantotto anni, un potere che non sapeva di avere. Ma dopo il miracolo arrivano le Streghe della Discordia, che ogni cento anni si nutrono dello splendore altrui. Insieme ad Alex, Rosa cerca la risposta nella Biblioteca dell'Amore."
   },
   "kind": {
    "es": "Música de la novela",
    "ru": "Музыка к роману",
    "en": "Music from the novel",
    "it": "Musica del romanzo"
   },
   "discs": [
    {
     "name": {
      "es": "Женщина из лепестков",
      "ru": "Женщина из лепестков",
      "en": "Женщина из лепестков",
      "it": "Женщина из лепестков"
     },
     "cover": "img/mundos/zhenshchina-iz-lepestkov.jpg",
     "tracks": [
      {
       "t": "Женщина из лепестков",
       "src": "audio/zhenshchina-iz-lepestkov/01-zhenshchina-iz-lepestkov.mp3",
       "d": "2:43"
      }
     ],
     "pending": 0,
     "mood": "A",
     "voice": "i"
    }
   ]
  },
  {
   "id": "mashina",
   "repo": "mashina-snov",
   "title": "Машина снов",
   "lang": "ru",
   "author": "Роберт Фадер",
   "accent": "#8fa6d6",
   "place": {
    "es": "Sinea, una ciudad junto al mar",
    "ru": "Синея, город у моря",
    "en": "Sinea, a town by the sea",
    "it": "Sinea, una città sul mare"
   },
   "tr": {
    "es": "La máquina de los sueños",
    "en": "The Dream Machine",
    "it": "La macchina dei sogni"
   },
   "blurb": {
    "es": "Irina es psicóloga en Sinea. Está harta de la gente y cuenta los días que faltan para unas vacaciones lo más lejos posible de todos. Pero un día un paciente le cuenta que sueña con el fin del mundo: el mar se retira de la costa y, por el fondo desnudo, cuatro jinetes avanzan hacia la ciudad. Al día siguiente otra mujer describe el mismo sueño, hasta el último detalle. Y después los jinetes llegan también a los sueños de Irina. ¿Autosugestión, o algo que ningún manual de psicología puede explicar?",
    "ru": "Ирина — психолог из Синеи. Она смертельно устала от людей и считает дни до отпуска, который хочет провести как можно дальше от всех. Но однажды клиент рассказывает ей, что ему снится конец света: море уходит от берега, и по обнажённому дну к городу едут четыре всадника. На следующий день другая женщина описывает тот же сон, до мельчайших деталей. А потом всадники приходят и к самой Ирине. Самовнушение? Или что-то, чего не объяснит ни один учебник психологии?",
    "en": "Irina is a psychologist in Sinea. She is sick to death of people and counts the days until a holiday as far away from everyone as possible. But one day a client tells her that he dreams of the end of the world: the sea pulls back from the shore, and four horsemen ride toward the town across the bared seabed. The next day another woman describes the same dream, down to the smallest detail. And then the horsemen come to Irina herself. Self-suggestion? Or something no psychology textbook can explain?",
    "it": "Irina è una psicologa di Sinea. È stanca morta della gente e conta i giorni che mancano a una vacanza il più lontano possibile da tutti. Ma un giorno un paziente le racconta di sognare la fine del mondo: il mare si ritira dalla riva e, sul fondale scoperto, quattro cavalieri avanzano verso la città. Il giorno dopo un'altra donna descrive lo stesso sogno, fin nei minimi dettagli. E poi i cavalieri arrivano anche nei sogni di Irina. Autosuggestione? O qualcosa che nessun manuale di psicologia può spiegare?"
   },
   "kind": {
    "es": "Música de la novela",
    "ru": "Музыка к роману",
    "en": "Music from the novel",
    "it": "Musica del romanzo"
   },
   "discs": [
    {
     "name": {
      "es": "Машина снов",
      "ru": "Машина снов",
      "en": "Машина снов",
      "it": "Машина снов"
     },
     "cover": "img/mundos/mashina-snov.jpg",
     "released": "2026-12-13",
     "nonew": 1,
     "tracks": [
      {
       "t": "Я вижу тебя во сне",
       "src": "audio/mashina-snov/01-ya-vizhu-tebya-vo-sne.mp3",
       "up": "2026-12-13T18:52:00Z",
       "d": "3:18",
       "ly": 1
      }
     ],
     "pending": 0,
     "mood": "M",
     "voice": "S"
    }
   ]
  },
  {
   "id": "scrittore",
   "repo": "lo-scrittore",
   "title": "Lo scrittore",
   "lang": "it",
   "author": "Roberto Fader",
   "accent": "#4fa3a0",
   "place": {
    "es": "Sinea, una ciudad junto al mar",
    "ru": "Синея, город у моря",
    "en": "Sinea, a town by the sea",
    "it": "Sinea, una città sul mare"
   },
   "blurb": {
    "es": "En Sinea todos ven criaturas imposibles: brujas en los hornos, dragones en los patios de las escuelas, bestias en los lagos. La periodista Carla Sabatini entrevista a los testigos, y cada uno le entrega un papelito con una sola palabra. Las palabras forman de a poco una frase, y la frase lleva a Ernesto Vadi, un escritor que ya no logra escribir historias lindas y que usó una magia antigua para darles vida a las palabras.",
    "ru": "В Синее все видят невозможных существ: ведьм в печах, драконов во дворах школ, чудовищ в озёрах. Журналистка Карла Сабатини расспрашивает свидетелей, и каждый отдаёт ей записку с одним-единственным словом. Слова понемногу складываются во фразу, а фраза ведёт к Эрнесто Вади — писателю, который больше не может писать красивые истории и оживил слова с помощью древней магии.",
    "en": "In Sinea everyone is seeing impossible creatures: witches in the ovens, dragons in the schoolyards, beasts in the lakes. Journalist Carla Sabatini interviews the witnesses, and each one hands her a note with a single word on it. Little by little the words form a sentence, and the sentence leads to Ernesto Vadi, a writer who can no longer write beautiful stories and has used an ancient magic to bring words to life.",
    "it": "A Sinea tutti vedono creature impossibili: streghe nei forni, draghi nei cortili delle scuole, bestie nei laghi. La giornalista Carla Sabatini intervista i testimoni, e ognuno le consegna un biglietto con una sola parola. Le parole formano piano piano una frase, e la frase porta a Ernesto Vadi, uno scrittore che non riesce più a scrivere storie belle e ha usato una magia antica per dare vita alle parole."
   },
   "kind": {
    "es": "Música de la novela",
    "ru": "Музыка к роману",
    "en": "Music from the novel",
    "it": "Musica del romanzo"
   },
   "discs": [
    {
     "name": {
      "es": "Lo scrittore",
      "ru": "Lo scrittore",
      "en": "Lo scrittore",
      "it": "Lo scrittore"
     },
     "cover": "img/mundos/lo-scrittore.jpg",
     "released": "2026-12-22",
     "nonew": 1,
     "tracks": [
      {
       "t": "Sinea di notte",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/sinea-di-notte.mp3",
       "up": "2026-12-22T10:18:00Z",
       "d": "2:22",
       "s": "Un biglietto, una parola, una porta azzurra",
       "ly": 1
      },
      {
       "t": "I lupi saltarini",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/i-lupi-saltarini.mp3",
       "up": "2026-12-22T10:19:00Z",
       "d": "2:30",
       "s": "La strada nel bosco, di notte",
       "ly": 1
      },
      {
       "t": "Diecimila libri",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/diecimila-libri.mp3",
       "up": "2026-12-22T10:20:00Z",
       "d": "3:08",
       "s": "Morwenna nella sua torre",
       "ly": 1
      },
      {
       "t": "La porta aperta",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/la-porta-aperta.mp3",
       "up": "2026-12-22T10:21:00Z",
       "d": "2:52",
       "s": "Carla ed Ernesto",
       "ly": 1
      }
     ],
     "pending": 0,
     "mood": "MMLA",
     "voice": "SSSS"
    }
   ],
   "tr": {
    "es": "El escritor",
    "ru": "Писатель",
    "en": "The Writer"
   }
  },
  {
   "id": "ladro",
   "repo": "ladro-di-cuori",
   "title": "Ladro di cuori",
   "lang": "it",
   "author": "Roberto Fader",
   "accent": "#c8553d",
   "place": {
    "es": "Florencia, las villas de las colinas",
    "ru": "Флоренция, виллы на холмах",
    "en": "Florence, the villas in the hills",
    "it": "Firenze, le ville sulle colline"
   },
   "blurb": {
    "es": "Alessio vive en Florencia, ama el arte y siempre busca una aventura nueva. Una noche entra en la villa de Laura Bellini, una rica coleccionista, para robar un cuadro pequeño. Pero ella lo descubre, y le propone un trato: que robe para ella un Botticelli de la casa de una amiga.",
    "ru": "Алессио живёт во Флоренции, любит искусство и всегда ищет новых приключений. Однажды ночью он пробирается на виллу богатой коллекционерки Лауры Беллини, чтобы украсть маленькую картину. Но Лаура застаёт его и предлагает сделку: украсть для неё Боттичелли из дома подруги.",
    "en": "Alessio lives in Florence, loves art and is always looking for a new adventure. One night he slips into the villa of Laura Bellini, a wealthy collector, to steal a small painting. But she catches him and offers a deal: steal a Botticelli for her from a friend's house.",
    "it": "Alessio vive a Firenze, ama l'arte e cerca sempre una nuova avventura. Una notte entra nella villa di Laura Bellini, una ricca collezionista, per rubare un piccolo quadro. Ma lei lo scopre e gli propone un patto: rubare per lei un Botticelli dalla casa di un'amica."
   },
   "kind": {
    "es": "Música de la novela",
    "ru": "Музыка к роману",
    "en": "Music from the novel",
    "it": "Musica del romanzo"
   },
   "discs": [
    {
     "name": {
      "es": "Ladro di cuori",
      "ru": "Ladro di cuori",
      "en": "Ladro di cuori",
      "it": "Ladro di cuori"
     },
     "cover": "img/mundos/ladro-di-cuori.jpg",
     "released": "2026-12-28",
     "nonew": 1,
     "tracks": [
      {
       "t": "Ora siamo amici",
       "src": "audio/ladrodicuori/01-ora-siamo-amici.mp3",
       "up": "2026-12-28T23:04:00Z",
       "d": "3:33",
       "s": "La proposta di Laura",
       "ly": 1
      },
      {
       "t": "Era solo un gatto",
       "src": "audio/ladrodicuori/02-era-solo-un-gatto.mp3",
       "up": "2026-12-28T23:23:00Z",
       "d": "2:58",
       "s": "Alessio nel giardino di Sofia",
       "ly": 1
      },
      {
       "t": "Nessuno me l'ha mai detto",
       "src": "audio/ladrodicuori/03-nessuno-me-l-ha-mai-detto.mp3",
       "up": "2026-12-28T23:24:00Z",
       "d": "3:00",
       "s": "Laura, la prima notte",
       "ly": 1
      },
      {
       "t": "Tu sei il mio segreto",
       "src": "https://luisfader.github.io/animaitaliana/assets/audio/tu-sei-mio-segreto.mp3",
       "d": "2:25",
       "nolast": 1
      }
     ],
     "pending": 0,
     "mood": "MMAA",
     "voice": "SSSS"
    }
   ],
   "tr": {
    "es": "Ladrón de corazones",
    "ru": "Похититель сердец",
    "en": "Thief of Hearts"
   }
  },
  {
   "id": "podzemni",
   "repo": "podzemni-tajemstvi",
   "title": "Podzemní tajemství",
   "lang": "cs",
   "author": "Robert Fader",
   "accent": "#c8404f",
   "place": {
    "es": "Praga y su ciudad subterránea",
    "ru": "Прага и её подземелья",
    "en": "Prague and the city beneath it",
    "it": "Praga e la sua città sotterranea"
   },
   "blurb": {
    "es": "Luis, un músico argentino, conoce a Jana en un café de Praga. Con Mark, detective y fotógrafo, y Lucie, guía de la ciudad, bajan a la Praga subterránea, donde la música de Luis despierta a la triste princesa Ludmila. Para salvar la ciudad harán falta una canción y una falda bordó bordada.",
    "ru": "Луис, музыкант из Аргентины, знакомится с Яной в пражском кафе. Вместе с детективом и фотографом Марком и экскурсоводом Луцией они спускаются в подземелья Праги, где музыка Луиса пробуждает печальную принцессу Людмилу. Чтобы спасти город, понадобятся песня и бордовая юбка с вышивкой.",
    "en": "Luis, a musician from Argentina, meets Jana in a Prague café. With Mark, a detective and photographer, and Lucie, a city guide, they go down into underground Prague, where Luis's music awakens the sad princess Ludmila. Saving the city will take a song and an embroidered burgundy skirt.",
    "it": "Luis, un musicista argentino, incontra Jana in un caffè di Praga. Con Mark, detective e fotografo, e Lucie, guida della città, scendono nella Praga sotterranea, dove la musica di Luis risveglia la triste principessa Ludmila. Per salvare la città serviranno una canzone e una gonna bordeaux ricamata."
   },
   "kind": {
    "es": "Música de la novela",
    "ru": "Музыка к роману",
    "en": "Music from the novel",
    "it": "Musica del romanzo"
   },
   "discs": [
    {
     "name": {
      "es": "Podzemní tajemství",
      "ru": "Podzemní tajemství",
      "en": "Podzemní tajemství",
      "it": "Podzemní tajemství"
     },
     "cover": "img/mundos/podzemni-tajemstvi.jpg",
     "released": "2027-01-02",
     "tracks": [
      {
       "t": "Tanči na mostě",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/album/podzemni-tajemstvi/tanci-na-moste.mp3",
       "up": "2027-01-02T01:15:00Z",
       "d": "4:04",
       "s": "Jana tančí na Karlově mostě",
       "ly": 1
      }
     ],
     "pending": 0,
     "mood": "E",
     "voice": "S"
    }
   ],
   "tr": {
    "es": "Misterio subterráneo",
    "ru": "Подземная тайна",
    "en": "Underground Mystery"
   }
  },
  {
   "id": "inverno",
   "repo": "amore-d-inverno",
   "title": "Amore d'inverno",
   "lang": "it",
   "author": "Roberto Fader",
   "accent": "#6f9be0",
   "place": {
    "es": "El castillo de Valneve y el Bosque Blanco",
    "ru": "Замок Вальневе и Белый лес",
    "en": "Valneve Castle and the White Forest",
    "it": "Il castello di Valneve e il Bosco Bianco"
   },
   "blurb": {
    "es": "Murat tiene una misión: proteger a la princesa Nidia. Pero Nidia no quiere un guardia y tiene mil ideas para escaparse. Entre un té salado, un bosque peligroso y una gran sorpresa, los dos descubren que el coraje y el amor pueden cambiarlo todo.",
    "ru": "У Мурата важное задание: охранять принцессу Нидию. Вот только Нидии телохранитель не нужен, зато у неё есть тысяча идей, как от него сбежать. Солёный чай, опасный лес и одна большая неожиданность — и оба узнают, что смелость и любовь могут изменить всё.",
    "en": "Murat has a mission: to protect Princess Nidia. But Nidia doesn't want a guard, and she has a thousand ideas for getting away from him. Between a salty cup of tea, a dangerous forest and one big surprise, the two discover that courage and love can change everything.",
    "it": "Murat ha una missione: proteggere la principessa Nidia. Ma Nidia non vuole una guardia e ha mille idee per scappare. Tra un tè salato, un bosco pericoloso e una grande sorpresa, i due scoprono che il coraggio e l'amore possono cambiare tutto."
   },
   "kind": {
    "es": "Música de la novela",
    "ru": "Музыка к роману",
    "en": "Music from the novel",
    "it": "Musica del romanzo"
   },
   "discs": [
    {
     "name": {
      "es": "Amore d'inverno",
      "ru": "Amore d'inverno",
      "en": "Amore d'inverno",
      "it": "Amore d'inverno"
     },
     "cover": "img/mundos/amore-d-inverno.jpg",
     "released": "2027-01-01",
     "tracks": [
      {
       "t": "Stella d'inverno",
       "src": "https://luisfader.github.io/radiofader/audio/music/it/stella-d-inverno.mp3",
       "up": "2027-01-01T23:50:00Z",
       "d": "3:39",
       "s": "Nidia cerca il fiore nel Bosco Bianco",
       "ly": 1
      },
      {
       "t": "No, per amore",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/album/amore-d-inverno/no-per-amore.mp3",
       "up": "2027-01-01T23:58:00Z",
       "d": "3:18",
       "s": "Murat parte nella tempesta",
       "ly": 1
      },
      {
       "t": "La primavera può aspettare",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/album/amore-d-inverno/la-primavera-puo-aspettare.mp3",
       "up": "2027-01-02T00:08:00Z",
       "d": "3:55",
       "s": "Nidia e Murat nella serra, il finale",
       "ly": 1
      }
     ],
     "pending": 0,
     "mood": "AAA",
     "voice": "SSS"
    }
   ],
   "tr": {
    "es": "Amor de invierno",
    "ru": "Зимняя любовь",
    "en": "Winter Love"
   }
  },
  {
   "id": "zima",
   "repo": "zimnyaya-muzyka",
   "title": "Зимняя музыка",
   "lang": "ru",
   "author": "Luis Fader",
   "accent": "#7fa8e0",
   "indep": 1,
   "place": {
    "es": "Fuera de las novelas",
    "ru": "Вне романов",
    "en": "Outside the novels",
    "it": "Fuori dai romanzi"
   },
   "tr": {
    "es": "Música de invierno",
    "en": "Winter Music",
    "it": "Musica d'inverno"
   },
   "blurb": {
    "es": "Este álbum no es la banda sonora de ninguna novela: es música independiente de Luis Fader. Once instrumentales sobre el invierno, con nevadas nocturnas, ventiscas, un castillo de hielo y un beso en la nieve. Acá no hay personajes ni trama que seguir, así que la historia la pone quien escucha. Es música creada entre 2023 y 2025 y publicada en un solo álbum el 1 de enero de 2027.",
    "ru": "Этот альбом — не саундтрек к роману, а независимая музыка Луиса Фадера. Одиннадцать инструментальных пьес о зиме: ночной снегопад, метель, ледяной замок, поцелуй на снегу. Здесь нет ни героев, ни сюжета, и историю каждый слушатель придумывает сам. Музыка создана в 2023–2025 годах и издана одним альбомом 1 января 2027 года.",
    "en": "This album is not the soundtrack to any novel: it is Luis Fader's independent music. Eleven instrumentals about winter, with snow falling at night, blizzards, an ice castle and a kiss in the snow. There are no characters or plot to follow here, so the story is up to the listener. The music was created between 2023 and 2025 and released as a single album on January 1, 2027.",
    "it": "Questo album non è la colonna sonora di nessun romanzo: è musica indipendente di Luis Fader. Undici brani strumentali sull'inverno, tra nevicate notturne, bufere, un castello di ghiaccio e un bacio sulla neve. Qui non ci sono personaggi né una trama da seguire, quindi la storia la immagina chi ascolta. È musica creata tra il 2023 e il 2025 e pubblicata in un unico album il 1º gennaio 2027."
   },
   "kind": {
    "es": "Álbum independiente",
    "ru": "Независимый альбом",
    "en": "Independent album",
    "it": "Album indipendente"
   },
   "discs": [
    {
     "name": {
      "es": "Зимняя музыка",
      "ru": "Зимняя музыка",
      "en": "Зимняя музыка",
      "it": "Зимняя музыка"
     },
     "cover": "img/mundos/zimnyaya-muzyka.jpg",
     "released": "2027-01-01",
     "tracks": [
      {
       "t": "Ночной снегопад",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/album/zimnyaya-muzyka/01-nochnoj-snegopad.mp3",
       "up": "2027-01-01T14:32:00Z",
       "d": "3:44"
      },
      {
       "t": "Замороженные надежды",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/album/zimnyaya-muzyka/02-zamorozhennye-nadezhdy.mp3",
       "up": "2027-01-01T14:32:00Z",
       "d": "3:31"
      },
      {
       "t": "Лабиринт надежд",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/album/zimnyaya-muzyka/03-labirint-nadezhd.mp3",
       "up": "2027-01-01T14:32:00Z",
       "d": "2:32"
      },
      {
       "t": "Ледяной замок",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/album/zimnyaya-muzyka/04-ledyanoj-zamok.mp3",
       "up": "2027-01-01T14:32:00Z",
       "d": "2:48"
      },
      {
       "t": "Метель",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/album/zimnyaya-muzyka/05-metel.mp3",
       "up": "2027-01-01T14:32:00Z",
       "d": "5:28"
      },
      {
       "t": "Мороз",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/album/zimnyaya-muzyka/06-moroz.mp3",
       "up": "2027-01-01T14:32:00Z",
       "d": "4:39"
      },
      {
       "t": "Хрустальный взгляд",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/album/zimnyaya-muzyka/07-na-vstrechu.mp3",
       "up": "2027-01-01T14:32:00Z",
       "d": "2:48"
      },
      {
       "t": "Снежки",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/album/zimnyaya-muzyka/08-snezhki.mp3",
       "up": "2027-01-01T14:32:00Z",
       "d": "4:16"
      },
      {
       "t": "Снежный поцелуй",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/album/zimnyaya-muzyka/09-snezhnyj-poceluj.mp3",
       "up": "2027-01-01T14:32:00Z",
       "d": "3:44"
      },
      {
       "t": "Холодный выдох",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/album/zimnyaya-muzyka/10-holodnyj-vydoh.mp3",
       "up": "2027-01-01T14:32:00Z",
       "d": "4:32"
      },
      {
       "t": "Загадочная душа",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/album/zimnyaya-muzyka/11-zagadochnaya-dusha.mp3",
       "up": "2027-01-01T14:32:00Z",
       "d": "3:18"
      }
     ],
     "pending": 0,
     "mood": "MLMMFLEEALM",
     "voice": "iiiiiiiiiii"
    }
   ]
  },
  {
   "id": "radio-ru",
   "repo": "radio-fader-ru",
   "title": "Radio Fader",
   "lang": "ru",
   "author": "Luis Fader",
   "accent": "#c9a45c",
   "place": {
    "es": "Radio Fader, la radio rusa · hora de Moscú",
    "ru": "Radio Fader · московское время",
    "en": "Radio Fader, the Russian station · Moscow time",
    "it": "Radio Fader, la radio russa · ora di Mosca"
   },
   "blurb": {
    "es": "Lo que suena en Radio Fader y no es de ninguna novela: canciones e instrumentales en ruso, de Luis Fader y de sus bandas, tal como pasan por la radio.",
    "ru": "То, что звучит на Radio Fader и не относится ни к одному роману: песни и инструменталы на русском Луиса Фадера и его групп — как в эфире.",
    "en": "What plays on Radio Fader outside the novels: songs and instrumentals in Russian by Luis Fader and his bands, just as they go out on air.",
    "it": "Quello che suona su Radio Fader fuori dai romanzi: canzoni e brani strumentali in russo di Luis Fader e delle sue band, così come vanno in onda."
   },
   "kind": {
    "es": "Música de la radio",
    "ru": "Музыка радио",
    "en": "Music from the radio",
    "it": "Musica della radio"
   },
   "radio": "ru",
   "discs": [
    {
     "name": {
      "es": "Radio Fader: в эфире",
      "ru": "Radio Fader: в эфире",
      "en": "Radio Fader: в эфире",
      "it": "Radio Fader: в эфире"
     },
     "cover": "img/mundos/radio-fader-ru.jpg",
     "tracks": [
      {
       "t": "L'Ombre de toi",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/fr/l-ombre-de-toi.mp3",
       "d": "4:37",
       "s": "Jennifer",
       "nolast": 1
      },
      {
       "t": "Lune dorée",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/fr/lune-doree.mp3",
       "d": "3:28",
       "s": "Jennifer",
       "nolast": 1
      },
      {
       "t": "Kötü sultan",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/tr/kotu-sultan.mp3",
       "d": "3:13",
       "s": "Yanan Gül",
       "nolast": 1
      },
      {
       "t": "L'amour n'est pas une utopie",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/fr/l-amour-n-est-pas-une-utopie.mp3",
       "d": "3:52",
       "s": "Camille",
       "nolast": 1
      },
      {
       "t": "Tu es mon étoile",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/fr/tu-es-mon-etoile.mp3",
       "d": "3:38",
       "nolast": 1
      },
      {
       "t": "Снежное сердце",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/ru/snezhnoe-serdce.mp3",
       "d": "2:50",
       "nolast": 1
      },
      {
       "t": "Спящая красавица",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/ru/spyashchaya-krasavica.mp3",
       "d": "3:30",
       "nolast": 1
      },
      {
       "t": "Écoute la voix",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/fr/ecoute-la-voix.mp3",
       "d": "3:22",
       "nolast": 1
      },
      {
       "t": "Sen Benim Kalemsin",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/tr/sen-benim-kalemsin.mp3",
       "d": "4:08",
       "nolast": 1
      },
      {
       "t": "Рассвет",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/ru/rassvet.mp3",
       "d": "2:19",
       "nolast": 1
      },
      {
       "t": "Небесные слёзы",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/ru/nebesnye-slezy.mp3",
       "d": "3:31",
       "nolast": 1
      },
      {
       "t": "Стремление",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/ru/stremlenie.mp3",
       "d": "3:19",
       "nolast": 1
      },
      {
       "t": "Идёт снег",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/ru/idyot-sneg.mp3",
       "d": "7:39",
       "nolast": 1
      },
      {
       "t": "Утро",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/ru/utro.mp3",
       "d": "3:20",
       "nolast": 1
      },
      {
       "t": "Рядом с тобой",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/ru/ryadom-s-toboj.mp3",
       "d": "3:29",
       "nolast": 1
      },
      {
       "t": "Let me dream",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/en/let-me-dream.mp3",
       "d": "2:58",
       "s": "The Robert Project",
       "nolast": 1
      },
      {
       "t": "In the moonlight",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/en/in-the-moonlight.mp3",
       "d": "3:50",
       "s": "Jennifer",
       "nolast": 1
      },
      {
       "t": "Космический снегопад",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/ru/kosmicheskij-snegopad.mp3",
       "d": "4:28",
       "nolast": 1
      },
      {
       "t": "Сила скрипки",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/ru/sila-skripki.mp3",
       "d": "4:25",
       "nolast": 1
      },
      {
       "t": "Город на паузе",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/ru/gorod-na-pauze.mp3",
       "d": "4:02",
       "nolast": 1
      },
      {
       "t": "Caricias misteriosas (Таинственные ласки)",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/ru/caricias-misteriosas.mp3",
       "d": "2:50",
       "nolast": 1
      },
      {
       "t": "Brillos (Блики)",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/ru/brillos.mp3",
       "d": "3:22",
       "nolast": 1
      },
      {
       "t": "Прекрасная женщина",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/programs/nostalgia-prekrasnaya-zhenshchina.mp3",
       "d": "3:01",
       "nolast": 1
      },
      {
       "t": "Противостояние I",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/programs/nostalgia-protivostoyanie-i.mp3",
       "d": "2:28",
       "nolast": 1
      },
      {
       "t": "Противостояние II",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/programs/nostalgia-protivostoyanie-ii.mp3",
       "d": "2:13",
       "nolast": 1
      },
      {
       "t": "Падающая звезда",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/ru/padayushchaya-zvezda.mp3",
       "d": "4:21",
       "nolast": 1
      },
      {
       "t": "Ледяной замок",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/ru/ledyanoj-zamok.mp3",
       "d": "2:48",
       "nolast": 1
      },
      {
       "t": "Страсти (на рояле)",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/ru/strasti-na-royale.mp3",
       "d": "3:42",
       "nolast": 1
      },
      {
       "t": "Плач с севера (на рояле)",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/ru/plach-s-severa-na-royale.mp3",
       "d": "6:29",
       "nolast": 1
      },
      {
       "t": "Pasiones dramáticas (Драматические страсти)",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/ru/pasiones-dramaticas.mp3",
       "d": "3:20",
       "nolast": 1
      }
     ],
     "pending": 0,
     "mood": "AAFAAAMAF****EAAAMEM**LLL*****",
     "voice": "SSSSSSSSSiiiiSSSSSiSiiSSSiiiii"
    }
   ]
  },
  {
   "id": "radio-es",
   "repo": "radio-fader-es",
   "title": "Radio Fader en español",
   "lang": "es",
   "author": "Luis Fader",
   "accent": "#e07b4f",
   "place": {
    "es": "Radio Fader en español · hora de Mendoza",
    "ru": "Radio Fader на испанском · время Мендосы",
    "en": "Radio Fader in Spanish · Mendoza time",
    "it": "Radio Fader in spagnolo · ora di Mendoza"
   },
   "blurb": {
    "es": "Lo que suena en Radio Fader en español y no es de ninguna novela: canciones e instrumentales en castellano, de Luis Fader y de sus bandas, tal como pasan por la radio.",
    "ru": "То, что звучит на Radio Fader en español и не относится ни к одному роману: песни и инструменталы на испанском Луиса Фадера и его групп — как в эфире.",
    "en": "What plays on Radio Fader en español outside the novels: songs and instrumentals in Spanish by Luis Fader and his bands, just as they go out on air.",
    "it": "Quello che suona su Radio Fader en español fuori dai romanzi: canzoni e brani strumentali in spagnolo di Luis Fader e delle sue band, così come vanno in onda."
   },
   "kind": {
    "es": "Música de la radio",
    "ru": "Музыка радио",
    "en": "Music from the radio",
    "it": "Musica della radio"
   },
   "radio": "es",
   "discs": [
    {
     "name": {
      "es": "Radio Fader: al aire",
      "ru": "Radio Fader: al aire",
      "en": "Radio Fader: al aire",
      "it": "Radio Fader: al aire"
     },
     "cover": "img/mundos/radio-fader-es.jpg",
     "tracks": [
      {
       "t": "Te espero",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/te-espero.mp3",
       "d": "3:26",
       "s": "La Luna Roja",
       "nolast": 1
      },
      {
       "t": "Amor sin límites",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/amor-sin-limites.mp3",
       "d": "3:03",
       "nolast": 1
      },
      {
       "t": "Te amaré",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/te-amare.mp3",
       "d": "4:49",
       "nolast": 1
      },
      {
       "t": "Lucecita (Огонёк)",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/lucecita.mp3",
       "d": "3:28",
       "nolast": 1
      },
      {
       "t": "Madrugada de ensueño",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/madrugada-de-ensueno.mp3",
       "d": "3:36",
       "nolast": 1
      },
      {
       "t": "Besos secretos",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/besos-secretos.mp3",
       "d": "3:14",
       "nolast": 1
      },
      {
       "t": "La encantadora",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/la-encantadora.mp3",
       "d": "2:31",
       "nolast": 1
      },
      {
       "t": "Amanecer de invierno",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/amanecer-de-invierno.mp3",
       "d": "5:11",
       "nolast": 1
      },
      {
       "t": "Abrazos nocturnos II",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/abrazos-nocturnos-ii.mp3",
       "d": "3:07",
       "nolast": 1
      },
      {
       "t": "Las manos y las cartas",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/las-manos-y-las-cartas.mp3",
       "d": "3:13",
       "nolast": 1
      },
      {
       "t": "La provocadora",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/la-provocadora.mp3",
       "d": "2:37",
       "nolast": 1
      },
      {
       "t": "Locos de amor",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/locos-de-amor.mp3",
       "d": "2:47",
       "nolast": 1
      },
      {
       "t": "Pálpitos",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/palpitos.mp3",
       "d": "2:42",
       "nolast": 1
      },
      {
       "t": "Danza del amor",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/danza-del-amor.mp3",
       "d": "3:05",
       "nolast": 1
      },
      {
       "t": "Tiernos sentimientos",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/tiernos-sentimientos.mp3",
       "d": "3:37",
       "s": "Luis Fader y Natalia de Arte",
       "nolast": 1
      },
      {
       "t": "Ecos",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/programs/nostalgia-ecos.mp3",
       "d": "2:49",
       "nolast": 1
      },
      {
       "t": "Mañana de invierno",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/manana-de-invierno.mp3",
       "d": "3:02",
       "s": "Frío diciembre",
       "nolast": 1
      },
      {
       "t": "Eterno",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/eterno.mp3",
       "d": "3:10",
       "nolast": 1
      },
      {
       "t": "Enero de 2022",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/programs/nostalgia-enero-de-2022.mp3",
       "d": "2:12",
       "nolast": 1
      },
      {
       "t": "Lágrimas de princesa",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/programs/nostalgia-lagrimas-de-princesa.mp3",
       "d": "3:07",
       "nolast": 1
      },
      {
       "t": "Natalia",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/programs/nostalgia-natalia.mp3",
       "d": "3:15",
       "nolast": 1
      },
      {
       "t": "Sonrisitas",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/programs/nostalgia-sonrisitas.mp3",
       "d": "2:45",
       "nolast": 1
      },
      {
       "t": "Tu esencia",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/programs/nostalgia-tu-esencia.mp3",
       "d": "3:03",
       "nolast": 1
      },
      {
       "t": "Horizonte",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/programs/horizonte.mp3",
       "d": "2:31",
       "nolast": 1
      },
      {
       "t": "Enamorada",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/enamorada-natalia.mp3",
       "d": "2:18",
       "s": "Natalia de Arte",
       "nolast": 1
      },
      {
       "t": "Tu silencio",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/tu-silencio.mp3",
       "d": "2:59",
       "s": "Natalia de Arte",
       "nolast": 1
      },
      {
       "t": "Líneas finas",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/lineas-finas.mp3",
       "d": "2:27",
       "s": "Natalia de Arte",
       "nolast": 1
      },
      {
       "t": "Cuando no estás",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/cuando-no-estas.mp3",
       "d": "3:28",
       "s": "Natalia de Arte",
       "nolast": 1
      },
      {
       "t": "Llantos apagados (Приглушённый плач)",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/llantos-apagados.mp3",
       "d": "3:15",
       "nolast": 1
      },
      {
       "t": "Fuegos artificiales",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/fuegos-artificiales.mp3",
       "d": "2:57",
       "s": "Elisa",
       "nolast": 1
      },
      {
       "t": "Ingrata y traicionera",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/ingrata-y-traicionera.mp3",
       "d": "3:08",
       "s": "Antitango",
       "nolast": 1
      },
      {
       "t": "El misterio del retrato",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/el-misterio-del-retrato.mp3",
       "d": "3:07",
       "s": "Los Desertores",
       "nolast": 1
      },
      {
       "t": "Epidemia de rechazos",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/epidemia-de-rechazos.mp3",
       "d": "3:05",
       "s": "Los Desertores",
       "nolast": 1
      },
      {
       "t": "Explorarte",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/explorarte.mp3",
       "d": "2:10",
       "nolast": 1
      },
      {
       "t": "El tren de los pobres pecadores",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/el-tren-de-los-pobres-pecadores.mp3",
       "d": "2:59",
       "s": "El Tren Fantasma",
       "nolast": 1
      },
      {
       "t": "Los cisnes enamorados",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/los-cisnes-enamorados.mp3",
       "d": "4:00",
       "s": "La Corazonada",
       "nolast": 1
      },
      {
       "t": "Idioma inexistente",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/idioma-inexistente.mp3",
       "d": "3:27",
       "s": "Proyecto R",
       "nolast": 1
      },
      {
       "t": "Princesa del encanto",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/princesa-del-encanto.mp3",
       "d": "2:49",
       "s": "Buena Onda",
       "nolast": 1
      },
      {
       "t": "Greda y cardón",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/greda-y-cardon.mp3",
       "d": "4:03",
       "s": "Martín Hierro",
       "nolast": 1
      },
      {
       "t": "El malón",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/el-malon.mp3",
       "d": "2:31",
       "s": "Antitango",
       "nolast": 1
      },
      {
       "t": "Mi inspiración",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/mi-inspiracion.mp3",
       "d": "4:22",
       "nolast": 1
      },
      {
       "t": "Alba solitaria",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/alba-solitaria.mp3",
       "d": "3:11",
       "s": "Proyecto R",
       "nolast": 1
      },
      {
       "t": "Mañana siempre es mejor (versión para Oxana)",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/manana-siempre-es-mejor-version-para-oxana.mp3",
       "d": "3:34",
       "s": "La Corazonada",
       "nolast": 1
      },
      {
       "t": "En tu corazón",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/en-tu-corazon.mp3",
       "d": "4:22",
       "s": "Los Enamorados",
       "nolast": 1
      },
      {
       "t": "Disuelto en tu alma",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/disuelto-en-tu-alma.mp3",
       "d": "2:44",
       "s": "Proyecto R",
       "nolast": 1
      },
      {
       "t": "Luna mentirosa",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/luna-mentirosa.mp3",
       "d": "3:10",
       "s": "El Llorón",
       "nolast": 1
      },
      {
       "t": "Sirena de hielo",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/sirena-de-hielo.mp3",
       "d": "3:04",
       "nolast": 1
      },
      {
       "t": "Las almas de la Tierra",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/las-almas-de-la-tierra.mp3",
       "d": "3:12",
       "s": "Jennifer",
       "nolast": 1
      },
      {
       "t": "Eres mi luz",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/eres-mi-luz.mp3",
       "d": "2:56",
       "s": "La Enamorada",
       "nolast": 1
      },
      {
       "t": "Canto al encanto",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/canto-al-encanto.mp3",
       "d": "2:45",
       "s": "Antitango",
       "nolast": 1
      },
      {
       "t": "Un rinconcito en tu corazón",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/un-rinconcito-en-tu-corazon.mp3",
       "d": "2:58",
       "s": "Antitango",
       "nolast": 1
      },
      {
       "t": "Dame tu fantasía",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/dame-tu-fantasia.mp3",
       "d": "3:19",
       "s": "Antitango",
       "nolast": 1
      },
      {
       "t": "Amanecer cruel",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/amanecer-cruel.mp3",
       "d": "2:34",
       "s": "Antitango",
       "nolast": 1
      },
      {
       "t": "Despertame por la noche",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/despertame-por-la-noche.mp3",
       "d": "3:37",
       "s": "Antitango",
       "nolast": 1
      },
      {
       "t": "Una noche con vos",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/una-noche-con-vos.mp3",
       "d": "2:33",
       "s": "Antitango",
       "nolast": 1
      },
      {
       "t": "La tragedia de amarte",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/la-tragedia-de-amarte.mp3",
       "d": "3:05",
       "s": "Antitango",
       "nolast": 1
      },
      {
       "t": "El tren fantasma y Alicia",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/el-tren-fantasma-y-alicia.mp3",
       "d": "3:15",
       "s": "Antitango",
       "nolast": 1
      },
      {
       "t": "Canción criogénica",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/cancion-criogenica.mp3",
       "d": "3:23",
       "s": "Proyecto R",
       "nolast": 1
      },
      {
       "t": "Hay todo un mundo por descubrir",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/hay-todo-un-mundo-por-descubrir.mp3",
       "d": "3:27",
       "s": "Jennifer",
       "nolast": 1
      },
      {
       "t": "Labios de poesía",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/labios-de-poesia.mp3",
       "d": "3:09",
       "s": "Proyecto R",
       "nolast": 1
      },
      {
       "t": "Explosión de amor",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/explosion-de-amor.mp3",
       "d": "2:55",
       "s": "Elisa",
       "nolast": 1
      },
      {
       "t": "Máscara de Venecia",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/mascara-de-venecia.mp3",
       "d": "2:42",
       "s": "Gallina Blanca",
       "nolast": 1
      },
      {
       "t": "La línea del horizonte",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/la-linea-del-horizonte.mp3",
       "d": "3:12",
       "s": "N Immortal",
       "nolast": 1
      },
      {
       "t": "Mañana va a llover",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/manana-va-a-llover.mp3",
       "d": "3:34",
       "s": "Proyecto R",
       "nolast": 1
      },
      {
       "t": "El lienzo de dolor",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/el-lienzo-de-dolor.mp3",
       "d": "3:31",
       "s": "Proyecto R",
       "nolast": 1
      },
      {
       "t": "La mujer de mi vida",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/la-mujer-de-mi-vida.mp3",
       "d": "3:20",
       "s": "Antitango",
       "nolast": 1
      },
      {
       "t": "Tu recuerdo en la mañana",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/tu-recuerdo-en-la-manana.mp3",
       "d": "3:17",
       "s": "Antitango",
       "nolast": 1
      },
      {
       "t": "Sos mi felicidad",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/sos-mi-felicidad.mp3",
       "d": "2:35",
       "s": "Antitango",
       "nolast": 1
      },
      {
       "t": "¿De dónde saliste?",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/de-donde-saliste.mp3",
       "d": "3:28",
       "s": "Antitango",
       "nolast": 1
      },
      {
       "t": "El castigo",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/el-castigo.mp3",
       "d": "2:14",
       "s": "Amorosa",
       "nolast": 1
      },
      {
       "t": "Prisionero de tu alma",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/prisionero-de-tu-alma.mp3",
       "d": "3:14",
       "s": "Antitango",
       "nolast": 1
      },
      {
       "t": "Te amo una vez más",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/te-amo-una-vez-mas.mp3",
       "d": "3:14",
       "s": "Antitango",
       "nolast": 1
      },
      {
       "t": "Canción del amor inexistente",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/cancion-del-amor-inexistente.mp3",
       "d": "2:34",
       "s": "Elisa",
       "nolast": 1
      },
      {
       "t": "Vuelves en primavera",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/vuelves-en-primavera.mp3",
       "d": "4:18",
       "s": "Jennifer",
       "nolast": 1
      },
      {
       "t": "Tempestad amorosa",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/tempestad-amorosa.mp3",
       "d": "2:38",
       "s": "Elisa",
       "nolast": 1
      },
      {
       "t": "Lamento de un dragón olvidado",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/lamento-de-un-dragon-olvidado.mp3",
       "d": "2:46",
       "s": "Proyecto R",
       "nolast": 1
      },
      {
       "t": "La aurora",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/la-aurora.mp3",
       "d": "2:41",
       "s": "Proyecto R",
       "nolast": 1
      },
      {
       "t": "Soy tuya",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/soy-tuya.mp3",
       "d": "2:34",
       "s": "Enamorada",
       "nolast": 1
      },
      {
       "t": "Kötü sultan",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/tr/kotu-sultan.mp3",
       "d": "3:13",
       "s": "Yanan Gül",
       "nolast": 1
      },
      {
       "t": "Pasión para dos",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/pasion-para-dos.mp3",
       "d": "3:06",
       "nolast": 1
      },
      {
       "t": "Danza con las estrellas",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/danza-con-las-estrellas.mp3",
       "d": "3:32",
       "nolast": 1
      },
      {
       "t": "Danza con las estrellas (versión 2)",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/danza-con-las-estrellas-version-2.mp3",
       "d": "3:36",
       "nolast": 1
      },
      {
       "t": "Besos sigilosos",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/besos-sigilosos.mp3",
       "d": "3:21",
       "nolast": 1
      },
      {
       "t": "Corazón de invierno",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/corazon-de-invierno.mp3",
       "d": "2:44",
       "nolast": 1
      },
      {
       "t": "Estás",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/estas.mp3",
       "d": "2:54",
       "nolast": 1
      },
      {
       "t": "Niebla esperanzadora",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/niebla-esperanzadora.mp3",
       "d": "2:36",
       "nolast": 1
      },
      {
       "t": "Juego peligroso",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/juego-peligroso.mp3",
       "d": "2:21",
       "nolast": 1
      },
      {
       "t": "Nevada justiciera",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/nevada-justiciera.mp3",
       "d": "2:52",
       "nolast": 1
      },
      {
       "t": "Perdóname",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/perdoname.mp3",
       "d": "2:28",
       "nolast": 1
      },
      {
       "t": "Estrellas de julio",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/estrellas-de-julio.mp3",
       "d": "3:25",
       "nolast": 1
      },
      {
       "t": "Mi locura te inventó",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/mi-locura-te-invento.mp3",
       "d": "3:34",
       "s": "Antitango",
       "nolast": 1
      },
      {
       "t": "Dos minutos",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/dos-minutos.mp3",
       "d": "2:36",
       "s": "Antitango",
       "nolast": 1
      },
      {
       "t": "El tango de la confusión (diciembre 2026)",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/el-tango-de-la-confusion-diciembre-2026.mp3",
       "d": "3:28",
       "s": "Radio Tango",
       "nolast": 1
      },
      {
       "t": "Castillo color turquesa",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/es/castillo-color-turquesa.mp3",
       "d": "3:02",
       "s": "Marisa",
       "nolast": 1
      },
      {
       "t": "L'Ombre de toi",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/fr/l-ombre-de-toi.mp3",
       "d": "4:37",
       "s": "Jennifer",
       "nolast": 1
      },
      {
       "t": "Lune dorée",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/fr/lune-doree.mp3",
       "d": "3:28",
       "s": "Jennifer",
       "nolast": 1
      },
      {
       "t": "L'amour n'est pas une utopie",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/fr/l-amour-n-est-pas-une-utopie.mp3",
       "d": "3:52",
       "s": "Camille",
       "nolast": 1
      },
      {
       "t": "Tu es mon étoile",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/fr/tu-es-mon-etoile.mp3",
       "d": "3:38",
       "nolast": 1
      },
      {
       "t": "Écoute la voix",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/fr/ecoute-la-voix.mp3",
       "d": "3:22",
       "nolast": 1
      },
      {
       "t": "Let me dream",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/en/let-me-dream.mp3",
       "d": "2:58",
       "s": "The Robert Project",
       "nolast": 1
      },
      {
       "t": "In the moonlight",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/en/in-the-moonlight.mp3",
       "d": "3:50",
       "s": "Jennifer",
       "nolast": 1
      }
     ],
     "pending": 0,
     "mood": "AAA*EAAAAMAAAAALAALLLLLLALML*FLMFFFAFAEFALEAALMEAAAALAALMFEAAMELLAAAFFAALAFLEAFAAAALAEFFLALMM*AAAAAAA",
     "voice": "SiiSSSSSSSSSSiSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS"
    }
   ]
  },
  {
   "id": "radio-it",
   "repo": "radio-fader-it",
   "title": "Onda alla Fader",
   "lang": "it",
   "author": "Luis Fader",
   "accent": "#5f9fb8",
   "place": {
    "es": "Onda alla Fader, desde Venecia · hora de Moscú",
    "ru": "Onda alla Fader, из Венеции · московское время",
    "en": "Onda alla Fader, from Venice · Moscow time",
    "it": "In onda da Venezia · ora di Mosca"
   },
   "blurb": {
    "es": "Lo que suena en Onda alla Fader y no es de ninguna novela: canciones e instrumentales en italiano, de Luis Fader y de sus bandas, tal como pasan por la radio.",
    "ru": "То, что звучит на Onda alla Fader и не относится ни к одному роману: песни и инструменталы на итальянском Луиса Фадера и его групп — как в эфире.",
    "en": "What plays on Onda alla Fader outside the novels: songs and instrumentals in Italian by Luis Fader and his bands, just as they go out on air.",
    "it": "Quello che suona su Onda alla Fader fuori dai romanzi: canzoni e brani strumentali in italiano di Luis Fader e delle sue band, così come vanno in onda."
   },
   "kind": {
    "es": "Música de la radio",
    "ru": "Музыка радио",
    "en": "Music from the radio",
    "it": "Musica della radio"
   },
   "radio": "it",
   "discs": [
    {
     "name": {
      "es": "Onda alla Fader: in onda",
      "ru": "Onda alla Fader: in onda",
      "en": "Onda alla Fader: in onda",
      "it": "Onda alla Fader: in onda"
     },
     "cover": "img/mundos/radio-fader-it.jpg",
     "tracks": [
      {
       "t": "Il sorriso proibito",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/il-sorriso-proibito.mp3",
       "d": "3:40",
       "s": "La Città Triste",
       "nolast": 1
      },
      {
       "t": "Il mondo senza te",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/il-mondo-senza-te.mp3",
       "d": "3:05",
       "s": "Antitango",
       "nolast": 1
      },
      {
       "t": "Il castigo",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/il-castigo.mp3",
       "d": "4:04",
       "s": "Итальянское настроение",
       "nolast": 1
      },
      {
       "t": "Prigioniera del Deserto",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/prigioniera-del-deserto.mp3",
       "d": "3:12",
       "s": "La Donna in Rosa",
       "nolast": 1
      },
      {
       "t": "Il nome che non dirò mai",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/il-nome-che-non-diro-mai.mp3",
       "d": "3:52",
       "nolast": 1
      },
      {
       "t": "Dare passione",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/dare-passione.mp3",
       "d": "3:11",
       "s": "Итальянское настроение",
       "nolast": 1
      },
      {
       "t": "Amore d'inverno",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/amore-d-inverno.mp3",
       "d": "3:07",
       "nolast": 1
      },
      {
       "t": "Il violoncello nella fortezza",
       "src": "https://luisfader.github.io/animaitaliana/assets/audio/violoncello-fortezza.mp3",
       "d": "2:50",
       "nolast": 1
      },
      {
       "t": "Onde d'amore",
       "src": "https://luisfader.github.io/animaitaliana/assets/audio/onde-amore.mp3",
       "d": "3:08",
       "nolast": 1
      },
      {
       "t": "Donna misteriosa",
       "src": "https://luisfader.github.io/animaitaliana/assets/audio/donna-misteriosa.mp3",
       "d": "2:40",
       "nolast": 1
      },
      {
       "t": "Primavera",
       "src": "https://luisfader.github.io/animaitaliana/assets/audio/primavera.mp3",
       "d": "3:27",
       "nolast": 1
      },
      {
       "t": "Sei la mia ispirazione",
       "src": "https://luisfader.github.io/animaitaliana/assets/audio/sei-mia-ispirazione.mp3",
       "d": "3:59",
       "nolast": 1
      },
      {
       "t": "Tu sei il mio segreto",
       "src": "https://luisfader.github.io/animaitaliana/assets/audio/tu-sei-mio-segreto.mp3",
       "d": "2:25",
       "nolast": 1
      },
      {
       "t": "Sotto la pioggia",
       "src": "https://luisfader.github.io/animaitaliana/assets/audio/sotto-la-pioggia.mp3",
       "d": "2:27",
       "nolast": 1
      },
      {
       "t": "Amore mio",
       "src": "https://luisfader.github.io/animaitaliana/assets/audio/amoremio.mp3",
       "d": "2:53",
       "nolast": 1
      },
      {
       "t": "Comincia il bene",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/comincia-il-bene.mp3",
       "d": "3:11",
       "s": "Anna e Lisa",
       "nolast": 1
      },
      {
       "t": "Sì, sono una strega",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/si-sono-una-strega.mp3",
       "d": "3:16",
       "s": "Il Treno Fantasma",
       "nolast": 1
      },
      {
       "t": "Il fuoco dell'anima",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/il-fuoco-dell-anima.mp3",
       "d": "3:29",
       "s": "Presentimento",
       "nolast": 1
      },
      {
       "t": "Nella nebbia",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/nella-nebbia.mp3",
       "d": "3:27",
       "s": "La Rosa Rossa",
       "nolast": 1
      },
      {
       "t": "Il mistero del nostro amore",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/il-mistero-del-nostro-amore.mp3",
       "d": "4:00",
       "s": "Marco",
       "nolast": 1
      },
      {
       "t": "Un dramma non scritto",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/un-dramma-non-scritto.mp3",
       "d": "4:07",
       "s": "La Nevicata Rosa",
       "nolast": 1
      },
      {
       "t": "Il re del mare",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/il-re-del-mare.mp3",
       "d": "3:05",
       "s": "Итальянское настроение",
       "nolast": 1
      },
      {
       "t": "Innamoramento",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/innamoramento.mp3",
       "d": "4:48",
       "s": "Marco",
       "nolast": 1
      },
      {
       "t": "Contro il muro",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/contro-il-muro.mp3",
       "d": "3:35",
       "s": "Итальянское настроение",
       "nolast": 1
      },
      {
       "t": "Treno dell'illusione",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/treno-dell-illusione.mp3",
       "d": "2:52",
       "s": "Итальянское настроение",
       "nolast": 1
      },
      {
       "t": "Addio con le lacrime negli occhi",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/addio-con-le-lacrime-negli-occhi.mp3",
       "d": "3:30",
       "s": "Итальянское настроение",
       "nolast": 1
      },
      {
       "t": "Aspettavo te",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/aspettavo-te.mp3",
       "d": "2:51",
       "s": "Итальянское настроение",
       "nolast": 1
      },
      {
       "t": "Città segreta",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/citta-segreta.mp3",
       "d": "3:11",
       "s": "Итальянское настроение",
       "nolast": 1
      },
      {
       "t": "L'unica",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/l-unica.mp3",
       "d": "3:04",
       "s": "La Donna in Rosa",
       "nolast": 1
      },
      {
       "t": "Non credere a Hollywood",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/non-credere-a-hollywood.mp3",
       "d": "4:00",
       "s": "La Donna in Rosa",
       "nolast": 1
      },
      {
       "t": "Quasi amore",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/quasi-amore.mp3",
       "d": "3:11",
       "s": "Итальянское настроение",
       "nolast": 1
      },
      {
       "t": "Il tuo nome magico II",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/il-tuo-nome-magico-ii.mp3",
       "d": "4:16",
       "s": "Marco",
       "nolast": 1
      },
      {
       "t": "Il gioco inumano",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/il-gioco-inumano.mp3",
       "d": "2:35",
       "s": "Donna Crudele",
       "nolast": 1
      },
      {
       "t": "Perché ti amo",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/perche-ti-amo.mp3",
       "d": "3:44",
       "s": "Il Lupo",
       "nolast": 1
      },
      {
       "t": "Sotto le stelle",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/sotto-le-stelle.mp3",
       "d": "2:54",
       "s": "Luciano Pauroso",
       "nolast": 1
      },
      {
       "t": "Il volo del mio bacio",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/il-volo-del-mio-bacio.mp3",
       "d": "2:33",
       "s": "Jennifer",
       "nolast": 1
      },
      {
       "t": "L'estate nel tuo cuore",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/l-estate-nel-tuo-cuore.mp3",
       "d": "3:00",
       "s": "Marco",
       "nolast": 1
      },
      {
       "t": "Pizza al salmone",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/pizza-al-salmone.mp3",
       "d": "2:53",
       "s": "Annapizza",
       "nolast": 1
      },
      {
       "t": "Non piangere!",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/non-piangere.mp3",
       "d": "2:30",
       "s": "Marco",
       "nolast": 1
      },
      {
       "t": "La donna delle piante",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/la-donna-delle-piante.mp3",
       "d": "3:45",
       "s": "Marco",
       "nolast": 1
      },
      {
       "t": "Mille baci",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/mille-baci.mp3",
       "d": "3:43",
       "s": "Donna da Paradiso",
       "nolast": 1
      },
      {
       "t": "Pioggia di felicità",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/pioggia-di-felicita.mp3",
       "d": "3:20",
       "s": "Presentimento",
       "nolast": 1
      },
      {
       "t": "Canzone di Francesca",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/canzone-di-francesca.mp3",
       "d": "2:49",
       "s": "Francesca",
       "nolast": 1
      },
      {
       "t": "Cuore di ladro",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/cuore-di-ladro.mp3",
       "d": "4:00",
       "s": "Laura",
       "nolast": 1
      },
      {
       "t": "La gioia vincerà",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/la-gioia-vincera.mp3",
       "d": "2:40",
       "s": "La Città Triste",
       "nolast": 1
      },
      {
       "t": "Penso a te",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/penso-a-te.mp3",
       "d": "3:22",
       "s": "Jennifer",
       "nolast": 1
      },
      {
       "t": "Una città per te",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/una-citta-per-te.mp3",
       "d": "3:15",
       "s": "Mio Fratello",
       "nolast": 1
      },
      {
       "t": "Dove sei, amore mio?",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/dove-sei-amore-mio.mp3",
       "d": "2:43",
       "s": "La donna in rosa",
       "nolast": 1
      },
      {
       "t": "Non capisco niente",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/non-capisco-niente.mp3",
       "d": "3:17",
       "s": "Progetto R",
       "nolast": 1
      },
      {
       "t": "Sogni di stella",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica/audio/music/it/sogni-di-stella.mp3",
       "d": "2:49",
       "s": "Marina",
       "nolast": 1
      },
      {
       "t": "L'Ombre de toi",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/fr/l-ombre-de-toi.mp3",
       "d": "4:37",
       "s": "Jennifer",
       "nolast": 1
      },
      {
       "t": "Lune dorée",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/fr/lune-doree.mp3",
       "d": "3:28",
       "s": "Jennifer",
       "nolast": 1
      },
      {
       "t": "Kötü sultan",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/tr/kotu-sultan.mp3",
       "d": "3:13",
       "s": "Yanan Gül",
       "nolast": 1
      },
      {
       "t": "L'amour n'est pas une utopie",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/fr/l-amour-n-est-pas-une-utopie.mp3",
       "d": "3:52",
       "s": "Camille",
       "nolast": 1
      },
      {
       "t": "Tu es mon étoile",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/fr/tu-es-mon-etoile.mp3",
       "d": "3:38",
       "nolast": 1
      },
      {
       "t": "Écoute la voix",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/fr/ecoute-la-voix.mp3",
       "d": "3:22",
       "nolast": 1
      },
      {
       "t": "Let me dream",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/en/let-me-dream.mp3",
       "d": "2:58",
       "s": "The Robert Project",
       "nolast": 1
      },
      {
       "t": "In the moonlight",
       "src": "https://robertfader4-pixel.github.io/radiofader-musica-es/audio/music/en/in-the-moonlight.mp3",
       "d": "3:50",
       "s": "Jennifer",
       "nolast": 1
      }
     ],
     "pending": 0,
     "mood": "MLL****LAMEAALAEFFMALMAFMLAMAFAAFAEAEELEAEEFEAAA**AAFAAAAA",
     "voice": "SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS"
    }
   ]
  }
 ],
 "sagas": [
  {
   "id": "dikij",
   "name": {
    "es": "La hora salvaje",
    "ru": "Дикий час",
    "en": "The Wild Hour",
    "it": "L'ora selvaggia"
   },
   "note": {
    "es": "Luis y Natasha, de Belgrado a Mendoza, a las pirámides de Visoko y a Buenos Aires",
    "ru": "Луис и Наташа: от Белграда до Мендосы, пирамид Високо и Буэнос-Айреса",
    "en": "Luis and Natasha, from Belgrade to Mendoza, the pyramids of Visoko and Buenos Aires",
    "it": "Luis e Natasha, da Belgrado a Mendoza, alle piramidi di Visoko e a Buenos Aires"
   },
   "worlds": [
    "dikij",
    "duhi",
    "piramidy",
    "tangotriste"
   ]
  },
  {
   "id": "volny",
   "name": {
    "es": "Ondas de amor",
    "ru": "Волны любви",
    "en": "Волны любви",
    "it": "Onde d'amore"
   },
   "note": {
    "es": "La misma historia de amor en ruso, castellano e italiano",
    "ru": "Одна история любви на русском, испанском и итальянском",
    "en": "One love story in Russian, Spanish and Italian",
    "it": "La stessa storia d'amore in russo, spagnolo e italiano"
   },
   "worlds": [
    "volny",
    "ondas",
    "onde",
    "momento"
   ]
  },
  {
   "id": "predchuvstvie",
   "name": {
    "es": "La Corazonada",
    "ru": "Предчувствие",
    "en": "Предчувствие",
    "it": "Предчувствие"
   },
   "note": {
    "es": "Después de la catástrofe: la fortaleza, Oxana y las bandas de Nuestra Utopía",
    "ru": "После катастрофы: крепость, Оксана и группы «Нашей утопии»",
    "en": "After the catastrophe: the fortress, Oxana and the bands of Nuestra Utopía",
    "it": "Dopo la catastrofe: la fortezza, Oxana e le band di Nuestra Utopía"
   },
   "worlds": [
    "predchuvstvie",
    "corazonada",
    "horizonte"
   ]
  }
 ],
 "mixes": [
  {
   "code": "A",
   "id": "amor",
   "color": "#e07a95",
   "name": {
    "es": "Amor",
    "ru": "Любовь",
    "en": "Love",
    "it": "Amore"
   },
   "desc": {
    "es": "Encuentros, bailes y abrazos.",
    "ru": "Встречи, танцы и объятия.",
    "en": "Meetings, dances and embraces.",
    "it": "Incontri, balli e abbracci."
   }
  },
  {
   "code": "L",
   "id": "lluvia",
   "color": "#7ea6d8",
   "name": {
    "es": "Lluvia y nostalgia",
    "ru": "Дождь и ностальгия",
    "en": "Rain and longing",
    "it": "Pioggia e nostalgia"
   },
   "desc": {
    "es": "Despedidas, recuerdos y días grises.",
    "ru": "Прощания, воспоминания и серые дни.",
    "en": "Farewells, memories and grey days.",
    "it": "Addii, ricordi e giorni grigi."
   }
  },
  {
   "code": "F",
   "id": "lucha",
   "color": "#ea7f4c",
   "name": {
    "es": "Lucha y adrenalina",
    "ru": "Борьба и драйв",
    "en": "Fight and adrenaline",
    "it": "Lotta e adrenalina"
   },
   "desc": {
    "es": "Rap, persecuciones e himnos para levantarse.",
    "ru": "Рэп, погони и гимны, чтобы подняться.",
    "en": "Rap, chases and anthems to rise up to.",
    "it": "Rap, inseguimenti e inni per rialzarsi."
   }
  },
  {
   "code": "M",
   "id": "misterio",
   "color": "#a990e2",
   "name": {
    "es": "Misterio y penumbra",
    "ru": "Тайна и полумрак",
    "en": "Mystery and twilight",
    "it": "Mistero e penombra"
   },
   "desc": {
    "es": "Fortalezas, leyendas y presentimientos.",
    "ru": "Крепости, легенды и предчувствия.",
    "en": "Fortresses, legends and forebodings.",
    "it": "Fortezze, leggende e presentimenti."
   }
  },
  {
   "code": "E",
   "id": "esperanza",
   "color": "#e8c45c",
   "name": {
    "es": "Esperanza y amanecer",
    "ru": "Надежда и рассвет",
    "en": "Hope and sunrise",
    "it": "Speranza e alba"
   },
   "desc": {
    "es": "Mañanas, caminos y ganas de empezar de nuevo.",
    "ru": "Утро, дороги и желание начать заново.",
    "en": "Mornings, roads and the urge to start over.",
    "it": "Mattine, strade e voglia di ricominciare."
   }
  }
 ]
};
