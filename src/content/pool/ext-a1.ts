import type { ChoiceEx, Exercise, GapEx, MatchEx, OrderEx, TranslateEx } from '../../types';

/* ---------- Hilfsfunktionen ---------- */
const nn = (n: number) => String(n).padStart(2, '0');
/** Erzeugt Kurzschreibweisen, deren IDs dem Muster p-<themaid>-<nn> folgen. */
function topic(t: string) {
  const id = (n: number) => `p-${t}-${nn(n)}`;
  return {
    ch: (n: number, prompt: string, options: string[], answer: number, explanation?: string): ChoiceEx => ({ id: id(n), type: 'choice', prompt, options, answer, explanation }),
    gp: (n: number, text: string, answers: string[][], explanation?: string, hint?: string): GapEx => ({ id: id(n), type: 'gap', text, answers, explanation, hint }),
    tr: (n: number, prompt: string, answers: string[], explanation?: string, direction: 'de-es' | 'es-de' = 'de-es'): TranslateEx => ({ id: id(n), type: 'translate', direction, prompt, answers, explanation }),
    od: (n: number, prompt: string, words: string[], explanation?: string): OrderEx => ({ id: id(n), type: 'order', prompt, words, explanation }),
    mt: (n: number, prompt: string, pairs: [string, string][], explanation?: string): MatchEx => ({ id: id(n), type: 'match', prompt, pairs, explanation }),
  };
}
/** Kreuzprodukt von Satzbausteinen (mit Leerzeichen verbunden) → alle zulässigen Varianten */
const x = (...parts: string[][]): string[] => parts.reduce<string[]>((acc, p) => acc.flatMap((a) => p.map((b) => (a ? `${a} ${b}` : b))), ['']);

/* ---------- a1-u9-casa ---------- */
const casa = topic('a1-u9-casa');
const CASA: Exercise[] = [
  casa.ch(1, 'Wie sagst du „rechts von der Bank“?', ['a la derecha del banco', 'a la derecha de el banco', 'en la derecha del banco', 'a derecha del banco'], 0, 'a la derecha de = rechts von; de + el wird immer zu del.'),
  casa.ch(2, 'El supermercado está ___ del hospital. (gegenüber)', ['enfrente', 'cerca', 'lejos', 'al lado'], 0, 'enfrente de = gegenüber von; cerca = nah, lejos = weit, al lado = neben.'),
  casa.ch(3, 'Du suchst irgendeine Bäckerei in der Nähe. Was fragst du?', ['¿Hay una panadería por aquí?', '¿Está una panadería por aquí?', '¿Es una panadería por aquí?', '¿Dónde es una panadería?'], 0, 'Etwas Unbestimmtes (una panadería) → hay. Für einen bestimmten Ort: ¿Dónde está la panadería?'),
  casa.ch(4, 'Siga todo ___ y luego gire a la derecha.', ['recto', 'izquierda', 'cerca', 'lejos'], 0, 'todo recto = immer geradeaus (in Lateinamerika auch: todo derecho).'),
  casa.gp(5, 'Mi apartamento ___ en la cuarta planta y ___ un balcón pequeño.', [['está'], ['tiene']], 'Lage → estar (está); Ausstattung → tener (tiene).'),
  casa.gp(6, 'La parada de autobús está ___ lado de mi casa.', [['al']], 'al lado de = neben; a + el = al.', 'neben = ___ lado de'),
  casa.gp(7, '¿Dónde ___ el mercado? – ___ un poco lejos, a veinte minutos a pie.', [['está'], ['Está']], 'Ein bestimmter Ort (el mercado) → estar. a pie = zu Fuß.'),
  casa.gp(8, 'Vivo ___ un pueblo pequeño ___ norte de España.', [['en'], ['del', 'en el']], 'Wohnort: vivir en. „im Norden von“ = del norte de / en el norte de.'),
  casa.tr(9, 'Das Krankenhaus ist weit von hier.', ['El hospital está lejos de aquí', 'El hospital queda lejos de aquí', 'El hospital está muy lejos de aquí'], 'lejos de = weit weg von; Lage → estar (in Lateinamerika oft: queda).'),
  casa.tr(10, 'Gibt es hier in der Nähe einen Supermarkt?', x(['¿Hay'], ['un', 'algún'], ['supermercado'], ['cerca (de aquí)?', 'por aquí( cerca)?', 'aquí cerca?']), 'Frage nach etwas Unbestimmtem → hay. por aquí (cerca) = hier in der Nähe.'),
  casa.od(11, 'Wo ist der Bahnhof?', ['Dónde', 'está', 'la', 'estación', 'de', 'tren'], 'Bestimmter Ort → dónde está; la estación de tren = der Bahnhof.'),
  casa.mt(12, 'Ordne zu.', [['la estación', 'der Bahnhof'], ['la panadería', 'die Bäckerei'], ['el ayuntamiento', 'das Rathaus'], ['la plaza', 'der Platz'], ['la iglesia', 'die Kirche']]),
];

/* ---------- a1-u9b-hotel ---------- */
const hot = topic('a1-u9b-hotel');
const HOTEL: Exercise[] = [
  hot.ch(1, 'Ein Zimmer für eine Person ist eine habitación …', ['individual', 'doble', 'triple', 'familiar'], 0, 'habitación individual = Einzelzimmer; doble = Doppelzimmer.'),
  hot.ch(2, 'El hotel tiene ___ habitaciones con vistas al mar.', ['muchas', 'muy', 'mucho', 'mucha'], 0, 'Vor Nomen steht mucho und richtet sich nach dem Nomen: las habitaciones → muchas.'),
  hot.ch(3, 'El desayuno ___ de siete a diez.', ['es', 'está', 'hay', 'tiene'], 0, 'Wann etwas stattfindet (Uhrzeit eines Ereignisses) → ser.'),
  hot.ch(4, 'Wie sagst du „Die Klimaanlage funktioniert nicht“?', ['El aire acondicionado no funciona.', 'El aire acondicionado no trabaja.', 'La aire acondicionado no funciona.', 'El aire acondicionado no es funciona.'], 0, 'funcionar = funktionieren (Geräte); trabajar = arbeiten (Menschen). el aire acondicionado ist maskulin.'),
  hot.ch(5, 'La habitación ___ sucia. ¿Pueden limpiarla, por favor?', ['está', 'es', 'hay', 'tiene'], 0, 'Vorübergehender Zustand (schmutzig) → estar.'),
  hot.gp(6, '¿___ (tener, ustedes) habitaciones libres para esta noche?', [['Tienen']], 'tener: ustedes → tienen (e → ie).'),
  hot.gp(7, 'La recepción ___ abierta las 24 horas.', [['está']], 'Zustand (geöffnet) → estar: está abierta.'),
  hot.gp(8, 'El hostal es ___ barato, pero no tiene ___ servicios.', [['muy'], ['muchos']], 'muy + Adjektiv (barato); mucho + Nomen, angeglichen: los servicios → muchos.'),
  hot.tr(9, 'Ich möchte ein Doppelzimmer für zwei Nächte.', x(['Quiero', 'Quería', 'Querría', 'Me gustaría'], ['una habitación doble para dos noches(, por favor)']), 'Höflicher als „quiero“ sind „quería“ oder „me gustaría“.'),
  hot.tr(10, 'Das Zimmer hat kein Fenster.', ['La habitación no tiene ventana', 'La habitación no tiene ventanas', 'La habitación no tiene ninguna ventana', 'El cuarto no tiene ventana', 'El cuarto no tiene ventanas'], 'Ausstattung → tener; nach Verneinung oft ohne Artikel: no tiene ventana.'),
  hot.od(11, 'Das Zimmer ist sehr hell.', ['La', 'habitación', 'es', 'muy', 'luminosa'], 'Eigenschaft → ser; luminoso/-a = hell (viel Licht).'),
  hot.mt(12, 'Ordne zu.', [['la llave', 'der Schlüssel'], ['la recepción', 'die Rezeption'], ['la ducha', 'die Dusche'], ['la toalla', 'das Handtuch'], ['el ascensor', 'der Aufzug']]),
];

/* ---------- a1-u10-ocio ---------- */
const oci = topic('a1-u10-ocio');
const OCIO: Exercise[] = [
  oci.ch(1, 'Los domingos me levanto ___ las diez.', ['a', 'en', 'de', 'por'], 0, 'Uhrzeit: a la una, a las dos, a las diez …'),
  oci.ch(2, 'Mi hermana ___ mucho: tres libros al mes.', ['lee', 'le', 'lea', 'leemos'], 0, 'leer ist regelmäßig: leo, lees, lee … – al mes = pro Monat.'),
  oci.ch(3, '„todos los días“ bedeutet …', ['jeden Tag', 'alle zwei Tage', 'manchmal', 'nie'], 0, 'todos los días = jeden Tag; a veces = manchmal; nunca = nie.'),
  oci.ch(4, 'Por la noche ___ (yo) la radio.', ['pongo', 'pono', 'pone', 'ponemos'], 0, 'poner hat in der yo-Form ein -g-: pongo, pones, pone …'),
  oci.gp(5, 'Los martes ___ (yo, ir) a clase de baile y ___ (volver) a casa a las nueve.', [['voy'], ['vuelvo']], 'ir → voy; volver: o → ue → vuelvo.'),
  oci.gp(6, '___ (yo, salir) a correr por la mañana y por la tarde ___ (ver) series.', [['Salgo'], ['veo']], 'salir → salgo; ver → veo (beide nur in der yo-Form unregelmäßig).'),
  oci.gp(7, 'Mi madre ___ (hacer) senderismo casi todos los fines de semana.', [['hace']], 'hacer: hago, haces, hace … – el senderismo = das Wandern.'),
  oci.gp(8, 'Normalmente ___ (yo, empezar) a trabajar a las ocho, así que no ___ (tener) mucho tiempo libre.', [['empiezo'], ['tengo']], 'empezar: e → ie → empiezo; tener → tengo.'),
  oci.tr(9, 'Ich lese jeden Abend ein bisschen.', [
    ...x(['(Yo) leo un poco', 'Leo un poquito'], ['todas las noches', 'cada noche']),
    ...x(['Todas las noches', 'Cada noche'], ['leo un poco', 'leo un poquito']),
  ], 'jeden Abend = todas las noches / cada noche; ein bisschen = un poco.'),
  oci.tr(10, 'A veces juego a las cartas con mis abuelos.', ['Manchmal spiele ich mit meinen Großeltern Karten', 'Manchmal spiele ich Karten mit meinen Großeltern', 'Ab und zu spiele ich mit meinen Großeltern Karten', 'Ab und zu spiele ich Karten mit meinen Großeltern'], 'a veces = manchmal; jugar a las cartas = Karten spielen.', 'es-de'),
  oci.od(11, 'Ich gehe fast nie ins Theater.', ['Casi', 'nunca', 'voy', 'al', 'teatro'], 'casi nunca = fast nie; steht es vor dem Verb, braucht man kein „no“.'),
  oci.mt(12, 'Ordne zu.', [['correr', 'laufen, joggen'], ['cocinar', 'kochen'], ['de vez en cuando', 'ab und zu'], ['el senderismo', 'das Wandern'], ['la serie', 'die Serie']]),
];

/* ---------- a1-u10b-quedar ---------- */
const qd = topic('a1-u10b-quedar');
const QUEDAR: Exercise[] = [
  qd.ch(1, 'A mí me gusta el jazz. ¿Y a ti? – A mí ___.', ['también', 'tampoco', 'sí', 'no'], 0, 'Zustimmung zu einer positiven Aussage: a mí también = mir auch.'),
  qd.ch(2, 'No me gusta el fútbol. – A mí ___. Es aburrido.', ['tampoco', 'también', 'sí', 'nada'], 0, 'Zustimmung zu einer verneinten Aussage: a mí tampoco = mir auch nicht.'),
  qd.ch(3, '¿A qué hora empieza el partido? – ___ las siete y cuarto.', ['A', 'En', 'Son', 'Es'], 0, 'Antwort auf „¿A qué hora …?“ → a las …'),
  qd.ch(4, 'Wie sagt man „um Viertel vor neun“?', ['a las nueve menos cuarto', 'a las ocho menos cuarto', 'a las nueve y cuarto', 'a las ocho y cuarto'], 0, 'Viertel vor = menos cuarto, Viertel nach = y cuarto.'),
  qd.gp(5, 'A Carlos le ___ (encantar) bailar salsa.', [['encanta']], 'encantar funktioniert wie gustar; mit Infinitiv immer Singular: le encanta bailar.'),
  qd.gp(6, '¿___ (tú, poder) el jueves por la tarde? – No, el jueves ___ (tener) clase.', [['Puedes'], ['tengo']], 'poder: o → ue → puedes; tener → tengo.'),
  qd.gp(7, '___ (yo, preferir) el teatro, pero mi novio ___ (preferir) el cine.', [['Prefiero'], ['prefiere']], 'preferir: e → ie → prefiero, prefiere.'),
  qd.gp(8, 'A nosotros nos ___ (gustar) mucho los museos, pero no nos ___ (gustar) ir de compras.', [['gustan'], ['gusta']], 'los museos (Plural) → gustan; Infinitiv (ir de compras) → gusta.'),
  qd.tr(9, 'Heute kann ich nicht, ich habe keine Zeit.', ['Hoy no puedo, no tengo tiempo', 'No puedo hoy, no tengo tiempo', 'Hoy no puedo, es que no tengo tiempo', 'Hoy no puedo porque no tengo tiempo', 'No puedo hoy porque no tengo tiempo'], 'poder → puedo; „es que …“ leitet im Gespräch gern eine Entschuldigung ein.'),
  qd.tr(10, 'Mir gefallen die Bilder von Frida Kahlo sehr.', ['(A mí) me gustan mucho los cuadros de Frida Kahlo', '(A mí) me gustan mucho las pinturas de Frida Kahlo', '(A mí) me encantan los cuadros de Frida Kahlo', '(A mí) me encantan las pinturas de Frida Kahlo'], 'los cuadros (Plural) → me gustan.'),
  qd.od(11, 'Mir gefällt das Theater nicht.', ['No', 'me', 'gusta', 'el', 'teatro'], 'Verneinung: no steht vor dem Pronomen: no me gusta.'),
  qd.mt(12, 'Ordne zu.', [['¡Qué buena idea!', 'Was für eine gute Idee!'], ['Lo siento.', 'Es tut mir leid.'], ['¿A qué hora?', 'Um wie viel Uhr?'], ['¿Dónde quedamos?', 'Wo treffen wir uns?'], ['De acuerdo.', 'Einverstanden.']]),
];

/* ---------- a1-u11-mercado ---------- */
const mer = topic('a1-u11-mercado');
const MERCADO: Exercise[] = [
  mer.ch(1, 'Wie sagt man 15?', ['quince', 'cincuenta', 'cinco', 'catorce'], 0, '15 = quince; 50 = cincuenta; 14 = catorce.'),
  mer.ch(2, '¿Tiene queso manchego? – Sí, ¿cuánto ___ quiere?', ['lo', 'la', 'los', 'le'], 0, 'el queso (maskulin, Singular) → lo.'),
  mer.ch(3, '¿Y los plátanos? – No, hoy no ___ necesito.', ['los', 'las', 'lo', 'les'], 0, 'los plátanos (maskulin, Plural) → los.'),
  mer.ch(4, '¿Cuánto es todo? – Son ___ euros. (21 €)', ['veintiún', 'veintiuno', 'veinte y uno', 'veintiuna'], 0, 'Vor einem maskulinen Nomen wird veintiuno zu veintiún: veintiún euros.'),
  mer.gp(5, 'Las fresas cuestan ___ euros con ___. (6,90 €)', [['seis'], ['noventa']], '6 = seis, 90 = noventa: seis euros con noventa.'),
  mer.gp(6, 'Estas uvas están muy dulces. ¿___ quiere probar?', [['Las']], 'las uvas (feminin, Plural) → las; vor dem konjugierten Verb.'),
  mer.gp(7, 'Póngame cien ___ de jamón, por favor.', [['gramos']], 'el gramo = das Gramm; cien gramos = 100 g.', 'Gramm'),
  mer.gp(8, '¿Cuánto ___ (costar) el kilo de cerezas? – ___ (ser) ocho euros.', [['cuesta'], ['Son']], 'el kilo (Singular) → cuesta; Preise: son … euros.'),
  mer.tr(9, 'Ich nehme zwei Flaschen Wasser und eine Packung Reis.', x(['Me llevo', 'Quiero', 'Quería', 'Compro'], ['dos botellas de agua y un paquete de arroz']), 'Menge + de + Produkt: dos botellas de agua, un paquete de arroz.'),
  mer.tr(10, 'Die Tomaten? Ich brauche sie für den Salat.', ['¿Los tomates? Los necesito para la ensalada', '¿Los tomates? (Yo) los necesito para la ensalada'], 'los tomates (maskulin, Plural) → los, vor dem Verb.'),
  mer.od(11, 'Wie viel kostet ein Kilo Kirschen?', ['Cuánto', 'cuesta', 'un', 'kilo', 'de', 'cerezas'], 'Das Subjekt ist „un kilo“ (Singular) → cuesta.'),
  mer.mt(12, 'Ordne zu.', [['la botella', 'die Flasche'], ['la docena', 'das Dutzend'], ['la lata', 'die Dose'], ['el paquete', 'die Packung'], ['la bolsa', 'die Tüte']]),
];

/* ---------- a1-u11b-bar ---------- */
const bar = topic('a1-u11b-bar');
const BAR: Exercise[] = [
  bar.ch(1, '¿___ de estos dos postres es más dulce?', ['Cuál', 'Qué', 'Cómo', 'Dónde'], 0, 'Auswahl aus einer bestimmten Gruppe (de estos dos) → cuál.'),
  bar.ch(2, '¿___ es una „tapa“? – Una pequeña porción de comida.', ['Qué', 'Cuál', 'Quién', 'Cuánto'], 0, 'Frage nach einer Definition → ¿Qué es …?'),
  bar.ch(3, 'Der Kellner bringt uns die Karte: El camarero ___ trae la carta.', ['nos', 'os', 'les', 'me'], 0, 'uns = nos (indirektes Objekt), steht vor dem Verb.'),
  bar.ch(4, 'Wie bestellst du höflich ein Bier?', ['¿Me pone una cerveza, por favor?', '¿Me pongo una cerveza, por favor?', 'Dame una cerveza.', '¿Una cerveza me pone tú?'], 0, '¿Me pone …? (usted) ist in Spanien die übliche höfliche Bestellformel.'),
  bar.gp(5, '¿Y de segundo? – De segundo ___ (yo, tomar) pescado a la plancha.', [['tomo']], 'tomar ist regelmäßig: tomo. a la plancha = gegrillt.'),
  bar.gp(6, 'La sopa está fría. ¿___ puede calentar, por favor?', [['La', 'Me la']], 'la sopa (feminin) → la; das Pronomen steht vor dem konjugierten Verb.'),
  bar.gp(7, '¿___ son los postres de hoy? – Flan, fruta y helado.', [['Cuáles']], 'Plural von cuál → cuáles.'),
  bar.gp(8, 'Los camareros son muy simpáticos. Siempre ___ dejamos propina.', [['les']], 'Wem? (den Kellnern) → indirektes Objekt Plural: les.'),
  bar.tr(9, 'Haben Sie einen Tisch für vier Personen?', x(['¿Tiene', '¿Tienen', '¿Hay'], ['una mesa', 'mesa'], ['para cuatro (personas)?']), 'la mesa = der Tisch; Sie (usted) → tiene, im Plural (ustedes) → tienen.'),
  bar.tr(10, 'Kann ich mit Karte bezahlen?', ['¿Puedo pagar con tarjeta?', '¿Se puede pagar con tarjeta?', '¿Puedo pagar con la tarjeta?'], 'la tarjeta = die (Bank-)Karte; la carta = die Speisekarte.'),
  bar.od(11, 'Was ist die Spezialität des Hauses?', ['Cuál', 'es', 'la', 'especialidad', 'de', 'la', 'casa'], 'Vor „es“ + Nomen fragt man mit cuál: ¿Cuál es …?'),
  bar.mt(12, 'Ordne zu.', [['la cuchara', 'der Löffel'], ['el tenedor', 'die Gabel'], ['el cuchillo', 'das Messer'], ['el vaso', 'das Glas'], ['la servilleta', 'die Serviette']]),
];

/* ---------- a1-u12-tiempo ---------- */
const tie = topic('a1-u12-tiempo');
const TIEMPO: Exercise[] = [
  tie.ch(1, 'En invierno los días son ___ cortos.', ['muy', 'mucho', 'muchos', 'mucha'], 0, 'Vor einem Adjektiv (cortos) steht immer muy – unveränderlich.'),
  tie.ch(2, 'En verano llevo ___ y sandalias.', ['pantalones cortos', 'un abrigo', 'una bufanda', 'guantes'], 0, 'Im Sommer: pantalones cortos = kurze Hosen; abrigo, bufanda, guantes sind Winterkleidung.'),
  tie.ch(3, '„Está lloviendo.“ bedeutet …', ['Es regnet gerade.', 'Es schneit gerade.', 'Es ist sonnig.', 'Es hat geregnet.'], 0, 'estar + Gerundium = gerade passieren; llover = regnen.'),
  tie.ch(4, 'Dir ist kalt. Was sagst du?', ['Tengo frío.', 'Soy frío.', 'Hago frío.', 'Estoy frío.'], 0, 'Körperempfinden → tener: tengo frío / tengo calor. Wetter → hacer: hace frío.'),
  tie.gp(5, 'Hoy ___ sol, pero ___ un poco de viento.', [['hace'], ['hace', 'hay']], 'Wetter mit hacer: hace sol, hace viento (auch: hay viento).'),
  tie.gp(6, 'Necesito un paraguas porque ___ (llover).', [['llueve', 'está lloviendo']], 'llover: o → ue → llueve; gerade jetzt: está lloviendo.'),
  tie.gp(7, 'Me pongo la ___ y los guantes porque hace mucho frío.', [['bufanda']], 'la bufanda = der Schal; los guantes = die Handschuhe.', 'Schal'),
  tie.tr(8, 'Mir ist sehr heiß.', ['Tengo mucho calor'], 'Körperempfinden → tener; calor ist ein Nomen → mucho calor.'),
  tie.tr(9, 'Im Herbst regnet es oft in Galicien.', [
    ...x(['En otoño'], ['llueve mucho', 'llueve a menudo', 'llueve con frecuencia'], ['en Galicia']),
    ...x(['En Galicia'], ['llueve mucho', 'llueve a menudo', 'llueve con frecuencia'], ['en otoño']),
  ], 'oft = a menudo / con frecuencia (oder einfach: llueve mucho).'),
  tie.od(10, 'Meine Schwester trägt einen roten Mantel.', ['Mi', 'hermana', 'lleva', 'un', 'abrigo', 'rojo'], 'Kleidung tragen = llevar; das Farbadjektiv steht nach dem Nomen.'),
  tie.mt(11, 'Ordne zu.', [['el gorro', 'die Mütze'], ['las botas', 'die Stiefel'], ['el paraguas', 'der Regenschirm'], ['la tormenta', 'das Gewitter'], ['la camiseta', 'das T-Shirt']]),
  tie.gp(12, 'Hoy el cielo ___ gris y ___ mucha niebla.', [['está'], ['hay']], 'Zustand des Himmels → estar; la niebla (Nomen) → hay niebla, mucha niebla.'),
];

/* ---------- a1-u12b-cumple ---------- */
const cum = topic('a1-u12b-cumple');
const CUMPLE: Exercise[] = [
  cum.ch(1, '¿Cuándo es tu cumpleaños? – ___ el 3 de mayo.', ['Es', 'Está', 'Hay', 'Tiene'], 0, 'Datum eines Ereignisses → ser: Es el 3 de mayo.'),
  cum.ch(2, '¿Has comprado la tarta? – Sí, ya ___ he comprado.', ['la', 'lo', 'le', 'las'], 0, 'la tarta (feminin, Singular) → la; das Pronomen steht vor „he“.'),
  cum.ch(3, '¿Has ___ ya el regalo? – Sí, ¡me encanta!', ['abierto', 'abrido', 'abriendo', 'abrir'], 0, 'abrir hat ein unregelmäßiges Partizip: abierto.'),
  cum.ch(4, 'Was ruft man beim Anstoßen?', ['¡Salud!', '¡Buenas noches!', '¡Perdón!', '¡De nada!'], 0, '¡Salud! = Prost! / Zum Wohl!'),
  cum.ch(5, '¿Qué ___ regalado tus padres? – Una bicicleta.', ['te han', 'te ha', 'le han', 'me has'], 0, 'tus padres = ellos → han; „dir“ → te.'),
  cum.gp(6, 'Esta mañana ___ (yo, escribir) una tarjeta para mi abuela.', [['he escrito']], 'escribir hat ein unregelmäßiges Partizip: escrito.'),
  cum.gp(7, 'A mi padre ___ regalo una corbata.', [['le']], 'Wem? (a mi padre) → le; la corbata = die Krawatte.'),
  cum.gp(8, '¿___ (vosotros, hacer) una fiesta? – Sí, ___ (nosotros, invitar) a veinte personas.', [['Habéis hecho'], ['hemos invitado']], 'hacer → hecho (unregelmäßig); invitar → invitado.'),
  cum.tr(9, 'Wir haben Pedro ein Buch geschenkt.', ['(Nosotros) le hemos regalado un libro a Pedro', 'A Pedro le hemos regalado un libro', 'Le hemos regalado a Pedro un libro', 'Hemos regalado un libro a Pedro'], 'Pretérito perfecto: hemos regalado; „le“ verdoppelt oft das indirekte Objekt (a Pedro).'),
  cum.tr(10, 'Hast du die Einladung bekommen?', ['¿Has recibido la invitación?', '¿Te ha llegado la invitación?', '¿Recibiste la invitación?'], 'recibir → recibido; in Lateinamerika oft Indefinido: ¿Recibiste …?'),
  cum.od(11, 'Meine Freunde haben eine Überraschungsparty organisiert.', ['Mis', 'amigos', 'han', 'organizado', 'una', 'fiesta', 'sorpresa'], 'mis amigos = ellos → han organizado; una fiesta sorpresa = eine Überraschungsparty.'),
  cum.mt(12, 'Ordne zu.', [['la tarta', 'die Torte'], ['la vela', 'die Kerze'], ['la invitación', 'die Einladung'], ['la sorpresa', 'die Überraschung'], ['el globo', 'der Luftballon']]),
];

/** Zusatz-Aufgaben für die Erweiterungs-Einheiten (src/content/ext/a1.ts); Schlüssel = Lektions-ID */
export const POOL_EXT_A1: Record<string, Exercise[]> = {
  'a1-u9-casa': CASA,
  'a1-u9b-hotel': HOTEL,
  'a1-u10-ocio': OCIO,
  'a1-u10b-quedar': QUEDAR,
  'a1-u11-mercado': MERCADO,
  'a1-u11b-bar': BAR,
  'a1-u12-tiempo': TIEMPO,
  'a1-u12b-cumple': CUMPLE,
};
