/**
 * Offline-Wortanalyse für den Übersetzer: erkennt Wörter aus dem App-Wortschatz und
 * konjugierte Verbformen (Zeit, Person, Infinitiv) – ganz ohne Internet.
 */
import { VOCAB } from '../content/vocab';
import { TENSES, IMP_PERSONS } from '../content/tenses';
import { PERSONS, VERBS, makeVerb, type Verb } from '../content/verbs';
import type { VocabItem } from '../types';
import { stripAccents } from './normalize';
import type { Lang } from './translate';

const clean = (s: string) => s.replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
const base = (s: string) => stripAccents(clean(s).toLowerCase()).replace(/,.*$/, '').replace(/^(el\/la|el|la|los|las) /, '').replace(/\/-a$|\/-as$/, '').trim();
const key = (s: string) => stripAccents(s.toLowerCase());

export interface VerbHit { inf: string; de: string; tense: string; mood: string; person: string; irregular: boolean }
export interface WordInfo { word: string; vocab: VocabItem[]; verbs: VerbHit[] }

let esIndex: Map<string, VocabItem[]> | null = null;
let verbIndex: Map<string, VerbHit[]> | null = null;

function buildEs() {
  esIndex = new Map();
  for (const v of VOCAB) {
    const k = base(v.es);
    if (!k) continue;
    (esIndex.get(k) ?? esIndex.set(k, []).get(k)!).push(v);
  }
}

/** Alle Verbformen der 66 Trainer-Verben + aller Verben aus dem Wortschatz (regelmäßig gebildet) */
function buildVerbs() {
  verbIndex = new Map();
  const seen = new Set<string>();
  const list: { v: Verb; de: string }[] = VERBS.map((v) => ({ v, de: v.de }));
  VERBS.forEach((v) => seen.add(v.inf));
  for (const it of VOCAB) {
    const es = clean(it.es).toLowerCase();
    // Wendungen wie „echar de menos“: das Verb am Anfang ebenfalls aufnehmen
    const multi = es.includes(' ') && /^[a-zñáéíóú]+(ar|er|ir)(se)? /.test(es);
    const inf = multi ? es.split(' ')[0] : es;
    if (multi) { if (!seen.has(inf)) { const v = makeVerb(inf); if (v) { seen.add(inf); list.push({ v, de: `(in: ${es})` }); } } continue; }
    if (seen.has(inf) || !/^[a-zñáéíóú]+(ar|er|ir)(se)?$/.test(inf)) continue;
    // nur echte Verben (deutsche Übersetzung endet auf -en/-ern/-eln), nicht Adjektive wie „familiar“
    if (it.pos && it.pos !== 'v') continue;
    if (!/(en|ern|eln|n)$/.test(clean(it.de).split(/[;,/]/)[0].trim())) continue;
    const v = makeVerb(inf);
    if (v) { seen.add(inf); list.push({ v, de: clean(it.de) }); }
  }
  for (const { v, de } of list) {
    const irregular = v.group === 'irregular' || v.group === 'stem';
    for (const t of TENSES) {
      let forms: string[][];
      try { forms = t.forms(v); } catch { continue; }
      forms.forEach((fs, i) => fs.forEach((f) => {
        const k = key(f);
        const hit: VerbHit = { inf: v.inf, de, tense: t.label, mood: t.mood, person: t.single ? '' : t.mood === 'Imperativo' ? IMP_PERSONS[i] : PERSONS[i], irregular };
        const arr = verbIndex!.get(k) ?? verbIndex!.set(k, []).get(k)!;
        if (!arr.some((h) => h.inf === hit.inf && h.tense === hit.tense && h.person === hit.person)) arr.push(hit);
      }));
    }
  }
}

const TOKEN = /[A-Za-zÀ-ÿñÑ]+(?:[-'][A-Za-zÀ-ÿñÑ]+)*/g;
const STOP_ES = new Set(['el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas', 'y', 'o', 'de', 'del', 'a', 'al', 'en', 'que', 'por', 'para', 'con', 'sin', 'me', 'te', 'se', 'nos', 'os', 'lo', 'le', 'les', 'mi', 'tu', 'su', 'no', 'si', 'ya', 'muy', 'mas', 'pero']);

/** Spanischen Text Wort für Wort (und als 2–4-Wort-Wendungen) nachschlagen */
export function analyzeEs(text: string): WordInfo[] {
  if (!esIndex) buildEs();
  if (!verbIndex) buildVerbs();
  const words = text.match(TOKEN) ?? [];
  const out: WordInfo[] = [];
  const used = new Set<number>();
  // Wendungen zuerst (z. B. „echar de menos“, „tener en cuenta“)
  for (let n = 4; n >= 2; n--) {
    for (let i = 0; i + n <= words.length; i++) {
      if ([...Array(n).keys()].some((k) => used.has(i + k))) continue;
      const phrase = words.slice(i, i + n).join(' ');
      let hits = esIndex!.get(key(phrase)) ?? [];
      // konjugierte Wendung: „echas de menos“ → „echar de menos“
      if (!hits.length) for (const h of verbIndex!.get(key(words[i])) ?? []) {
        const alt = esIndex!.get(key([h.inf, ...words.slice(i + 1, i + n)].join(' ')));
        if (alt?.length) { hits = alt; break; }
      }
      const vh = verbIndex!.get(key(phrase)) ?? (hits.length ? (verbIndex!.get(key(words[i])) ?? []) : []);
      if (hits.length || vh.length) { out.push({ word: phrase, vocab: hits, verbs: vh }); for (let k = 0; k < n; k++) used.add(i + k); }
    }
  }
  words.forEach((w, i) => {
    if (used.has(i)) return;
    const k = key(w);
    if (STOP_ES.has(k) || out.some((o) => key(o.word) === k)) return;
    const vocab = esIndex!.get(k) ?? [];
    const verbs = verbIndex!.get(k) ?? [];
    out.push({ word: w, vocab, verbs });
  });
  // Reihenfolge wie im Text
  const pos = (w: string) => key(text).indexOf(key(w));
  return out.sort((a, b) => pos(a.word) - pos(b.word));
}

/** Deutsche Wörter im Wortschatz suchen (für die Richtung DE → ES) */
const STOP_DE = new Set(['ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'der', 'die', 'das', 'den', 'dem', 'des', 'ein', 'eine', 'einen', 'einem', 'einer', 'und', 'oder', 'aber', 'nicht', 'kein', 'keine', 'mein', 'meine', 'dein', 'deine', 'sein', 'seine', 'ihre', 'sehr', 'auch', 'noch', 'schon', 'mit', 'von', 'zu', 'auf', 'aus', 'bei', 'nach', 'für', 'fur', 'ist', 'bin', 'bist', 'sind', 'hat', 'habe', 'hast', 'war', 'wie', 'was', 'dass', 'wenn', 'man']);
/** Deutsche Wörter im Wortschatz suchen (für die Richtung DE → ES); einfache Stammbildung für gebeugte Formen */
export function analyzeDe(text: string): WordInfo[] {
  const words = (text.match(TOKEN) ?? []).filter((w) => w.length > 2 && !STOP_DE.has(key(w)));
  const out: WordInfo[] = [];
  for (const w of words) {
    const k = key(w);
    if (out.some((o) => key(o.word) === k)) continue;
    const stem = k.length > 5 ? k.replace(/(en|ern|st|te|e|t|n|s)$/, '') : k;
    const esc = (x: string) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(^|[^a-z])${esc(stem)}[a-z]{0,3}([^a-z]|$)`);
    const vocab = VOCAB.filter((v) => re.test(key(clean(v.de)))).sort((a, b) => a.de.length - b.de.length).slice(0, 3);
    out.push({ word: w, vocab, verbs: [] });
  }
  return out;
}

export const analyze = (text: string, from: Lang) => (from === 'es' ? analyzeEs(text) : analyzeDe(text));
