/** Wiederholungsmodus: alles bisher Gelernte (Lektionen, Grammatik, Wortschatz, Verben, Fehler) immer wieder warm halten. */
import { COURSE } from '../content/course';
import { grammarById } from '../content/grammar';
import { LESSONS } from '../content/lessons';
import { VOCAB } from '../content/vocab';
import { LEVELS, type Exercise, type Level, type ProgressState } from '../types';
import { randomVerbExercise, vocabExercise } from './generate';
import { shuffle } from './normalize';
import { fullPool } from './pool';
import { isDue } from './srs';
import { strength } from './mastery';

export interface Topic { key: string; kind: 'lesson' | 'grammar' | 'vocab'; level: Level; unit: number; title: string; best: number; n: number }

const unitOfGrammar = (id: string): { level: Level; unit: number } | null => {
  for (const level of LEVELS) for (const u of COURSE[level] ?? []) if (u.grammarIds.includes(id)) return { level, unit: u.n };
  return null;
};

/** Alle schon bearbeiteten Themen (Lektionen, Grammatik, Wortschatz-Einheiten mit gelernten Karten) */
export function learnedTopics(p: ProgressState): Topic[] {
  const out: Topic[] = [];
  for (const l of LESSONS) {
    const s = p.lessons[l.id];
    if (s) out.push({ key: `lesson:${l.id}`, kind: 'lesson', level: l.level, unit: l.unit, title: l.title, best: s.best, n: l.exercises.length });
  }
  for (const [id, s] of Object.entries(p.grammar)) {
    const g = grammarById(id); if (!g) continue;
    const pos = unitOfGrammar(id);
    out.push({ key: `grammar:${id}`, kind: 'grammar', level: g.level, unit: pos?.unit ?? 0, title: g.title, best: s.best, n: g.exercises.length });
  }
  for (const level of LEVELS) for (const u of COURSE[level] ?? []) {
    const ws = VOCAB.filter((v) => v.level === level && u.topics.includes(v.topic ?? ''));
    const learned = ws.filter((v) => p.cards[v.id]).length;
    if (learned >= 3) out.push({ key: `vocab:${level}-${u.n}`, kind: 'vocab', level, unit: u.n, title: `${u.title} – Wortschatz`, best: Math.min(1, learned / Math.max(1, ws.length)), n: learned });
  }
  return out.sort((a, b) => LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level) || a.unit - b.unit);
}

const exercisesOf = (p: ProgressState, t: Topic): Exercise[] => {
  const [kind, id] = t.key.split(':');
  if (kind === 'lesson') return fullPool(id, LESSONS.find((l) => l.id === id)?.exercises ?? []).filter((e) => e.type !== 'speak');
  if (kind === 'grammar') return fullPool(id, grammarById(id)?.exercises ?? []).filter((e) => e.type !== 'speak');
  const [lv, n] = id.split('-');
  const u = (COURSE[lv as Level] ?? []).find((x) => x.n === +n);
  const ws = VOCAB.filter((v) => v.level === lv && u?.topics.includes(v.topic ?? '') && p.cards[v.id]);
  return shuffle(ws).slice(0, 6).map((v) => vocabExercise(v, VOCAB));
};

/** Eine Wiederholungsrunde: schwächere Themen häufiger, dazu fällige Karten, Verben und offene Fehler */
export function reviewSet(p: ProgressState, keys: string[] | null, n = 15, avoid: string[] = []): Exercise[] {
  const topics = learnedTopics(p).filter((t) => !keys || keys.includes(t.key));
  const out: Exercise[] = [];
  const seen = new Set(avoid);
  const push = (e: Exercise | undefined) => { if (e && !seen.has(e.id)) { seen.add(e.id); out.push(e); } };
  // Themen gewichtet nach Schwäche (niedriger Bestwert → öfter)
  // Gewicht aus dem Kompetenzmodell (Sicherheit × Abrufwahrscheinlichkeit); ohne Daten aus dem Bestwert
  const weight = (t: Topic) => { const m = p.mastery?.[t.key]; const s = m ? strength(m) : t.best; return 1 + Math.round(4 * (1 - Math.min(1, s))); };
  const bag = topics.flatMap((t) => Array(weight(t)).fill(t) as Topic[]);
  const pools = new Map<string, Exercise[]>();
  for (const t of topics) pools.set(t.key, shuffle(exercisesOf(p, t)));
  const open = shuffle(Object.values(p.mistakes).filter((m) => !m.healed).map((m) => m.ex));
  const due = shuffle(VOCAB.filter((v) => isDue(p.cards[v.id]) && p.cards[v.id]));
  const lvl = LEVELS[Math.max(0, ...topics.map((t) => LEVELS.indexOf(t.level)))] ?? 'A1';
  const wantVerbs = topics.some((t) => t.kind !== 'vocab');
  for (let i = 0; out.length < n && i < n * 6; i++) {
    const r = Math.random();
    if (r < 0.14 && open.length) push(open.pop());
    else if (r < 0.28 && due.length) push(vocabExercise(due.pop()!, VOCAB));
    else if (r < 0.36 && wantVerbs) push(randomVerbExercise(lvl));
    else if (bag.length) { const t = bag[Math.floor(Math.random() * bag.length)]; push(pools.get(t.key)?.pop()); }
  }
  return shuffle(out).slice(0, n);
}

/** Kurze Aufwärm-Aufgaben aus früher Gelerntem (für den Anfang einer Lektion) */
export function warmups(p: ProgressState, n: number, notKey: string): Exercise[] {
  const keys = learnedTopics(p).filter((t) => t.key !== notKey).map((t) => t.key);
  if (!keys.length) return [];
  return reviewSet(p, keys, n);
}
