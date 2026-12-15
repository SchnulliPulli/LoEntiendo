import { REFL, type Verb } from './verbs';

/** Vollständige Konjugation für den Konjugator (Nachschlagen). Formen ohne Reflexivpronomen, das wird bei der Anzeige ergänzt. */
const base = (v: Verb) => v.inf.replace(/se$/, '');
const typ = (v: Verb) => base(v).slice(-2) as 'ar' | 'er' | 'ir';
const stemOf = (v: Verb) => base(v).slice(0, -2);
const lastReplace = (s: string, a: string, b: string) => { const i = s.lastIndexOf(a); return i < 0 ? s : s.slice(0, i) + b + s.slice(i + a.length); };

const SUBJ_IRR: Record<string, string[]> = {
  ser: ['sea', 'seas', 'sea', 'seamos', 'seáis', 'sean'], estar: ['esté', 'estés', 'esté', 'estemos', 'estéis', 'estén'],
  ir: ['vaya', 'vayas', 'vaya', 'vayamos', 'vayáis', 'vayan'], saber: ['sepa', 'sepas', 'sepa', 'sepamos', 'sepáis', 'sepan'],
  dar: ['dé', 'des', 'dé', 'demos', 'deis', 'den'], haber: ['haya', 'hayas', 'haya', 'hayamos', 'hayáis', 'hayan'],
};
export function subjPres(v: Verb): string[] {
  const b = base(v);
  if (SUBJ_IRR[b]) return SUBJ_IRR[b];
  const t = typ(v), stem = stemOf(v);
  const yo = v.pres[0];
  const S = yo.endsWith('o') ? yo.slice(0, -1) : stem;
  const fix = (s: string) => (t === 'ar' ? s.replace(/c$/, 'qu').replace(/g$/, 'gu').replace(/z$/, 'c') : s);
  const nos = v.sc === 'e>i' ? S : v.sc ? (t === 'ir' ? (v.sc === 'o>ue' ? lastReplace(stem, 'o', 'u') : lastReplace(stem, 'e', 'i')) : stem) : S;
  const ends = t === 'ar' ? ['e', 'es', 'e', 'emos', 'éis', 'en'] : ['a', 'as', 'a', 'amos', 'áis', 'an'];
  return ends.map((e, i) => fix(i === 3 || i === 4 ? nos : S) + e);
}
export function subjImpf(v: Verb): string[] {
  const b = v.indef[5].replace(/ron$/, '');
  const acc = b.slice(0, -1) + ({ a: 'á', e: 'é' } as Record<string, string>)[b.slice(-1)];
  return [b + 'ra', b + 'ras', b + 'ra', acc + 'ramos', b + 'rais', b + 'ran'];
}
const FUT_IRR: Record<string, string> = { tener: 'tendr', poner: 'pondr', salir: 'saldr', venir: 'vendr', poder: 'podr', saber: 'sabr', haber: 'habr', querer: 'querr', decir: 'dir', hacer: 'har', caber: 'cabr', valer: 'valdr' };
const futStem = (v: Verb) => FUT_IRR[base(v)] ?? base(v);
export const futuro = (v: Verb) => ['é', 'ás', 'á', 'emos', 'éis', 'án'].map((e) => futStem(v) + e);
export const condicional = (v: Verb) => ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'].map((e) => futStem(v) + e);

const GER_IRR: Record<string, string> = { ir: 'yendo', poder: 'pudiendo', decir: 'diciendo', venir: 'viniendo' };
export function gerundio(v: Verb): string {
  const b = base(v), t = typ(v), stem = stemOf(v);
  let g = GER_IRR[b];
  if (!g) {
    if (t === 'ar') g = stem + 'ando';
    else if (/[aeo]$/.test(stem)) g = stem + 'yendo';
    else if (t === 'ir' && v.sc) g = (v.sc === 'o>ue' ? lastReplace(stem, 'o', 'u') : lastReplace(stem, 'e', 'i')) + 'iendo';
    else g = stem + 'iendo';
  }
  return v.group === 'reflexive' ? g.replace(/ando$/, 'ándo').replace(/iendo$/, 'iéndo').replace(/yendo$/, 'yéndo') + 'se' : g;
}
const IMP_TU: Record<string, string> = { ser: 'sé', ir: 've', tener: 'ten', poner: 'pon', venir: 'ven', salir: 'sal', hacer: 'haz', decir: 'di' };
/** Imperativ (nur nicht-reflexive Verben): [Person, bejaht, verneint] */
export function imperativo(v: Verb): [string, string, string][] | null {
  if (v.group === 'reflexive') return null;
  const s = subjPres(v), b = base(v);
  return [
    ['tú', IMP_TU[b] ?? v.pres[2], `no ${s[1]}`], ['usted', s[2], `no ${s[2]}`], ['nosotros', s[3], `no ${s[3]}`],
    ['vosotros', b.slice(0, -1) + 'd', `no ${s[4]}`], ['ustedes', s[5], `no ${s[5]}`],
  ];
}

const AUX: Record<string, string[]> = {
  'Pretérito perfecto': ['he', 'has', 'ha', 'hemos', 'habéis', 'han'],
  Pluscuamperfecto: ['había', 'habías', 'había', 'habíamos', 'habíais', 'habían'],
  'Futuro perfecto': ['habré', 'habrás', 'habrá', 'habremos', 'habréis', 'habrán'],
  'Condicional perfecto': ['habría', 'habrías', 'habría', 'habríamos', 'habríais', 'habrían'],
  'Subjuntivo perfecto': ['haya', 'hayas', 'haya', 'hayamos', 'hayáis', 'hayan'],
  'Subjuntivo pluscuamperfecto': ['hubiera', 'hubieras', 'hubiera', 'hubiéramos', 'hubierais', 'hubieran'],
};

export interface TenseTable { name: string; mood: 'Indicativo' | 'Subjuntivo' | 'Zusammengesetzt'; level: string; forms: string[] }
export function conjugateAll(v: Verb): TenseTable[] {
  const r = (fs: string[]) => (v.group === 'reflexive' ? fs.map((f, i) => `${REFL[i]} ${f}`) : fs);
  return [
    { name: 'Presente', mood: 'Indicativo', level: 'A1', forms: r(v.pres) },
    { name: 'Pretérito indefinido', mood: 'Indicativo', level: 'A2', forms: r(v.indef) },
    { name: 'Pretérito imperfecto', mood: 'Indicativo', level: 'A2', forms: r(v.impf) },
    { name: 'Futuro simple', mood: 'Indicativo', level: 'B1', forms: r(futuro(v)) },
    { name: 'Condicional', mood: 'Indicativo', level: 'B1', forms: r(condicional(v)) },
    { name: 'Subjuntivo presente', mood: 'Subjuntivo', level: 'B1', forms: r(subjPres(v)) },
    { name: 'Subjuntivo imperfecto', mood: 'Subjuntivo', level: 'B2', forms: r(subjImpf(v)) },
    ...Object.entries(AUX).map(([name, aux]) => ({ name, mood: 'Zusammengesetzt' as const, level: name === 'Pretérito perfecto' ? 'A1' : name.startsWith('Plus') ? 'B1' : 'B2', forms: r(aux.map((a) => `${a} ${v.part}`)) })),
  ];
}
