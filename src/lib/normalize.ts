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

/** Wie genau bewertet wird. boolean = nur Akzente (alt). */
export type Strict = boolean | { accents: boolean; caps?: boolean; punct?: boolean };
const asStrict = (s: Strict) => (typeof s === 'boolean' ? { accents: s, caps: false, punct: false } : { accents: s.accents, caps: !!s.caps, punct: !!s.punct });

const PRON = ['yo', 'tú', 'tu', 'él', 'ella', 'usted', 'nosotros', 'nosotras', 'vosotros', 'vosotras', 'ellos', 'ellas', 'ustedes', 'vos'];
/** Mehrere zulässige Lösungen aus einer Angabe: „(opcional)“ ist wahlfrei, „a | b“ sind Alternativen;
 *  ein führendes Subjektpronomen („yo hablo“) ist immer wahlfrei. */
export function expandAnswers(answers: string[]): string[] {
  const out = new Set<string>();
  const add = (x: string) => { const t = x.replace(/\s+/g, ' ').trim(); if (t) out.add(t); };
  const opt = (x: string): string[] => {
    const m = /\(([^()]*)\)/.exec(x);
    if (!m) return [x];
    const without = x.slice(0, m.index) + x.slice(m.index + m[0].length);
    const withIt = x.slice(0, m.index) + m[1] + x.slice(m.index + m[0].length);
    return [...opt(withIt), ...opt(without)];
  };
  for (const a of answers) for (const alt of a.split(/\s\|\s/)) for (const v of opt(alt)) {
    add(v);
    const w = v.split(' ');
    if (w.length > 1 && PRON.includes(w[0].toLowerCase())) add(w.slice(1).join(' '));
  }
  return [...out];
}
/** Lösung für die Anzeige (erste Variante, ohne Klammern) */
export const shownAnswer = (answers: string[]) => expandAnswers(answers)[0] ?? answers[0] ?? '';

const strip = (s: string) => s.replace(/[¿¡.,;:!?"“”«»()]/g, ' ').replace(/\s+/g, ' ').trim();
/** Groß-/Kleinschreibung: Satzanfang darf frei sein, Namen (Madrid) müssen groß, sonst klein */
function capsOk(input: string, cand: string): boolean {
  const a = stripAccents(strip(input)).split(' '), b = stripAccents(strip(cand)).split(' ');
  if (a.length !== b.length) return true;
  return a.every((w, i) => (i === 0 && b[i][0] === b[i][0]?.toLowerCase() ? w.toLowerCase() === b[i].toLowerCase() : w === b[i]));
}
function punctOk(input: string, cand: string): boolean {
  const c = (x: string, r: RegExp) => (x.match(r) ?? []).length;
  return c(cand, /[¿¡]/g) === c(input, /[¿¡]/g) && c(cand, /[?!]/g) <= c(input, /[?!]/g);
}

/** Welche Schreibweise-Hinweise gibt es (unabhängig von der Strenge)? */
export function styleIssues(input: string, answers: string[]): ('case' | 'punct')[] {
  const a = norm(input, false);
  const cand = expandAnswers(answers).find((x) => norm(x, false) === a);
  if (!cand) return [];
  const r: ('case' | 'punct')[] = [];
  if (!capsOk(input, cand)) r.push('case');
  if (!punctOk(input, cand)) r.push('punct');
  return r;
}

/**
 * correct = passt (ggf. nach Abzug der nicht bewerteten Feinheiten)
 * almost  = nur Feinheiten falsch, die bei dieser Strenge zählen (Akzente / Groß-Klein / Satzzeichen)
 */
export function checkText(input: string, answers: string[], strictIn: Strict): AnswerResult {
  const w0 = input.trim().split(/\s+/);
  if (w0.length > 1 && PRON.includes(w0[0].toLowerCase())) {
    const r1 = checkOne(input, answers, strictIn);
    if (r1 === 'correct') return r1;
    const r2 = checkOne(w0.slice(1).join(' '), answers, strictIn);
    return r2 === 'wrong' ? r1 : r2;
  }
  return checkOne(input, answers, strictIn);
}
function checkOne(input: string, answers: string[], strictIn: Strict): AnswerResult {
  const st = asStrict(strictIn);
  const cands = expandAnswers(answers);
  const a = norm(input, true);
  if (!a) return 'wrong';
  const b = norm(input, false);
  const loose = cands.filter((x) => norm(x, false) === b);
  if (!loose.length) return 'wrong';
  let best: 'correct' | 'almost' = 'almost';
  for (const c of loose) {
    let bad = false;
    if (st.accents && norm(c, true) !== a) bad = true;
    if (st.caps && !capsOk(input, c)) bad = true;
    if (st.punct && !punctOk(input, c)) bad = true;
    if (!bad) { best = 'correct'; break; }
  }
  return best;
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
