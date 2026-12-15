import { GRAMMAR } from '../content/grammar';
import { SHEETS } from '../content/reference';
import { VERBS } from '../content/verbs';
import type { GrammarSection, Level } from '../types';
import { stripAccents } from './normalize';

export interface Hit { kind: 'topic' | 'sheet' | 'verb'; id: string; title: string; level?: Level; sub: string; score: number }
const n = (s: string) => stripAccents(s.toLowerCase());
const text = (ss: GrammarSection[]) => ss.map((s) => `${s.heading} ${s.body} ${s.table ? [...s.table.head, ...s.table.rows.flat()].join(' ') : ''} ${(s.examples ?? []).map((e) => e.es).join(' ')}`).join(' ');

/** Volltextsuche über Grammatikthemen, Spickzettel und Verben */
export function lookup(q: string, max = 30): Hit[] {
  const terms = n(q).split(/\s+/).filter((t) => t.length > 1);
  if (!terms.length) return [];
  const rate = (title: string, body: string) => terms.reduce((s, t) => s + (n(title).includes(t) ? 5 : 0) + (n(body).includes(t) ? 1 : 0), 0);
  const all = (q: number) => q > 0;
  const hits: Hit[] = [
    ...SHEETS.map((s) => ({ kind: 'sheet' as const, id: s.id, title: s.heading, level: s.level, sub: `Spickzettel · ${s.area}`, score: rate(`${s.heading} ${s.keywords ?? ''}`, text([s])) + 1 })),
    ...GRAMMAR.map((g) => ({ kind: 'topic' as const, id: g.id, title: g.title, level: g.level, sub: g.summary, score: rate(g.title, `${g.summary} ${text(g.sections)}`) })),
    ...VERBS.map((v) => ({ kind: 'verb' as const, id: v.inf, title: v.inf, sub: `Konjugation · ${v.de}`, score: terms.some((t) => n(v.inf) === t || n(v.inf).startsWith(t) && t.length > 2) ? 8 : 0 })),
  ];
  return hits.filter((h) => all(h.score) && (terms.length === 1 || h.score >= terms.length)).sort((a, b) => b.score - a.score).slice(0, max);
}
