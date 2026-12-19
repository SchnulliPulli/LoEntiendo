import { keepFocus } from '../lib/keepFocus';
import { useMemo, useRef, useState, type ReactNode } from 'react';
import { TENSES } from '../content/tenses';
import { PERSONS, VERBS } from '../content/verbs';
import { hasTilde, plain, syllables, tildeReason } from '../lib/accent';
import { norm, shuffle, stripAccents } from '../lib/normalize';
import { speak, ttsSupported } from '../lib/speech';
import { getState, strictAccentsFor, useProgress } from '../store';
import { LEVELS, type Level } from '../types';
import { missChoice, missTilde } from './miss';
import { Hud, useCorrection, useCountdown, useFlash, type GameProps } from './kit';
import { sentences, words } from './pool';
import { tr } from '../lib/i18n';
import { tenseGrammar } from '../lib/grammarFor';

const rank = (l: Level) => LEVELS.indexOf(l);
const Missed = ({ items }: { items: string[] }) => items.length ? <div className="missed"><p className="eyebrow">{tr('Zum Wiederholen')}</p>{items.slice(0, 14).map((m, i) => <span key={i} className="chip">{m}</span>)}</div> : null;

// ---------- 1. Tilde-Jagd ----------
interface TItem { word: string; hint: string }
function tildePool(level: Level): TItem[] {
  const ws = words(level, { single: true, minLen: 4, maxLen: 14 }).map((w) => ({ word: w.es.toLowerCase(), hint: w.de }));
  const ts = TENSES.filter((t) => rank(t.level) <= rank(level) && !t.single && t.mood !== 'Imperativo');
  const vf: TItem[] = shuffle(VERBS.filter((v) => v.group !== 'reflexive')).slice(0, 40).map((v) => {
    const t = ts[Math.floor(Math.random() * ts.length)]; const p = Math.floor(Math.random() * 6);
    return { word: t.forms(v)[p][0], hint: `${v.inf} · ${PERSONS[p].split('/')[0]} · ${t.label.replace(/ \(.*\)$/, '')}` };
  }).filter((x) => !x.word.includes(' '));
  // mehrsilbig, ausgewogen mit/ohne Tilde
  const all = [...ws, ...vf].filter((x) => syllables(x.word).length >= 2 && /^[a-zñáéíóúü]+$/.test(x.word));
  const withT = all.filter((x) => hasTilde(x.word)), without = all.filter((x) => !hasTilde(x.word));
  return shuffle([...withT.slice(0, 60), ...without.slice(0, 40)]);
}
export function Tilde({ level, onEnd }: GameProps) {
  const pool = useMemo(() => tildePool(level), [level]);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [last, setLast] = useState<ReactNode>(null);
  const missed = useRef<string[]>([]);
  const { flash, show } = useFlash();
  const s = useRef(score); s.current = score;
  const cor = useCorrection();
  const { left, add } = useCountdown(60, () => onEnd(s.current, <Missed items={missed.current} />), cor.paused);
  const it = pool[i % pool.length];
  const syl = syllables(it.word);
  const right = syl.findIndex((x) => hasTilde(x)); // -1 = keine Tilde
  const answer = (k: number) => {
    if (left === 0 || cor.paused) return;
    if (k === right) { setScore(score + 1); show('ok'); setLast(<span className="ok-text">✓ {it.word}</span>); }
    else { add(-3); show('bad'); missed.current.push(it.word); missTilde(it.word); cor.show(<><b>{it.word}</b> – {tildeReason(it.word)}</>, { ids: it.hint.includes(' · ') ? ['a2-acentos-verbos', 'b1-acentuacion'] : ['b1-acentuacion'] }); setLast(<span><b className="bad-text">✗ {it.word}</b> – {tildeReason(it.word)}</span>); }
    setI(i + 1);
  };
  return (
    <div className={`flashwrap ${flash}`}>
      {cor.node}<Hud time={left} score={score} />
      <div className="card big-q"><small>{tr('Wo gehört die Tilde hin?')}</small>
        <div className="syl-row">{syl.map((x, k) => <button key={k} className="syl" onClick={() => answer(k)}>{plain(x)}</button>)}</div>
        <small className="muted">{it.hint}</small></div>
      <button className="btn wide" onClick={() => answer(-1)}>{tr('Keine Tilde')}</button>
      {last && <p className="small center">{last}</p>}
      <p className="muted small">{tr('Tippe die Silbe an, die eine Tilde bekommt. Falsch kostet 3 Sekunden.')}</p>
    </div>
  );
}

// ---------- Schnelle Auswahl (für ser/estar, por/para, falsche Freunde) ----------
interface CItem { q: string; opts: string[]; a: number; why: string; sub?: string }
function QuickChoice({ items, onEnd, seconds = 60, label, gram }: { items: CItem[]; onEnd: GameProps['onEnd']; seconds?: number; label: string; gram?: string[] }) {
  const pool = useMemo(() => shuffle(items).map((x) => { const o = shuffle(x.opts.map((t, k) => ({ t, ok: k === x.a }))); return { ...x, o }; }), [items]);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [last, setLast] = useState<ReactNode>(null);
  const missed = useRef<string[]>([]);
  const { flash, show } = useFlash();
  const s = useRef(score); s.current = score;
  const cor = useCorrection();
  const { left, add } = useCountdown(seconds, () => onEnd(s.current, <Missed items={missed.current} />), cor.paused);
  const it = pool[i % pool.length];
  const pick = (ok: boolean) => {
    if (left === 0 || cor.paused) return;
    if (ok) { setScore(score + 1); show('ok'); setLast(<span className="ok-text">✓ {it.why}</span>); }
    else { add(-3); show('bad'); missed.current.push(`${it.q.replace('___', it.opts[it.a])}`); missChoice(`gram:${it.q}`, it.q, it.opts, it.a, it.why); cor.show(<><b>{it.opts[it.a]}</b>: {it.why}</>, gram ? { ids: gram } : undefined); setLast(<span className="bad-text">✗ {it.opts[it.a]}: {it.why}</span>); }
    setI(i + 1);
  };
  return (
    <div className={`flashwrap ${flash}`}>
      {cor.node}<Hud time={left} score={score} />
      <div className="card big-q"><small>{label}</small><b>{it.q}</b>{it.sub && <small className="muted">{it.sub}</small>}</div>
      <div className={`options ${it.o.length === 2 ? 'two' : ''}`}>{it.o.map((o) => <button key={o.t} className="opt" onClick={() => pick(o.ok)}>{o.t}</button>)}</div>
      {last && <p className="small center">{last}</p>}
    </div>
  );
}

// ---------- 2. ¿Ser o estar? ----------
const SE: [string, 0 | 1, string, string][] = [
  // [Satz, 0 = ser / 1 = estar, Form, Begründung]
  ['Mi hermana ___ médica.', 0, 'es', 'Beruf → ser'], ['Hoy ___ muy cansado.', 1, 'estoy', 'Zustand → estar'], ['Madrid ___ en el centro de España.', 1, 'está', 'Lage → estar'],
  ['La fiesta ___ en mi casa.', 0, 'es', 'Ereignis findet statt → ser'], ['Nosotros ___ de Alemania.', 0, 'somos', 'Herkunft → ser'], ['La sopa ___ fría.', 1, 'está', 'aktueller Zustand → estar'],
  ['El hielo ___ frío.', 0, 'es', 'Eigenschaft (immer so) → ser'], ['¿Qué hora ___?', 0, 'es', 'Uhrzeit → ser'], ['___ las tres y media.', 0, 'Son', 'Uhrzeit → ser'],
  ['La puerta ___ abierta.', 1, 'está', 'Resultat/Zustand → estar'], ['Este libro ___ de mi abuelo.', 0, 'es', 'Besitz → ser'], ['¿Cómo ___ tu madre? – Bien, gracias.', 1, 'está', 'Befinden → estar'],
  ['Mi novio ___ muy alto.', 0, 'es', 'Aussehen/Eigenschaft → ser'], ['Los niños ___ jugando en el parque.', 1, 'están', 'estar + Gerundio'], ['La mesa ___ de madera.', 0, 'es', 'Material → ser'],
  ['Hoy ___ lunes.', 0, 'es', 'Datum/Tag → ser'], ['Pedro ___ en la oficina.', 1, 'está', 'Ort von Personen → estar'], ['Ana ___ muy lista: siempre saca buenas notas.', 0, 'es', 'ser listo = klug'],
  ['¿___ lista? Nos vamos ya.', 1, 'Estás', 'estar listo = fertig'], ['La manzana ___ verde, todavía no se puede comer.', 1, 'está', 'estar verde = unreif'], ['Mi coche ___ verde.', 0, 'es', 'Farbe als Eigenschaft → ser'],
  ['Mi abuelo ___ muerto desde hace años.', 1, 'está', 'Resultat → estar muerto'], ['El concierto ___ a las nueve.', 0, 'es', 'Zeitpunkt eines Ereignisses → ser'], ['¡Qué guapa ___ hoy!', 1, 'estás', 'subjektiver Eindruck heute → estar'],
  ['Mi jefe ___ aburrido: nunca cuenta nada interesante.', 0, 'es', 'ser aburrido = langweilig'], ['Hoy ___ aburrido, no tengo nada que hacer.', 1, 'estoy', 'estar aburrido = gelangweilt'], ['El pescado ___ muy rico aquí.', 1, 'está', 'Geschmack beim Essen → estar'],
  ['El hombre ___ rico: tiene tres casas.', 0, 'es', 'ser rico = reich'], ['La reunión ___ cancelada.', 1, 'está', 'Resultat (Passiv des Zustands) → estar'], ['Esta ciudad ___ muy bonita.', 0, 'es', 'Eigenschaft → ser'],
  ['Nosotros ___ de vacaciones.', 1, 'estamos', 'estar de vacaciones'], ['Mi prima ___ de camarera este verano.', 1, 'está', 'estar de + Tätigkeit (vorübergehend)'],
];
export function SerEstar({ level, onEnd }: GameProps) {
  const items = useMemo<CItem[]>(() => SE.slice(0, rank(level) < 1 ? 20 : SE.length).map(([q, a, f, why]) => ({ q, opts: ['ser', 'estar'], a, why: `${f} – ${why}` })), [level]);
  return <QuickChoice items={items} onEnd={onEnd} label={tr('ser oder estar?')} gram={['a2-ser-vs-estar', 'a1-ser-estar-tener']} />;
}

// ---------- 3. ¿Por o para? ----------
const PP: [string, 0 | 1, string][] = [
  ['Este regalo es ___ ti.', 1, 'Empfänger → para'], ['Gracias ___ tu ayuda.', 0, 'Grund/Dank → por'], ['Estudio español ___ trabajar en México.', 1, 'Zweck → para'],
  ['Paseamos ___ el parque.', 0, 'durch einen Ort → por'], ['Mañana salgo ___ Madrid.', 1, 'Ziel/Richtung → para'], ['Te llamo ___ teléfono.', 0, 'Mittel → por'],
  ['Necesito el informe ___ el lunes.', 1, 'Frist → para'], ['Vivo aquí ___ dos años.', 0, 'Dauer (veraltend: durante) → por'], ['Lo compré ___ diez euros.', 0, 'Preis/Tausch → por'],
  ['___ mí, es la mejor película del año.', 1, 'Meinung: para mí'], ['El libro fue escrito ___ Cervantes.', 0, 'Urheber im Passiv → por'], ['Voy al súper ___ leche.', 0, 'etwas holen: ir por algo'],
  ['Trabajo ___ una empresa alemana.', 1, 'Arbeitgeber → para'], ['Hoy trabajo ___ mi compañero, que está enfermo.', 0, 'an Stelle von → por'], ['___ ser extranjero, hablas muy bien.', 1, 'Vergleich: para ser …'],
  ['Llegaré ___ la tarde.', 0, 'Tageszeit → por la tarde'], ['Hay una pastilla ___ el dolor de cabeza.', 1, 'Zweck → para'], ['Me preocupo ___ ti.', 0, 'Grund/Sorge → por'],
  ['Pasaré ___ tu casa a las cinco.', 0, 'vorbei an/durch → por'], ['Estamos ___ salir, ¿vienes?', 1, 'estar para = gleich …'], ['Lo hice ___ amor.', 0, 'Motiv → por'],
  ['Cien kilómetros ___ hora.', 0, 'Verteilung → por'], ['¿___ qué estudias tanto? – ___ aprobar.', 1, '¿Para qué? = wozu → para'], ['Lo cancelaron ___ la lluvia.', 0, 'Ursache → por'],
  ['Es demasiado difícil ___ mí.', 1, 'für jdn (Bewertung) → para'], ['___ fin llegamos.', 0, 'Wendung: por fin'], ['Viajamos ___ toda Europa.', 0, 'durch → por'], ['Este tren va ___ Sevilla.', 1, 'Richtung → para'],
];
export function PorPara({ onEnd }: GameProps) {
  const items = useMemo<CItem[]>(() => PP.map(([q, a, why]) => ({ q, opts: ['por', 'para'], a, why })), []);
  return <QuickChoice items={items} onEnd={onEnd} label={tr('por oder para?')} gram={['a2-por-para']} />;
}

// ---------- 4. Falsche Freunde ----------
const FF: [string, string, string, string, string][] = [
  // [spanisch, richtig, Falle, dritte Option, Merksatz]
  ['el gimnasio', 'Fitnessstudio', 'Gymnasium', 'Turnhalle der Uni', 'Gymnasium = el instituto'], ['el mantel', 'Tischdecke', 'Mantel', 'Decke', 'Mantel = el abrigo'],
  ['la tasa', 'Gebühr, Rate', 'Tasse', 'Tasche', 'Tasse = la taza'], ['la taza', 'Tasse', 'Steuer', 'Tasche', 'Steuer = el impuesto / la tasa'], ['el bombero', 'Feuerwehrmann', 'Bomber', 'Bonbonverkäufer', ''],
  ['la bala', 'Kugel (Geschoss)', 'Ball', 'Ballen', 'Ball = la pelota / el balón'], ['el pastel', 'Kuchen', 'Pastellfarbe', 'Pastete', ''], ['largo', 'lang', 'groß', 'breit', 'groß = grande'],
  ['la firma', 'Unterschrift', 'Firma', 'Stempel', 'Firma = la empresa'], ['constipado', 'erkältet', 'verstopft', 'gestresst', 'verstopft = estreñido'], ['el preservativo', 'Kondom', 'Konservierungsstoff', 'Schutzhülle', 'Konservierungsstoff = el conservante'],
  ['el mapa', 'Landkarte', 'Mappe', 'Plan', 'Mappe = la carpeta'], ['la carpeta', 'Mappe, Ordner', 'Teppich', 'Karte', 'Teppich = la alfombra'], ['el éxito', 'Erfolg', 'Ausgang', 'Exil', 'Ausgang = la salida'],
  ['el rato', 'Weile', 'Rat', 'Ratte', 'Rat = el consejo · Ratte = la rata'], ['el chiste', 'Witz', 'Kiste', 'Kirsche', 'Kiste = la caja'], ['la cola', 'Schlange (Warteschlange), Schwanz', 'Cola', 'Kohle', ''],
  ['el coche', 'Auto', 'Kutsche', 'Koch', 'Kutsche = el carruaje'], ['la mesa', 'Tisch', 'Messe', 'Messer', 'Messe = la feria / la misa'], ['el tenedor', 'Gabel', 'Tenor', 'Teller', 'Teller = el plato'],
  ['el bufete', 'Anwaltskanzlei', 'Buffet', 'Büfett-Schrank', 'Buffet = el bufé'], ['la vela', 'Kerze, Segel', 'Velo (Fahrrad)', 'Schleier', 'Fahrrad = la bicicleta'], ['el compás', 'Zirkel, Takt', 'Kompass', 'Vergleich', 'Kompass = la brújula'],
  ['la jarra', 'Krug', 'Jahr', 'Gitarre', 'Jahr = el año'], ['el despacho', 'Büro, Arbeitszimmer', 'Depesche', 'Abfertigung', ''], ['la camarera', 'Kellnerin', 'Kamera', 'Kameradin', 'Kamera = la cámara'],
  ['el mono', 'Affe (auch: Overall)', 'Mono (Ton)', 'Mönch', ''], ['la carta', 'Brief, Speisekarte', 'Fahrkarte', 'Karton', 'Fahrkarte = el billete'], ['simpático', 'sympathisch, nett', 'mitfühlend', 'sympathisierend', 'Das ist ausnahmsweise kein falscher Freund 😉'],
  ['la regla', 'Lineal, Regel (auch: Periode)', 'Regal', 'Reling', 'Regal = la estantería'], ['el talón', 'Ferse, Scheck', 'Talent', 'Gutschein', 'Talent = el talento'], ['la nota', 'Note (Schule), Notiz', 'Nötigung', 'Notar', ''],
];
export function Falsos({ onEnd }: GameProps) {
  const items = useMemo<CItem[]>(() => FF.map(([es, ok, trap, other, tip]) => ({ q: es, opts: [ok, trap, other], a: 0, why: `${es} = ${ok}${tip ? ` (${tip})` : ''}` })), []);
  return <QuickChoice items={items} onEnd={onEnd} label={tr('Was bedeutet …? Vorsicht, falsche Freunde!')} />;
}

// ---------- 5. Zeiten-Detektiv ----------
export function Detective({ level, onEnd }: GameProps) {
  const ts = useMemo(() => TENSES.filter((t) => rank(t.level) <= Math.max(1, rank(level)) && !t.single), [level]);
  const make = () => {
    for (let n = 0; n < 50; n++) {
      const v = VERBS[Math.floor(Math.random() * VERBS.length)];
      const t = ts[Math.floor(Math.random() * ts.length)];
      const ps = t.forms(v).map((f, i) => (f.length ? i : -1)).filter((i) => i >= 0);
      const p = ps[Math.floor(Math.random() * ps.length)];
      const f = t.forms(v)[p][0];
      // nur eindeutige Formen: darf in keiner anderen gewählten Zeit vorkommen
      const clash = ts.filter((o) => o.id !== t.id && o.forms(v).some((x) => x.includes(f)));
      if (clash.length) continue;
      const wrong = shuffle(ts.filter((o) => o.id !== t.id)).slice(0, 3);
      return { v, t, f, opts: shuffle([t, ...wrong]) };
    }
    return null;
  };
  const [q, setQ] = useState(make);
  const [score, setScore] = useState(0);
  const [last, setLast] = useState<ReactNode>(null);
  const missed = useRef<string[]>([]);
  const { flash, show } = useFlash();
  const s = useRef(score); s.current = score;
  const cor = useCorrection();
  const { left, add } = useCountdown(60, () => onEnd(s.current, <Missed items={missed.current} />), cor.paused);
  if (!q) return <p>{tr('Keine Formen gefunden.')}</p>;
  const pick = (id: string) => {
    if (left === 0 || cor.paused) return;
    if (id === q.t.id) { setScore(score + 1); show('ok'); setLast(<span className="ok-text">✓ {q.f} = {q.t.label}</span>); }
    else { add(-3); show('bad'); missed.current.push(`${q.f}: ${q.t.label}`); { const o = q.opts.map((x) => x.label); missChoice(`form:${q.v.inf}|${q.f}`, `Welche Zeit ist „${q.f}“ (${q.v.inf})?`, o, o.indexOf(q.t.label), undefined, 'Verben'); } cor.show(<>{q.f} = <b>{q.t.label}</b> ({q.v.inf})</>, { ids: tenseGrammar(q.t.id) }); setLast(<span className="bad-text">✗ {q.f} ist {q.t.label} von {q.v.inf}</span>); }
    setQ(make());
  };
  return (
    <div className={`flashwrap ${flash}`}>
      {cor.node}<Hud time={left} score={score} />
      <div className="card big-q"><small>{tr('Welche Zeit / welcher Modus?')}</small><b>{q.f}</b><small className="muted">{q.v.inf} · {q.v.de}</small></div>
      <div className="options">{q.opts.map((o) => <button key={o.id} className="opt" onClick={() => pick(o.id)}>{o.label.replace(/ \(.*\)$/, '')}</button>)}</div>
      {last && <p className="small center">{last}</p>}
    </div>
  );
}

// ---------- 6. Diktat ----------
export function Dictado({ level, onEnd }: GameProps) {
  const { settings } = useProgress();
  const list = useMemo(() => sentences(level).slice(0, 6), [level]);
  const [i, setI] = useState(0);
  const [val, setVal] = useState('');
  const [res, setRes] = useState<{ w: string; ok: boolean; acc: boolean }[] | null>(null);
  const [score, setScore] = useState(0);
  const missed = useRef<string[]>([]);
  if (!ttsSupported()) return <p>{tr('Für das Diktat braucht dein Browser eine Sprachausgabe.')}</p>;
  if (!list.length) return <p>{tr('Keine Sätze für dieses Niveau.')}</p>;
  const cur = list[i];
  const play = (slow = false) => speak(cur.es, { ...settings, ttsRate: slow ? 0.6 : settings.ttsRate });
  const check = () => {
    const strict = strictAccentsFor(getState());
    const target = norm(cur.es, true).split(' '), got = norm(val, true).split(' ');
    const r = target.map((w, k) => {
      const g = got[k] ?? '';
      const exact = g === w, loose = stripAccents(g) === stripAccents(w);
      return { w, ok: exact || (loose && !strict), acc: loose && !exact };
    });
    const pts = r.filter((x) => x.ok).length;
    setScore(score + pts); setRes(r);
    if (pts < r.length) missed.current.push(cur.es);
  };
  const next = () => { if (i + 1 >= list.length) onEnd(score, <Missed items={missed.current} />); else { setI(i + 1); setVal(''); setRes(null); } };
  return (
    <>
      <Hud score={score} extra={<span className="hud-pill">{tr('Satz')} {i + 1}/{list.length}</span>} />
      <div className="card center">
        <div className="row center"><button className="btn primary" onClick={() => play()}>{tr('▶ Anhören')}</button><button className="btn" onClick={() => play(true)}>{tr('🐢 Langsam')}</button></div>
        <div className="inrow">
          <textarea className="input" rows={2} value={val} aria-readonly={!!res} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); if (res) next(); else if (val.trim()) check(); } }} enterKeyHint="send" onChange={(e) => { if (!res) setVal(e.target.value); }} placeholder={tr('Schreib, was du hörst – mit Akzenten!')} autoCapitalize="off" spellCheck={false} />
          {!res && <button type="button" className="ok-btn" aria-label={tr('Prüfen')} disabled={!val.trim()} {...keepFocus(check)}>✓</button>}
        </div>
        {res && <p className="dict-res">{res.map((x, k) => <span key={k} className={x.ok ? (x.acc ? 'acc' : 'ok') : 'bad'}>{x.w} </span>)}</p>}
        {res && <p className="muted small">{cur.de}</p>}
        {res && <button className="btn primary" {...keepFocus(next)}>{i + 1 >= list.length ? tr('Fertig') : tr('Nächster Satz')}</button>}
      </div>
      <p className="muted small">{tr('Ein Punkt pro richtigem Wort. Gelb = Akzent fehlt/falsch')}{strictAccentsFor(getState()) ? ` ${tr('(zählt ab B1 als Fehler)')}` : ''}.</p>
    </>
  );
}
