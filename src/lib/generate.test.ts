import { describe, expect, it } from 'vitest';
import { mixSet, randomVerbExercise, vocabExercise } from './generate';
import { VOCAB } from '../content/vocab';
import { LEVELS } from '../types';

describe('Übungsgenerator', () => {
  it('erzeugt gültige Vokabelaufgaben für jedes Wort', () => {
    for (const v of VOCAB) for (let k = 0; k < 3; k++) {
      const e = vocabExercise(v);
      expect(e.id).toBe(`vocab:${v.id}`);
      if (e.type === 'choice') { expect(e.answer).toBeGreaterThanOrEqual(0); expect(new Set(e.options).size).toBe(e.options.length); }
      if (e.type === 'translate') expect(e.answers.length).toBeGreaterThan(0);
      if (e.type === 'listen') expect(e.answers?.length).toBeGreaterThan(0);
    }
  });
  it('erzeugt lösbare Verbaufgaben auf allen Niveaus', () => {
    for (const l of LEVELS) for (let k = 0; k < 100; k++) {
      const e = randomVerbExercise(l);
      expect(e.type).toBe('gap');
      if (e.type === 'gap') expect(e.answers[0].length).toBeGreaterThan(0);
    }
  });
  it('mischt Runden ohne doppelte Aufgaben', () => {
    for (const l of LEVELS) for (const a of ['mix', 'grammar', 'vocab', 'verbs'] as const) {
      const s = mixSet(l, a, 12);
      expect(s.length).toBeGreaterThanOrEqual(10);
      expect(new Set(s.map((e) => e.id)).size).toBe(s.length);
    }
  });
});
