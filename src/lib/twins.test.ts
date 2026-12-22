import { describe, expect, it } from 'vitest';
import { VOCAB } from '../content/vocab';
import { migrate } from '../store';
import { newCard } from './srs';
import { dueIds, esKey, smartPool, twinsOf, uniqWords } from './twins';

describe('Vokabel-Zwillinge', () => {
  const cena = VOCAB.filter((v) => v.es === 'cena');
  it('dasselbe Wort zählt nur einmal als fällig', () => {
    expect(cena.length).toBe(2);
    expect(twinsOf(cena[0].id)).toEqual([cena[1].id]);
    const p = migrate({ cards: { [cena[0].id]: newCard(0), [cena[1].id]: newCard(0), zukunft: { ...newCard(0), due: 9e15 } } });
    expect(dueIds(p)).toHaveLength(1);
  });
  it('bevorzugt die Fassung mit Lernstand', () => {
    expect(uniqWords(cena, { [cena[1].id]: newCard(0) })).toEqual([cena[1]]);
  });
  it('Runde ohne doppelte Wörter und ohne schon Gekonntes, solange es Neues gibt', () => {
    const known = VOCAB.slice(0, 20), fresh = VOCAB.slice(20);
    const r = smartPool([], fresh, known, 200);
    expect(new Set(r.map(esKey)).size).toBe(200);
    expect(r.some((v) => known.includes(v))).toBe(false);
    expect(smartPool([], [], known, 10)).toHaveLength(10);
  });
});
