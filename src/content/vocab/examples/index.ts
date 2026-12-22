/**
 * Beispielsätze zum Kurswortschatz. Dieses Modul nur auf Seiten importieren, die Sätze brauchen (Nebenwirkung):
 * es ergänzt die VOCAB-Einträge um example/exampleDe/cloze und hält so den Startaufruf der App klein.
 * Neue Stapel: Datei anlegen, unten in SETS mit id-Präfix eintragen. Doppelte Wörter anderer Stufen erben den Satz.
 */
import { VOCAB } from '..';
import { twinsOf } from '../../../lib/twins';
import a1_1 from './a1-1';
import a1_2 from './a1-2';
import a2_1 from './a2-1';
import a1_basis from './a1-basis';
import b1_basis from './b1-basis';
import b1_plus from './b1-plus';
import b2_basis from './b2-basis';
import b2_plus from './b2-plus';
import c1_basis from './c1-basis';
import c1_plus from './c1-plus';
import c2_basis from './c2-basis';
import c2_plus from './c2-plus';

const SETS: [prefix: string, raw: string][] = [['a1-kurs-', a1_1], ['a1-kurs-', a1_2], ['a2-kurs-', a2_1], ['', a1_basis], ['b1z-', b1_plus], ['', b1_basis], ['b2z-', b2_plus], ['', b2_basis], ['c1z-', c1_plus], ['', c1_basis], ['c2z-', c2_plus], ['', c2_basis]];

export const EXAMPLES: { id: string; es: string; de: string }[] = [];
/** Zeilen, die zu keiner Vokabel passen oder falsch aufgebaut sind (Prüfung in validate-content) */
export const BROKEN: string[] = [];

const byId = new Map(VOCAB.map((v) => [v.id, v]));
const byNum = new Map(VOCAB.map((v) => [v.id.split('-').slice(0, 3).join('-'), v]));
for (const [prefix, raw] of SETS) for (const line of raw.trim().split('\n')) {
  const [num, es, de, extra] = line.split('|');
  const v = byNum.get(prefix + num);
  const marks = es?.match(/\*[^*]+\*/g) ?? [];
  if (!v || !de || extra !== undefined || !marks.length || EXAMPLES.some((e) => e.id === v.id)) { BROKEN.push(line); continue; }
  EXAMPLES.push({ id: v.id, es, de });
  for (const x of [v, ...twinsOf(v.id).map((id) => byId.get(id)!)]) {
    if (x.example) continue;
    x.example = es.replace(/\*/g, ''); x.exampleDe = de; x.marked = es;
  }
}
