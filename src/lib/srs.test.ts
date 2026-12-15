import { describe, expect, it } from 'vitest';
import { newCard, review } from './srs';
import { checkText, similarity, stripAccents } from './normalize';

describe('srs', () => {
  it('wächst bei guten Antworten', () => {
    let c = newCard(0);
    c = review(c, 2, 0); expect(c.interval).toBe(1);
    c = review(c, 2, 0); expect(c.interval).toBe(6);
    c = review(c, 2, 0); expect(c.interval).toBeGreaterThan(6);
  });
  it('setzt bei „nochmal“ zurück', () => {
    const c = review({ ...newCard(0), reps: 5, interval: 30 }, 0, 0);
    expect(c.reps).toBe(0); expect(c.lapses).toBe(1);
  });
});

describe('normalize', () => {
  it('schützt ñ', () => expect(stripAccents('año está')).toBe('año esta'));
  it('akzeptiert exakte Antwort', () => expect(checkText('¡Qué día!', ['qué día'], true)).toBe('correct'));
  it('markiert Akzentfehler als almost (strict)', () => expect(checkText('que dia', ['qué día'], true)).toBe('almost'));
  it('ignoriert Akzente (nicht strict)', () => expect(checkText('que dia', ['qué día'], false)).toBe('correct'));
  it('similarity', () => expect(similarity('hola mundo', 'Hola, mundo')).toBe(1));
});
