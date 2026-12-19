import { GRAMMAR } from '../content/grammar';
import { VOCAB } from '../content/vocab';
import { shuffle } from '../lib/normalize';
import { LEVELS, type ChoiceEx, type Level, type VocabItem } from '../types';

/** Ein spielbares Wort: bereinigt, mit Artikel (falls erkennbar). */
export interface W { id: string; es: string; de: string; art?: 'el' | 'la'; level: Level }

const rank = (l: Level) => LEVELS.indexOf(l);
const cleanDe = (s: string) => s.replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();

export function parse(v: VocabItem): W | null {
  if (/^\d/.test(v.es)) return null;
  let s = v.es.replace(/\([^)]*\)/g, ' ').split(/\s+\/\s+/)[0].replace(/\s+/g, ' ').trim();
  let art: 'el' | 'la' | undefined;
  let m = /^(.*?),\s*(el|la)$/.exec(s);
  if (m) { s = m[1]; art = m[2] as 'el' | 'la'; }
  else if ((m = /^(el|la) (.+)$/.exec(s))) { art = m[1] as 'el' | 'la'; s = m[2]; }
  s = s.replace(/,\s*-\w+$/, '').replace(/\/-\w+$/, '').replace(/^(el|la)\/(el|la) /, '').trim();
  if (!s || /[,/…[\]-]|\.\.\./.test(s)) return null;
  return { id: v.id, es: s, de: cleanDe(v.de), art, level: v.level };
}

let cache: W[] | null = null;
const all = () => (cache ??= VOCAB.map(parse).filter((w): w is W => !!w));

/** Wörter bis zum Niveau; die aktuellen beiden Niveaus werden bevorzugt. */
export function words(level: Level, opt: { single?: boolean; minLen?: number; maxLen?: number; art?: boolean } = {}): W[] {
  const r = rank(level);
  const ok = all().filter((w) => rank(w.level) <= r
    && (!opt.single || /^[a-zñáéíóúü]+$/.test(w.es))
    && (!opt.minLen || w.es.length >= opt.minLen) && (!opt.maxLen || w.es.length <= opt.maxLen)
    && (!opt.art || !!w.art) && w.de.length <= 40);
  const near = ok.filter((w) => rank(w.level) >= r - 1);
  return shuffle(near.length >= 30 ? [...near, ...shuffle(ok).slice(0, near.length / 3)] : ok);
}

/** Beispielsätze aus der Grammatik (für Satzbau). */
export function sentences(level: Level): { es: string; de: string }[] {
  const r = rank(level);
  return shuffle(GRAMMAR.filter((g) => rank(g.level) <= r && rank(g.level) >= r - 1)
    .flatMap((g) => g.sections.flatMap((s) => s.examples ?? []))
    .filter((e) => { const n = e.es.split(' ').length; return n >= 3 && n <= 11 && /[.!?]$/.test(e.es) && !/[·→/…()=]|\.\.\.|\. [A-ZÁÉÍÓÚ¿¡]/.test(e.es); }));
}

/** Auswahlaufgaben mit Lücke aus der Grammatik (für Richtig/Falsch & Escalera). */
export function grammarChoices(level: Level, gapOnly = false): (ChoiceEx & { level: Level; topic: string; gid: string })[] {
  const r = rank(level);
  return shuffle(GRAMMAR.filter((g) => rank(g.level) <= r).flatMap((g) => g.exercises
    .filter((e): e is ChoiceEx => e.type === 'choice' && (!gapOnly || e.prompt.includes('___')))
    .map((e) => ({ ...e, level: g.level, topic: g.title, gid: g.id }))));
}

// ---------- Zahlen ----------
const U = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'];
const T = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
const H = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];
function under100(n: number) { return n < 30 ? U[n] : T[Math.floor(n / 10)] + (n % 10 ? ` y ${U[n % 10]}` : ''); }
function under1000(n: number) { if (n === 100) return 'cien'; const h = Math.floor(n / 100), r = n % 100; return [h ? H[h] : '', r || !h ? under100(r) : ''].filter(Boolean).join(' '); }
/** Zahl als spanisches Wort (0 … 999 999) */
export function numEs(n: number): string {
  if (n < 1000) return under1000(n);
  const th = Math.floor(n / 1000), r = n % 1000;
  return [(th === 1 ? '' : under1000(th).replace(/veintiuno$/, 'veintiún').replace(/uno$/, 'un') + ' ') + 'mil', r ? under1000(r) : ''].filter(Boolean).join(' ').trim();
}
export const numMax = (l: Level) => [20, 100, 1000, 3000, 10000, 100000][rank(l)];
