import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-preterito-perfecto',
  level: 'A1',
  title: 'Pretérito perfecto',
  summary: 'Vergangenes, das mit der Gegenwart verbunden ist (heute, diese Woche, schon). Bildung: haber + Partizip.',
  sections: [
    {
      heading: 'Bildung',
      body: 'Hilfsverb **haber** + Partizip. Das Partizip bleibt unverändert und haber wird **nie** vom Partizip getrennt.\n- -ar → **-ado** (hablar → hablado)\n- -er/-ir → **-ido** (comer → comido, vivir → vivido)',
      table: {
        head: ['', 'haber', 'Beispiel'],
        rows: [
          ['yo', 'he', 'he trabajado'],
          ['tú', 'has', 'has comido'],
          ['él/ella/usted', 'ha', 'ha vivido'],
          ['nosotros/-as', 'hemos', 'hemos hablado'],
          ['vosotros/-as', 'habéis', 'habéis salido'],
          ['ellos/ellas/ustedes', 'han', 'han llegado'],
        ],
      },
    },
    {
      heading: 'Unregelmäßige Partizipien',
      body: 'hacer → **hecho** · decir → **dicho** · ver → **visto** · escribir → **escrito** · abrir → **abierto** · poner → **puesto** · volver → **vuelto** · romper → **roto**',
    },
    {
      heading: 'Gebrauch & Signalwörter',
      body: '- Zeitraum, der noch nicht abgeschlossen ist: *hoy, esta mañana, esta semana, este año*\n- Erfahrungen: *alguna vez, nunca, ya, todavía no*\n- Reflexive: Pronomen vor haber → *Me he levantado temprano.*\n\n**Region:** In Spanien ist dieses Tempus in der gesprochenen Sprache häufig; in großen Teilen Lateinamerikas steht dafür oft das Indefinido (*hoy comí …*).',
      examples: [
        { es: 'Hoy he desayunado en un bar.', de: 'Heute habe ich in einer Bar gefrühstückt.' },
        { es: '¿Ya has hecho los deberes? – Todavía no.', de: 'Hast du schon die Hausaufgaben gemacht? – Noch nicht.' },
        { es: 'Esta semana hemos ido dos veces al cine.', de: 'Diese Woche sind wir zweimal ins Kino gegangen.' },
      ],
    },
  ],
  exercises: [
    { id: 'g-a1-pp-1', type: 'gap', text: 'Hoy yo ___ (trabajar) mucho.', answers: [['he trabajado']] },
    { id: 'g-a1-pp-2', type: 'gap', text: 'Esta mañana ellos ___ (comer) en casa.', answers: [['han comido']] },
    { id: 'g-a1-pp-3', type: 'gap', text: '¿Ya ___ (tú, escribir) el correo?', answers: [['has escrito']] },
    { id: 'g-a1-pp-4', type: 'gap', text: 'Nosotros ___ (hacer) la compra.', answers: [['hemos hecho']] },
    { id: 'g-a1-pp-5', type: 'gap', text: 'Hoy ella ___ (levantarse) a las seis.', answers: [['se ha levantado']] },
    { id: 'g-a1-pp-6', type: 'choice', prompt: 'Welches Partizip ist richtig? „ver“', options: ['veído', 'visto', 'vido', 'viso'], answer: 1 },
    { id: 'g-a1-pp-7', type: 'translate', direction: 'de-es', prompt: 'Ich habe noch nicht gefrühstückt.', answers: ['Todavía no he desayunado', 'No he desayunado todavía', 'Todavía no he desayunado'] },
  ],
};
