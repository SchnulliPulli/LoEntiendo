import type { Exercise, Level } from '../../../types';
import a1 from './a1';
import a2 from './a2';
import b1 from './b1';
import b2 from './b2';
import c1 from './c1';
import c2 from './c2';
import { build } from './build';

export { BROKEN } from './build';
/** Umformen & Fehler finden je Niveau; Schlüssel = Grammatik-ID */
export const SATZ: Record<Level, Record<string, Exercise[]>> = { A1: build(a1), A2: build(a2), B1: build(b1), B2: build(b2), C1: build(c1), C2: build(c2) };
