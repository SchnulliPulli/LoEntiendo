import { keepFocus } from '../lib/keepFocus';
import { useEffect, useMemo, useRef, useState } from 'react';
import { conjugateAll } from '../content/conjugate';
import { PERSONS, VERBS } from '../content/verbs';
import { accentSlips } from '../lib/accent';
import { checkText, shuffle, stripAccents } from '../lib/normalize';
import { speak, ttsSupported } from '../lib/speech';
import { getState, strictnessFor, useProgress } from '../store';
import { LEVELS } from '../types';
import { OrderBoard } from '../components/OrderBoard';
import { missChoice, missForm, missGender, missWord } from './miss';
import { Hud, useCorrection, useCountdown, useFlash, useStopwatch, type GameProps } from './kit';
import { grammarChoices, numEs, numMax, sentences, words, type W } from './pool';
import { tenseGrammar } from '../lib/grammarFor';
import { locale, tr } from '../lib/i18n';

const Missed = ({ items }: { items: string[] }) => items.length ? <div className="missed"><p className="eyebrow">{tr('Zum Wiederholen')}</p>{items.slice(0, 12).map((m, i) => <span key={i} className="chip">{m}</span>)}</div> : null;

// ---------- Memory ----------
export function Memoria({ level, onEnd }: GameProps) {
  const pairs = LEVELS.indexOf(level) < 2 ? 6 : 8;
  const cards = useMemo(() => shuffle(words(level, { maxLen: 18 }).filter((w) => w.de.length <= 22).slice(0, pairs)
    .flatMap((w) => [{ k: `${w.id}-es`, pair: w.id, t: w.es, es: true }, { k: `${w.id}-de`, pair: w.id, t: w.de, es: false }])), [level, pairs]);
  const [open, setOpen] = useState<number[]>([]);
  const [found, setFound] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const secs = useStopwatch();
  const { settings } = useProgress();
  const flip = (i: number) => {
    if (open.length === 2 || open.includes(i) || found.includes(cards[i].pair)) return;
    if (cards[i].es && ttsSupported()) speak(cards[i].t, settings);
    const o = [...open, i];
    setOpen(o);
    if (o.length === 2) {
      setMoves(moves + 1);
      if (cards[o[0]].pair === cards[o[1]].pair) {
        const f = [...found, cards[i].pair];
        setFound(f); setOpen([]);
        if (f.length === pairs) setTimeout(() => onEnd(Math.max(10, 100 + pairs * 5 - (moves + 1 - pairs) * 5 - Math.floor(secs / 3))), 400);
      } else setTimeout(() => setOpen([]), 900);
    }
  };
  return (
    <>
      <Hud clock={secs} extra={<span className="hud-pill">🔄 {moves} Züge · {found.length}/{pairs}</span>} />
      <div className={`memory m${pairs}`}>
        {cards.map((c, i) => {
          const up = open.includes(i) || found.includes(c.pair);
          return <button key={c.k} className={`mcard ${up ? 'up' : ''} ${found.includes(c.pair) ? 'found' : ''} ${c.es ? 'es' : 'de'}`} onClick={() => flip(i)} aria-label={up ? c.t : 'verdeckte Karte'}><span className="mc-in"><span className="mc-back">?</span><span className="mc-front">{up ? c.t : ''}</span></span></button>;
        })}
      </div>
    </>
  );
}

// ---------- Wort-Blitz ----------
export function Blitz({ level, onEnd }: GameProps) {
  const pool = useMemo(() => words(level, { maxLen: 26 }), [level]);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const missed = useRef<string[]>([]);
  const { flash, show } = useFlash();
  const s = useRef(score); s.current = score;
  const cor = useCorrection();
  const { left, add } = useCountdown(60, () => onEnd(s.current, <Missed items={missed.current} />), cor.paused);
  const w = pool[i % pool.length];
  const toDe = i % 2 === 0;
  const opts = useMemo(() => shuffle([w, ...shuffle(pool.filter((x) => x.id !== w.id && x.de !== w.de)).slice(0, 3)]), [w, pool]);
  const answer = (o: W) => {
    if (left === 0 || cor.paused) return;
    if (o.id === w.id) { const st = streak + 1; setStreak(st); setScore(score + (st >= 5 ? 2 : 1)); show('ok'); }
    else { setStreak(0); add(-3); show('bad'); missed.current.push(`${w.es} = ${w.de}`); missWord(w.es, w.de, w.id); cor.show(<><b>{w.es}</b> = {w.de}</>); }
    setI(i + 1);
  };
  return (
    <div className={`flashwrap ${flash}`}>
      {cor.node}<Hud time={left} score={score} extra={streak >= 5 ? <span className="hud-pill hot">🔥 x2</span> : null} />
      <div className="card big-q"><small>{toDe ? tr('Was bedeutet …') : tr('Auf Spanisch:')}</small><b>{toDe ? w.es : w.de}</b></div>
      <div className="options two">{opts.map((o) => <button key={o.id} className="opt" onClick={() => answer(o)}>{toDe ? o.de : o.es}</button>)}</div>
      <p className="muted small">{tr('Falsch kostet 3 Sekunden · ab 5 in Folge doppelte Punkte')}</p>
    </div>
  );
}

// ---------- Ahorcado ----------
const ABC = 'abcdefghijklmnñopqrstuvwxyz'.split('');
export function Ahorcado({ level, onEnd }: GameProps) {
  const pool = useMemo(() => words(level, { single: true, minLen: 4, maxLen: 12 }).slice(0, 5), [level]);
  const [i, setI] = useState(0);
  const [guess, setGuess] = useState<string[]>([]);
  const [lives, setLives] = useState(6);
  const [score, setScore] = useState(0);
  const [over, setOver] = useState<'' | 'won' | 'lost'>('');
  const missed = useRef<string[]>([]);
  const w = pool[i];
  const plain = stripAccents(w.es);
  const solved = [...plain].every((c) => guess.includes(c));
  const press = (c: string) => {
    if (over || guess.includes(c)) return;
    const g = [...guess, c];
    setGuess(g);
    if (!plain.includes(c)) { const l = lives - 1; setLives(l); if (l === 0) { setOver('lost'); missed.current.push(`${w.es} = ${w.de}`); missWord(w.es, w.de, w.id); } }
    else if ([...plain].every((x) => g.includes(x))) { setOver('won'); setScore(score + 10 + lives * 2); }
  };
  const next = () => {
    if (i + 1 >= pool.length) return onEnd(score, <Missed items={missed.current} />);
    setI(i + 1); setGuess([]); setLives(6); setOver('');
  };
  return (
    <>
      <Hud score={score} lives={lives} extra={<span className="hud-pill">Wort {i + 1}/{pool.length}</span>} />
      <div className="card big-q"><small>{tr('Gesucht: das spanische Wort für')}</small><b>{w.de}</b></div>
      <div className="hang-word">{[...w.es].map((c, k) => <span key={k} className="hl">{guess.includes(stripAccents(c)) || over ? c : ''}</span>)}</div>
      {over ? (
        <div className={`feedback ${over === 'won' ? 'correct' : 'wrong'}`}><strong>{over === 'won' ? '¡Bien!' : `Schade – ${w.es}`}</strong><button className="btn primary" onClick={next}>{i + 1 >= pool.length ? tr('Fertig') : tr('Nächstes Wort')}</button></div>
      ) : (
        <div className="keyboard">{ABC.map((c) => <button key={c} className={`key ${guess.includes(c) ? (plain.includes(c) ? 'hit' : 'miss') : ''}`} disabled={guess.includes(c)} onClick={() => press(c)}>{c}</button>)}</div>
      )}
      {!over && !solved && <p className="muted small">{tr('Akzente werden automatisch ergänzt (a = á).')}</p>}
    </>
  );
}

// ---------- Buchstabensalat ----------
export function Revoltillo({ level, onEnd }: GameProps) {
  const pool = useMemo(() => words(level, { single: true, minLen: 4, maxLen: 10 }).slice(0, 8), [level]);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [tips, setTips] = useState(0);
  const [res, setRes] = useState<'' | 'ok' | 'bad'>('');
  const w = pool[i];
  const letters = useMemo(() => { let s = shuffle([...w.es].map((c, k) => ({ c, k }))); if (s.map((x) => x.c).join('') === w.es) s = s.reverse(); return s; }, [w]);
  const [picked, setPicked] = useState<number[]>([]);
  const word = picked.map((k) => letters.find((l) => l.k === k)!.c).join('');
  const missed = useRef<string[]>([]);
  const prefixKeys = (n: number) => { const used: number[] = []; for (let k = 0; k < n; k++) used.push(letters.find((x) => x.c === w.es[k] && !used.includes(x.k))!.k); return used; };
  const tip = () => { if (tips >= w.es.length - 1 || res) return; setTips(tips + 1); setPicked(prefixKeys(tips + 1)); };
  const check = (ws = word) => {
    if (ws === w.es) { setRes('ok'); setScore(score + Math.max(2, 10 - tips * 3)); }
    else if (ws.length === w.es.length) { setRes('bad'); missed.current.push(`${w.es} = ${w.de}`); missWord(w.es, w.de, w.id); }
  };
  const tap = (k: number) => { if (res) return; const p = [...picked, k]; setPicked(p); const ws = p.map((x) => letters.find((l) => l.k === x)!.c).join(''); if (ws.length === w.es.length) check(ws); };
  const next = () => { if (i + 1 >= pool.length) return onEnd(score, <Missed items={missed.current} />); setI(i + 1); setPicked([]); setTips(0); setRes(''); };
  return (
    <>
      <Hud score={score} extra={<span className="hud-pill">{i + 1}/{pool.length}</span>} />
      <div className="card big-q"><small>{tr('Ordne die Buchstaben:')}</small><b>{w.de}</b></div>
      <div className="tray word-tray">{picked.map((k, j) => <button key={j} className="tile-l" disabled={!!res} onClick={() => setPicked(picked.filter((x) => x !== k))}>{letters.find((l) => l.k === k)!.c}</button>)}</div>
      <div className="tray bank">{letters.filter((l) => !picked.includes(l.k)).map((l) => <button key={l.k} className="tile-l" disabled={!!res} onClick={() => tap(l.k)}>{l.c}</button>)}</div>
      {res ? (
        <div className={`feedback ${res === 'ok' ? 'correct' : 'wrong'}`}><strong>{res === 'ok' ? '¡Correcto!' : `Lösung: ${w.es}`}</strong><button className="btn primary" onClick={next}>{tr('Weiter')}</button></div>
      ) : (
        <div className="row"><button className="btn" onClick={tip}>{tr('💡 Tipp (−3)')}</button><button className="btn ghost" onClick={() => setPicked([])}>{tr('Zurücksetzen')}</button><button className="btn ghost" onClick={() => { setRes('bad'); missed.current.push(`${w.es} = ${w.de}`); missWord(w.es, w.de, w.id); }}>{tr('Auflösen')}</button></div>
      )}
    </>
  );
}

// ---------- el oder la ----------
export function Genero({ level, onEnd }: GameProps) {
  const pool = useMemo(() => words(level, { art: true, maxLen: 24 }), [level]);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [last, setLast] = useState<{ w: W; ok: boolean } | null>(null);
  const missed = useRef<string[]>([]);
  const s = useRef(score); s.current = score;
  const cor = useCorrection();
  const { left } = useCountdown(45, () => onEnd(s.current, <Missed items={missed.current} />), cor.paused);
  const { flash, show } = useFlash();
  const w = pool[i % pool.length];
  const pick = (a: 'el' | 'la') => {
    if (left === 0 || cor.paused) return;
    const ok = a === w.art;
    if (ok) setScore(score + 1); else { missed.current.push(`${w.art} ${w.es}`); if (w.art) missGender(w.art, w.es, w.de); cor.show(<><b>{w.art} {w.es}</b> ({w.de})</>, { ids: ['a1-articulos'] }); }
    show(ok ? 'ok' : 'bad'); setLast({ w, ok }); setI(i + 1);
  };
  return (
    <div className={`flashwrap ${flash}`}>
      {cor.node}<Hud time={left} score={score} />
      <div className="card big-q"><small>{w.de}</small><b>… {w.es}</b></div>
      <div className="row duo"><button className="btn big el" onClick={() => pick('el')}>el</button><button className="btn big la" onClick={() => pick('la')}>la</button></div>
      {last && <p className={`center ${last.ok ? 'ok-text' : 'bad-text'}`}>{last.ok ? '✓' : '✗'} {last.w.art} {last.w.es}</p>}
      <p className="muted small center">Achtung: <i>el agua, el aula</i> – betontes a- bekommt <b>el</b>.</p>
    </div>
  );
}

// ---------- Konjugations-Sprint ----------
const TENSES_BY_LEVEL = [['Presente', 'Pretérito perfecto'], ['Pretérito indefinido', 'Pretérito imperfecto'], ['Futuro simple', 'Condicional', 'Subjuntivo presente'], ['Subjuntivo imperfecto', 'Pluscuamperfecto'], ['Futuro perfecto', 'Condicional perfecto', 'Subjuntivo perfecto'], ['Subjuntivo pluscuamperfecto']];
export function Conjugar({ level, onEnd }: GameProps) {
  const tenses = TENSES_BY_LEVEL.slice(0, LEVELS.indexOf(level) + 1).flat();
  const make = () => {
    const v = VERBS[Math.floor(Math.random() * VERBS.length)];
    const t = conjugateAll(v).filter((x) => tenses.includes(x.name));
    const tt = t[Math.floor(Math.random() * t.length)];
    const p = Math.floor(Math.random() * 6);
    return { v, tense: tt.name, p, ans: tt.forms[p] };
  };
  const [q, setQ] = useState(make);
  const [val, setVal] = useState('');
  const [score, setScore] = useState(0);
  const [fb, setFb] = useState<string>('');
  const missed = useRef<string[]>([]);
  const s = useRef(score); s.current = score;
  const cor = useCorrection();
  const { left } = useCountdown(75, () => onEnd(s.current, <Missed items={missed.current} />), cor.paused);
  const inp = useRef<HTMLInputElement>(null);
  const wasP = useRef(false);
  useEffect(() => { if (wasP.current && !cor.paused) inp.current?.focus(); wasP.current = cor.paused; }, [cor.paused]);
  const submit = () => {
    if (!val.trim() || left === 0 || cor.paused) return;
    const r = checkText(val, [q.ans], strictnessFor(getState()));
    if (r !== 'wrong') { setScore(score + (r === 'correct' ? 2 : 1)); { const sl = r === 'correct' ? accentSlips(val, q.ans) : []; setFb(sl.length ? `✓ (Akzent-Info: ${q.ans})` : r === 'correct' ? '✓' : `≈ ${q.ans}`); } }
    else { setFb(`✗ ${q.ans}`); cor.show(<b>{q.ans}</b>, { ids: tenseGrammar(q.tense) }); missed.current.push(`${q.v.inf}, ${q.tense}, ${PERSONS[q.p]}: ${q.ans}`); missForm(q.v.inf, q.tense, PERSONS[q.p].split('/')[0], q.ans); }
    setVal(''); setQ(make());
  };
  return (
    <>
      {cor.node}<Hud time={left} score={score} />
      <div className="card big-q"><small>{q.tense}</small><b>{PERSONS[q.p].split('/')[0]} · {q.v.inf}</b><small>{q.v.de}</small></div>
      <form className="row" onSubmit={(e) => { e.preventDefault(); submit(); }}>
        <input ref={inp} className="input" autoFocus value={val} onChange={(e) => setVal(e.target.value)} autoCapitalize="off" autoCorrect="off" spellCheck={false} placeholder="Form eingeben …" />
        <button type="button" className="btn primary" {...keepFocus(submit)}>OK</button>
      </form>
      <div className="accents">{['á', 'é', 'í', 'ó', 'ú', 'ñ'].map((c) => <button key={c} type="button" className="chip" {...keepFocus(() => { setVal(val + c); inp.current?.focus(); })}>{c}</button>)}</div>
      {fb && <p className={`center ${fb.startsWith('✗') ? 'bad-text' : 'ok-text'}`}>{fb}</p>}
    </>
  );
}

// ---------- ¿Correcto o no? ----------
export function Correcto({ level, onEnd }: GameProps) {
  const pool = useMemo(() => grammarChoices(level, true).filter((e) => e.prompt.split('___').length === 2).map((e) => {
    const right = Math.random() < 0.5;
    const wrongOpts = e.options.filter((_, k) => k !== e.answer);
    const o = right ? e.options[e.answer] : wrongOpts[Math.floor(Math.random() * wrongOpts.length)];
    return { text: e.prompt.replace('___', `<${o}>`), right, sol: e.prompt.replace('___', e.options[e.answer]), topic: e.topic, gid: e.gid, e };
  }), [level]);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [last, setLast] = useState<{ ok: boolean; sol: string; topic: string } | null>(null);
  const missed = useRef<string[]>([]);
  const s = useRef(score); s.current = score;
  const cor = useCorrection();
  const { left } = useCountdown(60, () => onEnd(s.current, <Missed items={missed.current} />), cor.paused);
  const { flash, show } = useFlash();
  const q = pool[i % pool.length];
  const [a, mark, b] = q.text.split(/[<>]/);
  const say = (yes: boolean) => {
    if (left === 0 || cor.paused) return;
    const ok = yes === q.right;
    setScore(Math.max(0, score + (ok ? 1 : -1))); show(ok ? 'ok' : 'bad');
    if (!ok) { missed.current.push(q.sol); missChoice(`gram:${q.e.prompt}`, q.e.prompt, q.e.options, q.e.answer, q.topic); cor.show(<><b>{q.sol}</b> <span className="muted">({q.topic})</span></>, { ids: [q.gid] }); }
    setLast({ ok, sol: q.sol, topic: q.topic }); setI(i + 1);
  };
  return (
    <div className={`flashwrap ${flash}`}>
      {cor.node}<Hud time={left} score={score} />
      <div className="card big-q sentence"><small>{tr('Ist der Satz grammatisch richtig?')}</small><span>{a}<mark>{mark}</mark>{b}</span></div>
      <div className="row duo"><button className="btn big yes" onClick={() => say(true)}>{tr('✓ Richtig')}</button><button className="btn big no" onClick={() => say(false)}>{tr('✗ Falsch')}</button></div>
      {last && !last.ok && <p className="bad-text small">{tr('Richtig wäre: ')}<b>{last.sol}</b> <span className="muted">({last.topic})</span></p>}
      <p className="muted small center">Falsche Antwort: −1 Punkt</p>
    </div>
  );
}

// ---------- Satzbau ----------
export function Frase({ level, onEnd }: GameProps) {
  const pool = useMemo(() => sentences(level).slice(0, 6), [level]);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [tries, setTries] = useState(0);
  const [res, setRes] = useState<'' | 'ok' | 'bad'>('');
  const q = pool[i];
  const toks = useMemo(() => shuffle(q.es.split(' ').map((t, k) => ({ t, k }))), [q]);
  const [picked, setPicked] = useState<number[]>([]);
  const missed = useRef<string[]>([]);
  const check = () => {
    const out = picked.map((k) => toks.find((x) => x.k === k)!.t).join(' ');
    if (out === q.es) { setRes('ok'); setScore(score + (tries === 0 ? 10 : 5)); }
    else if (tries === 0) { setTries(1); setPicked([]); }
    else { setRes('bad'); missed.current.push(q.es); }
  };
  const next = () => { if (i + 1 >= pool.length) return onEnd(score, <Missed items={missed.current} />); setI(i + 1); setPicked([]); setTries(0); setRes(''); };
  if (!q) return <p>{tr('Keine Sätze für dieses Niveau.')}</p>;
  return (
    <>
      <Hud score={score} extra={<span className="hud-pill">{i + 1}/{pool.length}</span>} />
      <div className="card big-q"><small>{tr('Baue den Satz:')}</small><b className="de">{q.de}</b></div>
      <OrderBoard toks={toks} picked={picked} setPicked={setPicked} disabled={!!res} />
      {tries === 1 && !res && <p className="warn-text">{tr('Noch nicht – zweiter Versuch (halbe Punkte).')}</p>}
      {res ? <div className={`feedback ${res === 'ok' ? 'correct' : 'wrong'}`}><strong>{res === 'ok' ? '¡Perfecto!' : tr('Lösung:')}</strong><p>{q.es}</p><button className="btn primary" onClick={next}>{tr('Weiter')}</button></div>
        : <button className="btn primary" disabled={picked.length !== toks.length} onClick={check}>{tr('Prüfen')}</button>}
    </>
  );
}

// ---------- Zahlen ----------
export function Numeros({ level, onEnd }: GameProps) {
  const { settings } = useProgress();
  const tts = ttsSupported();
  const max = numMax(level);
  const rounds = useMemo(() => [...Array(10).keys()].map((k) => ({ n: Math.floor(Math.random() * (max + 1)), mode: k % 2 === 0 ? 'read' : 'write' as 'read' | 'write' })), [max]);
  const [i, setI] = useState(0);
  const [val, setVal] = useState('');
  const [score, setScore] = useState(0);
  const [fb, setFb] = useState<{ ok: boolean; sol: string } | null>(null);
  const missed = useRef<string[]>([]);
  const r = rounds[i];
  const word = numEs(r.n);
  const play = () => speak(word, settings);
  const submit = () => {
    if (fb || !val.trim()) return;
    const ok = r.mode === 'read' ? val.replace(/\D/g, '') === String(r.n) : checkText(val, [word], false) !== 'wrong';
    if (ok) setScore(score + 10); else missed.current.push(`${r.n} = ${word}`);
    setFb({ ok, sol: r.mode === 'read' ? String(r.n) : word });
  };
  const next = () => { if (i + 1 >= rounds.length) return onEnd(score, <Missed items={missed.current} />); setI(i + 1); setVal(''); setFb(null); };
  return (
    <>
      <Hud score={score} extra={<span className="hud-pill">{i + 1}/10</span>} />
      {r.mode === 'read' ? (
        <div className="card big-q"><small>{tts ? tr('Hör zu und tippe die Zahl') : tr('Schreibe als Ziffern')}</small>{tts ? <button className="btn" onClick={play}>{tr('🔊 Abspielen')}</button> : <b>{word}</b>}</div>
      ) : <div className="card big-q"><small>{tr('Schreibe auf Spanisch')}</small><b>{r.n.toLocaleString(locale())}</b></div>}
      <form className="row" onSubmit={(e) => { e.preventDefault(); fb ? next() : submit(); }}>
        <input className="input" autoFocus inputMode={r.mode === 'read' ? 'numeric' : 'text'} value={val} onChange={(e) => { if (!fb) setVal(e.target.value); }} aria-readonly={!!fb} autoCapitalize="off" spellCheck={false} />
        {!fb ? <button className="ok-btn" aria-label="OK" onMouseDown={(e) => e.preventDefault()}>✓</button> : <button type="button" className="ok-btn" aria-label={tr('Weiter')} {...keepFocus(next)}>→</button>}
      </form>
      {fb && <div className={`feedback ${fb.ok ? 'correct' : 'wrong'}`}><strong>{fb.ok ? '¡Correcto!' : tr('Lösung:')}</strong> {!fb.ok && fb.sol}{r.mode === 'read' && <p className="muted">{word}</p>}<button className="btn primary" {...keepFocus(next)}>{tr('Weiter')}</button></div>}
    </>
  );
}
