import type { SrsCard } from '../types';

const DAY = 86_400_000;
export type Grade = 0 | 1 | 2 | 3; // nochmal, schwer, gut, leicht

export function newCard(now = Date.now()): SrsCard {
  return { ease: 2.5, interval: 0, reps: 0, lapses: 0, due: now };
}

/** SM-2 (leicht angepasst) */
export function review(card: SrsCard, grade: Grade, now = Date.now()): SrsCard {
  let { ease, interval, reps, lapses } = card;
  if (grade === 0) {
    lapses += 1;
    reps = 0;
    interval = 0;
    ease = Math.max(1.3, ease - 0.2);
    return { ease, interval, reps, lapses, due: now + 10 * 60_000, at: now };
  }
  if (reps === 0) interval = grade === 3 ? 4 : 1;
  else if (reps === 1) interval = grade === 1 ? 3 : grade === 3 ? 8 : 6;
  else {
    const mult = grade === 1 ? 1.2 : grade === 3 ? ease * 1.3 : ease;
    interval = Math.max(interval + 1, Math.round(interval * mult));
  }
  ease = Math.max(1.3, ease + (grade === 1 ? -0.15 : grade === 3 ? 0.15 : 0));
  reps += 1;
  return { ease, interval, reps, lapses, due: now + interval * DAY, at: now };
}

export function isDue(card: SrsCard | undefined, now = Date.now()): boolean {
  return !card || card.due <= now;
}

export function previewInterval(card: SrsCard, grade: Grade): string {
  const next = review(card, grade, 0);
  if (grade === 0) return '<10 Min';
  return next.interval === 1 ? '1 Tag' : `${next.interval} Tage`;
}
