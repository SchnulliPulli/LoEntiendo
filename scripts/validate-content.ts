/* Prüft Inhalte auf Konsistenz: eindeutige IDs, gültige Referenzen, sinnvolle Übungen. */
import { COURSE } from '../src/content/course';
import { CURRICULUM } from '../src/content/curriculum';
import { GRAMMAR } from '../src/content/grammar';
import { LESSONS } from '../src/content/lessons';
import { POOL } from '../src/content/pool';
import { BROKEN as SATZ_BROKEN } from '../src/content/pool/satz';
import { checkError, checkTransform, closest } from '../src/lib/satz';
import { norm } from '../src/lib/normalize';
import { taskKey } from '../src/lib/i18n';
import { ES } from '../src/lib/i18n-es';
import { EX_TOPIC } from '../src/content/exTopics';
import { PLACEMENT } from '../src/content/placement';
import { READINGS } from '../src/content/reading';
import { VOCAB } from '../src/content/vocab';
import { BROKEN, EXAMPLES } from '../src/content/vocab/examples';
import { WRITING_TASKS } from '../src/content/writing';
import { LEVELS, type Exercise } from '../src/types';

const errors: string[] = [];
const err = (m: string) => errors.push(m);
const uniq = (label: string, ids: string[]) => {
  const seen = new Set<string>();
  ids.forEach((i) => (seen.has(i) ? err(`${label}: doppelte id "${i}"`) : seen.add(i)));
};

function checkEx(where: string, e: Exercise) {
  const at = `${where}/${e.id}`;
  if (e.type === 'choice' && (e.answer < 0 || e.answer >= e.options.length)) err(`${at}: answer außerhalb der Optionen`);
  if (e.type === 'gap' && (e.text.split('___').length - 1 !== e.answers.length)) err(`${at}: Anzahl ___ ≠ answers`);
  if (e.type === 'translate' && !e.answers.length) err(`${at}: keine Lösungen`);
  if (e.type === 'transform') {
    if (!(taskKey(e.prompt)[0] in ES)) err(`${at}: Aufgabe „${taskKey(e.prompt)[0]}“ fehlt in i18n-es.ts`);
    if (/[[\]()|^]/.test(e.start ?? '') || e.answers.some((a) => /[[\]^|]/.test(a))) err(`${at}: Kurzschrift nicht aufgelöst`);
    e.answers.forEach((a) => { if (e.start && !norm(a, false).startsWith(norm(e.start, false))) err(`${at}: Lösung beginnt nicht mit „${e.start}“`); if (checkTransform(e, a.replace(/[()]/g, ''), { accents: true, caps: true, punct: true }) !== 'correct') err(`${at}: Lösung wird nicht angenommen: ${a}`); });
    if (e.answers.some((a) => norm(a, false) === norm(e.source, false))) err(`${at}: Ausgangssatz ist schon die Lösung`);
    if (!/[.?!][»”]?$|\)$/.test(e.source) || !/[.?!»]$/.test(closest(e.answers, ''))) err(`${at}: Satzzeichen fehlt`);
  }
  if (e.type === 'error') {
    if (e.answers.some((a) => /[[\]^|*#]/.test(a + e.text))) err(`${at}: Kurzschrift nicht aufgelöst`);
    if (checkError(e, e.bad < 0 ? null : e.bad, e.fix === '-' ? '' : e.fix, true) !== 'correct') err(`${at}: Korrektur wird nicht angenommen`);
    if (e.bad >= 0 && checkError(e, e.bad, e.text.split(' ')[e.bad], false) !== 'wrong') err(`${at}: unveränderter Satz gilt als richtig`);
  }
  if (e.type === 'order' && e.words.length < 2) err(`${at}: order braucht ≥ 2 Wörter`);
  if (e.type === 'match' && e.pairs.length < 2) err(`${at}: match braucht ≥ 2 Paare`);
  if (e.type === 'listen' && e.mode === 'choice' && (e.answer === undefined || !e.options?.length)) err(`${at}: listen/choice unvollständig`);
}

const allEx: [string, Exercise][] = [
  ...LESSONS.flatMap((l) => l.exercises.map((e) => [l.id, e] as [string, Exercise])),
  ...GRAMMAR.flatMap((g) => g.exercises.map((e) => [g.id, e] as [string, Exercise])),
  ...Object.entries(POOL).flatMap(([id, es]) => es.map((e) => [id, e] as [string, Exercise])),
  ...READINGS.flatMap((r) => r.questions.map((e) => [r.id, e] as [string, Exercise])),
];
uniq('Übungen', allEx.map(([, e]) => e.id));
allEx.forEach(([w, e]) => checkEx(w, e));
// Themen-Zuordnung je Aufgabe: Aufgabe muss existieren und das Thema zur Lektion gehören
const exLesson = new Map<string, string>();
LESSONS.forEach((l) => { l.exercises.forEach((e) => exLesson.set(e.id, l.id)); (POOL[l.id] ?? []).forEach((e) => exLesson.set(e.id, l.id)); });
Object.entries(EX_TOPIC).forEach(([id, g]) => { const lid = exLesson.get(id); const l = LESSONS.find((x) => x.id === lid); if (!l) err(`exTopics: Aufgabe ${id} existiert nicht`); else if (!(l.grammarIds ?? []).includes(g)) err(`exTopics: ${id} → ${g} gehört nicht zu ${l.id}`); });
Object.keys(POOL).forEach((k) => { if (!LESSONS.some((l) => l.id === k) && !GRAMMAR.some((g) => g.id === k)) err(`Pool: Schlüssel ${k} ist weder Lektion noch Grammatikthema`); });
uniq('Lektionen', LESSONS.map((l) => l.id));
uniq('Grammatik', GRAMMAR.map((g) => g.id));
uniq('Curriculum', CURRICULUM.map((c) => c.id));
uniq('Vokabeln', VOCAB.map((v) => v.id));
LEVELS.forEach((lvl) => (COURSE[lvl] ?? []).forEach((u) => { const n = VOCAB.filter((v) => v.level === lvl && v.units?.includes(u.n)).length; if (n < (lvl === 'A1' || lvl === 'A2' ? 1 : 40)) err(`Kurs ${lvl} U${u.n}: nur ${n} Wörter`); }));
uniq('Lesetexte', READINGS.map((r) => r.id));
uniq('Schreibaufgaben', WRITING_TASKS.map((w) => w.id));
uniq('Einstufung', PLACEMENT.map((q) => q.id));

GRAMMAR.forEach((g) => { if (!CURRICULUM.some((c) => c.id === g.id)) err(`Grammatik ${g.id} fehlt in curriculum.ts`); });
LESSONS.forEach((l) => l.grammarIds?.forEach((g) => { if (!GRAMMAR.some((x) => x.id === g)) err(`Lektion ${l.id}: unbekanntes Grammatikthema ${g} (noch nicht geschrieben?)`); }));
Object.entries(COURSE).forEach(([lvl, units]) => units?.forEach((u) => {
  u.topics.forEach((t) => { if (!VOCAB.some((v) => v.level === lvl && v.topic === t && v.units?.includes(u.n) || v.level === lvl && v.topic === t)) err(`Kurs ${lvl} U${u.n}: Thema „${t}“ hat keine Vokabeln`); });
  u.grammarIds.forEach((g) => { if (!GRAMMAR.some((x) => x.id === g)) err(`Kurs ${lvl} U${u.n}: Grammatik ${g} fehlt`); });
}));
PLACEMENT.forEach((q) => { if (q.answer >= q.options.length) err(`Einstufung ${q.id}: answer ungültig`); });
[...LESSONS, ...GRAMMAR, ...READINGS, ...WRITING_TASKS, ...VOCAB].forEach((x) => { if (!LEVELS.includes(x.level)) err(`${x.id}: ungültiges Level`); });

SATZ_BROKEN.forEach((l) => err(`Satzwerkstatt: Zeile falsch aufgebaut: ${l}`));
BROKEN.forEach((l) => err(`Beispielsatz passt zu keiner Vokabel oder ist falsch aufgebaut: ${l}`));
EXAMPLES.forEach((e) => { if (!/[.?!”“»]$/.test(e.es.replace(/\*/g, '')) || !/[.?!“]$/.test(e.de) || /  /.test(e.es + e.de)) err(`Beispielsatz ${e.id}: Satzzeichen/Leerzeichen`); });

if (errors.length) { console.error(errors.map((e) => '✗ ' + e).join('\n')); process.exit(1); }
console.log(`✓ Inhalte OK – ${LESSONS.length} Lektionen, ${GRAMMAR.length}/${CURRICULUM.length} Grammatikthemen, ${VOCAB.length} Vokabeln (${VOCAB.filter((v) => v.example).length} mit Beispielsatz), ${READINGS.length} Lesetexte, ${WRITING_TASKS.length} Schreibaufgaben, ${allEx.length} Übungen.`);
