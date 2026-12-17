import { useEffect, useMemo, useRef, useState } from 'react';
import { grammarById } from '../content/grammar';
import { checkText, shuffle, stripAccents } from '../lib/normalize';
import { LEVELS, type Level } from '../types';
import { GRAMMAR } from '../content/grammar';
import { Hud, useStopwatch, type GameProps } from './kit';
import { grammarChoices, words, type W } from './pool';
import { tr } from '../lib/i18n';
import { fx } from '../lib/fx';

// ---------- Wortregen ----------
interface Drop { id: number; w: W; x: number; y: number; v: number }
export function Lluvia({ level, onEnd }: GameProps) {
  const pool = useMemo(() => words(level, { maxLen: 16 }).filter((w) => w.de.length <= 24), [level]);
  const dropsRef = useRef<Drop[]>([]);
  const [, force] = useState(0);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [val, setVal] = useState('');
  const lost = useRef<string[]>([]);
  const st = useRef({ n: 0, t: 0, score: 0, ended: false });
  st.current.score = score;
  useEffect(() => {
    const tick = setInterval(() => {
      const s = st.current;
      if (s.ended) return;
      s.t += 1;
      const speed = 0.25 + Math.min(0.5, s.score * 0.015);
      const every = Math.max(22, 55 - s.score * 2);
      let out = dropsRef.current.map((d) => ({ ...d, y: d.y + d.v * speed }));
      const fallen = out.filter((d) => d.y >= 92);
      if (fallen.length) {
        lost.current.push(...fallen.map((d) => `${d.w.es} = ${d.w.de}`));
        setLives((l) => l - fallen.length);
        out = out.filter((d) => d.y < 92);
      }
      if (s.t % every === 1 && out.length < 5) out.push({ id: s.n, w: pool[s.n++ % pool.length], x: 8 + Math.random() * 64, y: 0, v: 0.8 + Math.random() * 0.5 });
      dropsRef.current = out;
      force((x) => x + 1);
    }, 50);
    return () => clearInterval(tick);
  }, [pool]);
  useEffect(() => {
    if (lives <= 0 && !st.current.ended) {
      st.current.ended = true;
      const l = lost.current;
      onEnd(score, l.length ? <div className="missed"><p className="eyebrow">Verpasst</p>{l.slice(0, 12).map((m, i) => <span key={i} className="chip">{m}</span>)}</div> : null);
    }
  }, [lives, score, onEnd]);
  const drops = dropsRef.current;
  const noArt = (x: string) => x.replace(/^(el|la|los|las|un|una)\s+/i, '');
  const find = (v: string) => drops.find((d) => checkText(v, [d.w.es, d.w.art ? `${d.w.art} ${d.w.es}` : d.w.es], false) !== 'wrong' || (noArt(v).length > 2 && checkText(noArt(v), [noArt(d.w.es)], false) !== 'wrong'));
  const [bad, setBad] = useState(false);
  const hit = (d: Drop) => { dropsRef.current = dropsRef.current.filter((x) => x.id !== d.id); setScore(score + 1); setVal(''); setBad(false); };
  // Auto-Treffer beim Tippen (nur exakt), Absenden mit Enter/✓ akzeptiert auch Artikel & Tippfehler-Toleranz
  const type = (v: string) => {
    setVal(v); setBad(false);
    const d = drops.find((x) => checkText(v, [x.w.es, x.w.art ? `${x.w.art} ${x.w.es}` : x.w.es], false) === 'correct');
    if (d) hit(d);
  };
  const submit = () => {
    if (!val.trim()) return;
    const d = find(val);
    if (d) hit(d); else { setBad(true); fx('bad'); }
  };
  return (
    <>
      <Hud score={score} lives={lives} />
      <div className="rainfield" aria-live="polite">
        {drops.map((d) => <span key={d.id} className={`drop ${d.y > 70 ? 'low' : ''}`} style={{ left: `${d.x}%`, top: `${d.y}%` }}>{d.w.de}</span>)}
        <div className="ground" />
      </div>
      <form className="row" onSubmit={(e) => { e.preventDefault(); submit(); }}>
        <input className={`input ${bad ? 'shake' : ''}`} autoFocus value={val} onChange={(e) => type(e.target.value)} placeholder="Spanisch eintippen – Treffer verschwinden automatisch" autoCapitalize="off" autoCorrect="off" spellCheck={false} enterKeyHint="send" />
        <button type="submit" className="ok-btn" aria-label="Absenden" disabled={!val.trim()}>✓</button>
      </form>
      <p className="muted small">{tr('Akzente sind egal. Das Tempo steigt mit jedem Treffer.')}</p>
    </>
  );
}

// ---------- Buchstabensuppe ----------
const DIRS = [[0, 1], [1, 0], [1, 1], [-1, 1]];
const LETTERS = 'ABCDEFGHIJLMNOPRSTUVÑ';
export function Sopa({ level, onEnd }: GameProps) {
  const size = LEVELS.indexOf(level) < 2 ? 9 : 11;
  const { grid, placed } = useMemo(() => {
    const g: string[][] = Array.from({ length: size }, () => Array(size).fill(''));
    const placed: { w: W; up: string; cells: [number, number][] }[] = [];
    for (const w of words(level, { single: true, minLen: 4, maxLen: size - 1 })) {
      if (placed.length >= 7) break;
      const up = stripAccents(w.es).toUpperCase();
      if (placed.some((p) => p.up === up)) continue;
      for (let tries = 0; tries < 60; tries++) {
        const [dr, dc] = DIRS[Math.floor(Math.random() * DIRS.length)];
        const r0 = Math.floor(Math.random() * size), c0 = Math.floor(Math.random() * size);
        const cells = [...up].map((_, k) => [r0 + dr * k, c0 + dc * k] as [number, number]);
        if (cells.every(([r, c], k) => r >= 0 && c >= 0 && r < size && c < size && (g[r][c] === '' || g[r][c] === up[k]))) {
          cells.forEach(([r, c], k) => { g[r][c] = up[k]; });
          placed.push({ w, up, cells }); break;
        }
      }
    }
    for (const row of g) for (let c = 0; c < size; c++) if (!row[c]) row[c] = LETTERS[Math.floor(Math.random() * LETTERS.length)];
    return { grid: g, placed };
  }, [level, size]);
  const [start, setStart] = useState<[number, number] | null>(null);
  const [found, setFound] = useState<number[]>([]);
  const [miss, setMiss] = useState(false);
  const secs = useStopwatch();
  const key = (r: number, c: number) => `${r},${c}`;
  const foundCells = new Set(found.flatMap((i) => placed[i].cells.map(([r, c]) => key(r, c))));
  const finish = (f: number[]) => onEnd(f.length * 15 + (f.length === placed.length ? Math.max(0, 120 - secs) : 0));
  const tap = (r: number, c: number) => {
    if (!start) { setStart([r, c]); return; }
    const [r0, c0] = start;
    setStart(null);
    const i = placed.findIndex((p, k) => !found.includes(k) && ((key(...p.cells[0]) === key(r0, c0) && key(...p.cells[p.cells.length - 1]) === key(r, c)) || (key(...p.cells[0]) === key(r, c) && key(...p.cells[p.cells.length - 1]) === key(r0, c0))));
    if (i >= 0) { const f = [...found, i]; setFound(f); if (f.length === placed.length) setTimeout(() => finish(f), 500); }
    else { setMiss(true); setTimeout(() => setMiss(false), 400); }
  };
  return (
    <>
      <Hud clock={secs} extra={<span className="hud-pill">{found.length}/{placed.length} gefunden</span>} />
      <p className="muted small">{tr('Tippe auf den ersten und dann auf den letzten Buchstaben eines Wortes (waagrecht, senkrecht oder diagonal).')}</p>
      <div className={`sopa ${miss ? 'shake' : ''}`} style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}>
        {grid.map((row, r) => row.map((ch, c) => (
          <button key={key(r, c)} className={`sc ${foundCells.has(key(r, c)) ? 'f' : ''} ${start && start[0] === r && start[1] === c ? 's' : ''}`} onClick={() => tap(r, c)}>{ch}</button>
        )))}
      </div>
      <div className="sopa-list">
        {placed.map((p, i) => <span key={i} className={`chip ${found.includes(i) ? 'done' : ''}`}>{found.includes(i) ? <><b>{p.w.es}</b> · {p.w.de}</> : <>{p.w.de} <small>({p.up.length})</small></>}</span>)}
      </div>
      <button className="btn ghost" onClick={() => finish(found)}>Aufgeben & auswerten</button>
    </>
  );
}

// ---------- La Escalera ----------
interface Q { prompt: string; options: string[]; answer: number; topic?: string; tip?: string }
const STEPS = 12;
function buildQuestions(level: Level): Q[] {
  const r = LEVELS.indexOf(level);
  const lv = (k: number): Level => LEVELS[Math.max(0, Math.min(5, r - 1 + Math.floor(k / 4)))];
  const used = new Set<string>();
  const out: Q[] = [];
  for (let k = 0; k < STEPS + 6; k++) {
    const L = lv(Math.min(k, STEPS - 1));
    if (k % 3 === 2) {
      const ws = words(L).slice(0, 40);
      const w = ws.find((x) => !used.has(x.id))!;
      used.add(w.id);
      const opts = shuffle([w.de, ...shuffle(ws.filter((x) => x.de !== w.de)).slice(0, 3).map((x) => x.de)]);
      out.push({ prompt: `Was bedeutet „${w.es}“?`, options: opts, answer: opts.indexOf(w.de), tip: `Wortschatz ${w.level}` });
    } else {
      const g = grammarChoices(L).filter((e) => LEVELS.indexOf(e.level) >= LEVELS.indexOf(L) - 1 && !used.has(e.id));
      const e = g[0] ?? grammarChoices(L).find((x) => !used.has(x.id));
      if (!e) continue;
      used.add(e.id);
      const topic = GRAMMAR.find((t) => t.exercises.some((x) => x.id === e.id));
      out.push({ prompt: e.prompt, options: e.options, answer: e.answer, topic: e.topic, tip: topic ? grammarById(topic.id)?.summary : undefined });
    }
  }
  return out;
}
export function Escalera({ level, onEnd }: GameProps) {
  const qs = useMemo(() => buildQuestions(level), [level]);
  const [step, setStep] = useState(0);
  const [qi, setQi] = useState(0);
  const [sel, setSel] = useState<number | null>(null);
  const [hidden, setHidden] = useState<number[]>([]);
  const [jokers, setJokers] = useState({ fifty: true, tip: true, swap: true });
  const [showTip, setShowTip] = useState(false);
  const q = qs[qi];
  const safe = (s: number) => (s >= 8 ? 8 : s >= 4 ? 4 : 0);
  const choose = (k: number) => {
    if (sel !== null) return;
    setSel(k);
    setTimeout(() => {
      if (k === q.answer) {
        const s = step + 1;
        if (s >= STEPS) return onEnd(STEPS * 10 + 20);
        setStep(s); setQi(qi + 1); setSel(null); setHidden([]); setShowTip(false);
      } else onEnd(safe(step) * 10, <p className="muted">{tr('Richtig wäre: ')}<b>{q.options[q.answer]}</b>{q.topic ? ` · ${q.topic}` : ''}</p>);
    }, 900);
  };
  return (
    <div className="escalera">
      <div className="ladder" aria-label="Stufen">
        {[...Array(STEPS).keys()].reverse().map((k) => <span key={k} className={`rung ${k === step ? 'cur' : ''} ${k < step ? 'done' : ''} ${k === 3 || k === 7 ? 'safe' : ''}`}>{(k + 1) * 10}</span>)}
      </div>
      <div className="esc-main">
        <Hud extra={<span className="hud-pill">Stufe {step + 1}/{STEPS} · gesichert: {safe(step) * 10}</span>} />
        <div className="row jokers">
          <button className="chip" disabled={!jokers.fifty || sel !== null} onClick={() => { setJokers({ ...jokers, fifty: false }); setHidden(shuffle(q.options.map((_, k) => k).filter((k) => k !== q.answer)).slice(0, Math.max(0, q.options.length - 2))); }}>½ 50:50</button>
          <button className="chip" disabled={!jokers.tip || sel !== null} onClick={() => { setJokers({ ...jokers, tip: false }); setShowTip(true); }}>{tr('💡 Tipp')}</button>
          <button className="chip" disabled={!jokers.swap || sel !== null} onClick={() => { setJokers({ ...jokers, swap: false }); setQi(qi + 1); setHidden([]); }}>{tr('🔄 Tauschen')}</button>
        </div>
        <h3 className="prompt">{q.prompt}</h3>
        {showTip && <div className="tipbox">💡 {q.topic && <b>{q.topic}: </b>}{q.tip ?? tr('Lies die Optionen genau – oft verrät die Zeit im Hauptsatz die Lösung.')}</div>}
        <div className="options">
          {q.options.map((o, k) => !hidden.includes(k) && (
            <button key={k} className={`opt ${sel === k ? (k === q.answer ? 'right' : 'bad') : ''} ${sel !== null && k === q.answer ? 'right' : ''}`} onClick={() => choose(k)}>{o}</button>
          ))}
        </div>
        <p className="muted small">{tr('Ein Fehler beendet das Spiel – gesichert bleiben die Punkte der letzten 🟡 Sicherheitsstufe (40 / 80).')}</p>
      </div>
    </div>
  );
}
