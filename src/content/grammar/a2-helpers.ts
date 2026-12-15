import type { ChoiceEx, GapEx, MatchEx, OrderEx, TranslateEx } from '../../types';

/** Kurzschreibweisen für Übungen. */
export const ch = (id: string, prompt: string, options: string[], answer: number, explanation?: string): ChoiceEx => ({ id, type: 'choice', prompt, options, answer, explanation });
export const gap = (id: string, text: string, answers: string[][], hint?: string, explanation?: string): GapEx => ({ id, type: 'gap', text, answers, hint, explanation });
export const tr = (id: string, prompt: string, answers: string[], direction: 'de-es' | 'es-de' = 'de-es'): TranslateEx => ({ id, type: 'translate', direction, prompt, answers });
export const ord = (id: string, prompt: string, words: string[]): OrderEx => ({ id, type: 'order', prompt, words });
export const mt = (id: string, prompt: string, pairs: [string, string][]): MatchEx => ({ id, type: 'match', prompt, pairs });
