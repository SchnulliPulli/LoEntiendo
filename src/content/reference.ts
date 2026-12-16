import type { CurriculumEntry, GrammarSection, Level } from '../types';

/** Kompakte Spickzettel für die Nachschlage-Grammatik (alle Niveaus). */
export interface Sheet extends GrammarSection { id: string; level: Level; area: CurriculumEntry['area']; keywords?: string }

export const SHEETS: Sheet[] = [
  {
    id: 'ref-acentos', level: 'A2', area: 'Sonstiges', heading: 'Akzente (Tilde) auf einen Blick', keywords: 'tilde acento aguda llana esdrújula hiato diacrítica',
    body: '1. Silben trennen · 2. betonte Silbe bestimmen · 3. Regel anwenden.\n- **aguda** (letzte betont): Tilde bei Vokal, -n, -s → *café, canción, además* · sonst nicht: *hotel, reloj*\n- **llana** (vorletzte): Tilde bei allen anderen Endungen → *fácil, árbol, lápiz* · nicht: *casa, examen, lunes*\n- **esdrújula / sobresdrújula**: immer → *música, rápido, dímelo*\n- **Hiato** (betontes i/u neben a/e/o): immer → *día, país, comía, reúne*\n- **Einsilbig**: keine Tilde (*fue, dio, vio, ti*), außer diakritisch: *tú/tu · él/el · mí/mi · sí/si · sé/se · té/te · dé/de · más/mas*\n- **Fragewörter**: *qué, quién, cuál, cómo, dónde, cuándo, cuánto* – auch indirekt (*No sé dónde vive.*)\n- **Verben**: *hablé/habló* (Indefinido) · *-ía* (Imperfecto, Konditional) · Futur außer *nosotros* · Pronomen angehängt: *cómpralo, levántate*\n- **Plural**: Betonung bleibt → *canción → canciones, joven → jóvenes*',
    table: { head: ['Wort', 'Silben', 'Klasse', 'Tilde'], rows: [['canción', 'can·CIÓN', 'aguda auf -n', '✓'], ['reloj', 're·LOJ', 'aguda auf -j', '–'], ['árbol', 'ÁR·bol', 'llana auf -l', '✓'], ['joven', 'JO·ven', 'llana auf -n', '–'], ['jóvenes', 'JÓ·ve·nes', 'esdrújula', '✓'], ['país', 'pa·ÍS', 'Hiato', '✓']] },
  },
  {
    id: 'ref-terminologia', level: 'A1', area: 'Sonstiges', heading: 'Grammatische Fachbegriffe (es – de)', keywords: 'terminología fachbegriffe sustantivo verbo modo tiempo oración subordinada uni',
    body: 'Die spanischen Termini, die in Lehrwerken, Uni-Kursen und DELE-Vorbereitung verwendet werden. Tipp: Lern sie mit – Dozent:innen erklären Grammatik oft auf Spanisch.',
    table: { head: ['español', 'deutsch', 'Beispiel'], rows: [
      ['el sustantivo', 'Nomen / Substantiv', 'la casa'], ['el artículo (in)determinado', '(un)bestimmter Artikel', 'el / un'], ['el adjetivo', 'Adjektiv', 'alto'], ['el adverbio', 'Adverb', 'rápidamente'],
      ['el pronombre (átono / tónico)', 'Pronomen (unbetont / betont)', 'lo / él'], ['la preposición', 'Präposition', 'por, para'], ['la conjunción', 'Konjunktion', 'aunque, porque'],
      ['el verbo (regular / irregular)', 'Verb (regelmäßig / unregelmäßig)', 'hablar / tener'], ['el infinitivo', 'Infinitiv / Grundform', 'comer'], ['el gerundio', 'Gerundium', 'comiendo'], ['el participio', 'Partizip', 'comido'],
      ['el modo indicativo / subjuntivo / imperativo', 'Indikativ / Subjunktiv / Imperativ', 'vienes / vengas / ven'], ['el tiempo verbal', 'Tempus / Zeitform', 'presente, futuro'],
      ['el pretérito indefinido (perfecto simple)', 'einfache Vergangenheit', 'fui'], ['el pretérito imperfecto', 'Imperfekt', 'iba'], ['el pretérito perfecto (compuesto)', 'Perfekt', 'he ido'], ['el pretérito pluscuamperfecto', 'Plusquamperfekt', 'había ido'],
      ['el condicional (simple / compuesto)', 'Konditional I / II', 'iría / habría ido'], ['la perífrasis verbal', 'Verbalperiphrase', 'ir a + inf., estar + ger.'],
      ['la voz pasiva / la pasiva refleja', 'Passiv / reflexives Passiv', 'fue construido / se vende'], ['el sujeto / el predicado', 'Subjekt / Prädikat', ''], ['el complemento directo / indirecto', 'direktes / indirektes Objekt (Akk./Dat.)', 'lo / le'],
      ['la oración principal / subordinada', 'Haupt- / Nebensatz', ''], ['la oración de relativo', 'Relativsatz', 'el libro que leo'], ['la oración condicional / concesiva / final', 'Konditional- / Konzessiv- / Finalsatz', 'si…, aunque…, para que…'],
      ['el estilo (in)directo', '(in)direkte Rede', 'dijo que…'], ['la concordancia (de tiempos)', 'Kongruenz / Zeitenfolge', ''], ['la tilde / el acento gráfico', 'Akzentzeichen', 'canción'], ['la sílaba tónica', 'betonte Silbe', 'ca-SA'],
      ['el registro (formal / coloquial)', 'Register / Sprachebene', 'usted / tú'], ['el marcador del discurso / el conector', 'Diskursmarker / Konnektor', 'sin embargo'],
    ] },
  },
  {
    id: 'ref-articulos', level: 'A1', area: 'Nomen & Artikel', heading: 'Artikel & Genus', keywords: 'el la los las un una género',
    body: '- **-o** meist männlich (*el libro*), **-a** meist weiblich (*la casa*)\n- Ausnahmen: *el día, el mapa, el problema, el idioma, el tema, el sistema* · *la mano, la radio, la foto, la moto*\n- **-ción, -sión, -dad, -tad, -tud, -umbre** → weiblich · **-aje, -or** → meist männlich\n- Betontes a-/ha- am Anfang: *el agua, el aula, el hambre* (aber: *las aguas*, *agua fría*)\n- **a + el = al**, **de + el = del**',
    table: { head: ['', 'männlich', 'weiblich'], rows: [['bestimmt Sg.', 'el', 'la'], ['bestimmt Pl.', 'los', 'las'], ['unbestimmt Sg.', 'un', 'una'], ['unbestimmt Pl.', 'unos', 'unas'], ['neutral', 'lo (lo bueno)', '']] },
  },
  {
    id: 'ref-plural', level: 'A1', area: 'Nomen & Artikel', heading: 'Plural & Adjektive', keywords: 'plural adjetivos concordancia',
    body: '- Vokal → **+s** (*casa → casas*) · Konsonant → **+es** (*ciudad → ciudades*) · **-z → -ces** (*lápiz → lápices*)\n- Akzent kann wegfallen/dazukommen: *canción → canciones, joven → jóvenes*\n- Adjektive richten sich nach Genus und Numerus: *un chico alto / una chica alta / unos chicos altos*\n- Adjektive auf **-e** oder Konsonant: nur Numerus (*verde, verdes; azul, azules*); Nationalitäten bekommen -a (*alemán → alemana*)\n- Kurzformen vor männlichem Nomen Sg.: *buen, mal, primer, tercer, algún, ningún*; **gran** vor allen Sg.-Nomen (*un gran día*)',
  },
  {
    id: 'ref-pronombres', level: 'A2', area: 'Pronomen', heading: 'Pronomen – Gesamtübersicht', keywords: 'pronombres me te lo la le se mí ti',
    body: 'Reihenfolge: **OI vor OD**; **le/les + lo/la → se lo/la**. Pronomen stehen vor dem konjugierten Verb oder hängen an Infinitiv, Gerundio und bejahten Imperativ (*dámelo*).',
    table: { head: ['Subjekt', 'direktes O.', 'indirektes O.', 'reflexiv', 'nach Präposition'], rows: [
      ['yo', 'me', 'me', 'me', 'mí (conmigo)'], ['tú', 'te', 'te', 'te', 'ti (contigo)'], ['él/ella/usted', 'lo / la', 'le (se)', 'se', 'él / ella / usted / sí'],
      ['nosotros', 'nos', 'nos', 'nos', 'nosotros'], ['vosotros', 'os', 'os', 'os', 'vosotros'], ['ellos/ellas/ustedes', 'los / las', 'les (se)', 'se', 'ellos / ellas / ustedes'],
    ] },
  },
  {
    id: 'ref-posesivos', level: 'A1', area: 'Pronomen', heading: 'Possessiv & Demonstrativ', keywords: 'mi tu su mío este ese aquel',
    body: '**Demonstrativ:** *este/esta/estos/estas* (hier) · *ese/esa/esos/esas* (da) · *aquel/aquella/aquellos/aquellas* (dort) · neutral *esto, eso, aquello*.',
    table: { head: ['', 'vor dem Nomen', 'betont / allein'], rows: [['yo', 'mi(s)', 'mío/-a/-os/-as'], ['tú', 'tu(s)', 'tuyo …'], ['él/ella/usted', 'su(s)', 'suyo …'], ['nosotros', 'nuestro/-a/-os/-as', 'nuestro …'], ['vosotros', 'vuestro/-a/-os/-as', 'vuestro …'], ['ellos/ustedes', 'su(s)', 'suyo …']] },
  },
  {
    id: 'ref-tiempos', level: 'A2', area: 'Verben', heading: 'Alle Zeiten im Überblick (Indikativ)', keywords: 'tiempos presente indefinido imperfecto futuro condicional perfecto pluscuamperfecto',
    body: 'Formen jedes Verbs findest du im **Konjugator** oben.',
    table: { head: ['Zeit', 'Beispiel', 'Gebrauch'], rows: [
      ['Presente', 'hablo', 'Gegenwart, Gewohnheit, nahe Zukunft'],
      ['Pretérito perfecto', 'he hablado', 'Vergangenheit mit Gegenwartsbezug (hoy, esta semana, ya, nunca)'],
      ['Indefinido', 'hablé', 'abgeschlossene Handlung (ayer, en 2010, de repente)'],
      ['Imperfecto', 'hablaba', 'Beschreibung, Gewohnheit, Hintergrund (antes, siempre, mientras)'],
      ['Pluscuamperfecto', 'había hablado', 'Vorvergangenheit'],
      ['Futuro simple', 'hablaré', 'Zukunft, Vermutung über die Gegenwart'],
      ['Futuro perfecto', 'habré hablado', 'bis dahin abgeschlossen; Vermutung über Vergangenheit'],
      ['Condicional', 'hablaría', 'Höflichkeit, Rat, Irreales, Vermutung über Vergangenheit'],
      ['Condicional perfecto', 'habría hablado', 'irreale Folge in der Vergangenheit'],
      ['ir a + Inf.', 'voy a hablar', 'geplante, nahe Zukunft'],
      ['estar + Gerundio', 'estoy hablando', 'Handlung im Verlauf'],
    ] },
  },
  {
    id: 'ref-indef-imp', level: 'A2', area: 'Verben', heading: 'Indefinido oder Imperfecto?', keywords: 'indefinido imperfecto pasado',
    body: '**Faustregel:** Imperfecto = *Bühne/Kulisse*, Indefinido = *Handlung auf der Bühne*. *Estaba en casa cuando sonó el teléfono.*',
    table: { head: ['Indefinido', 'Imperfecto'], rows: [['abgeschlossen, einmalig', 'Gewohnheit, Wiederholung'], ['Abfolge von Ereignissen', 'Beschreibung (Personen, Wetter, Uhrzeit, Alter)'], ['ayer, anoche, el año pasado, en 2015, de repente, un día', 'antes, siempre, a menudo, todos los días, de pequeño, mientras'], ['plötzlich eintretende Handlung', 'laufende Hintergrundhandlung']] },
  },
  {
    id: 'ref-ser-estar', level: 'A1', area: 'Verben', heading: 'ser, estar, hay', keywords: 'ser estar haber hay',
    table: { head: ['ser', 'estar', 'hay'], rows: [['Identität, Beruf, Herkunft (*Soy médica, de Berlín*)', 'Ort von Personen/Dingen (*El libro está aquí*)', 'Existenz, unbestimmt (*Hay un banco*)'], ['Eigenschaft, Charakter (*Es alto*)', 'Zustand, Gefühl (*Está cansado*)', 'hay + un/una, Zahl, Nomen ohne Artikel'], ['Uhrzeit, Datum, Preis gesamt (*Son las tres*)', 'estar + Gerundio (*Está lloviendo*)', ''], ['Ort von Ereignissen (*La fiesta es aquí*)', 'Ergebnis: estar + Partizip (*Está cerrado*)', '']] },
    body: 'Bedeutungswechsel bei Adjektiven: *ser listo* (klug) / *estar listo* (fertig), *ser aburrido* / *estar aburrido*, *ser malo* / *estar malo* (krank), *ser rico* / *estar rico* (lecker).',
  },
  {
    id: 'ref-subjuntivo', level: 'B1', area: 'Modus', heading: 'Wann Subjuntivo? (Auslöser)', keywords: 'subjuntivo modo que cuando para que ojalá',
    body: 'Subjuntivo steht fast immer im **que-Nebensatz** mit **anderem Subjekt** (gleiches Subjekt → Infinitiv: *Quiero ir* / *Quiero que vayas*).',
    table: { head: ['Auslöser', 'Beispiele'], rows: [
      ['Wunsch, Bitte, Befehl', 'querer que, pedir que, esperar que, ojalá'], ['Gefühl, Bewertung', 'me alegra que, me molesta que, es una pena que, es importante que'],
      ['Zweifel, verneinte Meinung', 'no creo que, dudo que, no es verdad que, puede que'], ['Zweck', 'para que, a fin de que'],
      ['Zeit mit Zukunftsbezug', 'cuando, en cuanto, hasta que, antes de que (immer)'], ['Bedingung, Konzession', 'siempre que, a no ser que, en caso de que, aunque (hypothetisch)'],
      ['Unbekanntes im Relativsatz', 'Busco a alguien que sepa…'], ['Ohne Auslöser: Indikativ!', 'creo que, es verdad que, está claro que, porque, cuando (Gewohnheit)'],
    ] },
  },
  {
    id: 'ref-consecutio', level: 'B2', area: 'Modus', heading: 'Zeitenfolge im Subjuntivo', keywords: 'consecutio temporum zeitenfolge',
    body: 'Der Hauptsatz bestimmt die Zeit im Nebensatz.',
    table: { head: ['Hauptsatz', 'gleichzeitig/später', 'vorzeitig'], rows: [['Presente, Futuro, Perfecto, Imperativ (*quiero, querré*)', 'Subj. presente (*que vengas*)', 'Subj. perfecto (*que hayas venido*)'], ['Indefinido, Imperfecto, Pluscuamp., Condicional (*quería, quise, querría*)', 'Subj. imperfecto (*que vinieras*)', 'Subj. pluscuamp. (*que hubieras venido*)']] },
  },
  {
    id: 'ref-si', level: 'B1', area: 'Satzbau', heading: 'Bedingungssätze (si)', keywords: 'si condicionales irreal',
    body: 'Niemals **si + Futuro/Condicional/Subj. presente**! Variante: *de + Infinitiv* (*De haberlo sabido, …*).',
    table: { head: ['Typ', 'si-Satz', 'Hauptsatz', 'Beispiel'], rows: [['real', 'Presente', 'Presente / Futuro / Imperativ', 'Si llueve, me quedo en casa.'], ['irreal Gegenwart', 'Subj. imperfecto', 'Condicional', 'Si tuviera tiempo, viajaría.'], ['irreal Vergangenheit', 'Subj. pluscuamperfecto', 'Condicional perfecto', 'Si hubiera estudiado, habría aprobado.'], ['gemischt', 'Subj. pluscuamperfecto', 'Condicional', 'Si hubiera estudiado, ahora tendría trabajo.']] },
  },
  {
    id: 'ref-por-para', level: 'A2', area: 'Sonstiges', heading: 'por oder para?', keywords: 'por para preposiciones',
    table: { head: ['por', 'para'], rows: [['Grund, Ursache (*por la lluvia*)', 'Zweck, Ziel (*para aprender*)'], ['durch, entlang (*por el parque*)', 'Richtung, Ziel (*para Madrid*)'], ['ungefähre Zeit (*por la mañana*)', 'Frist (*para el lunes*)'], ['Tausch, Preis (*por 10 euros*), pro (*dos veces por semana*)', 'Empfänger (*para ti*)'], ['Mittel (*por teléfono*), Passiv-Agens (*por Cervantes*)', 'Meinung (*para mí*), Vergleich (*alto para su edad*)']] },
    body: 'Feste Wendungen: *por fin, por eso, por favor, por supuesto, por ejemplo, por lo menos* · *para siempre, para colmo*.',
  },
  {
    id: 'ref-preposiciones', level: 'A1', area: 'Sonstiges', heading: 'Wichtige Präpositionen', keywords: 'a de en con desde hasta entre sobre',
    body: '- **a**: Richtung (*voy a Madrid*), Uhrzeit (*a las tres*), **persönliches a** vor Personen als OD (*Veo a María*)\n- **de**: Herkunft, Besitz, Material (*de Berlín, de mi madre, de madera*)\n- **en**: Ort (drin/auf), Verkehrsmittel (*en tren*, aber *a pie*), Monat/Jahr (*en mayo*)\n- **con / sin**: mit / ohne · **desde … hasta**: von … bis · **entre**: zwischen\n- **sobre**: auf, über (Thema) · **hacia**: Richtung, gegen (Zeit) · **según**: laut\n- Verben mit fester Präposition: *pensar en, soñar con, depender de, acordarse de, empezar a, dejar de, tratar de, consistir en*',
  },
  {
    id: 'ref-acentos', level: 'A1', area: 'Sonstiges', heading: 'Betonung & Akzente', keywords: 'tilde acento aguda llana esdrújula',
    body: '- Endet das Wort auf **Vokal, -n, -s** → Betonung auf der vorletzten Silbe (*casa, hablan*). Sonst Akzent schreiben (*café, canción, inglés*).\n- Endet es auf **anderen Konsonanten** → Betonung auf der letzten Silbe (*hablar, ciudad*). Sonst Akzent (*árbol, lápiz*).\n- Betonung auf drittletzter Silbe → **immer** Akzent (*música, rápido, teléfono*).\n- Fragewörter tragen Akzent: *qué, quién, cómo, dónde, cuándo, cuánto, cuál*\n- Unterscheidungsakzent: *tú/tu, él/el, mí/mi, sí/si, sé/se, té/te, más/mas, dé/de*',
  },
  {
    id: 'ref-preguntas', level: 'A1', area: 'Satzbau', heading: 'Fragewörter & Verneinung', keywords: 'qué quién cómo dónde nada nadie nunca tampoco',
    body: '**Fragen** haben ¿…? und Akzente: *¿Qué? ¿Quién(es)? ¿Cuál(es)? ¿Cómo? ¿Dónde? ¿Adónde? ¿De dónde? ¿Cuándo? ¿Cuánto/-a/-os/-as? ¿Por qué?* (Antwort: *porque*)\n\n**Doppelte Verneinung** ist Pflicht, wenn das Negationswort nach dem Verb steht: *No veo nada. No viene nadie. No voy nunca.* · Vor dem Verb ohne *no*: *Nunca voy. Nadie viene.*\n- algo ↔ nada · alguien ↔ nadie · siempre ↔ nunca · también ↔ tampoco · algún ↔ ningún',
  },
  {
    id: 'ref-comparativos', level: 'A2', area: 'Satzbau', heading: 'Vergleiche & Superlativ', keywords: 'más que menos que tan como el más ísimo',
    body: '- **más/menos + Adj. + que**: *Es más alto que yo.* · **tan + Adj. + como**: *tan alto como* · **tanto/-a/-os/-as + Nomen + como**\n- Unregelmäßig: *mejor, peor, mayor, menor*\n- Superlativ: **el/la más + Adj. (+ de)**: *la ciudad más bonita del mundo*\n- Absolut: **-ísimo**: *carísimo, buenísimo, facilísimo* (c→qu, g→gu: *riquísimo, larguísimo*)\n- Mit Zahlen: *más de 100 personas*',
  },
  {
    id: 'ref-numeros', level: 'A1', area: 'Sonstiges', heading: 'Zahlen, Uhrzeit, Datum', keywords: 'números hora fecha',
    body: '- 0–15: *cero, uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez, once, doce, trece, catorce, quince*\n- 16–29 in einem Wort: *dieciséis, veintiuno, veintidós, veintitrés, veintiséis* · ab 31 mit *y*: *treinta y uno*\n- 100 *cien* · 101 *ciento uno* · 200 *doscientos/-as* · 500 *quinientos* · 700 *setecientos* · 900 *novecientos* · 1000 *mil* · 2000 *dos mil* · 1 000 000 *un millón (de)*\n- **Uhrzeit:** *Es la una. Son las tres y cuarto / y media / menos cuarto.* · *¿A qué hora? – A las ocho.*\n- **Datum:** *Hoy es (el) 5 de mayo de 2025.* · Jahreszahl: *dos mil veinticinco*',
  },
  {
    id: 'ref-imperativo', level: 'B1', area: 'Verben', heading: 'Imperativ', keywords: 'imperativo mandato',
    body: '- **tú** bejaht = 3. Pers. Sg. Präsens (*habla, come*); unregelmäßig: *ten, ven, pon, sal, haz, di, sé, ve*\n- **vosotros** bejaht = Infinitiv ohne -r + **d** (*hablad*); reflexiv ohne d: *sentaos*\n- **usted/ustedes/nosotros** und **alle verneinten** Formen = Subjuntivo presente (*hable, no hables, no habléis*)\n- Pronomen: bejaht angehängt (*dímelo, levántate*), verneint davor (*no me lo digas*)',
  },
  {
    id: 'ref-perifrasis', level: 'B1', area: 'Verben', heading: 'Verbalperiphrasen', keywords: 'perífrasis ir a acabar de soler dejar de volver a llevar',
    body: 'Das erste Verb wird konjugiert, das zweite bleibt Infinitiv oder Gerundio.',
    table: { head: ['Periphrase', 'Bedeutung', 'Beispiel'], rows: [
      ['ir a + Inf.', 'Zukunft, Absicht', 'Voy a estudiar.'], ['acabar de + Inf.', 'gerade getan haben', 'Acabo de llegar.'], ['empezar/ponerse a + Inf.', 'anfangen', 'Empezó a llover.'],
      ['dejar de + Inf.', 'aufhören', 'Dejé de fumar.'], ['volver a + Inf.', 'wieder tun', 'Volvió a llamar.'], ['soler + Inf.', 'gewöhnlich tun', 'Suelo madrugar.'],
      ['tener que + Inf.', 'müssen', 'Tengo que irme.'], ['hay que + Inf.', 'man muss', 'Hay que reciclar.'], ['estar + Ger.', 'gerade tun', 'Está leyendo.'],
      ['seguir + Ger.', 'weiterhin tun', 'Sigue trabajando.'], ['llevar + Zeit + Ger.', 'seit … tun', 'Llevo un año aquí viviendo.'], ['estar a punto de + Inf.', 'kurz davor sein', 'Está a punto de salir.'],
    ] },
  },
  {
    id: 'ref-conectores', level: 'B1', area: 'Register & Stil', heading: 'Konnektoren nach Funktion', keywords: 'conectores además sin embargo por eso aunque',
    table: { head: ['Funktion', 'Konnektoren'], rows: [
      ['Aufzählen', 'en primer lugar, después, por último, por un lado … por otro'], ['Ergänzen', 'además, también, asimismo, incluso, es más'],
      ['Gegensatz', 'pero, sin embargo, no obstante, en cambio, sino (nach Verneinung)'], ['Einräumen', 'aunque, a pesar de (que), si bien'],
      ['Grund', 'porque, como (Satzanfang), ya que, puesto que, debido a'], ['Folge', 'por eso, así que, por lo tanto, de ahí que (+ Subj.)'],
      ['Beispiel/Erklärung', 'por ejemplo, es decir, o sea'], ['Schluss', 'en resumen, en conclusión, en definitiva'],
    ] },
    body: '*pero* vs. *sino*: *No es caro, sino barato* (Korrektur nach Verneinung).',
  },
  {
    id: 'ref-relativos', level: 'B1', area: 'Pronomen', heading: 'Relativpronomen', keywords: 'que quien cual cuyo donde',
    body: '- **que**: Standard für Personen und Sachen (*el libro que leo*)\n- **quien/quienes**: Personen, nach Präposition oder in Einschüben (*la chica con quien hablé*)\n- **el/la/los/las que, el cual …**: nach Präpositionen (*la casa en la que vivo*)\n- **lo que**: das, was (*Lo que dices es verdad*)\n- **cuyo/-a/-os/-as**: dessen/deren – richtet sich nach dem Besitz (*el autor cuya novela…*)\n- **donde / cuando / como**: Ort, Zeit, Art',
  },
];
