/** Aufgabenpool: Jede Lektion/jedes Thema hat mehr Aufgaben, als pro Durchgang gespielt werden – es wird zufällig gezogen. */
import { poolOf } from '../content/pool';
import { VOCAB } from '../content/vocab';
import type { Exercise, Lesson } from '../types';
import { freshFirst, remember, vocabExercise } from './generate';
import { shuffle } from './normalize';

/** Alle Aufgaben eines Themas (Basis + Zusatzpool), ohne Doppelte */
export function fullPool(id: string, base: Exercise[]): Exercise[] {
  const seen = new Set<string>();
  return [...base, ...poolOf(id)].filter((e) => (seen.has(e.id) ? false : (seen.add(e.id), true)));
}

/** Zusätzliche Vokabelaufgaben passend zum Lektionsthema (jedes Mal neu gewürfelt) */
export function lessonVocab(l: Lesson, n = 6): Exercise[] {
  if (!l.vocabTopic) return [];
  const ws = VOCAB.filter((v) => v.topic === l.vocabTopic && v.level === l.level);
  return shuffle(ws).slice(0, n).map((v) => vocabExercise(v, VOCAB)).filter((e) => e.type !== 'listen');
}

/** n Aufgaben ziehen: Neues vor Kürzlich-Gesehenem, nie dreimal derselbe Aufgabentyp hintereinander */
export function drawSet(pool: Exercise[], n: number, extra: Exercise[] = []): Exercise[] {
  const all = freshFirst([...pool, ...extra], (e) => e.id);
  const pick = all.slice(0, n);
  // Typen auflockern: auf drei gleiche folgt ein anderer
  for (let i = 2; i < pick.length; i++) {
    if (pick[i].type === pick[i - 1].type && pick[i].type === pick[i - 2].type) {
      const j = pick.findIndex((e, k) => k > i && e.type !== pick[i].type);
      if (j > 0) [pick[i], pick[j]] = [pick[j], pick[i]];
    }
  }
  remember(pick.map((e) => e.id));
  return pick;
}
export const SET_SIZE = 10;
export { shuffle };
