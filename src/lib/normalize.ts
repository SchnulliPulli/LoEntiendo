import type { AnswerResult } from '../types';

const ENYE = '\u0001';

/** Entfernt Akzente, schützt aber ñ */
export function stripAccents(s: string): string {
  return s
    .replace(/ñ/g, ENYE)
    .replace(/Ñ/g, ENYE.toUpperCase())
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(new RegExp(ENYE, 'g'), 'ñ');
}

export function norm(s: string, keepAccents = true): string {
  let t = s
    .toLowerCase()
    .replace(/[¿¡.,;:!?"“”«»()]/g, ' ')
    .replace(/[’‘`´]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
  if (!keepAccents) t = stripAccents(t);
  return t;
}

/**
 * correct = exakt (bzw. ohne Akzente, falls strict=false)
 * almost  = nur Akzentfehler (bei strict=true)
 */
export function checkText(input: string, answers: string[], strict: boolean): AnswerResult {
  const a = norm(input, true);
  if (!a) return 'wrong';
  if (answers.some((x) => norm(x, true) === a)) return 'correct';
  const b = norm(input, false);
  if (answers.some((x) => norm(x, false) === b)) return strict ? 'almost' : 'correct';
  return 'wrong';
}

export function levenshtein(a: string, b: string): number {
  const m = a.length, n = b.length;
  if (!m) return n;
  if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

/** 0..1 Ähnlichkeit (Wortebene tolerant, Akzente ignoriert) – für Aussprache-Feedback */
export function similarity(a: string, b: string): number {
  const x = norm(a, false), y = norm(b, false);
  if (!x && !y) return 1;
  const d = levenshtein(x, y);
  return Math.max(0, 1 - d / Math.max(x.length, y.length, 1));
}

/** Wort-Diff für Sprech-Feedback: welche Zielwörter wurden getroffen? */
export function wordHits(target: string, spoken: string): { word: string; ok: boolean }[] {
  const said = new Set(norm(spoken, false).split(' '));
  return norm(target, true)
    .split(' ')
    .map((w) => ({ word: w, ok: said.has(stripAccents(w)) }));
}

export function countWords(s: string): number {
  return s.trim() ? s.trim().split(/\s+/).length : 0;
}

export function shuffle<T>(arr: T[], seed?: number): T[] {
  const a = [...arr];
  let s = seed ?? Math.floor(Math.random() * 1e9);
  const rnd = () => ((s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296);
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
