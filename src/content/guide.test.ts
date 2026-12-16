import { describe, expect, it } from 'vitest';
import { GUIDE } from './guide';
import { GRAMMAR_PATH } from '../lib/sequence';
import { GRAMMAR } from './grammar';

describe('Roter Faden', () => {
  it('jedes Grammatikthema liegt im Lernplan', () => {
    const inPath = new Set(GRAMMAR_PATH.map((s) => s.id));
    expect(GRAMMAR.filter((g) => !inPath.has(g.id)).map((g) => g.id)).toEqual([]);
  });
  it('jedes Thema im Lernplan hat Wozu, Merksatz und typische Fehler', () => {
    const bad = GRAMMAR_PATH.filter((s) => !GUIDE[s.id]?.why || !GUIDE[s.id]?.rule || !GUIDE[s.id]?.pitfalls?.length).map((s) => s.id);
    expect(bad).toEqual([]);
  });
});
