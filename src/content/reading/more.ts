import type { ReadingText } from '../../types';

/** Zusätzliche eigene Lesetexte B1–C2 */
export const MORE_READINGS: ReadingText[] = [
  {
    id: 'r-b1-erasmus', level: 'B1', title: 'Mi año de Erasmus en Valencia',
    paragraphs: [
      'Cuando llegué a Valencia, hace dos años, no conocía a nadie y mi español era bastante básico. Los primeros días fueron difíciles: no entendía a mis profesores porque hablaban muy rápido y, además, muchos carteles estaban en valenciano.',
      'Poco a poco todo cambió. Me apunté a un intercambio de idiomas en un bar del barrio del Carmen, donde conocí a Laura, una estudiante de Ingeniería que quería mejorar su alemán. Quedábamos dos veces por semana: una hora hablábamos en español y otra en alemán.',
      'Lo que más me sorprendió fue el horario. En Alemania yo cenaba a las seis y media; en Valencia, nadie cena antes de las nueve. Al principio me moría de hambre, pero al final me acostumbré e incluso empecé a echar la siesta.',
      'Si tuviera que dar un consejo a futuros estudiantes, les diría que no se queden solo con otros extranjeros. Es cómodo, pero así no se aprende el idioma. Ojalá yo lo hubiera entendido antes.',
    ],
    glossary: { carteles: 'Schilder', 'me apunté': 'ich meldete mich an', quedábamos: 'wir trafen uns', 'me moría de hambre': 'ich hatte riesigen Hunger', 'echar la siesta': 'Mittagsschlaf halten' },
    questions: [
      { id: 'rq-b1x-1', type: 'choice', prompt: '¿Por qué fueron difíciles los primeros días?', options: ['Porque no tenía piso', 'Porque no entendía bien y no conocía a nadie', 'Porque las clases eran en inglés', 'Porque estaba enfermo'], answer: 1 },
      { id: 'rq-b1x-2', type: 'choice', prompt: '¿Cómo conoció a Laura?', options: ['En la universidad', 'En un intercambio de idiomas', 'En el piso', 'En un viaje'], answer: 1 },
      { id: 'rq-b1x-3', type: 'choice', prompt: '¿Qué le sorprendió más?', options: ['La comida', 'El clima', 'El horario de las comidas', 'El precio de los pisos'], answer: 2 },
      { id: 'rq-b1x-4', type: 'choice', prompt: '¿Qué consejo da?', options: ['Vivir con alemanes', 'No relacionarse solo con extranjeros', 'Estudiar valenciano', 'Cenar temprano'], answer: 1 },
      { id: 'rq-b1x-5', type: 'gap', text: 'Si ___ (tener) que dar un consejo, diría que …', answers: [['tuviera', 'tuviese']] },
    ],
  },
  {
    id: 'r-b2-turismo', level: 'B2', title: 'Turismo: ¿bendición o problema?',
    paragraphs: [
      'Cada verano, millones de visitantes llegan a ciudades como Barcelona, Palma o San Sebastián. Para muchos negocios, el turismo es la principal fuente de ingresos; sin él, numerosos bares, hoteles y tiendas tendrían que cerrar.',
      'Sin embargo, cada vez más vecinos se quejan de que sus barrios se han convertido en parques temáticos. Los pisos turísticos han hecho subir los alquileres de tal manera que muchas familias han tenido que mudarse a la periferia. «Antes conocía a todos en mi calle; ahora solo veo maletas», cuenta Rosa, que lleva cuarenta años en el mismo edificio.',
      'Algunos ayuntamientos han tomado medidas: limitan las licencias de pisos turísticos, cobran una tasa por noche o regulan el número de cruceros. Los críticos advierten de que estas medidas podrían perjudicar la economía local; sus defensores, en cambio, sostienen que, de no hacer nada, las ciudades perderían precisamente aquello que las hace atractivas.',
    ],
    glossary: { 'fuente de ingresos': 'Einnahmequelle', 'parques temáticos': 'Freizeitparks', tasa: 'Abgabe', cruceros: 'Kreuzfahrtschiffe', perjudicar: 'schaden' },
    questions: [
      { id: 'rq-b2x-1', type: 'choice', prompt: '¿Qué pasaría sin el turismo, según el texto?', options: ['Bajarían los alquileres', 'Muchos negocios tendrían que cerrar', 'Habría más vecinos', 'Subirían los impuestos'], answer: 1 },
      { id: 'rq-b2x-2', type: 'choice', prompt: '¿Por qué se han mudado muchas familias?', options: ['Por el ruido', 'Por la subida de los alquileres', 'Por el clima', 'Por trabajo'], answer: 1 },
      { id: 'rq-b2x-3', type: 'choice', prompt: '¿Qué quiere decir Rosa con «solo veo maletas»?', options: ['Que trabaja en una tienda de maletas', 'Que hay sobre todo turistas de paso', 'Que se va de viaje', 'Que su edificio es un hotel'], answer: 1 },
      { id: 'rq-b2x-4', type: 'choice', prompt: '„de no hacer nada“ bedeutet …', options: ['weil sie nichts tun', 'wenn man nichts täte', 'obwohl sie nichts tun', 'damit man nichts tut'], answer: 1 },
      { id: 'rq-b2x-5', type: 'choice', prompt: 'Welche Haltung hat der Text?', options: ['Klar gegen Tourismus', 'Klar für Tourismus', 'Er stellt beide Seiten dar', 'Er ironisiert die Anwohner'], answer: 2 },
    ],
  },
  {
    id: 'r-c1-sueno', level: 'C1', title: 'La sociedad que no duerme',
    paragraphs: [
      'Los españoles duermen, de media, casi una hora menos que el resto de los europeos. Los expertos atribuyen este déficit a un cóctel de factores: horarios laborales que se prolongan hasta bien entrada la tarde, cenas tardías, una programación televisiva de máxima audiencia que arranca pasadas las diez y, cada vez más, el uso de pantallas en la cama.',
      'Lejos de ser una cuestión anecdótica, la falta de sueño conlleva consecuencias de calado: merma la concentración, propicia accidentes laborales y de tráfico y se asocia con un mayor riesgo de padecer enfermedades cardiovasculares. Paradójicamente, en un país cuya imagen internacional va unida a la siesta, son pocos los que pueden permitírsela entre semana.',
      'Desde hace años se debate la conveniencia de volver al huso horario de Greenwich, que geográficamente le correspondería a la Península. Sus partidarios sostienen que ello acompasaría los relojes al ritmo solar; los escépticos, en cambio, alegan que, a no ser que se racionalicen también los horarios laborales, cambiar la hora no serviría de mucho.',
    ],
    glossary: { 'de calado': 'von Gewicht, tiefgreifend', merma: 'schmälert', propicia: 'begünstigt', 'huso horario': 'Zeitzone', acompasaría: 'würde in Einklang bringen', alegan: 'führen an' },
    questions: [
      { id: 'rq-c1x-1', type: 'choice', prompt: '¿Cuál NO se menciona como causa del déficit de sueño?', options: ['Cenas tardías', 'Horarios laborales largos', 'El calor del verano', 'Las pantallas en la cama'], answer: 2 },
      { id: 'rq-c1x-2', type: 'choice', prompt: '¿Qué es paradójico según el texto?', options: ['Que los españoles trabajen poco', 'Que pocos puedan dormir la siesta en un país famoso por ella', 'Que la televisión empiece temprano', 'Que haya pocos accidentes'], answer: 1 },
      { id: 'rq-c1x-3', type: 'choice', prompt: '¿Qué opinan los escépticos?', options: ['Que hay que cambiar la hora cuanto antes', 'Que el cambio de hora solo sirve si cambian también los horarios laborales', 'Que la siesta debería prohibirse', 'Que el problema no existe'], answer: 1 },
      { id: 'rq-c1x-4', type: 'choice', prompt: '„cuya imagen“ bezieht sich auf …', options: ['die Siesta', 'Spanien', 'die Experten', 'die Arbeitszeiten'], answer: 1 },
      { id: 'rq-c1x-5', type: 'translate', direction: 'es-de', prompt: 'Lejos de ser una cuestión anecdótica …', answers: ['Weit davon entfernt, eine nebensächliche Frage zu sein', 'Keineswegs eine nebensächliche Frage', 'Weit entfernt davon, eine Nebensache zu sein', 'Alles andere als eine Nebensache'] },
    ],
  },
  {
    id: 'r-c2-traduccion', level: 'C2', title: 'Elogio de la traducción imperfecta',
    paragraphs: [
      'Se suele decir, con un deje de resignación, que traducir es traicionar. El adagio italiano —traduttore, traditore— tiene la virtud de la concisión, pero peca de injusto: presupone que existe un original intocable y una copia que, por fuerza, lo degrada. Quien haya intentado verter a otra lengua un poema de Lorca o una greguería de Gómez de la Serna sabe que la cuestión es harto más compleja.',
      'Toda traducción es, en rigor, una lectura. Y como toda lectura, ilumina unos aspectos del texto a costa de dejar otros en penumbra. Pretender una equivalencia perfecta es tan quimérico como pedirle a un retrato que respire. Ahora bien, de ahí no se colige que cualquier versión valga lo mismo: hay traducciones que, sin dejar de ser infieles en la letra, resultan asombrosamente fieles al espíritu.',
      'Quizá convenga, pues, sustituir la metáfora de la traición por la de la hospitalidad: el traductor acoge en su casa a un extranjero y, sea cual sea su destreza, la visita nunca será idéntica a la vida que el huésped llevaba en su propio hogar. Lo que importa no es que nada cambie, sino que el huésped siga siendo reconocible.',
    ],
    glossary: { 'deje': 'Anflug', adagio: 'Sprichwort', 'peca de': 'krankt an, ist allzu', verter: 'übertragen', greguería: 'Greguería (kurzer witzig-poetischer Aphorismus)', harto: 'überaus', penumbra: 'Halbschatten', quimérico: 'utopisch', 'se colige': 'folgt daraus', destreza: 'Geschick' },
    questions: [
      { id: 'rq-c2x-1', type: 'choice', prompt: '¿Qué critica el autor del adagio «traducir es traicionar»?', options: ['Que es demasiado largo', 'Que presupone un original intocable y una copia inferior', 'Que viene del italiano', 'Que habla de poesía'], answer: 1 },
      { id: 'rq-c2x-2', type: 'choice', prompt: '¿Qué metáfora propone el autor en su lugar?', options: ['La del retrato', 'La de la hospitalidad', 'La del espejo', 'La de la traición'], answer: 1 },
      { id: 'rq-c2x-3', type: 'choice', prompt: '„de ahí no se colige que …“ bedeutet …', options: ['daraus folgt nicht, dass …', 'deshalb sammelt man nicht …', 'von dort kommt nicht …', 'man erkennt nicht, dass …'], answer: 0 },
      { id: 'rq-c2x-4', type: 'choice', prompt: '¿Qué tipo de traducción valora el autor?', options: ['La literal', 'La que es fiel al espíritu aunque no a la letra', 'La automática', 'La que mejora el original'], answer: 1 },
      { id: 'rq-c2x-5', type: 'choice', prompt: 'Welche Strukturen kommen im Text vor?', options: ['Nur Indikativ', '„Quien haya intentado …“ und „sea cual sea …“ (Subjuntivo)', 'Nur Imperativ', 'Passiv mit ser'], answer: 1 },
    ],
  },
];
