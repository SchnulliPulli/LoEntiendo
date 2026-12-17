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

/* ---------- b2-u7-caracter ---------- */
const car = topic('b2-u7-caracter');
const CARACTER: Exercise[] = [
  car.ch(1, 'Esta paella ___ riquísima, ¿quién la ha hecho?', ['es', 'está'], 1, '„estar rico“ = lecker sein (Geschmack im Moment); „ser rico“ = reich sein.'),
  car.ch(2, 'Mi jefe ___ muy atento: siempre se acuerda de mi cumpleaños.', ['es', 'está'], 0, '„ser atento“ = aufmerksam, zuvorkommend (Charakter); „estar atento“ = aufpassen.'),
  car.ch(3, 'Con la edad, mi tío ___ muy cascarrabias.', ['se ha vuelto', 'se ha puesto', 'se ha hecho', 'se ha quedado'], 0, 'Allmähliche, ungewollte Charakterveränderung → volverse. „cascarrabias“ = griesgrämig, Brummbär.'),
  car.ch(4, 'Tras muchos años de esfuerzo, ___ director de la empresa.', ['llegó a ser', 'se puso', 'se volvió', 'se quedó'], 0, '„llegar a ser“ = es (nach einem langen Weg) zu etwas bringen.'),
  car.gp(5, 'Hoy no hay nada que hacer y los niños ___ aburridísimos.', [['están']], '„estar aburrido“ = sich langweilen; „ser aburrido“ = langweilig sein.', 'ser oder estar?'),
  car.gp(6, 'La reunión de vecinos ___ en el aula 3 a las siete.', [['es']], 'Ort und Zeit von Ereignissen werden mit „ser“ angegeben (= stattfinden).', 'ser oder estar?'),
  car.gp(7, 'Al enterarse de la noticia, se ___ pálido y se ___ sin palabras.', [['puso'], ['quedó']], 'ponerse: plötzliche, vorübergehende Veränderung; quedarse: Endzustand (sprachlos, blind, allein …).'),
  car.gp(8, 'Mi abuela ___ ciega a los ochenta años.', [['se quedó']], '„quedarse“ + Adjektiv: bleibender Zustand als Ergebnis, oft ein Verlust (quedarse ciego, sordo, viudo).'),
  car.tr(9, 'Mein Bruder ist sehr schüchtern, aber heute ist er sehr gesprächig.', x(['(Mi hermano) es muy tímido, pero hoy está muy'], ['hablador', 'conversador', 'comunicativo']), 'Charakter → ser; momentanes Verhalten → estar.'),
  car.tr(10, 'Sie ist Ärztin geworden, weil sie den Menschen helfen wollte.', x(['(Ella) se hizo'], ['médica', 'doctora'], ['porque quería ayudar a'], ['la gente', 'las personas', 'los demás']), '„hacerse“ + Beruf: Veränderung durch eigenen Willen und Einsatz.'),
  car.od(11, 'Meine Nachbarin ist sehr großzügig, aber heute ist sie schlecht gelaunt.', ['Mi', 'vecina', 'es', 'muy', 'generosa', 'pero', 'hoy', 'está', 'de', 'mal', 'humor'], 'Eigenschaft → ser; vorübergehende Laune → „estar de mal humor“.'),
  car.mt(12, 'ser oder estar? Ordne die Bedeutung zu.', [['ser malo', 'böse sein'], ['estar malo', 'krank sein'], ['ser vivo', 'aufgeweckt sein'], ['estar vivo', 'am Leben sein']], 'Viele Adjektive ändern ihre Bedeutung je nach ser oder estar.'),
];

/* ---------- b2-u7b-convivencia ---------- */
const con = topic('b2-u7b-convivencia');
const CONVIVENCIA: Exercise[] = [
  con.ch(1, 'Mi compañero: „Cierra la puerta al salir.“ → Me dijo que ___ la puerta al salir.', ['cerrara', 'cerraba', 'cierro', 'cerraría'], 0, 'Imperativ in der indirekten Rede der Vergangenheit → Subjuntivo imperfecto.'),
  con.ch(2, 'Luis: „Ayer discutí con mi compañero.“ → Luis contó que ___ había discutido con su compañero.', ['el día anterior', 'al día siguiente', 'esta semana', 'mañana'], 0, '„ayer“ wird in der indirekten Rede zu „el día anterior“; Indefinido → Pluscuamperfecto.'),
  con.ch(3, 'Después de la pelea, los dos compañeros de piso hicieron ___.', ['las paces', 'la paz', 'paces', 'una paz'], 0, '„hacer las paces“ = sich versöhnen.'),
  con.ch(4, 'Mi hermana: „¿Me prestas tu cargador?“ → Mi hermana me preguntó si le ___ mi cargador.', ['presto', 'prestaba', 'prestara', 'prestaré'], 1, 'Indirekte Ja/Nein-Frage mit si; Presente → Imperfecto.'),
  con.ch(5, '„Estoy hasta las narices de tus excusas.“ bedeutet …', ['Ich habe die Nase voll von deinen Ausreden.', 'Ich glaube deine Ausreden.', 'Ich rieche deine Ausreden.', 'Ich verstehe deine Ausreden.'], 0, '„estar hasta las narices de algo“ = die Nase voll haben (umgangssprachlich).'),
  con.gp(6, 'Mi compañero: „Nunca he dejado la puerta abierta.“ → Mi compañero insistió en que nunca ___ ___ la puerta abierta.', [['había'], ['dejado']], 'Pretérito perfecto → Pluscuamperfecto. „insistir en que“ + Indikativ, wenn etwas behauptet wird.'),
  con.gp(7, 'Raquel: „¿Dónde está mi taza?“ → Raquel preguntó dónde ___ su taza.', [['estaba']], 'Indirekte W-Frage: Fragewort bleibt (mit Akzent), Presente → Imperfecto.'),
  con.gp(8, 'Cuando le pregunté por el dinero que me debía, se hizo el ___.', [['sueco', 'loco', 'tonto']], '„hacerse el sueco / el loco / el tonto“ = sich dumm stellen, so tun, als ob man nichts wüsste.'),
  con.tr(9, 'Sie fragte mich, ob ich am nächsten Tag Zeit hätte.', [
    ...x(['(Ella) me preguntó si'], ['tenía', 'tendría'], ['tiempo al día siguiente']),
    ...x(['(Ella) me preguntó si al día siguiente'], ['tenía', 'tendría'], ['tiempo']),
  ], 'Indirekte Ja/Nein-Frage mit si; „mañana“ → „al día siguiente“.'),
  con.tr(10, 'Mi compañera de piso me echó en cara que nunca limpiaba el baño.', x(['Meine Mitbewohnerin'], ['warf mir vor,', 'hat mir vorgeworfen,'], ['dass ich'], ['nie das Bad', 'das Bad nie', 'nie das Badezimmer', 'das Badezimmer nie'], ['putze', 'putzte', 'putzen würde', 'sauber mache', 'sauber machte']), '„echar en cara a alguien“ = jemandem etwas vorwerfen.', 'es-de'),
  con.od(11, 'Er versprach mir, dass er nicht wieder zu spät kommen würde.', ['Me', 'prometió', 'que', 'no', 'volvería', 'a', 'llegar', 'tarde'], 'Zukunft aus Sicht der Vergangenheit → Condicional; „volver a + Infinitiv“ = wieder tun.'),
  con.mt(12, 'Ordne die Wendungen zu.', [['dar la razón a alguien', 'jemandem recht geben'], ['meter la pata', 'ins Fettnäpfchen treten'], ['no dar su brazo a torcer', 'nicht nachgeben'], ['ir al grano', 'zur Sache kommen']], 'Nützliche Wendungen für Streit und Versöhnung im Alltag.'),
];

/* ---------- b2-u8-vivienda ---------- */
const viv = topic('b2-u8-vivienda');
const VIVIENDA: Exercise[] = [
  viv.ch(1, 'Vivo en un piso que ___ unas vistas preciosas al mar.', ['tiene', 'tenga', 'tuviera', 'tendría'], 0, 'Bekanntes, existierendes Bezugswort → Relativsatz im Indikativ.'),
  viv.ch(2, 'No hay ningún piso en este barrio que ___ menos de mil euros.', ['cuesta', 'cueste', 'costará', 'costaba'], 1, 'Verneintes Bezugswort (no hay ningún …) → Relativsatz im Subjuntivo.'),
  viv.ch(3, 'Hasta que no ___ la fianza, no te daremos las llaves.', ['pagas', 'pagues', 'pagarás', 'pagaste'], 1, '„hasta que“ mit Zukunftsbezug → Subjuntivo. „la fianza“ = die Kaution.'),
  viv.ch(4, 'Das Geld, das man beim Einzug als Sicherheit hinterlegt, heißt …', ['la fianza', 'la hipoteca', 'la comunidad', 'el recibo'], 0, '„la fianza“ = die Kaution; „la hipoteca“ = die Hypothek.'),
  viv.ch(5, 'Te dejo las llaves para que ___ regar las plantas mientras estoy fuera.', ['puedes', 'puedas', 'podrás', 'pudieras'], 1, '„para que“ + Subjuntivo; Hauptsatz im Präsens → Subjuntivo presente.'),
  viv.gp(6, 'Cuando ___ (terminar) las obras, podremos mudarnos.', [['terminen']], '„cuando“ mit Zukunftsbezug → Subjuntivo.'),
  viv.gp(7, 'Mientras ___ (vivir, tú) en mi casa, ___ (tener, tú) que respetar las normas.', [['vivas'], ['tendrás', 'tienes']], '„mientras“ mit Zukunftsbezug (= solange) → Subjuntivo; im Hauptsatz Futur oder Präsens.'),
  viv.gp(8, 'Firmamos la hipoteca después de que el banco nos ___ (conceder) el préstamo.', [['concediera', 'concediese']], '„después de que“ steht meist mit Subjuntivo; Vergangenheit → Subjuntivo imperfecto.'),
  viv.tr(9, 'Ich werde dich anrufen, wenn ich in der neuen Wohnung bin.', x(['Te llamaré', 'Te voy a llamar', 'Voy a llamarte'], ['cuando esté en'], ['el piso nuevo', 'el nuevo piso', 'la casa nueva', 'la nueva casa', 'el apartamento nuevo', 'el nuevo apartamento']), '„cuando“ mit Zukunftsbezug → Subjuntivo (esté).'),
  viv.tr(10, 'Wir haben eine kleinere Wohnung gemietet, um Geld zu sparen.', x(['Hemos alquilado', 'Alquilamos'], ['un piso', 'un apartamento'], ['más pequeño'], ['para ahorrar dinero', 'para poder ahorrar dinero', 'para ahorrar']), 'Gleiches Subjekt → „para“ + Infinitiv (nicht „para que“).'),
  viv.od(11, 'Wir ziehen nicht um, bevor die Kinder das Schuljahr beenden.', ['No', 'nos', 'mudaremos', 'antes', 'de', 'que', 'los', 'niños', 'terminen', 'el', 'curso'], '„antes de que“ steht immer mit Subjuntivo.'),
  viv.mt(12, 'Ordne zu.', [['el casero', 'der Vermieter'], ['el contrato de alquiler', 'der Mietvertrag'], ['la hipoteca', 'die Hypothek'], ['los gastos de comunidad', 'die Hausgeldkosten'], ['amueblado', 'möbliert']], 'Wortschatz rund um Miete und Kauf.'),
];

/* ---------- b2-u8b-ciudad ---------- */
const ciu = topic('b2-u8b-ciudad');
const CIUDAD: Exercise[] = [
  ciu.ch(1, 'Los nuevos carriles bici ___ diseñados por un equipo de arquitectos holandeses.', ['fueron', 'estuvieron', 'se', 'han'], 0, 'Vorgangspassiv: ser + Partizip (angeglichen) + por (Urheber).'),
  ciu.ch(2, 'Se ___ al tráfico varias calles del centro.', ['ha cerrado', 'han cerrado', 'cerró', 'está cerrado'], 1, 'Pasiva refleja: Das Verb richtet sich nach dem Subjekt „varias calles“ (Plural).'),
  ciu.ch(3, 'El mercado del barrio ha cerrado ___ la falta de clientes.', ['debido a', 'ya que', 'así que', 'como'], 0, '„debido a“ + Nomen; „ya que“ und „como“ verlangen einen ganzen Satz.'),
  ciu.ch(4, 'El alquiler en el centro es carísimo, ___ me mudaré a las afueras.', ['así que', 'ya que', 'puesto que', 'como'], 0, '„así que“ (= also, deshalb) leitet eine Folge ein; die anderen nennen einen Grund.'),
  ciu.ch(5, '„las afueras“ bedeutet …', ['die Außenbezirke', 'die Innenstadt', 'die Fußgängerzone', 'die Hauptstraße'], 0, '„vivir en las afueras“ = am Stadtrand wohnen.'),
  ciu.gp(6, 'La antigua fábrica ___ ___ (transformar) en un centro cultural en 2019.', [['fue'], ['transformada']], 'Vorgangspassiv: ser + Partizip; das Partizip richtet sich nach „la fábrica“ (f. Sg.).'),
  ciu.gp(7, '___ que los vecinos protestaron, se paralizaron las obras.', [['Puesto', 'Ya', 'Dado']], '„Puesto que / Ya que / Dado que“ = da, weil (Grund).', 'Kausalkonjunktion'),
  ciu.gp(8, 'El barrio está ___ bien comunicado ___ todo el mundo quiere vivir allí.', [['tan'], ['que']], '„tan + Adjektiv/Adverb + que“ drückt eine Folge aus.'),
  ciu.tr(9, 'Die Fußgängerzone wurde letztes Jahr erweitert.', ['La zona peatonal fue ampliada el año pasado', 'El año pasado la zona peatonal fue ampliada', 'La zona peatonal se amplió el año pasado', 'El año pasado se amplió la zona peatonal', 'Se amplió la zona peatonal el año pasado'], 'Passiv mit ser + Partizip oder pasiva refleja (se amplió).'),
  ciu.tr(10, 'Da es keine Parkplätze gibt, fahren wir mit dem Fahrrad.', x(['Como', 'Ya que', 'Puesto que', 'Dado que'], ['no hay'], ['aparcamiento,', 'aparcamientos,', 'plazas de aparcamiento,', 'sitio para aparcar,', 'estacionamiento,'], ['vamos en'], ['bicicleta', 'bici']), 'Vorangestellter Grund → „como“ (oder ya que / puesto que / dado que).'),
  ciu.od(11, 'Der Verein wurde von den Anwohnern des Viertels gegründet.', ['La', 'asociación', 'fue', 'fundada', 'por', 'los', 'vecinos', 'del', 'barrio'], 'Vorgangspassiv: ser + Partizip (fundada, angeglichen an „la asociación“) + por.'),
  ciu.mt(12, 'Ordne zu.', [['el carril bici', 'der Radweg'], ['el transporte público', 'der öffentliche Nahverkehr'], ['la zona verde', 'die Grünfläche'], ['el solar', 'das Baugrundstück'], ['el atasco', 'der Stau']], 'Wortschatz zur Stadtentwicklung.'),
];

/* ---------- b2-u9-imprevistos ---------- */
const imp = topic('b2-u9-imprevistos');
const IMPREVISTOS: Exercise[] = [
  imp.ch(1, 'A Laura ___ las gafas de sol en la playa.', ['se le quedaron', 'se la quedaron', 'le se quedaron', 'se quedó'], 0, 'Se accidental: se + indirektes Objektpronomen (le = Laura) + Verb im Plural (las gafas).'),
  imp.ch(2, '— ¿Por qué hay tanta cola en el control? — No sé, ___ algún problema con el escáner.', ['habrá', 'hay', 'haya', 'hubiera'], 0, 'Vermutung über die Gegenwart → Futuro simple.'),
  imp.ch(3, 'Cuando llegamos al hotel eran las dos de la madrugada; el recepcionista ___ medio dormido.', ['estaría', 'estará', 'esté', 'está'], 0, 'Vermutung über die Vergangenheit → Condicional simple.'),
  imp.ch(4, 'Se me ___ las pilas de la cámara justo en el mejor momento.', ['acabó', 'acabaron', 'acabé', 'acabaste'], 1, 'Se accidental: Das Verb richtet sich nach „las pilas“ (Plural), nicht nach der Person.'),
  imp.gp(5, '¡Cuidado, que se te ___ (caer) las gafas!', [['caen', 'van a caer']], 'Se accidental im Präsens; Subjekt ist „las gafas“ → Plural.'),
  imp.gp(6, 'A nosotros se ___ ___ (estropear) el aire acondicionado del coche en pleno agosto.', [['nos'], ['estropeó', 'ha estropeado']], 'Se accidental: „se nos“ + Verb im Singular (el aire acondicionado).'),
  imp.gp(7, 'El vuelo sale a las ocho y ya son las ocho y cuarto. ___ (haber) algún retraso.', [['Habrá']], 'Vermutung über die Gegenwart → Futuro simple: „Habrá algún retraso“ = Es gibt wohl eine Verspätung.'),
  imp.gp(8, 'Tienes una llamada perdida de un número desconocido. ¿Quién te ___ ___ (llamar)?', [['habrá'], ['llamado']], 'Vermutung über gerade Vergangenes → Futuro perfecto.'),
  imp.tr(9, 'Uns ist unterwegs das Benzin ausgegangen.', x(['Se nos'], ['acabó', 'ha acabado', 'terminó', 'ha terminado'], ['la gasolina', 'la nafta'], ['por el camino', 'en el camino', 'de camino', 'durante el viaje']), 'Se accidental: „se nos acabó“ = uns ist … ausgegangen.'),
  imp.tr(10, 'Er wird wohl den Bus verpasst haben.', [
    ...x(['(Él) habrá perdido'], ['el autobús', 'el bus', 'el camión']),
    ...x(['Se le habrá escapado'], ['el autobús', 'el bus']),
  ], 'Vermutung über Vergangenes mit Gegenwartsbezug → Futuro perfecto.'),
  imp.od(11, 'Mir ist am Flughafen der Koffer kaputtgegangen.', ['Se', 'me', 'rompió', 'la', 'maleta', 'en', 'el', 'aeropuerto'], 'Se accidental: Reihenfolge immer se + me + Verb.'),
  imp.mt(12, 'Ordne zu.', [['perder el vuelo', 'den Flug verpassen'], ['facturar el equipaje', 'das Gepäck aufgeben'], ['la tarjeta de embarque', 'die Bordkarte'], ['el retraso', 'die Verspätung'], ['la consigna', 'die Gepäckaufbewahrung']], 'Wortschatz für Flughafen und Reise.'),
];

/* ---------- b2-u9b-reclamaciones ---------- */
const rec = topic('b2-u9b-reclamaciones');
const RECLAMACIONES: Exercise[] = [
  rec.ch(1, 'Si ___ la hoja de reclamaciones, el hotel tendrá que responder en un plazo de un mes.', ['rellenas', 'rellenaras', 'rellenes', 'rellenarías'], 0, 'Realer Bedingungssatz: si + Presente, Hauptsatz im Futur.'),
  rec.ch(2, 'Si ___ tanto turismo de masas, las ciudades serían más habitables.', ['no hubiera', 'no hay', 'no habría', 'no haya'], 0, 'Irreale Gegenwart: si + Subjuntivo imperfecto, Hauptsatz im Condicional.'),
  rec.ch(3, 'Exigimos una compensación ___ el vuelo llegó con seis horas de retraso.', ['ya que', 'a no ser que', 'con tal de que', 'siempre que'], 0, '„ya que“ nennt einen Grund (+ Indikativ); die anderen sind Bedingungskonjunktionen mit Subjuntivo.'),
  rec.ch(4, 'Te habría avisado ___ que el hotel estaba tan lejos del centro.', ['de haber sabido', 'de saber', 'si sabría', 'si sabía'], 0, '„de + haber + Partizip“ ersetzt einen irrealen si-Satz der Vergangenheit.'),
  rec.ch(5, 'Wenn eine Fluggesellschaft mehr Tickets verkauft, als es Sitze gibt, spricht man von …', ['la sobreventa', 'la escala', 'el trasbordo', 'la facturación'], 0, '„la sobreventa“ (auch „el overbooking“) = Überbuchung.'),
  rec.gp(6, 'Si ___ (viajar, nosotros) en temporada baja, ahorraríamos mucho dinero.', [['viajáramos', 'viajásemos']], 'Hypothetische Bedingung: si + Subjuntivo imperfecto.'),
  rec.gp(7, 'Si el hotel no nos ___ (cambiar) de habitación, ___ (pedir, nosotros) la hoja de reclamaciones.', [['cambia'], ['pediremos', 'vamos a pedir']], 'Realer Bedingungssatz: si + Presente (nie Subjuntivo presente), Hauptsatz im Futur.'),
  rec.gp(8, 'No habríamos perdido la conexión si el primer vuelo no ___ ___ (salir) con retraso.', [['hubiera', 'hubiese'], ['salido']], 'Irreale Vergangenheit: si + Pluscuamperfecto de subjuntivo.'),
  rec.tr(9, 'Wenn das Zimmer nicht sauber ist, beschweren Sie sich an der Rezeption.', x(['Si la habitación no está limpia,'], ['quéjese', 'reclame'], ['en (la) recepción']), 'Realer Bedingungssatz + Imperativ (usted): quéjese / reclame.'),
  rec.tr(10, 'Si todos viajáramos de forma más sostenible, el planeta nos lo agradecería.', x(['Wenn wir alle nachhaltiger'], ['reisen würden,', 'reisten,'], ['würde der Planet es uns danken', 'würde es uns der Planet danken', 'würde uns der Planet danken', 'würde uns der Planet dafür danken', 'wäre uns der Planet dankbar']), 'Irreale Gegenwart: si + Subjuntivo imperfecto + Condicional.', 'es-de'),
  rec.od(11, 'Wenn ich du wäre, würde ich eine Beschwerde einreichen.', ['Si', 'yo', 'fuera', 'tú', 'pondría', 'una', 'reclamación'], 'Ratschlag mit irrealem Bedingungssatz: si yo fuera tú … + Condicional.'),
  rec.mt(12, 'Ordne zu.', [['la hoja de reclamaciones', 'das Beschwerdeformular'], ['la indemnización', 'die Entschädigung'], ['el turismo sostenible', 'der nachhaltige Tourismus'], ['la huella de carbono', 'der CO₂-Fußabdruck'], ['la agencia de viajes', 'das Reisebüro']], 'Wortschatz zu Reklamationen und verantwortungsvollem Reisen.'),
];

/** Zusatz-Aufgaben für die Erweiterungs-Einheiten (src/content/ext/b2.ts); Schlüssel = Lektions-ID */
export const POOL_EXT_B2: Record<string, Exercise[]> = {
  'b2-u7-caracter': CARACTER,
  'b2-u7b-convivencia': CONVIVENCIA,
  'b2-u8-vivienda': VIVIENDA,
  'b2-u8b-ciudad': CIUDAD,
  'b2-u9-imprevistos': IMPREVISTOS,
  'b2-u9b-reclamaciones': RECLAMACIONES,
};
