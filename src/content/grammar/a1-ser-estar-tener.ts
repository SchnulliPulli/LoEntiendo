import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-ser-estar-tener',
  level: 'A1',
  title: 'ser, estar, tener und hay',
  summary: 'Die vier wichtigsten Verben für Vorstellen, Beschreiben und Orte. Alle sind unregelmäßig.',
  sections: [
    {
      heading: 'Die Formen',
      body: 'Lerne diese Formen auswendig – du brauchst sie in jedem Gespräch.',
      table: {
        head: ['', 'ser', 'estar', 'tener'],
        rows: [
          ['yo', 'soy', 'estoy', 'tengo'],
          ['tú', 'eres', 'estás', 'tienes'],
          ['él/ella/usted', 'es', 'está', 'tiene'],
          ['nosotros/-as', 'somos', 'estamos', 'tenemos'],
          ['vosotros/-as', 'sois', 'estáis', 'tenéis'],
          ['ellos/ellas/ustedes', 'son', 'están', 'tienen'],
        ],
      },
    },
    {
      heading: 'Wann welches Verb?',
      body: '- **ser**: Name, Herkunft, Beruf, Nationalität, Charakter, Zeit, Besitz.\n- **estar**: Befinden, vorübergehender Zustand, Ort, wo sich etwas befindet.\n- **tener**: Besitz, Familie, Alter (**tengo 20 años** – nicht „ich bin 20“).',
      examples: [
        { es: 'Soy Marta y soy de Valencia.', de: 'Ich bin Marta und komme aus Valencia.' },
        { es: 'Mi hermano es médico.', de: 'Mein Bruder ist Arzt.' },
        { es: '¿Cómo estás? – Estoy cansada.', de: 'Wie geht’s dir? – Ich bin müde.' },
        { es: 'Tengo dos hermanos y treinta años.', de: 'Ich habe zwei Geschwister und bin dreißig.' },
      ],
    },
    {
      heading: 'hay oder está?',
      body: '**hay** (es gibt) steht mit *unbestimmten* Dingen – ein, zwei, viele, kein. Es verändert sich nie, auch im Plural.\n**estar** steht mit *bestimmten* Dingen – der, die, mein, dieser.',
      examples: [
        { es: 'En mi calle hay una farmacia y dos bancos.', de: 'In meiner Straße gibt es eine Apotheke und zwei Banken.' },
        { es: 'La farmacia está al lado del banco.', de: 'Die Apotheke ist neben der Bank.' },
        { es: '¿Hay un supermercado por aquí?', de: 'Gibt es hier einen Supermarkt?' },
      ],
    },
  ],
  exercises: [
    { id: 'g-a1-set-1', type: 'gap', text: 'Nosotros ___ de Alemania.', answers: [['somos']] },
    { id: 'g-a1-set-2', type: 'gap', text: '¿Cuántos años ___ (tú)?', answers: [['tienes']], explanation: 'Das Alter wird mit tener ausgedrückt.' },
    { id: 'g-a1-set-3', type: 'choice', prompt: 'La catedral ___ en la plaza.', options: ['es', 'está', 'hay', 'tiene'], answer: 1, explanation: 'Ort eines bestimmten Gebäudes → estar.' },
    { id: 'g-a1-set-4', type: 'choice', prompt: 'En mi barrio ___ un parque muy grande.', options: ['es', 'está', 'hay', 'tiene'], answer: 2, explanation: 'Unbestimmt („ein Park“) → hay.' },
    { id: 'g-a1-set-5', type: 'gap', text: 'Mis padres ___ muy simpáticos, pero hoy ___ cansados.', answers: [['son'], ['están']] },
    { id: 'g-a1-set-6', type: 'translate', direction: 'de-es', prompt: 'Ich habe einen Bruder und eine Schwester.', answers: ['Tengo un hermano y una hermana', 'Yo tengo un hermano y una hermana'] },
  ],
  related: ['a2-ser-vs-estar'],
};
