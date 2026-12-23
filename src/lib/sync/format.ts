import { mergeTopic } from '../examTopics';
import { migrate } from '../../store';
import type { ProgressState, SrsCard } from '../../types';

/** Standardisiertes Austauschformat – identisch für Datei, Ordner, WebDAV und Google Drive. */
export const FILE_NAME = 'loentiendo-progress.json';
export interface Envelope { app: 'loentiendo'; format: 2; exportedAt: string; deviceId: string; data: ProgressState }

export const toEnvelope = (data: ProgressState, deviceId: string): Envelope =>
  ({ app: 'loentiendo', format: 2, exportedAt: new Date().toISOString(), deviceId, data });

/** Akzeptiert Envelope (v2) und alte Roh-Exporte (v1). */
export function parseEnvelope(text: string): ProgressState {
  const j = JSON.parse(text);
  const data = j?.app === 'loentiendo' ? j.data : j;
  if (!data || typeof data !== 'object' || typeof data.xp !== 'number' || typeof data.cards !== 'object') throw new Error('Keine LoEntiendo-Datei');
  return migrate(data);
}

export function stable(v: unknown): string {
  if (Array.isArray(v)) return `[${v.map(stable).join(',')}]`;
  if (v && typeof v === 'object') return `{${Object.keys(v).filter((k) => (v as Record<string, unknown>)[k] !== undefined).sort().map((k) => JSON.stringify(k) + ':' + stable((v as Record<string, unknown>)[k])).join(',')}}`;
  return JSON.stringify(v);
}

const mergeMap = <T>(a: Record<string, T>, b: Record<string, T>, pick: (x: T, y: T) => T) => {
  const out: Record<string, T> = { ...a };
  for (const [k, v] of Object.entries(b)) out[k] = k in a ? pick(a[k], v) : v;
  return out;
};
const cardAt = (c: SrsCard) => c.at ?? 0;

/** Konfliktfreies Zusammenführen zweier Stände (kommutativ, idempotent). */
export function mergeStates(a: ProgressState, b: ProgressState): ProgressState {
  const newer = a.updatedAt >= b.updatedAt ? a : b;
  const dayXp = mergeMap(a.dayXp, b.dayXp, Math.max);
  const sumDays = Object.values(dayXp).reduce((s, n) => s + n, 0);
  const lastDay = [a.lastDay, b.lastDay].filter(Boolean).sort().pop() ?? null;
  const writing = [...new Map([...a.writing, ...b.writing].map((w) => [w.id, w])).values()].sort((x, y) => y.at - x.at);
  const skills = Object.keys(a.skillXp) as (keyof ProgressState['skillXp'])[];
  const best = <T extends { best: number }>(x: T, y: T) => (y.best > x.best ? y : x);
  return {
    version: 2,
    updatedAt: Math.max(a.updatedAt, b.updatedAt),
    xp: Math.max(a.xp, b.xp, sumDays),
    streak: newer.streak, bestStreak: Math.max(a.bestStreak, b.bestStreak), lastDay,
    dayXp,
    cards: mergeMap(a.cards, b.cards, (x, y) => (cardAt(y) > cardAt(x) ? y : x)),
    lessons: mergeMap(a.lessons, b.lessons, (x, y) => ({ best: Math.max(x.best, y.best), done: Math.max(x.done, y.done) })),
    grammar: mergeMap(a.grammar, b.grammar, best),
    reading: mergeMap(a.reading, b.reading, best),
    writing,
    verbs: mergeMap(a.verbs, b.verbs, (x, y) => (y.at > x.at ? y : x)),
    achievements: mergeMap(a.achievements, b.achievements, Math.min),
    dayCount: mergeMap(a.dayCount, b.dayCount, (x, y) => ({ cards: Math.max(x.cards, y.cards), verbs: Math.max(x.verbs, y.verbs) })),
    freezes: Math.max(a.freezes, b.freezes),
    dialogues: mergeMap(a.dialogues ?? {}, b.dialogues ?? {}, best),
    chests: mergeMap(a.chests ?? {}, b.chests ?? {}, Math.min),
    mistakes: mergeMap(a.mistakes ?? {}, b.mistakes ?? {}, (x, y) => (y.at > x.at ? y : x)),
    ...(a.notes || b.notes ? { notes: mergeMap(a.notes ?? {}, b.notes ?? {}, (x, y) => (y.at > x.at ? y : x)) } : {}),
    ...(a.calib || b.calib ? { calib: mergeCalib(a.calib, b.calib) } : {}),
    ...(a.exams || b.exams ? { exams: [...new Map([...(a.exams ?? []), ...(b.exams ?? [])].map((x) => [x.id, x])).values()].sort((x, y) => y.at - x.at || (x.id < y.id ? -1 : 1)) } : {}),
    ...(a.examTopics || b.examTopics ? { examTopics: mergeMap(a.examTopics ?? {}, b.examTopics ?? {}, mergeTopic) } : {}),
    mastery: mergeMap(a.mastery ?? {}, b.mastery ?? {}, (x, y) => (y.at > x.at ? y : x)),
    games: mergeMap(a.games ?? {}, b.games ?? {}, (x, y) => ({ best: Math.max(x.best, y.best), plays: Math.max(x.plays, y.plays) })),
    skillXp: Object.fromEntries(skills.map((k) => [k, Math.max(a.skillXp[k], b.skillXp[k])])) as ProgressState['skillXp'],
    placement: (a.placement?.at ?? 0) >= (b.placement?.at ?? 0) ? a.placement ?? b.placement : b.placement,
    settings: newer.settings,
  };
}

function mergeCalib(a: ProgressState['calib'], b: ProgressState['calib']): ProgressState['calib'] {
  if (!a || !b) return a ?? b;
  const m = (k: 'guess' | 'mid' | 'sure'): [number, number] => [Math.max(a[k][0], b[k][0]), Math.max(a[k][1], b[k][1])];
  return { guess: m('guess'), mid: m('mid'), sure: m('sure') };
}
