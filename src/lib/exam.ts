import { itemsOf, type Exam, type Item, type Prueba, type PruebaKey, type Tarea } from '../content/exams/parse';
import type { ExamPart, ExamResult, Level } from '../types';

/** Laufender Versuch. Eigener Speicherplatz: überlebt Neuladen und Wegwischen der App, gehört aber nicht zum Fortschritt. */
export interface Attempt {
  id: string; level: Level; at: number; keys: PruebaKey[]; i: number;
  phase: 'intro' | 'prep' | 'run' | 'rate' | 'done';
  deadline: number; begun: number;
  ans: Record<string, number>; plays: Record<string, number>; texts: Record<string, string>;
  rate: Partial<Record<PruebaKey, number[]>>; sec: Partial<Record<PruebaKey, number>>;
  set?: number; // welche Prüfung des Niveaus (fehlt = 1)
  v?: number; // Stand der Aufgaben (versionOf)
  mute?: boolean; // keine Sprachausgabe: Hörteil wird nicht gewertet
}
const KEY = 'loentiendo:exam';
export const loadAttempt = (): Attempt | null => { try { return JSON.parse(localStorage.getItem(KEY) ?? 'null'); } catch { return null; } };
export const storeAttempt = (a: Attempt | null) => { try { a ? localStorage.setItem(KEY, JSON.stringify(a)) : localStorage.removeItem(KEY); } catch { /* voll/privat */ } };

export const newAttempt = (level: Level, keys: PruebaKey[], now: number, v?: number, set = 1): Attempt =>
  ({ v, set, id: `${level}-${now}`, level, at: now, keys, i: 0, phase: 'intro', deadline: 0, begun: 0, ans: {}, plays: {}, texts: {}, rate: {}, sec: {} });

/** Passt der gespeicherte Versuch noch zu den Aufgaben? Schreiben und Sprechen hängen nicht an den Fragen. */
export const outdated = (a: Attempt, v: number) => a.v !== v && a.keys.some((k) => k === 'leer' || k === 'escuchar');

export const begin = (a: Attempt, p: Prueba, now: number): Attempt =>
  a.phase === 'intro' && p.prep ? { ...a, phase: 'prep', begun: now, deadline: now + p.prep * 60000 } : { ...a, phase: 'run', begun: now, deadline: now + p.min * 60000 };

/** Prueba abgeben – von Hand oder weil die Zeit um ist. Nach der Vorbereitung beginnt das Sprechen erst auf Knopfdruck. */
export function submit(a: Attempt, now: number): Attempt {
  if (a.phase !== 'run') return a;
  const key = a.keys[a.i];
  const sec = { ...a.sec, [key]: Math.round((Math.min(now, a.deadline) - a.begun) / 1000) };
  if (a.i + 1 < a.keys.length) return { ...a, sec, i: a.i + 1, phase: 'intro', deadline: 0 };
  return { ...a, sec, deadline: 0, phase: a.keys.some((k) => k === 'escribir' || k === 'hablar') ? 'rate' : 'done' };
}
export const remaining = (a: Attempt, now: number) => Math.max(0, Math.ceil((a.deadline - now) / 1000));

const ok = (a: Attempt, items: Item[]) => items.filter((i) => a.ans[i.id] === i.answer).length;
export const tareaItems = (t: Tarea) => t.blocks.flatMap((b) => b.items);
export const needsAudio = (p: Prueba) => p.tareas.some((t) => t.audio) || p.write.some((w) => w.audio.length > 0);

export function grade(a: Attempt, e: Exam): ExamPart[] {
  return a.keys.map((key) => {
    const p = e.pruebas.find((x) => x.key === key)!;
    const base = { key, max: p.max, group: p.group, sec: a.sec[key] ?? 0 };
    if (key === 'escribir' || key === 'hablar') {
      const empty = key === 'escribir' && p.write.every((w) => !(a.texts[w.id] ?? '').trim());
      const r = empty ? [0, 0, 0, 0] : a.rate[key];
      const got = r?.reduce((s, n) => s + n, 0) ?? 0;
      return { ...base, got, total: 12, pts: r && r.length === 4 && r.every((n) => n >= 0) ? (got / 12) * p.max : null, self: true };
    }
    const ts = p.tareas.filter((t) => !(a.mute && t.audio));
    const nv = ts.length < p.tareas.length;
    const items = ts.flatMap(tareaItems), got = ok(a, items);
    const weak = ts.filter((t) => ok(a, tareaItems(t)) / tareaItems(t).length < 0.6).map((t) => t.id);
    return { ...base, got, total: items.length, pts: nv ? null : (got / itemsOf(p).length) * p.max, ...(nv ? { nv } : {}), ...(weak.length ? { weak } : {}) };
  });
}

export interface Verdict { groups: { name: string; pts: number | null; max: number; pass: number; ok: boolean | null; self: boolean }[]; pass: boolean | null; total: number | null }
/** Bestanden nur, wenn jede Gruppe ihr Minimum erreicht; ohne vollständige Wertung kein Urteil. */
export function verdict(r: Pick<ExamResult, 'parts'>, e: Pick<Exam, 'groups' | 'pruebas'>): Verdict {
  const groups = e.groups.map((g, gi) => {
    const want = e.pruebas.filter((p) => p.group === gi), have = r.parts.filter((p) => p.group === gi);
    const full = have.length === want.length && have.every((p) => p.pts !== null);
    const pts = full ? have.reduce((s, p) => s + p.pts!, 0) : null;
    return { ...g, pts, ok: pts === null ? null : pts >= g.pass - 1e-9, self: have.some((p) => p.self) };
  });
  const all = groups.every((g) => g.ok !== null);
  return { groups, pass: groups.some((g) => g.ok === false) ? false : all ? true : null, total: all ? groups.reduce((s, g) => s + g.pts!, 0) : null };
}

/** Vorschlag: die erste Fassung, die noch nicht komplett gemacht wurde, sonst die am längsten zurückliegende */
export function nextSet(done: ExamResult[] | undefined, level: Level, sets: number): number {
  const last = Array.from({ length: sets }, (_, i) => Math.max(0, ...(done ?? []).filter((r) => r.level === level && (r.set ?? 1) === i + 1 && r.parts.length >= 3).map((r) => r.at)));
  return last.indexOf(Math.min(...last)) + 1;
}

export interface Advice { topics: { id: string; n: number; where: string[] }[]; leer: number; escuchar: number }
/** Was nach der Prüfung zu üben ist: Fehler je fest zugeordnetem Grammatikthema, der Rest als Lese- bzw. Hörverstehen. Ganz unbearbeitete Teile sagen nichts aus. */
export function advice(a: Attempt, e: Exam): Advice {
  const by = new Map<string, { id: string; n: number; where: string[] }>(), rest = { leer: 0, escuchar: 0 };
  for (const p of e.pruebas) {
    if (!a.keys.includes(p.key) || !itemsOf(p).some((i) => a.ans[i.id] !== undefined)) continue;
    p.tareas.forEach((t, k) => {
      if (t.audio && a.mute) return;
      for (const i of tareaItems(t)) {
        if (a.ans[i.id] === i.answer) continue;
        if (!i.topic) { rest[t.audio ? 'escuchar' : 'leer']++; continue; }
        const x = by.get(i.topic) ?? { id: i.topic, n: 0, where: [] }, w = `${t.audio ? '🎧' : '📰'} Tarea ${k + 1}`;
        x.n++; if (!x.where.includes(w)) x.where.push(w);
        by.set(i.topic, x);
      }
    });
  }
  return { topics: [...by.values()].sort((x, y) => y.n - x.n), ...rest }; // bei Gleichstand in Prüfungsreihenfolge
}
