/**
 * Verbdaten für den Verbentrainer. Formen werden aus Regeln erzeugt (regelmäßig + Stammwechsel);
 * Unregelmäßiges steht explizit. Reihenfolge der Personen: yo, tú, él/ella/usted, nosotros, vosotros, ellos/ustedes.
 */
export type VerbGroup = 'regular' | 'stem' | 'irregular' | 'reflexive';
export interface Verb {
  inf: string; de: string; group: VerbGroup; unit: number;
  pres: string[]; // ohne Reflexivpronomen
  indef: string[]; // Pretérito indefinido
  impf: string[];  // Pretérito imperfecto
  part: string;   // Partizip Perfekt
  irrPart: boolean; // unregelmäßiges Partizip
  note?: string;
  sc?: SC; // Stammwechsel
}
export const PERSONS = ['yo', 'tú', 'él/ella/usted', 'nosotros/-as', 'vosotros/-as', 'ellos/ellas/ustedes'] as const;
export const REFL = ['me', 'te', 'se', 'nos', 'os', 'se'];

const ENDS = {
  ar: ['o', 'as', 'a', 'amos', 'áis', 'an'],
  er: ['o', 'es', 'e', 'emos', 'éis', 'en'],
  ir: ['o', 'es', 'e', 'imos', 'ís', 'en'],
} as const;
export type SC = 'e>ie' | 'o>ue' | 'e>i' | 'u>ue';
const swap = (stem: string, sc: SC) => {
  const [from, to] = sc.split('>');
  const i = stem.lastIndexOf(from);
  return stem.slice(0, i) + to + stem.slice(i + from.length);
};
function conj(inf: string, sc?: SC, yo?: string): string[] {
  const base = inf.replace(/se$/, '');
  const t = base.slice(-2) as 'ar' | 'er' | 'ir';
  const stem = base.slice(0, -2);
  const e = ENDS[t];
  const out = e.map((end, i) => (sc && ![3, 4].includes(i) ? swap(stem, sc) : stem) + end);
  if (yo) out[0] = yo;
  return out;
}
const partOf = (inf: string) => {
  const b = inf.replace(/se$/, ''); const stem = b.slice(0, -2);
  return stem + (b.endsWith('ar') ? 'ado' : /[aeo]$/.test(stem) ? 'ído' : 'ido');
};

type Spec = [inf: string, de: string, unit: number, opts?: { sc?: SC; yo?: string; forms?: string[]; part?: string; note?: string; group?: VerbGroup }];
const SPECS: Spec[] = [
  // regelmäßig
  ['hablar', 'sprechen', 2], ['estudiar', 'studieren, lernen', 2], ['trabajar', 'arbeiten', 2], ['viajar', 'reisen', 4],
  ['comprar', 'kaufen', 6], ['cenar', 'zu Abend essen', 7], ['desayunar', 'frühstücken', 7], ['bailar', 'tanzen', 4],
  ['cocinar', 'kochen', 7], ['escuchar', 'hören, zuhören', 1], ['llegar', 'ankommen', 7], ['tomar', 'nehmen, trinken', 6],
  ['visitar', 'besuchen', 8], ['necesitar', 'brauchen', 6], ['organizar', 'organisieren', 2],
  ['comer', 'essen', 2], ['beber', 'trinken', 2], ['leer', 'lesen', 2], ['aprender', 'lernen', 2], ['vender', 'verkaufen', 2],
  ['correr', 'laufen, rennen', 8], ['vivir', 'wohnen, leben', 1], ['escribir', 'schreiben', 2, { part: 'escrito' }], ['abrir', 'öffnen', 7, { part: 'abierto' }],
  ['compartir', 'teilen', 3], ['subir', 'hinaufgehen, steigen', 5],
  // Stammwechsler
  ['querer', 'wollen, lieben', 2, { sc: 'e>ie' }], ['preferir', 'bevorzugen', 4, { sc: 'e>ie' }], ['empezar', 'beginnen', 7, { sc: 'e>ie' }],
  ['cerrar', 'schließen', 7, { sc: 'e>ie' }], ['pensar', 'denken', 7, { sc: 'e>ie' }],
  ['volver', 'zurückkehren', 7, { sc: 'o>ue', part: 'vuelto' }], ['poder', 'können', 8, { sc: 'o>ue' }], ['dormir', 'schlafen', 7, { sc: 'o>ue' }],
  ['almorzar', 'zu Mittag essen', 7, { sc: 'o>ue' }], ['encontrar', 'finden', 5, { sc: 'o>ue' }], ['costar', 'kosten', 6, { sc: 'o>ue' }],
  ['jugar', 'spielen', 7, { sc: 'u>ue' }], ['pedir', 'bitten, bestellen', 7, { sc: 'e>i' }], ['repetir', 'wiederholen', 7, { sc: 'e>i' }],
  ['seguir', 'folgen, weitergehen', 5, { sc: 'e>i', yo: 'sigo' }],
  // -g- / -zco
  ['hacer', 'machen, tun', 7, { yo: 'hago', part: 'hecho' }], ['poner', 'stellen, legen', 7, { yo: 'pongo', part: 'puesto' }],
  ['salir', 'ausgehen, verlassen', 7, { yo: 'salgo' }], ['traer', 'bringen', 7, { yo: 'traigo' }],
  ['decir', 'sagen', 7, { sc: 'e>i', yo: 'digo', part: 'dicho' }], ['conocer', 'kennen', 6, { yo: 'conozco' }],
  ['tener', 'haben', 1, { forms: ['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen'] }],
  ['venir', 'kommen', 7, { forms: ['vengo', 'vienes', 'viene', 'venimos', 'venís', 'vienen'] }],
  // ganz unregelmäßig
  ['ser', 'sein', 1, { forms: ['soy', 'eres', 'es', 'somos', 'sois', 'son'], part: 'sido' }],
  ['estar', 'sein (Zustand/Ort)', 3, { forms: ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'] }],
  ['ir', 'gehen, fahren', 5, { forms: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'], part: 'ido' }],
  ['saber', 'wissen, können', 8, { forms: ['sé', 'sabes', 'sabe', 'sabemos', 'sabéis', 'saben'] }],
  ['ver', 'sehen', 7, { forms: ['veo', 'ves', 've', 'vemos', 'veis', 'ven'], part: 'visto' }],
  ['dar', 'geben', 6, { forms: ['doy', 'das', 'da', 'damos', 'dais', 'dan'] }],
  ['romper', 'zerbrechen', 8, { part: 'roto' }],
  // reflexiv
  ['llamarse', 'heißen', 1], ['dedicarse', 'sich beschäftigen mit', 2, { yo: 'dedico' }], ['levantarse', 'aufstehen', 7], ['ducharse', 'duschen', 7],
  ['bañarse', 'baden', 8], ['relajarse', 'sich entspannen', 7],
  ['acostarse', 'schlafen gehen', 7, { sc: 'o>ue' }], ['despertarse', 'aufwachen', 7, { sc: 'e>ie' }], ['vestirse', 'sich anziehen', 7, { sc: 'e>i' }],
  ['irse', 'weggehen', 7, { forms: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'], part: 'ido' }],
];

const groupOf = (inf: string, o: Spec[3]): VerbGroup => o?.group ?? (inf.endsWith('se') ? 'reflexive' : o?.forms ? 'irregular' : o?.sc ? 'stem' : o?.yo ? 'irregular' : 'regular');

/** Unregelmäßiges Indefinido (ohne Reflexivpronomen). */
const stemEnd = ['e', 'iste', 'o', 'imos', 'isteis', 'ieron'];
const withStem = (s: string, jEnd = false) => stemEnd.map((e, i) => s + (jEnd && i === 5 ? 'eron' : e));
const IND_IRR: Record<string, string[]> = {
  ser: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'], ir: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'], irse: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
  dar: ['di', 'diste', 'dio', 'dimos', 'disteis', 'dieron'], ver: ['vi', 'viste', 'vio', 'vimos', 'visteis', 'vieron'],
  estar: withStem('estuv'), tener: withStem('tuv'), poder: withStem('pud'), poner: withStem('pus'), saber: withStem('sup'),
  querer: withStem('quis'), venir: withStem('vin'), hacer: ['hice', 'hiciste', 'hizo', 'hicimos', 'hicisteis', 'hicieron'],
  decir: withStem('dij', true), traer: withStem('traj', true),
};
function indef(inf: string, sc?: SC): string[] {
  const base = inf.replace(/se$/, '');
  if (IND_IRR[inf] ?? IND_IRR[base]) return IND_IRR[inf] ?? IND_IRR[base];
  const t = base.slice(-2) as 'ar' | 'er' | 'ir';
  const stem = base.slice(0, -2);
  if (t === 'ar') {
    const yoStem = /car$/.test(base) ? stem.slice(0, -1) + 'qu' : /gar$/.test(base) ? stem + 'u' : /zar$/.test(base) ? stem.slice(0, -1) + 'c' : stem;
    return [yoStem + 'é', stem + 'aste', stem + 'ó', stem + 'amos', stem + 'asteis', stem + 'aron'];
  }
  if (/[aeo]$/.test(stem)) return [stem + 'í', stem + 'íste', stem + 'yó', stem + 'ímos', stem + 'ísteis', stem + 'yeron']; // leer → leyó
  // -ir mit Stammwechsel: 3. Person e→i / o→u (pedir → pidió, dormir → durmió, preferir → prefirió)
  const third = t === 'ir' && sc ? (sc === 'o>ue' ? swap(stem, 'o>ue').replace('ue', 'u') : sc === 'e>ie' ? swap(stem, 'e>ie').replace('ie', 'i') : swap(stem, 'e>i')) : stem;
  return ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'].map((end, i) => (i === 2 || i === 5 ? third : stem) + end);
}
const IMPF_IRR: Record<string, string[]> = {
  ser: ['era', 'eras', 'era', 'éramos', 'erais', 'eran'], ir: ['iba', 'ibas', 'iba', 'íbamos', 'ibais', 'iban'], irse: ['iba', 'ibas', 'iba', 'íbamos', 'ibais', 'iban'],
  ver: ['veía', 'veías', 'veía', 'veíamos', 'veíais', 'veían'],
};
function impf(inf: string): string[] {
  const base = inf.replace(/se$/, '');
  if (IMPF_IRR[inf] || IMPF_IRR[base]) return IMPF_IRR[inf] ?? IMPF_IRR[base];
  const stem = base.slice(0, -2);
  return base.endsWith('ar')
    ? ['aba', 'abas', 'aba', 'ábamos', 'abais', 'aban'].map((e) => stem + e)
    : ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'].map((e) => stem + e);
}

export const VERBS: Verb[] = SPECS.map(([inf, de, unit, o]) => ({
  inf, de, unit, sc: o?.sc, group: groupOf(inf, o), pres: o?.forms ?? conj(inf, o?.sc, o?.yo), indef: indef(inf, o?.sc), impf: impf(inf), part: o?.part ?? partOf(inf), irrPart: !!o?.part, note: o?.note,
}));

export const verbByInf = (inf: string) => VERBS.find((v) => v.inf === inf);
/** Baut ein (als regelmäßig angenommenes) Verb für beliebige Infinitive, z. B. für den Konjugator. */
export function makeVerb(inf: string): Verb | null {
  const known = verbByInf(inf);
  if (known) return known;
  if (!/^[a-zñáéíóú]+(ar|er|ir)(se)?$/.test(inf)) return null;
  return { inf, de: '', unit: 0, group: inf.endsWith('se') ? 'reflexive' : 'regular', pres: conj(inf), indef: indef(inf), impf: impf(inf), part: partOf(inf), irrPart: false, note: 'Regelmäßig gebildet – bei unregelmäßigen Verben bitte prüfen.' };
}
const AUX = ['he', 'has', 'ha', 'hemos', 'habéis', 'han'];
export const GROUP_LABEL: Record<VerbGroup, string> = { regular: 'regelmäßig', stem: 'Stammwechsler', irregular: 'unregelmäßig', reflexive: 'reflexiv' };
export type Tense = 'pres' | 'perf' | 'indef' | 'impf';
export const TENSE_LABEL: Record<Tense, string> = { pres: 'Presente', perf: 'Pretérito perfecto', indef: 'Indefinido', impf: 'Imperfecto' };

/** Vollständige Form inkl. Reflexivpronomen und Hilfsverb (z. B. „me levanto“, „se ha ido“). */
export function form(v: Verb, tense: Tense, person: number): string {
  const refl = v.group === 'reflexive' ? REFL[person] + ' ' : '';
  if (tense === 'pres') return refl + v.pres[person];
  if (tense === 'indef') return refl + v.indef[person];
  if (tense === 'impf') return refl + v.impf[person];
  return `${refl}${AUX[person]} ${v.part}`;
}
