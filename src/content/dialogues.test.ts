import { describe, expect, it } from 'vitest';
import { DIALOGUES } from './dialogues';
import { LEVELS } from '../types';

describe('Gespräche', () => {
  it('eindeutige IDs und alle Niveaus abgedeckt', () => {
    expect(new Set(DIALOGUES.map((d) => d.id)).size).toBe(DIALOGUES.length);
    for (const l of LEVELS) expect(DIALOGUES.some((d) => d.level === l)).toBe(true);
  });
  it('jede Runde hat 3 verschiedene Antworten, genau eine perfekte, Fehler sind erklärt', () => {
    for (const d of DIALOGUES) for (const t of d.turns) {
      expect(t.replies).toHaveLength(3);
      expect(new Set(t.replies.map((r) => r.es)).size).toBe(3);
      expect(t.replies.filter((r) => r.q === 2)).toHaveLength(1);
      for (const r of t.replies) if (r.q < 2) expect(r.why, `${d.id}: ${r.es}`).toBeTruthy();
    }
  });
});
