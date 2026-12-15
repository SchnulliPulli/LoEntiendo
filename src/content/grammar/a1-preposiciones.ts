import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-preposiciones',
  level: 'A1',
  title: 'Präpositionen: a, en, de, con, por, para, desde',
  summary: 'Die häufigsten Präpositionen und ihre Hauptbedeutungen. Lerne sie mit festen Wendungen.',
  sections: [
    {
      heading: 'Übersicht',
      body: 'Nach **a** und **de** verschmilzt der Artikel *el*: **a + el = al**, **de + el = del**.',
      table: {
        head: ['Präposition', 'Funktion', 'Beispiel'],
        rows: [
          ['a', 'Richtung, Uhrzeit, Person als Objekt', 'Voy a Madrid. · A las ocho. · Veo a Ana.'],
          ['en', 'Ort, Verkehrsmittel, Monat', 'Estoy en casa. · Voy en tren. · En mayo.'],
          ['de', 'Herkunft, Besitz, Material', 'Soy de Chile. · El libro de Pedro. · De lana.'],
          ['con / sin', 'mit / ohne', 'Café con leche. · Sin azúcar.'],
          ['por', 'Grund, Durchgang, Tageszeit', 'Por mi trabajo. · Paseo por el parque. · Por la tarde.'],
          ['para', 'Zweck, Empfänger, Ziel', 'Es para ti. · Estudio para hablar con amigos.'],
          ['desde / desde hace', 'seit (Zeitpunkt / Zeitraum)', 'Desde octubre. · Desde hace tres meses.'],
          ['hasta', 'bis', 'De lunes a viernes, hasta las seis.'],
        ],
      },
    },
    {
      heading: 'Ortsangaben',
      body: 'al lado de · enfrente de · delante de · detrás de · cerca de · lejos de · junto a · debajo de · encima de. Sie verlangen **de** (junto: **a**): *El banco está enfrente del parque. · Vivo junto a una farmacia.*',
    },
    {
      heading: 'Verkehrsmittel',
      body: '**en** tren / autobús / coche / avión / bicicleta – aber **a pie** (zu Fuß).',
    },
  ],
  exercises: [
    { id: 'g-a1-pre-1', type: 'gap', text: 'Voy ___ tren a Barcelona.', answers: [['en']] },
    { id: 'g-a1-pre-2', type: 'gap', text: 'Esto es ___ ti.', answers: [['para']] },
    { id: 'g-a1-pre-3', type: 'gap', text: 'Estudio español ___ hace seis meses.', answers: [['desde']] },
    { id: 'g-a1-pre-4', type: 'gap', text: 'El banco está al lado ___ la farmacia.', answers: [['de']] },
    { id: 'g-a1-pre-5', type: 'choice', prompt: 'Voy ___ cine esta noche.', options: ['a el', 'al', 'del', 'en el'], answer: 1 },
    { id: 'g-a1-pre-6', type: 'choice', prompt: 'Trabajo en Berlín ___ mi empresa.', options: ['por', 'para', 'desde', 'con'], answer: 0, explanation: '„por“ nennt hier den Grund/Anlass; „para mi empresa“ wäre ebenfalls möglich (für wen).' },
    { id: 'g-a1-pre-7', type: 'translate', direction: 'de-es', prompt: 'Ich gehe zu Fuß zur Arbeit.', answers: ['Voy a pie al trabajo', 'Voy al trabajo a pie'] },
  ],
};
