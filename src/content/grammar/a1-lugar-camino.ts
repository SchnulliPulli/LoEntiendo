import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-lugar-camino', level: 'A1', title: 'hay vs. estar, Orte & Wegbeschreibung',
  summary: 'hay = etwas Unbestimmtes existiert, estar = etwas Bestimmtes befindet sich. Dazu ir a, tener/hay que und Weganweisungen.',
  sections: [
    {
      heading: 'hay oder estar?',
      body: '- **hay** („es gibt“): unveränderlich, mit **unbestimmten** Angaben: *En mi barrio hay un parque / muchos bares.* Verneinung: *No hay ningún banco.*\n- **estar**: Wo ist etwas **Bestimmtes**? *El mercado está en la calle Bolívar.*\n- **tener**: Was hat die Stadt? *Mi ciudad tiene una catedral.*\n\nSo beschreibst du eine Stadt: **¿Cómo es?** (ser) – **¿Dónde está?** (estar) – **¿Qué hay / qué tiene?**',
      examples: [
        { es: 'Sevilla es muy bonita y está en el sur de España. Tiene una catedral famosa.', de: 'Sevilla ist sehr schön und liegt im Süden Spaniens. Es hat eine berühmte Kathedrale.' },
      ],
    },
    {
      heading: 'Ortsangaben',
      body: 'delante de · detrás de · debajo de · encima de / sobre · entre · a la derecha / izquierda de · cerca de · lejos de · al lado de / junto a · enfrente de · en el centro · en el norte / sur / este / oeste.\n\n**a + el = al**, **de + el = del**.',
    },
    {
      heading: 'Den Weg beschreiben',
      body: 'Aufmerksamkeit holen: *Perdona / Oye / Mira* (tú), *Perdone / Oiga / Mire* (usted).\n\n- **seguir todo recto** (e→i: sigo, sigues …), **girar a la derecha/izquierda**, **cruzar la calle**, **tomar la primera calle a la derecha**, **hasta el semáforo**.\n- **tener que + Infinitiv**: *Tienes que cruzar la plaza.* / **hay que + Infinitiv**: *Hay que girar a la izquierda.*\n- **ir a + Infinitiv** = Zukunftsplan: *Voy a viajar a España en Navidad.*\n- Fortbewegung: **ir en** bicicleta / autobús / coche / tren / metro, aber **ir a pie**.',
      table: {
        head: ['ir', ''],
        rows: [['yo voy', 'nosotros vamos'], ['tú vas', 'vosotros vais'], ['él/ella va', 'ellos van']],
      },
    },
  ],
  exercises: [
    { id: 'g-a1-lc-1', type: 'choice', prompt: 'En mi barrio ___ muchos bares.', options: ['está', 'hay', 'son', 'tiene hay'], answer: 1 },
    { id: 'g-a1-lc-2', type: 'choice', prompt: 'El supermercado ___ al lado del banco.', options: ['hay', 'está', 'es', 'tiene'], answer: 1 },
    { id: 'g-a1-lc-3', type: 'gap', text: 'Para llegar a la estación ___ (tú, seguir) todo recto.', answers: [['sigues']] },
    { id: 'g-a1-lc-4', type: 'gap', text: 'Voy a la universidad ___ pie.', answers: [['a']] },
    { id: 'g-a1-lc-5', type: 'gap', text: 'Voy a la oficina ___ autobús.', answers: [['en']] },
    { id: 'g-a1-lc-6', type: 'translate', direction: 'de-es', prompt: 'Entschuldigung, gibt es hier in der Nähe eine Apotheke?', answers: ['Perdone, ¿hay una farmacia por aquí cerca?', 'Perdona, ¿hay una farmacia por aquí cerca?', 'Perdone, ¿hay una farmacia cerca?'] },
    { id: 'g-a1-lc-7', type: 'translate', direction: 'de-es', prompt: 'Im nächsten Sommer werde ich nach Kuba reisen.', answers: ['El próximo verano voy a viajar a Cuba', 'El próximo verano voy a viajar a Cuba.', 'Voy a viajar a Cuba el próximo verano'] },
  ],
};
