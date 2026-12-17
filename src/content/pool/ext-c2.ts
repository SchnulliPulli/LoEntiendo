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

/* ---------- c2-u5-memoria ---------- */
const mem = topic('c2-u5-memoria');
const MEMORIA: Exercise[] = [
  mem.ch(1, 'Was bedeutet „pasar página“ in der Debatte um Erinnerungskultur?', ['einen Schlussstrich ziehen', 'ein Kapitel neu schreiben', 'Akten fälschen', 'die Geschichte nacherzählen'], 0, 'pasar página = das Vergangene hinter sich lassen, einen Schlussstrich ziehen.'),
  mem.ch(2, 'Welche Formulierung drückt die größte Gewissheit aus?', ['Cabe la posibilidad de que…', 'Es de suponer que…', 'Consta que…', 'Quizá…'], 2, '„Consta que…“ = es ist belegt/aktenkundig, dass … – die übrigen Formeln drücken nur Möglichkeit oder Vermutung aus.'),
  mem.ch(3, '„¿Cuántos presos habría en aquella cárcel?“ – Was drückt „habría“ hier aus?', ['eine Vermutung über die Vergangenheit', 'eine Bedingung', 'eine höfliche Bitte', 'eine Zukunft in der Vergangenheit'], 0, 'Condicional de probabilidad: Vermutung über Vergangenes („Wie viele Häftlinge mochten es wohl gewesen sein?“).'),
  mem.ch(4, 'Welcher Satz wirkt durch seine Wortstellung literarisch-gehoben?', ['Grises eran aquellos años de posguerra.', 'Aquellos años de posguerra eran grises.', 'Los años de posguerra eran grises.', 'Eran grises los años de posguerra, ¿no?'], 0, 'Hyperbaton: Das vorangestellte Prädikativ („Grises eran…“) ist ein typisches Stilmittel literarischer Prosa.'),
  mem.gp(5, 'A falta de registros completos, los historiadores estiman que las víctimas ___ (poder) superar las cien mil.', [['podrían', 'pudieron']], 'Vorsichtige Schätzung: Konditional der Vermutung (podrían); auch „pudieron“ ist möglich.', 'Vermutung'),
  mem.gp(6, 'Puede que los documentos ___ (destruirse) durante la guerra; lo cierto es que nadie los ___ (encontrar) desde entonces.', [['se destruyeran', 'se destruyesen', 'se hayan destruido'], ['ha encontrado']], 'Puede que + Subjuntivo (Vermutung); „lo cierto es que“ leitet eine Tatsache ein → Indikativ, mit „desde entonces“ im Perfecto.'),
  mem.gp(7, 'Las familias reclaman la ___ de las fosas para dar sepultura digna a sus muertos.', [['exhumación', 'apertura']], 'la exhumación = die Exhumierung (Öffnung von Gräbern); dar sepultura = bestatten.'),
  mem.gp(8, 'Apenas ___ (amanecer) cuando las tropas entraron en el pueblo.', [['había amanecido', 'hubo amanecido']], 'Apenas … cuando: Vorzeitigkeit → Pluscuamperfecto; das literarische Pretérito anterior (hubo amanecido) ist hier ebenfalls korrekt.'),
  mem.tr(9, 'Vermutlich wussten die Behörden davon.', [
    ...x(['Probablemente', 'Seguramente', 'Posiblemente'], ['las autoridades lo sabían', 'las autoridades estaban al tanto']),
    ...x(['Las autoridades'], ['probablemente', 'seguramente'], ['lo sabían', 'estaban al tanto']),
    'Las autoridades lo sabrían', 'Las autoridades debían de saberlo', 'Las autoridades debían de estar al tanto',
    ...x(['Es probable que las autoridades'], ['lo supieran', 'lo supiesen', 'estuvieran al tanto', 'estuviesen al tanto']),
  ], 'Vermutung über die Vergangenheit: Adverb + Imperfecto, Condicional de probabilidad (lo sabrían) oder deber de + Infinitiv.'),
  mem.tr(10, 'Das kollektive Gedächtnis ist nie neutral.', ['La memoria colectiva nunca es neutral', 'La memoria colectiva no es nunca neutral', 'La memoria colectiva jamás es neutral', 'La memoria colectiva no es jamás neutral'], 'la memoria colectiva = das kollektive Gedächtnis; doppelte Verneinung „no es nunca“ ist korrekt.'),
  mem.od(11, 'Man kann annehmen, dass viele Zeugen geschwiegen haben.', ['Cabe', 'suponer', 'que', 'muchos', 'testigos', 'guardaron', 'silencio'], 'cabe + Infinitiv = man kann …; guardar silencio = schweigen (gehoben).'),
  mem.mt(12, 'Ordne zu.', [['la posguerra', 'die Nachkriegszeit'], ['el testimonio', 'die Zeugenaussage'], ['la fosa común', 'das Massengrab'], ['la censura', 'die Zensur'], ['el bando', 'die Kriegspartei']]),
];

/* ---------- c2-u5b-transicion ---------- */
const tra = topic('c2-u5b-transicion');
const TRANSICION: Exercise[] = [
  tra.ch(1, '„La reforma pactada“ bezeichnet …', ['eine ausgehandelte Reform statt eines radikalen Bruchs', 'eine von außen auferlegte Reform', 'eine gescheiterte Reform', 'eine Reform per Dekret'], 0, 'Kern der Transición: reforma pactada (Verhandlung) statt ruptura (Bruch mit dem alten Regime).'),
  tra.ch(2, 'Vengan de donde ___, todos los ciudadanos son iguales ante la ley.', ['vengan', 'vienen', 'vinieran', 'vendrán'], 0, 'Reduplikativer Subjuntivo: Verb + Relativwort + dasselbe Verb im Subjuntivo = egal, woher …'),
  tra.ch(3, '„Fue un pacto de consenso, fue un pacto de renuncias, fue un pacto de miedo.“ – Welches Stilmittel liegt vor?', ['Anapher', 'Euphemismus', 'Litotes', 'Oxymoron'], 0, 'Anapher = Wiederholung derselben Wendung am Anfang aufeinanderfolgender Satzteile; sie steigert die Eindringlichkeit.'),
  tra.ch(4, '„El 23-F“ bezeichnet in Spanien …', ['den gescheiterten Putschversuch von 1981', 'das Verfassungsreferendum', 'die ersten freien Wahlen', 'den Tod Francos'], 0, 'Am 23. Februar 1981 stürmten Militärs das Parlament; der Putschversuch scheiterte.'),
  tra.gp(5, 'Lo ___ (mirar, tú) como lo ___ (mirar, tú), el Estado de las autonomías transformó el país.', [['mires'], ['mires']], 'Reduplikative Struktur „lo mires como lo mires“ = wie man es auch dreht und wendet.'),
  tra.gp(6, 'Gobierne quien ___, deberá respetar el marco constitucional.', [['gobierne']], '„Gobierne quien gobierne“ = egal, wer regiert (reduplikativer Subjuntivo).'),
  tra.gp(7, 'Los partidos renunciaron a parte de sus reivindicaciones ___ fin de que la democracia ___ (consolidarse).', [['a', 'con el'], ['se consolidara', 'se consolidase']], 'a fin de que / con el fin de que + Subjuntivo; Vergangenheit im Hauptsatz → Imperfecto de subjuntivo.'),
  tra.gp(8, 'Si bien es cierto que la amnistía ___ (permitir) liberar a los presos políticos, no lo es ___ que también protegió a los responsables de la represión.', [['permitió'], ['menos']], 'Rhetorische Konzession: „Si bien es cierto que …, no lo es menos que …“ = So richtig es ist, dass …, so richtig ist auch, dass …'),
  tra.tr(9, 'Wie dem auch sei, die Verfassung hat über vierzig Jahre überdauert.', x(['Sea como sea,', 'Sea como fuere,', 'Como quiera que sea,', 'Comoquiera que sea,'], ['la Constitución'], ['ha perdurado', 'ha durado', 'ha sobrevivido', 'se ha mantenido'], ['(durante) más de cuarenta años']), '„Sea como sea“ / gehoben „sea como fuere“ = wie dem auch sei.'),
  tra.tr(10, 'Quiérase o no, la Transición sigue siendo un referente.', x(['Ob man will oder nicht,', 'Ob man es will oder nicht,', 'Ob es einem gefällt oder nicht,'], ['die Transición', 'die Transition', 'der Übergang', 'der Übergang zur Demokratie'], ['ist nach wie vor', 'ist immer noch', 'ist noch immer', 'bleibt'], ['ein Bezugspunkt', 'ein Vorbild', 'ein Referenzpunkt', 'eine Referenz']), '„Quiérase o no“ = ob man will oder nicht; seguir siendo = nach wie vor sein.', 'es-de'),
  tra.od(11, 'Komme, was da wolle: Die Demokratie wird nicht zurückweichen.', ['Venga', 'lo', 'que', 'venga', 'la', 'democracia', 'no', 'retrocederá'], '„Venga lo que venga“ = komme, was wolle (reduplikativer Subjuntivo).'),
  tra.mt(12, 'Ordne zu.', [['el consenso', 'der Konsens'], ['la amnistía', 'die Amnestie'], ['las Cortes Constituyentes', 'die verfassunggebende Versammlung'], ['el referéndum', 'die Volksabstimmung'], ['la ruptura', 'der Bruch']]),
];

/* ---------- c2-u6-registro ---------- */
const rcu = topic('c2-u6-registro');
const REGISTRO_CULTO: Exercise[] = [
  rcu.ch(1, '„Un trabajo ímprobo“ ist …', ['eine äußerst mühsame Arbeit', 'eine unehrliche Arbeit', 'eine unnötige Arbeit', 'eine unbezahlte Arbeit'], 0, 'ímprobo = übermäßig, enorm anstrengend (meist mit esfuerzo, trabajo, tarea).'),
  rcu.ch(2, '„El informe adolece ___ graves carencias.“', ['de', 'en', 'con', 'a'], 0, 'adolecer de = an etwas kranken, einen Mangel aufweisen. Achtung: adolecer heißt nicht einfach „fehlen“ (carecer).'),
  rcu.ch(3, '„Departir con alguien“ bedeutet …', ['sich mit jemandem unterhalten', 'sich von jemandem trennen', 'mit jemandem teilen', 'jemanden verabschieden'], 0, 'departir (gehoben) = sich unterhalten, plaudern – nicht mit partir verwechseln.'),
  rcu.ch(4, 'Welcher Satz enthält einen Dequeísmo (normwidriges „de que“)?', ['Pienso de que tienes razón.', 'Me alegro de que hayas venido.', 'Estoy convencido de que llegará.', 'Me acuerdo de que llovía.'], 0, 'pensar que ohne „de“. alegrarse de, estar convencido de und acordarse de verlangen dagegen „de que“.'),
  rcu.gp(5, 'Una mejor formación del profesorado redundará ___ beneficio de todos.', [['en']], 'redundar en algo = sich auf etwas auswirken, einer Sache zugutekommen.'),
  rcu.gp(6, 'El testigo incurrió ___ contradicciones, y la jueza hizo hincapié ___ ellas en la sentencia.', [['en'], ['en']], 'incurrir en (un error, una contradicción) = in etwas verfallen; hacer hincapié en = etwas betonen.'),
  rcu.gp(7, 'Es una costumbre tan ___ que nadie se atreve a cuestionarla.', [['inveterada', 'arraigada', 'enraizada']], 'inveterado = alteingesessen, tief eingewurzelt (gehoben); neutral: arraigado.', 'alteingewurzelt'),
  rcu.gp(8, 'El director se mostró ___ a aceptar cualquier cambio en el protocolo.', [['reacio', 'renuente', 'remiso']], 'reacio / renuente a + Infinitiv = abgeneigt, etwas zu tun.', 'abgeneigt'),
  rcu.tr(9, 'Er setzte sich für einen offenen Dialog ein.', x(['Abogó por', 'Abogaba por', 'Ha abogado por', 'Apostó por', 'Se pronunció a favor de', 'Defendió', 'Propugnó'], ['un diálogo abierto']), 'abogar por algo = sich für etwas einsetzen (gehoben); propugnar = befürworten.'),
  rcu.tr(10, 'Der Erfolg des Projekts beruht auf der Ausdauer des Teams.', x(['El éxito del proyecto'], ['radica en', 'reside en', 'se basa en', 'descansa en', 'se debe a'], ['la constancia', 'la perseverancia', 'la tenacidad'], ['del equipo']), 'radicar en / residir en = in etwas begründet liegen (gehobener als „se basa en“).'),
  rcu.od(11, 'Der Vortrag war so abstrus, dass niemand ihn verstand.', ['La', 'conferencia', 'fue', 'tan', 'abstrusa', 'que', 'nadie', 'la', 'entendió'], 'abstruso = schwer verständlich, verworren; tan … que = so …, dass.'),
  rcu.mt(12, 'Ordne zu.', [['ecuánime', 'unparteiisch, ausgeglichen'], ['proclive a', 'geneigt zu'], ['ufano', 'selbstzufrieden, stolz'], ['conspicuo', 'herausragend, angesehen'], ['perspicaz', 'scharfsinnig']]),
];

/* ---------- c2-u6b-refranero ---------- */
const ref = topic('c2-u6b-refranero');
const REFRANERO: Exercise[] = [
  ref.ch(1, '„Meter la pata“ bedeutet …', ['ins Fettnäpfchen treten', 'jemandem ein Bein stellen', 'sich beeilen', 'davonlaufen'], 0, 'meter la pata = einen Fauxpas begehen, ins Fettnäpfchen treten.'),
  ref.ch(2, 'Jemand kommt eine Stunde zu spät, und du sagst: „¡Vaya, qué puntual!“ Was ist gemeint?', ['Ironische Kritik an der Verspätung', 'Ein ehrliches Lob', 'Eine Frage nach der Uhrzeit', 'Eine Entschuldigung'], 0, 'Ironie: Das Gesagte ist das Gegenteil des Gemeinten; Kontext und Intonation machen die Kritik deutlich.'),
  ref.ch(3, 'Jemand beschwert sich über ein Geschenk. Welches Sprichwort passt?', ['A caballo regalado no le mires el diente.', 'Más vale pájaro en mano que ciento volando.', 'Al que madruga, Dios le ayuda.', 'Dime con quién andas y te diré quién eres.'], 0, '„Einem geschenkten Gaul schaut man nicht ins Maul.“'),
  ref.ch(4, '„No tiene pelos en la lengua.“ bedeutet …', ['Sie nimmt kein Blatt vor den Mund.', 'Sie ist sprachlos.', 'Sie lügt ständig.', 'Sie spricht undeutlich.'], 0, 'no tener pelos en la lengua = offen und direkt sagen, was man denkt.'),
  ref.gp(5, 'Ese reloj era falso: en la tienda le dieron gato por ___.', [['liebre']], 'dar gato por liebre = jemanden übers Ohr hauen, minderwertige Ware als gute verkaufen.'),
  ref.gp(6, 'No le busques tres ___ al ___: la explicación es muy sencilla.', [['pies'], ['gato']], 'buscarle tres pies al gato = Probleme suchen, wo keine sind; die Dinge unnötig verkomplizieren.'),
  ref.gp(7, 'Cuando le preguntaron por el dinero, se hizo el ___ y cambió de tema.', [['sueco', 'loco', 'tonto', 'despistado']], 'hacerse el sueco / el loco / el tonto = sich dumm stellen, so tun, als verstehe man nicht.'),
  ref.gp(8, 'Estoy hasta la ___ de tantas reuniones inútiles.', [['coronilla', 'gorra']], 'estar hasta la coronilla (umgangssprachlich auch: hasta la gorra; mit Plural: hasta las narices) = die Nase voll haben.'),
  ref.tr(9, 'Das war ein Kinderspiel.', x(['Fue', 'Era', 'Ha sido'], ['pan comido', 'coser y cantar', 'un juego de niños']), 'ser pan comido / ser coser y cantar = ganz einfach sein.'),
  ref.tr(10, 'Du nimmst mich auf den Arm, oder?', [
    ...x(['Me estás tomando el pelo,', 'Me tomas el pelo,', 'Me estás vacilando,'], ['¿no?', '¿verdad?']),
    '¿Me estás tomando el pelo?', '¿Me tomas el pelo?',
  ], 'tomar el pelo a alguien = jemanden auf den Arm nehmen; in Spanien umgangssprachlich auch „vacilar a alguien“.'),
  ref.od(11, 'Reden ist Silber, Schweigen ist Gold. (wörtl.: In einen geschlossenen Mund fliegen keine Fliegen.)', ['En', 'boca', 'cerrada', 'no', 'entran', 'moscas'], 'Sprichwort: Wer schweigt, kann nichts Falsches sagen.'),
  ref.mt(12, 'Ordne zu.', [['estar en las nubes', 'mit den Gedanken woanders sein'], ['costar un ojo de la cara', 'ein Vermögen kosten'], ['ponerse las pilas', 'sich ranhalten'], ['quedarse de piedra', 'wie versteinert sein'], ['irse de la lengua', 'sich verplappern']]),
];

/** Zusatz-Aufgaben für die Erweiterungs-Einheiten (src/content/ext/c2.ts); Schlüssel = Lektions-ID */
export const POOL_EXT_C2: Record<string, Exercise[]> = {
  'c2-u5-memoria': MEMORIA,
  'c2-u5b-transicion': TRANSICION,
  'c2-u6-registro': REGISTRO_CULTO,
  'c2-u6b-refranero': REFRANERO,
};
