/** Wortformen für das Nachschlagen: alle Formen eines Verbs (auch abgeleitete wie „conseguir“, „traducir“) und Grundformen gebeugter Wörter. */
import { TENSES, IMP_PERSONS } from '../content/tenses';
import { PERSONS, makeVerb, verbByInf, type SC, type Verb } from '../content/verbs';
import { stripAccents } from './normalize';

export interface FormHit { form: string; tense: string; mood: string; person: string; irregular: boolean }

const swapLast = (stem: string, sc?: SC) => { if (!sc) return stem; const [a, b] = sc.split('>'); const i = stem.lastIndexOf(a); return i < 0 ? stem : stem.slice(0, i) + b + stem.slice(i + a.length); };

const YO: Record<string, string> = { caer: 'caigo', valer: 'valgo', caber: 'quepo' };
/** Stammwechsel, -zco, -y- und -duj- ergänzen, damit nicht alles als regelmäßig gilt */
function shaped(inf: string, sc?: SC): Verb | null {
  const v = makeVerb(inf.replace(/ír(se)?$/, 'ir$1')); // oír, reír …
  if (!v || verbByInf(inf)) return v;
  const b = inf.replace(/se$/, ''), stem = b.slice(0, -2);
  const pres = [...v.pres], indef = [...v.indef];
  if (sc) {
    [0, 1, 2, 5].forEach((i) => { pres[i] = swapLast(stem, sc) + pres[i].slice(stem.length); });
    if (b.endsWith('ir')) [2, 5].forEach((i) => { indef[i] = swapLast(stem, sc === 'o>ue' ? ('o>u' as SC) : ('e>i' as SC)) + indef[i].slice(stem.length); });
  }
  if (/[aeiou]c[ei]r$/.test(b) && !/(cocer|mecer)$/.test(b)) pres[0] = stem.slice(0, -1) + 'zco';
  else if (/[^aeiou]c[ei]r$/.test(b)) pres[0] = stem.slice(0, -1) + 'zo';
  else if (/g[ei]r$/.test(b)) pres[0] = swapLast(stem.slice(0, -1), sc) + 'jo';
  else if (/guir$/.test(b)) pres[0] = pres[0].replace(/guo$/, 'go');
  const yo = YO[b]; if (yo) pres[0] = yo;
  if (b === 'oír') { pres.splice(0, 6, 'oigo', 'oyes', 'oye', 'oímos', 'oís', 'oyen'); indef.splice(0, 6, 'oí', 'oíste', 'oyó', 'oímos', 'oísteis', 'oyeron'); }
  if (b.endsWith('reír')) { pres.splice(0, 6, ...['ío', 'íes', 'íe', 'eímos', 'eís', 'íen'].map((e) => stem.slice(0, -1) + e)); indef[2] = stem.slice(0, -1) + 'ió'; indef[5] = stem.slice(0, -1) + 'ieron'; }
  if (b.endsWith('ducir')) ['e', 'iste', 'o', 'imos', 'isteis', 'eron'].forEach((e, i) => { indef[i] = stem.slice(0, -1) + 'j' + e; });
  if (/[^gq]uir$/.test(b)) { [0, 1, 2, 5].forEach((i) => { pres[i] = stem + 'y' + pres[i].slice(stem.length); }); indef[2] = stem + 'yó'; indef[5] = stem + 'yeron'; }
  if (b === 'oler') [0, 1, 2, 5].forEach((i) => { pres[i] = 'h' + pres[i]; });
  return { ...v, inf, pres, indef, sc };
}

const PART: [RegExp, string][] = [[/scribir$/, 'scrito'], [/cubrir$/, 'cubierto'], [/solver$/, 'suelto'], [/volver$/, 'vuelto'], [/morir$/, 'muerto'], [/abrir$/, 'abierto'], [/romper$/, 'roto']];
const BASES = ['tener', 'poner', 'venir', 'decir', 'hacer', 'seguir', 'traer', 'volver', 'pedir', 'vestir', 'ver'];

/** Alle einteiligen und zusammengesetzten Formen. `sc` = Stammwechsel aus der Vokabelschreibweise „quebrar (e>ie)“. */
export function formsOf(inf: string, sc?: SC): FormHit[] {
  const refl = inf.endsWith('se'), bare = inf.replace(/se$/, '');
  const known = verbByInf(inf);
  const root = known ? undefined : BASES.find((b) => bare !== b && bare.endsWith(b) && /^(con|de|des|re|pro|com|im|dis|sus|abs|a|ex|o|ob|inter|pre|per|contra|su|sos|man|en|entre|pos|bien|mal)$/.test(bare.slice(0, -b.length)));
  let v: Verb | null;
  let pre = '';
  if (root && !refl) { v = verbByInf(root)!; pre = bare.slice(0, -root.length); }
  else if (root || (refl && !known && verbByInf(bare))) { v = verbByInf(root ?? bare)!; pre = root ? bare.slice(0, -root.length) : ''; }
  else v = shaped(inf, sc);
  if (!v) return [];
  const p = PART.find(([re]) => re.test(bare));
  if (p && !known && !root) v = { ...v, part: bare.replace(p[0], p[1]) };
  const irregular = v.group === 'irregular' || v.group === 'stem' || !!sc;
  const out: FormHit[] = [];
  for (const t of TENSES) {
    let forms: string[][];
    try { forms = t.forms(v); } catch { continue; }
    forms.forEach((fs, i) => fs.forEach((f) => {
      const w = f.split(' '); w[w.length - 1] = pre + w[w.length - 1];
      out.push({ form: w.join(' '), tense: t.label, mood: t.mood, person: t.single ? '' : t.mood === 'Imperativo' ? IMP_PERSONS[i] : PERSONS[i], irregular });
    }));
  }
  return out;
}

const uniq = (a: string[]) => [...new Set(a)];
/** Mögliche Grundformen eines gebeugten Wortes (Mehrzahl, weiblich, -mente, -ísimo, Verkleinerung) – ohne Akzente */
export function baseForms(word: string): string[] {
  const k = stripAccents(word.toLowerCase());
  const sg = uniq([k, ...(k.endsWith('ces') ? [k.slice(0, -3) + 'z'] : []), ...(k.endsWith('es') ? [k.slice(0, -2)] : []), ...(k.endsWith('s') ? [k.slice(0, -1)] : [])]);
  const out = [...sg];
  for (const x of sg) {
    if (x.endsWith('a')) out.push(x.slice(0, -1) + 'o', x.slice(0, -1));
    if (/isim[oa]$/.test(x)) { const r = x.slice(0, -5); out.push(r, r + 'o', r.replace(/gu$/, 'go'), r + 'e', r.replace(/qu$/, 'c') + 'o'); }
    if (/[a-z]{3}it[oa]$/.test(x)) { const r = x.slice(0, -3), e = x.slice(-1); out.push(r + e, r + 'o', r, r.replace(/qu$/, 'c') + e, r.replace(/c$/, '')); }
  }
  if (k.endsWith('mente')) { const r = k.slice(0, -5); out.push(r, r.replace(/a$/, 'o')); }
  return uniq(out);
}
/** „verla“ → „ver“ + „la“, „cuéntenos“ → „cuente“ + „nos“ */
export function splitClitics(word: string): { stem: string; pron: string }[] {
  const k = stripAccents(word.toLowerCase());
  const out: { stem: string; pron: string }[] = [];
  const m1 = /^(.{2,}?)(me|te|se|nos|os|lo|la|los|las|le|les)$/.exec(k);
  const m2 = /^(.{2,}?)((?:me|te|se|nos|os)(?:lo|la|los|las|le|les|me|te))$/.exec(k);
  if (m2) out.push({ stem: m2[1], pron: m2[2] });
  if (m1) out.push({ stem: m1[1], pron: m1[2] });
  return out;
}
