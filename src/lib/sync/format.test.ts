import { describe, expect, it } from 'vitest';
import { migrate } from '../../store';
import { mergeStates, parseEnvelope, stable, toEnvelope } from './format';

const base = () => migrate({});
describe('sync merge', () => {
  it('neuere Kartenwiederholung gewinnt, Bestwerte bleiben', () => {
    const a = { ...base(), updatedAt: 1, xp: 10, cards: { x: { ease: 2.5, interval: 1, reps: 1, lapses: 0, due: 1, at: 100 } }, lessons: { l: { best: 0.5, done: 1 } }, dayXp: { '2026-01-01': 10 } };
    const b = { ...base(), updatedAt: 2, xp: 30, cards: { x: { ease: 2.6, interval: 6, reps: 2, lapses: 0, due: 2, at: 200 }, y: { ease: 2.5, interval: 0, reps: 0, lapses: 0, due: 0 } }, lessons: { l: { best: 0.9, done: 2 } }, dayXp: { '2026-01-01': 10, '2026-01-02': 20 } };
    const m = mergeStates(a, b);
    expect(m.cards.x.interval).toBe(6);
    expect(Object.keys(m.cards).sort()).toEqual(['x', 'y']);
    expect(m.lessons.l).toEqual({ best: 0.9, done: 2 });
    expect(m.xp).toBe(30);
  });
  it('ist kommutativ und idempotent', () => {
    const a = { ...base(), updatedAt: 1, verbs: { 'ir|pres': { ok: 1, fail: 0, at: 5 } } };
    const b = { ...base(), updatedAt: 2, verbs: { 'ir|pres': { ok: 2, fail: 1, at: 9 } } };
    expect(stable(mergeStates(a, b))).toBe(stable(mergeStates(b, a)));
    expect(stable(mergeStates(a, a))).toBe(stable(a));
  });
  it('führt Probeprüfungen beider Geräte zusammen', () => {
    const r = (id: string, at: number) => ({ id, level: 'B1' as const, at, parts: [] });
    const a = { ...base(), exams: [r('x', 1)] }, b = { ...base(), exams: [r('y', 2), r('x', 1)] };
    expect(mergeStates(a, b).exams?.map((e) => e.id)).toEqual(['y', 'x']);
    expect(mergeStates(base(), b).exams).toHaveLength(2);
    expect(parseEnvelope(JSON.stringify(toEnvelope(b, 'd'))).exams).toHaveLength(2);
  });
  it('liest Envelope und alten v1-Export', () => {
    const s = base();
    expect(parseEnvelope(JSON.stringify(toEnvelope(s, 'd'))).version).toBe(2);
    const { verbs: _v, updatedAt: _u, ...v1 } = s; void _v; void _u;
    expect(parseEnvelope(JSON.stringify({ ...v1, version: 1 })).verbs).toEqual({});
    expect(() => parseEnvelope('{"foo":1}')).toThrow();
  });
});
