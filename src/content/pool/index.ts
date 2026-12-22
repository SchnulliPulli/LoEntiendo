import type { Exercise, Level } from '../../types';
import { POOL_A1 } from './a1';
import { POOL_EXT_A1 } from './ext-a1';
import { POOL_A2 } from './a2';
import { POOL_EXT_A2 } from './ext-a2';
import { POOL_B1 } from './b1';
import { POOL_EXT_B1 } from './ext-b1';
import { POOL_B2 } from './b2';
import { POOL_EXT_B2 } from './ext-b2';
import { POOL_C1 } from './c1';
import { POOL_EXT_C1 } from './ext-c1';
import { POOL_C2 } from './c2';
import { POOL_EXT_C2 } from './ext-c2';
import { SATZ } from './satz';

/** Gleiche Schlüssel zusammenführen statt überschreiben */
const join = (...rs: Record<string, Exercise[]>[]) => { const o: Record<string, Exercise[]> = {}; for (const r of rs) for (const [k, v] of Object.entries(r)) o[k] = [...(o[k] ?? []), ...v]; return o; };

/** Zusatz-Aufgaben je Niveau; Schlüssel = Lektions- bzw. Grammatik-ID */
export const POOL_BY_LEVEL: Record<Level, Record<string, Exercise[]>> = {
  A1: join(POOL_A1, POOL_EXT_A1, SATZ.A1), A2: join(POOL_A2, POOL_EXT_A2, SATZ.A2), B1: join(POOL_B1, POOL_EXT_B1, SATZ.B1),
  B2: join(POOL_B2, POOL_EXT_B2, SATZ.B2), C1: join(POOL_C1, POOL_EXT_C1, SATZ.C1), C2: join(POOL_C2, POOL_EXT_C2, SATZ.C2),
};
export const POOL: Record<string, Exercise[]> = Object.assign({}, ...Object.values(POOL_BY_LEVEL));
export const poolOf = (id: string): Exercise[] => POOL[id] ?? [];
