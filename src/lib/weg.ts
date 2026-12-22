/** „Mein Weg“: ein täglicher Lernplan, der aus dem Kompetenzmodell, den Fälligkeiten und dem Kursfortschritt entsteht */
import { dueIds } from './twins';
import { COURSE } from '../content/course';
import { grammarById } from '../content/grammar';
import { LESSONS } from '../content/lessons';
import { LEVELS, type Level, type ProgressState, type Skill, type SrsCard } from '../types';
import { levelOf } from '../store';
import { strengths, topicTitle } from './mastery';
import { todayKey } from './xp';
import { tr } from './i18n';

export interface Step { id: string; kind: 'warmup' | 'fix' | 'refresh' | 'leech' | 'vocab' | 'errors' | 'new' | 'skill'; to: string; icon: string; title: string; why: string; min: number }

const SKILL_TO: Partial<Record<Skill, { to: string; icon: string; name: string }>> = {
  listening: { to: '/hoeren', icon: '🎧', name: 'Hören' }, reading: { to: '/lesen', icon: '📰', name: 'Lesen' },
  speaking: { to: '/sprechen', icon: '🎤', name: 'Sprechen' }, writing: { to: '/schreiben', icon: '✍️', name: 'Schreiben' },
};

const done = (p: ProgressState, key: string) => (key.startsWith('lesson:') ? !!p.lessons[key.slice(7)] : !!p.grammar[key.slice(8)]);

/** Thema mit anhaltend schwacher Sicherheit trotz mehrerer Versuche */
export const isWeak = (p: ProgressState, x: { key: string; m: { n: number; m: number } }) => x.m.n >= 5 && x.m.m < 0.5 && done(p, x.key);
/** Problemwort: immer wieder falsch und noch nicht gefestigt */
export const isLeech = (c: SrsCard) => c.lapses >= 3 && c.interval < 21;
/** noch offene Grammatikthemen des Niveaus, ab der aktuellen Kurseinheit */
export function openGrammar(p: ProgressState): string[] {
  const units = COURSE[levelOf(p)] ?? [];
  const start = Math.max(0, units.findIndex((u) => u.n === p.settings.courseUnit));
  return [...units.slice(start), ...units.slice(0, start)].flatMap((u) => u.grammarIds).filter((g) => grammarById(g) && !p.grammar[g]);
}

export interface FixStation { key: string; level: Level; unit: number; title: string; pct: number; to: string }
export const fixHref = (key: string) => `/foerdern?key=${encodeURIComponent(key)}`;
const unitOf = (key: string): { level: Level; unit: number } | null => {
  const [kind, id] = key.split(':');
  if (kind === 'lesson') { const l = LESSONS.find((x) => x.id === id); return l ? { level: l.level, unit: l.unit } : null; }
  for (const level of LEVELS) for (const u of COURSE[level] ?? []) if (u.grammarIds.includes(id)) return { level, unit: u.n };
  return null;
};
/** Förder-Stationen für den Lernplan: Themen mit anhaltend schwacher Sicherheit, höchstens eine je Einheit */
export function fixStations(p: ProgressState, now = Date.now()): FixStation[] {
  const out: FixStation[] = [];
  for (const x of strengths(p, now)) {
    if (!isWeak(p, x)) continue;
    const pos = unitOf(x.key); if (!pos || out.some((o) => o.level === pos.level && o.unit === pos.unit)) continue;
    out.push({ key: x.key, ...pos, title: topicTitle(x.key), pct: x.m.m, to: fixHref(x.key) });
    if (out.length >= 4) break;
  }
  return out;
}

export function dailyPlan(p: ProgressState, now = Date.now()): Step[] {
  const out: Step[] = [];
  const st = strengths(p, now);
  // 0) Tages-Aufwärmen: erst abrufen, was schon da ist (Retrieval Practice)
  if (p.settings.warmupDay !== todayKey() && (Object.keys(p.lessons).length + Object.keys(p.grammar).length) >= 1) out.push({ id: 'warmup', kind: 'warmup', to: '/aufwaermen', icon: '☀️', title: tr('Aufwärmen'), why: tr('6 Fragen quer durch alles Gelernte, mit Fokus auf Schwaches – aktiviert das Gedächtnis für den Tag.'), min: 2 });
  // 1) Fördern: Themen, in denen es trotz mehrerer Versuche hakt
  const weak = st.find((x) => isWeak(p, x));
  if (weak) out.push({ id: `fix:${weak.key}`, kind: 'fix', to: fixHref(weak.key), icon: '🎯', title: tr('Fördern: {t}', { t: topicTitle(weak.key) }), why: tr('Hier liegst du erst bei {n} % – lies die Regel noch einmal und übe gezielt.', { n: Math.round(weak.m.m * 100) }), min: 8 });
  // 2) Auffrischen: verblassende Themen
  const fading = st.filter((x) => x.fading && done(p, x.key) && x.key !== weak?.key).slice(0, 3);
  if (fading.length) out.push({ id: 'refresh', kind: 'refresh', to: `/wiederholen?focus=${fading.map((x) => x.key).join(',')}`, icon: '🧠', title: fading.length === 1 ? tr('Auffrischen: {t}', { t: topicTitle(fading[0].key) }) : tr('{n} Themen auffrischen', { n: fading.length }), why: tr('Das Gedächtnis liegt bei {n} % – jetzt festigen, bevor es verblasst.', { n: Math.round(fading[0].r * 100) }), min: 6 });
  // 3) Fällige Karten
  const due = dueIds(p).length;
  if (due > 0) out.push({ id: 'vocab', kind: 'vocab', to: '/vokabeltrainer', icon: '🃏', title: tr('{n} Karten wiederholen', { n: due }), why: tr('Genau jetzt, kurz vor dem Vergessen, bleibt am meisten hängen.'), min: Math.max(2, Math.min(10, Math.ceil(due / 6))) });
  // 3b) Problemwörter: Karten, die immer wieder falsch waren
  const leech = Object.values(p.cards).filter(isLeech).length;
  if (leech >= 3) out.push({ id: 'leech', kind: 'leech', to: '/vokabeltrainer?scope=weak', icon: '🧲', title: tr('Problemwörter'), why: tr('{n} Wörter wollen nicht hängen bleiben – kurz mit Beispiel und Abstand üben.', { n: leech }), min: 4 });
  // 4) Offene Fehler
  const open = Object.values(p.mistakes).filter((m) => !m.healed).length;
  if (open >= 3) out.push({ id: 'errors', kind: 'errors', to: '/fehler', icon: '🩹', title: tr('Fehlertraining'), why: tr('{n} offene Fehler – zweimal richtig, dann sind sie geheilt.', { n: open }), min: 5 });
  // 5) Neues: nächstes Thema im Kurs (mit Vortest)
  const level = levelOf(p);
  const gid = openGrammar(p)[0];
  const lesson = LESSONS.find((l) => l.level === level && !p.lessons[l.id]);
  if (gid) out.push({ id: `new:${gid}`, kind: 'new', to: `/grammatik/${gid}`, icon: '📖', title: grammarById(gid)!.title, why: p.settings.pretest === false ? tr('Das nächste Thema in deinem Kurs.') : tr('Neu in deinem Kurs – starte mit dem Vortest: Kannst du es schon, überspringst du es.'), min: 10 });
  else if (lesson) out.push({ id: `new:${lesson.id}`, kind: 'new', to: `/lektion/${lesson.id}`, icon: '🗺️', title: lesson.title, why: tr('Die nächste Lektion in deinem Kurs.'), min: 10 });
  // 6) Fertigkeit, die am wenigsten geübt wurde
  const sk = (Object.keys(SKILL_TO) as Skill[]).sort((a, b) => p.skillXp[a] - p.skillXp[b])[0];
  if (sk && out.length < 5) out.push({ id: `skill:${sk}`, kind: 'skill', to: SKILL_TO[sk]!.to, icon: SKILL_TO[sk]!.icon, title: tr(SKILL_TO[sk]!.name), why: tr('Diese Fertigkeit kam bei dir bisher am seltensten dran – für ein rundes Niveau.'), min: 8 });
  return out.slice(0, 6);
}
