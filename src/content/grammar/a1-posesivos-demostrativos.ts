import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-posesivos-demostrativos', level: 'A1', title: 'Possessiv- & Demonstrativbegleiter',
  summary: 'mi, tu, su … und este, ese, aquel – sie richten sich nach dem Besitztum, nicht nach dem Besitzer.',
  sections: [
    {
      heading: 'Possessivbegleiter',
      body: 'Sie stehen vor dem Nomen und richten sich in **Zahl** (und bei nuestro/vuestro auch Geschlecht) nach dem **Besessenen**: *mi hermano – mis hermanos*, *nuestra casa – nuestras casas*.',
      table: {
        head: ['Person', 'Sg.', 'Pl.'],
        rows: [
          ['yo', 'mi', 'mis'],
          ['tú', 'tu', 'tus'],
          ['él / ella / usted', 'su', 'sus'],
          ['nosotros/-as', 'nuestro/-a', 'nuestros/-as'],
          ['vosotros/-as', 'vuestro/-a', 'vuestros/-as'],
          ['ellos / ellas / ustedes', 'su', 'sus'],
        ],
      },
    },
    {
      heading: 'este – ese – aquel',
      body: '- **este** = hier, nahe bei mir\n- **ese** = dort, nahe bei dir\n- **aquel** = weit weg\n\nSie ändern Geschlecht und Zahl: *este libro, esta chica, estos libros, estas chicas*. Ohne Nomen (Frage „Was ist das?“) gilt die neutrale Form: **esto, eso, aquello**.',
      examples: [
        { es: 'Esta es mi hermana Ana.', de: 'Das ist meine Schwester Ana.' },
        { es: 'Estos son Felipe y Letizia.', de: 'Das sind Felipe und Letizia.' },
        { es: '– ¿Qué es esto? – Es una guitarra.', de: '– Was ist das? – Eine Gitarre.' },
      ],
    },
  ],
  exercises: [
    { id: 'g-a1-pd-1', type: 'choice', prompt: '(wir) ___ padres viven en Bilbao.', options: ['Nuestros', 'Nuestro', 'Nuestras', 'Sus'], answer: 0 },
    { id: 'g-a1-pd-2', type: 'gap', text: 'Ana, ¿cómo se llama ___ hermano? (dein)', answers: [['tu']] },
    { id: 'g-a1-pd-3', type: 'gap', text: '___ chica es mi prima. (diese)', answers: [['Esta']] },
    { id: 'g-a1-pd-4', type: 'gap', text: '___ son Álvaro y Enrique. (Das sind – männl. Pl.)', answers: [['Estos']] },
    { id: 'g-a1-pd-5', type: 'translate', direction: 'de-es', prompt: 'Ihre Kinder sind sehr nett.', answers: ['Sus hijos son muy simpáticos', 'Sus hijos son muy simpáticos.'] },
    { id: 'g-a1-pd-6', type: 'choice', prompt: '¿Qué es ___? (Ding auf dem Tisch, ohne Nomen)', options: ['esto', 'este', 'esta', 'estos'], answer: 0 },
  ],
};
