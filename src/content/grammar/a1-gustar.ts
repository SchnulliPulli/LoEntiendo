import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-gustar',
  level: 'A1',
  title: 'gustar, encantar & Co.',
  summary: 'Vorlieben ausdrücken: Bei gustar ist das Ding das Subjekt, die Person steht im Dativ (me, te, le …).',
  sections: [
    {
      heading: 'Das Prinzip',
      body: 'Wörtlich heißt *me gusta el café* „der Kaffee gefällt mir“. Das Verb richtet sich nach dem, **was gefällt**:\n- Singular oder Infinitiv → **gusta**\n- Plural → **gustan**',
      table: {
        head: ['Person', 'Pronomen', 'Beispiel'],
        rows: [
          ['yo (a mí)', 'me', 'Me gusta la música.'],
          ['tú (a ti)', 'te', 'Te gustan los gatos.'],
          ['él/ella/usted (a él, a Ana …)', 'le', 'A Ana le gusta bailar.'],
          ['nosotros (a nosotros)', 'nos', 'Nos gusta viajar.'],
          ['vosotros (a vosotros)', 'os', '¿Os gustan las películas?'],
          ['ellos/ustedes (a ellos …)', 'les', 'A mis padres les gusta el campo.'],
        ],
      },
    },
    {
      heading: 'Verstärken und widersprechen',
      body: '- Stärker: **encantar** (*Me encanta el chocolate*), Wunsch: **apetecer** (*¿Te apetece un café?*).\n- Vorliebe: **preferir** (*Prefiero el té.*) – hier ist die Person Subjekt.\n- Antworten: *A mí también.* / *A mí tampoco.* / *Pues a mí sí.* / *Pues a mí no.*',
      examples: [
        { es: '– Me gusta mucho el cine. – A mí también.', de: '– Ich mag Kino sehr. – Ich auch.' },
        { es: '– No me gusta madrugar. – A mí tampoco.', de: '– Ich stehe nicht gern früh auf. – Ich auch nicht.' },
      ],
    },
  ],
  exercises: [
    { id: 'g-a1-gu-1', type: 'choice', prompt: 'Me ___ las películas de aventuras.', options: ['gusta', 'gustan', 'gusto', 'gustas'], answer: 1 },
    { id: 'g-a1-gu-2', type: 'gap', text: 'A mi hermano ___ gusta nadar.', answers: [['le']] },
    { id: 'g-a1-gu-3', type: 'gap', text: '¿A vosotros ___ gusta viajar en tren?', answers: [['os']] },
    { id: 'g-a1-gu-4', type: 'choice', prompt: 'No me gusta el frío. – A mí ___.', options: ['también', 'tampoco', 'sí', 'mucho'], answer: 1 },
    { id: 'g-a1-gu-5', type: 'translate', direction: 'de-es', prompt: 'Mir gefällt die Stadt.', answers: ['Me gusta la ciudad'] },
    { id: 'g-a1-gu-6', type: 'translate', direction: 'de-es', prompt: 'Meinen Eltern gefallen die Berge.', answers: ['A mis padres les gustan las montañas'] },
  ],
};
