import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-muy-mucho', level: 'A1', title: 'muy vs. mucho',
  summary: 'muy steht vor Adjektiven und Adverbien (unveränderlich); mucho/-a/-os/-as vor Nomen oder nach dem Verb.',
  sections: [
    {
      heading: 'Die Regel',
      body: '- **muy + Adjektiv**: *una ciudad muy bonita*\n- **muy + Adverb**: *Estamos muy bien. Habla muy rápidamente.*\n- **mucho/-a/-os/-as + Nomen** (passt sich an): *mucho calor, mucha gente, muchos amigos, muchas personas*\n- **Verb + mucho** (unveränderlich): *Me gusta mucho. Come mucho.*\n\nEselsbrücke: Steht ein Nomen dabei → **mucho**, mit Anpassung. Wird ein Adjektiv/Adverb verstärkt → **muy**.',
      examples: [
        { es: 'En Sevilla hace mucho calor.', de: 'In Sevilla ist es sehr heiß.' },
        { es: 'Jorge es muy simpático.', de: 'Jorge ist sehr nett.' },
        { es: 'Jürgen bebe mucha cerveza.', de: 'Jürgen trinkt viel Bier.' },
      ],
    },
  ],
  exercises: [
    { id: 'g-a1-mm-1', type: 'gap', text: 'San Sebastián es una ciudad ___ bonita.', answers: [['muy']] },
    { id: 'g-a1-mm-2', type: 'gap', text: 'En el norte llueve ___.', answers: [['mucho']] },
    { id: 'g-a1-mm-3', type: 'gap', text: 'Marta tiene ___ amigos en Núremberg.', answers: [['muchos']] },
    { id: 'g-a1-mm-4', type: 'gap', text: 'En la exposición hay ___ personas.', answers: [['muchas']] },
    { id: 'g-a1-mm-5', type: 'choice', prompt: 'Estamos ___ bien.', options: ['muy', 'mucho', 'mucha', 'muchos'], answer: 0 },
    { id: 'g-a1-mm-6', type: 'translate', direction: 'de-es', prompt: 'Ich mag Nürnberg sehr.', answers: ['Me gusta mucho Núremberg', 'Me gusta mucho Nuremberg'] },
  ],
};
