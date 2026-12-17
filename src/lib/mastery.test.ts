import { describe, expect, it } from 'vitest';
import { isFading, retrievability, strength, targetHardness, topicOfExercise, updateMastery } from './mastery';
import { LESSONS } from '../content/lessons';

const DAY = 86_400_000;
describe('Kompetenzmodell', () => {
  it('Erfolg erhöht, Fehler senkt die Sicherheit', () => {
    let m = updateMastery(undefined, 'correct', 0);
    for (let i = 0; i < 4; i++) m = updateMastery(m, 'correct', 0);
    expect(m.m).toBeGreaterThan(0.8);
    const bad = updateMastery(m, 'wrong', 0);
    expect(bad.m).toBeLessThan(m.m);
    expect(bad.s).toBeLessThan(m.s);
  });
  it('Stabilität wächst bei echtem Wiedersehen stärker als bei Dauerfeuer', () => {
    const base = updateMastery(undefined, 'correct', 0);
    const burst = updateMastery(base, 'correct', 60_000);
    const spaced = updateMastery(base, 'correct', DAY);
    expect(spaced.s).toBeGreaterThan(burst.s);
  });
  it('Vergessen: Abrufwahrscheinlichkeit sinkt, Auffrischen wird fällig', () => {
    let m = updateMastery(undefined, 'correct', 0);
    m = updateMastery(m, 'correct', DAY); m = updateMastery(m, 'correct', 2 * DAY);
    expect(retrievability(m, m.at)).toBeCloseTo(1, 5);
    expect(retrievability(m, m.at + 10 * m.s * DAY)).toBeLessThan(0.4);
    expect(isFading(m, m.at + DAY * m.s * 3)).toBe(true);
    expect(strength(m, m.at)).toBeCloseTo(m.m, 5);
  });
  it('Zielzone: unsicher → leicht, sicher → schwer', () => {
    expect(targetHardness(0.3)).toBe(0);
    expect(targetHardness(0.7)).toBe(1);
    expect(targetHardness(0.95)).toBe(2);
    expect(targetHardness(undefined)).toBe(1);
  });
  it('ordnet Aufgaben ihrem Thema zu', () => {
    const l = LESSONS[0];
    expect(topicOfExercise(l.exercises[0].id)).toBe(`lesson:${l.id}`);
    expect(topicOfExercise('vocab:xyz')).toBeNull();
  });
});
