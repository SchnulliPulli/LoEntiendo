import { useState } from 'react';
import { conjugateAll, gerundio, imperativo } from '../content/conjugate';
import { GROUP_LABEL, PERSONS, VERBS, makeVerb } from '../content/verbs';
import { stripAccents } from '../lib/normalize';
import { SpeakButton } from './SpeakButton';

const P = PERSONS.map((p) => p.split('/')[0]);

/** Konjugationstabellen eines Verbs */
export function VerbTables({ inf, compact }: { inf: string; compact?: boolean }) {
  const v = makeVerb(inf);
  const [mood, setMood] = useState<'Indicativo' | 'Subjuntivo' | 'Zusammengesetzt' | 'Imperativo'>('Indicativo');
  if (!v) return <p className="muted">„{inf}“ ist kein spanischer Infinitiv (-ar, -er, -ir).</p>;
  const tables = conjugateAll(v).filter((t) => t.mood === mood);
  const imp = imperativo(v);
  return (
    <div className="conj">
      <div className="conj-head">
        <h3>{v.inf} <SpeakButton text={v.inf} /></h3>
        <span className="muted">{v.de}{v.de && ' · '}{GROUP_LABEL[v.group]} · Gerundio <b>{gerundio(v)}</b> · Partizip <b>{v.part}</b></span>
      </div>
      {v.note && <p className="muted small">ℹ️ {v.note}</p>}
      <div className={`tabs ${compact ? 'small-tabs' : ''}`}>{(['Indicativo', 'Subjuntivo', 'Zusammengesetzt', 'Imperativo'] as const).map((m) => <button key={m} className={mood === m ? 'on' : ''} onClick={() => setMood(m)}>{m}</button>)}</div>
      {mood === 'Imperativo' ? (
        imp ? <table className="conj-t"><thead><tr><th></th><th>bejaht</th><th>verneint</th></tr></thead><tbody>{imp.map(([p, a, n]) => <tr key={p}><td className="muted">{p}</td><td><b>{a}</b></td><td>{n}</td></tr>)}</tbody></table>
          : <p className="muted">Reflexive Verben: Pronomen wird angehängt (levántate, no te levantes) – siehe Spickzettel Imperativ.</p>
      ) : (
        <div className="conj-grid">
          {tables.map((t) => (
            <div key={t.name} className="conj-card">
              <p className="conj-name">{t.name} <span className="badge alt">{t.level}</span></p>
              <table className="conj-t"><tbody>{t.forms.map((f, i) => <tr key={i}><td className="muted">{P[i]}</td><td><b>{f}</b></td></tr>)}</tbody></table>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/** Eingabe + Vorschläge */
export function Conjugator({ initial = 'tener' }: { initial?: string }) {
  const [q, setQ] = useState(initial);
  const [inf, setInf] = useState(initial);
  const sugg = q.length >= 1 ? VERBS.filter((v) => stripAccents(v.inf).startsWith(stripAccents(q.toLowerCase())) || stripAccents(v.de.toLowerCase()).includes(stripAccents(q.toLowerCase()))).slice(0, 8) : [];
  return (
    <>
      <form className="row" onSubmit={(e) => { e.preventDefault(); setInf(q.trim().toLowerCase()); }}>
        <input className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Verb (z. B. tener, caminar) oder deutsches Wort" autoCapitalize="off" spellCheck={false} />
        <button className="btn primary">Konjugieren</button>
      </form>
      {sugg.length > 0 && q !== inf && <div className="row chips">{sugg.map((v) => <button key={v.inf} className="chip" onClick={() => { setQ(v.inf); setInf(v.inf); }}>{v.inf} <small className="muted">{v.de}</small></button>)}</div>}
      <VerbTables key={inf} inf={inf} />
    </>
  );
}
