/** Schwache Grammatikthemen aus der Probeprüfung: bleiben in der Tagesrunde, bis sie sitzen */
import { grammarById } from '../content/grammar';
import { LEVELS, type ExamTopic, type Level } from '../types';

type Topics = Record<string, ExamTopic>;
export const PASS = 0.8, DAYS = 2;
/** „sitzt“: an zwei verschiedenen Tagen mindestens 80 % */
export const settled = (x: ExamTopic) => x.ok.length >= DAYS;

/** Fehler einer Prüfung eintragen; dieselbe oder eine ältere Prüfung ändert nichts, eine neuere öffnet das Thema wieder */
export function noteTopics(prev: Topics, at: number, topics: { id: string; n: number }[]): Topics {
  const news = topics.filter((t) => !(prev[t.id]?.since >= at));
  return news.length ? { ...prev, ...Object.fromEntries(news.map((t) => [t.id, { since: at, n: t.n, ok: [] }])) } : prev;
}
export function practisedTopic(prev: Topics, id: string, score: number, day: string): Topics {
  const x = prev[id];
  if (!x) return prev;
  return { ...prev, [id]: { ...x, last: day, ok: score >= PASS - 1e-9 && !x.ok.includes(day) ? [...x.ok, day] : x.ok } };
}
/** Heute dran: offen, heute noch nicht geübt, höchstens ein Niveau über dem Kurs – die meisten Fehler zuerst */
export function dueTopics(all: Topics | undefined, course: Level, day: string): string[] {
  const max = LEVELS.indexOf(course) + 1;
  return Object.entries(all ?? {}).filter(([id, x]) => { const g = grammarById(id); return !!g && LEVELS.indexOf(g.level) <= max && !settled(x) && x.last !== day; })
    .sort(([a, x], [b, y]) => (x.last ?? '').localeCompare(y.last ?? '') || y.n - x.n || a.localeCompare(b)).map(([id]) => id);
}
export function mergeTopic(a: ExamTopic, b: ExamTopic): ExamTopic {
  if (a.since !== b.since) return a.since > b.since ? a : b;
  const last = [a.last, b.last].filter((d): d is string => !!d).sort().pop();
  return { since: a.since, n: Math.max(a.n, b.n), ok: [...new Set([...a.ok, ...b.ok])].sort(), ...(last ? { last } : {}) };
}
