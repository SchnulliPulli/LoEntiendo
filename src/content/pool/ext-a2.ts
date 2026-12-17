import type { ChoiceEx, Exercise, GapEx, MatchEx, OrderEx, TranslateEx } from '../../types';

/* ---------- Hilfsfunktionen ---------- */
const nn = (n: number) => String(n).padStart(2, '0');
/** Erzeugt Kurzschreibweisen, deren IDs dem Muster p-<lektionsid>-<nn> folgen. */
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

/* ---------- a2-u9-trabajo ---------- */
const tra = topic('a2-u9-trabajo');
const TRABAJO: Exercise[] = [
  tra.ch(1, '„Envíe su currículum a …“ – Was sollst du schicken?', ['den Lebenslauf', 'das Arbeitszeugnis', 'ein Foto', 'die Kündigung'], 0, 'el currículum (vitae) = der Lebenslauf; in Spanien oft kurz: el CV.'),
  tra.ch(2, 'Mi abuela ___ en 1940 en un pueblo de Galicia.', ['nació', 'nacía', 'nace', 'nacido'], 0, 'In Biografien stehen abgeschlossene Ereignisse mit Datum im Indefinido: nacer → nació.'),
  tra.ch(3, '„Se valorará experiencia en atención al cliente.“ bedeutet …', ['Erfahrung im Kundenservice ist von Vorteil.', 'Erfahrung im Kundenservice ist Pflicht.', 'Man sammelt Erfahrung im Kundenservice.', 'Der Kundenservice bewertet die Bewerber.'], 0, 'se valorará = wird positiv berücksichtigt, ist von Vorteil. Pflicht wäre: imprescindible / se requiere.'),
  tra.ch(4, 'Vivo en Bilbao ___ hace seis meses.', ['desde', 'durante', 'por', 'en'], 0, 'desde hace + Zeitraum = seit … (die Handlung dauert noch an).'),
  tra.ch(5, 'Ayer ___ la oferta de trabajo en internet. (ellos)', ['pusieron', 'ponieron', 'ponían', 'pusimos'], 0, 'poner hat im Indefinido den Stamm pus-: puse, pusiste, puso … pusieron.'),
  tra.gp(6, 'Mi padre ___ (trabajar) cuarenta años en la misma fábrica y se ___ (jubilar) en 2020.', [['trabajó'], ['jubiló']], 'Abgeschlossene Zeiträume und Ereignisse mit Jahreszahl → Indefinido: trabajó, se jubiló (jubilarse = in Rente gehen).'),
  tra.gp(7, '¿Cuánto tiempo ___ que buscas trabajo? – Desde ___ tres meses.', [['hace'], ['hace']], '¿Cuánto tiempo hace que …? = Wie lange schon …? Antwort: desde hace + Zeitraum (oder nur: hace tres meses).'),
  tra.gp(8, 'Me ___ (interesar) mucho el puesto de cocinero que ___ (ver, yo) ayer en el periódico.', [['interesa'], ['vi']], 'interesar funktioniert wie gustar: me interesa + Singular. ver → (yo) vi, ohne Akzent.'),
  tra.tr(9, 'Seit 2021 arbeite ich als Krankenpfleger.', [
    ...x(['Trabajo como', 'Trabajo de'], ['enfermero desde (el año) 2021']),
    ...x(['Desde (el año) 2021'], ['trabajo como', 'trabajo de'], ['enfermero']),
    'Soy enfermero desde (el año) 2021',
    'Desde (el año) 2021 soy enfermero',
  ], 'desde + Zeitpunkt = seit; die Handlung dauert an → Presente. Beruf: trabajar como / de + Beruf ohne Artikel.'),
  tra.tr(10, 'Ich habe ein Praktikum in einer Bank gemacht.', [
    ...x(['Hice', 'He hecho'], ['(unas) prácticas', 'una pasantía'], ['en un banco']),
  ], 'Praktikum = las prácticas (Spanien, meist im Plural) oder la pasantía (Lateinamerika). hacer → hice.'),
  tra.od(11, 'Ich schicke Ihnen meinen Lebenslauf.', ['Le', 'envío', 'mi', 'currículum'], 'le = Ihnen (usted, indirektes Objekt) steht vor dem konjugierten Verb.'),
  tra.mt(12, 'Ordne zu.', [['el contrato', 'der Vertrag'], ['la oferta de trabajo', 'das Stellenangebot'], ['el jefe', 'der Chef'], ['jubilarse', 'in Rente gehen'], ['el compañero de trabajo', 'der Arbeitskollege']]),
];

/* ---------- a2-u9b-entrevista ---------- */
const ent = topic('a2-u9b-entrevista');
const ENTREVISTA: Exercise[] = [
  ent.ch(1, '„Erzählen Sie mir von Ihrer Erfahrung.“ (usted)', ['Hábleme de su experiencia.', 'Háblame de tu experiencia.', 'Hablarme de su experiencia.', 'Hable de mí experiencia.'], 0, 'Imperativ für usted: hable; das Pronomen wird angehängt → hábleme (mit Akzent).'),
  ent.ch(2, 'Welche Eigenschaft ist eher eine Schwäche?', ['impaciente', 'creativo', 'amable', 'responsable'], 0, 'impaciente = ungeduldig. creativo, amable und responsable sind Stärken.'),
  ent.ch(3, 'Mi mayor defecto es que a veces soy un poco ___: quiero hacerlo todo perfecto.', ['perfeccionista', 'perezoso', 'impuntual', 'desordenado'], 0, 'perfeccionista ist gleich für männlich und weiblich.'),
  ent.ch(4, '¿Cuándo podría empezar? – ___ empezar el lunes que viene.', ['Podría', 'Pude', 'Puedo que', 'Pueda'], 0, 'Höfliche Antwort im Konditional: podría = ich könnte. Pude ist Vergangenheit.'),
  ent.ch(5, 'Encantada de conocerla. – ___', ['Igualmente.', 'De nada.', 'Lo siento.', '¡Que aproveche!'], 0, 'igualmente = gleichfalls – die übliche Antwort auf „Encantado/-a de conocerle/-la“.'),
  ent.gp(6, 'En 2022 ___ (hacer, yo) un máster y luego ___ (ir, yo) a Irlanda para mejorar mi inglés.', [['hice'], ['fui', 'me fui']], 'Unregelmäßiges Indefinido: hacer → hice, ir → fui (auch: me fui = ich ging weg).'),
  ent.gp(7, '___ (querer, yo, höflich) hacerle una pregunta sobre las vacaciones.', [['Quería', 'Quisiera', 'Querría']], 'Höfliche Bitte: quería / quisiera = ich wollte / ich möchte. „Quiero“ klingt direkter.'),
  ent.gp(8, '¿Por qué ___ (dejar, usted) su último trabajo? – Porque ___ (terminar) mi contrato.', [['dejó'], ['terminó']], 'Abgeschlossene Ereignisse → Indefinido. usted nutzt die 3. Person: dejó.'),
  ent.tr(9, 'Ich habe viel Erfahrung im Verkauf.', [
    'Tengo mucha experiencia en ventas',
    'Tengo mucha experiencia en el sector de (las) ventas',
    'Tengo mucha experiencia en la venta',
    'Tengo mucha experiencia como vendedor',
    'Tengo mucha experiencia como vendedora',
  ], 'experiencia ist weiblich → mucha experiencia. Verkauf = las ventas.'),
  ent.tr(10, '¿Cuándo terminó usted sus estudios?', [
    'Wann haben Sie Ihr Studium beendet?',
    'Wann haben Sie Ihr Studium abgeschlossen?',
    'Wann beendeten Sie Ihr Studium?',
    'Wann haben Sie Ihre Ausbildung beendet?',
    'Wann haben Sie Ihre Ausbildung abgeschlossen?',
    'Wann haben Sie mit dem Studium aufgehört?',
  ], 'terminar los estudios = das Studium / die Ausbildung beenden. usted → „Sie“.', 'es-de'),
  ent.od(11, 'Vielen Dank für Ihre Zeit.', ['Muchas', 'gracias', 'por', 'su', 'tiempo'], 'gracias por + Nomen; su tiempo = Ihre Zeit (usted).'),
  ent.mt(12, 'Ordne zu.', [['el punto débil', 'die Schwäche'], ['el punto fuerte', 'die Stärke'], ['el candidato', 'der Bewerber'], ['la formación', 'die Ausbildung'], ['contratar', 'einstellen']]),
];

/* ---------- a2-u10-fiestas ---------- */
const fie = topic('a2-u10-fiestas');
const FIESTAS: Exercise[] = [
  fie.ch(1, 'Dein Freund hat morgen eine Prüfung. Du sagst:', ['¡Mucha suerte!', '¡Que aproveche!', '¡Salud!', '¡Feliz Navidad!'], 0, '¡(Mucha) suerte! = Viel Glück!'),
  fie.ch(2, 'Auf einer Hochzeit ruft man:', ['¡Vivan los novios!', '¡Que te mejores!', '¡Buen provecho!', '¡Feliz cumpleaños!'], 0, '¡Vivan los novios! = Hoch lebe das Brautpaar! los novios = das Brautpaar.'),
  fie.ch(3, '¿Has comprado la tarta? – Sí, ___ compré esta mañana.', ['la', 'le', 'lo', 'las'], 0, 'la tarta (f, Sg.) ist direktes Objekt → la.'),
  fie.ch(4, 'Mañana es el aniversario de mis padres. ¿Qué ___ vas a regalar?', ['les', 'los', 'le', 'se'], 0, 'regalar algo a alguien: „mis padres“ ist indirektes Objekt im Plural → les.'),
  fie.ch(5, 'El Día de Reyes (6 de enero) en España …', ['bekommen viele Kinder Geschenke.', 'feiert man Silvester.', 'isst man zwölf Trauben.', 'beginnt die Fastenzeit.'], 0, 'Die Heiligen Drei Könige (los Reyes Magos) bringen in Spanien traditionell die Geschenke.'),
  fie.gp(6, 'Esta noche ___ (ir, yo) a ver los fuegos artificiales y mañana mis primos ___ (ir) a venir a comer.', [['voy'], ['van']], 'Pläne: ir a + Infinitiv. yo voy, ellos van.', 'ir a + Infinitiv'),
  fie.gp(7, '¡Feliz cumpleaños! ¡Que ___ (cumplir, tú) muchos más!', [['cumplas']], 'Feste Glückwunschformel: ¡Que cumplas muchos más! = Auf viele weitere Jahre!'),
  fie.gp(8, 'El regalo para Ana ya está envuelto. ___ ___ doy mañana en la fiesta.', [['Se'], ['lo']], 'le (Ana) + lo (el regalo) → se lo. Beide Pronomen stehen vor dem Verb.'),
  fie.tr(9, 'Wir werden am Samstag eine Überraschungsparty machen.', [
    ...x(['Vamos a hacer', 'Vamos a organizar', 'Vamos a dar', 'Haremos', 'Organizaremos'], ['una fiesta sorpresa el sábado']),
    ...x(['El sábado'], ['vamos a hacer', 'vamos a organizar', 'vamos a dar', 'haremos', 'organizaremos'], ['una fiesta sorpresa']),
  ], 'Pläne: ir a + Infinitiv. Überraschungsparty = la fiesta sorpresa (sorpresa bleibt unverändert).'),
  fie.tr(10, 'Ich wünsche euch frohe Weihnachten!', [
    ...x(['¡Os deseo', '¡Les deseo'], ['(una) feliz Navidad!', 'unas felices Navidades!', 'felices fiestas!']),
  ], 'desear algo a alguien: euch = os (Spanien) / les (Lateinamerika).'),
  fie.od(11, 'Wir werden ihr eine Torte backen.', ['Le', 'vamos', 'a', 'hacer', 'una', 'tarta'], 'Das Pronomen le steht vor der ir-a-Form (alternativ: vamos a hacerle).'),
  fie.mt(12, 'Ordne zu.', [['la tarta', 'die Torte'], ['las velas', 'die Kerzen'], ['los fuegos artificiales', 'das Feuerwerk'], ['el disfraz', 'das Kostüm'], ['la Nochebuena', 'der Heiligabend']]),
];

/* ---------- a2-u10b-invitaciones ---------- */
const inv = topic('a2-u10b-invitaciones');
const INVITACIONES: Exercise[] = [
  inv.ch(1, 'Du lehnst eine Einladung höflich ab:', ['Me encantaría, pero ese día no puedo.', 'No quiero ir.', '¡Claro que sí!', 'Me da igual tu fiesta.'], 0, 'me encantaría = ich würde sehr gern – macht eine Absage freundlicher.'),
  inv.ch(2, 'Du triffst nachmittags eine Bekannte auf der Straße:', ['¡Buenas tardes! ¿Cómo estás?', '¡Buenos días! Hasta mañana.', '¡Adiós! ¿Qué tal?', '¡Hasta luego! Encantado.'], 0, 'buenas tardes gilt ab dem Mittagessen bis zum Abend.'),
  inv.ch(3, '¿Dónde está Juan? – ___ duchando, ahora viene.', ['Se está', 'Está se', 'Se es', 'Es'], 0, 'Reflexivverb + Gerundio: se está duchando = está duchándose.'),
  inv.ch(4, '¿Has invitado a tu jefa? – No, no ___ he invitado.', ['la', 'le', 'lo', 'les'], 0, 'invitar a alguien: direktes Objekt, weiblich → la.'),
  inv.ch(5, '¿Quedamos a las ocho? – Es un poco pronto. ¿___ a las nueve?', ['Por qué no quedamos', 'Por qué quedamos no', 'Por qué no quedar', 'Porque no quedamos'], 0, '¿Por qué no + Verb? = Warum nicht …? – ein Vorschlag. porque (zusammen) = weil.'),
  inv.gp(6, 'Ahora no puedo salir, ___ ___ (estudiar) para el examen.', [['estoy'], ['estudiando']], 'estar + Gerundio = gerade etwas tun. -ar → -ando.'),
  inv.gp(7, 'Gracias por invitarme. ¿___ (llevar, yo) algo? – No hace falta, ya ___ tengo todo.', [['Llevo'], ['lo']], '¿Llevo algo? = Soll ich etwas mitbringen? Bei „todo“ als Objekt steht zusätzlich lo: lo tengo todo.'),
  inv.gp(8, 'Bueno, me tengo que ir. ¡Hasta la ___ semana! – ¡Adiós! ¡Que lo ___ (pasar, tú) bien!', [['próxima'], ['pases']], '¡Hasta la próxima semana! = Bis nächste Woche! ¡Que lo pases bien! = Viel Spaß! (feste Wunschformel).'),
  inv.tr(9, 'Hast du am Freitag Zeit? Wir gehen tanzen.', [
    ...x(['¿Tienes tiempo el viernes?', '¿Estás libre el viernes?', '¿El viernes tienes tiempo?'], ['Vamos a bailar', 'Vamos a ir a bailar', 'Nos vamos a bailar', 'Salimos a bailar']),
  ], 'Zeit haben = tener tiempo / estar libre. „Wir gehen tanzen“ = vamos a bailar / salimos a bailar.'),
  inv.tr(10, 'Wenn du Zeit hast, ruf mich an.', ['Si tienes tiempo, llámame', 'Llámame si tienes tiempo', 'Si tienes tiempo, me llamas'], 'Bejahter Imperativ (tú): llama + me → llámame (Pronomen angehängt, Akzent).'),
  inv.od(11, 'Ich warte vor dem Kino auf dich.', ['Te', 'espero', 'delante', 'del', 'cine'], 'esperar a alguien = auf jemanden warten; te steht vor dem Verb. delante de + el → delante del.'),
  inv.mt(12, 'Ordne zu.', [['¡Hasta luego!', 'Bis später!'], ['¡Nos vemos!', 'Wir sehen uns!'], ['¡Cuánto tiempo!', 'Lange nicht gesehen!'], ['¡Bienvenidos!', 'Willkommen!'], ['¡Que lo pases bien!', 'Viel Spaß!']]),
];

/* ---------- a2-u11-transporte ---------- */
const tps = topic('a2-u11-transporte');
const TRANSPORTE: Exercise[] = [
  tps.ch(1, 'Eine Fahrkarte nur für die Hinfahrt ist …', ['un billete de ida', 'un billete de vuelta', 'un billete de ida y vuelta', 'un billete de regreso'], 0, 'de ida = einfach (nur hin); de ida y vuelta = hin und zurück.'),
  tps.ch(2, 'Compré el billete ___ internet.', ['por', 'para', 'con', 'de'], 0, 'por = über, durch (Mittel/Weg): por internet, por teléfono.'),
  tps.ch(3, 'Perdone, ¿el asiento 14B está libre? – No, lo siento, está ___.', ['ocupado', 'ocupada', 'libre', 'lleno'], 0, 'el asiento ist männlich → ocupado. Zustand → estar.'),
  tps.ch(4, 'Am Check-in: „Ich möchte den Koffer aufgeben.“', ['Quería facturar la maleta.', 'Quería recoger la maleta.', 'Quería perder la maleta.', 'Quería abrir la maleta.'], 0, 'facturar = (Gepäck) aufgeben; recoger = abholen.'),
  tps.ch(5, 'Im Zug: „Darf man hier sitzen?“ – ¿Se ___ sentar aquí?', ['puede', 'pueden', 'puedo', 'poder'], 0, 'Unpersönliches se + 3. Person Singular: se puede = man darf / man kann.'),
  tps.gp(6, 'Gracias ___ su ayuda. Este mapa es ___ usted, se lo regalo.', [['por'], ['para']], 'gracias por = danke für (Grund); para usted = für Sie (Empfänger).'),
  tps.gp(7, 'Perdone, ¿___ (saber, usted) si este tren ___ (parar) en Córdoba?', [['sabe'], ['para']], 'usted → sabe. parar = halten; „para“ ist hier ein Verb, keine Präposition!'),
  tps.gp(8, 'Quería cambiar mi billete ___ el martes, por favor.', [['para']], 'para + Zeitpunkt = für (einen Termin).', 'für'),
  tps.tr(9, 'Wie viel kostet eine Fahrkarte nach Granada?', [
    ...x(['¿Cuánto cuesta', '¿Cuánto vale'], ['un billete', 'un boleto', 'un pasaje'], ['a Granada?', 'para Granada?']),
  ], 'Fahrkarte = el billete (Spanien), el boleto / el pasaje (Lateinamerika). costar: o → ue.'),
  tps.tr(10, 'Wo kann ich ein Taxi nehmen?', ['¿Dónde puedo coger un taxi?', '¿Dónde puedo tomar un taxi?'], 'Verkehrsmittel nehmen: coger (Spanien) / tomar (Lateinamerika und Spanien).'),
  tps.od(11, 'Wo ist die Gepäckausgabe?', ['Dónde', 'está', 'la', 'recogida', 'de', 'equipajes'], 'la recogida de equipajes = die Gepäckausgabe. Ort → estar.'),
  tps.mt(12, 'Ordne zu.', [['la salida', 'die Abfahrt'], ['la llegada', 'die Ankunft'], ['el pasillo', 'der Gang'], ['la tarjeta de embarque', 'die Bordkarte'], ['el horario', 'der Fahrplan']]),
];

/* ---------- a2-u11b-imprevistos ---------- */
const imp = topic('a2-u11b-imprevistos');
const IMPREVISTOS: Exercise[] = [
  imp.ch(1, 'Welche Form ist das Imperfecto von „ir“ (nosotros)?', ['íbamos', 'fuimos', 'vamos', 'iremos'], 0, 'ir ist im Imperfecto unregelmäßig: iba, ibas, iba, íbamos, ibais, iban.'),
  imp.ch(2, 'Cuando era niño, cada verano ___ a la playa con mis abuelos.', ['iba', 'fui', 'voy', 'iré'], 0, 'Gewohnheit in der Vergangenheit (cada verano) → Imperfecto.'),
  imp.ch(3, '___ tres días que llegamos y todavía no tenemos la maleta.', ['Hace', 'Desde', 'Durante', 'Hay'], 0, 'Hace + Zeitraum + que … = Es ist … her, dass …'),
  imp.ch(4, 'Estaba durmiendo cuando de repente ___ el teléfono.', ['sonó', 'sonaba', 'suena', 'sonará'], 0, 'Laufende Handlung (estaba durmiendo) wird durch ein Ereignis unterbrochen → Indefinido: sonó.'),
  imp.ch(5, '„Se me rompió la maleta.“ bedeutet …', ['Mein Koffer ist kaputtgegangen.', 'Ich habe den Koffer verloren.', 'Ich habe den Koffer gepackt.', 'Mein Koffer war schwer.'], 0, 'se me + Verb drückt ein ungewolltes Missgeschick aus: se me rompió = (mir) ist kaputtgegangen.'),
  imp.gp(6, 'Ayer ___ (perder, yo) el móvil cuando ___ (estar, yo) en el metro.', [['perdí'], ['estaba']], 'Ereignis → Indefinido (perdí); Umstand / Situation → Imperfecto (estaba).'),
  imp.gp(7, 'No ___ (poder, nosotros) entrar en el museo porque ___ (estar) cerrado.', [['pudimos'], ['estaba']], 'poder → pudimos (unregelmäßig); der Grund als Zustand → estaba.'),
  imp.gp(8, '___ (hacer) mucho frío y no ___ (tener, yo) chaqueta, así que ___ (comprar, yo) una.', [['Hacía'], ['tenía'], ['compré']], 'Wetter und Umstände → Imperfecto (hacía, tenía); die Handlung als Folge → Indefinido (compré).'),
  imp.tr(9, 'Der Zug hatte zwei Stunden Verspätung.', [
    ...x(['El tren'], ['tuvo', 'tenía', 'traía', 'llegó con'], ['dos horas de retraso', 'un retraso de dos horas']),
  ], 'el retraso = die Verspätung; „llegar con retraso“ = verspätet ankommen.'),
  imp.tr(10, 'Wir standen drei Stunden lang im Stau.', [
    ...x(['Estuvimos'], ['(durante) tres horas en un atasco', 'en un atasco (durante) tres horas', 'atascados (durante) tres horas']),
    'Pasamos tres horas en un atasco',
  ], 'Abgeschlossener Zeitraum → Indefinido (estuvimos); durante kann wegfallen.'),
  imp.od(11, 'Als ich ankam, war das Hotel voll.', ['Cuando', 'llegué', 'el', 'hotel', 'estaba', 'lleno'], 'Ankunft = Ereignis (llegué), Zustand des Hotels = Hintergrund (estaba).'),
  imp.mt(12, 'Ordne zu.', [['el pasaporte', 'der Reisepass'], ['robar', 'stehlen'], ['la avería', 'die Panne'], ['la comisaría', 'die Polizeiwache'], ['la reclamación', 'die Beschwerde']]),
];

/* ---------- a2-u12-mercado ---------- */
const mer = topic('a2-u12-mercado');
const MERCADO: Exercise[] = [
  mer.ch(1, 'Wähle: ein Stück Käse', ['un trozo de queso', 'una lata de queso', 'un litro de queso', 'una docena de queso'], 0, 'un trozo de = ein Stück.'),
  mer.ch(2, 'Este melón pesa dos kilos y aquel pesa tres. Este es ___ grande que aquel.', ['menos', 'más', 'tan', 'mayor'], 0, 'menos + Adjektiv + que = weniger … als, hier: kleiner.'),
  mer.ch(3, 'Las uvas verdes son ___ dulces como las negras.', ['tan', 'tanto', 'más', 'como'], 0, 'Gleichheit: tan + Adjektiv + como = genauso … wie.'),
  mer.ch(4, '¿Y el pan? ¿___ compras tú? – Sí, yo ___ compro.', ['Lo / lo', 'Le / le', 'La / la', 'Los / los'], 0, 'el pan (m, Sg.) ist direktes Objekt → lo.'),
  mer.ch(5, '„Un cuarto de kilo“ sind …', ['250 Gramm', '400 Gramm', '25 Gramm', '4 Kilo'], 0, 'un cuarto = ein Viertel; un cuarto de kilo = 250 g.'),
  mer.gp(6, 'Aquí las patatas cuestan ___ que en el supermercado: solo un euro el kilo.', [['menos']], 'Verb + menos que = weniger als.', 'weniger'),
  mer.gp(7, 'Quería ___ litro de leche y un ___ de galletas.', [['un', 'medio'], ['paquete']], 'un litro / medio litro de …; un paquete de = eine Packung.'),
  mer.gp(8, 'Este aceite es el ___ (gut → der beste) del mercado, pero también es el más ___ (caro).', [['mejor'], ['caro']], 'Superlativ: el mejor (unregelmäßig), sonst el más + Adjektiv.'),
  mer.tr(9, 'Die Bananen sind reif. Ich nehme ein Kilo.', [
    ...x(['Los plátanos están maduros.', 'Las bananas están maduras.'], ['Me llevo un kilo', 'Quería un kilo', 'Póngame un kilo', 'Deme un kilo']),
  ], 'reif sein = estar maduro (Zustand). Banane = el plátano (Spanien) / la banana (Lateinamerika).'),
  mer.tr(10, 'Estos tomates son más caros que los de ayer.', [
    'Diese Tomaten sind teurer als die von gestern',
    'Die Tomaten hier sind teurer als die von gestern',
    'Diese Tomaten sind teurer als die gestern',
    'Diese Tomaten sind teurer als gestern',
  ], 'más + Adjektiv + que = Komparativ. los de ayer = die von gestern.', 'es-de'),
  mer.od(11, 'Wie viel kostet ein Kilo Äpfel?', ['Cuánto', 'cuesta', 'un', 'kilo', 'de', 'manzanas'], 'Mengenangabe + de + Nomen ohne Artikel.'),
  mer.mt(12, 'Ordne zu.', [['el gramo', 'das Gramm'], ['el litro', 'der Liter'], ['el paquete', 'die Packung'], ['la bolsa', 'die Tüte'], ['la barra de pan', 'das Stangenbrot']]),
];

/* ---------- a2-u12b-restaurante ---------- */
const res = topic('a2-u12b-restaurante');
const RESTAURANTE: Exercise[] = [
  res.ch(1, 'Der Kellner fragt zwei Gäste: „¿Qué ___ de beber?“', ['les pongo', 'les pone', 'me pongo', 'se ponen'], 0, '¿Qué les pongo? = Was darf ich Ihnen bringen? (les = Ihnen, Plural).'),
  res.ch(2, 'Welche Bewertung ist positiv? „Este restaurante me parece ___.“', ['estupendo', 'horrible', 'carísimo', 'aburrido'], 0, 'estupendo = großartig. parecer funktioniert wie gustar: me parece …'),
  res.ch(3, 'La carne está un poco ___: no la puedo cortar.', ['dura', 'blanda', 'dulce', 'tierna'], 0, 'dura = zäh, hart; tierna = zart.'),
  res.ch(4, 'Para mí, este restaurante es ___ que el italiano de la esquina.', ['peor', 'más malo', 'malísimo', 'menos'], 0, 'malo → peor (unregelmäßiger Komparativ).'),
  res.ch(5, '¿Me trae otra servilleta? – Sí, ahora mismo ___ traigo.', ['se la', 'le la', 'se lo', 'la se'], 0, 'le + la (la servilleta) → se la.'),
  res.gp(6, 'A mí ___ ___ (encantar) los postres de este sitio.', [['me'], ['encantan']], 'encantar wie gustar: me encantan + Plural (los postres).'),
  res.gp(7, 'Yo ___ (creer) que la sopa está muy salada, pero a Luis le ___ (parecer) perfecta.', [['creo'], ['parece']], 'Meinung: creo que …; parecer wie gustar: le parece + Singular.'),
  res.gp(8, 'Perdone, ¿nos ___ (traer, usted) la cuenta, por favor? – Claro, ahora ___ ___ traigo.', [['trae'], ['se'], ['la']], 'usted → trae. les + la (la cuenta) → se la.'),
  res.tr(9, 'Wie hat dir der Fisch geschmeckt?', [
    '¿Qué tal (estaba) el pescado?',
    '¿Te gustó el pescado?',
    '¿Te ha gustado el pescado?',
    '¿Qué te pareció el pescado?',
    '¿Qué te ha parecido el pescado?',
    '¿Estaba bueno el pescado?',
    '¿Estaba rico el pescado?',
  ], 'Nach einer Bewertung fragen: ¿Qué tal …? / ¿Qué te pareció …? / ¿Te gustó …?'),
  res.tr(10, 'Ich finde dieses Restaurant zu teuer.', [
    ...x(['Creo que', 'Me parece que', 'Pienso que', 'Opino que', 'Para mí,'], ['este restaurante es demasiado caro']),
    'Este restaurante me parece demasiado caro',
    'Encuentro este restaurante demasiado caro',
  ], 'Meinung äußern: creo que / me parece que … zu = demasiado.'),
  res.od(11, 'Was kostet das Tagesmenü?', ['Cuánto', 'cuesta', 'el', 'menú', 'del', 'día'], 'el menú del día = das Mittagsmenü zum Festpreis.'),
  res.mt(12, 'Ordne zu.', [['salado', 'salzig'], ['picante', 'scharf'], ['soso', 'fade'], ['dulce', 'süß'], ['amargo', 'bitter']]),
];

/** Zusatz-Aufgaben für die Erweiterungs-Einheiten (src/content/ext/a2.ts); Schlüssel = Lektions-ID */
export const POOL_EXT_A2: Record<string, Exercise[]> = {
  'a2-u9-trabajo': TRABAJO,
  'a2-u9b-entrevista': ENTREVISTA,
  'a2-u10-fiestas': FIESTAS,
  'a2-u10b-invitaciones': INVITACIONES,
  'a2-u11-transporte': TRANSPORTE,
  'a2-u11b-imprevistos': IMPREVISTOS,
  'a2-u12-mercado': MERCADO,
  'a2-u12b-restaurante': RESTAURANTE,
};
