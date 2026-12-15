import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-pronombres-objeto', level: 'A1', title: 'lo, la, los, las & „se“ unpersönlich',
  summary: 'Direkte Objektpronomen ersetzen Dinge und Personen; „se + 3. Person“ entspricht deutschem „man“.',
  sections: [
    {
      heading: 'Direkte Objektpronomen (Akkusativ)',
      body: 'Sie ersetzen das, was du **kaufst, isst, siehst, kennst …** (Wen oder was?).',
      table: {
        head: ['Person', 'Pronomen'],
        rows: [
          ['mich / dich', 'me / te'],
          ['ihn, es (m.) / sie, es (f.)', 'lo / la'],
          ['uns / euch', 'nos / os'],
          ['sie (m. Pl.) / sie (f. Pl.)', 'los / las'],
        ],
      },
    },
    {
      heading: 'Stellung',
      body: '- **vor dem konjugierten Verb**: *El café lo quiero con leche. No lo compro.*\n- **hinten an den Infinitiv (oder vor das Modalverb)**: *No quiero comprarlo.* = *No lo quiero comprar.*\n- Bei Personen steht davor das **a**: *Agustín conoce a Rosa → Agustín la conoce.* Mit Betonung: *A ella la conoce Agustín.*',
      examples: [
        { es: '¿Las aceitunas? ¿Las quieres verdes o negras?', de: 'Die Oliven? Willst du sie grün oder schwarz?' },
        { es: 'Miguel compra los vaqueros. Miguel los compra.', de: 'Miguel kauft die Jeans. Miguel kauft sie.' },
      ],
    },
    {
      heading: 'se + 3. Person (man)',
      body: '*se* + Verb in der 3. Person: Singular, wenn das Ding im Singular steht, **Plural**, wenn es im Plural steht.',
      examples: [
        { es: 'En Alemania se bebe mucha cerveza.', de: 'In Deutschland trinkt man viel Bier.' },
        { es: 'En las fiestas se beben muchas cervezas.', de: 'Auf Festen werden viele Biere getrunken.' },
        { es: 'En esta región se hablan dos lenguas.', de: 'In dieser Region werden zwei Sprachen gesprochen.' },
      ],
    },
  ],
  exercises: [
    { id: 'g-a1-po-1', type: 'gap', text: 'La camisa azul: Miguel ___ compra.', answers: [['la']] },
    { id: 'g-a1-po-2', type: 'gap', text: 'Los vaqueros: no ___ quiero comprar.', answers: [['los']] },
    { id: 'g-a1-po-3', type: 'translate', direction: 'de-es', prompt: 'Den Pullover will ich nicht kaufen. (Pronomen hinten)', answers: ['No quiero comprarlo', 'El jersey, no quiero comprarlo'] },
    { id: 'g-a1-po-4', type: 'gap', text: 'A Rosa ___ conoce Agustín.', answers: [['la']] },
    { id: 'g-a1-po-5', type: 'choice', prompt: 'En España ___ come tarde.', options: ['se', 'lo', 'me', 'le'], answer: 0 },
    { id: 'g-a1-po-6', type: 'choice', prompt: 'En los bares ___ tapas.', options: ['se come', 'se comen', 'se comes', 'comen se'], answer: 1 },
  ],
};
