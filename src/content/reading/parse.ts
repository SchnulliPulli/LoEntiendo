/**
 * Kurzschrift für Lese- und Hörtexte (texte/*.ts):
 *   # id ; Titel          neuer Text (h- = Hörtext, nur unter „Hören“)
 *   - Absatz             Hörtext: „- M: …“ / „- H: …“ (Frauen- / Männerstimme)
 *   w wort=Deutsch | …    Glossar
 *   ? Frage # richtig # falsch # falsch
 *   > Textstelle          wörtlich aus dem Text, erscheint nach der Antwort (oder: ~ freie Erklärung)
 */
import type { ChoiceEx, Level, ReadingText } from '../../types';

const hash = (s: string) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); h ^= h >>> 15; h = Math.imul(h, 2246822519); return (h ^ (h >>> 13)) >>> 0; };

export function parseTexts(level: Level, src: string): ReadingText[] {
  const out: ReadingText[] = [];
  for (const raw of src.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    const mark = line[0], rest = line.slice(1).trim(), t = out[out.length - 1];
    if (mark === '#') {
      const [id, title] = rest.split(' ; ');
      out.push({ id, level, title, paragraphs: [], questions: [], ...(id.startsWith('h-') ? { voices: [] } : {}) });
    } else if (mark === '-') {
      const m = /^([MH]): (.*)$/.exec(rest);
      if (!!m !== !!t.voices) throw new Error(`${t.id}: Sprecher fehlt oder ist zu viel: ${rest}`);
      t.paragraphs.push(m ? m[2] : rest);
      if (m) t.voices!.push(m[1] as 'M' | 'H');
    } else if (mark === 'w') t.glossary = Object.fromEntries(rest.split(' | ').map((x) => x.split('=') as [string, string]));
    else if (mark === '?') {
      const [prompt, right, ...wrong] = rest.split(' # ').map((x) => x.trim());
      const id = `rq-${t.id}-${t.questions.length + 1}`, answer = hash(id) % (wrong.length + 1), options = [...wrong];
      options.splice(answer, 0, right);
      t.questions.push({ id, type: 'choice', prompt, options, answer });
    } else if (mark === '>' || mark === '~') (t.questions[t.questions.length - 1] as ChoiceEx).explanation = mark === '>' ? `📖 „${rest}“` : rest;
    else throw new Error(`Unbekannte Zeile: ${line}`);
  }
  return out;
}
