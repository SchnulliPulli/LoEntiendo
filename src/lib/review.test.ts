import { describe, expect, it } from 'vitest';
import { LESSONS } from '../content/lessons';
import { learnedTopics, reviewSet, warmups } from './review';
import { getState } from '../store';
import type { ProgressState } from '../types';

const withLesson = (): ProgressState => ({ ...getState(), lessons: { [LESSONS[0].id]: { best: 0.5, done: Date.now() } } as ProgressState['lessons'], grammar: {}, cards: {}, mistakes: {} });

describe('Wiederholung', () => {
  it('ohne Fortschritt gibt es nichts zu wiederholen', () => {
    const p = { ...getState(), lessons: {}, grammar: {}, cards: {}, mistakes: {} };
    expect(learnedTopics(p)).toEqual([]);
    expect(warmups(p, 3, 'x')).toEqual([]);
  });
  it('abgeschlossene Lektion wird gefunden und liefert Aufgaben', () => {
    const p = withLesson();
    expect(learnedTopics(p).map((t) => t.key)).toContain(`lesson:${LESSONS[0].id}`);
    const set = reviewSet(p, null, 8);
    expect(set.length).toBeGreaterThan(0);
    expect(new Set(set.map((e) => e.id)).size).toBe(set.length);
  });
  it('Aufwärmen schließt die aktuelle Lektion aus', () => {
    expect(warmups(withLesson(), 3, `lesson:${LESSONS[0].id}`)).toEqual([]);
  });
});
