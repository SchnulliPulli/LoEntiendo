import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-hora-frecuencia', level: 'A1', title: 'Uhrzeit, Häufigkeit & Zeitangaben',
  summary: 'Nach der Uhrzeit fragen, Öffnungszeiten, Häufigkeitsadverbien und Tageszeiten.',
  sections: [
    {
      heading: 'Uhrzeit',
      body: 'Fragen: *¿Qué hora es? / ¿Tienes hora? / ¿Me puedes decir la hora?* – Antwort: **Es la una …**, **Son las dos / tres …**.\n- *y cuarto*, *y media*, *menos cuarto*, *menos diez*, *en punto*\n- *Son las diez y cuarto de la noche.*\n- Beginn/Ende: *¿A qué hora abre?* – *A las diez.* / **de … a …**, **desde las … hasta las …**\n- *abierto/-a ≠ cerrado/-a*: *La tienda está cerrada los domingos.*',
    },
    {
      heading: 'Mahlzeiten in Spanien',
      body: '- *desayunar* 7:30–10 · *comer/almorzar* 14–16 · *merendar* 17:30–19 · *cenar* 21–23 Uhr.\n- Zwischen: **entre las dos y las cuatro**.',
    },
    {
      heading: 'Häufigkeit',
      body: '**siempre → casi siempre → a menudo → a veces → casi nunca → nunca**\n- Mengen: *una vez / dos veces por semana, una vez al año.*\n- Mit **nunca / casi nunca** nach dem Verb braucht man *no*: *No veo la tele nunca.* = *Nunca veo la tele.*',
    },
    {
      heading: 'Zeitangaben',
      body: '*por la mañana / tarde / noche*, *a mediodía*, *a medianoche*; *el lunes por la mañana*; *los martes* (jeden Dienstag); *todos los días = cada día*; *todo el día*; *antes de comer*, *después de la cena*; *sobre las once* = ungefähr.',
      examples: [
        { es: 'Los españoles cenan entre las nueve y las once.', de: 'Die Spanier essen zwischen neun und elf Uhr zu Abend.' },
        { es: 'Normalmente me acuesto sobre las once.', de: 'Normalerweise gehe ich gegen elf Uhr schlafen.' },
      ],
    },
  ],
  exercises: [
    { id: 'g-a1-hf-1', type: 'choice', prompt: '08:45 – Son ___.', options: ['las ocho y cuarenta y cinco', 'las nueve menos cuarto', 'las nueve y cuarto', 'las ocho menos cuarto'], answer: 1 },
    { id: 'g-a1-hf-2', type: 'translate', direction: 'de-es', prompt: 'Es ist halb neun.', answers: ['Son las ocho y media'] },
    { id: 'g-a1-hf-3', type: 'translate', direction: 'de-es', prompt: 'Es ist Viertel nach eins.', answers: ['Es la una y cuarto'] },
    { id: 'g-a1-hf-4', type: 'gap', text: 'El museo está ___ los lunes. (geschlossen)', answers: [['cerrado']] },
    { id: 'g-a1-hf-5', type: 'order', prompt: 'Ich sehe nie fern.', words: ['No', 'veo', 'nunca', 'la', 'tele'] },
    { id: 'g-a1-hf-6', type: 'match', prompt: 'Ordne zu.', pairs: [['siempre', 'immer'], ['a veces', 'manchmal'], ['casi nunca', 'fast nie'], ['a menudo', 'oft']] },
  ],
};
