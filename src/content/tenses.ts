import type { Level } from '../types';
import { condicional, futuro, gerundio, subjImpf, subjPres } from './conjugate';
import { attach } from '../lib/accent';
import { REFL, type Verb } from './verbs';

/** Alle Modi und Zeiten für den Verbentrainer. forms() liefert pro Person (0–5) die akzeptierten Lösungen; [] = gibt es nicht. */
export type Mood = 'Indicativo' | 'Subjuntivo' | 'Imperativo' | 'Formas no personales';
export interface TenseDef { id: string; label: string; short: string; mood: Mood; level: Level; single?: boolean; forms: (v: Verb) => string[][] }

const base = (v: Verb) => v.inf.replace(/se$/, '');
const refl = (v: Verb) => v.group === 'reflexive';
const withPron = (v: Verb, fs: string[]) => fs.map((f, i) => (refl(v) ? `${REFL[i]} ${f}` : f));
const one = (fs: string[]) => fs.map((f) => [f]);
const compound = (aux: string[]) => (v: Verb) => one(withPron(v, aux.map((a) => `${a} ${v.part}`)));

const ra2se = (f: string) => f.replace(/ra(s|mos|is|n)?$/, 'se$1');
const ra2re = (f: string) => f.replace(/ra(s|mos|is|n)?$/, 're$1');

const IMP_TU: Record<string, string> = { ser: 'sé', ir: 've', tener: 'ten', poner: 'pon', venir: 'ven', salir: 'sal', hacer: 'haz', decir: 'di' };
const PRON_IMP = ['', 'te', 'se', 'nos', 'os', 'se'];
/** Bejahter Imperativ (tú, usted, nosotros, vosotros, ustedes), bei reflexiven Verben mit angehängtem Pronomen und richtiger Tilde */
export function impAfirmativo(v: Verb): string[] {
  const b = base(v), s = subjPres(v);
  const plainForms = ['', IMP_TU[b] ?? v.pres[2], s[2], s[3], b === 'ir' ? 'id' : b.slice(0, -1) + 'd', s[5]];
  if (!refl(v)) return plainForms;
  return plainForms.map((f, i) => (i === 0 ? '' : b === 'ir' && i === 3 ? 'vámonos' : attach(f, PRON_IMP[i])));
}
export function impNegativo(v: Verb): string[] {
  const s = subjPres(v);
  return s.map((f, i) => (i === 0 ? '' : `no ${refl(v) ? PRON_IMP[i] + ' ' : ''}${f}`));
}

const AUX = {
  perf: ['he', 'has', 'ha', 'hemos', 'habéis', 'han'],
  plus: ['había', 'habías', 'había', 'habíamos', 'habíais', 'habían'],
  ant: ['hube', 'hubiste', 'hubo', 'hubimos', 'hubisteis', 'hubieron'],
  futperf: ['habré', 'habrás', 'habrá', 'habremos', 'habréis', 'habrán'],
  condperf: ['habría', 'habrías', 'habría', 'habríamos', 'habríais', 'habrían'],
  sperf: ['haya', 'hayas', 'haya', 'hayamos', 'hayáis', 'hayan'],
  splusRa: ['hubiera', 'hubieras', 'hubiera', 'hubiéramos', 'hubierais', 'hubieran'],
};

export const TENSES: TenseDef[] = [
  // Indicativo
  { id: 'pres', label: 'Presente', short: 'Pres.', mood: 'Indicativo', level: 'A1', forms: (v) => one(withPron(v, v.pres)) },
  { id: 'perf', label: 'Pretérito perfecto', short: 'Perf.', mood: 'Indicativo', level: 'A1', forms: compound(AUX.perf) },
  { id: 'indef', label: 'Pretérito indefinido', short: 'Indef.', mood: 'Indicativo', level: 'A2', forms: (v) => one(withPron(v, v.indef)) },
  { id: 'impf', label: 'Pretérito imperfecto', short: 'Impf.', mood: 'Indicativo', level: 'A2', forms: (v) => one(withPron(v, v.impf)) },
  { id: 'plus', label: 'Pretérito pluscuamperfecto', short: 'Plusq.', mood: 'Indicativo', level: 'B1', forms: compound(AUX.plus) },
  { id: 'fut', label: 'Futuro simple', short: 'Fut. I', mood: 'Indicativo', level: 'B1', forms: (v) => one(withPron(v, futuro(v))) },
  { id: 'futperf', label: 'Futuro perfecto', short: 'Fut. II', mood: 'Indicativo', level: 'B2', forms: compound(AUX.futperf) },
  { id: 'cond', label: 'Condicional simple', short: 'Kond. I', mood: 'Indicativo', level: 'B1', forms: (v) => one(withPron(v, condicional(v))) },
  { id: 'condperf', label: 'Condicional compuesto', short: 'Kond. II', mood: 'Indicativo', level: 'B2', forms: compound(AUX.condperf) },
  { id: 'ant', label: 'Pretérito anterior (literarisch)', short: 'Ant.', mood: 'Indicativo', level: 'C2', forms: compound(AUX.ant) },
  // Subjuntivo
  { id: 'spres', label: 'Presente de subjuntivo', short: 'Subj. Pres.', mood: 'Subjuntivo', level: 'B1', forms: (v) => one(withPron(v, subjPres(v))) },
  { id: 'sperf', label: 'Pretérito perfecto de subjuntivo', short: 'Subj. Perf.', mood: 'Subjuntivo', level: 'B2', forms: compound(AUX.sperf) },
  { id: 'simpf', label: 'Imperfecto de subjuntivo (-ra / -se)', short: 'Subj. Impf.', mood: 'Subjuntivo', level: 'B2', forms: (v) => { const ra = withPron(v, subjImpf(v)), se = withPron(v, subjImpf(v).map(ra2se)); return ra.map((f, i) => [f, se[i]]); } },
  { id: 'splus', label: 'Pluscuamperfecto de subjuntivo', short: 'Subj. Plusq.', mood: 'Subjuntivo', level: 'B2', forms: (v) => { const ra = withPron(v, AUX.splusRa.map((a) => `${a} ${v.part}`)), se = withPron(v, AUX.splusRa.map((a) => `${ra2se(a)} ${v.part}`)); return ra.map((f, i) => [f, se[i]]); } },
  { id: 'sfut', label: 'Futuro de subjuntivo (archaisch, Rechtssprache)', short: 'Subj. Fut.', mood: 'Subjuntivo', level: 'C2', forms: (v) => one(withPron(v, subjImpf(v).map(ra2re))) },
  // Imperativo
  { id: 'impa', label: 'Imperativo afirmativo', short: 'Imp. +', mood: 'Imperativo', level: 'A2', forms: (v) => impAfirmativo(v).map((f) => (f ? [f] : [])) },
  { id: 'impn', label: 'Imperativo negativo', short: 'Imp. –', mood: 'Imperativo', level: 'B1', forms: (v) => impNegativo(v).map((f) => (f ? [f] : [])) },
  // Formas no personales
  { id: 'ger', label: 'Gerundio', short: 'Ger.', mood: 'Formas no personales', level: 'A2', single: true, forms: (v) => [[gerundio(v)], [], [], [], [], []] },
  { id: 'part', label: 'Participio', short: 'Part.', mood: 'Formas no personales', level: 'A2', single: true, forms: (v) => [[v.part], [], [], [], [], []] },
];
export const MOODS: Mood[] = ['Indicativo', 'Subjuntivo', 'Imperativo', 'Formas no personales'];
export const tenseById = (id: string) => TENSES.find((t) => t.id === id);
export const IMP_PERSONS = ['', 'tú', 'usted', 'nosotros/-as', 'vosotros/-as', 'ustedes'];
