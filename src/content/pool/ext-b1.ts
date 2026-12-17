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

/* ---------- b1-u10-viaje ---------- */
const via = topic('b1-u10-viaje');
const VIAJE: Exercise[] = [
  via.ch(1, '„El billete sencillo“ ist …', ['die einfache Fahrkarte (nur Hinfahrt)', 'die Rückfahrkarte', 'die Monatskarte', 'die Platzreservierung'], 0, 'sencillo = einfach; Gegenteil: el billete de ida y vuelta. In Lateinamerika sagt man meist el boleto (de ida).'),
  via.ch(2, 'Si ___ prisa, coge un taxi en lugar del autobús.', ['tienes', 'tengas', 'tendrás', 'tuvieras'], 0, 'Reale Bedingung: si + Präsens; im Hauptsatz kann auch ein Imperativ stehen (coge).'),
  via.ch(3, 'Wo kaufst du am Bahnhof eine Fahrkarte?', ['en la taquilla', 'en el andén', 'en la vía', 'en el peaje'], 0, 'la taquilla = der Fahrkartenschalter (auch im Kino oder Stadion).'),
  via.ch(4, 'Si ___ el vuelo, la aerolínea te devuelve el dinero.', ['cancelan', 'cancelen', 'cancelarán', 'cancelaran'], 0, 'Allgemein gültige Regel: si + Präsens, Hauptsatz im Präsens. Nach si steht nie Futur oder Subjuntivo presente.'),
  via.ch(5, '„Bajarse del tren“ bedeutet …', ['aus dem Zug aussteigen', 'in den Zug einsteigen', 'den Zug verpassen', 'mit dem Zug fahren'], 0, 'bajarse de = aussteigen; subirse a = einsteigen.'),
  via.gp(6, 'Si ___ (salir, nosotros) temprano, ___ (evitar, nosotros) el atasco.', [['salimos'], ['evitaremos', 'evitamos']], 'si + Präsens (salimos) → Hauptsatz im Futur oder Präsens.'),
  via.gp(7, 'Me quedé sin gasolina y tuve que ir andando a la ___ más cercana.', [['gasolinera']], 'la gasolinera = die Tankstelle; quedarse sin gasolina = kein Benzin mehr haben.', 'Tankstelle'),
  via.gp(8, 'Si no ___ (reservar, tú) el asiento con antelación, quizá ___ (tener, tú) que viajar de pie.', [['reservas'], ['tendrás', 'tienes']], 'si + Präsens → Futur (tendrás) oder Präsens; con antelación = rechtzeitig, im Voraus.'),
  via.tr(9, 'Wenn es regnet, nehmen wir den Bus.', [
    ...x(['Si llueve,'], ['tomamos', 'cogemos', 'tomaremos', 'cogeremos'], ['el autobús']),
    'Si llueve, vamos en autobús', 'Si llueve, iremos en autobús',
  ], 'si + Präsens (llueve). coger ist in Spanien üblich, in Lateinamerika sagt man tomar.'),
  via.tr(10, 'Der Flug hat zwei Stunden Verspätung.', [
    'El vuelo tiene dos horas de retraso', 'El vuelo lleva dos horas de retraso', 'El vuelo tiene un retraso de dos horas',
    'El vuelo viene con dos horas de retraso', 'El vuelo tiene dos horas de atraso', 'El vuelo tiene un atraso de dos horas',
  ], 'el retraso = die Verspätung (Lateinamerika auch: el atraso).'),
  via.od(11, 'Ich habe einen Fensterplatz reserviert.', ['He', 'reservado', 'un', 'asiento', 'de', 'ventanilla'], 'el asiento de ventanilla = der Fensterplatz; el asiento de pasillo = der Gangplatz.'),
  via.mt(12, 'Ordne zu.', [['la salida', 'die Abfahrt'], ['la llegada', 'die Ankunft'], ['el asiento de pasillo', 'der Gangplatz'], ['la autopista', 'die Autobahn'], ['el carril', 'die Fahrspur']]),
];

/* ---------- b1-u10b-imprevistos ---------- */
const imp = topic('b1-u10b-imprevistos');
const IMPREVISTOS: Exercise[] = [
  imp.ch(1, 'Al llegar al hotel, vimos que no ___ nuestra reserva.', ['habían guardado', 'han guardado', 'guardarán', 'guardan'], 0, 'Die Reservierung war schon vor unserer Ankunft (nicht) gespeichert worden → Pluscuamperfecto.'),
  imp.ch(2, '„Me robaron la cartera en el metro.“ bedeutet …', ['Man hat mir in der U-Bahn die Brieftasche gestohlen.', 'Ich habe in der U-Bahn die Brieftasche verloren.', 'Ich habe in der U-Bahn eine Brieftasche gefunden.', 'Man hat mir in der U-Bahn die Brieftasche gegeben.'], 0, 'robar = stehlen; perder = verlieren. Die 3. Person Plural ohne Subjekt steht für „man“.'),
  imp.ch(3, 'Marta dijo: „Mañana iré a la embajada.“ → Marta dijo que al día siguiente ___ a la embajada.', ['iría', 'iré', 'vaya', 'fue'], 0, 'Indirekte Rede in der Vergangenheit: Futur → Condicional (iré → iría); mañana → al día siguiente.'),
  imp.ch(4, 'El recepcionista: „¿Cuántas noches se quedan?“ → Nos preguntó ___ noches nos quedábamos.', ['cuántas', 'cuantas', 'si', 'que'], 0, 'W-Fragen behalten in der indirekten Rede das Fragewort mit Akzent: cuántas.'),
  imp.ch(5, '„Se nos pinchó una rueda en la autopista.“ – Was ist passiert?', ['Wir hatten auf der Autobahn einen Platten.', 'Uns ist auf der Autobahn das Benzin ausgegangen.', 'Wir hatten auf der Autobahn einen Unfall.', 'Wir standen auf der Autobahn im Stau.'], 0, 'pinchar una rueda = einen Platten haben; la rueda = das Rad, der Reifen.'),
  imp.gp(6, 'Nunca ___ ___ (ver, nosotros) un aeropuerto tan caótico como aquel.', [['habíamos'], ['visto']], 'Erfahrung bis zu einem Zeitpunkt in der Vergangenheit → Pluscuamperfecto. ver hat das unregelmäßige Partizip visto.'),
  imp.gp(7, 'El guía nos dijo que el museo ___ (estar) cerrado los lunes.', [['estaba', 'está']], 'dijo que + Imperfecto (estaba). Gilt die Aussage noch immer, ist auch das Präsens (está) möglich.'),
  imp.gp(8, 'En el mostrador me dijeron que mi maleta ___ ___ (llegar) a otro aeropuerto.', [['había'], ['llegado']], 'Das Ankommen am falschen Flughafen lag vor der Auskunft → Pluscuamperfecto.'),
  imp.tr(9, 'Der Taxifahrer sagte, dass der Flughafen geschlossen war.', [
    ...x(['El taxista', 'El conductor del taxi'], ['dijo', 'nos dijo', 'me dijo'], ['que el aeropuerto estaba cerrado']),
  ], 'Indirekte Rede: dijo que + Imperfecto (estaba). el taxista = der Taxifahrer.'),
  imp.tr(10, 'Wir hatten noch nie so lange am Flughafen gewartet.', [
    ...x(['Nunca habíamos esperado', 'No habíamos esperado nunca'], ['tanto', 'tanto tiempo'], ['en el aeropuerto']),
  ], 'Pluscuamperfecto: había + Partizip. nunca vor dem Verb – oder no … nunca.'),
  imp.od(11, 'Sie fragte mich, ob ich meinen Pass gefunden hatte.', ['Me', 'preguntó', 'si', 'había', 'encontrado', 'mi', 'pasaporte'], 'Ja/Nein-Frage in der indirekten Rede: preguntar si … (ohne Akzent).'),
  imp.mt(12, 'Was wird in der indirekten Rede (dijo que …) daraus?', [['„estoy cansado“', 'estaba cansado'], ['„he perdido el tren“', 'había perdido el tren'], ['„llegaré tarde“', 'llegaría tarde'], ['„hoy“', 'aquel día'], ['„mañana“', 'al día siguiente']], 'Präsens → Imperfecto, Perfekt → Pluscuamperfecto, Futur → Condicional; auch Zeitangaben verschieben sich.'),
];

/* ---------- b1-u11-piso ---------- */
const pis = topic('b1-u11-piso');
const PISO: Exercise[] = [
  pis.ch(1, '„El inquilino“ ist …', ['der Mieter', 'der Vermieter', 'der Nachbar', 'der Hausmeister'], 0, 'el inquilino / la inquilina = der/die Mieter/in; el casero / el propietario = der Vermieter.'),
  pis.ch(2, 'Ojalá el casero nos ___ pronto la fianza.', ['devuelva', 'devuelve', 'devolverá', 'devolvía'], 0, 'ojalá + Subjuntivo; devolver (o → ue): devuelva.'),
  pis.ch(3, 'El piso ___ vivo ahora es demasiado pequeño.', ['en el que', 'que', 'el que', 'en que la'], 0, 'vivir en → die Präposition steht vor dem Relativpronomen: en el que (auch: en que, donde).'),
  pis.ch(4, 'Me encanta que la cocina ___ tan grande.', ['sea', 'es', 'será', 'fue'], 0, 'Gefühlsverb (encantar que) + Subjuntivo: sea.'),
  pis.ch(5, 'Was ist „un piso compartido“?', ['eine Wohngemeinschaft (WG)', 'eine Eigentumswohnung', 'ein Mehrfamilienhaus', 'eine Ferienwohnung'], 0, 'compartir = teilen; un piso compartido = eine WG; el compañero de piso = der Mitbewohner.'),
  pis.gp(6, 'Buscamos un barrio donde ___ (haber) parques y donde los niños ___ (poder) jugar.', [['haya'], ['puedan']], 'Gesuchter, noch unbekannter Ort → Subjuntivo im Relativsatz (auch nach donde).'),
  pis.gp(7, 'El chico ___ alquilé la habitación es muy simpático.', [['al que', 'a quien']], 'alquilar algo a alguien → Präposition a + Relativpronomen: al que / a quien (dem).', 'dem'),
  pis.gp(8, 'Me alegra mucho que ___ (venir, tú) a ver el piso conmigo.', [['vengas']], 'alegrar que + Subjuntivo; venir → vengas.'),
  pis.tr(9, 'Ich hoffe, dass die Wohnung nicht zu teuer ist.', [
    ...x(['Espero que el'], ['piso', 'apartamento', 'departamento'], ['no sea'], ['demasiado', 'muy'], ['caro']),
    'Espero que la vivienda no sea demasiado cara', 'Espero que la vivienda no sea muy cara',
  ], 'esperar que + Subjuntivo: no sea. departamento ist in Lateinamerika üblich.'),
  pis.tr(10, 'Die Wohnung, die wir gestern gesehen haben, ist sehr hell.', [
    ...x(['El'], ['piso', 'apartamento', 'departamento'], ['que'], ['vimos ayer', 'ayer vimos'], ['es muy luminoso', 'tiene mucha luz']),
  ], 'Bekannte, existierende Wohnung → Relativsatz im Indikativ. luminoso = hell; tener mucha luz = viel Licht haben.'),
  pis.od(11, 'Ich suche ein Zimmer, das möbliert ist.', ['Busco', 'una', 'habitación', 'que', 'esté', 'amueblada'], 'Gesuchtes → que + Subjuntivo (esté); amueblada passt sich an habitación an.'),
  pis.mt(12, 'Ordne zu.', [['el barrio', 'das Stadtviertel'], ['la planta baja', 'das Erdgeschoss'], ['el contrato de alquiler', 'der Mietvertrag'], ['el dormitorio', 'das Schlafzimmer'], ['el portal', 'der Hauseingang']]),
];

/* ---------- b1-u11b-convivencia ---------- */
const con = topic('b1-u11b-convivencia');
const CONVIVENCIA: Exercise[] = [
  con.ch(1, 'Imperativ (tú) von „salir“: ¡___ ya, que llegas tarde!', ['Sal', 'Sale', 'Salga', 'Sales'], 0, 'Unregelmäßiger Imperativ (tú): salir → sal (ebenso: pon, haz, ven, ten, di, ve).'),
  con.ch(2, '¿Le has devuelto el libro a Ana? – Sí, ya ___ he devuelto.', ['se lo', 'le lo', 'se la', 'lo le'], 0, 'le + lo → se lo; lo steht für el libro (maskulin).'),
  con.ch(3, '„Sacar la basura“ bedeutet …', ['den Müll rausbringen', 'den Müll trennen', 'aufräumen', 'die Spülmaschine ausräumen'], 0, 'sacar = hinausbringen, herausnehmen; la basura = der Müll.'),
  con.ch(4, '¿Te paso la sal? – Sí, ___, por favor.', ['pásamela', 'pásame la', 'me la pasa', 'pásamelo'], 0, 'Bejahter Imperativ: Pronomen werden angehängt (pasa + me + la). la steht für la sal; Akzent, weil das Wort jetzt esdrújula ist.'),
  con.ch(5, 'Imperativ (vosotros) von „recoger“: ¡___ vuestra habitación!', ['Recoged', 'Recogéis', 'Recojáis', 'Recoger'], 0, 'Bejahter Imperativ vosotros: Infinitiv-r → -d (recoged). Verneint: no recojáis.'),
  con.gp(6, 'No ___ (poner, tú) la lavadora por la noche, que hace mucho ruido.', [['pongas']], 'Verneinter Imperativ = no + Subjuntivo: poner → no pongas.'),
  con.gp(7, '¿Les has explicado las normas a los nuevos compañeros? – Sí, ya ___ ___ he explicado.', [['se'], ['las']], 'les + las → se las (las = las normas).'),
  con.gp(8, 'Ana, ___ (hacer, tú) la cama y ___ (recoger, tú) tu ropa, por favor.', [['haz'], ['recoge']], 'hacer hat den unregelmäßigen Imperativ haz; recoger ist regelmäßig: recoge.'),
  con.tr(9, 'Deck bitte den Tisch!', ['Pon la mesa, por favor', 'Por favor, pon la mesa'], 'poner la mesa = den Tisch decken; Imperativ tú: pon.'),
  con.tr(10, 'Ich schicke sie dir morgen. (die Fotos)', [
    ...x(['Te las'], ['mando', 'envío', 'mandaré', 'enviaré'], ['mañana']),
    ...x(['Mañana te las'], ['mando', 'envío', 'mandaré', 'enviaré']),
  ], 'te (dir) + las (sie = las fotos, feminin) stehen vor dem konjugierten Verb.'),
  con.od(11, 'Sag es ihm nicht.', ['No', 'se', 'lo', 'digas'], 'Verneinter Imperativ: Pronomen vor dem Verb; le + lo → se lo.'),
  con.mt(12, 'Ordne die Hausarbeiten zu.', [['quitar el polvo', 'Staub wischen'], ['hacer la cama', 'das Bett machen'], ['poner el lavavajillas', 'die Spülmaschine anstellen'], ['regar las plantas', 'die Pflanzen gießen'], ['recoger la mesa', 'den Tisch abräumen']]),
];

/* ---------- b1-u12-empleo ---------- */
const emp = topic('b1-u12-empleo');
const EMPLEO: Exercise[] = [
  emp.ch(1, '„Estar en paro“ bedeutet …', ['arbeitslos sein', 'Pause machen', 'krankgeschrieben sein', 'im Urlaub sein'], 0, 'el paro = die Arbeitslosigkeit (Spanien); Lateinamerika: estar desempleado / sin trabajo.'),
  emp.ch(2, 'La entrevista ___ me presenté fue muy dura.', ['a la que', 'que', 'en que la', 'la que'], 0, 'presentarse a algo → a la que.'),
  emp.ch(3, 'Mi hermana se dedica ___ la enseñanza.', ['a', 'de', 'en', 'con'], 0, 'dedicarse a = beruflich tätig sein in, sich widmen.'),
  emp.ch(4, 'Busco un empleo en el que no ___ que viajar tanto.', ['tenga', 'tengo', 'tendré', 'tuve'], 0, 'Gesuchte Stelle → Subjuntivo im Relativsatz.'),
  emp.ch(5, 'El hombre ___ hablé ayer es el jefe de recursos humanos.', ['con el que', 'que', 'con que el', 'el que'], 0, 'hablar con alguien → con el que (auch: con quien).'),
  emp.gp(6, 'Tardé tres semanas ___ encontrar trabajo y al final me decidí ___ aceptar la primera oferta.', [['en'], ['a']], 'tardar en + Infinitiv = brauchen, um …; decidirse a = sich entschließen zu.'),
  emp.gp(7, 'Necesitamos a alguien que ___ (tener) carné de conducir y que ___ (saber) trabajar en equipo.', [['tenga'], ['sepa']], 'Gesuchte, unbekannte Person → Subjuntivo; saber → sepa.'),
  emp.gp(8, 'Esta es la oficina ___ trabajé durante cinco años.', [['donde', 'en la que', 'en que']], 'Ort im Relativsatz: donde oder en la que / en que.'),
  emp.tr(9, 'Ich habe mich für eine Stelle als Krankenpfleger beworben.', [
    ...x(['He solicitado', 'Solicité'], ['un puesto', 'una plaza', 'un trabajo'], ['de enfermero']),
    ...x(['Me he presentado a', 'Me presenté a'], ['un puesto', 'una plaza'], ['de enfermero']),
  ], 'sich bewerben = solicitar un puesto / presentarse a un puesto; el enfermero = der Krankenpfleger.'),
  emp.tr(10, 'Das ist die Kollegin, mit der ich arbeite.', [
    ...x(['Esta es', 'Esa es', 'Es'], ['la compañera', 'la colega'], ['con la que', 'con quien'], ['trabajo']),
  ], 'trabajar con alguien → Präposition vor dem Relativpronomen: con la que / con quien.'),
  emp.od(11, 'Ich interessiere mich für eine Stelle im Marketing.', ['Estoy', 'interesado', 'en', 'un', 'puesto', 'de', 'marketing'], 'estar interesado/-a en = sich interessieren für.'),
  emp.mt(12, 'Ordne zu.', [['la entrevista de trabajo', 'das Vorstellungsgespräch'], ['el currículum', 'der Lebenslauf'], ['la carta de presentación', 'das Anschreiben'], ['el contrato indefinido', 'der unbefristete Vertrag'], ['las prácticas', 'das Praktikum']]),
];

/* ---------- b1-u12b-oficina ---------- */
const ofi = topic('b1-u12b-oficina');
const OFICINA: Exercise[] = [
  ofi.ch(1, 'Condicional von „salir“ (yo):', ['saldría', 'saliría', 'saldré', 'saliera'], 0, 'salir hat im Condicional (wie im Futur) den Stamm saldr-: saldría.'),
  ofi.ch(2, '„La reunión se ha aplazado.“ bedeutet …', ['Die Besprechung wurde verschoben.', 'Die Besprechung wurde abgesagt.', 'Die Besprechung hat begonnen.', 'Die Besprechung wurde verlängert.'], 0, 'aplazar = verschieben; cancelar / anular = absagen.'),
  ofi.ch(3, 'Te pongo en ___ del correo para que estés informado.', ['copia', 'carta', 'lista', 'cuenta'], 0, 'poner a alguien en copia = jemanden in CC setzen.'),
  ofi.ch(4, 'Tienes mucho estrés. ___ tomarte unos días libres.', ['Deberías', 'Debiste', 'Deberás', 'Debía'], 0, 'Ratschlag: deberías + Infinitiv = du solltest …'),
  ofi.ch(5, 'No sé cuándo llegó el jefe; ___ las diez, más o menos.', ['serían', 'serán', 'sean', 'fueron'], 0, 'Der Condicional drückt auch eine Vermutung über die Vergangenheit aus: serían = es war wohl …'),
  ofi.gp(6, 'Yo en tu lugar ___ (poner) la reunión a primera hora.', [['pondría']], 'poner hat im Condicional den Stamm pondr-: pondría.'),
  ofi.gp(7, 'Con más tiempo, ___ (hacer, yo) mejor el informe y ___ (venir, yo) menos estresado a la oficina.', [['haría'], ['vendría']], 'Unregelmäßige Stämme: har-, vendr-.'),
  ofi.gp(8, 'Me ___ (gustar) saber cuándo ___ (poder, nosotros) hablar del proyecto.', [['gustaría'], ['podríamos', 'podemos']], 'Höflicher Wunsch: me gustaría; im Nebensatz Condicional (podríamos) oder Präsens.'),
  ofi.tr(9, 'Ich würde gern mit dem Chef sprechen.', ['Me gustaría hablar con el jefe', 'Querría hablar con el jefe', 'Quisiera hablar con el jefe'], 'Höflicher Wunsch: me gustaría / querría + Infinitiv (auch: quisiera).'),
  ofi.tr(10, 'Könntest du mir die Datei schicken?', [
    ...x(['¿Podrías'], ['enviarme', 'mandarme'], ['el archivo?', 'el fichero?']),
    ...x(['¿Me podrías'], ['enviar', 'mandar'], ['el archivo?', 'el fichero?']),
  ], 'Höfliche Bitte mit Condicional: podrías. Das Pronomen hängt am Infinitiv oder steht vor dem konjugierten Verb.'),
  ofi.od(11, 'Ich würde gern an der Besprechung teilnehmen.', ['Me', 'gustaría', 'participar', 'en', 'la', 'reunión'], 'participar en = teilnehmen an.'),
  ofi.mt(12, 'Ordne zu.', [['la reunión', 'die Besprechung'], ['el plazo', 'die Frist'], ['el informe', 'der Bericht'], ['la fotocopiadora', 'der Kopierer'], ['el compañero de trabajo', 'der Arbeitskollege']]),
];

/* ---------- b1-u13-emociones ---------- */
const emo = topic('b1-u13-emociones');
const EMOCIONES: Exercise[] = [
  emo.ch(1, '„Me da vergüenza.“ bedeutet …', ['Es ist mir peinlich.', 'Ich habe Angst.', 'Es macht mich wütend.', 'Ich bin neidisch.'], 0, 'dar vergüenza = peinlich sein; dar miedo = Angst machen; dar rabia = wütend machen.'),
  emo.ch(2, 'Me pone nervioso ___ esperar tanto.', ['tener que', 'que tenga que', 'que tengo que', 'de tener que'], 0, 'Gleiches Subjekt (ich warte, ich bin nervös) → Infinitiv.'),
  emo.ch(3, 'A mis padres les encanta que ___ a verlos los domingos.', ['vayamos', 'vamos', 'iremos', 'fuimos'], 0, 'encantar que + Subjuntivo bei anderem Subjekt: ir → vayamos.'),
  emo.ch(4, '„Estar de mal humor“ bedeutet …', ['schlecht gelaunt sein', 'krank sein', 'traurig sein', 'müde sein'], 0, 'estar de buen / mal humor = gut / schlecht gelaunt sein.'),
  emo.ch(5, 'Me aburre que siempre ___ de lo mismo.', ['hablemos', 'hablamos', 'hablaremos', 'hablábamos'], 0, 'aburrir que + Subjuntivo.'),
  emo.gp(6, 'Me da rabia que la gente no ___ (recoger) su basura en la playa.', [['recoja']], 'dar rabia que + Subjuntivo; recoger → recoja (g → j vor a).'),
  emo.gp(7, 'Me preocupa ___ (perder, yo) el trabajo, pero me preocupa más que mi pareja ___ (estar) enferma.', [['perder'], ['esté']], 'Gleiches Subjekt → Infinitiv; anderes Subjekt → que + Subjuntivo (esté).'),
  emo.gp(8, 'Mi hermano se enfada ___ facilidad y luego se arrepiente ___ lo que ha dicho.', [['con'], ['de']], 'con facilidad = leicht, schnell; arrepentirse de = bereuen.'),
  emo.tr(9, 'Es macht mich wütend, dass er nie zuhört.', [
    ...x(['Me da rabia', 'Me enfada', 'Me pone furioso', 'Me pone furiosa'], ['que (él)'], ['nunca escuche', 'no escuche nunca']),
  ], 'Gefühlsverb + que + Subjuntivo: escuche.'),
  emo.tr(10, 'Es überrascht mich, dass du traurig bist.', ['Me sorprende que estés triste', 'Me extraña que estés triste'], 'sorprender / extrañar que + Subjuntivo: estés (mit Akzent).'),
  emo.od(11, 'Ich schäme mich für meinen Fehler.', ['Me', 'avergüenzo', 'de', 'mi', 'error'], 'avergonzarse de (o → üe): me avergüenzo.'),
  emo.mt(12, 'Ordne die Gefühle zu.', [['la alegría', 'die Freude'], ['los celos', 'die Eifersucht'], ['la envidia', 'der Neid'], ['la nostalgia', 'die Sehnsucht, das Heimweh'], ['el miedo', 'die Angst']]),
];

/* ---------- b1-u13b-reaccionar ---------- */
const rea = topic('b1-u13b-reaccionar');
const REACCIONAR: Exercise[] = [
  rea.ch(1, 'Jemand geht zu einem Vorstellungsgespräch. Du sagst: …', ['¡Mucha suerte!', '¡Que aproveche!', '¡Qué pena!', '¡Que te mejores!'], 0, '¡Mucha suerte! = Viel Glück! ¡Que aproveche! sagt man beim Essen.'),
  rea.ch(2, 'Es verdad que ___ mucho trabajo, pero no te preocupes.', ['tenemos', 'tengamos', 'tuviéramos', 'tendríamos'], 0, 'Feststellung (es verdad que) → Indikativ.'),
  rea.ch(3, 'No es verdad que ___ enfadado contigo.', ['esté', 'estoy', 'estaré', 'estaba'], 0, 'Verneinte Gewissheit (no es verdad que) → Subjuntivo.'),
  rea.ch(4, '¡Qué bien que ___ aprobado el examen!', ['hayas', 'has', 'habrás', 'habías'], 0, 'Bewertung einer abgeschlossenen Handlung → Subjuntivo Perfekt: hayas aprobado.'),
  rea.ch(5, 'Ein Freund hat seine Arbeit verloren. Welche Reaktion passt?', ['¡Vaya, cuánto lo siento!', '¡Qué suerte!', '¡Felicidades!', '¡Qué alivio!'], 0, '¡Cuánto lo siento! = Das tut mir so leid! ¡Vaya! drückt Überraschung oder Bedauern aus.'),
  rea.gp(6, '¡Que lo ___ (pasar, vosotros) bien en la fiesta!', [['paséis']], 'Wunsch: ¡Que + Subjuntivo! pasarlo bien = Spaß haben.'),
  rea.gp(7, 'Es mejor que ___ (descansar, tú) un poco y que no ___ (pensar, tú) tanto en el problema.', [['descanses'], ['pienses']], 'es mejor que + Subjuntivo; pensar (e → ie): pienses.'),
  rea.gp(8, 'Es obvio que ___ (estar, ella) contenta, pero es raro que no ___ (decir) nada.', [['está'], ['diga']], 'Gewissheit (es obvio que) → Indikativ; Bewertung (es raro que) → Subjuntivo.'),
  rea.tr(9, 'Es ist besser, dass wir es ihm morgen sagen.', ['Es mejor que se lo digamos mañana', 'Es mejor que mañana se lo digamos'], 'es mejor que + Subjuntivo (digamos); le + lo → se lo.'),
  rea.tr(10, 'Hoffentlich bekommst du die Stelle!', [
    ...x(['¡Ojalá consigas'], ['el trabajo!', 'el puesto!', 'el empleo!']),
    ...x(['¡Ojalá te den'], ['el trabajo!', 'el puesto!', 'el empleo!']),
  ], 'ojalá + Subjuntivo: consigas (conseguir, e → i, gu → g vor a).'),
  rea.od(11, 'Es ist nicht nötig, dass du mir hilfst.', ['No', 'es', 'necesario', 'que', 'me', 'ayudes'], 'no es necesario que + Subjuntivo: ayudes.'),
  rea.mt(12, 'Ordne die Wünsche zu.', [['¡Que aproveche!', 'Guten Appetit!'], ['¡Que te diviertas!', 'Viel Spaß!'], ['¡Que descanses!', 'Ruh dich gut aus!'], ['¡Que tengas buen viaje!', 'Gute Reise!'], ['¡Que cumplas muchos más!', 'Auf viele weitere Geburtstage!']], 'Viele Wünsche bestehen aus que + Subjuntivo.'),
];

/** Zusatz-Aufgaben für die Erweiterungs-Einheiten (src/content/ext/b1.ts); Schlüssel = Lektions-ID */
export const POOL_EXT_B1: Record<string, Exercise[]> = {
  'b1-u10-viaje': VIAJE,
  'b1-u10b-imprevistos': IMPREVISTOS,
  'b1-u11-piso': PISO,
  'b1-u11b-convivencia': CONVIVENCIA,
  'b1-u12-empleo': EMPLEO,
  'b1-u12b-oficina': OFICINA,
  'b1-u13-emociones': EMOCIONES,
  'b1-u13b-reaccionar': REACCIONAR,
};
