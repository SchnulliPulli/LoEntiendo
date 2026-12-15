import { useSyncExternalStore } from 'react';
import type { Grade } from '../lib/srs';
import { newCard, review } from '../lib/srs';
import { daysBetween, todayKey } from '../lib/xp';
import type { Level, ProgressState, Settings, Skill, WritingEntry } from '../types';

const KEY = 'loentiendo:v1';

export const defaultSettings: Settings = {
  dialect: 'es-ES', ttsRate: 0.9, dailyGoalXp: 50, strictAccents: false, showDe: true, theme: 'auto', courseLevel: null, courseName: '', courseUnit: null,
};

const fresh = (): ProgressState => ({
  version: 2, updatedAt: 0, xp: 0, streak: 0, bestStreak: 0, lastDay: null, dayXp: {}, cards: {},
  lessons: {}, grammar: {}, reading: {}, writing: [], verbs: {},
  skillXp: { grammar: 0, vocab: 0, listening: 0, reading: 0, speaking: 0, writing: 0 },
  settings: defaultSettings,
});

/** Hebt jeden älteren Stand (v1 …) auf das aktuelle Schema. */
export function migrate(p: Partial<ProgressState>): ProgressState {
  const f = fresh();
  return { ...f, ...p, version: 2, updatedAt: p.updatedAt ?? 0, verbs: p.verbs ?? {}, settings: { ...f.settings, ...p.settings }, skillXp: { ...f.skillXp, ...p.skillXp } };
}

function load(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? migrate(JSON.parse(raw)) : fresh();
  } catch { return fresh(); }
}

let state: ProgressState = load();
const subs = new Set<() => void>();
const changeSubs = new Set<() => void>();
/** Wird nur bei lokalen Änderungen gerufen (Auto-Sync), nicht bei Sync-Importen. */
export const onLocalChange = (f: () => void) => (changeSubs.add(f), () => changeSubs.delete(f));
function set(next: ProgressState, remote = false) {
  state = remote ? next : { ...next, updatedAt: Date.now() };
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* voll/privat */ }
  subs.forEach((f) => f());
  if (!remote) changeSubs.forEach((f) => f());
}

export const useProgress = () =>
  useSyncExternalStore((cb) => (subs.add(cb), () => subs.delete(cb)), () => state);

export const getState = () => state;

/** Aktuelles Lernniveau: Kurs-Level > Einstufungstest > A1 */
export const levelOf = (s: ProgressState): Level => s.settings.courseLevel ?? s.placement?.level ?? 'A1';
export const useLevel = (): Level => levelOf(useProgress());

export const actions = {
  addXp(amount: number, skill: Skill) {
    const today = todayKey();
    let { streak, bestStreak } = state;
    if (state.lastDay !== today) {
      streak = state.lastDay && daysBetween(state.lastDay, today) === 1 ? streak + 1 : 1;
      bestStreak = Math.max(bestStreak, streak);
    }
    set({
      ...state, xp: state.xp + amount, streak, bestStreak, lastDay: today,
      dayXp: { ...state.dayXp, [today]: (state.dayXp[today] ?? 0) + amount },
      skillXp: { ...state.skillXp, [skill]: state.skillXp[skill] + amount },
    });
  },
  gradeCard(id: string, grade: Grade) {
    const c = review(state.cards[id] ?? newCard(), grade);
    set({ ...state, cards: { ...state.cards, [id]: c } });
  },
  learnCards(ids: string[]) {
    const cards = { ...state.cards };
    ids.forEach((id) => { cards[id] ??= newCard(); });
    set({ ...state, cards });
  },
  finishLesson(id: string, score: number) {
    const prev = state.lessons[id] ?? { best: 0, done: 0 };
    set({ ...state, lessons: { ...state.lessons, [id]: { best: Math.max(prev.best, score), done: prev.done + 1 } } });
  },
  finishGrammar(id: string, score: number) {
    const prev = state.grammar[id]?.best ?? 0;
    set({ ...state, grammar: { ...state.grammar, [id]: { best: Math.max(prev, score) } } });
  },
  finishReading(id: string, score: number) {
    const prev = state.reading[id]?.best ?? 0;
    set({ ...state, reading: { ...state.reading, [id]: { best: Math.max(prev, score) } } });
  },
  saveWriting(e: Omit<WritingEntry, 'id' | 'at'>) {
    set({ ...state, writing: [{ ...e, id: crypto.randomUUID(), at: Date.now() }, ...state.writing] });
  },
  deleteWriting(id: string) { set({ ...state, writing: state.writing.filter((w) => w.id !== id) }); },
  setPlacement(level: Level, adopt = false) {
    set({ ...state, placement: { level, at: Date.now() }, settings: adopt ? { ...state.settings, courseLevel: level } : state.settings });
  },
  setSettings(p: Partial<Settings>) { set({ ...state, settings: { ...state.settings, ...p } }); },
  gradeVerb(key: string, ok: boolean) {
    const p = state.verbs[key] ?? { ok: 0, fail: 0, at: 0 };
    set({ ...state, verbs: { ...state.verbs, [key]: { ok: p.ok + (ok ? 1 : 0), fail: p.fail + (ok ? 0 : 1), at: Date.now() } } });
  },
  /** Übernimmt einen (zusammengeführten) Stand aus Sync/Import, ohne neuen Sync auszulösen. */
  applyRemote(next: ProgressState) { set(migrate(next), true); },
  /** Ersetzt den lokalen Stand komplett (Import „Ersetzen“). */
  replaceAll(next: ProgressState) { set(migrate(next)); },
  reset() { set(fresh()); },
};
