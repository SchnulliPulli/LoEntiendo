/**
 * Inhalte der Verben-Mindmap: je Zeit/Modus Gebrauch, Signalwörter, Bildung und – im Fokus – die unregelmäßigen Formen.
 * Konjugationstabellen werden live aus TENSES erzeugt (Beispielverben in `verbs`).
 */
export interface IrrGroup { title: string; items: string; tip?: string }
export interface TenseInfo {
  id: string; // = TENSES.id
  de: string; // deutsche Entsprechung
  use: string[];
  signal?: string;
  form: string;
  irr: IrrGroup[];
  verbs: string[]; // Beispielverben für die Tabelle (regelmäßig zuerst, dann die wichtigsten unregelmäßigen)
  ex: [string, string];
  grammar?: string; // Grammatikthema
}

export const TENSE_INFO: Record<string, TenseInfo> = {
  pres: {
    id: 'pres', de: 'Präsens',
    use: ['Gegenwart und Gewohnheiten', 'allgemeine Wahrheiten', 'nahe Zukunft mit Zeitangabe (Mañana voy a Sevilla.)'],
    signal: 'siempre, normalmente, todos los días, ahora, hoy',
    form: 'Stamm + -o, -as/-es, -a/-e, -amos/-emos/-imos, -áis/-éis/-ís, -an/-en',
    irr: [
      { title: 'Stiefelverben (nicht bei nosotros/vosotros)', items: 'e→ie: querer, pensar, empezar, cerrar, preferir · o→ue: poder, volver, dormir, encontrar, costar · e→i: pedir, repetir, seguir, vestirse · u→ue: jugar', tip: 'Male die betroffenen Formen in der Tabelle ein – sie bilden einen Stiefel.' },
      { title: 'yo auf -go', items: 'tener → tengo, venir → vengo, hacer → hago, poner → pongo, salir → salgo, decir → digo, traer → traigo, oír → oigo, caer → caigo' },
      { title: 'yo auf -zco', items: 'conocer → conozco, conducir → conduzco, ofrecer → ofrezco, traducir → traduzco, parecer → parezco' },
      { title: 'Nur yo unregelmäßig', items: 'saber → sé, ver → veo, dar → doy, estar → estoy, caber → quepo' },
      { title: 'Ganz unregelmäßig', items: 'ser: soy, eres, es, somos, sois, son · ir: voy, vas, va, vamos, vais, van · haber: he, has, ha (hay), hemos, habéis, han' },
      { title: 'Rechtschreibung (-uir)', items: 'construir → construyo, construyes … (aber construimos), destruir, incluir' },
    ],
    verbs: ['hablar', 'comer', 'vivir', 'querer', 'poder', 'pedir', 'tener', 'hacer', 'conocer', 'ser', 'ir', 'estar'],
    ex: ['Normalmente me levanto a las siete.', 'Normalerweise stehe ich um sieben auf.'],
    grammar: 'a1-presente-irregular',
  },
  perf: {
    id: 'perf', de: 'Perfekt',
    use: ['Vergangenes in einem noch laufenden Zeitraum (hoy, esta semana)', 'Erfahrungen (¿Has estado alguna vez …?)', 'Ergebnis mit Bezug zur Gegenwart'],
    signal: 'hoy, esta mañana, esta semana, este año, ya, todavía no, alguna vez, nunca',
    form: 'he, has, ha, hemos, habéis, han + Partizip (-ado / -ido)',
    irr: [
      { title: 'Unregelmäßige Partizipien (auswendig lernen!)', items: 'hacer → hecho, decir → dicho, ver → visto, poner → puesto, escribir → escrito, volver → vuelto, abrir → abierto, romper → roto, morir → muerto, cubrir → cubierto, resolver → resuelto, freír → frito', tip: 'Zusammensetzungen erben die Form: deshacer → deshecho, devolver → devuelto, descubrir → descubierto.' },
      { title: 'Partizip mit Tilde', items: 'leer → leído, traer → traído, oír → oído, caer → caído (Vokal + -ido)' },
    ],
    verbs: ['hablar', 'comer', 'vivir', 'hacer', 'decir', 'ver', 'poner', 'volver', 'romper'],
    ex: ['Esta semana he trabajado mucho.', 'Diese Woche habe ich viel gearbeitet.'],
    grammar: 'a1-preterito-perfecto',
  },
  indef: {
    id: 'indef', de: 'Präteritum (abgeschlossen)',
    use: ['abgeschlossene Handlungen zu einem bestimmten Zeitpunkt', 'Handlungsketten in Erzählungen', 'Biografien'],
    signal: 'ayer, anoche, el lunes pasado, en 2015, hace dos años, una vez, de repente',
    form: '-ar: -é, -aste, -ó, -amos, -asteis, -aron · -er/-ir: -í, -iste, -ió, -imos, -isteis, -ieron',
    irr: [
      { title: 'Starke Stämme – Endungen ohne Tilde: -e, -iste, -o, -imos, -isteis, -ieron', items: 'tener → tuv-, estar → estuv-, andar → anduv-, poder → pud-, poner → pus-, saber → sup-, caber → cup-, haber → hub-, hacer → hic- (hizo), querer → quis-, venir → vin-', tip: 'Merksatz: Starke Stämme brauchen keine Tilde – tuve, hizo, vino.' },
      { title: 'j-Stämme (3. Pl. -eron statt -ieron)', items: 'decir → dije … dijeron, traer → traje … trajeron, conducir → conduje … condujeron, traducir → traduje' },
      { title: 'ser und ir sind identisch', items: 'fui, fuiste, fue, fuimos, fuisteis, fueron – der Kontext entscheidet.' },
      { title: 'dar und ver', items: 'di, diste, dio, dimos, disteis, dieron · vi, viste, vio … (ohne Tilde, einsilbig)' },
      { title: 'Stammwechsel nur in der 3. Person (-ir-Verben)', items: 'e→i: pedir → pidió, pidieron · repetir, seguir, sentir, preferir · o→u: dormir → durmió, durmieron · morir → murió' },
      { title: 'i → y zwischen Vokalen', items: 'leer → leyó, leyeron · oír → oyó · creer → creyó · construir → construyó' },
      { title: 'Rechtschreibung bei yo', items: 'llegar → llegué, buscar → busqué, empezar → empecé, jugar → jugué' },
    ],
    verbs: ['hablar', 'comer', 'vivir', 'tener', 'estar', 'hacer', 'decir', 'ser', 'ir', 'pedir', 'dormir', 'leer'],
    ex: ['Ayer fuimos a la playa y comimos paella.', 'Gestern gingen wir an den Strand und aßen Paella.'],
    grammar: 'a2-indefinido-irregular',
  },
  impf: {
    id: 'impf', de: 'Präteritum (Beschreibung, Gewohnheit)',
    use: ['Gewohnheiten in der Vergangenheit', 'Beschreibungen von Personen, Orten, Umständen', 'Hintergrund und laufende Handlungen', 'Uhrzeit und Alter in der Vergangenheit'],
    signal: 'antes, de niño, siempre, todos los veranos, cuando era pequeño, mientras',
    form: '-ar: -aba, -abas, -aba, -ábamos, -abais, -aban · -er/-ir: -ía, -ías, -ía, -íamos, -íais, -ían',
    irr: [
      { title: 'Nur drei unregelmäßige Verben!', items: 'ser: era, eras, era, éramos, erais, eran · ir: iba, ibas, iba, íbamos, ibais, iban · ver: veía, veías, veía …', tip: 'Das ist die einfachste Zeit – alle anderen Verben sind regelmäßig, auch tener (tenía) und hacer (hacía).' },
    ],
    verbs: ['hablar', 'comer', 'vivir', 'ser', 'ir', 'ver', 'tener'],
    ex: ['De pequeña vivía en un pueblo y jugaba en la calle.', 'Als Kind wohnte ich in einem Dorf und spielte auf der Straße.'],
    grammar: 'a2-imperfecto',
  },
  plus: {
    id: 'plus', de: 'Plusquamperfekt',
    use: ['Vorvergangenheit: was vor einem anderen Ereignis schon passiert war'],
    signal: 'ya, todavía no, antes de, nunca antes',
    form: 'había, habías, había, habíamos, habíais, habían + Partizip',
    irr: [{ title: 'Nur die Partizipien sind unregelmäßig', items: 'hecho, dicho, visto, puesto, escrito, vuelto, abierto, roto, muerto, cubierto, resuelto' }],
    verbs: ['hablar', 'comer', 'hacer', 'decir', 'ver'],
    ex: ['Cuando llegué, la película ya había empezado.', 'Als ich ankam, hatte der Film schon angefangen.'],
    grammar: 'b1-pluscuamperfecto',
  },
  fut: {
    id: 'fut', de: 'Futur I',
    use: ['Vorhersagen und Versprechen', 'Vermutungen über die Gegenwart (Serán las diez.)', 'formelle Zukunft'],
    signal: 'mañana, el año que viene, dentro de dos años, algún día, seguramente',
    form: 'Infinitiv + -é, -ás, -á, -emos, -éis, -án (gleich für -ar/-er/-ir)',
    irr: [
      { title: 'Stamm verliert den Vokal', items: 'poder → podr-, saber → sabr-, haber → habr-, querer → querr-, caber → cabr-' },
      { title: 'Vokal wird zu -d-', items: 'tener → tendr-, poner → pondr-, salir → saldr-, venir → vendr-, valer → valdr-' },
      { title: 'Ganz eigene Stämme', items: 'hacer → har-, decir → dir-', tip: 'Diese 12 Stämme gelten genauso im Condicional: tendría, haría, diría …' },
    ],
    verbs: ['hablar', 'comer', 'vivir', 'tener', 'poder', 'hacer', 'decir', 'salir', 'saber', 'querer'],
    ex: ['El año que viene viajaré a México.', 'Nächstes Jahr werde ich nach Mexiko reisen.'],
    grammar: 'b1-futuro-simple',
  },
  futperf: {
    id: 'futperf', de: 'Futur II',
    use: ['abgeschlossen bis zu einem Zeitpunkt in der Zukunft', 'Vermutung über eben Geschehenes (Habrá perdido el tren.)'],
    signal: 'para entonces, para mayo, dentro de un año, ya',
    form: 'habré, habrás, habrá, habremos, habréis, habrán + Partizip',
    irr: [{ title: 'Unregelmäßig: haber (habr-) und die Partizipien', items: 'habré hecho, habrás dicho, habrá vuelto …' }],
    verbs: ['hablar', 'hacer', 'volver'],
    ex: ['Para junio habré terminado la tesis.', 'Bis Juni werde ich die Abschlussarbeit beendet haben.'],
    grammar: 'b2-futuro-perfecto',
  },
  cond: {
    id: 'cond', de: 'Konditional I („würde“)',
    use: ['Höflichkeit (¿Podrías …?)', 'Ratschläge (Yo que tú, iría.)', 'Hypothesen (Si tuviera tiempo, viajaría.)', 'Vermutung über die Vergangenheit (Serían las diez.)'],
    signal: 'yo que tú, en tu lugar, me gustaría, si + Subj. imperfecto',
    form: 'Infinitiv + -ía, -ías, -ía, -íamos, -íais, -ían',
    irr: [{ title: 'Dieselben 12 Stämme wie im Futur', items: 'tendría, pondría, saldría, vendría, valdría, podría, sabría, habría, querría, cabría, haría, diría' }],
    verbs: ['hablar', 'comer', 'tener', 'poder', 'hacer', 'decir'],
    ex: ['Yo que tú, hablaría con ella.', 'An deiner Stelle würde ich mit ihr sprechen.'],
    grammar: 'b1-condicional',
  },
  condperf: {
    id: 'condperf', de: 'Konditional II („hätte … getan“)',
    use: ['irreale Folge in der Vergangenheit', 'Vermutung über Vorvergangenes'],
    signal: 'si + Subj. pluscuamperfecto',
    form: 'habría, habrías, habría, habríamos, habríais, habrían + Partizip',
    irr: [{ title: 'Unregelmäßig: nur die Partizipien', items: 'habría hecho, habría dicho, habría visto …' }],
    verbs: ['hablar', 'hacer', 'ver'],
    ex: ['Si me lo hubieras dicho, te habría ayudado.', 'Wenn du es mir gesagt hättest, hätte ich dir geholfen.'],
    grammar: 'b2-condicionales',
  },
  ant: {
    id: 'ant', de: 'Vorvergangenheit (literarisch)',
    use: ['nur in gehobener Schriftsprache: unmittelbar Vorzeitiges nach apenas, en cuanto, una vez que'],
    signal: 'apenas, en cuanto, tan pronto como',
    form: 'hube, hubiste, hubo, hubimos, hubisteis, hubieron + Partizip',
    irr: [{ title: 'Selten – erkennen reicht', items: 'Apenas hubo terminado, se marchó. Heute meist: Apenas terminó, se marchó.' }],
    verbs: ['hablar', 'hacer'],
    ex: ['Apenas hubo salido el sol, partieron.', 'Kaum war die Sonne aufgegangen, brachen sie auf.'],
    grammar: 'c2-estilo-literario',
  },
  spres: {
    id: 'spres', de: 'Konjunktiv Präsens',
    use: ['Wunsch an andere (Quiero que vengas.)', 'Gefühle und Bewertungen (Me alegra que …, Es importante que …)', 'Zweifel (No creo que …)', 'nach para que, antes de que, cuando + Zukunft', 'verneinter Imperativ und usted-Imperativ'],
    signal: 'quiero que, ojalá, es posible que, no creo que, para que, cuando (Zukunft)',
    form: 'yo-Form Präsens ohne -o + Gegenvokal: -ar → -e, -es, -e … · -er/-ir → -a, -as, -a …',
    irr: [
      { title: 'Alles Unregelmäßige der yo-Form wird übernommen', items: 'tengo → tenga, hago → haga, digo → diga, pongo → ponga, salgo → salga, vengo → venga, conozco → conozca, veo → vea', tip: 'Darum zuerst die yo-Form im Präsens sicher können!' },
      { title: 'Sechs Sonderformen (DISHES)', items: 'dar → dé, ir → vaya, ser → sea, haber → haya, estar → esté, saber → sepa' },
      { title: 'Stiefelverben', items: 'e→ie / o→ue wie im Präsens: quiera, pueda (aber queramos, podamos) · -ir-Verben auch bei nosotros: pidamos, durmamos, sintamos' },
      { title: 'Rechtschreibung', items: 'llegar → llegue, buscar → busque, empezar → empiece, coger → coja' },
    ],
    verbs: ['hablar', 'comer', 'vivir', 'tener', 'hacer', 'ser', 'ir', 'saber', 'estar', 'dar', 'pedir', 'dormir'],
    ex: ['Ojalá haga buen tiempo mañana.', 'Hoffentlich ist morgen schönes Wetter.'],
    grammar: 'b1-subjuntivo-presente',
  },
  sperf: {
    id: 'sperf', de: 'Konjunktiv Perfekt',
    use: ['Abgeschlossenes, das bewertet oder bezweifelt wird (Me alegra que hayas venido.)', 'Zukunft vollendet nach cuando (Cuando hayas terminado, llámame.)'],
    form: 'haya, hayas, haya, hayamos, hayáis, hayan + Partizip',
    irr: [{ title: 'Unregelmäßig: haber (hay-) und die Partizipien', items: 'haya hecho, hayas dicho, hayan vuelto …' }],
    verbs: ['hablar', 'hacer', 'volver'],
    ex: ['No creo que lo hayan entendido.', 'Ich glaube nicht, dass sie es verstanden haben.'],
    grammar: 'b2-subjuntivo-perfecto',
  },
  simpf: {
    id: 'simpf', de: 'Konjunktiv Imperfekt',
    use: ['Auslöser in der Vergangenheit (Quería que vinieras.)', 'irreale Bedingungen (Si tuviera dinero …)', 'Höflichkeit (Quisiera …)', 'nach como si'],
    signal: 'si (irreal), como si, ojalá (unwahrscheinlich), quería que',
    form: '3. Pers. Pl. Indefinido ohne -ron + -ra, -ras, -ra, -´ramos, -rais, -ran (oder -se, -ses …)',
    irr: [
      { title: 'Alle Unregelmäßigkeiten kommen aus dem Indefinido!', items: 'tuvieron → tuviera, hicieron → hiciera, dijeron → dijera, fueron → fuera (ser & ir), pidieron → pidiera, durmieron → durmiera, leyeron → leyera', tip: 'Wer das Indefinido (3. Plural) kann, kann den Subjuntivo imperfecto.' },
      { title: 'nosotros mit Tilde', items: 'habláramos, tuviéramos, fuéramos' },
    ],
    verbs: ['hablar', 'comer', 'tener', 'hacer', 'decir', 'ser', 'pedir', 'dormir'],
    ex: ['Si tuviera más tiempo, aprendería a tocar la guitarra.', 'Wenn ich mehr Zeit hätte, würde ich Gitarre lernen.'],
    grammar: 'b2-subjuntivo-imperfecto',
  },
  splus: {
    id: 'splus', de: 'Konjunktiv Plusquamperfekt',
    use: ['irreale Vergangenheit (Si hubiera sabido …)', 'Bedauern (Ojalá hubiera estudiado más.)'],
    form: 'hubiera/hubiese, hubieras … + Partizip',
    irr: [{ title: 'Unregelmäßig: hubiera und die Partizipien', items: 'hubiera hecho, hubiera dicho, hubiera visto …' }],
    verbs: ['hablar', 'hacer', 'decir'],
    ex: ['Si hubiéramos salido antes, no habríamos perdido el tren.', 'Wären wir früher losgefahren, hätten wir den Zug nicht verpasst.'],
    grammar: 'b2-condicionales',
  },
  sfut: {
    id: 'sfut', de: 'Konjunktiv Futur (archaisch)',
    use: ['nur in Gesetzestexten und festen Wendungen: Sea lo que fuere, Adonde fueres, haz lo que vieres.'],
    form: 'wie Subj. imperfecto, aber -re, -res, -re, -´remos, -reis, -ren',
    irr: [{ title: 'Erkennen reicht', items: 'fuere, hubiere, tuviere, dijere' }],
    verbs: ['hablar', 'ser'],
    ex: ['Adonde fueres, haz lo que vieres.', 'Andere Länder, andere Sitten.'],
    grammar: 'c2-estilo-literario',
  },
  impa: {
    id: 'impa', de: 'Imperativ (bejaht)',
    use: ['Aufforderungen, Anleitungen, Rezepte, Ratschläge'],
    form: 'tú = 3. Pers. Sg. Präsens (habla) · vosotros = Infinitiv -r → -d (hablad) · usted/ustedes/nosotros = Subjuntivo (hable, hablen, hablemos)',
    irr: [
      { title: 'Acht Kurzformen für tú', items: 'decir → di, hacer → haz, ir → ve, poner → pon, salir → sal, ser → sé, tener → ten, venir → ven', tip: 'Merksatz: „Di, haz, ve, pon, sal, sé, ten, ven“ – rhythmisch aufsagen.' },
      { title: 'Pronomen werden angehängt – oft mit Tilde', items: 'dime, hazlo, dámelo, siéntate, levántense' },
      { title: 'Reflexiv bei nosotros/vosotros', items: 'vamos + nos → vámonos, sentad + os → sentaos (-d fällt weg)' },
    ],
    verbs: ['hablar', 'comer', 'decir', 'hacer', 'ir', 'poner', 'tener', 'ser', 'levantarse'],
    ex: ['Pon la mesa y siéntate.', 'Deck den Tisch und setz dich.'],
    grammar: 'b1-imperativo',
  },
  impn: {
    id: 'impn', de: 'Imperativ (verneint)',
    use: ['Verbote und negative Ratschläge'],
    form: 'no + Subjuntivo presente für alle Personen (no hables, no habléis …)',
    irr: [
      { title: 'Unregelmäßig wie der Subjuntivo', items: 'no digas, no hagas, no vayas, no pongas, no salgas, no seas, no tengas, no vengas' },
      { title: 'Pronomen stehen davor', items: 'no me lo digas, no te sientes, no se preocupen' },
    ],
    verbs: ['hablar', 'decir', 'hacer', 'ir', 'ser', 'levantarse'],
    ex: ['No te preocupes, no pasa nada.', 'Mach dir keine Sorgen, alles gut.'],
    grammar: 'b1-imperativo',
  },
  ger: {
    id: 'ger', de: 'Gerundium (-end)',
    use: ['laufende Handlung: estar + Gerundio', 'Dauer: llevar/seguir/ir + Gerundio', 'Art und Weise (Aprendo escuchando.)'],
    form: '-ar → -ando · -er/-ir → -iendo',
    irr: [
      { title: 'e→i und o→u bei -ir-Stammwechslern', items: 'pedir → pidiendo, decir → diciendo, venir → viniendo, sentir → sintiendo, dormir → durmiendo, morir → muriendo' },
      { title: 'i → y zwischen Vokalen', items: 'leer → leyendo, ir → yendo, oír → oyendo, traer → trayendo, creer → creyendo, construir → construyendo' },
      { title: 'poder', items: 'poder → pudiendo' },
    ],
    verbs: ['hablar', 'comer', 'vivir', 'pedir', 'decir', 'dormir', 'leer', 'ir'],
    ex: ['Estoy leyendo un libro muy interesante.', 'Ich lese gerade ein sehr spannendes Buch.'],
    grammar: 'a2-gerundio',
  },
  part: {
    id: 'part', de: 'Partizip II',
    use: ['zusammengesetzte Zeiten (he hablado)', 'Passiv (fue construido)', 'Adjektiv (la puerta abierta)'],
    form: '-ar → -ado · -er/-ir → -ido',
    irr: [
      { title: 'Die wichtigsten 12', items: 'abrir → abierto, cubrir → cubierto, decir → dicho, escribir → escrito, hacer → hecho, morir → muerto, poner → puesto, resolver → resuelto, romper → roto, ver → visto, volver → vuelto, freír → frito', tip: 'Als Adjektiv passt es sich an: la carta escrita, los libros abiertos – nach haber nie.' },
      { title: 'Mit Tilde', items: 'leído, traído, oído, caído, creído' },
    ],
    verbs: ['hablar', 'comer', 'abrir', 'decir', 'escribir', 'hacer', 'poner', 'ver', 'volver', 'romper', 'leer'],
    ex: ['La tienda está cerrada, pero la he visto abierta esta mañana.', 'Der Laden ist geschlossen, aber ich habe ihn heute Morgen offen gesehen.'],
    grammar: 'a1-preterito-perfecto',
  },
};

/** Zusätzliche Äste ohne eigene Konjugation: Periphrasen als „Zeit-Ersatz“ */
export const PERIPHRASES: { es: string; de: string; level: string; grammar: string; ex: [string, string] }[] = [
  { es: 'ir a + Inf.', de: 'werden (Plan)', level: 'A1', grammar: 'a2-futuro-perifrastico', ex: ['Mañana voy a visitar a mi abuela.', 'Morgen besuche ich meine Oma.'] },
  { es: 'estar + Gerundio', de: 'gerade tun', level: 'A2', grammar: 'a2-gerundio', ex: ['Estoy estudiando para el examen.', 'Ich lerne gerade für die Prüfung.'] },
  { es: 'acabar de + Inf.', de: 'gerade getan haben', level: 'B1', grammar: 'b1-perifrasis', ex: ['Acabo de llegar a casa.', 'Ich bin gerade nach Hause gekommen.'] },
  { es: 'volver a + Inf.', de: 'wieder tun', level: 'B1', grammar: 'b1-perifrasis', ex: ['Ayer volví a llamarla.', 'Gestern habe ich sie wieder angerufen.'] },
  { es: 'soler + Inf.', de: 'gewöhnlich tun', level: 'B1', grammar: 'b1-perifrasis', ex: ['Suelo desayunar a las ocho.', 'Ich frühstücke gewöhnlich um acht.'] },
  { es: 'llevar + Zeit + Ger.', de: 'seit … tun', level: 'B1', grammar: 'b1-perifrasis', ex: ['Llevo tres años aprendiendo español.', 'Ich lerne seit drei Jahren Spanisch.'] },
  { es: 'dejar de + Inf.', de: 'aufhören', level: 'B1', grammar: 'b1-perifrasis', ex: ['Dejé de fumar el año pasado.', 'Ich habe letztes Jahr aufgehört zu rauchen.'] },
  { es: 'echarse a + Inf.', de: 'plötzlich anfangen', level: 'C1', grammar: 'c1-perifrasis-avanzadas', ex: ['Al oír la noticia, se echó a llorar.', 'Als sie die Nachricht hörte, brach sie in Tränen aus.'] },
];
