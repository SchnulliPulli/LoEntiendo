import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'c2-variedades',
  level: 'C2',
  title: 'Varietäten des Spanischen',
  summary: 'Voseo, Seseo/Ceceo, Yeísmo/Žeísmo, ustedes statt vosotros: wer C2 beherrscht, erkennt und versteht die Varietäten.',
  sections: [
    {
      heading: 'Voseo',
      body: 'In Argentinien, Uruguay, Teilen Zentralamerikas, Chile (informell) u. a. ersetzt **vos** das *tú*. Die Verbformen weichen ab (Betonung auf der letzten Silbe).',
      table: {
        head: ['', 'tú', 'vos'],
        rows: [
          ['Präsens (hablar)', 'hablas', 'hablás'],
          ['Präsens (comer)', 'comes', 'comés'],
          ['Imperativ', 'habla / come', 'hablá / comé'],
          ['Subjuntivo', 'hables', 'hables (oder hablés)'],
        ],
      },
      examples: [{ es: 'Vos sabés que tenés razón.', de: 'Du weißt, dass du recht hast.' }],
    },
    {
      heading: 'Aussprache',
      body: '- **Seseo** (Lateinamerika, Kanaren, Andalusien): *c/z* → [s]. **Distinción** (Zentral-/Nordspanien): [θ].\n- **Yeísmo**: *ll* = *y*. In Rioplatense: **žeísmo** ([ʒ]/[ʃ]) *calle → [ˈkaʒe]*.\n- **Aspiration von -s** in der Karibik, Andalusien, Chile: *los amigos → [loh aˈmigoh]*.',
    },
    {
      heading: 'Wortschatz-Beispiele',
      body: '*coger* (ES: nehmen; MX/AR: vulgär) · *ordenador* (ES) vs. *computadora* (LA) · *carro/coche/auto* · *pibe* (AR) / *chaval* (ES) / *chavo* (MX).',
    },
  ],
  exercises: [
    { id: 'g-c2-va-1', type: 'choice', prompt: 'Welche Form ist Voseo (Präsens, comer)?', options: ['comes', 'comés', 'coméis', 'coman'], answer: 1 },
    { id: 'g-c2-va-2', type: 'choice', prompt: 'In welcher Region gilt „ustedes“ für die 2. Person Plural (informell)?', options: ['Nordspanien', 'Lateinamerika', 'Nur Argentinien', 'Nur Kuba'], answer: 1 },
    { id: 'g-c2-va-3', type: 'translate', direction: 'es-de', prompt: 'Vos sabés que tenés razón.', answers: ['Du weißt, dass du recht hast'] },
  ],
};
