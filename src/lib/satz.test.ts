import { describe, expect, it } from 'vitest';
import { LEVELS, type ErrorEx, type TransformEx } from '../types';
import { poolOf } from '../content/pool';
import { grammarOfExercise } from './grammarFor';
import { satzPool, satzSet } from './generate';
import { checkError, checkTransform, closest, fullInput, wordDiff } from './satz';

const tf: TransformEx = { id: 't', type: 'transform', prompt: 'Beginne mit „Si“', source: 'No tengo dinero.', start: 'Si', answers: ['Si tuviera dinero, viajaría.', 'Si tuviese dinero, viajaría.'] };
const er: ErrorEx = { id: 'e', type: 'error', text: '¿Donde vive, Ana?', bad: 0, fix: 'Dónde', answers: ['¿Dónde vive, Ana?'] };
const del: ErrorEx = { id: 'd', type: 'error', text: 'Pienso de que sí.', bad: 1, fix: '-', answers: ['Pienso que sí.'] };

describe('Umformen', () => {
  it('nimmt die Antwort mit und ohne vorgegebenen Anfang', () => {
    expect(checkTransform(tf, 'tuviera dinero, viajaría', true)).toBe('correct');
    expect(checkTransform(tf, 'Si tuviese dinero viajaría.', true)).toBe('correct');
    expect(checkTransform(tf, 'tendría dinero, viajaría', false)).toBe('wrong');
    expect(checkTransform(tf, ' ', false)).toBe('wrong');
  });
  it('zeigt die nächste Lösung und die falschen Wörter', () => {
    const f = fullInput(tf, 'tuviese dinero, viajo');
    expect(closest(tf.answers, f)).toBe(tf.answers[1]);
    expect(wordDiff(f, tf.answers[1]).filter((w) => !w.ok).map((w) => w.word)).toEqual(['viajo']);
  });
});
describe('Fehler finden', () => {
  it('Akzentfehler zählt auch ohne strenge Akzente', () => {
    expect(checkError(er, 0, 'Donde', false)).toBe('wrong');
    expect(checkError(er, 0, 'dónde', false)).toBe('correct');
  });
  it('Streichen, falsche Stelle, fehlerfreier Satz', () => {
    expect(checkError(del, 1, '', true)).toBe('correct');
    expect(checkError(del, 2, '', true)).toBe('wrong');
    expect(checkError(del, null, '', true)).toBe('wrong');
    expect(checkError({ ...del, text: 'Pienso que sí.', bad: -1 }, null, '', true)).toBe('correct');
  });
});
describe('Pool', () => {
  it('ergänzt die vorhandenen Aufgaben und kennt das Thema', () => {
    const p = poolOf('b2-pasiva');
    expect(p.some((e) => e.type === 'choice')).toBe(true);
    expect(grammarOfExercise(p.find((e) => e.type === 'transform')!)).toEqual(['b2-pasiva']);
  });
  it('jedes Niveau hat genug für mehrere Runden, gemischt aus beiden Arten', () => {
    for (const l of LEVELS) {
      expect(satzPool(l, 'transform').length).toBeGreaterThan(20);
      expect(satzPool(l, 'error').length).toBeGreaterThan(20);
      const s = satzSet(l, 'both');
      expect(s).toHaveLength(10);
      expect(s.filter((e) => e.type === 'error')).toHaveLength(5);
      expect(new Set(s.map((e) => e.id)).size).toBe(10);
    }
  });
});
