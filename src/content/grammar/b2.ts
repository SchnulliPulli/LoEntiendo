import type { GrammarTopic } from '../../types';
import { ch, gap, mt, tr } from './a2-helpers';

const P = ['yo', 'tú', 'él/ella/usted', 'nosotros/-as', 'vosotros/-as', 'ellos/ellas/ustedes'];

export const subjImp: GrammarTopic = {
  id: 'b2-subjuntivo-imperfecto', level: 'B2', title: 'Subjuntivo imperfecto: Bildung und Zeitenfolge',
  summary: 'Aus der 3. Person Plural Indefinido gebildet. Steht nach Auslösern in der Vergangenheit, im Konditional und in irrealen Bedingungen.',
  related: ['b2-condicionales', 'b2-subjuntivo-perfecto', 'b1-subjuntivo-presente'],
  sections: [
    {
      heading: 'Bildung',
      body: 'Nimm die **3. Person Plural Indefinido**, streiche **-ron** und hänge **-ra** oder **-se** an (beide Formen sind gleichwertig; *-ra* ist häufiger). *nosotros* bekommt eine Tilde.\n- hablaron → *hablara / hablase* · comieron → *comiera* · vivieron → *viviera*\n- Alle Unregelmäßigkeiten des Indefinido bleiben: tuvieron → *tuviera*, fueron → *fuera* (ser/ir), dijeron → *dijera*, pidieron → *pidiera*, durmieron → *durmiera*, leyeron → *leyera*, hicieron → *hiciera*.',
      table: { head: ['', 'hablar', 'tener', 'ser / ir'], rows: P.map((p, i) => [p, ['hablara', 'hablaras', 'hablara', 'habláramos', 'hablarais', 'hablaran'][i], ['tuviera', 'tuvieras', 'tuviera', 'tuviéramos', 'tuvierais', 'tuvieran'][i], ['fuera', 'fueras', 'fuera', 'fuéramos', 'fuerais', 'fueran'][i]]) },
    },
    {
      heading: 'Wann?',
      body: '1. **Zeitenfolge:** Steht der Auslöser in einer Vergangenheitszeit oder im Konditional, folgt Subjuntivo imperfecto: *Quiero que vengas → Quería / Quise / Querría que vinieras.* · *Me pidió que lo ayudara.*\n2. **Irreale Bedingung (Gegenwart):** *Si tuviera tiempo, viajaría más.*\n3. **como si** (als ob) – immer Subj. Imperfecto/Pluscuamperfecto: *Habla como si fuera el jefe.*\n4. **Höflichkeit:** *Quisiera hablar con usted.*\n5. **ojalá + imperfecto**: unwahrscheinlicher Wunsch: *Ojalá tuviera más tiempo* (habe ich aber nicht).',
      examples: [
        { es: 'Mis padres querían que estudiara Derecho.', de: 'Meine Eltern wollten, dass ich Jura studiere.' },
        { es: 'Me sorprendió que no hubiera nadie.', de: 'Es überraschte mich, dass niemand da war.' },
        { es: 'Si fuera rico, no trabajaría.', de: 'Wenn ich reich wäre, würde ich nicht arbeiten.' },
      ],
    },
  ],
  exercises: [
    gap('g-b2-si-1', 'Mi madre quería que yo ___ (estudiar) medicina.', [['estudiara', 'estudiase']]),
    gap('g-b2-si-2', 'Le pedí que me ___ (decir) la verdad.', [['dijera', 'dijese']]),
    gap('g-b2-si-3', 'Si ___ (tener, yo) más tiempo, aprendería japonés.', [['tuviera', 'tuviese']]),
    gap('g-b2-si-4', 'Habla como si lo ___ (saber) todo.', [['supiera', 'supiese']]),
    gap('g-b2-si-5', 'Fue una pena que no ___ (poder, vosotros) venir.', [['pudierais', 'pudieseis']]),
    gap('g-b2-si-6', 'Ojalá ___ (ser) verano todo el año.', [['fuera', 'fuese']]),
    ch('g-b2-si-7', 'Me gustaría que ___ más a menudo.', ['vienes', 'vengas', 'vinieras', 'vendrías'], 2, 'Konditional im Hauptsatz → Subj. imperfecto'),
    tr('g-b2-si-8', 'Er bat mich, das Fenster zu schließen.', ['Me pidió que cerrara la ventana', 'Me pidió que cerrase la ventana']),
  ],
};

export const subjPerf: GrammarTopic = {
  id: 'b2-subjuntivo-perfecto', level: 'B2', title: 'Subjuntivo perfecto & pluscuamperfecto',
  summary: 'haya + Partizip und hubiera + Partizip: abgeschlossene Handlungen im Subjuntivo – Bewertung, Zweifel und irreale Vergangenheit.',
  related: ['b2-subjuntivo-imperfecto', 'b2-condicionales', 'b1-pluscuamperfecto'],
  sections: [
    {
      heading: 'Subjuntivo perfecto: haya + Partizip',
      body: '**haya, hayas, haya, hayamos, hayáis, hayan + Partizip.** Für bereits abgeschlossene Handlungen, wenn der Auslöser im Präsens/Futur steht:\n- *Me alegro de que hayas aprobado.* (du hast bestanden)\n- *No creo que haya llegado todavía.*\n- Zukunft, die dann abgeschlossen ist: *Cuando hayas terminado, avísame.*',
    },
    {
      heading: 'Subjuntivo pluscuamperfecto: hubiera + Partizip',
      body: '**hubiera (hubiese), hubieras, hubiera, hubiéramos, hubierais, hubieran + Partizip.**\n- Vorzeitigkeit nach Vergangenheitsauslöser: *Me molestó que no me hubieras llamado.*\n- **Irreale Vergangenheit:** *Si hubiera estudiado, habría aprobado.* (hat er aber nicht)\n- **Bedauern:** *Ojalá no lo hubiera dicho.* · **como si** + Vorzeitigkeit: *Me miró como si hubiera visto un fantasma.*',
      table: { head: ['Auslöser', 'gleichzeitig / später', 'vorher (abgeschlossen)'], rows: [
        ['Präsens / Futur / Imperativ', 'Subj. presente (venga)', 'Subj. perfecto (haya venido)'],
        ['Vergangenheit / Konditional', 'Subj. imperfecto (viniera)', 'Subj. pluscuamperfecto (hubiera venido)'],
      ] },
      examples: [
        { es: 'Espero que hayáis disfrutado del viaje.', de: 'Ich hoffe, ihr habt die Reise genossen.' },
        { es: 'Si me lo hubieras dicho antes, te habría ayudado.', de: 'Wenn du es mir früher gesagt hättest, hätte ich dir geholfen.' },
      ],
    },
  ],
  exercises: [
    gap('g-b2-sp-1', 'Me alegro de que ___ ___ (venir, tú).', [['hayas'], ['venido']]),
    gap('g-b2-sp-2', 'No creo que ella ___ ___ (terminar) ya.', [['haya'], ['terminado']]),
    gap('g-b2-sp-3', 'Si ___ ___ (salir, nosotros) antes, no habríamos perdido el tren.', [['hubiéramos', 'hubiésemos'], ['salido']]),
    gap('g-b2-sp-4', 'Ojalá no ___ ___ (decir, yo) eso ayer.', [['hubiera', 'hubiese'], ['dicho']]),
    gap('g-b2-sp-5', 'Cuando ___ ___ (leer, tú) el informe, dime qué opinas.', [['hayas'], ['leído']]),
    ch('g-b2-sp-6', 'Me extrañó que no me ___.', ['hayas llamado', 'hubieras llamado', 'has llamado', 'habías llamado'], 1),
    tr('g-b2-sp-7', 'Wenn ich das gewusst hätte, wäre ich nicht gekommen.', ['Si lo hubiera sabido, no habría venido', 'Si lo hubiera sabido, no hubiera venido', 'Si hubiera sabido eso, no habría venido', 'Si lo hubiese sabido, no habría venido']),
  ],
};

export const subordinadas: GrammarTopic = {
  id: 'b2-subjuntivo-subordinadas', level: 'B2', title: 'Nebensätze: Zweck, Zeit, Konzession, Bedingung',
  summary: 'Die Konjunktionen nach Bedeutung – mit Moduswahl in allen Zeitebenen.',
  related: ['b1-subjuntivo-conectores', 'c1-oraciones-concesivas', 'b2-condicionales'],
  sections: [
    {
      heading: 'Übersicht',
      body: '- **Zweck** (immer Subj.): *para que, a fin de que, con el objetivo de que*\n- **Zeit** (Zukunft → Subj., sonst Ind.): *cuando, en cuanto, tan pronto como, hasta que, mientras, una vez que* · immer Subj.: *antes de que*\n- **Bedingung** (Subj.): *siempre que / siempre y cuando* (sofern), *con tal de que, a no ser que, a menos que, en caso de que, salvo que*\n- **Konzession:** *aunque, a pesar de que, por mucho que* – Ind. = Tatsache, Subj. = Möglichkeit oder bekannte Info, die man abwertet\n- **Folge** (Ind.): *así que, de modo que, por lo tanto* · **Art und Weise** *de modo que* + Subj. = Absicht („so dass“)\n- **sin que** (immer Subj.): *Salió sin que nadie lo viera.*',
    },
    {
      heading: 'Zeitenfolge',
      body: 'In der Vergangenheit wandert der Subjuntivo ins Imperfecto: *Te lo explico para que lo entiendas → Te lo expliqué para que lo entendieras.* · *Me iré antes de que llegue → Me fui antes de que llegara.*',
      examples: [
        { es: 'Te presto el coche siempre que me lo devuelvas mañana.', de: 'Ich leihe dir das Auto, sofern du es mir morgen zurückgibst.' },
        { es: 'Por mucho que insistas, no voy a cambiar de opinión.', de: 'Egal wie sehr du darauf bestehst, ich ändere meine Meinung nicht.' },
        { es: 'Lo hicimos sin que nadie se diera cuenta.', de: 'Wir taten es, ohne dass jemand es merkte.' },
      ],
    },
  ],
  exercises: [
    gap('g-b2-sub-1', 'Te dejo mis apuntes para que ___ (estudiar, tú).', [['estudies']]),
    gap('g-b2-sub-2', 'Le di mis apuntes para que ___ (estudiar, él).', [['estudiara', 'estudiase']]),
    gap('g-b2-sub-3', 'Iremos a la playa a no ser que ___ (llover).', [['llueva']]),
    gap('g-b2-sub-4', 'En cuanto ___ (saber, yo) algo, te escribo.', [['sepa']]),
    gap('g-b2-sub-5', 'Salimos de casa sin que los niños se ___ (despertar).', [['despertaran', 'despertasen']]),
    gap('g-b2-sub-6', 'En caso de que ___ (necesitar, usted) ayuda, llame a este número.', [['necesite']]),
    ch('g-b2-sub-7', 'Aunque ___ cansado, terminó el trabajo. (Tatsache: er war müde)', ['estuviera', 'estaba', 'esté', 'estará'], 1),
    tr('g-b2-sub-8', 'Ruf mich an, sobald du ankommst.', ['Llámame en cuanto llegues', 'Llámame tan pronto como llegues', 'Llámame cuando llegues']),
  ],
};

export const pasiva: GrammarTopic = {
  id: 'b2-pasiva', level: 'B2', title: 'Passiv: ser + Partizip, pasiva refleja, unpersönliche Sätze',
  summary: 'Drei Wege, den Handelnden in den Hintergrund zu rücken – und wann welcher natürlich klingt.',
  related: ['b1-impersonal-se', 'c1-nominalizacion'],
  sections: [
    {
      heading: 'Die Formen',
      body: '- **Vorgangspassiv: ser + Partizip (+ por)** – Partizip passt sich an: *La catedral fue construida en el siglo XIII.* Klingt formell (Presse, Geschichte, Wissenschaft).\n- **Zustandspassiv: estar + Partizip** – Ergebnis: *La tienda está cerrada.*\n- **pasiva refleja: se + 3. Person** (Verb nach dem Subjekt): *Se construyeron muchos puentes.* – im Alltag die häufigste Form, **ohne** Agens.\n- **se impersonal** (mit Personen-OD + a, immer Singular): *Se detuvo a los sospechosos.*\n- **3. Person Plural**: *Me han robado la bici.*',
    },
    {
      heading: 'Stilregeln',
      body: '- Mit Agens (*por …*) nur **ser**-Passiv: *El cuadro fue pintado por Goya.*\n- Im Spanischen wird das Passiv viel seltener genutzt als im Deutschen – oft klingt Aktiv oder *se* natürlicher.\n- Objektvoranstellung + Pronomen (Topikalisierung) ist eine Alternative: *Este libro lo escribió mi abuelo.*',
      examples: [
        { es: 'El acuerdo fue firmado por ambos gobiernos.', de: 'Das Abkommen wurde von beiden Regierungen unterzeichnet.' },
        { es: 'Se venden entradas en la taquilla.', de: 'Eintrittskarten werden an der Kasse verkauft.' },
        { es: 'La puerta está abierta.', de: 'Die Tür ist offen.' },
      ],
    },
  ],
  exercises: [
    gap('g-b2-pa-1', 'El Quijote ___ ___ (escribir) por Cervantes.', [['fue'], ['escrito']]),
    gap('g-b2-pa-2', 'Las ventanas ___ ___ (abrir) por el portero a las ocho.', [['fueron', 'son'], ['abiertas']]),
    gap('g-b2-pa-3', 'En esta tienda ___ ___ (reparar) bicicletas.', [['se'], ['reparan']]),
    gap('g-b2-pa-4', 'El museo ya ___ ___ (cerrar) cuando llegamos. (Zustand)', [['estaba'], ['cerrado']]),
    ch('g-b2-pa-5', 'Welcher Satz ist korrekt?', ['Se buscan camareros.', 'Se busca camareros con experiencia por el jefe.', 'Se buscan a los camareros.', 'Son buscado camareros.'], 0),
    ch('g-b2-pa-6', 'Was klingt im Alltag am natürlichsten? „Mir wurde das Fahrrad gestohlen.“', ['La bici me fue robada.', 'Me han robado la bici.', 'Se fue robada la bici.', 'La bici está robada por alguien.'], 1),
    tr('g-b2-pa-7', 'Das Haus wurde 1920 gebaut.', ['La casa fue construida en 1920', 'La casa se construyó en 1920']),
  ],
};

export const futPerf: GrammarTopic = {
  id: 'b2-futuro-perfecto', level: 'B2', title: 'Futuro perfecto & condicional perfecto',
  summary: 'habré hecho / habría hecho: Abgeschlossenes in der Zukunft, Vermutungen über die Vergangenheit und irreale Folgen.',
  related: ['b1-futuro-simple', 'b1-condicional', 'b2-condicionales'],
  sections: [
    {
      heading: 'Futuro perfecto: habré + Partizip',
      body: '- **Abgeschlossen bis zu einem Zeitpunkt in der Zukunft:** *Para el viernes habré terminado el informe.*\n- **Vermutung über die nahe Vergangenheit** (≈ Perfecto): *—No contesta. —Se habrá dormido.* (er ist wohl eingeschlafen)',
    },
    {
      heading: 'Condicional perfecto: habría + Partizip',
      body: '- **Irreale Folge in der Vergangenheit:** *Si hubieras venido, te habrías divertido.*\n- **Vermutung über weiter zurückliegende Vergangenheit** (≈ Pluscuamperfecto): *Cuando llegué, ya se habrían ido.*\n- **Vorwurf / Bedauern:** *Yo no lo habría hecho así.* · *Me habría gustado verte.*\n\nVermutungs-Schema: Präsens → **Futuro** (estará) · Perfecto → **Futuro perfecto** (habrá estado) · Indefinido/Imperfecto → **Condicional** (estaría) · Pluscuamperfecto → **Condicional perfecto** (habría estado).',
      examples: [
        { es: 'Dentro de un año habremos ahorrado lo suficiente.', de: 'In einem Jahr werden wir genug gespart haben.' },
        { es: 'Habrá perdido el tren.', de: 'Er hat wohl den Zug verpasst.' },
        { es: 'Me habría encantado conocerla.', de: 'Ich hätte sie sehr gern kennengelernt.' },
      ],
    },
  ],
  exercises: [
    gap('g-b2-fp-1', 'A las diez ya ___ ___ (cenar, nosotros).', [['habremos'], ['cenado']]),
    gap('g-b2-fp-2', 'Ana no ha venido; se ___ ___ (olvidar). (Vermutung)', [['habrá'], ['olvidado']]),
    gap('g-b2-fp-3', 'Si me hubieras avisado, te ___ ___ (esperar, yo).', [['habría', 'hubiera'], ['esperado']]),
    gap('g-b2-fp-4', 'Me ___ ___ (gustar) ir, pero estaba enfermo.', [['habría', 'hubiera'], ['gustado']]),
    ch('g-b2-fp-5', '„Er war wohl schon gegangen.“', ['Ya se habrá ido.', 'Ya se habría ido.', 'Ya se iría.', 'Ya se va.'], 1),
    tr('g-b2-fp-6', 'Bis Juni werde ich mein Studium abgeschlossen haben.', ['Para junio habré terminado la carrera', 'Para junio habré terminado mis estudios', 'En junio habré terminado la carrera']),
  ],
};

export const conectoresB2: GrammarTopic = {
  id: 'b2-conectores', level: 'B2', title: 'Konnektoren & Textgliederung',
  summary: 'Texte strukturieren: einleiten, aufzählen, ergänzen, entgegensetzen, begründen, folgern und abschließen.',
  related: ['b1-conectores', 'c1-registro-formal', 'c2-retorica'],
  sections: [
    {
      heading: 'Nach Funktion',
      body: '- **Einleiten:** en primer lugar, para empezar, cabe destacar que, en cuanto a, con respecto a\n- **Ergänzen:** además, asimismo, también, es más, por otra parte, incluso\n- **Gegensatz:** sin embargo, no obstante, en cambio, por el contrario, aun así, ahora bien\n- **Konzession:** aunque, a pesar de (que), si bien, pese a (que)\n- **Grund:** ya que, puesto que, dado que, debido a (que), a causa de\n- **Folge:** por (lo) tanto, por consiguiente, así pues, de ahí que (+ Subj.), en consecuencia\n- **Beispiel / Präzisierung:** por ejemplo, es decir, o sea, en otras palabras, concretamente\n- **Abschluss:** en conclusión, en resumen, para terminar, en definitiva, por último',
    },
    {
      heading: 'Achtung',
      body: '- *de ahí que* verlangt **Subjuntivo**: *Hay mucho paro; de ahí que tantos jóvenes emigren.*\n- *ya que / puesto que* stehen oft am Satzanfang (wie *como*), *porque* nicht.\n- *sin embargo* / *no obstante* zwischen Satzzeichen: *…; sin embargo, …*',
      examples: [
        { es: 'El proyecto es caro; no obstante, merece la pena.', de: 'Das Projekt ist teuer; dennoch lohnt es sich.' },
        { es: 'Dado que no hubo quórum, se aplazó la votación.', de: 'Da keine Beschlussfähigkeit bestand, wurde die Abstimmung vertagt.' },
      ],
    },
  ],
  exercises: [
    ch('g-b2-cn-1', 'Es un buen candidato; ___, le falta experiencia.', ['por lo tanto', 'sin embargo', 'ya que', 'además'], 1),
    ch('g-b2-cn-2', '___ no hay presupuesto, cancelaremos el viaje.', ['Puesto que', 'No obstante', 'Es decir', 'En cambio'], 0),
    gap('g-b2-cn-3', 'Los precios han subido; de ahí que la gente ___ (consumir) menos.', [['consuma']]),
    ch('g-b2-cn-4', 'Welcher Konnektor leitet eine Schlussfolgerung ein?', ['asimismo', 'por consiguiente', 'si bien', 'en cuanto a'], 1),
    mt('g-b2-cn-5', 'Ordne Funktion und Konnektor zu.', [['Ergänzung', 'asimismo'], ['Gegensatz', 'en cambio'], ['Grund', 'dado que'], ['Abschluss', 'en definitiva']]),
    tr('g-b2-cn-6', 'Mit anderen Worten: Wir brauchen mehr Zeit.', ['En otras palabras, necesitamos más tiempo', 'Es decir, necesitamos más tiempo', 'O sea, necesitamos más tiempo']),
  ],
};

export const serEstarAv: GrammarTopic = {
  id: 'b2-ser-estar-avanzado', level: 'B2', title: 'ser/estar mit Adjektiven – Bedeutungswechsel',
  summary: 'Viele Adjektive ändern mit ser oder estar ihre Bedeutung – und manche Ausdrücke gibt es nur mit einem der beiden.',
  related: ['a2-ser-vs-estar', 'b2-verbos-cambio'],
  sections: [
    {
      heading: 'Bedeutungswechsel',
      body: 'Faustregel: **ser** = Wesen, Eigenschaft · **estar** = Zustand, Ergebnis, subjektiver Eindruck.',
      table: { head: ['Adjektiv', 'mit ser', 'mit estar'], rows: [
        ['listo', 'klug', 'fertig, bereit'], ['malo', 'schlecht, böse', 'krank'], ['bueno', 'gut (Qualität)', 'lecker / attraktiv (ugs.)'], ['rico', 'reich', 'lecker'],
        ['aburrido', 'langweilig', 'gelangweilt'], ['atento', 'aufmerksam, höflich', 'aufmerksam (gerade)'], ['despierto', 'aufgeweckt', 'wach'], ['vivo', 'lebhaft, schlau', 'lebendig'],
        ['orgulloso', 'hochmütig', 'stolz (auf etwas)'], ['verde', 'grün', 'unreif'], ['delicado', 'heikel, empfindlich', 'gesundheitlich angeschlagen'], ['negro', 'schwarz', 'wütend (ugs.)'],
      ] },
    },
    {
      heading: 'Feste Verbindungen',
      body: '- **ser:** ser consciente de, ser capaz de, ser de + Material/Herkunft, ser + Ereignis-Ort (*La fiesta es en mi casa*)\n- **estar:** estar de acuerdo, estar de vacaciones, estar de buen/mal humor, estar a punto de, estar por + Inf. (kurz davor sein), estar harto de, estar hecho polvo\n- **estar + Partizip** = Ergebnis (*está roto*), **ser + Partizip** = Passiv (*fue roto*)',
      examples: [
        { es: 'Este niño es muy listo, pero todavía no está listo para el examen.', de: 'Dieses Kind ist sehr klug, aber noch nicht bereit für die Prüfung.' },
        { es: 'Las fresas todavía están verdes.', de: 'Die Erdbeeren sind noch unreif.' },
      ],
    },
  ],
  exercises: [
    gap('g-b2-se-1', '¿___ (vosotros) listos? Nos vamos en cinco minutos. (fertig)', [['Estáis']]),
    gap('g-b2-se-2', 'La película ___ aburridísima; todos ___ aburridos.', [['era', 'es', 'fue'], ['estaban', 'están', 'estábamos']]),
    gap('g-b2-se-3', 'No fue a trabajar porque ___ malo. (krank)', [['estaba', 'está']]),
    gap('g-b2-se-4', 'Esta paella ___ riquísima.', [['está']]),
    ch('g-b2-se-5', '„Er ist sich des Problems bewusst.“', ['Está consciente del problema.', 'Es consciente del problema.', 'Hay consciente del problema.', 'Tiene consciente del problema.'], 1),
    ch('g-b2-se-6', 'La conferencia ___ en el aula 3.', ['está', 'es', 'hay', 'tiene'], 1, 'Ereignis-Ort → ser'),
    tr('g-b2-se-7', 'Ich habe es satt zu warten.', ['Estoy harto de esperar', 'Estoy harta de esperar']),
  ],
};

export const cambio: GrammarTopic = {
  id: 'b2-verbos-cambio', level: 'B2', title: 'Verben der Veränderung: ponerse, volverse, hacerse, quedarse, convertirse',
  summary: 'Das deutsche „werden“ hat im Spanischen viele Entsprechungen – je nach Dauer, Absicht und Art der Veränderung.',
  related: ['b2-ser-estar-avanzado'],
  sections: [
    {
      heading: 'Die Verben',
      body: '- **ponerse + Adjektiv**: plötzliche, vorübergehende Veränderung (Stimmung, Aussehen): *Se puso rojo / nervioso / triste.*\n- **volverse + Adjektiv**: tiefgreifende, oft negative Charakteränderung: *Se ha vuelto muy egoísta.*\n- **hacerse + Nomen/Adjektiv**: bewusst, durch eigene Anstrengung oder schrittweise: *Se hizo médico / rico / famoso. · Se hace tarde.*\n- **llegar a ser**: nach langem Weg: *Llegó a ser presidente.*\n- **convertirse en + Nomen**: Umwandlung: *La ciudad se convirtió en un centro turístico.*\n- **quedarse + Adjektiv**: Ergebnis eines Ereignisses (oft Verlust): *Se quedó ciego / viudo / sin trabajo / sorprendido.*',
      examples: [
        { es: 'Cuando oyó la noticia, se puso pálido.', de: 'Als er die Nachricht hörte, wurde er blass.' },
        { es: 'Con los años se ha vuelto más tranquilo.', de: 'Mit den Jahren ist er ruhiger geworden.' },
        { es: 'Se quedó sin palabras.', de: 'Ihr fehlten die Worte.' },
      ],
    },
  ],
  exercises: [
    gap('g-b2-vc-1', 'Cuando la vio, se ___ (poner, él) muy nervioso.', [['puso']]),
    gap('g-b2-vc-2', 'Después de tantos años de esfuerzo, se ___ (hacer) abogada.', [['hizo']]),
    gap('g-b2-vc-3', 'El pueblo se ___ (convertir) en un destino de moda.', [['convirtió', 'ha convertido']]),
    gap('g-b2-vc-4', 'Tras el accidente se ___ (quedar) sin trabajo.', [['quedó']]),
    ch('g-b2-vc-5', '„Seit er berühmt ist, ist er arrogant geworden.“', ['Desde que es famoso, se ha puesto arrogante.', 'Desde que es famoso, se ha vuelto arrogante.', 'Desde que es famoso, se ha quedado arrogante.', 'Desde que es famoso, ha convertido arrogante.'], 1),
    tr('g-b2-vc-6', 'Es wird spät.', ['Se hace tarde', 'Se está haciendo tarde']),
  ],
};
