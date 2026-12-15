import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'b1-subjuntivo-presente',
  level: 'B1',
  title: 'Subjuntivo Presente',
  summary: 'Der Modus für Wunsch, Zweifel, Emotion und Wertung – nicht für Fakten.',
  sections: [
    {
      heading: 'Bildung',
      body: '- Nimm die 1. Person Präsens Singular (*hablo, como, vivo, tengo, salgo*)\n- Streiche das -o\n- Hänge die „Gegenvokal“-Endung an: -ar → **-e**, -er/-ir → **-a**',
      table: {
        head: ['', 'hablar', 'comer', 'vivir'],
        rows: [
          ['yo', 'hable', 'coma', 'viva'],
          ['tú', 'hables', 'comas', 'vivas'],
          ['él/ella/usted', 'hable', 'coma', 'viva'],
          ['nosotros', 'hablemos', 'comamos', 'vivamos'],
          ['vosotros', 'habléis', 'comáis', 'viváis'],
          ['ellos/ustedes', 'hablen', 'coman', 'vivan'],
        ],
      },
    },
    {
      heading: 'Unregelmäßig (Auswahl)',
      body: 'ser → *sea*, estar → *esté*, ir → *vaya*, saber → *sepa*, haber → *haya*, dar → *dé*.',
    },
    {
      heading: 'WEIRDO – wann Subjuntivo?',
      body: '**W**ishes (*quiero que vengas*), **E**motions (*me alegra que estés*), **I**mpersonal expressions (*es importante que estudies*), **R**ecommendations (*te recomiendo que leas*), **D**oubt/Denial (*dudo que sea verdad*), **O**jalá (*ojalá llueva*).\n\n**Wichtig:** Gleiches Subjekt → Infinitiv (*Quiero salir*), Subjektwechsel → que + Subjuntivo (*Quiero que salgas*).',
      examples: [
        { es: 'Espero que tengas un buen viaje.', de: 'Ich hoffe, du hast eine gute Reise.' },
        { es: 'No creo que venga.', de: 'Ich glaube nicht, dass er kommt.' },
        { es: 'Creo que viene.', de: 'Ich glaube, dass er kommt. (Indikativ!)' },
      ],
    },
  ],
  exercises: [
    { id: 'g-b1-sp-1', type: 'gap', text: 'Quiero que tú ___ (venir) a mi fiesta.', answers: [['vengas']] },
    { id: 'g-b1-sp-2', type: 'choice', prompt: 'Es importante que (nosotros) ___ temprano.', options: ['llegamos', 'lleguemos', 'llegar', 'llegaremos'], answer: 1 },
    { id: 'g-b1-sp-3', type: 'choice', prompt: 'No creo que ___ razón.', options: ['tiene', 'tenga', 'tuvo', 'tendrá'], answer: 1, explanation: 'Verneintes „creer“ → Subjuntivo.' },
    { id: 'g-b1-sp-4', type: 'gap', text: 'Ojalá ___ (hacer) buen tiempo mañana.', answers: [['haga']] },
    { id: 'g-b1-sp-5', type: 'translate', direction: 'de-es', prompt: 'Ich möchte, dass du mir hilfst.', answers: ['Quiero que me ayudes', 'Quisiera que me ayudes'] },
  ],
};
