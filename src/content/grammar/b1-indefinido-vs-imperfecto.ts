import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'b1-indefinido-vs-imperfecto',
  level: 'B1',
  title: 'Indefinido vs. Imperfecto',
  summary: 'Indefinido erzählt abgeschlossene Ereignisse (Vordergrund), Imperfecto beschreibt Kulisse, Gewohnheit und Dauer (Hintergrund).',
  sections: [
    {
      heading: 'Denkmodell: Film',
      body: '**Indefinido** = der Handlungsstrang („Dann passierte …“).\n**Imperfecto** = Szenerie, Gewohnheit, Gleichzeitiges („Es war … / Er pflegte …“).',
      examples: [
        { es: 'Cuando llegué, llovía y mis hermanos jugaban.', de: 'Als ich ankam, regnete es und meine Geschwister spielten.' },
        { es: 'De niño veraneaba en Cádiz.', de: 'Als Kind verbrachte ich die Sommer in Cádiz.' },
        { es: 'Ayer fui al cine y vi una película.', de: 'Gestern ging ich ins Kino und sah einen Film.' },
      ],
    },
    {
      heading: 'Signalwörter',
      body: '- Indefinido: *ayer, anoche, el año pasado, de repente, una vez, en 2019*\n- Imperfecto: *siempre, a menudo, cada día, de niño, mientras, todos los veranos*',
    },
    {
      heading: 'Verben mit Bedeutungsunterschied',
      body: '**saber**: *Sabía la respuesta* (Zustand) vs. *Supe la verdad* (erfuhr). **conocer**: *Conocía a Ana* vs. *Conocí a Ana* (lernte kennen). **querer**: *Quería ir* vs. *No quiso ir* (weigerte sich).',
    },
  ],
  exercises: [
    { id: 'g-b1-ii-1', type: 'choice', prompt: 'Mientras yo ___, sonó el teléfono.', options: ['cociné', 'cocinaba'], answer: 1, explanation: 'Laufende Handlung als Hintergrund → Imperfecto.' },
    { id: 'g-b1-ii-2', type: 'choice', prompt: 'De repente la luz ___.', options: ['se apagó', 'se apagaba'], answer: 0 },
    { id: 'g-b1-ii-3', type: 'gap', text: 'Cuando (ser) ___ pequeño, (vivir) ___ en Lima.', answers: [['era'], ['vivía']] },
    { id: 'g-b1-ii-4', type: 'translate', direction: 'de-es', prompt: 'Gestern habe ich Marta kennengelernt.', answers: ['Ayer conocí a Marta'] },
  ],
  related: ['a2-preterito-indefinido', 'a2-imperfecto'],
};
