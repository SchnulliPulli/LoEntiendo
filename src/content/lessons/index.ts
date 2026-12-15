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
