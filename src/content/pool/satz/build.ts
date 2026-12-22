/**
 * Kurzschrift für „Umformen“ und „Fehler finden“ (siehe docs/CONTENT.md):
 *   @ <grammatik-id>
 *   > Aufgabe # Ausgangssatz # Anfang ^ Lösung # Erklärung
 *   ! Satz mit *falschem* Wort # Korrektur # Erklärung
 *   = fehlerfreier Satz # Erklärung
 * [a/b] = Varianten, (…) = wahlfrei, „ | “ = ganz andere Lösung. Korrektur „-“ = Wort streichen, „=Satz“ = ganzer Satz.
 * ids: p-<grammatik-id>-1NN (Umformen) bzw. -2NN (Fehler) in Reihenfolge → nur hinten anhängen.
 */
import type { ErrorEx, Exercise, TransformEx } from '../../../types';
import { replaceWord, tokens } from '../../../lib/satz';

export const BROKEN: string[] = [];
const vary = (s: string): string[] => {
  const m = /\[([^\]]*)\]/.exec(s);
  if (!m) return [s.replace(/\s+/g, ' ').trim()];
  return m[1].split('/').flatMap((a) => vary(s.slice(0, m.index) + a + s.slice(m.index + m[0].length)));
};
const alts = (s: string) => [...new Set(s.split(' | ').flatMap(vary))];

export function build(src: string): Record<string, Exercise[]> {
  const out: Record<string, Exercise[]> = {};
  let gid = '', t = 0, e = 0;
  for (const line of src.split('\n').map((l) => l.trim()).filter(Boolean)) {
    const kind = line[0], c = line.slice(1).split(' # ').map((x) => x.trim());
    if (kind === '@') { gid = c[0]; t = e = 0; if (out[gid]) BROKEN.push(line); out[gid] = []; continue; }
    if (kind === '>' && c.length === 4) {
      const cut = c[2].indexOf('^'), start = cut > 0 ? c[2].slice(0, cut).trim() : undefined;
      const ex: TransformEx = { id: `p-${gid}-1${String(++t).padStart(2, '0')}`, type: 'transform', prompt: c[0], source: c[1], start, answers: alts(c[2].replace('^', '')), explanation: c[3] };
      out[gid].push(ex);
    } else if (kind === '!' && c.length === 3) {
      const bad = tokens(c[0]).findIndex((w) => /\*.+\*/.test(w)), text = c[0].replace(/\*/g, '');
      if (bad < 0 || c[0].split('*').length !== 3) { BROKEN.push(line); continue; }
      const fixes = c[1].split(' | ').flatMap((f) => (f.startsWith('=') ? vary(f.slice(1)).map((s) => s) : vary(f).map((x) => replaceWord(text, bad, x === '-' ? '' : x))));
      const ex: ErrorEx = { id: `p-${gid}-2${String(++e).padStart(2, '0')}`, type: 'error', text, bad, fix: vary(c[1].split(' | ')[0])[0], answers: [...new Set(fixes)], explanation: c[2] };
      out[gid].push(ex);
    } else if (kind === '=' && c.length === 2) {
      out[gid].push({ id: `p-${gid}-2${String(++e).padStart(2, '0')}`, type: 'error', text: c[0], bad: -1, fix: '', answers: [c[0]], explanation: c[1] });
    } else BROKEN.push(line);
  }
  return out;
}
