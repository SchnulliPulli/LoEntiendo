import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-reflexivos',
  level: 'A1',
  title: 'Reflexive Verben & Tagesablauf',
  summary: 'Verben mit „se“ im Infinitiv (levantarse, ducharse …) brauchen ein Reflexivpronomen vor der konjugierten Form.',
  sections: [
    {
      heading: 'Formen',
      body: 'Das Pronomen steht **vor** dem konjugierten Verb. Das Verb selbst wird normal konjugiert (auch mit Stammwechsel: *acostarse → me acuesto*).',
      table: {
        head: ['', 'levantarse', 'acostarse (o>ue)'],
        rows: [
          ['yo', 'me levanto', 'me acuesto'],
          ['tú', 'te levantas', 'te acuestas'],
          ['él/ella/usted', 'se levanta', 'se acuesta'],
          ['nosotros/-as', 'nos levantamos', 'nos acostamos'],
          ['vosotros/-as', 'os levantáis', 'os acostáis'],
          ['ellos/ellas/ustedes', 'se levantan', 'se acuestan'],
        ],
      },
    },
    {
      heading: 'Mit Infinitiv',
      body: 'Mit zweitem Verb darf das Pronomen **davor** oder **angehängt** stehen – es muss zur Person passen: *Quiero levantarme temprano. = Me quiero levantar temprano.*',
      examples: [
        { es: 'Me despierto a las siete y me ducho.', de: 'Ich wache um sieben auf und dusche.' },
        { es: 'Mis hijos se acuestan a las nueve.', de: 'Meine Kinder gehen um neun ins Bett.' },
        { es: 'Voy a vestirme.', de: 'Ich ziehe mich gleich an.' },
      ],
    },
    {
      heading: 'Tagesablauf: nützliche Wörter',
      body: 'por la mañana · por la tarde · por la noche · temprano · tarde · primero · luego · después · a las ocho · de lunes a viernes · todos los días',
    },
  ],
  exercises: [
    { id: 'g-a1-rf-1', type: 'gap', text: 'Yo ___ levanto a las siete.', answers: [['me']] },
    { id: 'g-a1-rf-2', type: 'gap', text: 'Mi hermano ___ (ducharse) por la noche.', answers: [['se ducha']] },
    { id: 'g-a1-rf-3', type: 'gap', text: 'Nosotros ___ (acostarse) tarde los sábados.', answers: [['nos acostamos']] },
    { id: 'g-a1-rf-4', type: 'choice', prompt: '¿A qué hora ___ (tú)?', options: ['te despiertas', 'se despiertas', 'me despiertas', 'despiertas te'], answer: 0 },
    { id: 'g-a1-rf-5', type: 'order', prompt: 'Ich stehe um acht Uhr auf.', words: ['Me', 'levanto', 'a', 'las', 'ocho'] },
    { id: 'g-a1-rf-6', type: 'translate', direction: 'de-es', prompt: 'Sie duschen sich am Morgen.', answers: ['Se duchan por la mañana', 'Ellos se duchan por la mañana', 'Ellas se duchan por la mañana'] },
  ],
};
