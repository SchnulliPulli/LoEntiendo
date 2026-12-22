import type { Exercise, VocabItem } from '../types';
import { shuffle, stripAccents } from './normalize';

/** weibliche Form aus „ladrón/-ona“, „alcalde/-esa“, „aplicado/-a“, „profesor/-a“ */
function feminine(word: string, suf: string): string {
  if (suf === 'a' || suf === 'as') return /[oe]s?$/.test(word) ? word.replace(/[oe]s?$/, suf) : stripAccents(word.slice(-2)) === word.slice(-2) ? word + suf : word.slice(0, -2) + stripAccents(word.slice(-2)) + suf;
  const cut = stripAccents(word).lastIndexOf(suf[0]);
  return (cut > 0 ? word.slice(0, cut) : word) + suf;
}
/** „el/la gemelo/-a“ → gemelo, el gemelo, la gemela, gemela; null, wenn der Eintrag keine Doppelform ist */
export function genderForms(entry: string): string[] | null {
  // Schreibweisen aus dem Kursglossar angleichen: „vecino, -a“, „dentista, el / la“
  const es = entry.replace(/^([^,/]+?),?\s+el\s*\/\s*la$/, 'el/la $1').replace(/,\s*-([a-zñ]+)/g, '/-$1');
  const both = /^(el\/la|los\/las) /.exec(es);
  if (es.includes(',') || (!both && !/\/-[a-zñ]+/.test(es))) return null;
  const body = both ? es.slice(both[0].length) : es;
  const m = body.replace(/\/-[a-zñ]+/g, ''), f = body.replace(/([^\s/]+)\/-([a-zñ]+)/g, (_, w: string, s: string) => feminine(w, s));
  if (/\//.test(m)) return null;
  const [am, af] = both ? both[1].split('/') : ['', ''];
  return [...new Set(both ? [m, `${am} ${m}`, `${af} ${f}`, f] : [m, f])];
}

/** Akzeptierte spanische Eingaben aus einem Vokabeleintrag („agua, el (femenino)“ → agua, el agua) */
export function spanishAnswers(es: string): string[] {
  // Formhinweise aus dem Glossar weglassen: (e>ie) [he visto] -estuve- /era/
  const base = es.replace(/\([^)]*\)|\[[^\]]*\]/g, ' ').replace(/(^|\s)-[^\s-][^-]*-(?=\s|$)/g, ' ').replace(/(^|\s)\/[^\s/][^/]*\/(?=\s|$)/g, ' ').replace(/\s+/g, ' ').trim();
  // „buscar algo / a alguien“ → auch nur „buscar“; feste Präpositionen gehören dazu: „soñar con“
  const obj = /^(\S+(?: (?!algo|alguien|a |de (?!menos)|con |en |por |contra)\S+)*?) (?:(a|de|con|en|por|contra) )?(algo|alguien)( \/ .+)?$/.exec(base);
  if (obj) {
    const [, verb, prep, what, rest] = obj, first = `${verb} ${prep ? `${prep} ` : ''}${what}`;
    const alt = /^ \/ (?:(?:a|de|con|en|por) )?alguien$/.test(rest ?? '') ? [`${verb} ${rest!.slice(3)}`] : [];
    return [first, ...alt, prep && prep !== 'a' ? `${verb} ${prep}` : verb];
  }
  const forms = genderForms(base);
  if (forms) return forms;
  const out = new Set<string>();
  for (const part of base.split(/\s*\/\s*/)) {
    const art = /^(.*?),\s*(el|la|los|las)$/.exec(part);
    if (art) { out.add(art[1]); out.add(`${art[2]} ${art[1]}`); continue; }
    const two = /^(.*?),\s*(\w+)$/.exec(part); // „alemán, alemana“
    if (two && two[2].length > 3) { out.add(two[1]); out.add(two[2]); continue; }
    out.add(part.replace(/,/g, ''));
  }
  return [...out].filter((x) => x && !/^(el|la|los|las)$/.test(x));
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
