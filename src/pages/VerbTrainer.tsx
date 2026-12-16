import { useMemo, useRef, useState } from 'react';
import { SpeakButton } from '../components/SpeakButton';
import { GROUP_LABEL, PERSONS, TENSE_LABEL, VERBS, form, type Tense, type Verb, type VerbGroup } from '../content/verbs';
import { checkText, shuffle } from '../lib/normalize';
import { actions, strictAccentsFor, useProgress } from '../store';

type Mode = 'table' | 'blitz' | 'lookup';
type Q = { v: Verb; person: number };

export default function VerbTrainer() {
  const p = useProgress();
  const [mode, setMode] = useState<Mode>('blitz');
  const [tense, setTense] = useState<Tense>('pres');
  const [groups, setGroups] = useState<VerbGroup[]>(['regular', 'stem', 'irregular', 'reflexive']);
  const pool = useMemo(() => VERBS.filter((v) => groups.includes(v.group)), [groups]);
  const toggle = (g: VerbGroup) => setGroups((x) => (x.includes(g) ? x.filter((y) => y !== g) : [...x, g]));
  const mastery = (v: Verb) => { const s = p.verbs[`${v.inf}|${tense}`]; return s ? s.ok / Math.max(1, s.ok + s.fail) : null; };
  const weak = [...pool].filter((v) => p.verbs[`${v.inf}|${tense}`]?.fail).sort((a, b) => (mastery(a) ?? 1) - (mastery(b) ?? 1)).slice(0, 8);
  const done = pool.filter((v) => (mastery(v) ?? 0) >= 0.8 && (p.verbs[`${v.inf}|${tense}`]?.ok ?? 0) >= 3).length;

  return (
    <>
      <h1>Verbentrainer</h1>
      <div className="tabs" role="tablist">
        {([['blitz', '⚡ Blitz'], ['table', '📋 Tabelle'], ['lookup', '🔎 Nachschlagen']] as [Mode, string][]).map(([m, l]) => <button key={m} className={mode === m ? 'on' : ''} onClick={() => setMode(m)}>{l}</button>)}
      </div>
      <div className="tabs">
        {(Object.keys(TENSE_LABEL) as Tense[]).map((t) => <button key={t} className={tense === t ? 'on' : ''} onClick={() => setTense(t)}>{TENSE_LABEL[t]}</button>)}
      </div>
      <div className="tabs">
        {(Object.keys(GROUP_LABEL) as VerbGroup[]).map((g) => <button key={g} className={groups.includes(g) ? 'on' : ''} onClick={() => toggle(g)}>{GROUP_LABEL[g]}</button>)}
      </div>
      <p className="muted">{pool.length} Verben · {done} sicher gelernt{weak.length > 0 && <> · Schwächen: {weak.map((v) => v.inf).join(', ')}</>}</p>
      {pool.length === 0 ? <p>Wähle mindestens eine Gruppe.</p>
        : mode === 'blitz' ? <Blitz key={tense + groups.join()} pool={pool} tense={tense} weakFirst={weak} />
        : mode === 'table' ? <Table key={tense + groups.join()} pool={pool} tense={tense} />
        : <Lookup tense={tense} />}
    </>
  );
}

function Blitz({ pool, tense, weakFirst }: { pool: Verb[]; tense: Tense; weakFirst: Verb[] }) {
  const p = useProgress();
  const make = (): Q[] => {
    const wk = weakFirst.slice(0, 3);
    const vs = shuffle([...pool]).slice(0, 12 - wk.length);
    return shuffle([...wk, ...vs].map((v) => ({ v, person: Math.floor(Math.random() * 6) })));
  };
  const [qs, setQs] = useState<Q[]>(make);
  const [i, setI] = useState(0);
  const [val, setVal] = useState('');
  const [res, setRes] = useState<null | 'ok' | 'almost' | 'bad'>(null);
  const [score, setScore] = useState(0);
  const inp = useRef<HTMLInputElement>(null);
  const q = qs[i];
  if (!q) {
    const xp = score * 2;
    return <div className="card center"><h2>{score}/{qs.length} richtig 🎉</h2><p>+{xp} XP</p>
      <button className="btn primary" onClick={() => { actions.addXp(xp, 'grammar'); setQs(make()); setI(0); setScore(0); }}>Nächste Runde</button></div>;
  }
  const answer = form(q.v, tense, q.person);
  const check = () => {
    const r = checkText(val, [answer], strictAccentsFor(p));
    const ok = r === 'correct';
    setRes(r === 'correct' ? 'ok' : r === 'almost' ? 'almost' : 'bad');
    if (ok) setScore(score + 1);
    actions.gradeVerb(`${q.v.inf}|${tense}`, ok);
  };
  const next = () => { setI(i + 1); setVal(''); setRes(null); setTimeout(() => inp.current?.focus(), 50); };
  const refl = q.v.group === 'reflexive';
  return (
    <div className="card center">
      <p className="muted">{i + 1}/{qs.length} · {TENSE_LABEL[tense]}</p>
      <p className="big"><b>{q.v.inf}</b> <span className="muted">({q.v.de})</span></p>
      <p className="big">→ {PERSONS[q.person]}</p>
      {refl && <p className="muted">inkl. Reflexivpronomen{tense === 'perf' ? ' und he/has/ha …' : ''}</p>}
      <input ref={inp} autoFocus className="input" value={val} disabled={!!res} placeholder="Form eintippen…" autoCapitalize="off" autoCorrect="off" spellCheck={false}
        onChange={(e) => setVal(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') (res ? next() : val.trim() && check()); }} />
      {res && (
        <p style={{ color: res === 'ok' ? 'var(--ok)' : res === 'almost' ? 'var(--gold)' : 'var(--bad)' }}>
          {res === 'ok' ? '✓ Richtig!' : res === 'almost' ? 'Fast – auf Akzente achten: ' : '✗ Richtig: '}{res !== 'ok' && <b>{answer}</b>} <SpeakButton text={answer} />
        </p>
      )}
      <div className="row">{!res ? <button className="btn primary" disabled={!val.trim()} onClick={check}>Prüfen</button> : <button className="btn primary" onClick={next}>Weiter</button>}</div>
      <div className="accents row">{['á', 'é', 'í', 'ó', 'ú', 'ñ'].map((c) => <button key={c} className="chip" disabled={!!res} onClick={() => { setVal(val + c); inp.current?.focus(); }}>{c}</button>)}</div>
    </div>
  );
}

function Table({ pool, tense }: { pool: Verb[]; tense: Tense }) {
  const p = useProgress();
  const [v, setV] = useState<Verb>(() => pool[Math.floor(Math.random() * pool.length)]);
  const [vals, setVals] = useState<string[]>(Array(6).fill(''));
  const [shown, setShown] = useState(false);
  const results = vals.map((x, i) => checkText(x, [form(v, tense, i)], strictAccentsFor(p)));
  const nextVerb = () => { setV(pool[Math.floor(Math.random() * pool.length)]); setVals(Array(6).fill('')); setShown(false); };
  const submit = () => {
    setShown(true);
    const ok = results.every((r) => r === 'correct');
    actions.gradeVerb(`${v.inf}|${tense}`, ok);
    if (ok) actions.addXp(6, 'grammar');
  };
  return (
    <div className="card">
      <p className="big center"><b>{v.inf}</b> <span className="muted">({v.de})</span> <SpeakButton text={v.inf} /></p>
      <p className="muted center">{GROUP_LABEL[v.group]}{v.irrPart && tense === 'perf' ? ' · unregelmäßiges Partizip' : ''}</p>
      {PERSONS.map((pr, i) => (
        <div key={pr} className="row" style={{ alignItems: 'center' }}>
          <span style={{ width: '9rem' }}>{pr}</span>
          <input className="input" style={{ flex: 1, borderColor: shown ? (results[i] === 'correct' ? 'var(--ok)' : 'var(--bad)') : undefined }} value={vals[i]} disabled={shown}
            autoCapitalize="off" autoCorrect="off" spellCheck={false} onChange={(e) => setVals(vals.map((x, j) => (j === i ? e.target.value : x)))} />
          {shown && results[i] !== 'correct' && <b>{form(v, tense, i)}</b>}
        </div>
      ))}
      <div className="row">{!shown ? <button className="btn primary" onClick={submit}>Prüfen</button> : <button className="btn primary" onClick={nextVerb}>Nächstes Verb</button>}</div>
    </div>
  );
}

function Lookup({ tense }: { tense: Tense }) {
  const [q, setQ] = useState('');
  const list = VERBS.filter((v) => !q || (v.inf + ' ' + v.de).toLowerCase().includes(q.toLowerCase()));
  const [open, setOpen] = useState<string | null>(null);
  return (
    <>
      <input className="input" placeholder="Verb suchen (Spanisch oder Deutsch)…" value={q} onChange={(e) => setQ(e.target.value)} />
      {list.map((v) => (
        <div key={v.inf} className="card">
          <button className="row-item" style={{ width: '100%', textAlign: 'left', background: 'none', border: 0, font: 'inherit', color: 'inherit', cursor: 'pointer' }} onClick={() => setOpen(open === v.inf ? null : v.inf)}>
            <b>{v.inf}</b> · {v.de} <span className="badge">{GROUP_LABEL[v.group]}</span> <span className="muted">Partizip: {v.part}</span>
          </button>
          {open === v.inf && (
            <table className="table">
              <tbody>{PERSONS.map((pr, i) => <tr key={pr}><td className="muted">{pr}</td><td><b>{form(v, tense, i)}</b> <SpeakButton text={form(v, tense, i)} /></td></tr>)}</tbody>
            </table>
          )}
        </div>
      ))}
    </>
  );
}
