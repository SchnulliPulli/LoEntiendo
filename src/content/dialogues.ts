import type { Level } from '../types';

/** Rollenspiele mit der Lernpartnerin. q: 2 = passt perfekt, 1 = verständlich, aber mit Fehler/Stilproblem, 0 = passt nicht. */
export interface Reply { es: string; q: 0 | 1 | 2; why?: string }
export interface Turn { es: string; de: string; replies: Reply[] }
export interface Dialogue { id: string; level: Level; icon: string; title: string; scene: string; role: string; turns: Turn[]; end: { es: string; de: string } }

const r = (es: string, q: 0 | 1 | 2, why?: string): Reply => ({ es, q, why });

export const DIALOGUES: Dialogue[] = [
  {
    id: 'd-a1-cafe', level: 'A1', icon: '☕', title: 'En la cafetería', role: 'Lola ist Kellnerin', scene: 'Du bestellst ein Frühstück und bezahlst.',
    turns: [
      { es: '¡Hola! Buenos días. ¿Qué te pongo?', de: 'Hallo! Guten Morgen. Was darf es sein?', replies: [r('Un café con leche, por favor.', 2), r('Yo quiero un café con leche.', 1, 'Verständlich, aber ohne „por favor“ klingt es recht direkt.'), r('Soy un café con leche.', 0, '„Soy“ heißt „ich bin“ – du bist kein Kaffee 😄 Richtig: „Un café con leche, por favor.“')] },
      { es: '¿Algo más? Tenemos tortilla y cruasanes.', de: 'Noch etwas? Wir haben Tortilla und Croissants.', replies: [r('Sí, un cruasán, por favor.', 2), r('Sí, una cruasán, por favor.', 1, '„Cruasán“ ist männlich: „un cruasán“.'), r('No, gracias, estoy bien de salud.', 0, '„Estoy bien de salud“ = gesundheitlich geht es mir gut. Einfach: „No, gracias.“')] },
      { es: '¿Para tomar aquí o para llevar?', de: 'Zum Hieressen oder zum Mitnehmen?', replies: [r('Para llevar, por favor.', 2), r('Por aquí.', 1, '„Por aquí“ = hier entlang. Gemeint ist „para tomar aquí“.'), r('Sí.', 0, 'Das ist eine Entweder-oder-Frage – „sí“ passt nicht.')] },
      { es: 'Muy bien. Son cuatro euros con cincuenta.', de: 'Sehr gut. Das macht 4,50 €.', replies: [r('Aquí tiene. ¿Puedo pagar con tarjeta?', 2), r('¿Cuánto cuesta?', 1, 'Den Preis hat sie gerade genannt: 4,50 €.'), r('Gracias, adiós.', 0, 'Du musst noch bezahlen 😉')] },
    ],
    end: { es: '¡Gracias a ti! ¡Que aproveche!', de: 'Danke dir! Guten Appetit!' },
  },
  {
    id: 'd-a1-conocer', level: 'A1', icon: '👋', title: 'Nuevos compañeros', role: 'Lola ist neu in deinem Kurs', scene: 'Ihr stellt euch einander vor.',
    turns: [
      { es: '¡Hola! Soy Lola. ¿Y tú, cómo te llamas?', de: 'Hallo! Ich bin Lola. Und wie heißt du?', replies: [r('Me llamo Alex. ¡Encantado!', 2), r('Mi nombre llamo Alex.', 1, 'Gemischt: entweder „Me llamo Alex“ oder „Mi nombre es Alex“.'), r('Tengo veinte años.', 0, 'Sie fragt nach deinem Namen, nicht nach dem Alter.')] },
      { es: '¡Encantada! ¿De dónde eres?', de: 'Freut mich! Woher kommst du?', replies: [r('Soy de Alemania, de Hamburgo.', 2), r('Estoy de Alemania.', 1, 'Herkunft → ser: „Soy de Alemania“.'), r('Vivo en el segundo piso.', 0, 'Das ist dein Stockwerk, nicht deine Herkunft.')] },
      { es: '¡Qué guay! ¿Y a qué te dedicas?', de: 'Cool! Und was machst du beruflich?', replies: [r('Estudio Económicas en la universidad.', 2), r('Soy un estudiante.', 1, 'Bei Berufen ohne Artikel: „Soy estudiante“.'), r('Me dedico a las nueve.', 0, '„¿A qué te dedicas?“ fragt nach dem Beruf, nicht nach der Uhrzeit.')] },
      { es: '¿Y por qué aprendes español?', de: 'Und warum lernst du Spanisch?', replies: [r('Porque quiero hacer un Erasmus en Sevilla.', 2), r('Por qué me gusta mucho.', 1, 'In der Antwort: „porque“ – zusammen und ohne Akzent.'), r('Sí, aprendo español.', 0, 'Die Frage war „warum?“.')] },
    ],
    end: { es: '¡Qué bien! Seguro que lo vas a pasar genial. ¡Hasta luego!', de: 'Wie schön! Bestimmt wird es dir super gefallen. Bis später!' },
  },
  {
    id: 'd-a2-finde', level: 'A2', icon: '🏖️', title: 'El fin de semana', role: 'Lola ist eine Freundin', scene: 'Ihr erzählt euch vom Wochenende.',
    turns: [
      { es: '¡Hola! ¿Qué tal el fin de semana? ¿Qué hiciste?', de: 'Hallo! Wie war das Wochenende? Was hast du gemacht?', replies: [r('Fui a la playa con unos amigos y lo pasamos genial.', 2), r('Iba a la playa con unos amigos.', 1, 'Einmalige, abgeschlossene Handlung → Indefinido: „fui“.'), r('Voy a ir a la playa.', 0, 'Das ist Zukunft – sie fragt nach dem vergangenen Wochenende.')] },
      { es: '¡Qué envidia! ¿Y qué tiempo hacía?', de: 'Wie beneidenswert! Und wie war das Wetter?', replies: [r('Hacía un sol increíble, pero el agua estaba fría.', 2), r('Hizo sol y el agua era fría.', 1, 'Beschreibung (Wetter, Zustand) → Imperfecto und estar: „hacía sol, el agua estaba fría“.'), r('Hace dos días.', 0, 'Das beantwortet nicht die Frage nach dem Wetter.')] },
      { es: '¿Y el domingo? ¿Descansaste?', de: 'Und am Sonntag? Hast du dich ausgeruht?', replies: [r('Sí, me quedé en casa y vi una serie.', 2), r('Sí, me he quedado en casa el domingo pasado.', 1, 'Mit „el domingo pasado“ (abgeschlossener Zeitraum) → Indefinido: „me quedé“.'), r('Sí, descanso mucho todos los días.', 0, 'Präsens – sie fragt nach dem Sonntag.')] },
      { es: 'Yo fui al cine. ¿Has visto la última película de Almodóvar?', de: 'Ich war im Kino. Hast du den neuesten Almodóvar-Film gesehen?', replies: [r('Todavía no, pero me gustaría verla.', 2), r('No, todavía no la vi.', 1, 'Mit „todavía no“ nimmt man in Spanien meist das Perfecto: „todavía no la he visto“.'), r('Sí, la veré ayer.', 0, 'Futur und „ayer“ (gestern) passen nicht zusammen.')] },
    ],
    end: { es: '¡Pues tienes que verla! Es buenísima.', de: 'Dann musst du ihn sehen! Er ist super.' },
  },
  {
    id: 'd-a2-medico', level: 'A2', icon: '🩺', title: 'En el médico', role: 'Lola ist Ärztin', scene: 'Du beschreibst deine Beschwerden.',
    turns: [
      { es: 'Buenos días. Siéntese, por favor. ¿Qué le pasa?', de: 'Guten Tag. Setzen Sie sich bitte. Was fehlt Ihnen?', replies: [r('Me duele mucho la garganta desde ayer.', 2), r('Me duelen la garganta.', 1, '„La garganta“ ist Singular → „me duele“.'), r('Estoy muy bien, gracias.', 0, 'Beim Arztbesuch passt das nicht 😄')] },
      { es: '¿Tiene fiebre?', de: 'Haben Sie Fieber?', replies: [r('Sí, anoche tenía treinta y ocho grados.', 2), r('Sí, tengo un poco fiebre.', 1, 'Mit Nomen: „un poco de fiebre“.'), r('Sí, soy fiebre.', 0, 'Fieber haben = „tener fiebre“.')] },
      { es: 'A ver, abra la boca… Tiene una infección. Le voy a recetar un antibiótico.', de: 'Mal sehen, öffnen Sie den Mund … Sie haben eine Infektion. Ich verschreibe Ihnen ein Antibiotikum.', replies: [r('¿Cuántas veces al día tengo que tomarlo?', 2), r('¿Cuántas veces al día tengo que tomarla?', 1, '„El antibiótico“ ist männlich → „tomarlo“.'), r('¿Puedo tomarlo con cerveza?', 0, 'Lieber nicht 😉')] },
      { es: 'Tres veces al día, después de las comidas. Y beba mucha agua.', de: 'Dreimal täglich nach dem Essen. Und trinken Sie viel Wasser.', replies: [r('Muchas gracias, doctora. Hasta luego.', 2), r('Gracias, doctor.', 1, 'Die Ärztin ist eine Frau → „doctora“.'), r('Bebo agua todos los años.', 0, '„Jedes Jahr“ – das passt nicht.')] },
    ],
    end: { es: 'De nada. ¡Que se mejore!', de: 'Gern geschehen. Gute Besserung!' },
  },
  {
    id: 'd-b1-estres', level: 'B1', icon: '😵', title: 'Una amiga estresada', role: 'Lola hat Prüfungsstress', scene: 'Du zeigst Verständnis und gibst Ratschläge.',
    turns: [
      { es: 'Uf, estoy fatal. Tengo tres exámenes la semana que viene y no duermo nada.', de: 'Uff, mir geht es furchtbar. Ich habe nächste Woche drei Prüfungen und schlafe gar nicht.', replies: [r('Vaya, lo siento. Yo en tu lugar haría un plan de estudio.', 2), r('Yo en tu lugar hago un plan de estudio.', 1, '„Yo en tu lugar“ + Konditional: „haría“.'), r('¡Me alegro mucho!', 0, 'Unpassend – sie ist gestresst.')] },
      { es: '¿Tú crees que sirve de algo? Es que no tengo tiempo para nada.', de: 'Glaubst du, das bringt was? Ich habe einfach für nichts Zeit.', replies: [r('Te recomiendo que hagas pausas cortas cada hora.', 2), r('Te recomiendo que haces pausas cortas.', 1, 'Nach „recomendar que“ → Subjuntivo: „hagas“.'), r('Te recomiendo dormir menos.', 0, 'Weniger Schlaf ist kein guter Rat 😅')] },
      { es: '¿Y qué hago si me pongo nerviosa en el examen?', de: 'Und was mache ich, wenn ich in der Prüfung nervös werde?', replies: [r('Si te pones nerviosa, respira hondo y empieza por la pregunta más fácil.', 2), r('Si te pondrás nerviosa, respira hondo.', 1, 'Nach „si“ (reale Bedingung) nie Futur: „si te pones“.'), r('Ponte nerviosa, es lo mejor.', 0, 'Das ist das Gegenteil eines guten Rats.')] },
      { es: 'Tienes razón. Ojalá todo salga bien.', de: 'Du hast recht. Hoffentlich geht alles gut.', replies: [r('¡Seguro que sí! Cuando termines, te invito a un café.', 2), r('Cuando terminarás, te invito a un café.', 1, '„Cuando“ mit Zukunftsbezug → Subjuntivo: „cuando termines“.'), r('Ojalá suspendas.', 0, 'Das wünscht man niemandem! 😱')] },
    ],
    end: { es: '¡Trato hecho! Gracias por escucharme.', de: 'Abgemacht! Danke fürs Zuhören.' },
  },
  {
    id: 'd-b1-piso', level: 'B1', icon: '🏠', title: 'Buscando piso compartido', role: 'Lola zeigt dir ein WG-Zimmer', scene: 'Du besichtigst ein Zimmer und stellst dich vor.',
    turns: [
      { es: 'Hola, ¿vienes por la habitación? Pasa, pasa.', de: 'Hallo, kommst du wegen des Zimmers? Komm rein.', replies: [r('Sí, hola. Vi el anuncio en internet y me interesa mucho.', 2), r('Sí, hola. Veía el anuncio en internet.', 1, 'Einmaliges Ereignis → Indefinido: „vi“.'), r('No, vengo por la pizza.', 0, 'Falsches Gespräch 😄')] },
      { es: 'Pues mira, esta es la habitación. Es exterior y tiene mucha luz. ¿Qué te parece?', de: 'Schau, das ist das Zimmer. Es geht nach außen und hat viel Licht. Wie findest du es?', replies: [r('Me parece muy bonita. ¿Los gastos están incluidos?', 2), r('Me parece muy bonito.', 1, 'Bezug auf „la habitación“ → „bonita“.'), r('Me parece que es una habitación.', 0, 'Stimmt – sagt aber nichts aus 😉')] },
      { es: 'Son 450 euros al mes, con gastos. Buscamos a alguien que sea ordenado y tranquilo.', de: '450 Euro im Monat inklusive Nebenkosten. Wir suchen jemanden, der ordentlich und ruhig ist.', replies: [r('Soy bastante ordenado y casi nunca hago fiestas en casa.', 2), r('Estoy muy ordenado.', 1, 'Charaktereigenschaft → ser: „soy ordenado“.'), r('Me encantan las fiestas todas las noches.', 0, 'Ehrlich – aber genau das Gegenteil von dem, was sie suchen 😄')] },
      { es: 'Perfecto. ¿Cuándo podrías mudarte?', de: 'Perfekt. Wann könntest du einziehen?', replies: [r('Podría mudarme a principios del mes que viene.', 2), r('Podría mudarme cuando me dices.', 1, '„Cuando“ mit Zukunftsbezug → Subjuntivo: „cuando me digas“.'), r('Me mudé el año pasado.', 0, 'Sie fragt nach der Zukunft.')] },
    ],
    end: { es: '¡Genial! Hablo con mis compañeros y te digo algo mañana.', de: 'Super! Ich spreche mit meinen Mitbewohnern und melde mich morgen.' },
  },
  {
    id: 'd-b2-tutoria', level: 'B2', icon: '🎓', title: 'Tutoría con la profesora', role: 'Lola ist deine Dozentin', scene: 'Sprechstunde an der Uni: Du besprichst deine Hausarbeit.',
    turns: [
      { es: 'Buenas tardes. Pasa, siéntate. ¿En qué te puedo ayudar?', de: 'Guten Tag. Komm rein, setz dich. Wobei kann ich dir helfen?', replies: [r('Buenas tardes. Quería consultarle una duda sobre el trabajo final.', 2, 'Höflich: Imperfecto de cortesía („quería“) und „usted“.'), r('Hola, ¿qué tal? Te quiero preguntar una cosa del trabajo.', 1, 'Gegenüber einer Dozentin besser „usted“ und höflicher: „Quería consultarle…“.'), r('Nada, solo pasaba por aquí.', 0, 'In der Sprechstunde solltest du ein Anliegen haben.')] },
      { es: 'Claro. ¿Ya has elegido el tema?', de: 'Klar. Hast du schon ein Thema gewählt?', replies: [r('Sí, me gustaría analizar el uso del subjuntivo en la prensa digital.', 2), r('Sí, me gustara analizar el subjuntivo.', 1, 'Höflicher Wunsch → Konditional: „me gustaría“.'), r('No, elija usted.', 0, 'Die Themenwahl ist deine Aufgabe.')] },
      { es: 'Es un tema interesante, aunque muy amplio. Te sugiero que lo acotes un poco.', de: 'Ein interessantes Thema, aber sehr breit. Ich schlage vor, dass du es etwas eingrenzt.', replies: [r('Entiendo. ¿Le parecería bien que me centrara en titulares de periódicos?', 2), r('Entiendo. ¿Le parece bien que me centro en titulares?', 1, 'Nach „le parece bien que“ → Subjuntivo: „que me centre“.'), r('No, prefiero que sea muy amplio.', 0, 'Grammatisch richtig – aber den Rat der Betreuerin einfach abzulehnen, ist ungeschickt.')] },
      { es: 'Me parece buena idea. Para la próxima tutoría, tráeme un índice provisional y la bibliografía básica.', de: 'Gute Idee. Bring mir zur nächsten Sprechstunde eine vorläufige Gliederung und die Grundliteratur mit.', replies: [r('De acuerdo. Se lo enviaré por correo antes del jueves.', 2), r('De acuerdo. Le lo enviaré por correo.', 1, '„le + lo“ wird zu „se lo“.'), r('Vale, ya veremos.', 0, 'Klingt unverbindlich – besser eine klare Zusage.')] },
    ],
    end: { es: 'Perfecto. ¡Mucho ánimo con el trabajo!', de: 'Perfekt. Viel Erfolg mit der Arbeit!' },
  },
  {
    id: 'd-b2-debate', level: 'B2', icon: '⚖️', title: 'Debate: ¿teletrabajo sí o no?', role: 'Lola vertritt die Gegenposition', scene: 'Ihr diskutiert – du argumentierst differenziert.',
    turns: [
      { es: 'Yo creo que el teletrabajo debería ser obligatorio en todas las empresas. ¿Tú qué opinas?', de: 'Ich finde, Homeoffice sollte in allen Firmen Pflicht sein. Was meinst du?', replies: [r('Entiendo tu postura, pero no creo que sea la mejor solución para todos.', 2), r('Entiendo, pero no creo que es la mejor solución.', 1, 'Verneinte Meinung → Subjuntivo: „no creo que sea“.'), r('Sí.', 0, 'Zu knapp für eine Debatte – begründe deine Meinung.')] },
      { es: '¿Por qué no? Se ahorra tiempo y dinero, y se contamina menos.', de: 'Warum nicht? Man spart Zeit und Geld und verschmutzt weniger.', replies: [r('Es cierto; sin embargo, muchos trabajadores se sienten aislados en casa.', 2), r('Es cierto; por lo tanto, muchos trabajadores se sienten aislados.', 1, '„Por lo tanto“ = folglich. Gemeint ist ein Gegensatz: „sin embargo“.'), r('Porque no me gusta y punto.', 0, 'Kein Argument.')] },
      { es: 'Ya, pero si las empresas organizaran reuniones presenciales de vez en cuando, ese problema no existiría.', de: 'Ja, aber wenn Firmen ab und zu Präsenztreffen organisierten, gäbe es das Problem nicht.', replies: [r('Puede ser. Si hubiera un modelo mixto, todos saldríamos ganando.', 2), r('Puede ser. Si habría un modelo mixto, todos ganaríamos.', 1, 'Nach „si“ nie Konditional: „si hubiera“.'), r('Las reuniones son aburridas.', 0, 'Weicht vom Argument ab.')] },
      { es: 'Vale, en eso estamos de acuerdo. ¿Cómo lo resumirías?', de: 'Okay, da sind wir uns einig. Wie würdest du es zusammenfassen?', replies: [r('En definitiva, lo ideal sería combinar ambas modalidades según el puesto.', 2), r('En definitiva, lo ideal es que combinamos ambas.', 1, '„Lo ideal es que“ + Subjuntivo: „combinemos“.'), r('Al principio, el teletrabajo.', 0, 'Das ist keine Zusammenfassung.')] },
    ],
    end: { es: '¡Buen debate! Has argumentado muy bien.', de: 'Gute Debatte! Du hast sehr gut argumentiert.' },
  },
  {
    id: 'd-c1-entrevista', level: 'C1', icon: '💼', title: 'Entrevista de trabajo', role: 'Lola leitet das Vorstellungsgespräch', scene: 'Du überzeugst in einem formellen Gespräch.',
    turns: [
      { es: 'Buenos días. Cuéntenos, ¿por qué le interesa este puesto?', de: 'Guten Tag. Erzählen Sie uns, warum Sie diese Stelle interessiert.', replies: [r('Me interesa porque combina mi formación en economía con mi experiencia internacional.', 2), r('Me interesa por que combina mi formación con mi experiencia.', 1, 'Begründung = „porque“ (ein Wort).'), r('Porque necesito dinero, básicamente.', 0, 'Ehrlich, aber im Vorstellungsgespräch ungeschickt.')] },
      { es: '¿Cuál diría que es su mayor punto débil?', de: 'Was würden Sie als Ihre größte Schwäche bezeichnen?', replies: [r('A veces me cuesta delegar, aunque estoy aprendiendo a confiar más en el equipo.', 2), r('A veces me cuesta delegar, aunque estoy aprendido a confiar más.', 1, 'Verlaufsform: „estoy aprendiendo“ (Gerundio).'), r('No tengo ninguno.', 0, 'Wirkt überheblich – nenne eine echte Schwäche mit Lösungsansatz.')] },
      { es: 'Imagine que un cliente importante está muy descontento. ¿Qué haría usted?', de: 'Stellen Sie sich vor, ein wichtiger Kunde ist sehr unzufrieden. Was würden Sie tun?', replies: [r('Lo primero sería escucharlo con atención y, una vez analizado el problema, propondría una solución concreta.', 2), r('Lo escucharé y propondré una solución.', 1, 'Hypothetische Situation („imagine“) → Konditional: „lo escucharía, propondría“.'), r('Le diría que no es mi problema.', 0, 'Damit bekommst du die Stelle sicher nicht 😉')] },
      { es: 'Muy bien. ¿Tiene alguna pregunta para nosotros?', de: 'Sehr gut. Haben Sie Fragen an uns?', replies: [r('Sí, me gustaría saber cómo sería la formación inicial y qué posibilidades de desarrollo ofrece la empresa.', 2), r('¿Cuántas vacaciones tengo?', 1, 'Legitime Frage – aber als einzige Frage wirkt sie zu direkt.'), r('No, nada.', 0, 'Gar keine Frage wirkt desinteressiert.')] },
    ],
    end: { es: 'Muchas gracias. Nos pondremos en contacto con usted la semana que viene.', de: 'Vielen Dank. Wir melden uns nächste Woche bei Ihnen.' },
  },
  {
    id: 'd-c1-seminario', level: 'C1', icon: '🎤', title: 'Exposición en el seminario', role: 'Lola moderiert das Seminar', scene: 'Du hältst ein Referat und beantwortest Rückfragen.',
    turns: [
      { es: 'Bueno, tienes la palabra. ¿Cómo vas a estructurar tu exposición?', de: 'Du hast das Wort. Wie wirst du dein Referat gliedern?', replies: [r('En primer lugar, presentaré el marco teórico; a continuación, expondré los resultados y, por último, plantearé algunas conclusiones.', 2), r('En primer lugar presentaría el marco teórico, después los resultados.', 1, 'Für einen festen Plan nimmt man das Futur („presentaré“), nicht den Konditional.'), r('Primero hablo un poco y luego ya veremos.', 0, 'Zu unstrukturiert für ein Seminar.')] },
      { es: 'Una compañera pregunta: «¿No crees que la muestra es demasiado pequeña?»', de: 'Eine Kommilitonin fragt: „Ist die Stichprobe nicht zu klein?“', replies: [r('Es una observación pertinente. Si bien la muestra es limitada, los resultados coinciden con estudios previos.', 2), r('Por muy pequeña que es la muestra, los resultados son válidos.', 1, '„Por muy … que“ + Subjuntivo: „por muy pequeña que sea“.'), r('No, la muestra está bien. Siguiente pregunta.', 0, 'Kritik einfach abzublocken, wirkt unprofessionell.')] },
      { es: 'Otro compañero: «¿Qué implicaciones prácticas tiene tu estudio?»', de: 'Ein Kommilitone: „Welche praktischen Folgen hat deine Studie?“', replies: [r('Cabría pensar que estos datos podrían ser útiles para diseñar materiales didácticos.', 2), r('Está claro que cambiará totalmente la enseñanza del español.', 1, 'Zu absolut – in der Wissenschaft schwächt man ab (Hedging): „cabría pensar…“.'), r('Ni idea, la verdad.', 0, 'Unpassend im Seminar.')] },
      { es: 'Se nos acaba el tiempo. ¿Quieres añadir algo para cerrar?', de: 'Uns läuft die Zeit davon. Möchtest du zum Schluss noch etwas sagen?', replies: [r('Solo agradecer sus preguntas; en definitiva, queda mucho por investigar en este campo.', 2), r('Nada más. Adiós.', 1, 'Etwas abrupt – ein kurzer Dank und Ausblick wirkt besser.'), r('Lo que quería decir es lo que he dicho.', 0, 'Inhaltsleer.')] },
    ],
    end: { es: '¡Muchas gracias! Ha sido una exposición muy clara.', de: 'Vielen Dank! Das war ein sehr klares Referat.' },
  },
  {
    id: 'd-c2-ironia', level: 'C2', icon: '😏', title: 'Un día redondo', role: 'Lola ist ironisch gelaunt', scene: 'Erkenne Ironie und spiel mit Redewendungen.',
    turns: [
      { es: '¡Vaya día! He perdido el tren, me ha pillado la lluvia y encima la cafetería estaba cerrada. ¡Qué maravilla!', de: 'Was für ein Tag! Zug verpasst, in den Regen gekommen und obendrein war das Café zu. Wunderbar!', replies: [r('¡Menudo día! Vamos, que no te puedes quejar… 😉', 2, 'Du hast die Ironie erkannt und spielst mit.'), r('¡Menudo día! Lo siento mucho por tú.', 1, 'Nach Präposition: „por ti“.'), r('¡Qué bien! Me alegro de que hayas tenido un día maravilloso.', 0, '„¡Qué maravilla!“ war ironisch gemeint.')] },
      { es: 'Y para colmo, mi jefe me ha dicho que «a ver si mañana llego antes».', de: 'Und zu allem Überfluss meinte mein Chef: „Mal sehen, ob du morgen früher kommst.“', replies: [r('Ya, como si el tren dependiera de ti…', 2), r('Ya, como si el tren depende de ti…', 1, '„Como si“ + Subjuntivo imperfecto: „dependiera“.'), r('Tiene razón, deberías levantarte antes.', 0, 'Grammatisch korrekt, aber wenig einfühlsam 😅')] },
      { es: 'En fin… ¿te apetece que hagamos algo esta noche para olvidarlo?', de: 'Na ja … hast du Lust, heute Abend etwas zu machen, um es zu vergessen?', replies: [r('No me vendría nada mal. ¿Qué tal unas tapas en el barrio?', 2, 'Litotes: „no me vendría nada mal“ = sehr gern.'), r('No me vendría nada bien. ¿Unas tapas?', 1, '„Nada bien“ bedeutet das Gegenteil – gemeint ist „no me vendría nada mal“.'), r('Sí, que hagamos algo.', 0, 'Unidiomatisch – antworte mit einem Vorschlag.')] },
      { es: '¡Hecho! Y esta vez llego puntual… o eso dicen.', de: 'Abgemacht! Und diesmal bin ich pünktlich … sagt man jedenfalls.', replies: [r('Ya, ya… Cuando las ranas críen pelo. 😄', 2, '„Cuando las ranas críen pelo“ = wenn Ostern und Weihnachten auf einen Tag fallen.'), r('Ojalá llegas puntual.', 1, '„Ojalá“ + Subjuntivo: „llegues“.'), r('Seguro que llegarás muy puntual.', 1, 'Korrekt, aber du lässt die ironische Vorlage liegen.')] },
    ],
    end: { es: '¡Qué mala eres! Nos vemos a las nueve. 😄', de: 'Du bist ja gemein! Wir sehen uns um neun. 😄' },
  },
];
export const dialogueById = (id: string) => DIALOGUES.find((d) => d.id === id);
