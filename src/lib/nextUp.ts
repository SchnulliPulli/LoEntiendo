import { COURSE } from '../content/course';
import { grammarById } from '../content/grammar';
import { LESSONS } from '../content/lessons';
import type { ProgressState } from '../types';
import { levelOf } from '../store';
import { isDue } from './srs';
import { strengths, topicTitle } from './mastery';
import { tr } from './i18n';

export interface NextUp { to: string; icon: string; title: string; sub: string }

/** Die „nächste beste Aktion“ – damit es nie ein Leerlauf-Moment gibt. */
export function nextUp(p: ProgressState): NextUp {
  const due = Object.values(p.cards).filter(isDue).length;
  const level = levelOf(p);
  const lesson = LESSONS.find((l) => l.level === level && !p.lessons[l.id]) ?? LESSONS.find((l) => !p.lessons[l.id]);
  const units = COURSE[level] ?? [];
  const start = Math.max(0, units.findIndex((u) => u.n === p.settings.courseUnit));
  const gid = [...units.slice(start), ...units.slice(0, start)].flatMap((u) => u.grammarIds).find((g) => grammarById(g) && !p.grammar[g]);
  // Kompetenzmodell: ein verblassendes Thema zuerst auffrischen
  const fade = strengths(p).find((x) => x.fading && (x.key.startsWith('lesson:') ? !!p.lessons[x.key.slice(7)] : !!p.grammar[x.key.slice(8)]));
  if (fade && due < 5) return { to: `/wiederholen?focus=${fade.key}`, icon: '🧠', title: tr('Auffrischen: {t}', { t: topicTitle(fade.key) }), sub: tr('Gedächtnis bei {n} % – jetzt festigen', { n: Math.round(fade.r * 100) }) };
  // Gelerntes warm halten: nach ein paar abgeschlossenen Themen alle ~3 Tage eine Wiederholung vorschlagen
  const finished = Object.keys(p.lessons).length + Object.keys(p.grammar).length;
  const since = Date.now() - (p.settings.lastReviewAt ?? 0);
  if (finished >= 2 && since > 3 * 86400000 && due < 5) {
    const days = p.settings.lastReviewAt ? Math.floor(since / 86400000) : 0;
    return { to: '/wiederholen', icon: '♻️', title: tr('Gelerntes wiederholen'), sub: days ? tr('Letzte Wiederholung vor {n} Tagen', { n: days }) : tr('Halte {n} Themen warm', { n: finished }) };
  }
  if (due < 5 && gid) return { to: `/grammatik/${gid}`, icon: '📖', title: grammarById(gid)!.title, sub: tr('Grammatik zu deinem Kurs') };
  if (due >= 5) return { to: '/vokabeltrainer', icon: '🃏', title: tr('{n} Karten wiederholen', { n: due }), sub: tr('Jetzt, bevor du sie vergisst') };
  if (lesson) return { to: `/lektion/${lesson.id}`, icon: '🗺️', title: lesson.title, sub: `${tr('Nächste Lektion')} · ${lesson.level}` };
  if (due > 0) return { to: '/vokabeltrainer', icon: '🃏', title: tr('{n} Karten wiederholen', { n: due }), sub: tr('Kurze Runde') };
  return { to: '/verbentrainer', icon: '🔁', title: tr('Verben-Blitz'), sub: tr('Konjugation trainieren') };
}
