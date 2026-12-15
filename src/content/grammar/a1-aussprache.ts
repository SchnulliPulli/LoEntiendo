import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-aussprache', level: 'A1', title: 'Aussprache & Betonung',
  summary: 'Spanisch wird fast so gesprochen, wie es geschrieben wird – lerne die wenigen Sonderfälle.',
  sections: [
    {
      heading: 'Buchstaben mit Besonderheiten',
      body: '',
      table: {
        head: ['Schreibung', 'Aussprache', 'Beispiele'],
        rows: [
          ['b / v', 'gleich, wie weiches b', 'Barcelona, vino'],
          ['ca, co, cu, que, qui', 'wie k (das u in que/qui bleibt stumm)', 'queso, tequila'],
          ['ce, ci, za, zo, zu', 'gelispelt wie englisches „th“ (in Lateinamerika s)', 'cero, plaza'],
          ['ch', 'wie „tsch“', 'chileno'],
          ['ga, go, gu', 'wie deutsches g', 'gato, tango'],
          ['gue, gui', 'g, u bleibt stumm', 'guitarra'],
          ['güe, güi', 'g, u wird gesprochen', 'pingüino'],
          ['ge, gi, j', 'wie „ch“ in „Dach“', 'gente, jamón'],
          ['h', 'stumm', 'hotel, alcohol'],
          ['ll, y (vor Vokal)', 'wie „j“ in „Jacke“', 'paella, playa'],
          ['ñ', 'wie „gn“ in „Champignon“', 'español, piña'],
          ['r / rr', 'einfach gerollt; am Wortanfang und rr stark gerollt', 'cultura, ruinas, carro'],
          ['y am Wortende', 'wie „i“', 'soy, hoy'],
        ],
      },
    },
    {
      heading: 'Betonung',
      body: '- Endet das Wort auf **Vokal, -n oder -s**: betont wird die **vorletzte** Silbe (*CHI-co, NO-ches, e-xa-men → e-XA-men*).\n- Endet es auf **anderen Konsonanten**: betont wird die **letzte** Silbe (*es-pa-ÑOL, ha-BLAR*).\n- Alles, was davon abweicht, trägt einen **Akzent (tilde)**: *alemán, café, médico*.\n- Der Akzent unterscheidet auch Wörter: **él** (er) – **el** (der).',
      examples: [
        { es: 'chico → CHI-co', de: 'endet auf Vokal → vorletzte Silbe' },
        { es: 'hospital → hos-pi-TAL', de: 'endet auf -l → letzte Silbe' },
        { es: 'alemán → a-le-MÁN', de: 'Ausnahme, deshalb Akzent' },
      ],
    },
  ],
  exercises: [
    { id: 'g-a1-au-1', type: 'choice', prompt: 'Welches Wort wird mit „th“ (Lispeln) gesprochen?', options: ['cantidad', 'colorado', 'cecilia', 'caracol'], answer: 2 },
    { id: 'g-a1-au-2', type: 'choice', prompt: 'Welches Wort hat ein stummes u?', options: ['pingüino', 'guitarra', 'agua', 'cuatro'], answer: 1 },
    { id: 'g-a1-au-3', type: 'choice', prompt: 'Welches Wort wird mit „ch“ wie in „Dach“ gesprochen?', options: ['gato', 'gente', 'tango', 'gol'], answer: 1 },
    { id: 'g-a1-au-4', type: 'choice', prompt: 'Wo liegt die Betonung bei „hospital“?', options: ['hos', 'pi', 'tal'], answer: 2 },
    { id: 'g-a1-au-5', type: 'choice', prompt: 'Welches Wort passt nicht (Aussprache von r)? paro | ropa | risa | carro', options: ['paro', 'ropa', 'risa', 'carro'], answer: 0 },
    { id: 'g-a1-au-6', type: 'listen', mode: 'dictation', speak: 'Cecilia cena cinco cebollas.', answers: ['Cecilia cena cinco cebollas'] },
  ],
};
