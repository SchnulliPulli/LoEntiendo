import { noteTopics, practisedTopic } from '../lib/examTopics';
import { useSyncExternalStore } from 'react';
import type { Grade } from '../lib/srs';
import { newCard, review } from '../lib/srs';
import { ACHIEVEMENTS } from '../lib/achievements';
import { celebrate } from '../lib/celebrate';
import { topicOfExercise, updateMastery, type Res } from '../lib/mastery';
import { daysBetween, levelFromXp, todayKey } from '../lib/xp';
import { setUiLang, tr } from '../lib/i18n';
import { LEVELS, type Level, type ProgressState, type Settings, type Skill, type WritingEntry, type Exercise, type ExamResult } from '../types';

const KEY = 'loentiendo:v1';

export const defaultSettings: Settings = {
  dialect: 'es-ES', ttsRate: 0.9, dailyGoalXp: 50, strictAccents: false, showDe: true, theme: 'auto', courseLevel: null, courseName: '', courseUnit: null, style: 'playful', look: 'aurora', sounds: true, buddy: true, learnerName: '', jokes: 'adult', micConsent: false, localVoices: false, uiLang: 'de', tourDone: false, lolaPeek: true, fullscreen: true,
};

const fresh = (): ProgressState => ({
  version: 2, updatedAt: 0, xp: 0, streak: 0, bestStreak: 0, lastDay: null, dayXp: {}, cards: {},
  lessons: {}, grammar: {}, reading: {}, writing: [], verbs: {}, achievements: {}, dayCount: {}, freezes: 0, games: {}, dialogues: {}, chests: {}, mistakes: {},
  skillXp: { grammar: 0, vocab: 0, listening: 0, reading: 0, speaking: 0, writing: 0 },
  settings: defaultSettings,
});

/** Hebt jeden älteren Stand (v1 …) auf das aktuelle Schema. */
export function migrate(p: Partial<ProgressState>): ProgressState {
  const f = fresh();
  return { ...f, ...p, version: 2, updatedAt: p.updatedAt ?? 0, verbs: p.verbs ?? {}, achievements: p.achievements ?? {}, dayCount: p.dayCount ?? {}, freezes: p.freezes ?? 0, games: p.games ?? {}, dialogues: p.dialogues ?? {}, chests: p.chests ?? {}, mistakes: p.mistakes ?? {}, mastery: p.mastery ?? {}, settings: { ...f.settings, ...p.settings }, skillXp: { ...f.skillXp, ...p.skillXp } };
}

function load(): ProgressState {
  let s: ProgressState;
  try {
    const raw = localStorage.getItem(KEY);
    s = raw ? migrate(JSON.parse(raw)) : fresh();
  } catch { s = fresh(); }
  setUiLang(s.settings.uiLang);
  return s;
}

/** Erkennt Meilensteine (Stufe, Tagesziel, Serie, Erfolge) und löst Feier-Events aus. */
function detect(prev: ProgressState, next: ProgressState): ProgressState {
  if (next.xp > prev.xp) {
    const a = levelFromXp(prev.xp).lvl, b = levelFromXp(next.xp).lvl;
    if (b > a) celebrate({ kind: 'level', title: tr('Stufe {n} erreicht!', { n: b }), text: tr('Du wirst immer besser.'), icon: '🚀' });
    const t = todayKey(), goal = next.settings.dailyGoalXp;
    if ((prev.dayXp[t] ?? 0) < goal && (next.dayXp[t] ?? 0) >= goal) celebrate({ kind: 'goal', title: tr('Tagesziel geschafft!'), text: tr('{n} XP heute – ¡genial!', { n: goal }), icon: '🎯' });
  }
  if (next.streak > prev.streak && next.streak > 1) celebrate({ kind: 'streak', title: tr('{n} Tage in Folge', { n: next.streak }), text: next.streak % 7 === 0 ? tr('Bonus: Streak-Schutz erhalten.') : tr('Bleib dran – morgen geht’s weiter.'), icon: '🔥' });
  const ach = { ...next.achievements };
  for (const a of ACHIEVEMENTS) if (!ach[a.id] && a.test(next)) {
    ach[a.id] = Date.now();
    celebrate({ kind: 'achievement', title: tr(a.title), text: tr(a.desc), icon: a.icon });
  }
  return Object.keys(ach).length === Object.keys(next.achievements).length ? next : { ...next, achievements: ach };
}

let state: ProgressState = load();
const subs = new Set<() => void>();
const changeSubs = new Set<() => void>();
/** Wird nur bei lokalen Änderungen gerufen (Auto-Sync), nicht bei Sync-Importen. */
export const onLocalChange = (f: () => void) => (changeSubs.add(f), () => changeSubs.delete(f));
function set(next: ProgressState, remote = false) {
  if (!remote) next = detect(state, next);
  state = remote ? next : { ...next, updatedAt: Date.now() };
  setUiLang(state.settings.uiLang);
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* voll/privat */ }
  subs.forEach((f) => f());
  if (!remote) changeSubs.forEach((f) => f());
}

export const useProgress = () =>
  useSyncExternalStore((cb) => (subs.add(cb), () => subs.delete(cb)), () => state);

export const getState = () => state;
/** Übersetzer, der bei Sprachwechsel neu rendert */
export function useT() {
  const lang = useProgress().settings.uiLang;
  return (s: string, v?: Record<string, string | number>) => tr(s, v, lang);
}

/** Aktuelles Lernniveau: Kurs-Level > Einstufungstest > A1 */
export const levelOf = (s: ProgressState): Level => s.settings.courseLevel ?? s.placement?.level ?? 'A1';
export const useLevel = (): Level => levelOf(useProgress());
/** Kursniveau oder das in der Adresse verlangte (z. B. /lesen?niveau=B1 aus der Prüfungsauswertung) */
export const useStartLevel = (): Level => { const own = useLevel(), m = /[?&]niveau=([ABC][12])/.exec(location.hash)?.[1]; return LEVELS.find((l) => l === m) ?? own; };
/** Akzente streng bewerten: ab B1 immer, darunter nach Einstellung */
export const strictAccentsFor = (s: ProgressState): boolean => s.settings.strictAccents || LEVELS.indexOf(levelOf(s)) >= 2;
export const useStrictAccents = (): boolean => strictAccentsFor(useProgress());
/** Genauigkeit je Niveau: Akzente ab B1, Groß-/Kleinschreibung ab B2, Satzzeichen (¿ ¡) ab C1 – oder immer alles („Streng“) */
export const strictnessFor = (s: ProgressState): { accents: boolean; caps: boolean; punct: boolean } => {
  const i = LEVELS.indexOf(levelOf(s));
  if (s.settings.strictness === 'strict') return { accents: true, caps: true, punct: true };
  return { accents: strictAccentsFor(s), caps: i >= 3, punct: i >= 4 };
};
export const useStrictness = () => strictnessFor(useProgress());

export const actions = {
  addXp(amount: number, skill: Skill) {
    const today = todayKey();
    let { streak, bestStreak, freezes } = state;
    if (state.lastDay !== today) {
      const gap = state.lastDay ? daysBetween(state.lastDay, today) : 0;
      if (gap === 1) streak += 1;
      else if (gap > 1 && gap - 1 <= freezes) { freezes -= gap - 1; streak += 1; }
      else streak = 1;
      if (streak % 7 === 0) freezes = Math.min(2, freezes + 1);
      bestStreak = Math.max(bestStreak, streak);
    }
    set({
      ...state, freezes, xp: state.xp + amount, streak, bestStreak, lastDay: today,
      dayXp: { ...state.dayXp, [today]: (state.dayXp[today] ?? 0) + amount },
      skillXp: { ...state.skillXp, [skill]: state.skillXp[skill] + amount },
    });
  },
  /** twins: andere Fassungen desselben Worts – wenn schon im Stapel, laufen sie mit */
  gradeCard(id: string, grade: Grade, twins: string[] = []) {
    const c = review(state.cards[id] ?? newCard(), grade);
    const t = todayKey(), d = state.dayCount[t] ?? { cards: 0, verbs: 0 };
    set({ ...state, cards: { ...state.cards, ...Object.fromEntries(twins.filter((x) => state.cards[x]).map((x) => [x, c])), [id]: c }, dayCount: { ...state.dayCount, [t]: { ...d, cards: d.cards + 1 } } });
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
    actions.practisedExamTopic(id, score);
  },
  finishReading(id: string, score: number) {
    const prev = state.reading[id]?.best ?? 0;
    set({ ...state, reading: { ...state.reading, [id]: { best: Math.max(prev, score) } } });
  },
  saveWriting(e: Omit<WritingEntry, 'id' | 'at'>) {
    set({ ...state, writing: [{ ...e, id: crypto.randomUUID(), at: Date.now() }, ...state.writing] });
  },
  saveExam(r: ExamResult) { set({ ...state, exams: [r, ...(state.exams ?? []).filter((x) => x.id !== r.id)] }); },
  /** Fehlerthemen der Prüfung für die Tagesrunde vormerken (mehrfacher Aufruf schadet nicht) */
  noteExamTopics(at: number, topics: { id: string; n: number }[]) { const next = noteTopics(state.examTopics ?? {}, at, topics); if (topics.length && next !== state.examTopics) set({ ...state, examTopics: next }); },
  practisedExamTopic(id: string, score: number) { if (state.examTopics?.[id]) set({ ...state, examTopics: practisedTopic(state.examTopics, id, score, todayKey()) }); },
  deleteWriting(id: string) { set({ ...state, writing: state.writing.filter((w) => w.id !== id) }); },
  setPlacement(level: Level, adopt = false) {
    set({ ...state, placement: { level, at: Date.now() }, settings: adopt ? { ...state.settings, courseLevel: level } : state.settings });
  },
  setSettings(p: Partial<Settings>) { set({ ...state, settings: { ...state.settings, ...p } }); },
  gradeVerb(key: string, ok: boolean) {
    const p = state.verbs[key] ?? { ok: 0, fail: 0, at: 0 };
    const t = todayKey(), d = state.dayCount[t] ?? { cards: 0, verbs: 0 };
    set({ ...state, verbs: { ...state.verbs, [key]: { ok: p.ok + (ok ? 1 : 0), fail: p.fail + (ok ? 0 : 1), at: Date.now() } }, dayCount: { ...state.dayCount, [t]: { ...d, verbs: d.verbs + 1 } } });
  },
  /** Spielergebnis speichern; gibt zurück, ob es ein neuer Rekord ist. */
  finishGame(id: string, score: number): boolean {
    const g = state.games[id] ?? { best: 0, plays: 0 };
    set({ ...state, games: { ...state.games, [id]: { best: Math.max(g.best, score), plays: g.plays + 1 } } });
    return score > g.best;
  },
  finishDialogue(id: string, score: number) {
    const prev = state.dialogues[id]?.best ?? 0;
    set({ ...state, dialogues: { ...state.dialogues, [id]: { best: Math.max(prev, score) } } });
  },
  /** Schatztruhe öffnen: einmalig, Belohnung XP oder Streak-Schutz */
  claimChest(id: string, size: 'small' | 'big' = 'small'): { xp: number; freeze: boolean } | null {
    if (state.chests[id]) return null;
    const freeze = state.freezes < 2 && Math.random() < (size === 'big' ? 0.5 : 0.2);
    const xp = (size === 'big' ? 40 : 15) + Math.floor(Math.random() * (size === 'big' ? 41 : 16));
    actions.addXp(xp, 'grammar');
    set({ ...state, chests: { ...state.chests, [id]: Date.now() }, freezes: freeze ? state.freezes + 1 : state.freezes });
    return { xp, freeze };
  },
  /** Falsche Antwort ins Fehlertraining aufnehmen */
  logMistake(ex: Exercise, src: string) {
    const m = state.mistakes[ex.id];
    const next = { ...state.mistakes, [ex.id]: { ex, src: m?.src ?? src, n: (m && !m.healed ? m.n : 0) + 1, ok: 0, at: Date.now() } };
    // höchstens 400 offene Einträge – älteste fliegen raus
    const keys = Object.keys(next);
    if (keys.length > 400) keys.sort((a, b) => next[a].at - next[b].at).slice(0, keys.length - 400).forEach((k) => delete next[k]);
    set({ ...state, mistakes: next });
  },
  /** „Testen statt lernen“: Thema nach bestandenem Vortest als gelernt übernehmen */
  testOut(key: string, score: number) {
    const [kind, id] = key.split(':');
    const mastery = { ...(state.mastery ?? {}), [key]: { m: Math.max(0.8, score * 0.9), n: 3, s: 4, at: Date.now() } };
    set({ ...state, mastery });
    if (kind === 'grammar') actions.finishGrammar(id, score); else actions.finishLesson(id, score);
    actions.addXp(8, 'grammar');
  },
  /** Kompetenzmodell: Antwort auf eine Aufgabe dem Thema (Lektion/Grammatik) gutschreiben */
  recordAnswer(exId: string, res: Res) {
    const key = topicOfExercise(exId);
    if (!key) return;
    const mastery = state.mastery ?? {};
    set({ ...state, mastery: { ...mastery, [key]: updateMastery(mastery[key], res) } });
  },
  setNote(id: string, text: string) {
    const notes = { ...(state.notes ?? {}) };
    if (text.trim()) notes[id] = { t: text.trim(), at: Date.now() }; else delete notes[id];
    set({ ...state, notes });
  },
  /** Selbsteinschätzung vs. Ergebnis (Kalibrierung) */
  recordCalib(c: 'guess' | 'mid' | 'sure', ok: boolean) {
    const cal = state.calib ?? { guess: [0, 0], mid: [0, 0], sure: [0, 0] };
    const cur = cal[c];
    set({ ...state, calib: { ...cal, [c]: [cur[0] + (ok ? 1 : 0), cur[1] + 1] } });
  },
  /** Richtige Antwort auf einen offenen Fehler: nach 2× richtig gilt er als geheilt */
  healStep(id: string): boolean {
    const m = state.mistakes[id];
    if (!m || m.healed) return false;
    const ok = m.ok + 1, healed = ok >= 2 ? Date.now() : undefined;
    set({ ...state, mistakes: { ...state.mistakes, [id]: { ...m, ok, at: Date.now(), healed } } });
    return !!healed;
  },
  removeMistake(id: string) {
    const m = state.mistakes[id]; if (!m) return;
    set({ ...state, mistakes: { ...state.mistakes, [id]: { ...m, healed: Date.now(), at: Date.now() } } });
  },
  /** Übernimmt einen (zusammengeführten) Stand aus Sync/Import, ohne neuen Sync auszulösen. */
  applyRemote(next: ProgressState) { set(migrate(next), true); },
  /** Ersetzt den lokalen Stand komplett (Import „Ersetzen“). */
  replaceAll(next: ProgressState) { set(migrate(next)); },
  reset() { set(fresh()); },
};
