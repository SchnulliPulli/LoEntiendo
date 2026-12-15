import type { PlacementQuestion } from '../../types';

/** Einstufungstest (zwei Fragen pro Stufe als Platzhalter – Pool später erweitern) */
export const PLACEMENT: PlacementQuestion[] = [
  { id: 'p-a1-1', level: 'A1', prompt: 'Yo ___ estudiante.', options: ['soy', 'estoy', 'tengo', 'hay'], answer: 0 },
  { id: 'p-a1-2', level: 'A1', prompt: '¿Dónde ___ tú?', options: ['vive', 'vives', 'vivo', 'viven'], answer: 1 },
  { id: 'p-a2-1', level: 'A2', prompt: 'Ayer ___ al supermercado.', options: ['voy', 'fui', 'iba', 'iré'], answer: 1 },
  { id: 'p-a2-2', level: 'A2', prompt: 'Me gusta ___ la tele por la noche.', options: ['ver', 'veo', 'viendo', 'visto'], answer: 0 },
  { id: 'p-b1-1', level: 'B1', prompt: 'Cuando era niño, ___ en el campo.', options: ['viví', 'vivía', 'vivo', 'viviré'], answer: 1 },
  { id: 'p-b1-2', level: 'B1', prompt: 'Quiero que ___ conmigo.', options: ['vienes', 'vengas', 'venir', 'vendrás'], answer: 1 },
  { id: 'p-b2-1', level: 'B2', prompt: 'Si tuviera dinero, ___ una casa.', options: ['compraré', 'compraría', 'compro', 'compré'], answer: 1 },
  { id: 'p-b2-2', level: 'B2', prompt: 'Es probable que mañana ___.', options: ['llueve', 'lloverá', 'llueva', 'llovió'], answer: 2 },
  { id: 'p-c1-1', level: 'C1', prompt: 'Por más que ___, no consiguió convencerlos.', options: ['insistió', 'insistiera', 'insistiendo', 'insistirá'], answer: 1 },
  { id: 'p-c1-2', level: 'C1', prompt: 'Hubiera preferido que no me lo ___ antes.', options: ['dijeran', 'dirían', 'dicen', 'dijeron'], answer: 0 },
  { id: 'p-c2-1', level: 'C2', prompt: '„Estar en Babia“ significa …', options: ['estar enfermo', 'estar distraído', 'estar de viaje', 'estar enfadado'], answer: 1 },
  { id: 'p-c2-2', level: 'C2', prompt: 'Welche Form ist rioplatenser Voseo-Imperativ von „venir“?', options: ['ven', 'vení', 'venid', 'venga'], answer: 1 },
];
