import type { Level, VocabItem } from '../../types';

type Row = [es: string, de: string, example?: string, exampleDe?: string, extra?: Partial<VocabItem>];
const mk = (level: Level, topic: string, rows: Row[]): VocabItem[] =>
  rows.map(([es, de, example, exampleDe, extra], i) => ({
    id: `${level.toLowerCase()}-${topic}-${i}-${es.replace(/\W+/g, '').toLowerCase()}`,
    es, de, level, topic, example, exampleDe, ...extra,
  }));

/**
 * Wortschatz. Für große Listen später aus CSV/JSON importieren (siehe docs/CONTENT.md).
 */
import kursA1 from './a1-kurs.json';
import kursA2 from './a2-kurs.json';
import { ADVANCED_VOCAB } from './advanced';
import { COURSE } from '../course';
import { B1_VOCAB } from './b1';
import { B1_PLUS } from './b1-plus';
import { B2_PLUS } from './b2-plus';
import { C1_PLUS } from './c1-plus';
import { C2_PLUS } from './c2-plus';
import { MORE_VOCAB } from './more';

/** Importierter Kurswortschatz (scripts/import-vocab.ts) */
export const KURS_VOCAB = [...(kursA1 as VocabItem[]), ...(kursA2 as VocabItem[])];

const SAMPLE: VocabItem[] = [
  ...mk('A1', 'saludos', [
    ['hola', 'hallo', 'Hola, ¿qué tal?', 'Hallo, wie geht’s?'],
    ['buenos días', 'guten Morgen', undefined, undefined, { pos: 'exp' }],
    ['por favor', 'bitte', 'Un café, por favor.', 'Einen Kaffee, bitte.', { pos: 'exp' }],
    ['gracias', 'danke', undefined, undefined, { pos: 'exp' }],
    ['perdón', 'Entschuldigung', undefined, undefined, { pos: 'exp' }],
    ['me llamo', 'ich heiße', 'Me llamo Ana.', 'Ich heiße Ana.', { pos: 'exp' }],
  ]),
  ...mk('A1', 'familia', [
    ['la madre', 'die Mutter', undefined, undefined, { pos: 'n', gender: 'f' }],
    ['el padre', 'der Vater', undefined, undefined, { pos: 'n', gender: 'm' }],
    ['el hermano', 'der Bruder', undefined, undefined, { pos: 'n', gender: 'm' }],
    ['la abuela', 'die Großmutter', undefined, undefined, { pos: 'n', gender: 'f' }],
  ]),
  ...mk('A2', 'viajes', [
    ['el billete', 'die Fahrkarte', 'Compré el billete ayer.', 'Ich habe die Fahrkarte gestern gekauft.', { pos: 'n', gender: 'm', region: 'ES' }],
    ['el boleto', 'die Fahrkarte', undefined, undefined, { pos: 'n', gender: 'm', region: 'LA' }],
    ['la maleta', 'der Koffer', undefined, undefined, { pos: 'n', gender: 'f' }],
    ['retrasarse', 'sich verspäten', 'El tren se retrasó.', 'Der Zug hatte Verspätung.', { pos: 'v' }],
  ]),
  ...mk('B1', 'opinion', [
    ['en mi opinión', 'meiner Meinung nach', undefined, undefined, { pos: 'exp' }],
    ['estar de acuerdo', 'einverstanden sein', 'No estoy de acuerdo contigo.', 'Ich stimme dir nicht zu.', { pos: 'exp' }],
    ['sin embargo', 'jedoch', undefined, undefined, { pos: 'conj' }],
    ['darse cuenta de', 'bemerken', 'Me di cuenta del error.', 'Ich bemerkte den Fehler.', { pos: 'exp' }],
  ]).map((v) => ({ ...v, units: [6] })),
  ...mk('B2', 'trabajo', [
    ['el currículum', 'der Lebenslauf', undefined, undefined, { pos: 'n', gender: 'm' }],
    ['la plantilla', 'die Belegschaft', undefined, undefined, { pos: 'n', gender: 'f' }],
    ['aplazar', 'verschieben', 'Aplazaron la reunión.', 'Sie verschoben das Treffen.', { pos: 'v' }],
    ['desempeñar', 'ausüben (Funktion)', 'Desempeña un cargo importante.', 'Er übt ein wichtiges Amt aus.', { pos: 'v' }],
  ]).map((v) => ({ ...v, units: [1] })),
  ...mk('C1', 'matices', [
    ['a regañadientes', 'widerwillig', 'Aceptó a regañadientes.', 'Er stimmte widerwillig zu.', { pos: 'exp' }],
    ['menoscabar', 'schmälern', undefined, undefined, { pos: 'v', register: 'formal' }],
    ['desvelar', 'enthüllen', undefined, undefined, { pos: 'v' }],
    ['a todas luces', 'offensichtlich', 'A todas luces, era un error.', 'Es war offensichtlich ein Fehler.', { pos: 'exp', register: 'formal' }],
  ]),
  ...mk('C2', 'modismos', [
    ['estar en las nubes', 'mit den Gedanken woanders sein', undefined, undefined, { pos: 'exp', register: 'coloquial' }],
    ['no tener pelos en la lengua', 'kein Blatt vor den Mund nehmen', undefined, undefined, { pos: 'exp', register: 'coloquial' }],
    ['dar gato por liebre', 'jdn. übers Ohr hauen', undefined, undefined, { pos: 'exp', register: 'coloquial' }],
    ['írsele a uno el santo al cielo', 'etwas völlig vergessen', undefined, undefined, { pos: 'exp', register: 'coloquial' }],
  ]).map((v) => ({ ...v, topic: 'Redewendungen' })), // Name „modismos“ bleibt nur in der id
];

const BASE_VOCAB: VocabItem[] = [...KURS_VOCAB, ...B1_VOCAB, ...ADVANCED_VOCAB, ...SAMPLE];
const key = (es: string) => es.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\(.*?\)|,.*$/g, '').replace(/^(el|la|los|las|el\/la) /, '').trim();
const known = new Set(BASE_VOCAB.map((v) => key(v.es)));
/** Erweiterung ohne Dubletten (Wörter, die es schon gibt, werden übersprungen) */
export const VOCAB: VocabItem[] = [...BASE_VOCAB, ...MORE_VOCAB.filter((v) => !known.has(key(v.es))), ...B1_PLUS, ...B2_PLUS, ...C1_PLUS, ...C2_PLUS];

// Einheiten nach Kursplan: spätere Einheiten nutzen Themen, deren Wörter noch mit alten Nummern gebaut sind (ids bleiben gleich).
// A1/A2 behalten zusätzlich die Einheiten aus dem Kursglossar.
for (const v of VOCAB) {
  const plan = (COURSE[v.level] ?? []).filter((u) => u.topics.includes(v.topic)).map((u) => u.n);
  if (plan.length) v.units = v.level === 'A1' || v.level === 'A2' ? [...new Set([...(v.units ?? []), ...plan])].sort((a, b) => a - b) : plan;
}

/** Verfügbare Kurs-Einheiten je Niveau */
export const unitsOf = (level: Level) => [...new Set(VOCAB.filter((v) => v.level === level).flatMap((v) => v.units ?? []))].sort((a, b) => a - b);

export const vocabById = (id: string) => VOCAB.find((v) => v.id === id);
export const vocabTopics = () => [...new Set(VOCAB.map((v) => `${v.level}:${v.topic}`))];
