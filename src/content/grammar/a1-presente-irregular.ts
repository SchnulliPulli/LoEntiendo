import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-presente-irregular',
  level: 'A1',
  title: 'Präsens: Stammwechsler und unregelmäßige Verben',
  summary: 'Viele häufige Verben ändern den Vokal im Stamm (e>ie, o>ue, e>i) – außer bei nosotros und vosotros. Dazu kommen Formen auf -go.',
  sections: [
    {
      heading: 'Stammwechsel: „Stiefel“-Verben',
      body: 'In den Formen yo, tú, él, ellos ändert sich der Stammvokal. **nosotros und vosotros bleiben regelmäßig** (zeichne die Formen als Stiefel ein).',
      table: {
        head: ['', 'e>ie  querer', 'o>ue  poder', 'e>i  pedir'],
        rows: [
          ['yo', 'quiero', 'puedo', 'pido'],
          ['tú', 'quieres', 'puedes', 'pides'],
          ['él/ella/usted', 'quiere', 'puede', 'pide'],
          ['nosotros/-as', 'queremos', 'podemos', 'pedimos'],
          ['vosotros/-as', 'queréis', 'podéis', 'pedís'],
          ['ellos/ellas/ustedes', 'quieren', 'pueden', 'piden'],
        ],
      },
      examples: [
        { es: 'preferir, empezar, pensar, cerrar, nevar → e>ie', de: 'Prefiero el té. · La clase empieza a las nueve.' },
        { es: 'dormir, volver, costar, llover, jugar (u>ue) → o>ue', de: 'Duermo ocho horas. · Juego al fútbol.' },
        { es: 'servir, vestirse, conseguir → e>i', de: '¿Qué sirven hoy?' },
      ],
    },
    {
      heading: 'Unregelmäßige 1. Person (-go, -zco, sé)',
      body: '- **-go**: tener → tengo, hacer → hago, salir → salgo, poner → pongo, venir → vengo, decir → digo (+ e>i)\n- **-zco**: conocer → conozco, ofrecer → ofrezco\n- Sonderfälle: **saber** → sé, **dar** → doy, **ver** → veo',
    },
    {
      heading: 'ir – gehen',
      body: 'voy · vas · va · vamos · vais · van. Mit **a**: *Voy a Madrid.* Mit Infinitiv: *Voy a comer* (ich werde essen).',
      examples: [{ es: 'Esta tarde vamos al cine.', de: 'Heute Nachmittag gehen wir ins Kino.' }],
    },
  ],
  exercises: [
    { id: 'g-a1-pi-1', type: 'gap', text: 'Yo ___ (querer) un café.', answers: [['quiero']] },
    { id: 'g-a1-pi-2', type: 'gap', text: 'Nosotros ___ (poder) ayudarte.', answers: [['podemos']], explanation: 'nosotros ist regelmäßig – kein Stammwechsel.' },
    { id: 'g-a1-pi-3', type: 'gap', text: 'Marta ___ (dormir) mucho los domingos.', answers: [['duerme']] },
    { id: 'g-a1-pi-4', type: 'gap', text: 'Yo ___ (hacer) deporte por la mañana.', answers: [['hago']] },
    { id: 'g-a1-pi-5', type: 'gap', text: '¿Adónde ___ (ir, vosotros)?', answers: [['vais']] },
    { id: 'g-a1-pi-6', type: 'gap', text: 'Yo ___ (conocer) a tu hermana.', answers: [['conozco']] },
    { id: 'g-a1-pi-7', type: 'choice', prompt: 'Los niños ___ al fútbol.', options: ['jugan', 'juegan', 'jugamos', 'jueguan'], answer: 1 },
  ],
};
