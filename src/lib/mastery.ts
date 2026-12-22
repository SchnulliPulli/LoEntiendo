/**
 * Kompetenzmodell: pro Thema (Lektion/Grammatik) wird nach jeder Antwort
 *  - die Sicherheit m (gleitender Mittelwert, anfangs schnell lernend),
 *  - die Stabilität s (wie lange das Wissen hält, wächst bei Erfolg nach Abständen, schrumpft bei Fehlern)
 * aktualisiert. Aus s folgt die Abrufwahrscheinlichkeit R = 0,9^(Tage / s) – das Vergessen. Stärke = m · R.
 */
import { GRAMMAR } from '../content/grammar';
import { LESSONS } from '../content/lessons';
import type { Exercise, Mastery, ProgressState } from '../types';

const DAY = 86_400_000;
export type Res = 'correct' | 'almost' | 'wrong';

let index: Map<string, string> | null = null;
let kinds: Map<string, string> | null = null;
/** Aufgaben-ID → Thema-Schlüssel (lesson:<id> | grammar:<id>) */
export function topicOfExercise(exId: string): string | null {
  if (!index) {
    index = new Map();
    for (const l of LESSONS) { for (const e of l.exercises) index.set(e.id, `lesson:${l.id}`); }
    for (const g of GRAMMAR) { for (const e of g.exercises) index.set(e.id, `grammar:${g.id}`); }
  }
  const hit = index.get(exId);
  if (hit) return hit;
  // Pool-Aufgaben heißen p-<Thema-ID>-NN: Thema aus der ID lesen (so muss der große Pool nicht beim Start geladen werden)
  const m = /^p-(.+)-\d{2,}$/.exec(exId);
  if (m) {
    if (!kinds) kinds = new Map<string, string>([...LESSONS.map((l) => [l.id, 'lesson'] as const), ...GRAMMAR.map((g) => [g.id, 'grammar'] as const)]);
    const kd = kinds.get(m[1]);
    if (kd) return `${kd}:${m[1]}`;
  }
  return null;
}

const OUT: Record<Res, number> = { correct: 1, almost: 0.6, wrong: 0 };

/** Nächster Zustand nach einer Antwort (rein, testbar) */
export function updateMastery(prev: Mastery | undefined, res: Res, now = Date.now()): Mastery {
  const p = prev ?? { m: 0.4, n: 0, s: 1, at: now };
  const a = Math.max(0.12, 1 / (p.n + 2));
  const m = Math.min(1, Math.max(0, p.m + a * (OUT[res] - p.m)));
  const gap = now - p.at;
  let s = p.s;
  if (res === 'wrong') s = Math.max(0.5, s * 0.5);
  else if (res === 'correct') s = Math.min(180, s * (gap >= 4 * 3600_000 ? 1.5 + 0.8 * p.m : 1.04)); // echtes Wiedersehen zählt mehr als Dauerfeuer
  else s = Math.min(180, s * 1.1);
  return { m, n: p.n + 1, s, at: now };
}

export const retrievability = (x: Mastery, now = Date.now()) => Math.pow(0.9, Math.max(0, now - x.at) / DAY / Math.max(0.3, x.s));
export const strength = (x: Mastery, now = Date.now()) => x.m * retrievability(x, now);
/** Zeit für eine Auffrischung: genug Daten und Abrufwahrscheinlichkeit unter 85 % */
export const isFading = (x: Mastery, now = Date.now()) => x.n >= 3 && retrievability(x, now) < 0.85;

export interface TopicStrength { key: string; m: Mastery; strength: number; r: number; fading: boolean }
/** Alle Themen mit Kompetenzdaten, schwächste zuerst */
export function strengths(p: ProgressState, now = Date.now()): TopicStrength[] {
  return Object.entries(p.mastery ?? {})
    .map(([key, m]) => ({ key, m, strength: strength(m, now), r: retrievability(m, now), fading: isFading(m, now) }))
    .sort((a, b) => a.strength - b.strength);
}

/** Welcher Aufgabentyp passt zur Sicherheit? leicht (0) – mittel (1) – schwer (2) */
const HARD: Record<Exercise['type'], number> = { choice: 0, match: 0, order: 1, listen: 1, speak: 1, gap: 2, translate: 2, error: 1, transform: 2 };
/** Zielzone: wer unsicher ist, bekommt zuerst leichtere Aufgabentypen, wer sicher ist, schwerere */
export function targetHardness(m: number | undefined): number { return m === undefined ? 1 : m < 0.5 ? 0 : m > 0.85 ? 2 : 1; }
export const hardnessOf = (e: Exercise) => HARD[e.type];

export function topicTitle(key: string): string {
  const [kind, id] = key.split(':');
  return (kind === 'lesson' ? LESSONS.find((l) => l.id === id)?.title : GRAMMAR.find((g) => g.id === id)?.title) ?? id;
}
export const topicHref = (key: string) => { const [kind, id] = key.split(':'); return kind === 'lesson' ? `/lektion/${id}` : `/grammatik/${id}`; };
