/** Roter Faden: alle Grammatikthemen in Lernplan-Reihenfolge (Niveau → Einheit → Thema). */
import { COURSE } from '../content/course';
import { grammarById } from '../content/grammar';
import { LEVELS, type GrammarTopic, type Level } from '../types';

export interface PathStep { id: string; level: Level; unit: number; unitTitle: string; k: number; of: number; topic: GrammarTopic }

export const GRAMMAR_PATH: PathStep[] = LEVELS.flatMap((level) =>
  (COURSE[level] ?? []).flatMap((u) => {
    const ids = u.grammarIds.filter((id) => grammarById(id));
    return ids.map((id, k) => ({ id, level, unit: u.n, unitTitle: u.title, k: k + 1, of: ids.length, topic: grammarById(id)! }));
  }),
);

export function pathInfo(id: string) {
  const i = GRAMMAR_PATH.findIndex((s) => s.id === id);
  if (i < 0) return null;
  return { step: GRAMMAR_PATH[i], prev: GRAMMAR_PATH[i - 1] ?? null, next: GRAMMAR_PATH[i + 1] ?? null, pos: i + 1, total: GRAMMAR_PATH.length };
}
