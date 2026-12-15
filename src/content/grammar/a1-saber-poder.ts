import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-saber-poder', level: 'A1', title: 'saber vs. poder, querer, tener que',
  summary: 'saber = Wissen/Können (gelernt), poder = Möglichkeit/Erlaubnis. Dazu die wichtigsten Modalverben mit Infinitiv.',
  sections: [
    {
      heading: 'saber oder poder?',
      body: '**saber** + Infinitiv: eine **erlernte Fähigkeit** (*Sé nadar*) und **Wissen** (*Sé tu número*).\n**poder** + Infinitiv: **Möglichkeit** oder **Erlaubnis** (*¿Puedo abrir la ventana?*). Wer schwimmen *kann* (saber), aber heute ein Loch im Ohr hat, *kann nicht* (no puede).',
      table: {
        head: ['', 'saber', 'poder [o→ue]'],
        rows: [
          ['yo', 'sé', 'puedo'],
          ['tú', 'sabes', 'puedes'],
          ['él/ella/usted', 'sabe', 'puede'],
          ['nosotros', 'sabemos', 'podemos'],
          ['vosotros', 'sabéis', 'podéis'],
          ['ellos/ustedes', 'saben', 'pueden'],
        ],
      },
      examples: [
        { es: 'Marta sabe conducir muy bien, pero hoy no puede conducir: el taxi está en el taller.', de: 'Marta kann sehr gut fahren, aber heute kann sie nicht: das Taxi ist in der Werkstatt.' },
        { es: 'Silvia sabe bailar flamenco.', de: 'Silvia kann Flamenco tanzen (gelernt).' },
      ],
    },
    {
      heading: 'querer, preferir, tener que, hay que',
      body: '- **querer + Infinitiv**: *Quiero viajar a Madrid.*\n- **preferir + Infinitiv**: *Prefiero viajar en tren.*\n- **tener que + Infinitiv** (persönliche Pflicht): *Tienes que tomar esta calle.*\n- **hay que + Infinitiv** (allgemein, „man muss“): *Hay que estudiar mucho.*',
    },
  ],
  exercises: [
    { id: 'g-a1-sp-1', type: 'choice', prompt: 'Raquel ___ esquiar muy bien, es profesional.', options: ['sabe', 'puede', 'sé', 'puedes'], answer: 0 },
    { id: 'g-a1-sp-2', type: 'choice', prompt: 'Este invierno no ___ esquiar: tiene un problema en la rodilla.', options: ['sabe', 'puede', 'quiere', 'hay'], answer: 1 },
    { id: 'g-a1-sp-3', type: 'gap', text: '¿___ (yo, poder) abrir la ventana?', answers: [['Puedo']] },
    { id: 'g-a1-sp-4', type: 'gap', text: 'Nosotros ___ (saber) hacer tartas.', answers: [['sabemos']] },
    { id: 'g-a1-sp-5', type: 'gap', text: 'Para el examen ___ que estudiar mucho. (man muss)', answers: [['hay']] },
    { id: 'g-a1-sp-6', type: 'translate', direction: 'de-es', prompt: 'Ich kann nicht kommen, ich habe keine Zeit.', answers: ['No puedo venir, no tengo tiempo', 'No puedo venir porque no tengo tiempo'] },
  ],
};
