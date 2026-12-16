import { useState } from 'react';
import { gerundio } from '../content/conjugate';
import { IMP_PERSONS, TENSES, impAfirmativo, impNegativo, type Mood } from '../content/tenses';
import { GROUP_LABEL, PERSONS, VERBS, makeVerb } from '../content/verbs';
import { stripAccents } from '../lib/normalize';
import { SpeakButton } from './SpeakButton';
import { tr } from '../lib/i18n';

const P = PERSONS.map((p) => p.split('/')[0]);

/** Konjugationstabellen eines Verbs (alle Modi und Zeiten) */
export function VerbTables({ inf, compact }: { inf: string; compact?: boolean }) {
  const v = makeVerb(inf);
  const [mood, setMood] = useState<Mood>('Indicativo');
  if (!v) return <p className="muted">„{inf}{tr('“ ist kein spanischer Infinitiv (-ar, -er, -ir).')}</p>;
  const tables = TENSES.filter((t) => t.mood === mood && !t.single && t.mood !== 'Imperativo');
  const aff = impAfirmativo(v), neg = impNegativo(v);
  return (
    <div className="conj">
      <div className="conj-head">
        <h3>{v.inf} <SpeakButton text={v.inf} /></h3>
        <span className="muted">{v.de}{v.de && ' · '}{GROUP_LABEL[v.group]} {tr('· Gerundio')} <b>{gerundio(v)}</b> {tr('· Partizip')} <b>{v.part}</b></span>
      </div>
      {v.note && <p className="muted small">ℹ️ {v.note}</p>}
      <div className={`tabs ${compact ? 'small-tabs' : ''}`}>{(['Indicativo', 'Subjuntivo', 'Imperativo'] as const).map((m) => <button key={m} className={mood === m ? 'on' : ''} onClick={() => setMood(m)}>{m}</button>)}</div>
      {mood === 'Imperativo' ? (
        <table className="conj-t"><thead><tr><th></th><th>{tr('bejaht')}</th><th>{tr('verneint')}</th></tr></thead><tbody>{[1, 2, 3, 4, 5].map((i) => <tr key={i}><td className="muted">{IMP_PERSONS[i]}</td><td><b>{aff[i]}</b> <SpeakButton text={aff[i]} /></td><td>{neg[i]}</td></tr>)}</tbody></table>
      ) : (
        <div className="conj-grid">
          {tables.map((t) => (
            <div key={t.id} className="conj-card">
              <p className="conj-name">{t.label} <span className="badge alt">{t.level}</span></p>
              <table className="conj-t"><tbody>{t.forms(v).map((f, i) => <tr key={i}><td className="muted">{P[i]}</td><td><b>{f.join(' / ')}</b></td></tr>)}</tbody></table>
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
        <input className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder={tr('Verb (z. B. tener, caminar) oder deutsches Wort')} autoCapitalize="off" spellCheck={false} />
        <button className="btn primary">{tr('Konjugieren')}</button>
      </form>
      {sugg.length > 0 && q !== inf && <div className="row chips">{sugg.map((v) => <button key={v.inf} className="chip" onClick={() => { setQ(v.inf); setInf(v.inf); }}>{v.inf} <small className="muted">{v.de}</small></button>)}</div>}
      <VerbTables key={inf} inf={inf} />
    </>
  );
}
