/**
 * Übersetzung einzelner Wörter in Lesetexten (Lola, Lesen, Beispielsätze): offline aus Wortschatz, Verbformen und Wörterbuch.
 * Wird erst beim ersten Antippen geladen (siehe TapText).
 */
import { VOCAB } from '../content/vocab';
import { VERBS, type SC } from '../content/verbs';
import { BOOK_VERBS, BOOK_WORDS } from '../content/wordbook';
import { baseForms, formsOf, splitClitics, type FormHit } from './morph';
import { stripAccents } from './normalize';

export interface LookItem { es: string; de: string; info?: string }
export interface Look { items: LookItem[]; phrase?: LookItem }
interface VHit extends FormHit { inf: string; de: string }

const key = (s: string) => stripAccents(s.toLowerCase());
const clean = (s: string) => s.replace(/\([^)]*\)|\[[^\]]*\]|-\S+-|\/\S+\/|[¡!¿?.…]/g, ' ').replace(/\s+/g, ' ').trim();
const bare = (s: string) => clean(s).toLowerCase().replace(/,.*$/, '').replace(/^(el\/la|los\/las|el|la|los|las|un|una) /, '').replace(/\s*\/\s*-?[a-záéíóúñ]+$/, '').trim();

interface VocabHit { es: string; de: string; form: string; noun: boolean }
let words: Map<string, VocabHit[]> | null = null;
let verbs: Map<string, VHit[]> | null = null;
const book = new Map<string, string>();
const bookKey = new Map<string, [string, string]>();

function build() {
  if (words && verbs) return;
  words = new Map(); verbs = new Map();
  for (const l of BOOK_WORDS.trim().split('\n')) { const [es, de] = l.split('|'); for (const w of es.split(',')) { book.set(w, de); if (!bookKey.has(key(w))) bookKey.set(key(w), [w, de]); } }
  const list = new Map<string, { de: string; sc?: SC }>();
  for (const v of VERBS) list.set(v.inf, { de: v.de });
  for (const l of BOOK_VERBS.trim().split('\n')) { const [inf, de, sc] = l.split('|'); if (!list.has(inf)) list.set(inf, { de, sc: sc as SC }); }
  for (const v of VOCAB) {
    const form = bare(v.es), k = key(form);
    if (!k) continue;
    const de = clean(v.de) || v.de;
    const arr = words.get(k) ?? words.set(k, []).get(k)!;
    if (!arr.some((x) => x.de === de)) arr.push({ es: clean(v.es).replace(/ ,/g, ','), de, form, noun: /^(el|la|los|las)[ /]/.test(v.es) });
    if (/^[a-zñáéíóú]+(ar|er|ir|ír)(se)?$/.test(form) && !/^(el|la|los|las)[ /]/.test(v.es) && (!v.pos || v.pos === 'v') && /n$/.test(de.split(/[;,/]/)[0].trim())) {
      const sc = /\((e>ie|o>ue|e>i|u>ue|i>ie)\)/.exec(v.es)?.[1] as SC | undefined;
      const o = list.get(form);
      if (!o) list.set(form, { de, sc }); else if (sc && !o.sc) o.sc = sc;
    }
  }
  const skip = /anterior|archaisch|perfecto|pluscuam|compuesto|negativo/i;
  for (const [inf, { de, sc }] of list) {
    const refl = inf.endsWith('se');
    for (const f of formsOf(inf, sc)) {
      if (skip.test(f.tense) && !/imperfecto/i.test(f.tense)) continue;
      const form = refl && f.mood !== 'Imperativo' ? f.form.replace(/^(me|te|se|nos|os) /, '') : f.form;
      const k = key(form), arr = verbs.get(k) ?? verbs.set(k, []).get(k)!;
      if (!arr.some((h) => h.inf === inf && h.form === form && h.tense === f.tense && h.person === f.person)) arr.push({ ...f, form, inf, de });
    }
    const ik = key(inf), arr = verbs.get(ik) ?? verbs.set(ik, []).get(ik)!;
    arr.unshift({ form: inf, tense: '', mood: '', person: '', irregular: false, inf, de });
  }
}

/** Nur Treffer mit genau gleichen Akzenten („papá“ ≠ „papa“, „hablo“ ≠ „habló“) */
const exact = <T extends { form: string }>(a: T[] | undefined, w: string) => (a ?? []).filter((x) => x.form.toLowerCase() === w);

const PRON = new Set(['me', 'te', 'se', 'nos', 'os']);
const RARE = /[Ss]ubjuntivo/;
function verbItems(hits: VHit[], refl: boolean): LookItem[] {
  const by = new Map<string, VHit[]>();
  hits.forEach((h) => by.set(h.inf, [...(by.get(h.inf) ?? []), h]));
  // „se sienta“ → sentarse zuerst; ohne Pronomen davor nur das einfache Verb, wenn es beide gibt
  const list = [...by.values()].filter(([h]) => refl || !h.inf.endsWith('se') || !by.has(h.inf.slice(0, -2)));
  const rank = (hs: VHit[]) => (refl !== hs[0].inf.endsWith('se') ? 1 : 0) + (RARE.test(hs[0].tense) ? 2 : 0);
  return list.sort((x, y) => rank(x) - rank(y)).map((hs) => {
    const h = hs[0];
    const persons = [...new Set(hs.filter((x) => x.tense === h.tense).map((x) => x.person).filter(Boolean))];
    return { es: h.inf, de: h.de, info: h.tense ? [h.tense.replace(/ \(.*/, ''), persons.join(', ')].filter(Boolean).join(' · ') : undefined };
  });
}

/** Gleiche Grundform mit mehreren Bedeutungen in einer Zeile: „llevar – tragen; haben“ */
function merge(vs: VocabHit[]): LookItem[] {
  const by = new Map<string, LookItem>();
  for (const v of vs) {
    const k = key(v.form), o = by.get(k);
    if (!o) by.set(k, { es: v.es, de: v.de });
    else if (!v.de.split(/[,;/] ?/).every((x) => o.de.toLowerCase().includes(x.trim().toLowerCase().replace(/^(der|die|das) /, '')))) o.de += `; ${v.de}`;
  }
  return [...by.values()];
}

/** Nebensächliche Verbdeutung, wenn das Wort auch als Vokabel dasteht („tema“ ist nicht „temer“) */
const FAR = /[Ss]ubjuntivo|Imperativo/;
const isNoun = (i: LookItem) => /^(\([^)]*\) )?(der |die |das )?[A-ZÄÖÜ]/.test(i.de);
/** Danach steht ein Verb und kein Hauptwort: „te llamas“, „no trabajo“, „yo trabajo“ */
const BEFORE_VERB = new Set(['me', 'te', 'se', 'nos', 'os', 'le', 'les', 'lo', 'no', 'yo', 'tú', 'él', 'ella', 'usted', 'ellos', 'ellas', 'ustedes', 'que', 'qué', 'cómo', 'ya', 'si', 'dónde', 'cuándo', 'siempre', 'nunca', 'también']);

function base(lw: string): LookItem[] {
  for (const f of baseForms(lw)) {
    const bw = bookKey.get(f), hit = words!.get(f);
    if (bw) return [{ es: bw[0], de: bw[1] }];
    if (hit?.length) return merge(hit);
  }
  return [];
}

function single(w: string, prev = ''): LookItem[] {
  const lw = w.toLowerCase(), k = key(lw), refl = PRON.has(prev);
  const b = book.get(lw);
  if (b) return [{ es: lw, de: b }];
  const vocab = exact(words!.get(k), lw), vs = exact(verbs!.get(k), lw);
  const inf = vs.filter((h) => !h.tense);
  if (inf.length && !vocab.some((v) => v.noun)) return verbItems(inf, refl);
  // „tiendas“ ist die Mehrzahl von „tienda“ und nur nebenbei eine Form von „tender“
  const nouns = vocab.length ? merge(vocab) : vs.length && lw.endsWith('s') ? base(lw).filter((n) => isNoun(n) && (k.startsWith(key(bare(n.es))) || k.endsWith('ces'))) : [];
  const vi = verbItems(nouns.length ? vs.filter((h) => !FAR.test(h.tense) && !FAR.test(h.mood)) : vs, refl).filter((x) => !nouns.some((n) => key(n.es) === key(x.es)));
  const items = BEFORE_VERB.has(prev) ? [...vi, ...nouns] : [...nouns, ...vi];
  if (items.length) return items;
  const bf = base(lw);
  if (bf.length) return bf;
  // gebeugte Partizipien: „perdidas“ → perder
  for (const f of baseForms(lw)) {
    const part = f === k ? [] : (verbs!.get(f) ?? []).filter((h) => h.tense === 'Participio');
    if (part.length) return verbItems(part, refl);
  }
  for (const { stem, pron } of splitClitics(lw)) {
    const hs = [stem, ...(/[aei]r$/.test(stem) ? [stem + 'se'] : []), ...(/mo$/.test(stem) ? [stem + 's'] : []), ...(/[aei]$/.test(stem) && /^os/.test(pron) ? [stem + 'd'] : [])]
      .flatMap((s) => verbs!.get(s) ?? []).filter((h) => !h.tense || h.mood === 'Imperativo' || h.tense === 'Gerundio');
    if (hs.length) return verbItems(hs, /^(me|te|se|nos|os)$/.test(pron)).map((x) => ({ ...x, info: [x.info, `+ ${pron.replace(/^(me|te|se|nos|os)(?=.)/, '$1 + ')}`].filter(Boolean).join(' ') }));
  }
  return verbItems(verbs!.get(k) ?? [], refl);
}

/** Feste Wendung um das Wort herum („echas de menos“ → „echar de menos“, „me di cuenta del“ → „darse cuenta de“) */
function phraseAt(ws: string[], idx: number): LookItem | undefined {
  const get = (p: string) => { const h = words!.get(p); return h?.[0] && { es: h[0].es, de: h[0].de }; };
  for (let n = 5; n >= 2; n--) for (let i = Math.max(0, idx - n + 1); i <= idx && i + n <= ws.length; i++) {
    const part = ws.slice(i, i + n).map(key);
    const tails = (r: string[]) => { const l = r[r.length - 1]; return l === 'del' || l === 'al' ? [r, [...r.slice(0, -1), l === 'del' ? 'de' : 'a']] : [r]; };
    for (const p of tails(part)) { const h = get(p.join(' ')); if (h) return h; }
    const pr = PRON.has(part[0]) ? 1 : 0, rest = part.slice(pr + 1);
    if (!rest.length) continue;
    for (const inf of new Set((verbs!.get(part[pr]) ?? []).map((h) => key(h.inf).replace(/se$/, ''))))
      for (const p of tails(rest)) { const h = (pr ? get(`${inf}se ${p.join(' ')}`) : undefined) ?? get(`${inf} ${p.join(' ')}`); if (h) return h; }
  }
  return undefined;
}

/** `ws` = alle Wörter des Satzes, `idx` = angetipptes Wort, `gloss` = Glossar des Textes (hat Vorrang) */
export function lookWord(ws: string[], idx: number, gloss?: Record<string, string>): Look {
  build();
  const w = ws[idx];
  const phrase = phraseAt(ws, idx);
  if (gloss) for (const [g, de] of Object.entries(gloss)) {
    const gw = g.toLowerCase().split(' ');
    for (let i = Math.max(0, idx - gw.length + 1); i <= idx; i++) if (gw.every((x, j) => ws[i + j]?.toLowerCase() === x)) return { items: [{ es: g, de }], phrase: phrase && phrase.es !== g ? phrase : undefined };
  }
  const items = single(w, ws[idx - 1]?.toLowerCase());
  if (!items.length && /^[A-ZÁÉÍÓÚÑ]/.test(w)) return { items: [{ es: w, de: '', info: 'Name' }], phrase };
  return { items: items.slice(0, 3), phrase };
}
