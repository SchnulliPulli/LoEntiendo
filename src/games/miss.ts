import { actions } from '../store';
import { stripAccents } from '../lib/normalize';
import type { Exercise } from '../types';

/** Falsche Antworten aus Spielen landen automatisch im Fehlertraining (Üben → Fehlertraining) */
const log = (ex: Exercise, src: string) => actions.logMistake(ex, src);

export const missWord = (es: string, de: string, id?: string) =>
  log({ id: `vocab:${id ?? es}`, type: 'translate', direction: 'de-es', prompt: de, answers: [es.replace(/,\s*(el|la)$/, '')] } as Exercise, 'Vokabeln');
export const missGender = (art: string, es: string, de: string) =>
  log({ id: `gender:${es}`, type: 'choice', prompt: `___ ${es} (${de})`, options: ['el', 'la'], answer: art === 'el' ? 0 : 1 }, 'Vokabeln');
export const missForm = (inf: string, tense: string, who: string, ans: string) =>
  log({ id: `verb:${inf}|${tense}|${who}`, type: 'gap', text: `${who} ___ (${inf} · ${tense})`, answers: [[ans]] }, 'Verben');
export const missChoice = (id: string, prompt: string, options: string[], answer: number, why?: string, src = 'Grammatik') =>
  log({ id, type: 'choice', prompt, options, answer, explanation: why }, src);
export const missTilde = (word: string) =>
  log({ id: `tilde:${word}`, type: 'gap', text: `Akzent richtig setzen: ___ (${stripAccents(word)})`, answers: [[word]], explanation: 'Betonung und Tilde' }, 'Rechtschreibung');
