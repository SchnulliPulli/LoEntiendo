import type { ChoiceEx, Exercise, GapEx, MatchEx, OrderEx, TranslateEx } from '../../types';

/* ---------- Kurzschreibweisen (IDs werden pro Thema automatisch als p-<thema>-01 … vergeben) ---------- */
type NoId<T> = Omit<T, 'id'>;
type Draft = NoId<ChoiceEx> | NoId<GapEx> | NoId<TranslateEx> | NoId<OrderEx> | NoId<MatchEx>;

const ch = (prompt: string, options: string[], answer: number, explanation?: string): NoId<ChoiceEx> => ({ type: 'choice', prompt, options, answer, explanation });
const gp = (text: string, answers: string[][], explanation?: string, hint?: string): NoId<GapEx> => ({ type: 'gap', text, answers, explanation, hint });
const tr = (prompt: string, answers: string[], explanation?: string, direction: 'de-es' | 'es-de' = 'de-es'): NoId<TranslateEx> => ({ type: 'translate', direction, prompt, answers, explanation });
const od = (prompt: string, words: string[], explanation?: string): NoId<OrderEx> => ({ type: 'order', prompt, words, explanation });
const mt = (prompt: string, pairs: [string, string][], explanation?: string): NoId<MatchEx> => ({ type: 'match', prompt, pairs, explanation });

/** Varianten ausmultiplizieren: „{a/b} c“ → „a c“, „b c“ */
const expand = (s: string): string[] => {
  const m = /\{([^{}]*)\}/.exec(s);
  if (!m) return [s];
  return m[1].split('/').flatMap((o) => expand(s.slice(0, m.index) + o + s.slice(m.index + m[0].length)));
};
const alt = (...xs: string[]): string[] => [...new Set(xs.flatMap(expand))];

const topic = (key: string, xs: Draft[]): [string, Exercise[]] => [key, xs.map((x, i) => ({ ...x, id: `p-${key}-${String(i + 1).padStart(2, '0')}` }) as Exercise)];

/** Zusatz-Aufgaben (C2) für den Aufgabenpool: Schlüssel = Lektions- oder Grammatik-ID. Pro Durchgang wird zufällig daraus gezogen. */
export const POOL_C2: Record<string, Exercise[]> = Object.fromEntries([
  // ===================== Grammatik =====================
  topic('c2-modalidad-epistemica', [
    ch('Was bedeutet im gepflegten Stil „Debe salir antes de las seis“?', ['Er muss vor sechs Uhr losgehen (Pflicht).', 'Er geht vermutlich vor sechs Uhr.', 'Er ist vor sechs Uhr gegangen.', 'Er könnte vor sechs gehen, falls nötig.'], 0, 'deber + Infinitiv = Pflicht; deber de + Infinitiv = Vermutung (Debe de salir … = Er geht wohl …).'),
    ch('„Difícilmente ___ a tiempo con este tráfico.“', ['lleguemos', 'llegaremos', 'llegar', 'hayamos llegado'], 1, 'Vorangestelltes „difícilmente“ steht im Standard mit Indikativ – es ist ein Adverb, kein Auslöser für den Subjuntivo.'),
    ch('Welcher Satz ist grammatisch korrekt?', ['Es probable que el informe se publica mañana.', 'Es probable que el informe se publicará mañana.', 'Es probable el informe se publique mañana.', 'Es probable que el informe se publique mañana.'], 3, 'Wahrscheinlichkeitsausdrücke (es probable / posible que) verlangen den Subjuntivo – und das „que“ darf nicht fehlen.'),
    ch('„A lo mejor ___ (venir, ellos) mañana.“', ['vengan', 'vinieran', 'vienen', 'venir'], 2, '„A lo mejor“ steht im Standard immer mit Indikativ; „quizá(s)“ und „tal vez“ erlauben beide Modi.'),
    gp('Según fuentes judiciales, el alcalde ___ ___ (cobrar) comisiones ilegales durante años. (Konditional des Gerüchts, vorzeitig)', [['habría'], ['cobrado']], 'Condicional de rumor: Die Presse distanziert sich von unbestätigten Informationen – „soll … kassiert haben“.'),
    gp('Cabe la posibilidad de que el vuelo ___ (sufrir) retrasos por la niebla.', [['sufra']], '„Cabe la posibilidad de que“ drückt bloße Möglichkeit aus → Subjuntivo.'),
    gp('Todo apunta a que la inflación ___ (seguir) bajando el próximo trimestre.', [['seguirá', 'va a seguir', 'sigue']], 'Ausdrücke hoher Wahrscheinlichkeit, die eine Aussage stützen (todo apunta a que, es de suponer que), stehen mit Indikativ.'),
    gp('Ya ___ (ser) las tres de la madrugada cuando por fin sonó el teléfono. (Vermutung über die Vergangenheit)', [['serían']], 'Das Konditional drückt eine Vermutung über die Vergangenheit aus: „Es wird wohl schon drei Uhr gewesen sein“.'),
    tr('Soweit ich mich erinnere, hat sie nie in Bilbao gewohnt.', alt('{Que yo recuerde/Por lo que recuerdo}, (ella) {nunca ha vivido/no ha vivido nunca/nunca vivió/no vivió nunca} en Bilbao'), '„Que yo recuerde“ funktioniert wie „que yo sepa“: fester Subjuntivo im Einschub.'),
    tr('Es ist zu vermuten, dass sich die Verhandlungen noch wochenlang hinziehen werden.', alt('Es de suponer que las negociaciones {se prolongarán/se alargarán/durarán} {(todavía) varias semanas/(todavía) semanas/aún varias semanas/varias semanas más}'), '„Es de suponer que“ = sehr wahrscheinlich → Indikativ (hier Futur).'),
    od('Es ist wenig wahrscheinlich, dass sie unseren Vorschlag annehmen.', ['Es', 'poco', 'probable', 'que', 'acepten', 'nuestra', 'propuesta'], '„Es poco probable que“ + Subjuntivo.'),
    mt('Abschwächender Ausdruck → Bedeutung', [['hasta cierto punto', 'bis zu einem gewissen Grad'], ['por lo visto', 'anscheinend'], ['a mi juicio', 'meines Erachtens'], ['en principio', 'grundsätzlich, vorerst']]),
  ]),

  topic('c2-estilo-literario', [
    ch('„Escuchaba el color tibio de su voz.“ – Welches Stilmittel liegt vor?', ['Anáfora', 'Sinestesia', 'Hipérbaton', 'Quiasmo'], 1, 'Sinestesia: Sinneseindrücke werden vermischt (hören + Farbe + Temperatur).'),
    ch('In welchem Satz ist das Imperfekt ein „imperfecto narrativo“ (de ruptura)?', ['Cuando era niño, vivía en Cádiz.', 'Mientras leía, sonó el timbre.', 'Siempre llevaba sombrero.', 'Dos días después, el equipo ganaba la final en Wembley.'], 3, 'Ein punktuelles, abgeschlossenes Ereignis im Imperfekt – typisch für Presse und dramatisches Erzählen.'),
    ch('Welcher Satz verwendet das „presente histórico“?', ['Frida Kahlo pinta sus primeros cuadros tras el accidente de 1925.', 'Mañana pinto la habitación.', 'Pinto un cuadro cada semana.', 'Si pinto esto, me aburro.'], 0, 'Präsens für ein vergangenes Ereignis: typisch in Biografien und Chroniken.'),
    ch('Welcher Ausdruck enthält ein „epíteto“ (vorangestelltes, schmückendes Adjektiv)?', ['la mesa redonda', 'el coche rojo del vecino', 'las mansas aguas del río', 'un libro interesante'], 2, 'Das vorangestellte Adjektiv betont eine Eigenschaft, die dem Nomen ohnehin zugeschrieben wird – poetischer Effekt.'),
    gp('No bien ___ ___ (pronunciar) aquellas palabras, se arrepintió. (pretérito anterior)', [['hubo'], ['pronunciado']], 'Pretérito anterior nach „no bien, apenas, en cuanto, una vez que“ – heute nur noch literarisch.'),
    gp('La actriz, que ___ (ganar) dos premios Goya en su juventud, se retira de los escenarios. (-ra-Form mit Plusquamperfekt-Wert)', [['ganara', 'había ganado']], 'In Presse und Literatur kann die -ra-Form ein Plusquamperfekt des Indikativs ersetzen (nicht die -se-Form!).'),
    gp('Se detuvo ante la puerta. ¿Qué le ___ (decir) cuando la viera? (erlebte Rede)', [['diría']], 'Erlebte Rede: Die Gedanken der Figur werden ohne Redeeinleitung wiedergegeben; Zukunft aus der Vergangenheit → Konditional.'),
    gp('Ella cerró los ojos. Ya no ___ (haber) vuelta atrás: al día siguiente ___ (marcharse) para siempre.', [['había'], ['se marcharía']], 'Typisch für den estilo indirecto libre: Imperfekt für den Zustand, Konditional für das Kommende.'),
    tr('Sobald er das Testament gelesen hatte, verbrannte er es. (literarisch)', alt('{Una vez que/En cuanto/Apenas/No bien/Así que} hubo leído el testamento, lo quemó', '{En cuanto/Apenas} leyó el testamento, lo quemó', 'Una vez leído el testamento, lo quemó', 'Nada más leer el testamento, lo quemó'), 'Im literarischen Stil: pretérito anterior (hubo leído); neutral: Indefinido oder „nada más + Infinitiv“.'),
    tr('Er sollte nie erfahren, dass sie ihn geliebt hatte.', alt('{Nunca/Jamás} {sabría/llegaría a saber} que (ella) {lo/le} había {querido/amado}'), 'Futuro de anticipación: Konditional für ein späteres Ereignis aus Sicht der Erzählung.'),
    od('Viele Jahre später sollte sie in jenes Haus zurückkehren.', ['Muchos', 'años', 'después', 'volvería', 'a', 'aquella', 'casa'], 'Konditional als „Zukunft in der Vergangenheit“ – typischer Erzählgestus.'),
    mt('Erzähltechnik → Bedeutung', [['la prolepsis', 'die Vorausdeutung'], ['el monólogo interior', 'der innere Monolog'], ['el narrador testigo', 'der beobachtende Erzähler'], ['in medias res', 'mitten im Geschehen beginnend']]),
  ]),

  topic('c2-modismos', [
    ch('„Deja de irte por ___ y dime qué pasó.“', ['las hojas', 'las ramas', 'los árboles', 'las raíces'], 1, '„Irse por las ramas“ = vom Thema abschweifen.'),
    ch('„Con ese comentario diste en ___.“ (den Nagel auf den Kopf treffen)', ['el tornillo', 'la clavija', 'el clavo', 'el martillo'], 2, '„Dar en el clavo“ = genau das Richtige sagen oder treffen.'),
    ch('„Estoy entre la espada y la pared.“ bedeutet …', ['Ich bin bewaffnet.', 'Ich fühle mich sicher.', 'Ich bin eingesperrt.', 'Ich stecke in einer Zwickmühle.'], 3, 'Man hat nur zwei schlechte Möglichkeiten – „zwischen Baum und Borke“.'),
    ch('Welches Sprichwort passt? Jemand verspricht viel, tut aber nichts.', ['Del dicho al hecho hay mucho trecho.', 'Más vale pájaro en mano que ciento volando.', 'Cría cuervos y te sacarán los ojos.', 'Quien calla, otorga.'], 0, 'Zwischen Reden und Tun liegt ein weiter Weg.'),
    gp('No te preocupes por mí: ya me ___ ___ (arreglárselas, Futur).', [['las'], ['arreglaré']], 'Pronominale Wendung mit festem „las“: arreglárselas → me las arreglo, te las arreglas …'),
    gp('Que llegaras tarde otra vez fue la gota que ___ el vaso.', [['colmó', 'derramó', 'desbordó']], 'Spanien: „colmó el vaso“; in Lateinamerika oft „derramó / desbordó el vaso“.'),
    gp('Lo siento, pero tu plan no tiene ni pies ni ___.', [['cabeza']], '„No tener ni pies ni cabeza“ = weder Hand noch Fuß haben.'),
    gp('El jefe se equivocó, pero al final fui yo quien ___ el pato. (pagar, Indefinido)', [['pagó', 'pagué']], '„Pagar el pato“ = die Zeche zahlen. Nach „fui yo quien“ sind 3. und 1. Person korrekt.'),
    tr('Ich schlafe eine Nacht darüber und sage dir morgen Bescheid.', alt('{(Lo) consulto/(Lo) consultaré/Voy a consultarlo/Lo voy a consultar} con la almohada y mañana {te digo algo/te lo digo/te aviso/te diré algo}'), '„Consultar con la almohada“ = eine Nacht über etwas schlafen.'),
    tr('Sie hat immer das Heft in der Hand.', alt('{Siempre tiene/Tiene siempre} la sartén por el mango'), '„Tener la sartén por el mango“ = die Kontrolle haben.'),
    od('Er gibt nie nach.', ['Nunca', 'da', 'su', 'brazo', 'a', 'torcer'], '„No dar su brazo a torcer“ = stur bleiben, nicht nachgeben.'),
    mt('Spanisch → deutsche Entsprechung', [['Ojos que no ven, corazón que no siente.', 'Was ich nicht weiß, macht mich nicht heiß.'], ['No por mucho madrugar amanece más temprano.', 'Gut Ding will Weile haben.'], ['A otro perro con ese hueso.', 'Das kannst du deiner Großmutter erzählen.'], ['dormirse en los laureles', 'sich auf seinen Lorbeeren ausruhen']]),
  ]),

  topic('c2-ironia-pragmatica', [
    ch('—¿Has terminado el informe? —Bueno, he empezado a pensar en él. Was wird angedeutet?', ['Der Bericht ist fertig.', 'Er hat praktisch noch nichts gemacht.', 'Er will nicht darüber reden.', 'Er braucht Hilfe beim Schreiben.'], 1, 'Implikatur: Die Antwort bleibt bewusst unter dem Erwarteten → „nein“.'),
    ch('„¡Pues sí que estamos buenos!“ sagt man, wenn …', ['alles hervorragend läuft.', 'man gesund ist.', 'sich eine Lage gerade verschlechtert hat.', 'man jemanden lobt.'], 2, 'Ironischer Ausruf: „Na, das ist ja eine schöne Bescherung!“'),
    ch('Welche Bitte ist am stärksten abgeschwächt (höflichste Form)?', ['Dame el boli.', '¿Me das el boli?', 'Necesito el boli.', '¿Te importaría dejarme el boli un momentito?'], 3, 'Mehrere Abschwächungen: Konditional, „importar“-Frage und Diminutiv.'),
    ch('„Venga, nos vemos el jueves.“ – Funktion von „venga“?', ['Aufforderung zur Eile', 'Abschluss des Gesprächs', 'Überraschung', 'Widerspruch'], 1, '„Venga“ beendet häufig ein Gespräch oder eine Vereinbarung.'),
    gp('—Tu hermano es un genio. —Hombre, ___ ___ genio… es listo, nada más.', [['tanto'], ['como']], '„Hombre, tanto como …“ schwächt Widerspruch ab: „Naja, gleich ein Genie …“'),
    gp('¡___ tráfico hay hoy! ¡Dos horas para diez kilómetros! (Ausruf mit menudo/vaya)', [['Menudo', 'Vaya']], '„Menudo / vaya + Nomen“ ist fast immer ironisch-negativ.'),
    gp('Perdone, ___ (querer, yo) pedirle un pequeño favor, si no es molestia. (Höflichkeitsform)', [['quería', 'querría']], 'Imperfecto de cortesía (quería) bzw. Konditional (querría) mildern die Bitte ab.'),
    gp('—¿Qué tal la película? —Bueno… no es para tirar ___.', [['cohetes']], '„No es para tirar cohetes“ = nichts Besonderes – höfliche Kritik.'),
    tr('Würde es Ihnen etwas ausmachen, das Fenster zu schließen?', alt('¿{Le importaría/Le molestaría} cerrar la ventana?', '¿Sería tan amable de cerrar la ventana?'), 'Konditional + „importar/molestar“: Standardstrategie höflicher Bitten (usted).'),
    tr('Na toll, jetzt regnet es auch noch! (ironisch)', alt('¡{Genial/Qué bien/Estupendo/Perfecto/Lo que faltaba}, (y) {ahora encima/encima ahora/ahora además} {llueve/está lloviendo}!'), 'Ironie durch scheinbar positives Lob – „encima“ verstärkt den Ärger.'),
    od('Naja, so schlimm war es auch wieder nicht.', ['Bueno', 'tampoco', 'fue', 'para', 'tanto'], '„No ser para tanto“ relativiert eine Übertreibung.'),
    mt('Aussage → gemeinte Bedeutung', [['Mañana madrugo.', 'Ich komme nicht mit.'], ['¡Qué calor hace aquí!', 'Mach bitte das Fenster auf.'], ['Ya hablaremos.', 'Das Thema ist nicht erledigt.'], ['¿Tú sabes qué hora es?', 'Du bist viel zu spät.']]),
  ]),

  topic('c2-retorica', [
    ch('„Queremos escuelas dignas, queremos hospitales dignos, queremos sueldos dignos.“ – Welches Stilmittel dominiert?', ['Quiasmo', 'Antítesis', 'Anáfora', 'Eufemismo'], 2, 'Anapher: Wiederholung am Satzanfang (queremos …) – zugleich ein Trikolon.'),
    ch('Welche Formulierung ist eine direkte Ansprache des Publikums?', ['Según el último informe…', 'Piensen ustedes en sus propios hijos.', 'En primer lugar…', 'Dicho de otro modo…'], 1, 'Apelación al público: Die Zuhörer werden direkt einbezogen (ustedes).'),
    ch('„El proyecto es caro; ___, ni siquiera garantiza resultados.“ (Steigerung)', ['por si fuera poco', 'en cambio', 'por consiguiente', 'a saber'], 0, '„Por si fuera poco“ setzt ein weiteres, stärkeres Argument drauf.'),
    ch('Welcher Satz ist ein „argumento ad hominem“?', ['Las cifras del INE contradicen su tesis.', 'Si aplicamos su propuesta, el déficit crecerá.', 'Varios estudios avalan lo contrario.', '¿Cómo va a saber de economía alguien que ni terminó la carrera?'], 3, 'Angegriffen wird die Person, nicht das Argument – ein klassischer Fehlschluss.'),
    gp('Si bien la reforma ___ (tener) aspectos positivos, no es menos cierto que llega tarde.', [['tiene']], '„Si bien“ (= aunque) räumt eine Tatsache ein und steht mit Indikativ.'),
    gp('Es cierto que la energía nuclear apenas emite CO₂; ___, sus residuos plantean un problema sin resolver.', [['ahora bien', 'no obstante', 'sin embargo', 'con todo', 'aun así']], 'Konzession + Widerlegung: Nach dem Zugeständnis folgt ein Gegenkonnektor.'),
    gp('Si ___ (prohibir, nosotros) todo lo que entraña riesgo, ___ (tener) que prohibir también los coches.', [['prohibiéramos', 'prohibiésemos'], ['tendríamos']], 'Reductio ad absurdum: irreale Bedingung (Subj. Imperfekt + Konditional).'),
    gp('Partimos de la ___ de que todos los ciudadanos merecen las mismas oportunidades.', [['premisa', 'base']], '„Partir de la premisa de que“ = von der Annahme ausgehen, dass.'),
    tr('Wie der Bericht zeigt, ist die Arbeitslosigkeit gestiegen.', alt('{Como/Tal como/Tal y como} {muestra/demuestra/refleja/pone de manifiesto} el informe, el {desempleo/paro} ha {aumentado/subido/crecido}'), 'Argument durch Daten: „como muestra / pone de manifiesto …“'),
    tr('So paradox es klingen mag: Weniger ist mehr.', alt('Aunque {parezca/pueda parecer} paradójico, menos es más', 'Por (muy) paradójico que {parezca/pueda parecer/resulte}, menos es más'), '„Por (muy) + Adjektiv + que + Subjuntivo“ = so … auch.'),
    od('Es ist keine Frage des Geldes, sondern des Willens.', ['No', 'es', 'una', 'cuestión', 'de', 'dinero', 'sino', 'de', 'voluntad'], 'Antithese mit „no … sino …“.'),
    mt('Fehlschluss → Beschreibung', [['el hombre de paja', 'die Gegenposition verzerren'], ['la falsa dicotomía', 'nur zwei Optionen vorgeben'], ['la pendiente resbaladiza', 'unbelegte Kettenfolgen behaupten'], ['el argumento de autoridad', 'sich nur auf Prestige berufen']]),
  ]),

  topic('c2-subjuntivo-reduplicativo', [
    ch('„___ lo que ___, no voy a cambiar de idea.“', ['Piensas / piensas', 'Pienses / pienses', 'Pensarás / pensarás', 'Pensaras / pienses'], 1, 'Reduplikative Struktur: zweimal dasselbe Verb, beide im Subjuntivo Präsens.'),
    ch('„Llamara a quien ___, nadie le daba una respuesta.“', ['llame', 'llamaba', 'llamó', 'llamara'], 3, 'In der Vergangenheit: beide Verben im Subjuntivo Imperfekt.'),
    ch('„El hecho de que el ministro ___ dimitido no resuelve nada.“', ['haya', 'ha', 'había', 'habrá'], 0, '„El hecho de que“ bewertet einen bekannten Sachverhalt → meist Subjuntivo.'),
    ch('Was bedeutet „Fuera como fuese, había que intentarlo“?', ['Da es draußen war, versuchte man es.', 'Weil es so war, versuchte man es nicht.', 'Wie auch immer es war, man musste es versuchen.', 'Wenn es draußen wäre, müsste man es versuchen.'], 2, '„Fuera como fuese“ = Vergangenheitsform von „sea como sea“ (-ra/-se dürfen gemischt werden).'),
    gp('Lo ___ (mirar, tú) por donde lo ___, es un mal negocio.', [['mires'], ['mires']], '„Lo mires por donde lo mires“ = wie man es auch dreht und wendet.'),
    gp('Esté donde ___, te enviaré una postal.', [['esté']], 'Verb + donde + gleiches Verb im Subjuntivo = wo auch immer.'),
    gp('___ (venir) quien ___, la puerta estará abierta.', [['Venga'], ['venga']], '„Venga quien venga“ = egal, wer kommt.'),
    gp('Que el proyecto ___ (fracasar) el año pasado no significa que vaya a fracasar ahora.', [['fracasara', 'fracasase', 'haya fracasado']], 'Vorangestellter que-Satz als Thema → Subjuntivo; Vergangenheit: Imperfekt oder Perfekt des Subjuntivo.'),
    tr('Wo auch immer du wohnst, vergiss deine Wurzeln nicht.', alt('Vivas donde vivas, {no olvides tus raíces/no te olvides de tus raíces}'), 'Reduplikation mit „donde“.'),
    tr('Ob sie gewinnen oder verlieren, wir werden ihnen applaudieren.', alt('Ganen o pierdan, {los/les} {aplaudiremos/vamos a aplaudir}', 'Ganen o pierdan, vamos a {aplaudirlos/aplaudirles}'), 'Zwei gegensätzliche Verben im Subjuntivo: „ganen o pierdan“.'),
    od('Was auch immer sie dir erzählen, glaub es nicht.', ['Te', 'cuenten', 'lo', 'que', 'te', 'cuenten', 'no', 'te', 'lo', 'creas'], 'Auch Pronomen werden in der Reduplikation wiederholt.'),
    mt('Verbinde.', [['sea quien sea', 'wer auch immer es ist'], ['haga lo que haga', 'was auch immer er tut'], ['llueva o no', 'ob es regnet oder nicht'], ['vengan cuando vengan', 'wann auch immer sie kommen']]),
  ]),

  topic('c2-preposiciones-regimen', [
    ch('„Desde que se jubiló, le ha dado ___ coleccionar sellos.“', ['con', 'por', 'a', 'en'], 1, '„Darle a alguien por + Infinitiv“ = auf die Idee kommen, plötzlich etwas zu tun.'),
    ch('„Aún queda mucho ___ hacer antes de la inauguración.“', ['para', 'de', 'por', 'a'], 2, '„Quedar por + Infinitiv“ = noch zu erledigen sein.'),
    ch('Welcher Satz enthält einen Queísmo-Fehler?', ['Me di cuenta de que nadie escuchaba.', 'Insistió en que lo acompañáramos.', 'Confío en que todo salga bien.', 'Estoy convencida que es un error.'], 3, 'Richtig: estar convencido/a de que (Test: estoy convencida de eso).'),
    ch('„¿Qué piensas ___ la nueva directora?“ (Meinung)', ['de', 'en', 'con', 'a'], 0, '„Pensar de“ = eine Meinung haben über; „pensar en“ = an jemanden denken.'),
    gp('La ONG aboga ___ una reforma profunda del sistema de asilo.', [['por']], '„Abogar por“ = sich einsetzen für.'),
    gp('El éxito del plan consiste ___ que todos colaboren.', [['en']], '„Consistir en“ – die Präposition bleibt auch vor que-Sätzen.'),
    gp('Si no la vas a usar, ¿me puedo quedar ___ tu bici?', [['con']], '„Quedarse con algo“ = etwas behalten.'),
    gp('Me acuerdo ___ que de niños soñábamos ___ ser astronautas.', [['de'], ['con']], '„Acordarse de (que)“ und „soñar con“ – feste Präpositionen.'),
    tr('Am Ende haben wir uns für die günstigste Option entschieden.', alt('{Al final/Finalmente} {optamos/nos decidimos/hemos optado/nos hemos decidido} por la opción más {barata/económica}', 'Acabamos {optando/decidiéndonos} por la opción más {barata/económica}', 'Acabamos por {optar/decidirnos} por la opción más {barata/económica}'), '„Optar por“ / „decidirse por“ + Nomen.'),
    tr('Dem Bericht fehlt es an Belegen.', alt('{El/Este} informe carece de {pruebas/evidencias/datos/fundamento}'), '„Carecer de“ = ermangeln (gehoben).'),
    od('Halte dich an das, was im Vertrag steht.', ['Atente', 'a', 'lo', 'que', 'dice', 'el', 'contrato'], '„Atenerse a“ = sich halten an; Imperativ tú: atente.'),
    mt('Verb + Präposition → Bedeutung', [['tardar en', 'lange brauchen, um'], ['incurrir en', '(einen Fehler) begehen'], ['hacer de', 'fungieren als'], ['dar de sí', 'sich weiten, hergeben']]),
  ]),

  topic('c2-variedades', [
    ch('Voseo-Form von „ser“ (Präsens):', ['vos eres', 'vos sos', 'vos seis', 'vos sés'], 1, 'Unregelmäßig: vos sos (statt tú eres).'),
    ch('Rioplatenser Imperativ von „decir“ (vos):', ['di', 'decid', 'decí', 'dicí'], 2, 'Voseo-Imperativ = Infinitiv ohne -r, betont: decí, vení, tené.'),
    ch('Wer „casa“ mit [s] und „caza“ mit [θ] ausspricht, praktiziert …', ['seseo', 'ceceo', 'yeísmo', 'distinción'], 3, 'Distinción: typisch für Nord- und Zentralspanien.'),
    ch('Chilenisches Voseo (informell): „¿Cómo estái?“ entspricht …', ['¿Cómo estás?', '¿Cómo estáis?', '¿Cómo está usted?', '¿Cómo están?'], 0, 'Im chilenischen Voseo steht oft „tú“ als Pronomen mit Formen wie estái, sabís, querís.'),
    gp('¿Vos ___ (querer) venir al asado el sábado?', [['querés']], 'Voseo Präsens: Betonung auf der Endung, kein Diphthong (querés statt quieres).'),
    gp('___ (tener, Imperativ vos) cuidado con el colectivo, ¡viene rápido!', [['Tené']], 'Voseo-Imperativ: tené (tú: ten).'),
    gp('In Spanien: Vosotros ___ (ir) mañana. In Lateinamerika: Ustedes ___ (ir) mañana.', [['vais'], ['van']], 'In Lateinamerika (und Teilen Andalusiens/der Kanaren) ersetzt „ustedes“ das „vosotros“.'),
    gp('¿Vos ___ (poder) ayudarme un segundo?', [['podés']], 'Voseo Präsens von poder: podés (tú: puedes).'),
    tr('Übersetze mit Voseo: Du weißt, wo ich wohne – komm, wann du willst.', alt('Sabés dónde vivo, {vení/venite} cuando quieras'), 'Voseo: sabés, vení/venite; im Subjuntivo meist die tú-Form (quieras).'),
    tr('Mi vieja me prestó el auto. (Río de la Plata)', alt('Meine {Mutter/Mama} hat mir {das/ihr} Auto geliehen', 'Meine {Mutter/Mama} lieh mir {das/ihr} Auto'), '„Mi vieja / mi viejo“ = liebevoll für Mutter/Vater.', 'es-de'),
    od('Erzähl mir, was dir passiert ist. (vos)', ['Contame', 'qué', 'te', 'pasó'], 'Voseo-Imperativ: contá → mit Pronomen contame (ohne Akzent).'),
    mt('Region → typisches Merkmal', [['Río de la Plata', '„calle“ wie [ˈkaʃe]'], ['Zentralspanien', 's und z werden unterschieden'], ['Karibik', 'Aspiration von -s'], ['Mexiko', '„¿Mande?“ für „Wie bitte?“']]),
  ]),

  // ===================== Lektionen =====================
  topic('c2-u1-idiomatica', [
    ch('„Le salió el tiro por la culata.“ bedeutet …', ['Er hat ins Schwarze getroffen.', 'Er hat Glück gehabt.', 'Der Schuss ging nach hinten los.', 'Er hat aufgegeben.'], 2, 'Das Vorhaben hat dem Urheber selbst geschadet.'),
    ch('Wo sagt man „guagua“ für „Bus“?', ['auf den Kanaren und in der Karibik', 'in Argentinien', 'in Madrid', 'in Mexiko-Stadt'], 0, 'Kanaren, Kuba, Puerto Rico, Dominikanische Republik. Achtung: In Chile ist „guagua“ ein Baby.'),
    ch('„En la boda se pusieron las botas.“ bedeutet …', ['Sie machten sich auf den Weg.', 'Sie haben sich den Bauch vollgeschlagen.', 'Sie haben sich schick gemacht.', 'Sie gaben nach.'], 1, '„Ponerse las botas“ = viel essen oder groß profitieren.'),
    ch('„Tú tranquilo, que yo estoy al loro.“ (Spanien, ugs.) bedeutet …', ['Ich rede zu viel.', 'Ich bin verrückt.', 'Ich bin pleite.', 'Ich passe auf / bin auf dem Laufenden.'], 3, '„Estar al loro“ = aufmerksam sein.'),
    gp('Le pedí el dinero que me debía, pero me sigue dando ___.', [['largas']], '„Dar largas“ = jemanden hinhalten.'),
    gp('Lo que diga la gente me trae sin ___.', [['cuidado']], '„Traer sin cuidado“ = völlig egal sein.'),
    gp('Aprobó el examen a ___ y ___.', [['trancas'], ['barrancas']], '„A trancas y barrancas“ = mit Ach und Krach.'),
    gp('¿Y vos qué ___ (pensar) de todo esto?', [['pensás']], 'Voseo: pensás (tú: piensas) – kein Diphthong.'),
    tr('Er hat mich im Stich gelassen.', alt('Me {dejó/ha dejado} {tirado/tirada/colgado/colgada/en la estacada}'), '„Dejar tirado / en la estacada“ = im Stich lassen.'),
    tr('Wir müssen den Stier bei den Hörnern packen.', alt('{Hay que/Tenemos que} {coger/agarrar/tomar} el toro por los cuernos'), 'Gleiches Bild wie im Deutschen; in Lateinamerika eher „agarrar“ statt „coger“.'),
    od('Red nicht um den heißen Brei herum.', ['No', 'te', 'andes', 'con', 'rodeos'], '„Andarse con rodeos“ = herumdrucksen.'),
    mt('Spanien → Lateinamerika', [['el zumo', 'el jugo'], ['el melocotón', 'el durazno'], ['las gafas', 'los anteojos'], ['el ordenador', 'la computadora']]),
  ]),

  topic('c2-k1-literatura', [
    ch('Ein Gedicht aus 14 Versen (zwei Quartette, zwei Terzette) ist ein …', ['romance', 'soneto', 'haiku', 'décima'], 1, 'Das Sonett stammt aus Italien und prägte die spanische Lyrik des Siglo de Oro.'),
    ch('Welche Gattung erzählt von einem Antihelden, der sich mit List durchschlägt (z. B. „Lazarillo de Tormes“)?', ['la novela picaresca', 'la novela de caballerías', 'la novela pastoril', 'la novela epistolar'], 0, 'Schelmenroman: Ich-Erzähler, episodisch, sozialkritisch.'),
    ch('„Realismo mágico“ bezeichnet Erzählungen, in denen …', ['nur historische Fakten erzählt werden.', 'Zauberer die Hauptrolle spielen.', 'Übernatürliches selbstverständlich im Alltag vorkommt.', 'der Erzähler sich direkt an den Leser wendet.'], 2, 'Das Wunderbare wird ohne Erstaunen erzählt – prägend für die lateinamerikanische Literatur des 20. Jh.'),
    ch('In einer Rezension heißt es: „La trama resulta poco verosímil.“ Gemeint ist:', ['Die Handlung ist sehr spannend.', 'Die Figuren sind schlecht gezeichnet.', 'Der Stil ist zu schlicht.', 'Die Handlung ist wenig glaubwürdig.'], 3, 'verosímil = glaubwürdig, wahrscheinlich.'),
    gp('El ___ de la novela es abierto: cada lector decide qué ocurre.', [['desenlace', 'final']], 'el desenlace = der Ausgang, die Auflösung.'),
    gp('La autora ___ (lograr) que el lector se identifique con un personaje que, en principio, ___ (resultar) antipático.', [['logra', 'consigue'], ['resulta', 'resultaría']], 'Rezensionen stehen meist im Präsens; „lograr que“ + Subjuntivo (se identifique).'),
    gp('Una ___ es una frase breve, ingeniosa y metafórica, al estilo de Ramón Gómez de la Serna.', [['greguería']], 'Greguería = Humor + Metapher, von Gómez de la Serna geprägt.'),
    gp('Cervantes ___ (morir) en Madrid en 1616, pocos meses después de publicar la segunda parte del Quijote. (presente histórico)', [['muere']], 'Presente histórico: typisch für Biografien und Literaturgeschichte.'),
    tr('Der Roman spielt im Madrid der Nachkriegszeit.', alt('La novela {transcurre/se desarrolla/está ambientada/se ambienta/tiene lugar} en el Madrid de (la) {posguerra/postguerra}'), '„Transcurrir / estar ambientada en“ = spielen in.'),
    tr('Der Erzähler ist unzuverlässig: Er verschweigt dem Leser das Wichtigste.', alt('El narrador {no es fiable/es poco fiable/no es de fiar}: {le oculta/oculta/le esconde/esconde/le calla} al lector lo más importante', 'El narrador {no es fiable/es poco fiable/no es de fiar}: {le oculta/oculta} lo más importante al lector'), 'el narrador no fiable = unzuverlässiger Erzähler.'),
    od('Die Geschichte wird aus der Sicht eines Kindes erzählt.', ['La', 'historia', 'está', 'narrada', 'desde', 'la', 'perspectiva', 'de', 'un', 'niño'], 'Passiv mit estar + Partizip beschreibt die Erzählperspektive.'),
    mt('Fachbegriff → Bedeutung', [['el personaje plano', 'eindimensionale Figur'], ['la rima asonante', 'Reim nur der Vokale'], ['el seudónimo', 'der Deckname'], ['la intertextualidad', 'Bezug auf andere Texte']]),
  ]),

  topic('c2-k2-debate', [
    ch('„Huelga decir que …“ bedeutet …', ['Es ist verboten zu sagen, dass …', 'Man streikt, weil …', 'Es versteht sich von selbst, dass …', 'Es ist schwer zu sagen, ob …'], 2, '„Huelga“ von „holgar“ = überflüssig sein – nicht „la huelga“ (Streik).'),
    ch('„Me gustaría ___ lo que acaba de decir: no todos los jóvenes piensan así.“', ['matizar', 'zanjar', 'esgrimir', 'acatar'], 0, 'matizar = präzisieren, differenzieren.'),
    ch('„En aras de la transparencia, publicaremos todos los datos.“ – „en aras de“ heißt …', ['trotz', 'im Interesse von', 'wegen eines Fehlers', 'anstelle von'], 1, 'Gehoben: „en aras de“ = zugunsten, um … willen.'),
    ch('Der Moderator unterbricht. Welche Formulierung ist höflich und bestimmt?', ['¡Cállese ya!', 'Usted no tiene ni idea.', 'Bueno, lo que sea.', 'Si me permite, le interrumpo un segundo para dar paso a la réplica.'], 3, 'Abschwächung (si me permite) + klare Handlung (le interrumpo).'),
    gp('Es innegable que el debate ___ (ser) necesario.', [['es']], 'Ausdrücke der Gewissheit (es innegable, es evidente que) → Indikativ.'),
    gp('No creo que su postura ___ (sostenerse) a la luz de los datos.', [['se sostenga']], '„No creo que“ + Subjuntivo.'),
    gp('___ lo cual, paso a mi segundo argumento.', [['Dicho']], '„Dicho lo cual / dicho esto“ = nachdem dies gesagt ist – leitet den nächsten Schritt ein.'),
    gp('Su análisis está ___ (voreingenommen): solo cita estudios que le ___ (dar) la razón.', [['sesgado'], ['dan', 'den']], 'sesgado = einseitig; Indikativ (dan) für konkrete Studien, Subjuntivo (den) betont „nur solche, die zufällig zustimmen“.'),
    tr('Wir sollten das Thema ein für alle Mal abschließen.', alt('{Deberíamos/Tendríamos que/Habría que} zanjar {el tema/el asunto/la cuestión} de una vez {por todas/para siempre}'), '„Zanjar“ = endgültig erledigen.'),
    tr('Ich teile Ihre Meinung nur teilweise.', alt('{Solo comparto su opinión en parte/Comparto su opinión solo en parte/Solo en parte comparto su opinión/Comparto solo en parte su opinión/Comparto su opinión parcialmente/Solo comparto parcialmente su opinión}', '{Solo estoy de acuerdo con usted en parte/Estoy de acuerdo con usted solo en parte/Coincido con usted solo en parte}'), 'Teilweise Zustimmung als Einstieg in eine Gegenposition.'),
    od('Erlauben Sie mir, das zu präzisieren.', ['Permítame', 'que', 'lo', 'matice'], '„Permitir que“ + Subjuntivo.'),
    mt('Verbinde.', [['a tenor de', 'gemäß, angesichts'], ['so pretexto de', 'unter dem Vorwand'], ['a fin de cuentas', 'letzten Endes'], ['dicho sea de paso', 'nebenbei bemerkt']]),
  ]),

  topic('c2-k3-humor', [
    ch('„¡Qué morro tiene! Siempre se cuela en la fila.“ – „tener morro“ heißt …', ['hungrig sein', 'dreist sein', 'schlecht gelaunt sein', 'Glück haben'], 1, '„Tener (mucho) morro“ = unverschämt sein (Spanien, ugs.).'),
    ch('„Estoy hecho polvo.“ bedeutet …', ['Ich bin völlig erledigt.', 'Ich bin schmutzig.', 'Ich bin ausgetrocknet.', 'Ich bin wütend.'], 0, '„Estar hecho polvo“ = fix und fertig sein.'),
    ch('„¡Anda ya!“ drückt aus …', ['Zustimmung', 'Müdigkeit', 'Ungläubigkeit', 'Dank'], 2, '„¡Anda ya!“ = Ach was! / Das glaubst du doch selbst nicht!'),
    ch('„Este chico está como una cabra.“ bedeutet …', ['Er ist sehr stur.', 'Er klettert gern.', 'Er isst viel.', 'Er ist total verrückt.'], 3, '„Estar como una cabra“ = nicht ganz dicht sein (liebevoll-spöttisch).'),
    gp('Ay, ay, ay… ¡la has ___ parda!', [['liado']], '„Liarla (parda)“ = etwas gewaltig vermasseln.'),
    gp('Mi sobrino no para de darme la ___ con el videojuego nuevo.', [['lata', 'tabarra', 'murga']], '„Dar la lata / la tabarra“ = auf die Nerven gehen.'),
    gp('El monólogo fue tan bueno que me ___ de risa. (Indefinido, yo)', [['partí', 'tronché', 'mondé']], '„Partirse / troncharse / mondarse de risa“ = sich kaputtlachen.'),
    gp('El concierto estuvo a ___ de gente y lo pasamos ___.', [['tope'], ['bomba', 'genial', 'de miedo', 'pipa']], '„A tope“ = rappelvoll; „pasarlo bomba / de miedo“ = sich prächtig amüsieren.'),
    tr('Das ist ja nicht zu fassen! (ugs., Überraschung)', alt('¡{Qué fuerte/No me lo puedo creer/No puede ser/Alucino/Flipo/Es increíble}!'), '„¡Qué fuerte!“ ist in Spanien der typische Ausruf des Staunens.'),
    tr('Sie hat sich lächerlich gemacht.', alt('{Hizo/Ha hecho} el ridículo', '{Quedó/Ha quedado} en ridículo'), '„Hacer el ridículo“ = sich blamieren.'),
    od('Du bist ja ganz schön unverschämt!', ['Qué', 'cara', 'más', 'dura', 'tienes'], '„Tener la cara dura“ = frech sein; „qué + Nomen + más + Adjektiv“ verstärkt.'),
    mt('Umgangssprache → Bedeutung', [['flipar', 'staunen, ausflippen'], ['mola', 'ist cool'], ['chungo', 'übel, schwierig'], ['majo', 'nett, sympathisch']]),
  ]),

  topic('c2-k4-hispanidad', [
    ch('In welchem afrikanischen Land ist Spanisch Amtssprache?', ['Senegal', 'Angola', 'Äquatorialguinea', 'Kamerun'], 2, 'Äquatorialguinea war bis 1968 spanische Kolonie.'),
    ch('Aus welcher Sprache stammen „chocolate“, „tomate“ und „aguacate“?', ['Quechua', 'Náhuatl', 'Guaraní', 'Taíno'], 1, 'Náhuatl, die Sprache der Azteken; aus dem Quechua kommen z. B. „papa“ und „cancha“.'),
    ch('Welche indigene Sprache ist in Paraguay neben dem Spanischen Amtssprache und weit verbreitet?', ['Guaraní', 'Aimara', 'Maya', 'Mapudungun'], 0, 'Paraguay ist weitgehend zweisprachig (Spanisch–Guaraní).'),
    ch('Was bedeutet „chévere“ (Karibik, Venezuela, Kolumbien)?', ['langweilig', 'toll, super', 'teuer', 'müde'], 1, '„¡Qué chévere!“ = Wie cool!'),
    gp('En Argentina y Uruguay se toma ___, una infusión que se comparte en una calabaza con bombilla.', [['mate']], 'Der Mate ist ein soziales Ritual am Río de la Plata.'),
    gp('México: ¿Me prestas tu ___? Quiero apuntar algo. (Kugelschreiber)', [['pluma']], 'Kugelschreiber: pluma (MX), bolígrafo/boli (ES), birome (AR), lapicero (PE u. a.).'),
    gp('In Spanien fährt man „autobús“, in Mexiko ___ und in Argentinien ___.', [['camión'], ['colectivo', 'bondi']], 'Bus: camión (MX), colectivo/bondi (AR), guagua (Kanaren, Karibik).'),
    gp('Spanglish (USA): „Te ___ para atrás.“ (Lehnübersetzung von „I’ll call you back“)', [['llamo']], 'Typischer Calco: Standard wäre „Te devuelvo la llamada“.'),
    tr('Spanisch ist in mehr als zwanzig Ländern Amtssprache.', alt('{El español/El castellano} es {(la) lengua oficial/(el) idioma oficial} en más de {veinte/20} países'), '„Español“ und „castellano“ sind beide korrekt.'),
    tr('Allá en el pueblo todos platican con todos. (México)', alt('Dort im Dorf {plaudert jeder mit jedem/redet jeder mit jedem/plaudern alle mit allen/reden alle mit allen/unterhalten sich alle mit allen}', 'Im Dorf dort {plaudert jeder mit jedem/redet jeder mit jedem}'), '„Platicar“ = plaudern (Mexiko, Mittelamerika).', 'es-de'),
    od('In meinem Land sagt man das anders.', ['En', 'mi', 'país', 'se', 'dice', 'de', 'otra', 'forma'], 'Unpersönliches „se“.'),
    mt('Land → umgangssprachliche Anrede („Kumpel“)', [['Argentinien', 'che'], ['Mexiko', 'cuate'], ['Kolumbien', 'parce'], ['Spanien', 'tío / tía']]),
  ]),
]);
