/**
 * Offline-Textprüfung für eigene Texte: Akzente, typische Rechtschreib- und
 * Zeichensetzungsfehler, Stil-Statistik. Bewusst vorsichtig – gemeldet wird
 * nur, was sicher falsch ist (oder als Hinweis markiert).
 */
import { GRAMMAR } from '../content/grammar';
import { READINGS } from '../content/reading';
import { TENSES } from '../content/tenses';
import { VERBS } from '../content/verbs';
import { VOCAB } from '../content/vocab';
import { hasTilde, pluralize, plain, stressClass, tildeReason } from './accent';
import type { Level } from '../types';

export interface Issue {
  start: number; end: number; // Position im Text
  found: string; fix?: string;
  kind: 'akzent' | 'rechtschreibung' | 'zeichen' | 'stil';
  why: string;
  sure: boolean; // false = Hinweis
}

// ---------- Wörterbuch: plain → bekannte Schreibungen ----------
let DICT: Map<string, Set<string>> | null = null;
const WORD = /[a-záéíóúüñ]+/g;
function add(d: Map<string, Set<string>>, w: string) {
  const k = plain(w);
  let s = d.get(k); if (!s) d.set(k, (s = new Set()));
  s.add(w);
}
export function dict(): Map<string, Set<string>> {
  if (DICT) return DICT;
  const d = new Map<string, Set<string>>();
  const addText = (t: string) => { for (const m of t.toLowerCase().matchAll(WORD)) add(d, m[0]); };
  for (const v of VOCAB) {
    addText(v.es); if (v.example) addText(v.example);
    const base = v.es.replace(/\(.*?\)|,.*$|^(el|la|los|las) /g, '').trim().toLowerCase();
    if (/^[a-záéíóúüñ]+$/.test(base)) {
      if (v.pos === 'n' || !v.pos) add(d, pluralize(base));
      if (v.pos === 'adj' || /o$/.test(base)) {
        const fem = base.replace(/o$/, 'a');
        add(d, fem); add(d, pluralize(fem)); add(d, (/o$/.test(base) ? fem : base) + 'mente');
      }
    }
  }
  for (const r of READINGS) r.paragraphs.forEach(addText);
  for (const g of GRAMMAR) g.sections.forEach((s) => s.examples?.forEach((e) => addText(e.es)));
  for (const v of VERBS) for (const t of TENSES) for (const p of t.forms(v)) for (const f of p) f.split(/\s+/).forEach((w) => add(d, w.toLowerCase()));
  // Funktionswörter (beide Schreibungen sind gültig → nie „Tilde fehlt“)
  'el él tu tú mi mí si sí se sé de dé te té mas más aun aún solo que qué como cómo donde dónde cuando cuándo quien quién quienes quiénes cual cuál cuales cuáles cuanto cuánto cuanta cuánta cuantos cuántos cuantas cuántas este esta esto ese esa eso aquel aquella porque porqué'.split(' ').forEach((w) => add(d, w));
  DICT = d;
  return d;
}

const INTERROG: Record<string, string> = { que: 'qué', como: 'cómo', donde: 'dónde', adonde: 'adónde', cuando: 'cuándo', quien: 'quién', quienes: 'quiénes', cual: 'cuál', cuales: 'cuáles', cuanto: 'cuánto', cuanta: 'cuánta', cuantos: 'cuántos', cuantas: 'cuántas' };
const OLD_TILDE: Record<string, string> = { 'fué': 'fue', 'fuí': 'fui', 'dió': 'dio', 'vió': 'vio', 'dí': 'di', 'ví': 'vi', 'guión': 'guion', 'guiónes': 'guiones', 'rió': 'rio', 'lió': 'lio', 'crié': 'crie', 'truhán': 'truhan', 'ión': 'ion', 'pié': 'pie', 'fé': 'fe', 'tí': 'ti', 'ésto': 'esto', 'éso': 'eso', 'aquéllo': 'aquello' };
const DAYS_MONTHS = /^(Lunes|Martes|Miércoles|Jueves|Viernes|Sábado|Domingo|Enero|Febrero|Marzo|Abril|Mayo|Junio|Julio|Agosto|Septiembre|Setiembre|Octubre|Noviembre|Diciembre)$/;
const ESTAR_NEXT = /^(bien|mal|aquí|allí|ahí|allá|cerca|lejos|cansad[oa]s?|enferm[oa]s?|content[oa]s?|list[oa]s?|segur[oa]s?|abiert[oa]s?|cerrad[oa]s?|preocupad[oa]s?|ocupad[oa]s?|nervios[oa]s?)$/;
const keepCase = (orig: string, fix: string) => (orig[0] === orig[0].toUpperCase() ? fix[0].toUpperCase() + fix.slice(1) : fix);

export function checkText(text: string): Issue[] {
  const d = dict();
  const out: Issue[] = [];
  const toks = [...text.matchAll(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g)].map((m) => ({ w: m[0], lw: m[0].toLowerCase(), s: m.index!, e: m.index! + m[0].length }));
  const before = (i: number) => text.slice(i > 0 ? toks[i - 1].e : 0, toks[i].s);
  const flagged = new Set<number>();
  const push = (i: number, x: Omit<Issue, 'start' | 'end' | 'found'>) => { if (flagged.has(i)) return; flagged.add(i); out.push({ start: toks[i].s, end: toks[i].e, found: toks[i].w, ...x }); };

  toks.forEach((t, i) => {
    const pre = before(i), next = toks[i + 1];
    const between = next ? text.slice(t.e, next.s) : text.slice(t.e);
    // 1) veraltete Tilden (RAE 2010)
    if (OLD_TILDE[t.lw]) return push(i, { fix: keepCase(t.w, OLD_TILDE[t.lw]), kind: 'akzent', sure: true, why: 'Einsilbige Wörter bekommen keine Tilde (Ausnahme: diakritische Tilde wie tú/té/sé). Seit 2010 auch fue, dio, vio, guion.' });
    if (t.lw === 'sólo') return push(i, { fix: keepCase(t.w, 'solo'), kind: 'akzent', sure: false, why: 'RAE-Empfehlung seit 2010: solo immer ohne Tilde (nur bei echter Mehrdeutigkeit erlaubt).' });
    if (/^(éste|ésta|éstos|éstas|ése|ésa|ésos|ésas|aquél|aquélla|aquéllos|aquéllas)$/.test(t.lw)) return push(i, { fix: keepCase(t.w, plain(t.w)), kind: 'akzent', sure: false, why: 'Demonstrativpronomen werden seit 2010 ohne Tilde geschrieben.' });
    // 2) Fragewörter direkt nach ¿ / ¡ (auch „por que“)
    if (/[¿¡]\s*$/.test(pre) && INTERROG[t.lw]) return push(i, { fix: keepCase(t.w, INTERROG[t.lw]), kind: 'akzent', sure: true, why: 'Frage- und Ausrufewörter tragen immer eine Tilde.' });
    if (/[¿]\s*$/.test(pre) && t.lw === 'porque') return push(i, { fix: keepCase(t.w, 'por qué'), kind: 'akzent', sure: true, why: '¿Por qué …? = warum (Frage, getrennt + Tilde); porque = weil.' });
    if (/[¿¡]\s*$/.test(pre) && t.lw === 'por' && next && next.lw === 'que') { flagged.add(i); return push(i + 1, { fix: 'qué', kind: 'akzent', sure: true, why: '¿Por qué …? – das qué der Frage trägt eine Tilde.' }); }
    // 3) a el / de el
    if ((t.lw === 'a' || t.lw === 'de') && next && next.w === 'el' && /^\s+$/.test(between)) {
      out.push({ start: t.s, end: next.e, found: `${t.w} el`, fix: t.lw === 'a' ? keepCase(t.w, 'al') : keepCase(t.w, 'del'), kind: 'rechtschreibung', sure: true, why: 'a + el → al, de + el → del (nicht bei Eigennamen wie „El Salvador“ oder bei él).' });
      flagged.add(i); flagged.add(i + 1); return;
    }
    // 4) esta + bien/mal/aquí … → está
    if (t.lw === 'esta' && next && ESTAR_NEXT.test(next.lw)) return push(i, { fix: keepCase(t.w, 'está'), kind: 'akzent', sure: true, why: 'Verb estar: está (Tilde). esta = diese.' });
    // 5) para mi / a mi / de mi am Satz-/Teilsatzende → mí
    if (t.lw === 'mi' && i > 0 && /^(para|a|de|por|sin|con|en|sobre|hacia|ante|contra|según)$/.test(toks[i - 1].lw) && (!next || /^\s*[.,;:!?)]/.test(between))) return push(i, { fix: 'mí', kind: 'akzent', sure: true, why: 'Nach Präposition steht das Pronomen mí (mit Tilde); mi = mein.' });
    if (t.lw === 'tu' && /^\s*[.,;:!?]/.test(between) && i > 0 && /^(y|que|eres|tú|o|como)$/.test(toks[i - 1].lw)) return push(i, { fix: 'tú', kind: 'akzent', sure: false, why: 'Am Satzende ist meist das Pronomen tú (du) gemeint; tu = dein.' });
    // 6) Wochentage/Monate klein (nicht am Satzanfang)
    if (DAYS_MONTHS.test(t.w) && !/(^|[.!?¿¡:\n])$/.test(text.slice(0, t.s).trimEnd())) return push(i, { fix: t.lw, kind: 'rechtschreibung', sure: true, why: 'Wochentage und Monate schreibt man auf Spanisch klein.' });
    // 7) Wort mit falscher / fehlender Tilde laut Wörterbuch
    const known = d.get(plain(t.lw));
    if (known && !known.has(t.lw) && t.lw.length > 1) {
      const c = [...known];
      // könnte auch eine (hier unbekannte) Verbform sein: práctica/practica, terminó/termino
      const verbish = c.length === 1 && !hasTilde(t.lw) && (stressClass(c[0]) === 'esdrújula' || /[óé]$/.test(c[0])) && ['ar', 'er', 'ir'].some((x) => d.has(t.lw.replace(/(o|a|as|an|e|es|en)$/, '') + x));
      if (verbish) return push(i, { fix: keepCase(t.w, c[0]), kind: 'akzent', sure: false, why: `Als Nomen/Adjektiv bzw. Vergangenheit: ${c[0]} (${tildeReason(c[0])}) – als Präsens-Verbform ist ${t.lw} richtig.` });
      if (c.length === 1) return push(i, { fix: keepCase(t.w, c[0]), kind: 'akzent', sure: true, why: hasTilde(c[0]) ? tildeReason(c[0]) : `Ohne Tilde: ${tildeReason(c[0])}` });
      return push(i, { fix: keepCase(t.w, c[0]), kind: 'akzent', sure: false, why: `So nicht bekannt – gemeint ist wohl: ${c.join(' / ')}.` });
    }
    // 8) Endung -cion/-sion ohne Tilde
    if (!known && /[cs]ion$/.test(t.lw)) return push(i, { fix: keepCase(t.w, t.w.slice(0, -3) + 'ión'), kind: 'akzent', sure: true, why: 'Wörter auf -ción/-sión sind agudas auf -n → Tilde (Plural -ciones ohne).' });
    if (!known && /[cs]iónes$/.test(t.lw)) return push(i, { fix: keepCase(t.w, t.w.slice(0, -5) + 'iones'), kind: 'akzent', sure: true, why: 'Im Plural wird -ciones zur llana auf -s → keine Tilde.' });
    // 9) doppeltes Wort
    if (next && next.lw === t.lw && /^\s+$/.test(between) && !/^(que|no|muy|ya|sí|si)$/.test(t.lw)) push(i + 1, { fix: '', kind: 'stil', sure: false, why: 'Wort doppelt?' });
  });

  // Satzzeichen: ¿ … ? und ¡ … !
  const sents = text.split(/(?<=[.!?…])\s+|\n+/);
  let pos = 0;
  for (const s of sents) {
    const st = text.indexOf(s, pos); pos = st + s.length;
    const tr = s.trim();
    if (!tr) continue;
    const qi = tr.indexOf('?'), ei = tr.indexOf('!');
    const lead = s.length - s.trimStart().length;
    if (qi >= 0 && !tr.slice(0, qi).includes('¿')) out.push({ start: st + lead + qi, end: st + lead + qi + 1, found: '?', kind: 'zeichen', sure: true, why: 'Zu diesem ? fehlt das öffnende ¿ – es steht dort, wo die Frage beginnt (auch mitten im Satz: „Hola, ¿cómo estás?“).' });
    if (ei >= 0 && !tr.slice(0, ei).includes('¡')) out.push({ start: st + lead + ei, end: st + lead + ei + 1, found: '!', kind: 'zeichen', sure: true, why: 'Zu diesem ! fehlt das öffnende ¡ („¡Qué bien!“).' });
    if (/^[a-záéíóúñ]/.test(tr) && st > 0 && /[.!?]\s*$/.test(text.slice(0, st))) out.push({ start: st, end: st + 1, found: tr[0], fix: tr[0].toUpperCase(), kind: 'rechtschreibung', sure: true, why: 'Satzanfang groß schreiben.' });
  }
  for (const m of text.matchAll(/ +([,.;:!?])/g)) out.push({ start: m.index!, end: m.index! + m[0].length, found: m[0], fix: m[1], kind: 'zeichen', sure: true, why: 'Kein Leerzeichen vor Satzzeichen.' });
  return out.sort((a, b) => a.start - b.start);
}

/** Korrektur übernehmen */
export function applyFix(text: string, is: Issue): string {
  return is.fix === undefined ? text : text.slice(0, is.start) + is.fix + text.slice(is.end);
}

// ---------- Stil-Statistik ----------
const CONNECTORS: [Level, string[]][] = [
  ['A1', ['y', 'pero', 'también', 'porque', 'o']],
  ['A2', ['primero', 'después', 'luego', 'entonces', 'al final', 'cuando', 'además']],
  ['B1', ['sin embargo', 'por eso', 'aunque', 'mientras', 'en cambio', 'por un lado', 'por otro lado', 'en mi opinión', 'por ejemplo', 'ya que']],
  ['B2', ['no obstante', 'por lo tanto', 'puesto que', 'a pesar de', 'en primer lugar', 'en conclusión', 'es decir', 'de hecho', 'con respecto a', 'siempre que']],
  ['C1', ['asimismo', 'por consiguiente', 'dado que', 'en definitiva', 'cabe destacar', 'si bien', 'en lo que respecta a', 'no solo', 'así pues']],
  ['C2', ['ahora bien', 'de ahí que', 'en aras de', 'a tenor de', 'sea como fuere', 'huelga decir', 'en suma', 'máxime cuando']],
];
export interface Stats { words: number; sentences: number; avgLen: number; variety: number; connectors: string[]; suggest: string[] }
export function textStats(text: string, level: Level): Stats {
  const ws = (text.toLowerCase().match(/[a-záéíóúüñ]+/g) ?? []);
  const sentences = text.split(/[.!?…]+/).filter((s) => s.trim().split(/\s+/).length > 1).length;
  const lc = ` ${text.toLowerCase().replace(/[^a-záéíóúüñ ]+/g, ' ').replace(/\s+/g, ' ')} `;
  const rank = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].indexOf(level);
  const all = CONNECTORS.flatMap(([, c]) => c);
  const connectors = all.filter((c) => lc.includes(` ${c} `));
  const suggest = CONNECTORS.filter(([l]) => { const r = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].indexOf(l); return r <= rank && r >= rank - 1; }).flatMap(([, c]) => c).filter((c) => !connectors.includes(c)).slice(0, 8);
  const content = ws.filter((w) => w.length > 3);
  return { words: ws.length, sentences, avgLen: sentences ? Math.round(ws.length / sentences) : ws.length, variety: content.length ? Math.round((new Set(content).size / content.length) * 100) : 0, connectors, suggest };
}
