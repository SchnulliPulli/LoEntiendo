import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-articulos', level: 'A1', title: 'Artikel, Genus & Plural',
  summary: 'el/la/los/las, un/una/unos/unas – dazu die weibliche Form bei Berufen und Nationalitäten.',
  sections: [
    {
      heading: 'Artikel und Plural',
      body: 'Jedes Nomen ist männlich oder weiblich. Meist gilt: **-o → männlich**, **-a → weiblich**. Merke die Ausnahmen *el día, el problema, el mapa* (männlich).\n\nPlural: Endet das Wort auf **Vokal → -s**, auf **Konsonant → -es** (*la universidad → las universidades*). Ein Wort auf **-ción** verliert den Akzent: *la información → las informaciones*, *el país → los países*.',
      table: {
        head: ['', 'männlich', 'weiblich'],
        rows: [
          ['bestimmt Sg.', 'el libro', 'la casa'],
          ['bestimmt Pl.', 'los libros', 'las casas'],
          ['unbestimmt Sg.', 'un libro', 'una casa'],
          ['unbestimmt Pl.', 'unos libros', 'unas casas'],
        ],
      },
    },
    {
      heading: 'Weibliche Form: Berufe und Nationalitäten',
      body: '- **-o → -a**: *el arquitecto → la arquitecta*, *ruso → rusa*\n- **Konsonant → + a**: *el profesor → la profesora*, *alemán → alemana*, *español → española*\n- **-ista / -nte bleiben gleich**: *el taxista – la taxista*, *el estudiante – la estudiante*\n- Adjektive auf **-e / -ista** ändern sich nicht: *un chico interesante – una chica interesante*\n- Plural bei Nationalitäten auf Konsonant: *alemán → alemanes* (der Akzent entfällt), *marroquí → marroquíes*.',
      examples: [
        { es: 'Yo soy alemana, de Múnich.', de: 'Ich bin Deutsche, aus München.' },
        { es: 'Mis amigos son españoles.', de: 'Meine Freunde sind Spanier.' },
      ],
    },
  ],
  exercises: [
    { id: 'g-a1-art-1', type: 'choice', prompt: '___ problema es difícil.', options: ['El', 'La', 'Los', 'Las'], answer: 0 },
    { id: 'g-a1-art-2', type: 'gap', text: 'la universidad → las ___', answers: [['universidades']] },
    { id: 'g-a1-art-3', type: 'gap', text: 'el país → los ___', answers: [['países', 'paises']] },
    { id: 'g-a1-art-4', type: 'gap', text: 'el profesor → la ___', answers: [['profesora']] },
    { id: 'g-a1-art-5', type: 'gap', text: 'alemán → alemana → (Plural) ___', answers: [['alemanes']] },
    { id: 'g-a1-art-6', type: 'choice', prompt: 'el taxista → ...', options: ['la taxisto', 'la taxista', 'la taxistas', 'el taxista a'], answer: 1 },
    { id: 'g-a1-art-7', type: 'translate', direction: 'de-es', prompt: 'Sie ist Spanierin und Ärztin.', answers: ['Es española y médica', 'Ella es española y médica'] },
  ],
};
