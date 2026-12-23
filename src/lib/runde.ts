/** Tagesrunde: wählt aus Fälligem, Schwachem und Neuem die Schritte, die in die gewählte Zeit passen */
import { grammarById } from '../content/grammar';
import { VOCAB } from '../content/vocab';
import { levelOf } from '../store';
import type { ProgressState, VocabItem } from '../types';
import { dueTopics } from './examTopics';
import { tr } from './i18n';
import { strengths, topicTitle } from './mastery';
import { isDue } from './srs';
import { dueIds, esKey, twinsOf, uniqBy, uniqWords } from './twins';
import { isLeech, isWeak, openGrammar } from './weg';
import { todayKey } from './xp';

export type RoundMin = 10 | 20 | 40;
export const ROUND_MINS: RoundMin[] = [10, 20, 40];
export type SegKind = 'warmup' | 'cards' | 'leech' | 'fix' | 'exam' | 'errors' | 'refresh' | 'review' | 'new' | 'listen';
/** n = Aufgaben bzw. Karten; key/keys = Thema (grammar:… / lesson:…) */
export interface Seg { kind: SegKind; n: number; min: number; key?: string; keys?: string[] }
export interface SegResult { correct: number; total: number }
export interface Round { day: string; mins: RoundMin; segs: Seg[]; i: number; res: (SegResult | null)[]; xp0: number }

/** Erfahrungswerte: eine Karte ~12 s, eine Aufgabe ~25 s, eine neue Erklärung mit Vortest ~4 Min. */
const EX = 0.4, CARD = 0.2, READ = 4;
const CARDS: Record<RoundMin, { cap: number; fresh: number }> = { 10: { cap: 15, fresh: 5 }, 20: { cap: 20, fresh: 8 }, 40: { cap: 35, fresh: 12 } };

/** Karten einer Runde: erst Fälliges (älteste zuerst), dann neue Wörter – aktuelle Einheit vor den übrigen */
export function roundCards(p: ProgressState, n: number, maxFresh: number, now = Date.now()): VocabItem[] {
  const due = uniqWords(VOCAB.filter((v) => p.cards[v.id] && isDue(p.cards[v.id], now)), p.cards).sort((a, b) => p.cards[a.id].due - p.cards[b.id].due);
  const lvl = levelOf(p), cu = p.settings.courseUnit ?? 1;
  const far = (v: VocabItem) => Math.min(99, ...(v.units ?? []).map((u) => (u >= cu ? u - cu : 50 + cu - u)));
  const fresh = uniqWords(VOCAB.filter((v) => v.level === lvl && !p.cards[v.id] && !twinsOf(v.id).some((x) => p.cards[x])), p.cards).sort((a, b) => far(a) - far(b));
  const old = uniqBy(due, esKey).slice(0, n);
  return uniqBy([...old, ...fresh.slice(0, maxFresh * 2)], esKey).slice(0, Math.min(n, old.length + maxFresh));
}
export const maxFreshFor = (mins: RoundMin) => CARDS[mins].fresh;
export const leechCards = (p: ProgressState, n: number): VocabItem[] =>
  uniqWords(VOCAB.filter((v) => p.cards[v.id] && isLeech(p.cards[v.id])), p.cards).sort((a, b) => p.cards[b.id].lapses - p.cards[a.id].lapses).slice(0, n);

export function planRound(p: ProgressState, mins: RoundMin, now = Date.now()): Seg[] {
  const out: Seg[] = [];
  let left: number = mins;
  const add = (s: Omit<Seg, 'min'>, min: number) => { if (min <= left + 0.5) { out.push({ ...s, min: Math.max(1, Math.round(min)) }); left -= min; return true; } return false; };
  const ex = (kind: SegKind, n: number, more: Partial<Seg> = {}) => add({ kind, n, ...more }, n * EX);
  const fresh = (n: number) => { const g = topics.shift(); return !!g && add({ kind: 'new', n, key: `grammar:${g}` }, READ + n * EX); };

  const learned = Object.keys(p.lessons).length + Object.keys(p.grammar).length;
  const exam = dueTopics(p.examTopics, levelOf(p), todayKey()).slice(0, mins === 40 ? 2 : 1); // aus der Probeprüfung, bis es sitzt
  const topics = openGrammar(p).filter((g) => !exam.includes(g));
  const st = strengths(p, now);
  const inExam = (key: string) => exam.some((g) => key === `grammar:${g}`);
  const weak = st.find((x) => isWeak(p, x) && !inExam(x.key));
  const fading = st.filter((x) => x.fading && x.key !== weak?.key && !inExam(x.key) && (p.grammar[x.key.split(':')[1]] || p.lessons[x.key.split(':')[1]])).slice(0, 3);
  const errors = Object.values(p.mistakes).filter((m) => !m.healed).length;
  const leeches = Object.values(p.cards).filter(isLeech).length;
  const practice: (() => boolean)[] = [];
  // unbekanntes Thema: mit Erklärung, bekanntes: Merksatz und Übungen
  const examStep = (g: string) => () => p.grammar[g] ? ex('exam', 8, { key: `grammar:${g}` }) : add({ kind: 'exam', n: 6, key: `grammar:${g}` }, READ + 6 * EX);
  if (exam[0]) practice.push(examStep(exam[0]));
  if (weak) practice.push(() => ex('fix', mins === 10 ? 10 : 8, { key: weak.key }));
  if (exam[1]) practice.push(examStep(exam[1]));
  if (errors >= 3) practice.push(() => ex('errors', Math.min(errors, 10)));
  if (fading.length) practice.push(() => ex('refresh', 8, { keys: fading.map((x) => x.key) }));
  if (leeches >= 3) practice.push(() => { const n = Math.min(leeches, 10); return add({ kind: 'leech', n }, n * CARD); });
  if (learned >= 1) practice.push(() => ex('review', 8));

  if (mins > 10 && learned >= 1 && p.settings.warmupDay !== todayKey()) ex('warmup', mins === 20 ? 5 : 6);
  const { cap, fresh: maxFresh } = CARDS[mins];
  const cards = roundCards(p, cap, maxFresh, now).length;
  if (cards) add({ kind: 'cards', n: cards }, cards * CARD);
  if (mins === 10) {
    // kurze Runde: Üben und Neues wechseln sich ab, damit beides vorankommt
    const drill = practice.length > 0 && (!topics.length || p.settings.roundFocus !== 'practice');
    if (drill) { practice.shift()!(); if (learned >= 3) ex('listen', 6); } else fresh(6);
  } else {
    practice.shift()?.();
    fresh(mins === 20 ? 8 : 10);
    if (learned >= 3) ex('listen', mins === 20 ? 5 : 8);
  }
  // Rest füllen, solange noch ein sinnvoller Schritt hineinpasst
  while (left >= 2 && practice.length) practice.shift()!();
  if (left >= 7) fresh(8);
  return out;
}

export function segInfo(s: Seg): { icon: string; title: string; sub: string } {
  const g = s.key ? topicTitle(s.key) : '';
  const tasks = tr('{n} Aufgaben', { n: s.n });
  switch (s.kind) {
    case 'warmup': return { icon: '☀️', title: tr('Aufwärmen'), sub: tasks };
    case 'cards': return { icon: '🃏', title: tr('Vokabelkarten'), sub: tr('{n} Karten', { n: s.n }) };
    case 'leech': return { icon: '🧲', title: tr('Problemwörter'), sub: tr('{n} Karten', { n: s.n }) };
    case 'fix': return { icon: '🎯', title: g, sub: tr('Hier hakt es noch') };
    case 'exam': return { icon: '🎓', title: g, sub: tr('Aus deiner Probeprüfung') };
    case 'errors': return { icon: '🩹', title: tr('Fehlertraining'), sub: tasks };
    case 'refresh': return { icon: '🧠', title: tr('Auffrischen'), sub: (s.keys ?? []).map(topicTitle).join(' · ') };
    case 'review': return { icon: '♻️', title: tr('Wiederholen'), sub: tasks };
    case 'new': return { icon: '📖', title: g, sub: tr('Neues Thema') };
    case 'listen': return { icon: '🎧', title: tr('Hören'), sub: tasks };
  }
}
export const roundMinutes = (segs: Seg[]) => segs.reduce((a, s) => a + s.min, 0);
export const roundMinOf = (p: ProgressState): RoundMin => p.settings.roundMin ?? 20;

// Laufende Runde: nur auf diesem Gerät, damit Unterbrechen und Neuladen nichts kostet
const KEY = 'loentiendo:runde';
export function loadRound(): Round | null {
  try {
    const r = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Round | null;
    return r && r.day === todayKey() && Array.isArray(r.segs) && r.segs.length > 0 && Array.isArray(r.res) ? r : null;
  } catch { return null; }
}
export function saveRound(r: Round | null) { try { if (r) localStorage.setItem(KEY, JSON.stringify(r)); else localStorage.removeItem(KEY); } catch { /* voll/privat */ } }
export const newRound = (p: ProgressState, mins: RoundMin): Round => ({ day: todayKey(), mins, segs: planRound(p, mins), i: 0, res: [], xp0: p.xp });
export const roundDone = (r: Round | null) => !!r && r.i >= r.segs.length;

/** Karten, die bis morgen Abend fällig werden */
export function dueTomorrow(p: ProgressState, now = Date.now()): number {
  const d = new Date(now); d.setDate(d.getDate() + 1); d.setHours(23, 59, 59);
  return dueIds(p, d.getTime()).length;
}
/** nächstes offenes Kursthema (für den Ausblick am Ende) */
export const nextTopic = (p: ProgressState) => { const id = openGrammar(p)[0]; return id ? { id, title: grammarById(id)!.title } : null; };
