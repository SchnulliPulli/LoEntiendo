import { describe, expect, it } from 'vitest';
import { VOCAB } from '../content/vocab';
import { migrate } from '../store';
import type { ProgressState } from '../types';
import { ROUND_MINS, dueTomorrow, planRound, roundCards, roundMinutes } from './runde';
import { newCard } from './srs';
import { esKey } from './twins';
import { openGrammar } from './weg';

const base = migrate({});
const at = (p: Partial<ProgressState>, s: Partial<ProgressState['settings']> = {}) => migrate({ ...p, settings: { ...base.settings, courseLevel: 'A2', courseUnit: 3, ...s } });
const cards = Object.fromEntries(VOCAB.filter((v) => v.level === 'A2').slice(0, 80).map((v) => [v.id, newCard(0)]));
const g = Object.fromEntries(openGrammar(at({})).slice(0, 5).map((id) => [id, { best: 0.7 }]));
const busy = (s: Partial<ProgressState['settings']> = {}) => at({ cards, grammar: g }, s);

describe('Tagesrunde', () => {
  it('bleibt im Zeitbudget und nutzt es', () => {
    for (const m of ROUND_MINS) { const t = roundMinutes(planRound(busy(), m)); expect(t).toBeLessThanOrEqual(m + 2); expect(t).toBeGreaterThanOrEqual(m * 0.7); }
  });
  it('auch ohne Lernstand gibt es neue Wörter und ein Thema', () => {
    for (const m of ROUND_MINS) { const k = planRound(at({}, { courseLevel: 'A1', courseUnit: null }), m).map((s) => s.kind); expect(k).toContain('cards'); expect(k).toContain('new'); expect(k).not.toContain('warmup'); }
  });
  it('kurze Runden wechseln zwischen Üben und Neuem', () => {
    expect(planRound(busy({ roundFocus: 'new' }), 10).some((s) => s.kind === 'new')).toBe(false);
    expect(planRound(busy({ roundFocus: 'practice' }), 10).some((s) => s.kind === 'new')).toBe(true);
  });
  it('Karten: Fälliges vor Neuem, begrenzt, ohne Doppelte', () => {
    const p = busy(), full = roundCards(p, 15, 5);
    expect(full).toHaveLength(15); expect(full.every((v) => p.cards[v.id])).toBe(true);
    const some = at({ cards: Object.fromEntries(Object.entries(cards).slice(0, 4)) }), mix = roundCards(some, 15, 5);
    expect(mix.filter((v) => !some.cards[v.id])).toHaveLength(5);
    expect(new Set(mix.map(esKey)).size).toBe(mix.length);
  });
  it('zählt morgen Fälliges mit', () => { expect(dueTomorrow(busy())).toBeGreaterThan(60); });
});
