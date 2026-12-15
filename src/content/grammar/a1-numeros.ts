import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-numeros',
  level: 'A1',
  title: 'Zahlen und Uhrzeit',
  summary: 'Zahlen von 0 bis 1000 und die Uhrzeit. Wichtig für Telefonnummern, Alter, Preise und Termine.',
  sections: [
    {
      heading: '0–29',
      body: '0 cero · 1 uno · 2 dos · 3 tres · 4 cuatro · 5 cinco · 6 seis · 7 siete · 8 ocho · 9 nueve · 10 diez · 11 once · 12 doce · 13 trece · 14 catorce · 15 quince · 16 dieciséis · 17 diecisiete · 18 dieciocho · 19 diecinueve · 20 veinte · 21 veintiuno · 22 veintidós · 23 veintitrés … 29 veintinueve',
    },
    {
      heading: 'Zehner und Hunderter',
      body: 'Ab 31 getrennt mit **y**: treinta **y** uno, cuarenta **y** cinco, noventa **y** nueve.',
      table: {
        head: ['30', '40', '50', '60', '70', '80', '90', '100', '1000'],
        rows: [['treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa', 'cien', 'mil']],
      },
    },
    {
      heading: 'Besonderheiten',
      body: '- **cien** allein oder vor Nomen (*cien euros*), **ciento** vor weiterer Zahl (*ciento veinte*).\n- **uno** wird vor männlichen Nomen zu **un**: *un libro, veintiún años, treinta y un euros*.\n- Telefonnummern nennt man meist in Zweiergruppen: *612 34 56 78 → seis-uno-dos, treinta y cuatro, cincuenta y seis, setenta y ocho*.',
    },
    {
      heading: 'Uhrzeit',
      body: '*¿Qué hora es?* – **Es la una.** / **Son las dos, las tres …** · *y cuarto* (Viertel nach) · *y media* (halb) · *menos cuarto* (Viertel vor) · *menos diez* (zehn vor). Mit **a las**: *La clase empieza a las nueve y media.*',
    },
  ],
  exercises: [
    { id: 'g-a1-nu-1', type: 'translate', direction: 'es-de', prompt: 'cuarenta y cinco', answers: ['fünfundvierzig', '45'] },
    { id: 'g-a1-nu-2', type: 'translate', direction: 'de-es', prompt: '33', answers: ['treinta y tres'] },
    { id: 'g-a1-nu-3', type: 'translate', direction: 'de-es', prompt: '77', answers: ['setenta y siete'] },
    { id: 'g-a1-nu-4', type: 'choice', prompt: 'Wie schreibt man 21 Jahre?', options: ['veinte y un años', 'veintiún años', 'veintiuno años', 'veinte uno años'], answer: 1 },
    { id: 'g-a1-nu-5', type: 'choice', prompt: '¿Qué hora es? 8:30', options: ['Son las ocho y cuarto.', 'Son las ocho y media.', 'Son las nueve menos cuarto.', 'Es la ocho y media.'], answer: 1 },
    { id: 'g-a1-nu-6', type: 'listen', mode: 'dictation', speak: 'Tengo veintiocho años.', answers: ['Tengo veintiocho años', 'Tengo 28 años'] },
  ],
};
