/** „Zwillinge“: dasselbe Wort steht in mehreren Stufen mit eigener ID (z. B. cena in A1 und A2). Für den Lernenden ist es eine Karte. */
import { VOCAB } from '../content/vocab';
import type { ProgressState, SrsCard, VocabItem } from '../types';
import { isDue } from './srs';

const norm = (t: string) => t.toLowerCase().normalize('NFC').replace(/[¡!¿?.]/g, '').replace(/\s+/g, ' ').trim();
/** gleiche spanische Form – darf in einer Runde nur einmal vorkommen */
export const esKey = (v: VocabItem) => norm(v.es);
/** gleiches Wort mit gleicher Übersetzung – teilt sich den Lernstand */
export const wordKey = (v: VocabItem) => `${norm(v.es)}|${norm(v.de)}`;

export function uniqBy<T>(xs: T[], key: (x: T) => string): T[] {
  const seen = new Set<string>();
  return xs.filter((x) => { const k = key(x); return seen.has(k) ? false : (seen.add(k), true); });
}

/** jedes Wort einmal, bevorzugt die Fassung mit Lernstand */
export function uniqWords(items: VocabItem[], cards: Record<string, SrsCard>): VocabItem[] {
  const m = new Map<string, VocabItem>();
  for (const v of items) { const k = wordKey(v), o = m.get(k); if (!o || (!cards[o.id] && cards[v.id])) m.set(k, v); }
  return [...m.values()];
}

let groups: Map<string, string[]> | null = null;
let keyOf: Map<string, string> | null = null;
function index() {
  if (!groups || !keyOf) {
    groups = new Map(); keyOf = new Map();
    for (const v of VOCAB) { const k = wordKey(v); keyOf.set(v.id, k); groups.set(k, [...(groups.get(k) ?? []), v.id]); }
  }
  return { groups, keyOf };
}
/** IDs der anderen Fassungen desselben Worts */
export function twinsOf(id: string): string[] {
  const { groups, keyOf } = index();
  return (groups.get(keyOf.get(id) ?? '') ?? []).filter((x) => x !== id);
}
/** fällige Karten-IDs, jedes Wort nur einmal gezählt */
export function dueIds(p: ProgressState, now = Date.now()): string[] {
  const { keyOf } = index();
  return uniqBy(Object.keys(p.cards).filter((id) => isDue(p.cards[id], now)), (id) => keyOf.get(id) ?? id);
}

/** Auswahl einer Runde „Fällige + neue“: Fälliges, dann Neues; schon Gekonntes nur, wenn sonst gar nichts da ist */
export function smartPool(due: VocabItem[], fresh: VocabItem[], known: VocabItem[], size: number): VocabItem[] {
  const main = uniqBy([...due, ...fresh], esKey).slice(0, size);
  return main.length ? main : uniqBy(known, esKey).slice(0, size);
}
