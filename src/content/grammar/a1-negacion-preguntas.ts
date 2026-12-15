import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-negacion-preguntas',
  level: 'A1',
  title: 'Fragewörter und Verneinung',
  summary: 'Fragen stellen, nach Auswahl und Mengen fragen, Sätze verneinen.',
  sections: [
    {
      heading: 'Fragewörter',
      body: 'Fragewörter tragen immer einen Akzent, und Fragen haben ¿ am Anfang und ? am Ende.',
      table: {
        head: ['Fragewort', 'Bedeutung', 'Beispiel'],
        rows: [
          ['¿Quién? / ¿Quiénes?', 'wer', '¿Quién es tu profesor?'],
          ['¿Qué?', 'was / welche(r) + Nomen', '¿Qué estudias? · ¿Qué libro prefieres?'],
          ['¿Cuál? / ¿Cuáles?', 'welche(r) aus einer Gruppe', '¿Cuál es tu número de teléfono?'],
          ['¿Cuánto/-a/-os/-as?', 'wie viel(e)', '¿Cuántos años tienes?'],
          ['¿Dónde? ¿De dónde? ¿Adónde?', 'wo · woher · wohin', '¿De dónde eres? · ¿Adónde vas?'],
          ['¿Cómo?', 'wie', '¿Cómo te llamas?'],
          ['¿Cuándo?', 'wann', '¿Cuándo vuelves?'],
          ['¿Por qué?', 'warum', '¿Por qué estudias español?'],
        ],
      },
      examples: [{ es: '¿Por qué estudias español? – Porque quiero viajar a México.', de: 'Warum lernst du Spanisch? – Weil ich nach Mexiko reisen will. (Antwort: porque, zusammen und ohne Akzent)' }],
    },
    {
      heading: 'Verneinung',
      body: '- Einfach: **no** steht direkt vor dem Verb: *No hablo francés.*\n- Doppelte Verneinung ist richtig: **no … nada / nunca / nadie**: *No tengo nada. · No fumo nunca.*\n- Steht nada/nunca vor dem Verb, entfällt no: *Nunca fumo.*\n- Zustimmung: *A mí también.* (ich auch) · *A mí tampoco.* (ich auch nicht)',
    },
  ],
  exercises: [
    { id: 'g-a1-np-1', type: 'choice', prompt: '¿___ vives? – En Berlín.', options: ['Cómo', 'Dónde', 'Cuándo', 'Quién'], answer: 1 },
    { id: 'g-a1-np-2', type: 'choice', prompt: '¿___ hermanos tienes? – Tengo dos.', options: ['Cuánto', 'Cuántas', 'Cuántos', 'Cuál'], answer: 2 },
    { id: 'g-a1-np-3', type: 'gap', text: '¿___ no quieres salir? – Porque estoy cansado.', answers: [['Por qué', 'por qué']] },
    { id: 'g-a1-np-4', type: 'choice', prompt: '¿___ es tu color preferido? – El azul.', options: ['Qué', 'Cuál', 'Quién', 'Cómo'], answer: 1 },
    { id: 'g-a1-np-5', type: 'translate', direction: 'de-es', prompt: 'Ich habe nichts.', answers: ['No tengo nada'] },
    { id: 'g-a1-np-6', type: 'choice', prompt: 'No me gusta el café. – A mí ___.', options: ['también', 'tampoco', 'sí', 'nada'], answer: 1 },
  ],
};
