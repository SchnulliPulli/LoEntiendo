import type { GrammarTopic } from '../../types';
import { topic as a1 } from './a1-presente-regular';
import { topic as a2 } from './a2-ser-vs-estar';
import { topic as b1a } from './b1-indefinido-vs-imperfecto';
import { topic as b1b } from './b1-subjuntivo-presente';
import { topic as b2 } from './b2-condicionales';
import { topic as c2 } from './c2-variedades';

/** Neue Grammatikthemen: Datei anlegen, hier eintragen – id muss in curriculum.ts stehen. */
export const GRAMMAR: GrammarTopic[] = [a1, a2, b1a, b1b, b2, c2];
export const grammarById = (id: string) => GRAMMAR.find((g) => g.id === id);
