import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a2-ser-vs-estar',
  level: 'A2',
  title: 'ser vs. estar',
  summary: '„ser“ beschreibt Identität und Wesen, „estar“ Zustände und Orte. Bei manchen Adjektiven ändert sich die Bedeutung.',
  sections: [
    {
      heading: 'Grundregel',
      body: '**ser** = *was/wer etwas ist* (Identität, Herkunft, Beruf, Material, Zeit, Eigenschaft).\n**estar** = *wie/wo etwas gerade ist* (Zustand, Ort, Ergebnis, Gerundio).',
      table: {
        head: ['ser', 'estar'],
        rows: [
          ['Soy profesor.', 'Estoy cansado.'],
          ['Es de Chile.', 'Está en Santiago.'],
          ['La mesa es de madera.', 'La mesa está rota.'],
          ['Son las tres.', 'Estamos hablando.'],
        ],
      },
    },
    {
      heading: 'Bedeutungswechsel',
      body: 'Gleiches Adjektiv, anderer Sinn:',
      examples: [
        { es: 'Es listo.', de: 'Er ist klug.' },
        { es: 'Está listo.', de: 'Er ist bereit/fertig.' },
        { es: 'Es aburrido.', de: 'Er/es ist langweilig.' },
        { es: 'Está aburrido.', de: 'Ihm ist langweilig.' },
        { es: 'Es malo.', de: 'Er ist schlecht/böse.' },
        { es: 'Está malo.', de: 'Er ist krank (umgangssprachlich).' },
      ],
    },
  ],
  exercises: [
    { id: 'g-a2-se-1', type: 'choice', prompt: 'Mi hermano ___ médico.', options: ['es', 'está'], answer: 0, explanation: 'Beruf → ser.' },
    { id: 'g-a2-se-2', type: 'choice', prompt: 'El café ___ frío.', options: ['es', 'está'], answer: 1, explanation: 'Zustand → estar.' },
    { id: 'g-a2-se-3', type: 'gap', text: 'La fiesta ___ en mi casa.', answers: [['es']], explanation: 'Ereignisse „finden statt“ mit ser.' },
    { id: 'g-a2-se-4', type: 'choice', prompt: 'Juan ___ muy listo: resuelve todo.', options: ['es', 'está'], answer: 0 },
  ],
};
