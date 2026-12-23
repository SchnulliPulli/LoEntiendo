/* Prüft Inhalte auf Konsistenz: eindeutige IDs, gültige Referenzen, sinnvolle Übungen. */
import { loadExam, RATE, setsOf } from '../src/content/exams/parse';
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
// Lese- und Hörtexte: Textstelle steht wörtlich im Text, Glossar kommt vor, Optionen eindeutig und nicht an der Länge zu erkennen
for (const r of READINGS) {
  const all = r.paragraphs.join(' ');
  if (r.voices && r.voices.length !== r.paragraphs.length) err(`${r.id}: Stimmen passen nicht zu den Absätzen`);
  for (const q of r.questions) if (q.type === 'choice') {
    if (new Set(q.options).size !== q.options.length || !q.options[q.answer]) err(`${q.id}: Optionen`);
    const m = /^📖 „(.*)“$/.exec(q.explanation ?? '');
    if (m && !all.includes(m[1])) err(`${q.id}: Textstelle fehlt im Text: ${m[1]}`);
  }
  if (/^(r|h)-/.test(r.id) && r.questions.some((q) => q.explanation)) for (const g of Object.keys(r.glossary ?? {})) if (!all.toLowerCase().includes(g.toLowerCase())) err(`${r.id}: Glossarwort steht nicht wörtlich im Text: ${g}`);
}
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

// ---------- Probeprüfungen ----------
let examItems = 0;
const pos = [0, 0, 0];
for (const lvl of LEVELS) for (let set = 1; set <= setsOf(lvl); set++) {
  let e;
  try { e = await loadExam(lvl, set); } catch (x) { err(String(x)); continue; }
  const bare = (l: string) => l.replace(/^[MHN]: /, '');
  const words = (l: string) => bare(l).split(/\s+/).length;
  if (e.pruebas.length !== (lvl === 'C2' ? 3 : 4)) err(`Prüfung ${lvl}/${set}: falsche Zahl von Teilen`);
  const own = e.pruebas.flatMap((p) => p.tareas.flatMap((t) => t.blocks.flatMap((b) => b.items))).filter((i) => i.o);
  const long = own.filter((i) => i.o!.every((x, k) => k === i.answer || x.length < i.o![i.answer].length)).length;
  if (long > own.length * 0.45) err(`Prüfung ${lvl}/${set}: richtige Antwort ist zu oft die längste (${long}/${own.length})`);
  e.pruebas.forEach((p) => { if (p.short) err(`Prüfung ${lvl}/${set} ${p.key}: nur ${p.short.items} von ${p.short.officialItems} Fragen`); });
  for (const p of e.pruebas) {
    let heard = 0;
    for (const t of p.tareas) {
      const items = t.blocks.flatMap((b) => b.items);
      if (!items.length) err(`Prüfung ${t.id}: keine Fragen`);
      const text = t.blocks.map((b) => b.lines.map(bare).join(' ')).join(' ');
      const persons = t.opts.every((o) => o.split(' ').length < 6 && !o.endsWith('.'));
      if (t.audio) t.blocks.forEach((b) => { heard += (b.lines.reduce((s, l) => s + words(l), 0) / (150 * RATE[lvl])) * 2; if (!b.lines.length || b.lines.some((l) => !/^[MHN]: /.test(l))) err(`Prüfung ${b.id}: Hörtext ohne Sprecher`); });
      if (t.opts.length && !persons && new Set(items.map((i) => i.answer)).size !== items.length) err(`Prüfung ${t.id}: Lösung doppelt vergeben`);
      for (const b of t.blocks) for (const i of b.items) {
        examItems++;
        const o = i.o ?? t.opts;
        if (i.answer < 0 || i.answer >= o.length) err(`Prüfung ${i.id}: Lösung ungültig`);
        if (new Set(o).size !== o.length || o.some((x) => !x)) err(`Prüfung ${i.id}: Auswahl doppelt oder leer`);
        if (i.o) { if (o.length !== 3) err(`Prüfung ${i.id}: braucht 3 Antworten`); pos[i.answer]++; }
        if (i.topic && !GRAMMAR.some((g) => g.id === i.topic)) err(`Prüfung ${i.id}: Grammatikthema ${i.topic} gibt es nicht`);
        if (!i.proof && !i.why) err(`Prüfung ${i.id}: Beleg oder Erklärung fehlt`);
        const src = b.lines.length ? b.lines.map(bare).join(' ') : t.opts[i.answer];
        if (i.proof && !src?.includes(i.proof)) err(`Prüfung ${i.id}: Beleg steht nicht im Text: ${i.proof}`);
        if (t.mode === 'gap' && !text.includes(i.q)) err(`Prüfung ${i.id}: Lücke ${i.q} fehlt im Text`);
      }
      const gaps = text.match(/\[\d+\]/g) ?? [];
      if (gaps.length !== (t.mode === 'gap' ? items.length : 0)) err(`Prüfung ${t.id}: Zahl der Lücken passt nicht`);
    }
    if (heard > p.min * (lvl === 'C2' ? 0.4 : 0.8)) err(`Prüfung ${lvl}/${set} ${p.key}: ${heard.toFixed(1)} min Ton passen nicht in ${p.min} min`);
    p.write.forEach((w) => { if (!(w.min < w.max) || !w.points.length) err(`Prüfung ${w.id}: Schreibaufgabe unvollständig`); });
  }
}
if (Math.max(...pos) > pos.reduce((a, b) => a + b, 0) * 0.45) err(`Prüfungen: Lösungen häufen sich auf einer Stelle (${pos})`);

if (errors.length) { console.error(errors.map((e) => '✗ ' + e).join('\n')); process.exit(1); }
console.log(`✓ Inhalte OK – ${LESSONS.length} Lektionen, ${GRAMMAR.length}/${CURRICULUM.length} Grammatikthemen, ${VOCAB.length} Vokabeln (${VOCAB.filter((v) => v.example).length} mit Beispielsatz), ${READINGS.filter((r) => !r.voices).length} Lesetexte, ${READINGS.filter((r) => r.voices).length} Hörtexte, ${WRITING_TASKS.length} Schreibaufgaben, ${allEx.length} Übungen, ${examItems} Prüfungsfragen.`);
