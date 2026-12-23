import { LEVELS, type Level } from '../../types';

/** Eigene Probeprüfungen im Aufbau der DELE-Prüfungen. Inhalte in Kurzschrift (a1.ts … c2.ts), siehe docs/CONTENT.md. */
export interface Item { id: string; q: string; o?: string[]; answer: number; proof?: string; why?: string; topic?: string }
export interface Block { id: string; title?: string; lines: string[]; items: Item[] }
export type Mode = 'mc' | 'match' | 'gap';
export interface Tarea { id: string; mode: Mode; instr: string; audio: boolean; opts: string[]; blocks: Block[] }
export interface WriteTask { id: string; instr: string; min: number; max: number; lines: string[]; audio: string[]; points: string[] }
export interface SpeakTask { id: string; title: string; points: string[] }
export type PruebaKey = 'leer' | 'escuchar' | 'escribir' | 'hablar';
export interface Prueba { key: PruebaKey; name: string; min: number; prep?: number; group: number; max: number; tareas: Tarea[]; write: WriteTask[]; speak: SpeakTask[]; short?: { items: number; officialItems: number; officialMin: number } }
export interface Exam { level: Level; set: number; pruebas: Prueba[]; groups: { name: string; max: number; pass: number }[] }

/** Offizielle Zeiten und Aufgabenzahlen (Prüfungsleitfäden des Instituto Cervantes; A1/A2 Fassung 2020, C1/C2 2024) */
export const FORMAT: Record<Level, { leer: [number, number]; escuchar: [number, number]; escribir: number; hablar: [number, number] }> = {
  A1: { leer: [45, 25], escuchar: [25, 25], escribir: 25, hablar: [10, 10] },
  A2: { leer: [60, 25], escuchar: [40, 25], escribir: 45, hablar: [12, 12] },
  B1: { leer: [70, 30], escuchar: [40, 30], escribir: 60, hablar: [15, 15] },
  B2: { leer: [70, 36], escuchar: [40, 30], escribir: 80, hablar: [20, 20] },
  C1: { leer: [90, 40], escuchar: [50, 30], escribir: 80, hablar: [20, 20] },
  // C2: Lesen, Sprachgebrauch und Hören sind eine gemeinsame Prueba
  C2: { leer: [105, 52], escuchar: [0, 0], escribir: 150, hablar: [30, 20] },
};
/** Sprechtempo der Hörtexte je Niveau – in der Prüfung nicht einstellbar */
export const RATE: Record<Level, number> = { A1: 0.8, A2: 0.85, B1: 0.92, B2: 1, C1: 1.05, C2: 1.08 };

const hash = (s: string) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); h ^= h >>> 15; h = Math.imul(h, 2246822519); return (h ^ (h >>> 13)) >>> 0; };

/** Zeilenformate: `# prueba`, `## modus ; Anweisung`, `o Auswahltext`, `= Textblock`, `- Zeile`, `? Frage # richtig # falsch # falsch`, `? Frage @B`, `> Beleg`, `~ Erklärung`, `g Grammatikthema`, `a Hörzeile`, `* Stichpunkt` */
export function parseExam(level: Level, src: string, set = 1): Exam {
  const pre = set > 1 ? `${level}.${set}` : level; // Fassung 1 behält ihre IDs
  const f = FORMAT[level], c2 = level === 'C2', max = c2 ? 100 / 3 : 25;
  const mk = (key: PruebaKey, name: string, group: number): Prueba => ({ key, name, min: 0, group, max, tareas: [], write: [], speak: [] });
  const P: Record<PruebaKey, Prueba> = {
    leer: mk('leer', c2 ? 'Uso de la lengua, comprensión de lectura y auditiva' : level === 'C1' ? 'Comprensión de lectura y uso de la lengua' : 'Comprensión de lectura', 0),
    escuchar: mk('escuchar', level === 'C1' ? 'Comprensión auditiva y uso de la lengua' : 'Comprensión auditiva', 1),
    escribir: mk('escribir', c2 ? 'Destrezas integradas: expresión escrita' : 'Expresión e interacción escritas', c2 ? 1 : 0),
    hablar: mk('hablar', c2 ? 'Destrezas integradas: expresión oral' : 'Expresión e interacción orales', c2 ? 2 : 1),
  };
  let sec: PruebaKey = 'leer', T: Tarea | undefined, B: Block | undefined, I: Item | undefined, W: WriteTask | undefined, S: SpeakTask | undefined;
  for (const raw of src.split('\n')) {
    const l = raw.trim();
    if (!l) continue;
    const sp = l.indexOf(' '), k = l.slice(0, sp), v = l.slice(sp + 1).trim();
    const bad = () => { throw new Error(`Prüfung ${level}: Zeile nicht verstanden: ${l}`); };
    if (k === '#') { sec = v as PruebaKey; if (!P[sec]) bad(); T = B = I = W = S = undefined; }
    else if (k === '##') {
      const [a, b, c] = v.split(' ; ');
      if (sec === 'escribir') { const [x, y] = c.split('-').map(Number); P.escribir.write.push(W = { id: `${pre}-w${P.escribir.write.length + 1}`, instr: b, min: x, max: y, lines: [], audio: [], points: [] }); }
      else if (sec === 'hablar') P.hablar.speak.push(S = { id: `${pre}-s${P.hablar.speak.length + 1}`, title: v, points: [] });
      else {
        const to = P[c2 ? 'leer' : sec];
        to.tareas.push(T = { id: `${pre}-${sec[0]}${sec[1]}${to.tareas.length + 1}`, mode: a as Mode, instr: b, audio: sec === 'escuchar', opts: [], blocks: [] }); B = I = undefined;
      }
    }
    else if (k === 'o') T ? T.opts.push(v) : bad();
    else if (k === '=') T ? (T.blocks.push(B = { id: `${T.id}-${T.blocks.length + 1}`, title: v === '·' ? undefined : v, lines: [], items: [] }), I = undefined) : bad();
    else if (k === '-') W ? W.lines.push(v) : B ? B.lines.push(v) : bad();
    else if (k === 'a') W ? W.audio.push(v) : bad();
    else if (k === '*') (W ?? S) ? (W ?? S)!.points.push(v) : bad();
    else if (k === '?') {
      if (!T || !B) { bad(); continue; }
      const id = `${T.id}-${T.blocks.flatMap((x) => x.items).length + 1}`;
      const m = /^(.*) @([A-Z])$/.exec(v);
      if (m) B.items.push(I = { id, q: m[1], answer: m[2].charCodeAt(0) - 65 });
      else {
        const [q, ok, ...no] = v.split(' # ');
        // richtige Antwort steht in der Kurzschrift vorn; hier fest, aber unvorhersehbar einsortiert
        const pos = hash(id + q) % (no.length + 1), o = [...no]; o.splice(pos, 0, ok);
        B.items.push(I = { id, q, o, answer: pos });
      }
    }
    else if (k === '>') I ? (I.proof = v) : bad();
    else if (k === '~') I ? (I.why = v) : bad();
    else if (k === 'g') I ? (I.topic = v) : bad();
    else bad();
  }
  const count = (p: Prueba) => p.tareas.flatMap((t) => t.blocks.flatMap((b) => b.items)).length;
  for (const key of ['leer', 'escuchar'] as const) {
    const [m, n] = f[key], items = count(P[key]);
    if (!items) continue;
    P[key].min = Math.round((m * items) / n);
    if (items < n) P[key].short = { items, officialItems: n, officialMin: m };
  }
  P.escribir.min = f.escribir; P.hablar.prep = f.hablar[0]; P.hablar.min = f.hablar[1];
  return {
    level, set, pruebas: (['leer', 'escuchar', 'escribir', 'hablar'] as const).map((k) => P[k]).filter((p) => p.tareas.length + p.write.length + p.speak.length),
    groups: c2 ? [P.leer, P.escribir, P.hablar].map((p) => ({ name: p.name, max: p.max, pass: 20 }))
      : [{ name: 'Lesen + Schreiben', max: 50, pass: 30 }, { name: 'Hören + Sprechen', max: 50, pass: 30 }],
  };
}

/** Fassungen je Niveau; eine neue Fassung hier anhängen */
const FILES: Record<Level, (() => Promise<{ default: string }>)[]> = {
  A1: [() => import('./a1'), () => import('./a1-2')], A2: [() => import('./a2'), () => import('./a2-2')], B1: [() => import('./b1'), () => import('./b1-2')],
  B2: [() => import('./b2'), () => import('./b2-2')], C1: [() => import('./c1'), () => import('./c1-2')], C2: [() => import('./c2'), () => import('./c2-2')],
};
export const setsOf = (l: Level) => FILES[l].length;
export const loadExam = async (l: Level, set = 1): Promise<Exam> => parseExam(l, (await FILES[l][set - 1]()).default, set);
export const EXAM_LEVELS = LEVELS;
/** Fassung der Aufgaben: ändert sich, sobald Fragen dazukommen – alte Antworten passen dann nicht mehr */
export const versionOf = (e: Exam) => e.pruebas.reduce((s, p) => s + itemsOf(p).length, 0);
export const itemsOf = (p: Prueba) => p.tareas.flatMap((t) => t.blocks.flatMap((b) => b.items));
