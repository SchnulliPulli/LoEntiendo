/** Prüflogik für „Umformen“ und „Fehler finden“ (rein, testbar) */
import type { AnswerResult, ErrorEx, TransformEx } from '../types';
import { checkText, expandAnswers, levenshtein, norm, type Strict } from './normalize';

/** Eingabe zum vorgegebenen Satzanfang ergänzen – wer den Anfang mittippt, bekommt ihn nicht doppelt */
export function fullInput(ex: TransformEx, v: string): string {
  if (!ex.start) return v.trim();
  return norm(v, false).startsWith(`${norm(ex.start, false)} `) ? v.trim() : `${ex.start} ${v.trim()}`;
}
export const checkTransform = (ex: TransformEx, v: string, strict: Strict): AnswerResult => (v.trim() ? checkText(fullInput(ex, v), ex.answers, strict) : 'wrong');
/** Die Lösung, die der Eingabe am nächsten kommt */
export function closest(answers: string[], input: string): string {
  const n = norm(input, false);
  let best = '', d = Infinity;
  for (const a of expandAnswers(answers)) { const x = levenshtein(norm(a, false), n); if (x < d) { d = x; best = a; } }
  return best || answers[0];
}
/** Wörter der Eingabe, die an dieser Stelle nicht zur Lösung passen (längste gemeinsame Wortfolge) */
export function wordDiff(input: string, answer: string): { word: string; ok: boolean }[] {
  const raw = input.split(/\s+/).filter(Boolean), a = raw.map((w) => norm(w, false)), b = norm(answer, false).split(' ');
  const L = Array.from({ length: a.length + 1 }, () => Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const out: { word: string; ok: boolean }[] = [];
  for (let i = 0, j = 0; i < a.length; i++) {
    while (j < b.length && a[i] !== b[j] && L[i][j + 1] > L[i + 1][j]) j++;
    const ok = j < b.length && a[i] === b[j];
    if (ok) j++;
    out.push({ word: raw[i], ok });
  }
  return out;
}

/** Wort ohne Satzzeichen: „¿Qué,“ → ['¿', 'Qué', ','] */
export function core(tok: string): [string, string, string] {
  const m = /^([¿¡«„“(]*)(.*?)([.,;:!?»”…)]*)$/.exec(tok)!;
  return [m[1], m[2], m[3]];
}
export const tokens = (text: string) => text.split(' ');
/** Satz mit ersetztem Wort (leer = gestrichen) */
export function replaceWord(text: string, i: number, by: string): string {
  const t = tokens(text), [a, , c] = core(t[i]);
  t[i] = by.trim() ? `${a}${by.trim()}${c}` : `${a}${c}`;
  return t.join(' ').replace(/\s+/g, ' ').trim();
}
/** sel = angetipptes Wort (null = „Der Satz stimmt“) */
export function checkError(ex: ErrorEx, sel: number | null, fix: string, accents: boolean): AnswerResult {
  if (sel === null) return ex.bad < 0 ? 'correct' : 'wrong';
  if (ex.bad < 0) return 'wrong';
  const s = replaceWord(ex.text, sel, fix);
  if (ex.answers.some((a) => norm(a) === norm(s))) return 'correct';
  const loose = norm(s, false);
  // Steckt der Fehler nur im Akzent, zählt der Akzent auf jedem Niveau
  if (loose === norm(ex.text, false) || !ex.answers.some((a) => norm(a, false) === loose)) return 'wrong';
  return accents ? 'almost' : 'correct';
}
