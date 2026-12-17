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

/** Zusatz-Aufgaben je Niveau; Schlüssel = Lektions- bzw. Grammatik-ID */
export const POOL_BY_LEVEL: Record<Level, Record<string, Exercise[]>> = {
  A1: { ...POOL_A1, ...POOL_EXT_A1 }, A2: { ...POOL_A2, ...POOL_EXT_A2 }, B1: { ...POOL_B1, ...POOL_EXT_B1 },
  B2: { ...POOL_B2, ...POOL_EXT_B2 }, C1: { ...POOL_C1, ...POOL_EXT_C1 }, C2: { ...POOL_C2, ...POOL_EXT_C2 },
};
export const POOL: Record<string, Exercise[]> = Object.assign({}, ...Object.values(POOL_BY_LEVEL));
export const poolOf = (id: string): Exercise[] => POOL[id] ?? [];
