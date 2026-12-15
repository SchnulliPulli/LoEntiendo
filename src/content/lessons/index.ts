import type { Lesson } from '../../types';

/**
 * Lernpfad. Jede Lektion: Lernziel + Übungsmix. Neue Lektion = Objekt ergänzen.
 * Reihenfolge im Array = Reihenfolge im Pfad (innerhalb des Levels nach `unit`).
 */
export const LESSONS: Lesson[] = [
  {
    id: 'a1-u1-saludos', level: 'A1', unit: 1, title: 'Saludos y presentaciones',
    objective: 'Ich kann mich begrüßen, vorstellen und nach dem Namen fragen.',
    grammarIds: ['a1-presente-regular'], vocabTopic: 'saludos',
    exercises: [
      { id: 'l-a1u1-1', type: 'match', prompt: 'Ordne zu.', pairs: [['hola', 'hallo'], ['gracias', 'danke'], ['por favor', 'bitte'], ['perdón', 'Entschuldigung']] },
      { id: 'l-a1u1-2', type: 'choice', prompt: 'Wie sagst du „Ich heiße Ana“?', options: ['Soy llamo Ana', 'Me llamo Ana', 'Llamo yo Ana', 'Me llama Ana'], answer: 1 },
      { id: 'l-a1u1-3', type: 'listen', mode: 'dictation', speak: 'Buenos días, me llamo Carlos.', answers: ['Buenos días, me llamo Carlos'] },
      { id: 'l-a1u1-4', type: 'order', prompt: 'Wie geht es dir?', words: ['Cómo', 'estás'] },
      { id: 'l-a1u1-5', type: 'translate', direction: 'de-es', prompt: 'Guten Morgen, wie geht es Ihnen?', answers: ['Buenos días, ¿cómo está usted?', 'Buenos días ¿cómo está?'] },
      { id: 'l-a1u1-6', type: 'speak', prompt: 'Sprich den Satz nach.', target: 'Mucho gusto, me llamo Ana.' },
    ],
  },
  {
    id: 'a1-u2-presentar', level: 'A1', unit: 2, title: 'Personen vorstellen',
    objective: 'Ich kann andere Personen vorstellen: Name, Herkunft, Beruf, Sprachen, Alter.',
    grammarIds: ['a1-articulos', 'a1-ser-estar-tener'], vocabTopic: 'Berufe',
    exercises: [
      { id: 'l-a1u2-1', type: 'match', prompt: 'Ordne zu.', pairs: [['cantante', 'Sänger/in'], ['futbolista', 'Fußballspieler/in'], ['arquitecto', 'Architekt/in'], ['médico', 'Arzt/Ärztin']] },
      { id: 'l-a1u2-2', type: 'choice', prompt: '¿De dónde es Shakira? – Es ___, de Barranquilla.', options: ['colombiano', 'colombiana', 'colombia', 'colombianos'], answer: 1 },
      { id: 'l-a1u2-3', type: 'gap', text: '¿Qué lenguas ___ (hablar, ella)? – Habla español e inglés.', answers: [['habla']] },
      { id: 'l-a1u2-4', type: 'translate', direction: 'de-es', prompt: 'Das ist Gerard. Er ist Spanier und Fußballspieler.', answers: ['Este es Gerard. Es español y futbolista', 'Este es Gerard. Es español y es futbolista'] },
      { id: 'l-a1u2-5', type: 'choice', prompt: '¿Por qué estudias español? – ___ viajar a Latinoamérica.', options: ['Porque', 'Para', 'Por', 'Pero'], answer: 1 },
      { id: 'l-a1u2-6', type: 'order', prompt: 'Sie arbeitet in einem Büro in Barcelona.', words: ['Trabaja', 'en', 'una', 'oficina', 'en', 'Barcelona'] },
    ],
  },
  {
    id: 'a1-u3-familia', level: 'A1', unit: 3, title: 'Familie & Aussehen',
    objective: 'Ich kann meine Familie, das Aussehen und den Charakter von Personen beschreiben.',
    grammarIds: ['a1-posesivos-demostrativos', 'a1-ser-estar-tener'], vocabTopic: 'Verwandschaftsbeziehungen',
    exercises: [
      { id: 'l-a1u3-1', type: 'match', prompt: 'Ordne zu.', pairs: [['el abuelo', 'Großvater'], ['la prima', 'Cousine'], ['el sobrino', 'Neffe'], ['los tíos', 'Onkel und Tante']] },
      { id: 'l-a1u3-2', type: 'choice', prompt: 'Mi hermana ___ muy simpática y ___ el pelo largo.', options: ['es / tiene', 'está / es', 'tiene / es', 'es / es'], answer: 0 },
      { id: 'l-a1u3-3', type: 'gap', text: 'Shakira ___ casada con Gerard. (Zivilstand)', answers: [['está']] },
      { id: 'l-a1u3-4', type: 'choice', prompt: 'Welches Wort ist das Gegenteil von „abierto“?', options: ['cerrado', 'alegre', 'serio', 'tímido'], answer: 0 },
      { id: 'l-a1u3-5', type: 'translate', direction: 'de-es', prompt: 'Meine Mutter ist groß und schlank und trägt eine Brille.', answers: ['Mi madre es alta y delgada y lleva gafas', 'Mi madre es alta y delgada y tiene gafas', 'Mi mamá es alta y delgada y lleva gafas'] },
      { id: 'l-a1u3-6', type: 'listen', mode: 'dictation', speak: 'Mi padre es muy alto y muy simpático.', answers: ['Mi padre es muy alto y muy simpático'] },
    ],
  },
  {
    id: 'a1-u4-viajes', level: 'A1', unit: 4, title: 'Reisen & Vorlieben',
    objective: 'Ich kann sagen, was ich mag, wie ich reise und wie das Wetter ist.',
    grammarIds: ['a1-gustar', 'a1-muy-mucho'], vocabTopic: 'Wetter',
    exercises: [
      { id: 'l-a1u4-1', type: 'match', prompt: 'Ordne zu.', pairs: [['hace calor', 'es ist heiß'], ['llueve', 'es regnet'], ['nieva', 'es schneit'], ['hace viento', 'es ist windig']] },
      { id: 'l-a1u4-2', type: 'choice', prompt: 'A mis padres ___ viajar en tren.', options: ['le gusta', 'les gusta', 'les gustan', 'les gustas'], answer: 1 },
      { id: 'l-a1u4-3', type: 'gap', text: 'Prefiero viajar ___ avión. (mit dem)', answers: [['en']] },
      { id: 'l-a1u4-4', type: 'choice', prompt: 'No me gusta la montaña. – A mí ___.', options: ['también', 'tampoco', 'sí', 'no'], answer: 1 },
      { id: 'l-a1u4-5', type: 'translate', direction: 'de-es', prompt: 'Im Sommer ist es in Sevilla sehr heiß.', answers: ['En verano hace mucho calor en Sevilla', 'En Sevilla hace mucho calor en verano'] },
      { id: 'l-a1u4-6', type: 'gap', text: 'Viajo dos o tres ___ al año.', answers: [['veces']] },
    ],
  },
  {
    id: 'a1-u5-ciudad', level: 'A1', unit: 5, title: 'Meine Stadt & Wegbeschreibung',
    objective: 'Ich kann Stadt und Viertel beschreiben und nach dem Weg fragen.',
    grammarIds: ['a1-lugar-camino', 'a1-preposiciones'], vocabTopic: 'Wegbeschreibungen',
    exercises: [
      { id: 'l-a1u5-1', type: 'match', prompt: 'Ordne zu.', pairs: [['a la derecha', 'rechts'], ['a la izquierda', 'links'], ['todo recto', 'geradeaus'], ['enfrente de', 'gegenüber von']] },
      { id: 'l-a1u5-2', type: 'choice', prompt: 'En mi barrio ___ dos supermercados.', options: ['hay', 'está', 'son', 'es'], answer: 0 },
      { id: 'l-a1u5-3', type: 'choice', prompt: 'La estación ___ al final de la calle.', options: ['hay', 'está', 'tiene', 'son'], answer: 1 },
      { id: 'l-a1u5-4', type: 'translate', direction: 'de-es', prompt: 'Gehen Sie geradeaus und biegen Sie links ab.', answers: ['Siga todo recto y gire a la izquierda', 'Sigue todo recto y gira a la izquierda', 'Siga todo recto y doble a la izquierda'] },
      { id: 'l-a1u5-5', type: 'listen', mode: 'dictation', speak: 'Perdone, ¿dónde está el Ayuntamiento?', answers: ['Perdone, ¿dónde está el Ayuntamiento?', 'Perdone dónde está el Ayuntamiento'] },
      { id: 'l-a1u5-6', type: 'order', prompt: 'Es gibt keinen Geldautomaten in der Nähe.', words: ['No', 'hay', 'ningún', 'cajero', 'cerca'] },
    ],
  },
  {
    id: 'a1-u6-compras', level: 'A1', unit: 6, title: 'Einkaufen & Kleidung',
    objective: 'Ich kann Kleidung beschreiben und Objektpronomen (lo, la, los, las) benutzen.',
    grammarIds: ['a1-pronombres-objeto', 'a1-que-cual'], vocabTopic: 'Kleidung',
    exercises: [
      { id: 'l-a1u6-1', type: 'match', prompt: 'Ordne zu.', pairs: [['la camisa', 'das Hemd'], ['los zapatos', 'die Schuhe'], ['el abrigo', 'der Mantel'], ['la falda', 'der Rock']] },
      { id: 'l-a1u6-2', type: 'gap', text: 'Una camiseta ___ (schwarz). Quiero comprar una camiseta negra.', answers: [['negra']] },
      { id: 'l-a1u6-3', type: 'choice', prompt: 'Las botas: ___ quiero negras.', options: ['lo', 'la', 'los', 'las'], answer: 3 },
      { id: 'l-a1u6-4', type: 'choice', prompt: '¿___ de estos dos jerséis prefieres?', options: ['Qué', 'Cuál', 'Cuáles', 'Quién'], answer: 1 },
      { id: 'l-a1u6-5', type: 'translate', direction: 'de-es', prompt: 'Die Hose ist zu klassisch und ein bisschen unbequem.', answers: ['El pantalón es demasiado clásico y un poco incómodo'] },
      { id: 'l-a1u6-6', type: 'translate', direction: 'de-es', prompt: 'In den Bars isst man Tapas.', answers: ['En los bares se comen tapas'] },
    ],
  },
  {
    id: 'a1-u7-dia', level: 'A1', unit: 7, title: 'Mein Tag',
    objective: 'Ich kann meinen Tagesablauf mit Uhrzeiten und Häufigkeit beschreiben.',
    grammarIds: ['a1-reflexivos', 'a1-hora-frecuencia', 'a1-presente-irregular'], vocabTopic: 'Tagesablauf',
    exercises: [
      { id: 'l-a1u7-1', type: 'match', prompt: 'Ordne zu.', pairs: [['levantarse', 'aufstehen'], ['ducharse', 'duschen'], ['acostarse', 'schlafen gehen'], ['volver', 'zurückkehren']] },
      { id: 'l-a1u7-2', type: 'gap', text: 'Yo ___ (acostarse) a las once.', answers: [['me acuesto']] },
      { id: 'l-a1u7-3', type: 'gap', text: 'Yo ___ (salir) de casa a las ocho.', answers: [['salgo']] },
      { id: 'l-a1u7-4', type: 'choice', prompt: '17:45 – Son las ___.', options: ['cinco y cuarenta y cinco', 'seis menos cuarto', 'seis y cuarto', 'cinco menos cuarto'], answer: 1 },
      { id: 'l-a1u7-5', type: 'translate', direction: 'de-es', prompt: 'Ich sehe nie abends fern.', answers: ['Nunca veo la tele por la noche', 'No veo nunca la tele por la noche', 'Nunca veo la televisión por la noche'] },
      { id: 'l-a1u7-6', type: 'listen', mode: 'dictation', speak: 'Pablo se levanta a las siete y desayuna a las ocho y media.', answers: ['Pablo se levanta a las siete y desayuna a las ocho y media'] },
    ],
  },
  {
    id: 'a1-u8-perfecto', level: 'A1', unit: 8, title: 'Reiseerfahrungen',
    objective: 'Ich kann über Erlebnisse berichten (pretérito perfecto) und sagen, was ich kann.',
    grammarIds: ['a1-preterito-perfecto', 'a1-saber-poder'], vocabTopic: 'Reiseerfahrungen',
    exercises: [
      { id: 'l-a1u8-1', type: 'match', prompt: 'Partizip zuordnen.', pairs: [['hacer', 'hecho'], ['escribir', 'escrito'], ['poner', 'puesto'], ['volver', 'vuelto'], ['decir', 'dicho']] },
      { id: 'l-a1u8-2', type: 'gap', text: 'Hoy ___ (yo, visitar) el centro histórico.', answers: [['he visitado']] },
      { id: 'l-a1u8-3', type: 'gap', text: 'Todavía no ___ (nosotros, comprar) los billetes.', answers: [['hemos comprado']] },
      { id: 'l-a1u8-4', type: 'choice', prompt: '¿___ has estado alguna vez en México?', options: ['Ya', 'Todavía', 'Nunca', 'Ayer'], answer: 0 },
      { id: 'l-a1u8-5', type: 'translate', direction: 'de-es', prompt: 'Bist du schon einmal in Spanien gewesen?', answers: ['¿Has estado alguna vez en España?', 'Has estado alguna vez en España', '¿Has estado ya alguna vez en España?'] },
      { id: 'l-a1u8-6', type: 'choice', prompt: 'Silvia ___ bailar flamenco, pero hoy no ___ bailar: está enferma.', options: ['sabe / puede', 'puede / sabe', 'sabe / sabe', 'puede / puede'], answer: 0 },
    ],
  },
  {
    id: 'a2-u1-pasado', level: 'A2', unit: 1, title: 'Mi fin de semana',
    objective: 'Ich kann einfach über vergangene Ereignisse berichten.',
    grammarIds: ['a2-ser-vs-estar'], vocabTopic: 'viajes',
    exercises: [
      { id: 'l-a2u1-1', type: 'gap', text: 'Ayer ___ (yo, comer) paella.', answers: [['comí']] },
      { id: 'l-a2u1-2', type: 'choice', prompt: 'El sábado nosotros ___ al cine.', options: ['vamos', 'fuimos', 'íbamos', 'iremos'], answer: 1 },
      { id: 'l-a2u1-3', type: 'listen', mode: 'choice', speak: 'El domingo visité a mi abuela y comimos juntos.', question: 'Was tat die Person am Sonntag?', options: ['Sie ging ins Kino', 'Sie besuchte die Großmutter', 'Sie blieb zu Hause', 'Sie reiste'], answer: 1 },
      { id: 'l-a2u1-4', type: 'translate', direction: 'es-de', prompt: 'Anoche cené con mis amigos.', answers: ['Gestern Abend habe ich mit meinen Freunden zu Abend gegessen', 'Gestern Abend aß ich mit meinen Freunden zu Abend'] },
      { id: 'l-a2u1-5', type: 'order', prompt: 'Am Montag habe ich gearbeitet.', words: ['El', 'lunes', 'trabajé'] },
    ],
  },
  {
    id: 'b1-u1-opinion', level: 'B1', unit: 1, title: 'Opinar y desear',
    objective: 'Ich kann Meinungen äußern und Wünsche mit Subjuntivo formulieren.',
    grammarIds: ['b1-subjuntivo-presente', 'b1-indefinido-vs-imperfecto'], vocabTopic: 'opinion',
    exercises: [
      { id: 'l-b1u1-1', type: 'choice', prompt: 'Creo que ___ razón. (positiv)', options: ['tenga', 'tiene', 'tuviera', 'tuvo'], answer: 1 },
      { id: 'l-b1u1-2', type: 'choice', prompt: 'No creo que ___ razón.', options: ['tiene', 'tenga', 'tendrá', 'tenía'], answer: 1 },
      { id: 'l-b1u1-3', type: 'gap', text: 'Espero que (tú, poder) ___ venir mañana.', answers: [['puedas']] },
      { id: 'l-b1u1-4', type: 'translate', direction: 'de-es', prompt: 'Es ist wichtig, dass du Spanisch sprichst.', answers: ['Es importante que hables español', 'Es importante que tú hables español'] },
      { id: 'l-b1u1-5', type: 'speak', prompt: 'Sprich frei nach und achte auf den Rhythmus.', target: 'En mi opinión, es importante que todos hablemos con respeto.' },
    ],
  },
  {
    id: 'b2-u1-hipotesis', level: 'B2', unit: 1, title: 'Hipótesis y argumentación',
    objective: 'Ich kann Hypothesen aufstellen und differenziert argumentieren.',
    grammarIds: ['b2-condicionales'], vocabTopic: 'trabajo',
    exercises: [
      { id: 'l-b2u1-1', type: 'gap', text: 'Si ___ (yo, ser) tú, aceptaría el trabajo.', answers: [['fuera', 'fuese']] },
      { id: 'l-b2u1-2', type: 'gap', text: 'De haberlo sabido, te ___ (yo, avisar).', answers: [['habría avisado', 'hubiera avisado']] },
      { id: 'l-b2u1-3', type: 'choice', prompt: 'Welche Konstruktion drückt Irrealität in der Gegenwart aus?', options: ['si + presente', 'si + imperfecto de subj. + condicional', 'si + futuro', 'si + indefinido'], answer: 1 },
      { id: 'l-b2u1-4', type: 'listen', mode: 'dictation', speak: 'Si tuviera más tiempo, viajaría por toda Sudamérica.', answers: ['Si tuviera más tiempo, viajaría por toda Sudamérica', 'Si tuviese más tiempo, viajaría por toda Sudamérica'] },
    ],
  },
  {
    id: 'c1-u1-registro', level: 'C1', unit: 1, title: 'Registro y matices',
    objective: 'Ich kann Register wechseln und Nuancen präzise ausdrücken.',
    vocabTopic: 'matices',
    exercises: [
      { id: 'l-c1u1-1', type: 'choice', prompt: 'Welcher Ausdruck ist formeller?', options: ['Te mando un mail', 'Le remito el documento adjunto', 'Te paso el archivo', 'Ahí va el fichero'], answer: 1 },
      { id: 'l-c1u1-2', type: 'choice', prompt: '„Aunque ___ tarde, iremos.“ (Konzession, Unsicherheit)', options: ['es', 'sea', 'fue', 'será'], answer: 1, explanation: 'Aunque + Subj. = hypothetisch/irrelevant; + Ind. = tatsächlicher Fakt.' },
      { id: 'l-c1u1-3', type: 'match', prompt: 'Ordne Ausdruck und Bedeutung zu.', pairs: [['a regañadientes', 'widerwillig'], ['a todas luces', 'offensichtlich'], ['menoscabar', 'schmälern'], ['desvelar', 'enthüllen']] },
      { id: 'l-c1u1-4', type: 'translate', direction: 'de-es', prompt: 'Er stimmte widerwillig zu.', answers: ['Aceptó a regañadientes', 'Accedió a regañadientes'] },
    ],
  },
  {
    id: 'c2-u1-idiomatica', level: 'C2', unit: 1, title: 'Modismos y variedades',
    objective: 'Ich verstehe und verwende Redewendungen und erkenne regionale Varietäten.',
    grammarIds: ['c2-variedades'], vocabTopic: 'modismos',
    exercises: [
      { id: 'l-c2u1-1', type: 'choice', prompt: '„No tiene pelos en la lengua“ bedeutet …', options: ['Er ist kahl', 'Er nimmt kein Blatt vor den Mund', 'Er spricht undeutlich', 'Er schweigt'], answer: 1 },
      { id: 'l-c2u1-2', type: 'choice', prompt: 'Welche Form ist Voseo?', options: ['tú tienes', 'vos tenés', 'usted tiene', 'vosotros tenéis'], answer: 1 },
      { id: 'l-c2u1-3', type: 'translate', direction: 'es-de', prompt: 'Me dieron gato por liebre.', answers: ['Sie haben mich übers Ohr gehauen', 'Man hat mich übers Ohr gehauen', 'Man hat mich über den Tisch gezogen'] },
    ],
  },
];

export const lessonById = (id: string) => LESSONS.find((l) => l.id === id);
