/**
 * Oberflächensprache. Der deutsche Text ist der Schlüssel; ES liefert die
 * spanische Fassung. Platzhalter: {n}. Ein Test prüft, dass jeder t('…')-Text
 * im Quellcode eine Übersetzung hat.
 */
import { ES } from './i18n-es';

export type UiLang = 'de' | 'es';
let current: UiLang = 'de';
export const setUiLang = (l: UiLang) => { current = l; if (typeof document !== 'undefined') { document.documentElement.lang = l; document.documentElement.setAttribute('translate', 'no'); } };
export const uiLang = () => current;

export function tr(s: string, v?: Record<string, string | number>, lang: UiLang = current): string {
  let out = lang === 'es' ? ES[s] ?? s : s;
  if (v) out = out.replace(/\{(\w+)\}/g, (_, k: string) => String(v[k] ?? ''));
  return out;
}
export type T = typeof tr;
/** Datumsformat passend zur Sprache */
export const locale = () => (current === 'es' ? 'es-ES' : 'de-DE');

/** Aufgabenstellungen aus den Inhalten: häufige deutsche Formeln auf Spanisch */
const PROMPTS: [RegExp, string][] = [
  [/^Ordne zu\.?$/, 'Relaciona.'], [/^Ordne Ausdruck und Bedeutung zu\.?$/, 'Relaciona cada expresión con su significado.'],
  [/^Ordne (.+) zu\.?$/, 'Relaciona: $1.'],
  [/^Sprich nach\.?$/, 'Repite.'], [/^Sprich den Satz nach\.?$/, 'Repite la frase.'], [/^Sprich den Satz nach \(Shadowing\)\.?$/, 'Repite la frase (shadowing).'],
  [/^Sprich frei nach und achte auf den Rhythmus\.?$/, 'Repite libremente y fíjate en el ritmo.'],
  [/^„(.+)“ bedeutet …$/, '«$1» significa…'], [/^„(.+)“ bedeutet hier …$/, '«$1» significa aquí…'], [/^„(.+)“ ist …$/, '«$1» es…'],
  [/^„(.+)“ drückt aus …$/, '«$1» expresa…'], [/^„(.+)“ entspricht …$/, '«$1» equivale a…'], [/^„(.+)“ leitet ein …$/, '«$1» introduce…'],
  [/^„(.+)“ – Welche Technik wird verwendet\?$/, '«$1» – ¿Qué técnica se usa?'],
  [/^Welches Wort ist das Gegenteil von „(.+)“\?$/, '¿Qué palabra es lo contrario de «$1»?'],
  [/^Welcher Satz ist (normgerecht|stilistisch korrekt)\?$/, '¿Qué frase es correcta?'], [/^Welcher Ausdruck ist formeller\?$/, '¿Qué expresión es más formal?'],
  [/^Welche Form ist Voseo\?$/, '¿Qué forma es voseo?'], [/^Wie sagst du „(.+)“\?$/, '¿Cómo dices «$1»?'],
  [/^Wo liegt die Betonung bei „(.+)“\?$/, '¿Dónde está el acento en «$1»?'], [/^Imperativ von „(.+)“ \((.+)\):$/, 'Imperativo de «$1» ($2):'],
  [/^Wähle: (.+)$/, 'Elige: $1'], [/^Ergänze[: ]*(.*)$/, 'Completa: $1'], [/^Setze ein[: ]*(.*)$/, 'Completa: $1'],
  [/^Welche Zeit\?$/, '¿Qué tiempo verbal?'], [/^Richtig oder falsch\?$/, '¿Verdadero o falso?'],
];
const NOTES: [RegExp, string][] = [
  [/\(Vermutung\)/g, '(suposición)'], [/\(Tatsache\)/g, '(hecho)'], [/\(positiv\)/g, '(afirmativo)'], [/\(negativ\)/g, '(negativo)'],
  [/\(Konzession, Unsicherheit\)/g, '(concesión, duda)'], [/\(Pronomen hinten\)/g, '(pronombre detrás)'], [/\(Wunsch\)/g, '(deseo)'],
  [/\(Plural\)/g, '(plural)'], [/\(Singular\)/g, '(singular)'], [/\(Vergangenheit\)/g, '(pasado)'], [/\(Zukunft\)/g, '(futuro)'],
];
/** Umform-Aufgabe mit festen Wörtern: „Verwende „por““ → Schlüssel „Verwende „{a}““ (zweites Wort {b}) */
export const taskKey = (s: string): [string, Record<string, string>] => { const v: Record<string, string> = {}; let n = 0; return [s.replace(/„([^“]+)“/g, (_, w: string) => { const k = 'abc'[n++]; v[k] = w; return `„{${k}}“`; }), v]; };
export const taskText = (s: string) => tr(...taskKey(s));

export function tp(s: string, lang: UiLang = current): string {
  if (lang !== 'es' || !s) return s;
  const t = s.trim();
  for (const [re, out] of PROMPTS) if (re.test(t)) return t.replace(re, out);
  let o = s;
  for (const [re, out] of NOTES) o = o.replace(re, out);
  return ES[o] ?? o;
}
