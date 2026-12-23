import { describe, expect, it } from 'vitest';
import b1 from '../content/exams/b1';
import { itemsOf, parseExam } from '../content/exams/parse';
import { advice, begin, grade, newAttempt, nextSet, outdated, remaining, submit, verdict } from './exam';

const e = parseExam('B1', b1);
const [leer, , , hablar] = e.pruebas;
const right = () => Object.fromEntries(e.pruebas.flatMap(itemsOf).map((i) => [i.id, i.answer]));
const keys = e.pruebas.map((p) => p.key);

describe('Probeprüfung', () => {
  it('Zeit läuft nach der Uhr, nicht nach Ticks, und gibt bei 0 ab', () => {
    let a = begin(newAttempt('B1', keys, 0), leer, 1000);
    expect(a.phase).toBe('run');
    expect(remaining(a, 1000)).toBe(leer.min * 60);
    expect(remaining(a, 61000)).toBe(leer.min * 60 - 60);
    a = submit(a, 1e9);
    expect([a.i, a.phase, a.sec.leer]).toEqual([1, 'intro', leer.min * 60]);
  });
  it('Sprechen: erst Vorbereitung, dann Prüfung, dann Selbsteinschätzung', () => {
    let a = begin(newAttempt('B1', ['hablar'], 0), hablar, 0);
    expect(a.phase).toBe('prep');
    a = begin(a, hablar, 10);
    expect(a.phase).toBe('run');
    expect(submit(a, 20).phase).toBe('rate');
  });
  it('bestanden nur, wenn beide Gruppen 30 Punkte erreichen', () => {
    const a = { ...newAttempt('B1', keys, 0), ans: right(), texts: { 'B1-w1': 'Hola' }, rate: { escribir: [1, 1, 1, 1], hablar: [3, 3, 3, 3] } };
    const v = verdict({ parts: grade(a, e) }, e);
    expect(v.pass).toBe(true);
    expect(Math.round(v.groups[0].pts!)).toBe(33);
    expect(verdict({ parts: grade({ ...a, rate: { ...a.rate, hablar: [0, 0, 0, 0] } }, e) }, e).pass).toBe(false);
  });
  it('ohne Ton, ohne Selbsteinschätzung oder als Einzelteil: kein Urteil', () => {
    const a = { ...newAttempt('B1', keys, 0), ans: right(), texts: { 'B1-w1': 'Hola' }, rate: { escribir: [3, 3, 3, 3], hablar: [3, 3, 3, 3] } };
    expect(verdict({ parts: grade({ ...a, mute: true }, e) }, e).pass).toBeNull();
    expect(verdict({ parts: grade({ ...a, rate: {} }, e) }, e).pass).toBeNull();
    expect(verdict({ parts: grade({ ...a, keys: ['leer'] }, e) }, e).pass).toBeNull();
  });
  it('Versuch aus einer älteren Fassung wird erkannt', () => {
    expect(outdated(newAttempt('B1', ['leer'], 0, 36), 60)).toBe(true);
    expect(outdated(newAttempt('B1', ['leer'], 0, 60), 60)).toBe(false);
    expect(outdated(newAttempt('B1', ['escribir'], 0, 36), 60)).toBe(false);
  });
  it('schlägt die noch nicht gemachte Fassung vor, danach die ältere', () => {
    const r = (set: number | undefined, at: number, n = 4) => ({ id: `${at}`, level: 'B1' as const, set, at, parts: Array(n).fill({}) });
    expect(nextSet([], 'B1', 2)).toBe(1);
    expect(nextSet([r(undefined, 5)], 'B1', 2)).toBe(2);
    expect(nextSet([r(1, 5, 1)], 'B1', 2)).toBe(1);
    expect(nextSet([r(1, 9), r(2, 7)], 'B1', 2)).toBe(2);
  });
  it('Übungsvorschläge: nur falsche Antworten, Thema aus der Aufgabe, unbearbeitete Teile zählen nicht', () => {
    const items = itemsOf(leer), x = items.find((i) => i.topic === 'b1-relativos')!;
    const a = { ...newAttempt('B1', keys, 0), ans: { ...right(), [x.id]: (x.answer + 1) % 3 } };
    expect(advice(a, e)).toEqual({ topics: [{ id: 'b1-relativos', n: 1, where: ['📰 Tarea 4'] }], leer: 0, escuchar: 0 });
    expect(advice({ ...a, ans: right() }, e).topics).toEqual([]);
    expect(advice({ ...a, ans: {} }, e)).toEqual({ topics: [], leer: 0, escuchar: 0 });
  });
  it('leerer Aufsatz zählt 0 Punkte', () => {
    expect(grade({ ...newAttempt('B1', ['escribir'], 0), rate: { escribir: [3, 3, 3, 3] } }, e)[0].pts).toBe(0);
  });
});
