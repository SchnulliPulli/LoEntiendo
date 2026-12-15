import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-presente-regular',
  level: 'A1',
  title: 'Präsens: regelmäßige Verben',
  summary: 'Drei Konjugationen (-ar, -er, -ir) mit festen Endungen. Das Subjektpronomen ist meist überflüssig.',
  sections: [
    {
      heading: 'Die Endungen',
      body: 'Streiche -ar/-er/-ir vom Infinitiv und hänge die Endung an den Stamm. **Das Subjektpronomen lässt man normalerweise weg** – die Endung zeigt die Person.',
      table: {
        head: ['', 'hablar', 'comer', 'vivir'],
        rows: [
          ['yo', 'hablo', 'como', 'vivo'],
          ['tú', 'hablas', 'comes', 'vives'],
          ['él/ella/usted', 'habla', 'come', 'vive'],
          ['nosotros/-as', 'hablamos', 'comemos', 'vivimos'],
          ['vosotros/-as', 'habláis', 'coméis', 'vivís'],
          ['ellos/ellas/ustedes', 'hablan', 'comen', 'viven'],
        ],
      },
      examples: [
        { es: 'Hablo alemán y un poco de español.', de: 'Ich spreche Deutsch und ein wenig Spanisch.' },
        { es: '¿Vives en Berlín?', de: 'Wohnst du in Berlin?' },
      ],
    },
    {
      heading: 'Gebrauch',
      body: '- Gewohnheiten und Tatsachen: *Trabajo en un banco.*\n- Gegenwärtiges: *Ahora como.*\n- Nahe Zukunft (oft): *Mañana viajo a Madrid.*\n\nIn Lateinamerika wird „vosotros“ durch **ustedes** ersetzt (*ustedes hablan*).',
    },
  ],
  exercises: [
    { id: 'g-a1-pr-1', type: 'gap', text: 'Yo ___ (hablar) español.', answers: [['hablo']] },
    { id: 'g-a1-pr-2', type: 'gap', text: 'Nosotros ___ (comer) a las dos.', answers: [['comemos']] },
    { id: 'g-a1-pr-3', type: 'choice', prompt: 'Ellos ___ en Madrid.', options: ['vive', 'viven', 'vives', 'vivimos'], answer: 1 },
    { id: 'g-a1-pr-4', type: 'translate', direction: 'de-es', prompt: 'Du wohnst in Berlin.', answers: ['Vives en Berlín', 'Tú vives en Berlín'] },
  ],
  related: ['a1-ser-estar-tener'],
};
