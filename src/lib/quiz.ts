import type { Exercise, VocabItem } from '../types';
import { shuffle } from './normalize';

/** Akzeptierte spanische Eingaben aus einem Vokabeleintrag („agua, el (femenino)“ → agua, el agua) */
export function spanishAnswers(es: string): string[] {
  const base = es.replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim();
  const out = new Set<string>();
  for (const part of base.split(/\s*\/\s*/)) {
    const art = /^(.*?),\s*(el|la|los|las)$/.exec(part);
    if (art) { out.add(art[1]); out.add(`${art[2]} ${art[1]}`); continue; }
    const fem = /^(.*?),\s*-(\w+)$/.exec(part); // „abogado, -a“
    if (fem) { out.add(fem[1]); continue; }
    const two = /^(.*?),\s*(\w+)$/.exec(part); // „alemán, alemana“
    if (two && two[2].length > 3) { out.add(two[1]); out.add(two[2]); continue; }
    out.add(part.replace(/,/g, ''));
  }
  return [...out].filter(Boolean);
}

const clean = (s: string) => s.replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
const pick = <T,>(arr: T[], n: number) => shuffle(arr).slice(0, n);

/** Baut ein gemischtes Quiz aus Vokabeln (Auswahl, Übersetzen, Zuordnen, Diktat) */
export function buildVocabQuiz(items: VocabItem[], n = 10): Exercise[] {
  const pool = pick(items, Math.max(n, 4));
  const ex: Exercise[] = [];
  const distract = (v: VocabItem, key: 'de' | 'es') => pick(items.filter((x) => x.id !== v.id && x[key] !== v[key]), 3).map((x) => clean(x[key]));
  pool.slice(0, n).forEach((v, i) => {
    const kind = (i + Math.floor(Math.random() * 4)) % 4;
    if (kind === 0 && items.length >= 4) {
      const opts = shuffle([clean(v.de), ...distract(v, 'de')]);
      ex.push({ id: `vq-${v.id}-a`, type: 'choice', prompt: `Was bedeutet „${clean(v.es)}“?`, options: opts, answer: opts.indexOf(clean(v.de)) });
    } else if (kind === 1) {
      ex.push({ id: `vq-${v.id}-b`, type: 'translate', direction: 'de-es', prompt: v.de, answers: spanishAnswers(v.es), explanation: v.example });
    } else if (kind === 2 && items.length >= 4) {
      const opts = shuffle([clean(v.es), ...distract(v, 'es')]);
      ex.push({ id: `vq-${v.id}-c`, type: 'choice', prompt: `Wie sagt man auf Spanisch: „${v.de}“?`, options: opts, answer: opts.indexOf(clean(v.es)) });
    } else {
      const ans = spanishAnswers(v.es);
      ex.push({ id: `vq-${v.id}-d`, type: 'listen', mode: 'dictation', speak: ans[ans.length > 1 && /^(el|la|los|las) /.test(ans[1]) ? 1 : 0], answers: ans });
    }
  });
  if (items.length >= 8) {
    const m = pick(items.filter((x) => clean(x.es).length < 28 && clean(x.de).length < 28), 4);
    if (m.length === 4) ex.splice(Math.min(4, ex.length), 0, { id: `vq-match-${m.map((x) => x.id).join('')}`.slice(0, 80), type: 'match', prompt: 'Ordne zu.', pairs: m.map((x) => [clean(x.es), clean(x.de)] as [string, string]) });
  }
  return ex;
}
