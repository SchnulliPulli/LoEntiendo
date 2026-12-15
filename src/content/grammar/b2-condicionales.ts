import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'b2-condicionales',
  level: 'B2',
  title: 'Bedingungssätze (si-Sätze)',
  summary: 'Reale, irreale und unmögliche Bedingungen – und die Regel „nie Presente de Subjuntivo nach si“.',
  sections: [
    {
      heading: 'Die drei Typen',
      body: 'Nach **si** steht nie ein Futur/Condicional und nie ein Presente de Subjuntivo.',
      table: {
        head: ['Typ', 'si-Satz', 'Hauptsatz', 'Beispiel'],
        rows: [
          ['Real', 'Presente', 'Presente / Futuro / Imperativo', 'Si llueve, nos quedamos.'],
          ['Irreal (Gegenwart/Zukunft)', 'Imperfecto de Subj.', 'Condicional simple', 'Si tuviera tiempo, viajaría.'],
          ['Unmöglich (Vergangenheit)', 'Pluscuamperfecto de Subj.', 'Condicional compuesto', 'Si hubiera estudiado, habría aprobado.'],
        ],
      },
    },
    {
      heading: 'Gemischte Typen & Varianten',
      body: '*Si hubiera estudiado medicina, ahora sería médico.* (Vergangenheit → Gegenwart)\n\nAlternativen: **como si** + Subj. (*habla como si lo supiera todo*), **de + Infinitiv** (*De saberlo, te habría avisado*), **a menos que / siempre que / con tal de que** + Subj.',
    },
  ],
  exercises: [
    { id: 'g-b2-co-1', type: 'gap', text: 'Si yo ___ (tener) más tiempo, aprendería chino.', answers: [['tuviera', 'tuviese']] },
    { id: 'g-b2-co-2', type: 'gap', text: 'Si hubieras llegado antes, ___ (ver) a Pedro.', answers: [['habrías visto', 'hubieras visto']] },
    { id: 'g-b2-co-3', type: 'choice', prompt: 'Si ___ más, no estarías tan cansado.', options: ['dormirás', 'duermes', 'durmieras', 'dormirías'], answer: 2 },
    { id: 'g-b2-co-4', type: 'choice', prompt: 'Habla ___ lo supiera todo.', options: ['como si', 'si como', 'como que', 'aunque'], answer: 0 },
  ],
};
