/**
 * Übungsgenerator: macht aus Wortschatz und Verben beliebig viele neue Aufgaben
 * und mischt sie mit den handgeschriebenen Übungen zu zufälligen Trainingsrunden.
 */
import { GRAMMAR } from '../content/grammar';
import { LESSONS } from '../content/lessons';
import { VOCAB } from '../content/vocab';
import { TENSES, IMP_PERSONS, type TenseDef } from '../content/tenses';
import { PERSONS, VERBS, type Verb } from '../content/verbs';
import { LEVELS, type Exercise, type Level, type VocabItem } from '../types';
import { spanishAnswers } from './quiz';
import { shuffle } from './normalize';
import { POOL_BY_LEVEL } from '../content/pool';

const clean = (s: string) => s.replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
/** „der/die Dieb/-in“ → Dieb, der Dieb, die Diebin, Diebin; „der/die Angestellte“ → beide Artikel */
const germanForms = (x: string): string[] => {
  const both = /^der\s*\/\s*die /.test(x), inn = /\/-in$/.test(x);
  if (!both && !inn) return x.split(/\s*\/\s*/);
  const m = x.replace(/^der\s*\/\s*die /, '').replace(/\/-in$/, ''), f = inn ? `${m.replace(/e$/, '')}in` : m;
  return [m, `der ${m}`, `die ${f}`, f];
};
export const germanAnswers = (de: string) => [...new Set(clean(de).replace(/,\s*-in\b/g, '/-in').split(/\s*[;,]\s*/).flatMap(germanForms).map((x) => x.trim()).filter((x) => x && !/^(der|die|das|-.*)$/.test(x)).concat(clean(de)))];
const rnd = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const upTo = (l: Level) => LEVELS.slice(0, LEVELS.indexOf(l) + 1);

/** „ramo de flores, el“ → „el ramo de flores“ (natürlicher zu lesen) */
const show = (s: string) => { const c = clean(s); const m = /^(.*),\s*(el|la|los|las)$/.exec(c); return m ? `${m[2]} ${m[1]}` : c; };

type VKind = 'choice-de' | 'choice-es' | 'type-es' | 'type-de' | 'gender' | 'listen';

/** Eine Vokabelaufgabe; id = „vocab:<id>“, damit Fehler eindeutig wiedererkannt werden */
export function vocabExercise(v: VocabItem, pool: VocabItem[] = VOCAB, kind?: VKind): Exercise {
  const es = show(v.es), de = clean(v.de);
  const gender = /,\s*(el|la)$/.exec(clean(v.es));
  const kinds: VKind[] = ['choice-de', 'choice-es', 'type-es', 'type-de', 'listen', ...(gender ? ['gender' as VKind] : [])];
  const k = kind ?? rnd(kinds);
  const id = `vocab:${v.id}`;
  const others = (key: 'es' | 'de') => [...new Set(shuffle(pool.filter((x) => x.id !== v.id && x.level === v.level)).map((x) => show(x[key])))].filter((x) => x !== show(v[key])).slice(0, 3);
  if (k === 'choice-de') { const o = shuffle([de, ...others('de')]); if (o.length >= 3) return { id, type: 'choice', prompt: `„${es}“ bedeutet …`, options: o, answer: o.indexOf(de) }; }
  if (k === 'choice-es') { const o = shuffle([es, ...others('es')]); if (o.length >= 3) return { id, type: 'choice', prompt: `Wie sagst du „${de}“?`, options: o, answer: o.indexOf(es) }; }
  if (k === 'gender' && gender) { const word = clean(v.es).replace(/,\s*(el|la)$/, ''); return { id, type: 'choice', prompt: `___ ${word} (${de})`, options: ['el', 'la'], answer: gender[1] === 'el' ? 0 : 1 }; }
  if (k === 'type-de') return { id, type: 'translate', direction: 'es-de', prompt: es, answers: germanAnswers(v.de) };
  if (k === 'listen') { const a = spanishAnswers(v.es); return { id, type: 'listen', mode: 'dictation', speak: a.find((x) => /^(el|la) /.test(x)) ?? a[0], answers: a }; }
  return { id, type: 'translate', direction: 'de-es', prompt: v.de, answers: spanishAnswers(v.es), explanation: v.example };
}

/** Eine Verbaufgabe; id = „verb:<inf>|<tense>|<person>“ */
export function verbExercise(v: Verb, t: TenseDef, person: number): Exercise {
  const answers = t.forms(v)[person];
  const who = t.single ? '' : t.mood === 'Imperativo' ? `(${IMP_PERSONS[person]}) ` : `${PERSONS[person].split('/')[0]} `;
  return { id: `verb:${v.inf}|${t.id}|${person}`, type: 'gap', text: `${who}___ (${v.inf} · ${t.label.replace(/ \(.*\)$/, '')})`, answers: [answers], explanation: `${v.inf} = ${v.de}` };
}

export function randomVerbExercise(level: Level, irregularOnly = false): Exercise {
  const ts = TENSES.filter((t) => upTo(level).includes(t.level));
  const vs = VERBS.filter((v) => (irregularOnly ? v.group === 'irregular' || v.group === 'stem' : true));
  for (let i = 0; i < 20; i++) {
    const t = rnd(ts), v = rnd(vs);
    const persons = t.forms(v).map((f, k) => (f.length ? k : -1)).filter((k) => k >= 0);
    if (persons.length) return verbExercise(v, t, rnd(persons));
  }
  return verbExercise(VERBS[0], TENSES[0], 0);
}

export type MixArea = 'mix' | 'grammar' | 'vocab' | 'verbs';
/** Handgeschriebene Übungen eines Niveaus (Grammatik + Lektionen), ohne Sprechaufgaben */
function crafted(level: Level, review: boolean): Exercise[] {
  const lv = review ? upTo(level) : [level];
  return [...GRAMMAR.filter((g) => lv.includes(g.level)).flatMap((g) => g.exercises), ...LESSONS.filter((l) => lv.includes(l.level)).flatMap((l) => l.exercises), ...lv.flatMap((l) => Object.values(POOL_BY_LEVEL[l]).flat())].filter((e) => e.type !== 'speak');
}

const RECENT = 'loentiendo:recent';
const recent = (): Set<string> => { try { return new Set(JSON.parse(localStorage.getItem(RECENT) ?? '[]')); } catch { return new Set(); } };
/** Zuletzt gesehene Aufgaben merken (300), damit sich Runden nicht wiederholen */
export function remember(ids: string[]) {
  try { const r = [...ids, ...recent()].slice(0, 300); localStorage.setItem(RECENT, JSON.stringify(r)); } catch { /* */ }
}
/** Zufällig mischen, Kürzlich-Gesehenes nach hinten */
export function freshFirst<T>(items: T[], id: (x: T) => string): T[] {
  const r = recent();
  const s = shuffle(items);
  return [...s.filter((x) => !r.has(id(x))), ...s.filter((x) => r.has(id(x)))];
}

/** Eine zufällige Trainingsrunde aus großen Pools */
export function mixSet(level: Level, area: MixArea, n = 12, review = true): Exercise[] {
  const words = VOCAB.filter((v) => (review ? upTo(level) : [level]).includes(v.level));
  const out: Exercise[] = [];
  const g = freshFirst(crafted(level, review), (e) => e.id);
  const w = freshFirst(words, (v) => `vocab:${v.id}`);
  let gi = 0, wi = 0;
  for (let i = 0; out.length < n && i < n * 4; i++) {
    const roll = area === 'grammar' ? 0 : area === 'vocab' ? 1 : area === 'verbs' ? 2 : rnd([0, 0, 1, 1, 2]);
    if (roll === 0 && gi < g.length) out.push(g[gi++]);
    else if (roll === 1 && wi < w.length) out.push(vocabExercise(w[wi++], words));
    else if (roll === 2) out.push(randomVerbExercise(level));
    else if (gi < g.length) out.push(g[gi++]);
  }
  const seen = new Set<string>();
  const uniq = out.filter((e) => (seen.has(e.id) ? false : (seen.add(e.id), true)));
  remember(uniq.map((e) => e.id));
  return uniq;
}

export type SatzKind = 'both' | 'transform' | 'error';
/** Satzwerkstatt: Umformen & Fehler finden; topic = Grammatik-ID oder '' für alle */
export function satzPool(level: Level, kind: SatzKind, topic = '', review = false): Exercise[] {
  return (review && !topic ? upTo(level) : [level]).flatMap((l) => (topic ? [POOL_BY_LEVEL[l][topic] ?? []] : Object.values(POOL_BY_LEVEL[l])).flat())
    .filter((e) => (kind === 'both' ? e.type === 'transform' || e.type === 'error' : e.type === kind));
}
export function satzSet(level: Level, kind: SatzKind, topic = '', review = false, n = 10): Exercise[] {
  const p = freshFirst(satzPool(level, kind, topic, review), (e) => e.id);
  // gemischt: beide Arten gleich oft
  const a = p.filter((e) => e.type === 'error'), b = p.filter((e) => e.type !== 'error'), h = Math.ceil(n / 2);
  const na = Math.min(a.length, Math.max(h, n - b.length));
  const out = kind === 'both' ? shuffle([...a.slice(0, na), ...b.slice(0, n - na)]) : p.slice(0, n);
  remember(out.map((e) => e.id));
  return out;
}

/** Wie viele verschiedene Aufgaben ein Niveau hergibt (für die Anzeige) */
export function poolSize(level: Level, review = true) {
  const lv = review ? upTo(level) : [level];
  const words = VOCAB.filter((v) => lv.includes(v.level)).length;
  const verbs = TENSES.filter((t) => lv.includes(t.level)).length * VERBS.length * 6;
  return { crafted: crafted(level, review).length, words: words * 5, verbs };
}
