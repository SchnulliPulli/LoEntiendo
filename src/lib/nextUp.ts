import { LESSONS } from '../content/lessons';
import type { ProgressState } from '../types';
import { levelOf } from '../store';
import { isDue } from './srs';

export interface NextUp { to: string; icon: string; title: string; sub: string }

/** Die „nächste beste Aktion“ – damit es nie ein Leerlauf-Moment gibt. */
export function nextUp(p: ProgressState): NextUp {
  const due = Object.values(p.cards).filter(isDue).length;
  const level = levelOf(p);
  const lesson = LESSONS.find((l) => l.level === level && !p.lessons[l.id]) ?? LESSONS.find((l) => !p.lessons[l.id]);
  if (due >= 5) return { to: '/vokabeltrainer', icon: '🃏', title: `${due} Karten wiederholen`, sub: 'Jetzt, bevor du sie vergisst' };
  if (lesson) return { to: `/lektion/${lesson.id}`, icon: '🗺️', title: lesson.title, sub: `Nächste Lektion · ${lesson.level}` };
  if (due > 0) return { to: '/vokabeltrainer', icon: '🃏', title: `${due} Karten wiederholen`, sub: 'Kurze Runde' };
  return { to: '/verbentrainer', icon: '🔁', title: 'Verben-Blitz', sub: 'Konjugation trainieren' };
}
