import { tr } from './i18n';
/**
 * Kleine Akzent-Engine fürs Spanische: Silben, Betonung, Tilde-Regeln,
 * Pronomen anhängen (dímelo, levántate) und Akzentvergleich.
 * Gilt für Einzelwörter in Kleinbuchstaben; Großbuchstaben werden vorher normalisiert.
 */
const STRONG = 'aeoáéó';
const ACC_WEAK = 'íú';
const PLAIN: Record<string, string> = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u' };
const ACC: Record<string, string> = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú' };

export const hasTilde = (w: string) => /[áéíóú]/.test(w);
/** entfernt nur die Tilde (ñ und ü bleiben) */
export const plain = (w: string) => w.replace(/[áéíóú]/g, (c) => PLAIN[c]);

/** Ist das Zeichen an Position i ein (gesprochener) Vokal? */
function isVowelAt(w: string, i: number): boolean {
  const c = w[i];
  if (!c) return false;
  if (c === 'u') {
    const prev = w[i - 1], next = w[i + 1];
    if (prev === 'q') return false; // que, qui
    if (prev === 'g' && next && 'eiéí'.includes(next)) return false; // gue, gui
    return true;
  }
  if (c === 'y') return i === w.length - 1 && i > 0 && isVowelAt(w, i - 1); // hoy, muy, rey
  return 'aeiouáéíóúü'.includes(c);
}
const strongish = (c: string) => STRONG.includes(c) || ACC_WEAK.includes(c);

/** Silbenkerne als [start, end) – Diphthonge zusammen, Hiate getrennt */
export function nuclei(word: string): [number, number][] {
  const w = word.toLowerCase();
  const out: [number, number][] = [];
  let i = 0;
  while (i < w.length) {
    if (!isVowelAt(w, i)) { i++; continue; }
    let j = i + 1;
    while (j < w.length && isVowelAt(w, j) && !(strongish(w[j - 1]) && strongish(w[j]))) j++;
    out.push([i, j]);
    i = j;
  }
  return out;
}

/** Index des Vokals, der innerhalb eines Kerns die Betonung trägt */
function stressedVowelIn(w: string, [a, b]: [number, number]): number {
  for (let k = a; k < b; k++) if (strongish(w[k])) return k;
  return b - 1; // ui / iu: der zweite
}

/** Zeichenindex des betonten Vokals (nach Tilde oder Standardregel) */
export function stressIndex(word: string): number {
  const w = word.toLowerCase();
  const t = w.search(/[áéíóú]/);
  if (t >= 0) return t;
  const n = nuclei(w);
  if (!n.length) return -1;
  const last = w[w.length - 1];
  const penult = /[aeiouns]$/.test(last) && n.length > 1;
  return stressedVowelIn(w, n[penult ? n.length - 2 : n.length - 1]);
}

/** Setzt/entfernt die Tilde so, dass genau der Vokal an `idx` betont ist. */
export function withStressAt(word: string, idx: number): string {
  const p = plain(word.toLowerCase());
  if (stressIndex(p) === idx) return p; // Standardbetonung passt (Hiato i/u fällt nicht darunter: dia → Betonung auf a)
  return p.slice(0, idx) + (ACC[p[idx]] ?? p[idx]) + p.slice(idx + 1);
}

/** Betonungsklasse */
export type StressClass = 'aguda' | 'llana' | 'esdrújula' | 'sobresdrújula' | 'monosílaba';
export function stressClass(word: string): StressClass {
  const w = word.toLowerCase();
  const n = nuclei(w);
  if (n.length <= 1) return 'monosílaba';
  const s = stressIndex(w);
  const pos = n.findIndex(([a, b]) => s >= a && s < b);
  const fromEnd = n.length - 1 - pos;
  return fromEnd === 0 ? 'aguda' : fromEnd === 1 ? 'llana' : fromEnd === 2 ? 'esdrújula' : 'sobresdrújula';
}

/** Pronomen an eine Verbform hängen und die Tilde korrekt setzen: dime+lo → dímelo, levanta+te → levántate. */
export function attach(form: string, ...prons: string[]): string {
  let f = form.toLowerCase();
  const s = stressIndex(f);
  const p = prons.join('');
  // Lautregeln: levantemos + nos → levantémonos · levantemos + se(lo) → levantémoselo · levantad + os → levantaos
  if (/mos$/.test(f) && /^(nos|se)/.test(p)) f = f.slice(0, -1);
  if (/d$/.test(f) && /^os/.test(p) && f !== 'id') f = f.slice(0, -1);
  return withStressAt(plain(f) + p, s);
}

/** Plural bilden (Betonung bleibt auf derselben Silbe): canción → canciones, joven → jóvenes */
const PLURAL_IRR: Record<string, string> = { carácter: 'caracteres', régimen: 'regímenes', espécimen: 'especímenes' };
export function pluralize(word: string): string {
  const w = word.toLowerCase();
  if (PLURAL_IRR[w]) return PLURAL_IRR[w];
  if (/[sx]$/.test(w) && stressClass(w) !== 'aguda' && stressClass(w) !== 'monosílaba') return w; // crisis, lunes
  const s = stressIndex(w);
  if (/[aeiouéó]$/.test(w)) return w + 's';
  if (/z$/.test(w)) return withStressAt(plain(w).slice(0, -1) + 'ces', s);
  return withStressAt(plain(w) + 'es', s);
}

const CLUSTERS = new Set(['pl', 'pr', 'bl', 'br', 'cl', 'cr', 'dr', 'fl', 'fr', 'gl', 'gr', 'tr', 'kl', 'kr']);
/** Silbentrennung (für Anzeige/Spiele): teléfono → te·lé·fo·no */
export function syllables(word: string): string[] {
  const w = word;
  const lw = w.toLowerCase();
  const n = nuclei(lw);
  if (n.length <= 1) return [w];
  const cuts: number[] = [];
  for (let k = 0; k < n.length - 1; k++) {
    const a = n[k][1], b = n[k + 1][0];
    // Konsonanten zwischen den Kernen; ch, ll, rr gelten als ein Laut
    const units: [number, number][] = [];
    for (let i = a; i < b; ) {
      const two = lw.slice(i, i + 2);
      if ((two === 'ch' || two === 'll' || two === 'rr') && i + 2 <= b) { units.push([i, i + 2]); i += 2; } else { units.push([i, i + 1]); i++; }
    }
    // stummes u (que/gui) gehört zum Konsonanten davor
    const c = units.length;
    let cut: number;
    if (c === 0) cut = a; // Hiato
    else if (c === 1) cut = units[0][0];
    else if (c === 2) cut = CLUSTERS.has(lw.slice(units[0][0], units[1][1])) ? units[0][0] : units[1][0];
    else if (c === 3) cut = CLUSTERS.has(lw.slice(units[1][0], units[2][1])) ? units[1][0] : units[2][0];
    else cut = units[2][0];
    cuts.push(cut);
  }
  const out: string[] = [];
  let prev = 0;
  for (const c of cuts) { out.push(w.slice(prev, c)); prev = c; }
  out.push(w.slice(prev));
  return out.filter(Boolean);
}

/** Wörter der Lösung, die sich von der Eingabe nur durch Akzente unterscheiden (für Korrekturhinweise) */
export function accentSlips(input: string, answer: string): { wrote: string; correct: string }[] {
  const tok = (s: string) => s.toLowerCase().replace(/[¿¡.,;:!?"“”«»()]/g, ' ').split(/\s+/).filter(Boolean);
  const a = tok(input), b = tok(answer);
  if (a.length !== b.length) return [];
  const out: { wrote: string; correct: string }[] = [];
  for (let i = 0; i < a.length; i++) {
    const x = a[i].normalize('NFC'), y = b[i].normalize('NFC');
    if (x !== y && plain(x) === plain(y)) out.push({ wrote: x, correct: y });
  }
  return out;
}

/** Begründung, warum ein Wort (keine) Tilde hat – für Feedback und Spiele */
export function tildeReason(word: string): string {
  const w = word.toLowerCase();
  const cls = stressClass(w);
  const end = plain(w).slice(-1);
  const vns = /[aeiouns]/.test(end);
  const hiato = (() => { const s = stressIndex(w); return 'íú'.includes(w[s]) && nuclei(plain(w)).some(([a, b]) => s >= a && s < b && b - a > 1); })();
  if (hiato) return tr('Hiato: betonter schwacher Vokal (i/u) neben a/e/o → immer Tilde.');
  switch (cls) {
    case 'monosílaba': return tr('Einsilbig → normalerweise keine Tilde (außer zur Unterscheidung: tú/tu, él/el, sí/si …).');
    case 'aguda': return tr(vns ? 'Aguda (letzte Silbe betont) auf „{e}“ → Tilde, weil sie auf Vokal, -n oder -s endet.' : 'Aguda (letzte Silbe betont) auf „{e}“ → keine Tilde, weil sie nicht auf Vokal, -n oder -s endet.', { e: end });
    case 'llana': return tr(vns ? 'Llana (vorletzte Silbe betont) auf „{e}“ → keine Tilde, weil sie auf Vokal, -n oder -s endet.' : 'Llana (vorletzte Silbe betont) auf „{e}“ → Tilde, weil sie nicht auf Vokal, -n oder -s endet.', { e: end });
    default: return cls === 'esdrújula' ? tr('Esdrújula (drittletzte Silbe betont) → immer Tilde.') : tr('Sobresdrújula → immer Tilde.');
  }
}
