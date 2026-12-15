import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-que-cual', level: 'A1', title: '¿Qué? vs. ¿Cuál?',
  summary: 'qué = was (allgemein), cuál/cuáles = welche/r (Auswahl aus einer Menge).',
  sections: [
    {
      heading: 'Die Faustregel',
      body: '- **qué** fragt allgemein: *¿Qué quieres cenar?*, *¿Qué hay en tu barrio?*, vor Nomen: *¿Qué vino prefieres?*\n- **cuál / cuáles** wählt aus einer **bekannten** Menge: *¿Cuál prefieres: el blanco o el tinto?*, *¿Cuál de estos libros te gusta?*\n- Vor **ser** (Identifikation) fast immer **cuál**: *¿Cuál es tu número de teléfono?*\n\nTest: Kannst du im Deutschen „Welche/r/s“ sagen? Dann meist **cuál**.',
      examples: [
        { es: '¿Cuál es la capital de Alemania?', de: 'Was ist die Hauptstadt Deutschlands?' },
        { es: '¿Cuáles son tus películas favoritas?', de: 'Welche sind deine Lieblingsfilme?' },
      ],
    },
  ],
  exercises: [
    { id: 'g-a1-qc-1', type: 'choice', prompt: '¿___ es tu número de teléfono?', options: ['Qué', 'Cuál', 'Cuáles', 'Quién'], answer: 1 },
    { id: 'g-a1-qc-2', type: 'choice', prompt: '¿___ quieres cenar?', options: ['Qué', 'Cuál', 'Cuáles', 'Quién'], answer: 0 },
    { id: 'g-a1-qc-3', type: 'choice', prompt: '¿___ son tus películas favoritas?', options: ['Qué', 'Cuál', 'Cuáles', 'Cómo'], answer: 2 },
    { id: 'g-a1-qc-4', type: 'choice', prompt: '¿___ de estos libros prefieres?', options: ['Qué', 'Cuál', 'Cuáles', 'Cómo'], answer: 1 },
    { id: 'g-a1-qc-5', type: 'translate', direction: 'de-es', prompt: 'Welchen Wein bevorzugst du?', answers: ['¿Qué vino prefieres?', 'Qué vino prefieres'] },
  ],
};
